(()=>{var U0=Object.defineProperty;var Hd=(i,t)=>{for(var e in t)U0(i,e,{get:t[e],enumerable:!0})};var md={};Hd(md,{_bookCloseup:()=>eE,_dropAt:()=>tE,_shoot:()=>Ww,_throw:()=>Qw,afterOpen:()=>Yw,bookRect:()=>$w,debug:()=>jw,hoopReset:()=>Hw,hoopSpot:()=>kw,hoopState:()=>Vw,init:()=>Bw,open:()=>Xw,scrollToTop:()=>Jw,setActive:()=>qw,setBooks:()=>Uw,setHoopBest:()=>Gw,setInsets:()=>Ow,setMode:()=>zw,showOptions:()=>Zw,stats:()=>Kw});var Nf=0,Xh=1,Lf=2;var ws=1,Ff=2,Mr=3,Bn=0,sn=1,Ye=2,Es=0,br=1,Oe=2,Yh=3,Zh=4,Df=5;var Ts=100,Bf=101,Uf=102,Of=103,zf=104,kf=200,Hf=201,Vf=202,Gf=203,$h=204,Jh=205,Wf=206,qf=207,Xf=208,Yf=209,Zf=210,$f=211,Jf=212,Kf=213,jf=214,ja=0,Qa=1,tl=2,rr=3,el=4,nl=5,il=6,sl=7,Kh=0,Qf=1,tp=2,fi=0,jh=1,Qh=2,tu=3,As=4,eu=5,nu=6,iu=7;var su=300,Rs=301,Sr=302,Ul=303,Ol=304,oi=1e3,ri=1001,rl=1002,nn=1003,ep=1004;var Uo=1005;var gn=1006,zl=1007;var Ii=1008;var bn=1009,ru=1010,ou=1011,wr=1012,kl=1013,$n=1014,Un=1015,Jn=1016,Hl=1017,Vl=1018,Cs=1020,au=35902,lu=35899,cu=1021,hu=1022,Kn=1023,Ri=1026,Ni=1027,Gl=1028,Wl=1029,es=1030,ql=1031;var Xl=1033,Oo=33776,zo=33777,ko=33778,Ho=33779,Yl=35840,Zl=35841,$l=35842,Jl=35843,Kl=36196,jl=37492,Ql=37496,tc=37488,ec=37489,Vo=37490,nc=37491,ic=37808,sc=37809,rc=37810,oc=37811,ac=37812,lc=37813,cc=37814,hc=37815,uc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,xc=36492,yc=36494,vc=36495,_c=36283,Mc=36284,Go=36285,bc=36286;var oo=2300,ol=2301,$a=2302,Lh=2303,Fh=2400,Dh=2401,Bh=2402;var np=3200;var Sc=0,ip=1,Li="",we="srgb",ao="srgb-linear",lo="linear",Me="srgb";var Ja=7680;var sp=519,rp=512,op=513,ap=514,uu=515,lp=516,cp=517,du=518,fu=519,pu=35044;var mu="300 es",Dn=2e3,or=2001;function O0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function z0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hp(){let i=ar("canvas");return i.style.display="block",i}var Vd={},lr=null;function co(...i){let t="THREE."+i.shift();lr?lr("log",t,...i):console.log(t,...i)}function up(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=up(i);let t="THREE."+i.shift();if(lr)lr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=up(i);let t="THREE."+i.shift();if(lr)lr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function io(...i){let t=i.join(" ");t in Vd||(Vd[t]=!0,$t(...i))}function dp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fp={[ja]:ja,[tl]:il,[el]:el,[rr]:nl,[Qa]:Qa,[il]:tl,[sl]:sl,[nl]:rr},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oh=Math.PI/180,al=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function k0(i,t){return(i%t+t)%t}function ah(i,t,e){return(1-e)*i+e*t}function pp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mp(i,t){if(t.constructor===Float32Array)return i;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gp(i,t){if(t.constructor===Float32Array)return i;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Mu=class Mu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mu.prototype.isVector2=!0;var ut=Mu,Ge=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(f!==y||l!==u||c!==p||h!==g){let m=l*u+c*p+h*g+f*y;m<0&&(u=-u,p=-p,g=-g,y=-y,m=-m);let x=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);x=Math.sin(x*v)/S,a=Math.sin(a*v)/S,l=l*x+u*a,c=c*x+p*a,h=h*x+g*a,f=f*x+y*a}else{l=l*x+u*a,c=c*x+p*a,h=h*x+g*a,f=f*x+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-a*p,t[e+2]=c*g+h*p+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bu=class bu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lh.copy(this).projectOnVector(t),this.sub(lh)}reflect(t){return this.sub(lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bu.prototype.isVector3=!0;var N=bu,lh=new N,Gd=new Ge,Su=class Su{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],y=s[0],m=s[3],x=s[6],v=s[1],S=s[4],b=s[7],T=s[2],E=s[5],M=s[8];return r[0]=o*y+a*v+l*T,r[3]=o*m+a*S+l*E,r[6]=o*x+a*b+l*M,r[1]=c*y+h*v+f*T,r[4]=c*m+h*S+f*E,r[7]=c*x+h*b+f*M,r[2]=u*y+p*v+g*T,r[5]=u*m+p*S+g*E,r[8]=u*x+p*b+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return io("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ch.makeScale(t,e)),this}rotate(t){return io("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ch.makeRotation(-t)),this}translate(t,e){return io("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Su.prototype.isMatrix3=!0;var ee=Su,ch=new ee,Wd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H0(){let i={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ao]:{primaries:t,whitePoint:n,transfer:lo,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),i}var fe=H0();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=ar("canvas")),zs.width=t.width,zs.height=t.height;let s=zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V0=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hh(s[o].image)):r.push(hh(s[o]))}else r=hh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var G0=0,uh=new N,We=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=gn,o=Ii,a=Kn,l=bn,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=ns(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oi:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oi:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=su;We.DEFAULT_ANISOTROPY=1;var wu=class wu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(p+1)/2,T=(x+1)/2,E=(h+u)/4,M=(f+y)/4,w=(g+m)/4;return S>b&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=M/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=M/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wu.prototype.isVector4=!0;var Fe=wu,cl=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new We({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ho=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bl=class Bl{constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,g,y,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,g,y,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=p,x[7]=g,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,g=c*h,y=c*f;e[0]=u+y*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,g=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W0,t,q0)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Xi.crossVectors(n,Tn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Xi.crossVectors(n,Tn)),Xi.normalize(),va.crossVectors(Tn,Xi),s[0]=Xi.x,s[4]=va.x,s[8]=Tn.x,s[1]=Xi.y,s[5]=va.y,s[9]=Tn.y,s[2]=Xi.z,s[6]=va.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],y=n[6],m=n[10],x=n[14],v=n[3],S=n[7],b=n[11],T=n[15],E=s[0],M=s[4],w=s[8],F=s[12],I=s[1],D=s[5],k=s[9],U=s[13],P=s[2],B=s[6],O=s[10],W=s[14],J=s[3],G=s[7],Z=s[11],K=s[15];return r[0]=o*E+a*I+l*P+c*J,r[4]=o*M+a*D+l*B+c*G,r[8]=o*w+a*k+l*O+c*Z,r[12]=o*F+a*U+l*W+c*K,r[1]=h*E+f*I+u*P+p*J,r[5]=h*M+f*D+u*B+p*G,r[9]=h*w+f*k+u*O+p*Z,r[13]=h*F+f*U+u*W+p*K,r[2]=g*E+y*I+m*P+x*J,r[6]=g*M+y*D+m*B+x*G,r[10]=g*w+y*k+m*O+x*Z,r[14]=g*F+y*U+m*W+x*K,r[3]=v*E+S*I+b*P+T*J,r[7]=v*M+S*D+b*B+T*G,r[11]=v*w+S*k+b*O+T*Z,r[15]=v*F+S*U+b*W+T*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],y=t[7],m=t[11],x=t[15],v=l*p-c*u,S=a*p-c*f,b=a*u-l*f,T=o*p-c*h,E=o*u-l*h,M=o*f-a*h;return e*(y*v-m*S+x*b)-n*(g*v-m*T+x*E)+s*(g*S-y*T+x*M)-r*(g*b-y*E+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],y=t[13],m=t[14],x=t[15],v=e*a-n*o,S=e*l-s*o,b=e*c-r*o,T=n*l-s*a,E=n*c-r*a,M=s*c-r*l,w=h*y-f*g,F=h*m-u*g,I=h*x-p*g,D=f*m-u*y,k=f*x-p*y,U=u*x-p*m,P=v*U-S*k+b*D+T*I-E*F+M*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(a*U-l*k+c*D)*B,t[1]=(s*k-n*U-r*D)*B,t[2]=(y*M-m*E+x*T)*B,t[3]=(u*E-f*M-p*T)*B,t[4]=(l*I-o*U-c*F)*B,t[5]=(e*U-s*I+r*F)*B,t[6]=(m*b-g*M-x*S)*B,t[7]=(h*M-u*b+p*S)*B,t[8]=(o*k-a*I+c*w)*B,t[9]=(n*I-e*k-r*w)*B,t[10]=(g*E-y*b+x*v)*B,t[11]=(f*b-h*E-p*v)*B,t[12]=(a*F-o*D-l*w)*B,t[13]=(e*D-n*F+s*w)*B,t[14]=(y*S-g*T-m*v)*B,t[15]=(h*T-f*S+u*v)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,g=r*f,y=o*h,m=o*f,x=a*f,v=l*c,S=l*h,b=l*f,T=n.x,E=n.y,M=n.z;return s[0]=(1-(y+x))*T,s[1]=(p+b)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(p-b)*E,s[5]=(1-(u+x))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+S)*M,s[9]=(m-v)*M,s[10]=(1-(u+y))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ks.set(s[0],s[1],s[2]).length(),a=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let c=1/o,h=1/a,f=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Dn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===or)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Dn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===or)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Bl.prototype.isMatrix4=!0;var me=Bl,ks=new N,Gn=new me,W0=new N(0,0,0),q0=new N(1,1,1),Xi=new N,va=new N,Tn=new N,Xd=new me,Yd=new Ge,qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},X0=0,Zd=new N,Hs=new Ge,Mi=new me,_a=new N,Xr=new N,Y0=new N,Z0=new Ge,$d=new N(1,0,0),Jd=new N(0,1,0),Kd=new N(0,0,1),jd={type:"added"},$0={type:"removed"},Vs={type:"childadded",child:null},dh={type:"childremoved",child:null},Xe=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new qe,n=new Ge,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ee}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis($d,t)}rotateY(t){return this.rotateOnAxis(Jd,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return Zd.copy(t).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($d,t)}translateY(t){return this.translateOnAxis(Jd,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_a.copy(t):_a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Xr,_a,this.up):Mi.lookAt(_a,Xr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jd),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($0),dh.child=t,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jd),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Y0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new N(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ee=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},J0={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function fh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=k0(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fh(o,r,t+1/3),this.g=fh(o,r,t),this.b=fh(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let n=xp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return fe.workingToColorSpace(un.copy(this),t),Math.round(he(un.r*255,0,255))*65536+Math.round(he(un.g*255,0,255))*256+Math.round(he(un.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=we){fe.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(Ma);let n=ah(Yi.h,Ma.h,e),s=ah(Yi.s,Ma.s,e),r=ah(Yi.l,Ma.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new At;At.NAMES=xp;var ms=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gs=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new N,bi=new N,ph=new N,Si=new N,Gs=new N,Ws=new N,Qd=new N,mh=new N,gh=new N,xh=new N,yh=new Fe,vh=new Fe,_h=new Fe,Ti=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),bi.subVectors(n,e),ph.subVectors(t,e);let o=Wn.dot(Wn),a=Wn.dot(bi),l=Wn.dot(ph),c=bi.dot(bi),h=bi.dot(ph),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return yh.setScalar(0),vh.setScalar(0),_h.setScalar(0),yh.fromBufferAttribute(t,e),vh.fromBufferAttribute(t,n),_h.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yh,r.x),o.addScaledVector(vh,r.y),o.addScaledVector(_h,r.z),o}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),bi.subVectors(t,e),Wn.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Wn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Ws.subVectors(r,n),mh.subVectors(t,n);let l=Gs.dot(mh),c=Ws.dot(mh);if(l<=0&&c<=0)return e.copy(n);gh.subVectors(t,s);let h=Gs.dot(gh),f=Ws.dot(gh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Gs,o);xh.subVectors(t,r);let p=Gs.dot(xh),g=Ws.dot(xh);if(g>=0&&p<=g)return e.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ws,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Qd.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Qd,a);let x=1/(m+y+u);return o=y*x,a=u*x,e.copy(n).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),Sa.subVectors(this.max,Yr),qs.subVectors(t.a,Yr),Xs.subVectors(t.b,Yr),Ys.subVectors(t.c,Yr),Zi.subVectors(Xs,qs),$i.subVectors(Ys,Xs),hs.subVectors(qs,Ys);let e=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-hs.z,hs.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,hs.z,0,-hs.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-hs.y,hs.x,0];return!Mh(e,qs,Xs,Ys,Sa)||(e=[1,0,0,0,1,0,0,0,1],!Mh(e,qs,Xs,Ys,Sa))?!1:(wa.crossVectors(Zi,$i),e=[wa.x,wa.y,wa.z],Mh(e,qs,Xs,Ys,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new N,new N,new N,new N,new N,new N,new N,new N],qn=new N,ba=new li,qs=new N,Xs=new N,Ys=new N,Zi=new N,$i=new N,hs=new N,Yr=new N,Sa=new N,wa=new N,us=new N;function Mh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var He=new N,Ea=new ut,K0=0,Ve=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pu,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gp(t,this.array)}};var uo=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fo=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},j0=new li,Zr=new N,bh=new N,ci=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):j0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(bh)),this.expandByPoint(Zr.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Q0=0,Fn=new me,Sh=new Xe,Zs=new N,An=new li,$r=new li,tn=new N,Pe=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(O0(t)?fo:uo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(An.min,$r.min),An.expandByPoint(tn),tn.addVectors(An.max,$r.max),An.expandByPoint(tn)):(An.expandByPoint($r.min),An.expandByPoint($r.max))}An.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(Zs.fromBufferAttribute(t,c),tn.add(Zs)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new N,l[F]=new N;let h=new N,f=new N,u=new N,p=new ut,g=new ut,y=new ut,m=new N,x=new N;function v(F,I,D){c[F]=c[I]=c[D]=1,h.fromBufferAttribute(n,F),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,D),p.fromBufferAttribute(r,F),g.fromBufferAttribute(r,I),y.fromBufferAttribute(r,D),f.sub(h),u.sub(h),g.sub(p),y.sub(p);let k=1/(g.x*y.y-y.x*g.y);isFinite(k)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(k),x.copy(u).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(k),a[F].add(m),a[I].add(m),a[D].add(m),l[F].add(x),l[I].add(x),l[D].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let F=0,I=S.length;F<I;++F){let D=S[F],k=D.start,U=D.count;for(let P=k,B=k+U;P<B;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new N,T=new N,E=new N,M=new N;function w(F){E.fromBufferAttribute(s,F),M.copy(E);let I=a[F];b.copy(I),b.sub(E.multiplyScalar(E.dot(I))).normalize(),T.crossVectors(M,I);let k=T.dot(l[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,k)}for(let F=0,I=n.count;F<I;++F)c[F]&&w(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let x=0;x<h;x++)u[g++]=c[p++]}return new Ve(u,h,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ul=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pu,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=tf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=tf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function tf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ns()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new N,po=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?wc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gp(t,this.data.array)}},wh=new N,tg=new N,eg=new ee,dn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wh.subVectors(n,e).cross(tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||eg.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ng=0,Xn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=br,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=Jh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mn=class extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$s,Jr=new N,Js=new N,Ks=new N,js=new ut,Kr=new ut,yp=new me,Ta=new N,jr=new N,Aa=new N,ef=new ut,Eh=new ut,nf=new ut,Cn=class extends Xe{constructor(t=new Mn){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new Pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ul(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new po(n,3,0,!1)),$s.setAttribute("uv",new po(n,2,3,!1))}this.geometry=$s,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),yp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ra(Ta.set(-.5,-.5,0),Ks,o,Js,s,r),Ra(jr.set(.5,-.5,0),Ks,o,Js,s,r),Ra(Aa.set(.5,.5,0),Ks,o,Js,s,r),ef.set(0,0),Eh.set(1,0),nf.set(1,1);let a=t.ray.intersectTriangle(Ta,jr,Aa,!1,Jr);if(a===null&&(Ra(jr.set(-.5,.5,0),Ks,o,Js,s,r),Eh.set(0,1),a=t.ray.intersectTriangle(Ta,Aa,jr,!1,Jr),a===null))return;let l=t.ray.origin.distanceTo(Jr);l<t.near||l>t.far||e.push({distance:l,point:Jr.clone(),uv:Ti.getInterpolation(Jr,Ta,jr,Aa,ef,Eh,nf,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ra(i,t,e,n,s,r){js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Kr.x=r*js.x-s*js.y,Kr.y=s*js.x+r*js.y):Kr.copy(js),i.copy(t),i.x+=Kr.x,i.y+=Kr.y,i.applyMatrix4(yp)}var Ei=new N,Th=new N,Ca=new N,Pa=new N,xs=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Th.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),Pa.copy(this.origin).sub(Th);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ca),a=Pa.dot(this.direction),l=-Pa.dot(Ca),c=Pa.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Th).addScaledVector(Ca,u),p}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,g=e.x-o.x,y=e.y-o.y,m=e.z-o.z,x=n.x-o.x,v=n.y-o.y,S=n.z-o.z,b=Math.abs(l),T=Math.abs(c),E=Math.abs(h),M,w,F,I,D,k,U,P,B,O,W,J;if(b>=T&&b>=E?(F=l,k=f,B=g,J=x,l>=0?(M=c,w=h,I=u,D=p,U=y,P=m,O=v,W=S):(M=h,w=c,I=p,D=u,U=m,P=y,O=S,W=v)):T>=E?(F=c,k=u,B=y,J=v,c>=0?(M=h,w=l,I=p,D=f,U=m,P=g,O=S,W=x):(M=l,w=h,I=f,D=p,U=g,P=m,O=x,W=S)):(F=h,k=p,B=m,J=S,h>=0?(M=l,w=c,I=f,D=u,U=g,P=y,O=x,W=v):(M=c,w=l,I=u,D=f,U=y,P=g,O=v,W=x)),F===0)return null;let G=M/F,Z=w/F,K=1/F,nt=I-G*k,gt=D-Z*k,$=U-G*B,ct=P-Z*B,bt=O-G*J,Lt=W-Z*J,mt=bt*ct-Lt*$,Ot=nt*Lt-gt*bt,ve=$*gt-ct*nt;if(s){if(mt<0||Ot<0||ve<0)return null}else if((mt<0||Ot<0||ve<0)&&(mt>0||Ot>0||ve>0))return null;let Vt=mt+Ot+ve;if(Vt===0)return null;let It=K*(mt*k+Ot*B+ve*J);return(Vt>0?It<0:It>0)?null:this.at(It/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sf=new me,ds=new xs,Ia=new ci,rf=new N,Na=new N,La=new N,Fa=new N,Ah=new N,Da=new N,of=new N,Ba=new N,at=class extends Xe{constructor(t=new Pe,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ah.fromBufferAttribute(f,t),o?Da.addScaledVector(Ah,h):Da.addScaledVector(Ah.sub(e),h))}e.add(Da)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(Ia.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Ia,rf)===null||ds.origin.distanceToSquared(rf)>(t.far-t.near)**2))&&(sf.copy(r).invert(),ds.copy(t.ray).applyMatrix4(sf),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],x=o[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,T=S;b<T;b+=3){let E=a.getX(b),M=a.getX(b+1),w=a.getX(b+2);s=Ua(this,x,t,n,c,h,f,E,M,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,x=y;m<x;m+=3){let v=a.getX(m),S=a.getX(m+1),b=a.getX(m+2);s=Ua(this,o,t,n,c,h,f,v,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],x=o[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,T=S;b<T;b+=3){let E=b,M=b+1,w=b+2;s=Ua(this,x,t,n,c,h,f,E,M,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,x=y;m<x;m+=3){let v=m,S=m+1,b=m+2;s=Ua(this,o,t,n,c,h,f,v,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ig(i,t,e,n,s,r,o,a){let l;if(t.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Bn,a),l===null)return null;Ba.copy(a),Ba.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ba);return c<e.near||c>e.far?null:{distance:c,point:Ba.clone(),object:i}}function Ua(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Na),i.getVertexPosition(l,La),i.getVertexPosition(c,Fa);let h=ig(i,t,e,n,Na,La,Fa,of);if(h){let f=new N;Ti.getBarycoord(of,Na,La,Fa,f),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,l,c,f,new ut)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,l,c,f,new ut)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};Ti.getNormal(Na,La,Fa,u.normal),h.face=u,h.barycoord=f}return h}var mo=class extends We{constructor(t=null,e=1,n=1,s,r,o,a,l,c=nn,h=nn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var go=class extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new me,af=new me,Oa=[],lf=new li,sg=new me,Qr=new at,to=new ci,dr=class extends at{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new go(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),lf.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),to.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(to)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),t.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),af.multiplyMatrices(n,Qs),Qr.matrixWorld=af,Qr.raycast(t,Oa);for(let o=0,a=Oa.length;o<a;o++){let l=Oa[o];l.instanceId=r,l.object=this,e.push(l)}Oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mo(new Float32Array(s*this.count),s,this.count,Gl,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fs=new ci,rg=new ut(.5,.5),za=new N,Ki=class{constructor(t=new dn,e=new dn,n=new dn,s=new dn,r=new dn,o=new dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],y=r[9],m=r[10],x=r[11],v=r[12],S=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,x-g,T-v).normalize(),s[1].setComponents(c+o,p+h,x+g,T+v).normalize(),s[2].setComponents(c+a,p+f,x+y,T+S).normalize(),s[3].setComponents(c-a,p-f,x-y,T-S).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,p-u,x-m,T-b).normalize();else if(s[4].setComponents(c-l,p-u,x-m,T-b).normalize(),e===Dn)s[5].setComponents(c+l,p+u,x+m,T+b).normalize();else if(e===or)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=rg.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(za.x=s.normal.x>0?t.max.x:t.min.x,za.y=s.normal.y>0?t.max.y:t.min.y,za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new me,dl=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(cf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var fr=class extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fl=new N,pl=new N,hf=new me,eo=new xs,ka=new ci,Rh=new N,uf=new N,ml=class extends Xe{constructor(t=new Pe,e=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)fl.fromBufferAttribute(e,s-1),pl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=fl.distanceTo(pl);t.setAttribute("lineDistance",new pe(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;hf.copy(s).invert(),eo.copy(t.ray).applyMatrix4(hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=c){let x=h.getX(y),v=h.getX(y+1),S=Ha(this,t,eo,l,x,v,y);S&&e.push(S)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(p),x=Ha(this,t,eo,l,y,m,g-1);x&&e.push(x)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=c){let x=Ha(this,t,eo,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=Ha(this,t,eo,l,g-1,p,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ha(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(fl.fromBufferAttribute(a,s),pl.fromBufferAttribute(a,r),e.distanceSqToSegment(fl,pl,Rh,uf)>n)return;Rh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Rh);if(!(c<t.near||c>t.far))return{distance:c,point:uf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var df=new N,ff=new N,xo=class extends ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)df.fromBufferAttribute(e,s),ff.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+df.distanceTo(ff);t.setAttribute("lineDistance",new pe(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hi=class extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pf=new me,Uh=new xs,Va=new ci,Ga=new N,ui=class extends Xe{constructor(t=new Pe,e=new hi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,t.ray.intersectsSphere(Va)===!1)return;pf.copy(s).invert(),Uh.copy(t.ray).applyMatrix4(pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,y=p;g<y;g++){let m=c.getX(g);Ga.fromBufferAttribute(f,m),mf(Ga,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=u,y=p;g<y;g++)Ga.fromBufferAttribute(f,g),mf(Ga,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mf(i,t,e,n,s,r,o){let a=Uh.distanceSqToPoint(i);if(a<e){let l=new N;Uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yo=class extends We{constructor(t=[],e=Rs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yn=class extends We{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends We{constructor(t,e,n=$n,s,r,o,a=nn,l=nn,c,h=Ri,f=1){if(h!==Ri&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vo=class extends Ci{constructor(t,e=$n,n=Rs,s,r,o=nn,a=nn,l,c=Ri){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_o=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ge=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(f,2));function g(y,m,x,v,S,b,T,E,M,w,F){let I=b/M,D=T/w,k=b/2,U=T/2,P=E/2,B=M+1,O=w+1,W=0,J=0,G=new N;for(let Z=0;Z<O;Z++){let K=Z*D-U;for(let nt=0;nt<B;nt++){let gt=nt*I-k;G[y]=gt*v,G[m]=K*S,G[x]=P,c.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[x]=E>0?1:-1,h.push(G.x,G.y,G.z),f.push(nt/M),f.push(1-Z/w),W+=1}}for(let Z=0;Z<w;Z++)for(let K=0;K<M;K++){let nt=u+K+B*Z,gt=u+K+B*(Z+1),$=u+(K+1)+B*(Z+1),ct=u+(K+1)+B*Z;l.push(nt,gt,ct),l.push(gt,$,ct),J+=6}a.addGroup(p,J,F),p+=J,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ys=class i extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Te=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,y=[],m=n/2,x=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(p,2));function v(){let b=new N,T=new N,E=0,M=(e-t)/n;for(let w=0;w<=r;w++){let F=[],I=w/r,D=I*(e-t)+t;for(let k=0;k<=s;k++){let U=k/s,P=U*l+a,B=Math.sin(P),O=Math.cos(P);T.x=D*B,T.y=-I*n+m,T.z=D*O,f.push(T.x,T.y,T.z),b.set(B,M,O).normalize(),u.push(b.x,b.y,b.z),p.push(U,1-I),F.push(g++)}y.push(F)}for(let w=0;w<s;w++)for(let F=0;F<r;F++){let I=y[F][w],D=y[F+1][w],k=y[F+1][w+1],U=y[F][w+1];(t>0||F!==0)&&(h.push(I,D,U),E+=3),(e>0||F!==r-1)&&(h.push(D,k,U),E+=3)}c.addGroup(x,E,0),x+=E}function S(b){let T=g,E=new ut,M=new N,w=0,F=b===!0?t:e,I=b===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*I,0),u.push(0,I,0),p.push(.5,.5),g++;let D=g;for(let k=0;k<=s;k++){let P=k/s*l+a,B=Math.cos(P),O=Math.sin(P);M.x=F*O,M.y=m*I,M.z=F*B,f.push(M.x,M.y,M.z),u.push(0,I,0),E.x=B*.5+.5,E.y=O*.5*I+.5,p.push(E.x,E.y),g++}for(let k=0;k<s;k++){let U=T+k,P=D+k;b===!0?h.push(P,P+1,U):h.push(P+1,P,U),w+=3}c.addGroup(x,w,b===!0?1:2),x+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gl=class i extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new N,b=new N,T=new N;for(let E=0;E<e.length;E+=3)p(e[E+0],S),p(e[E+1],b),p(e[E+2],T),l(S,b,T,v)}function l(v,S,b,T){let E=T+1,M=[];for(let w=0;w<=E;w++){M[w]=[];let F=v.clone().lerp(b,w/E),I=S.clone().lerp(b,w/E),D=E-w;for(let k=0;k<=D;k++)k===0&&w===E?M[w][k]=F:M[w][k]=F.clone().lerp(I,k/D)}for(let w=0;w<E;w++)for(let F=0;F<2*(E-w)-1;F++){let I=Math.floor(F/2);F%2===0?(u(M[w][I+1]),u(M[w+1][I]),u(M[w][I])):(u(M[w][I+1]),u(M[w+1][I+1]),u(M[w+1][I]))}}function c(v){let S=new N;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(v),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function h(){let v=new N;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let b=m(v)/2/Math.PI+.5,T=x(v)/Math.PI+.5;o.push(b,1-T)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let S=o[v+0],b=o[v+2],T=o[v+4],E=Math.max(S,b,T),M=Math.min(S,b,T);E>.9&&M<.1&&(S<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,S){let b=v*3;S.x=t[b+0],S.y=t[b+1],S.z=t[b+2]}function g(){let v=new N,S=new N,b=new N,T=new N,E=new ut,M=new ut,w=new ut;for(let F=0,I=0;F<r.length;F+=9,I+=6){v.set(r[F+0],r[F+1],r[F+2]),S.set(r[F+3],r[F+4],r[F+5]),b.set(r[F+6],r[F+7],r[F+8]),E.set(o[I+0],o[I+1]),M.set(o[I+2],o[I+3]),w.set(o[I+4],o[I+5]),T.copy(v).add(S).add(b).divideScalar(3);let D=m(T);y(E,I+0,v,D),y(M,I+2,S,D),y(w,I+4,b,D)}}function y(v,S,b,T){T<0&&v.x===1&&(o[S]=v.x-1),b.x===0&&b.z===0&&(o[S]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new me;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(he(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(he(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xl=class extends pr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var gf=new N,xf=new N,Ch=new gu,Ph=new gu,Ih=new gu,mr=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xf.subVectors(s[0],s[1]).add(s[0]),c=xf);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(gf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Ch.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,y,m),Ph.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,y,m),Ih.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ph.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ih.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ch.calc(l),Ph.calc(l),Ih.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function og(i,t){let e=1-i;return e*e*t}function ag(i,t){return 2*(1-i)*i*t}function lg(i,t){return i*i*t}function so(i,t,e,n){return og(i,t)+ag(i,e)+lg(i,n)}function cg(i,t){let e=1-i;return e*e*e*t}function hg(i,t){let e=1-i;return 3*e*e*i*t}function ug(i,t){return 3*(1-i)*i*i*t}function dg(i,t){return i*i*i*t}function ro(i,t,e,n,s){return cg(i,t)+hg(i,e)+ug(i,n)+dg(i,s)}var Mo=class extends Pn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ro(t,s.x,r.x,o.x,a.x),ro(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends Pn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ro(t,s.x,r.x,o.x,a.x),ro(t,s.y,r.y,o.y,a.y),ro(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bo=class extends Pn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends Pn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends Pn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(so(t,s.x,r.x,o.x),so(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends Pn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(so(t,s.x,r.x,o.x),so(t,s.y,r.y,o.y),so(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(yf(a,l.x,c.x,h.x,f.x),yf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},_l=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:mr,CubicBezierCurve:Mo,CubicBezierCurve3:yl,EllipseCurve:pr,LineCurve:bo,LineCurve3:vl,QuadraticBezierCurve:So,QuadraticBezierCurve3:wo,SplineCurve:Eo}),Ml=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _l[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new _l[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},vs=class extends Ml{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new bo(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new So(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Mo(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Eo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new pr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gr=class extends vs{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vs().fromJSON(s))}return this}};function fg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=yg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let p=i[u],g=i[u+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return To(r,o,e,a,l,c,0),o}function vp(i,t,e,n,s){let r;if(s===Cg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=vf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=vf(o/n|0,i[o],i[o+1],r);return r&&xr(r,r.next)&&(Ro(r),r=r.next),r}function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xr(e,e.next)||Be(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function To(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Sg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?mg(i,n,s,r):pg(i)){t.push(l.i,i.i,c.i),Ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=gg(_s(i),t),To(i,t,e,n,s,r,2)):o===2&&xg(i,t,e,n,s,r):To(_s(i),t,e,n,s,r,1);break}}}function pg(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&no(s,a,r,l,o,c,g.x,g.y)&&Be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),g=Math.min(h,f,u),y=Math.max(a,l,c),m=Math.max(h,f,u),x=Oh(p,g,t,e,n),v=Oh(y,m,t,e,n),S=i.prevZ,b=i.nextZ;for(;S&&S.z>=x&&b&&b.z<=v;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&no(a,h,l,f,c,u,S.x,S.y)&&Be(S.prev,S,S.next)>=0||(S=S.prevZ,b.x>=p&&b.x<=y&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&no(a,h,l,f,c,u,b.x,b.y)&&Be(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;S&&S.z>=x;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&no(a,h,l,f,c,u,S.x,S.y)&&Be(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=y&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&no(a,h,l,f,c,u,b.x,b.y)&&Be(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!xr(n,s)&&Mp(n,e,e.next,s)&&Ao(n,s)&&Ao(s,n)&&(t.push(n.i,e.i,s.i),Ro(e),Ro(e.next),e=i=s),e=e.next}while(e!==i);return _s(e)}function xg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tg(o,a)){let l=bp(o,a);o=_s(o,o.next),l=_s(l,l.next),To(o,t,e,n,s,r,0),To(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function yg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=vp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Eg(c))}s.sort(vg);for(let r=0;r<s.length;r++)e=_g(s[r],e);return e}function vg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function _g(i,t){let e=Mg(i,t);if(!e)return t;let n=bp(e,i);return _s(n,n.next),_s(e,e.next)}function Mg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(xr(i,e))return e;do{if(xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&_p(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ao(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&bg(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function bg(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function Sg(i,t,e,n){let s=i;do s.z===0&&(s.z=Oh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wg(s)}function wg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Oh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Eg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _p(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function no(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&_p(i,t,e,n,s,r,o,a)}function Tg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ag(i,t)&&(Ao(i,t)&&Ao(t,i)&&Rg(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||xr(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xr(i,t){return i.x===t.x&&i.y===t.y}function Mp(i,t,e,n){let s=qa(Be(i,t,e)),r=qa(Be(i,t,n)),o=qa(Be(e,n,i)),a=qa(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&Wa(i,e,t)||r===0&&Wa(i,n,t)||o===0&&Wa(e,i,n)||a===0&&Wa(e,t,n))}function Wa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qa(i){return i>0?1:i<0?-1:0}function Ag(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ao(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function Rg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bp(i,t){let e=zh(i.i,i.x,i.y),n=zh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vf(i,t,e,n){let s=zh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var kh=class{static triangulate(t,e,n=2){return fg(t,e,n)}},ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_f(t),Mf(n,t);let o=t.length;e.forEach(_f);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Mf(n,e[l]);let a=kh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _f(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Mf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Co=class i extends Pe{constructor(t=new gr([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Pg,S,b=!1,T,E,M,w;if(x){S=x.getSpacedPoints(h),b=!0,u=!1;let tt=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,tt),E=new N,M=new N,w=new N}u||(m=0,p=0,g=0,y=0);let F=a.extractPoints(c),I=F.shape,D=F.holes;if(!ps.isClockWise(I)){I=I.reverse();for(let tt=0,it=D.length;tt<it;tt++){let lt=D[tt];ps.isClockWise(lt)&&(D[tt]=lt.reverse())}}function U(tt){let lt=10000000000000001e-36,St=tt[0];for(let ft=1;ft<=tt.length;ft++){let Zt=ft%tt.length,Dt=tt[Zt],Qt=Dt.x-St.x,ae=Dt.y-St.y,le=Qt*Qt+ae*ae,V=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(St.x),Math.abs(St.y)),ze=lt*V*V;if(le<=ze){tt.splice(Zt,1),ft--;continue}St=Dt}}U(I),D.forEach(U);let P=D.length,B=I;for(let tt=0;tt<P;tt++){let it=D[tt];I=I.concat(it)}function O(tt,it,lt){return it||Jt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(it,lt)}let W=I.length;function J(tt,it,lt){let St,ft,Zt,Dt=tt.x-it.x,Qt=tt.y-it.y,ae=lt.x-tt.x,le=lt.y-tt.y,V=Dt*Dt+Qt*Qt,ze=Dt*le-Qt*ae;if(Math.abs(ze)>Number.EPSILON){let ce=Math.sqrt(V),Ae=Math.sqrt(ae*ae+le*le),wt=it.x-Qt/ce,Ue=it.y+Dt/ce,Xt=lt.x-le/Ae,te=lt.y+ae/Ae,L=((Xt-wt)*le-(te-Ue)*ae)/(Dt*le-Qt*ae);St=wt+Dt*L-tt.x,ft=Ue+Qt*L-tt.y;let A=St*St+ft*ft;if(A<=2)return new ut(St,ft);Zt=Math.sqrt(A/2)}else{let ce=!1;Dt>Number.EPSILON?ae>Number.EPSILON&&(ce=!0):Dt<-Number.EPSILON?ae<-Number.EPSILON&&(ce=!0):Math.sign(Qt)===Math.sign(le)&&(ce=!0),ce?(St=-Qt,ft=Dt,Zt=Math.sqrt(V)):(St=Dt,ft=Qt,Zt=Math.sqrt(V/2))}return new ut(St/Zt,ft/Zt)}let G=[];for(let tt=0,it=B.length,lt=it-1,St=tt+1;tt<it;tt++,lt++,St++)lt===it&&(lt=0),St===it&&(St=0),G[tt]=J(B[tt],B[lt],B[St]);let Z=[],K,nt=G.concat();for(let tt=0,it=P;tt<it;tt++){let lt=D[tt];K=[];for(let St=0,ft=lt.length,Zt=ft-1,Dt=St+1;St<ft;St++,Zt++,Dt++)Zt===ft&&(Zt=0),Dt===ft&&(Dt=0),K[St]=J(lt[St],lt[Zt],lt[Dt]);Z.push(K),nt=nt.concat(K)}let gt;if(m===0)gt=ps.triangulateShape(B,D);else{let tt=[],it=[];for(let lt=0;lt<m;lt++){let St=lt/m,ft=p*Math.cos(St*Math.PI/2),Zt=g*Math.sin(St*Math.PI/2)+y;for(let Dt=0,Qt=B.length;Dt<Qt;Dt++){let ae=O(B[Dt],G[Dt],Zt);Ot(ae.x,ae.y,-ft),St===0&&tt.push(ae)}for(let Dt=0,Qt=P;Dt<Qt;Dt++){let ae=D[Dt];K=Z[Dt];let le=[];for(let V=0,ze=ae.length;V<ze;V++){let ce=O(ae[V],K[V],Zt);Ot(ce.x,ce.y,-ft),St===0&&le.push(ce)}St===0&&it.push(le)}}gt=ps.triangulateShape(tt,it)}let $=gt.length,ct=g+y;for(let tt=0;tt<W;tt++){let it=u?O(I[tt],nt[tt],ct):I[tt];b?(M.copy(T.normals[0]).multiplyScalar(it.x),E.copy(T.binormals[0]).multiplyScalar(it.y),w.copy(S[0]).add(M).add(E),Ot(w.x,w.y,w.z)):Ot(it.x,it.y,0)}for(let tt=1;tt<=h;tt++)for(let it=0;it<W;it++){let lt=u?O(I[it],nt[it],ct):I[it];b?(M.copy(T.normals[tt]).multiplyScalar(lt.x),E.copy(T.binormals[tt]).multiplyScalar(lt.y),w.copy(S[tt]).add(M).add(E),Ot(w.x,w.y,w.z)):Ot(lt.x,lt.y,f/h*tt)}for(let tt=m-1;tt>=0;tt--){let it=tt/m,lt=p*Math.cos(it*Math.PI/2),St=g*Math.sin(it*Math.PI/2)+y;for(let ft=0,Zt=B.length;ft<Zt;ft++){let Dt=O(B[ft],G[ft],St);Ot(Dt.x,Dt.y,f+lt)}for(let ft=0,Zt=D.length;ft<Zt;ft++){let Dt=D[ft];K=Z[ft];for(let Qt=0,ae=Dt.length;Qt<ae;Qt++){let le=O(Dt[Qt],K[Qt],St);b?Ot(le.x,le.y+S[h-1].y,S[h-1].x+lt):Ot(le.x,le.y,f+lt)}}}bt(),Lt();function bt(){let tt=s.length/3;if(u){let it=0,lt=W*it;for(let St=0;St<$;St++){let ft=gt[St];ve(ft[2]+lt,ft[1]+lt,ft[0]+lt)}it=h+m*2,lt=W*it;for(let St=0;St<$;St++){let ft=gt[St];ve(ft[0]+lt,ft[1]+lt,ft[2]+lt)}}else{for(let it=0;it<$;it++){let lt=gt[it];ve(lt[2],lt[1],lt[0])}for(let it=0;it<$;it++){let lt=gt[it];ve(lt[0]+W*h,lt[1]+W*h,lt[2]+W*h)}}n.addGroup(tt,s.length/3-tt,0)}function Lt(){let tt=s.length/3,it=0;mt(B,it),it+=B.length;for(let lt=0,St=D.length;lt<St;lt++){let ft=D[lt];mt(ft,it),it+=ft.length}n.addGroup(tt,s.length/3-tt,1)}function mt(tt,it){let lt=tt.length;for(;--lt>=0;){let St=lt,ft=lt-1;ft<0&&(ft=tt.length-1);for(let Zt=0,Dt=h+m*2;Zt<Dt;Zt++){let Qt=W*Zt,ae=W*(Zt+1),le=it+St+Qt,V=it+ft+Qt,ze=it+ft+ae,ce=it+St+ae;Vt(le,V,ze,ce)}}}function Ot(tt,it,lt){l.push(tt),l.push(it),l.push(lt)}function ve(tt,it,lt){It(tt),It(it),It(lt);let St=s.length/3,ft=v.generateTopUV(n,s,St-3,St-2,St-1);Nt(ft[0]),Nt(ft[1]),Nt(ft[2])}function Vt(tt,it,lt,St){It(tt),It(it),It(St),It(it),It(lt),It(St);let ft=s.length/3,Zt=v.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Nt(Zt[0]),Nt(Zt[1]),Nt(Zt[3]),Nt(Zt[1]),Nt(Zt[2]),Nt(Zt[3])}function It(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function Nt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ig(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _l[s.type]().fromJSON(s)),new i(n,t.options)}},Pg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-f),new ut(u,1-g),new ut(y,1-x)]:[new ut(a,1-l),new ut(h,1-f),new ut(p,1-g),new ut(m,1-x)]}};function Ig(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Po=class i extends gl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ne=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],g=[],y=[],m=[];for(let x=0;x<h;x++){let v=x*u-o;for(let S=0;S<c;S++){let b=S*f-r;g.push(b,-v,0),y.push(0,0,1),m.push(S/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let S=v+c*x,b=v+c*(x+1),T=v+1+c*(x+1),E=v+1+c*x;p.push(S,b,E),p.push(b,T,E)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var di=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new N,u=new N,p=[],g=[],y=[],m=[];for(let x=0;x<=n;x++){let v=[],S=x/n,b=o+S*a,T=t*Math.cos(b),E=Math.sqrt(t*t-T*T),M=0;x===0&&o===0?M=.5/e:x===n&&l===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let F=w/e,I=s+F*r;f.x=-E*Math.cos(I),f.y=T,f.z=E*Math.sin(I),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(F+M,1-S),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<e;v++){let S=h[x][v+1],b=h[x][v],T=h[x+1][v],E=h[x+1][v+1];(x!==0||o>0)&&p.push(S,b,E),(x!==n-1||l<Math.PI)&&p.push(b,T,E)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pi=class i extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new N,p=new N,g=new N;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let x=0;x<=s;x++){let v=x/s*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),f.push(x/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let x=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,S=(s+1)*(y-1)+m,b=(s+1)*y+m;l.push(x,v,b),l.push(v,S,b)}this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Io=class i extends Pe{constructor(t=new wo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new ut,h=new N,f=[],u=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(p,2));function y(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),v(),x()}function m(S){h=t.getPointAt(S/e,h);let b=o.normals[S],T=o.binormals[S];for(let E=0;E<=s;E++){let M=E/s*Math.PI*2,w=Math.sin(M),F=-Math.cos(M);l.x=F*b.x+w*T.x,l.y=F*b.y+w*T.y,l.z=F*b.z+w*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function x(){for(let S=1;S<=e;S++)for(let b=1;b<=s;b++){let T=(s+1)*(S-1)+(b-1),E=(s+1)*S+(b-1),M=(s+1)*S+b,w=(s+1)*(S-1)+b;g.push(T,E,w),g.push(E,M,w)}}function v(){for(let S=0;S<=e;S++)for(let b=0;b<=s;b++)c.x=S/e,c.y=b/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new _l[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bf(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Ps(i[e]);for(let s in n)t[s]=n[s]}return t}function bf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ng(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Sp={clone:Ps,merge:fn},Lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lg,this.fragmentShader=Fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=Ng(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new At().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bl=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gt=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Sl=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,a=2*e-n;break;case Bh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=t,l=2*n-e;break;case Bh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,x=-u*m+2*u*y-u*g,v=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,S=(-1-p)*m+(1.5+p)*y+.5*g,b=p*m-p*y;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+v*o[c+T]+S*o[l+T]+b*o[f+T];return r}},Tl=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Al=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rl=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),y=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*g;return r}let u=a*2,p=t-1;for(let g=0;g!==a;++g){let y=o[c+g],m=o[l+g],x=p*u+g*2,v=f[x],S=f[x+1],b=t*u+g*2,T=h[b],E=h[b+1],M=Bg(n,e,v,T,s);r[g]=wp(M,y,S,E,m)}return r}};function wp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Dg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=wp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Dg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Xa(t.settings)&&(n.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oo:e=this.InterpolantFactoryMethodDiscrete;break;case ol:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break;case Lh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Xa(this.settings)&&(Sf(this.settings.inTangents,t),Sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Xa(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&z0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[u+g]||y!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=ol;var Qi=class extends In{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=oo;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="color";var Pl=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Pl.prototype.ValueTypeName="number";var Il=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ge.slerpFlat(r,0,o,c-a,o,c,l);return r}},No=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends In{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=oo;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="vector";var Ka={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ef(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ef(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ef(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ll=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ep=new Ll,yr=class{constructor(t){this.manager=t!==void 0?t:Ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=new WeakMap,Fl=class extends yr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ka.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=er.get(o);f===void 0&&(f=[],er.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=ar("img");function l(){h(),e&&e(this);let f=er.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}er.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Ka.remove(`image:${t}`);let u=er.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(f)}er.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ka.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Ms=class extends yr{constructor(t){super(t)}load(t,e,n,s){let r=new We,o=new Fl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},vr=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},bs=class extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nh=new me,Tf=new N,Af=new N,Lo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tf),Af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Af),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===or||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ya=new N,Za=new Ge,si=new N,Fo=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ya,Za,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ya,Za,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new N,Rf=new ut,Cf=new ut,en=class extends Fo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return al*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Rf,Cf),e.subVectors(Cf,Rf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hh=class extends Lo{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},Zn=class extends vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Do=class extends Fo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vh=class extends Lo{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bo=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var nr=-90,ir=1,_r=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new en(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new en(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new en(nr,ir,t,e);a.layers=this.layers,this.add(a);let l=new en(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new en(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dl=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yu="\\[\\]\\.:\\/",Ug=new RegExp("["+yu+"]","g"),vu="[^"+yu+"]",Og="[^"+yu.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",vu),kg=/(WCOD+)?/.source.replace("WCOD",Og),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),Vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),Gg=new RegExp("^"+zg+kg+Hg+Vg+"$"),Wg=["material","materials","bones","map"],Gh=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ug,"")}static parseTrackName(t){let e=Gg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Gh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m1=new Float32Array(1);var Pf=new me,Ss=class{constructor(t,e,n=0,s=1/0){this.ray=new xs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(t,e=!0,n=[]){return Wh(t,this,n,e),n.sort(If),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wh(t[s],this,n,e);return n.sort(If),n}};function If(i,t){return i.distance-t.distance}function Wh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Wh(r[o],t,e,!0)}}var Eu=class Eu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Eu.prototype.isMatrix2=!0;var qh=Eu;function _u(i,t,e,n){let s=qg(n);switch(e){case cu:return i*t;case Gl:return i*t/s.components*s.byteLength;case Wl:return i*t/s.components*s.byteLength;case es:return i*t*2/s.components*s.byteLength;case ql:return i*t*2/s.components*s.byteLength;case hu:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Xl:return i*t*4/s.components*s.byteLength;case Oo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ko:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Jl:return Math.max(i,16)*Math.max(t,8)/4;case Yl:case $l:return Math.max(i,8)*Math.max(t,8)/2;case Kl:case jl:case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ql:case Vo:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xc:case yc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _c:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Go:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qg(i){switch(i){case bn:case ru:return{byteLength:1,components:1};case wr:case ou:case Jn:return{byteLength:2,components:1};case Hl:case Vl:return{byteLength:2,components:4};case $n:case kl:case Un:return{byteLength:4,components:1};case au:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],y=f[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,f[u]=y)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let y=f[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,Jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nx=`#ifdef USE_BATCHING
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
#endif`,ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ax=`#ifdef USE_IRIDESCENCE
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
#endif`,lx=`#ifdef USE_BUMPMAP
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xx=`#define PI 3.141592653589793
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
} // validated`,yx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fx=`#ifdef USE_GRADIENTMAP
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
}`,Dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zx=`#ifdef USE_ENVMAP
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
#endif`,kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wx=`PhysicalMaterial material;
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
#endif`,qx=`uniform sampler2D dfgLUT;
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
}`,Xx=`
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ny=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iy=`#if defined( USE_POINTS_UV )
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
#endif`,sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ry=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ay=`#if defined( USE_MORPHCOLORS )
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
#endif`,ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`#ifdef USE_MORPHTARGETS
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
#endif`,hy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,my=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gy=`#ifdef USE_NORMALMAP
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
#endif`,xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_y=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,My=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,by=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ny=`float getShadowMask() {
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
}`,Ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fy=`#ifdef USE_SKINNING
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
#endif`,Dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,Uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zy=`uniform sampler2D t2D;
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jy=`uniform float backgroundBlurriness;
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`#include <common>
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
}`,tv=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,nv=`#define DISTANCE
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`uniform float scale;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#define LAMBERT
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
}`,hv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,dv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,pv=`#define NORMAL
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
}`,mv=`#define PHONG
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
}`,gv=`#define PHONG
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
}`,xv=`#define STANDARD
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
}`,yv=`#define STANDARD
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
}`,vv=`#define TOON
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
}`,_v=`#define TOON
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
}`,Mv=`uniform float size;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,wv=`uniform vec3 color;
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
}`,Ev=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Zg,alphahash_pars_fragment:$g,alphamap_fragment:Jg,alphamap_pars_fragment:Kg,alphatest_fragment:jg,alphatest_pars_fragment:Qg,aomap_fragment:tx,aomap_pars_fragment:ex,batching_pars_vertex:nx,batching_vertex:ix,begin_vertex:sx,beginnormal_vertex:rx,bsdfs:ox,iridescence_fragment:ax,bumpmap_pars_fragment:lx,clipping_planes_fragment:cx,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:ux,clipping_planes_vertex:dx,color_fragment:fx,color_pars_fragment:px,color_pars_vertex:mx,color_vertex:gx,common:xx,defaultnormal_vertex:yx,displacementmap_pars_vertex:vx,displacementmap_vertex:_x,emissivemap_fragment:Mx,emissivemap_pars_fragment:bx,colorspace_fragment:Sx,colorspace_pars_fragment:wx,envmap_fragment:Ex,envmap_common_pars_fragment:Tx,envmap_pars_fragment:Ax,envmap_pars_vertex:Rx,envmap_physical_pars_fragment:zx,envmap_vertex:Cx,fog_vertex:Px,fog_pars_vertex:Ix,fog_fragment:Nx,fog_pars_fragment:Lx,gradientmap_pars_fragment:Fx,lightmap_pars_fragment:Dx,lights_lambert_fragment:Bx,lights_lambert_pars_fragment:Ux,lights_pars_begin:Ox,lights_toon_fragment:kx,lights_toon_pars_fragment:Hx,lights_phong_fragment:Vx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Wx,lights_physical_pars_fragment:qx,lights_fragment_begin:Xx,lights_fragment_maps:Yx,lights_fragment_end:Zx,lightprobes_pars_fragment:$x,logdepthbuf_fragment:Jx,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Qx,map_fragment:ty,map_pars_fragment:ey,map_particle_fragment:ny,map_particle_pars_fragment:iy,metalnessmap_fragment:sy,metalnessmap_pars_fragment:ry,morphinstance_vertex:oy,morphcolor_vertex:ay,morphnormal_vertex:ly,morphtarget_pars_vertex:cy,morphtarget_vertex:hy,normal_fragment_begin:uy,normal_fragment_maps:dy,normal_pars_fragment:fy,normal_pars_vertex:py,normal_vertex:my,normalmap_pars_fragment:gy,clearcoat_normal_fragment_begin:xy,clearcoat_normal_fragment_maps:yy,clearcoat_pars_fragment:vy,iridescence_pars_fragment:_y,opaque_fragment:My,packing:by,premultiplied_alpha_fragment:Sy,project_vertex:wy,dithering_fragment:Ey,dithering_pars_fragment:Ty,roughnessmap_fragment:Ay,roughnessmap_pars_fragment:Ry,shadowmap_pars_fragment:Cy,shadowmap_pars_vertex:Py,shadowmap_vertex:Iy,shadowmask_pars_fragment:Ny,skinbase_vertex:Ly,skinning_pars_vertex:Fy,skinning_vertex:Dy,skinnormal_vertex:By,specularmap_fragment:Uy,specularmap_pars_fragment:Oy,tonemapping_fragment:zy,tonemapping_pars_fragment:ky,transmission_fragment:Hy,transmission_pars_fragment:Vy,uv_pars_fragment:Gy,uv_pars_vertex:Wy,uv_vertex:qy,worldpos_vertex:Xy,background_vert:Yy,background_frag:Zy,backgroundCube_vert:$y,backgroundCube_frag:Jy,cube_vert:Ky,cube_frag:jy,depth_vert:Qy,depth_frag:tv,distance_vert:ev,distance_frag:nv,equirect_vert:iv,equirect_frag:sv,linedashed_vert:rv,linedashed_frag:ov,meshbasic_vert:av,meshbasic_frag:lv,meshlambert_vert:cv,meshlambert_frag:hv,meshmatcap_vert:uv,meshmatcap_frag:dv,meshnormal_vert:fv,meshnormal_frag:pv,meshphong_vert:mv,meshphong_frag:gv,meshphysical_vert:xv,meshphysical_frag:yv,meshtoon_vert:vv,meshtoon_frag:_v,points_vert:Mv,points_frag:bv,shadow_vert:Sv,shadow_frag:wv,sprite_vert:Ev,sprite_frag:Tv},Ct={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},mi={basic:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:fn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:fn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new At(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:fn([Ct.points,Ct.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:fn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:fn([Ct.common,Ct.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:fn([Ct.sprite,Ct.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:fn([Ct.common,Ct.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:fn([Ct.lights,Ct.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};mi.physical={uniforms:fn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Ec={r:0,b:0,g:0},Av=new me,Zp=new ee;Zp.set(-1,0,0,0,1,0,0,0,1);function Rv(i,t,e,n,s,r){let o=new At(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function p(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let b=v.backgroundBlurriness>0;S=t.get(S,b)}return S}function g(v){let S=!1,b=p(v);b===null?m(o,a):b&&b.isColor&&(m(b,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,S){let b=p(S);b&&b.isCubeTexture?(c===void 0&&(c=new at(new ge(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ps(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zp),c.material.toneMapped=fe.getTransfer(b.colorSpace)!==Me,(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new at(new ne(2,2),new yn({name:"BackgroundMaterial",uniforms:Ps(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=fe.getTransfer(b.colorSpace)!==Me,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(Ec,xu(i)),e.buffers.color.setClear(Ec.r,Ec.g,Ec.b,S,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:y,dispose:x}}function Cv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,k,U,P,B){let O=!1,W=f(D,P,U,k);r!==W&&(r=W,c(r.object)),O=p(D,P,U,B),O&&g(D,P,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,b(D,k,U,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,k,U,P){let B=P.wireframe===!0,O=n[k.id];O===void 0&&(O={},n[k.id]=O);let W=D.isInstancedMesh===!0?D.id:0,J=O[W];J===void 0&&(J={},O[W]=J);let G=J[U.id];G===void 0&&(G={},J[U.id]=G);let Z=G[B];return Z===void 0&&(Z=u(l()),G[B]=Z),Z}function u(D){let k=[],U=[],P=[];for(let B=0;B<e;B++)k[B]=0,U[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:P,object:D,attributes:{},index:null}}function p(D,k,U,P){let B=r.attributes,O=k.attributes,W=0,J=U.getAttributes();for(let G in J)if(J[G].location>=0){let K=B[G],nt=O[G];if(nt===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor)),K===void 0||K.attribute!==nt||nt&&K.data!==nt.data)return!0;W++}return r.attributesNum!==W||r.index!==P}function g(D,k,U,P){let B={},O=k.attributes,W=0,J=U.getAttributes();for(let G in J)if(J[G].location>=0){let K=O[G];K===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(K=D.instanceColor));let nt={};nt.attribute=K,K&&K.data&&(nt.data=K.data),B[G]=nt,W++}r.attributes=B,r.attributesNum=W,r.index=P}function y(){let D=r.newAttributes;for(let k=0,U=D.length;k<U;k++)D[k]=0}function m(D){x(D,0)}function x(D,k){let U=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;U[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),B[D]!==k&&(i.vertexAttribDivisor(D,k),B[D]=k)}function v(){let D=r.newAttributes,k=r.enabledAttributes;for(let U=0,P=k.length;U<P;U++)k[U]!==D[U]&&(i.disableVertexAttribArray(U),k[U]=0)}function S(D,k,U,P,B,O,W){W===!0?i.vertexAttribIPointer(D,k,U,B,O):i.vertexAttribPointer(D,k,U,P,B,O)}function b(D,k,U,P){y();let B=P.attributes,O=U.getAttributes(),W=k.defaultAttributeValues;for(let J in O){let G=O[J];if(G.location>=0){let Z=B[J];if(Z===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let K=Z.normalized,nt=Z.itemSize,gt=t.get(Z);if(gt===void 0)continue;let $=gt.buffer,ct=gt.type,bt=gt.bytesPerElement,Lt=ct===i.INT||ct===i.UNSIGNED_INT||Z.gpuType===kl;if(Z.isInterleavedBufferAttribute){let mt=Z.data,Ot=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ve=Z.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Vt=0;Vt<G.locationSize;Vt++)x(G.location+Vt,mt.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Vt=0;Vt<G.locationSize;Vt++)m(G.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Vt=0;Vt<G.locationSize;Vt++)S(G.location+Vt,nt/G.locationSize,ct,K,Ot*bt,(ve+nt/G.locationSize*Vt)*bt,Lt)}else{if(Z.isInstancedBufferAttribute){for(let mt=0;mt<G.locationSize;mt++)x(G.location+mt,Z.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let mt=0;mt<G.locationSize;mt++)m(G.location+mt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let mt=0;mt<G.locationSize;mt++)S(G.location+mt,nt/G.locationSize,ct,K,nt*bt,nt/G.locationSize*mt*bt,Lt)}}else if(W!==void 0){let K=W[J];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(G.location,K);break;case 3:i.vertexAttrib3fv(G.location,K);break;case 4:i.vertexAttrib4fv(G.location,K);break;default:i.vertexAttrib1fv(G.location,K)}}}}v()}function T(){F();for(let D in n){let k=n[D];for(let U in k){let P=k[U];for(let B in P){let O=P[B];for(let W in O)h(O[W].object),delete O[W];delete P[B]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let k=n[D.id];for(let U in k){let P=k[U];for(let B in P){let O=P[B];for(let W in O)h(O[W].object),delete O[W];delete P[B]}}delete n[D.id]}function M(D){for(let k in n){let U=n[k];for(let P in U){let B=U[P];if(B[D.id]===void 0)continue;let O=B[D.id];for(let W in O)h(O[W].object),delete O[W];delete B[D.id]}}}function w(D){for(let k in n){let U=n[k],P=D.isInstancedMesh===!0?D.id:0,B=U[P];if(B!==void 0){for(let O in B){let W=B[O];for(let J in W)h(W[J].object),delete W[J];delete B[O]}delete U[P],Object.keys(U).length===0&&delete n[k]}}}function F(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function Pv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Iv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Kn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let w=M===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==bn&&M!==Un&&!w&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:b,maxSamples:T,samples:E}}function Nv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new dn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,b=x.clippingState||null;l.value=b,b=h(g,u,S,p);for(let T=0;T!==S;++T)b[T]=e[T];x.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let x=p+y*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,b=p;S!==y;++S,b+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Xo=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ge(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Es});r.uniforms.tEquirect.value=e;let o=new at(s,r),a=e.minFilter;return e.minFilter===Ii&&(e.minFilter=gn),new _r(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Tp=256,Lv=3,Fv=20,$p=256,Jp=16,Dv=3,Bv=new N,Uv=new At,Ac=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new at(new ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Bv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Uv));let m=new _r(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tp,pp(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===Sr?this._setSize(t.image.length===0?Tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ap(t,!1,!1),n=Math.log2(t)-Lv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ap(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Rs||t.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ov(),this._integrationMaterial=zv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Dv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/($p*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Ap(i,t,e){return new Xo(i,{minFilter:Ii,generateMipmaps:t,type:Jn,colorSpace:ao,depthBuffer:e})}function Yo(i,t,e){return new yn({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:sn,blending:Es,depthTest:!1,depthWrite:!1})}function Ov(){return Yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$p}u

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
	`)}function zv(){return Yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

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
	`)}function kv(){return Yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fv}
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
	`)}function Rp(){return Yo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cp(){return Yo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ul||p===Ol)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Xo(g.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Ul||p===Ol,y=p===Rs||p===Sr;if(g||y){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Ac(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Ac(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===Ul?u.mapping=Rs:p===Ol&&(u.mapping=Sr),u}function l(u){let p=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Vv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&io("WebGLRenderer: "+n+" extension not supported."),s}}}function Gv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let v=y!==null?y.array.length:m.array.length/3-1,S=m.count>=65535?fo:uo,b=new S(Math.ceil(v/3)*6,1),T=b.array;if(y!==null){let M=y.array;x=y.version;for(let w=0,F=0;w<v;w+=3){let I=M[w+0],D=M[w+1],k=M[w+2];T[F++]=I,T[F++]=D,T[F++]=D,T[F++]=k,T[F++]=k,T[F++]=I}}else{x=m.version;for(let M=0,w=0;M<v;M+=3){let F=M+0,I=M+1,D=M+2;T[w++]=F,T[w++]=I,T[w++]=I,T[w++]=D,T[w++]=D,T[w++]=F}}b.version=x;let E=r.get(g);E&&t.remove(E),r.set(g,b)}function u(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Wv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let y=0;for(let m=0;m<p;m++)y+=u[m];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xv(i,t,e){let n=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let F=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let b=a.attributes.position.count*S,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*T*4*f),M=new ho(E,b,T,f);M.type=Un,M.needsUpdate=!0;let w=S*4;for(let I=0;I<f;I++){let D=m[I],k=x[I],U=v[I],P=b*T*4*I;for(let B=0;B<D.count;B++){let O=B*w;p===!0&&(s.fromBufferAttribute(D,B),E[P+O+0]=s.x,E[P+O+1]=s.y,E[P+O+2]=s.z,E[P+O+3]=0),g===!0&&(s.fromBufferAttribute(k,B),E[P+O+4]=s.x,E[P+O+5]=s.y,E[P+O+6]=s.z,E[P+O+7]=0),y===!0&&(s.fromBufferAttribute(U,B),E[P+O+8]=s.x,E[P+O+9]=s.y,E[P+O+10]=s.z,E[P+O+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:M,size:new ut(b,T)},n.set(a,u),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Yv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Zv={[jh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[As]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[iu]:"NEUTRAL_TONE_MAPPING",[eu]:"CUSTOM_TONE_MAPPING"};function $v(i,t,e,n,s,r){let o=new Rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Pe;h.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pe([0,2,0,0,2,0],2));let f=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new at(h,f),p=new Do(-1,1,1,-1,0,1),g=null,y=null,m=!1,x,v=null,S=[],b=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let M=0;M<S.length;M++){let w=S[M];w.setSize&&w.setSize(T,E)}},this.setEffects=function(T){S=T,b=S.length>0&&S[0].isRenderPass===!0;let E=o.width,M=o.height;S.length>0&&a===null&&(a=new Rn(E,M,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(E,M,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(F=>F.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ci(E,M),r===!0&&(c.format=Ni,c.type=Cs)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let F=0;F<S.length;F++){let I=S[F];I.setSize&&I.setSize(E,M),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(T,E){if(m||T.toneMapping===fi&&S.length===0)return!1;if(v=E,E!==null){let M=E.width,w=E.height;(o.width!==M||o.height!==w)&&this.setSize(M,w)}return b===!1&&T.setRenderTarget(o),x=T.toneMapping,T.toneMapping=fi,!0},this.hasRenderPass=function(){return b},this.end=function(T,E){T.toneMapping=x,m=!0;let M=o,w=a;for(let F=0;F<S.length;F++){let I=S[F];I.enabled!==!1&&(I.render(T,w,M,E),I.needsSwap!==!1&&(M=w,w=w===a?l:a))}if(g!==T.outputColorSpace||y!==T.toneMapping){g=T.outputColorSpace,y=T.toneMapping,f.defines={},fe.getTransfer(g)===Me&&(f.defines.SRGB_TRANSFER="");let F=Zv[y];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,T.setRenderTarget(v),T.render(u,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Kp=new We,jp=new Ci(1,1),Qp=new vo(1),tm=new ho,em=new hl,nm=new yo,Pp=[],Ip=[],Np=new Float32Array(16),Lp=new Float32Array(9),Fp=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rc(i,t){let e=Ip[t];e===void 0&&(e=new Int32Array(t),Ip[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function t_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Fp.set(n),i.uniformMatrix2fv(this.addr,!1,Fp),$e(e,n)}}function e_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Lp.set(n),i.uniformMatrix3fv(this.addr,!1,Lp),$e(e,n)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Np.set(n),i.uniformMatrix4fv(this.addr,!1,Np),$e(e,n)}}function i_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function a_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Cc(i){return i.version===0&&(i.compareFunction=fu,i.needsUpdate=!0),i}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cc(jp):r=Kp,e.setTexture2D(t||r,s)}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||em,s)}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cc(Qp):r=nm,e.setTextureCube(t||r,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tm,s)}function m_(i){switch(i){case 5126:return Jv;case 35664:return Kv;case 35665:return jv;case 35666:return Qv;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(i,t){i.uniform1fv(this.addr,t)}function x_(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function y_(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function v_(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function __(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function M_(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b_(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S_(i,t){i.uniform1iv(this.addr,t)}function w_(i,t){i.uniform2iv(this.addr,t)}function E_(i,t){i.uniform3iv(this.addr,t)}function T_(i,t){i.uniform4iv(this.addr,t)}function A_(i,t){i.uniform1uiv(this.addr,t)}function R_(i,t){i.uniform2uiv(this.addr,t)}function C_(i,t){i.uniform3uiv(this.addr,t)}function P_(i,t){i.uniform4uiv(this.addr,t)}function I_(i,t,e){let n=this.cache,s=t.length,r=Rc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Cc(jp):o=Kp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function N_(i,t,e){let n=this.cache,s=t.length,r=Rc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||em,r[o])}function L_(i,t,e){let n=this.cache,s=t.length,r=Rc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Cc(Qp):o=nm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function F_(i,t,e){let n=this.cache,s=t.length,r=Rc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tm,r[o])}function D_(i){switch(i){case 5126:return g_;case 35664:return x_;case 35665:return y_;case 35666:return v_;case 35674:return __;case 35675:return M_;case 35676:return b_;case 5124:case 35670:return S_;case 35667:case 35671:return w_;case 35668:case 35672:return E_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return F_}}var Ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m_(e.type)}},Cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D_(e.type)}},Pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Tu=/(\w+)(\])?(\[|\.)?/g;function Dp(i,t){i.seq.push(t),i.map[t.id]=t}function B_(i,t,e){let n=i.name,s=n.length;for(Tu.lastIndex=0;;){let r=Tu.exec(n),o=Tu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dp(e,c===void 0?new Ru(a,i,t):new Cu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Pu(a),Dp(e,f)),e=f}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);B_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Bp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var U_=37297,O_=0;function z_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Up=new ee;function k_(i){fe._getMatrix(Up,fe.workingColorSpace,i);let t=`mat3( ${Up.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case lo:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Op(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+z_(i.getShaderSource(t),a)}else return r}function H_(i,t){let e=k_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V_={[jh]:"Linear",[Qh]:"Reinhard",[tu]:"Cineon",[As]:"ACESFilmic",[nu]:"AgX",[iu]:"Neutral",[eu]:"Custom"};function G_(i,t){let e=V_[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tc=new N;function W_(){fe.getLuminanceCoefficients(Tc);let i=Tc.x.toFixed(4),t=Tc.y.toFixed(4),e=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function X_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qo(i){return i!==""}function zp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(i){return i.replace(Z_,$_)}function $_(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Iu(e)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hp(i){return i.replace(J_,K_)}function K_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var j_={[ws]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function Q_(i){return j_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tM={[Sr]:"ENVMAP_MODE_REFRACTION"};function eM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nM={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[Qf]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};function iM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nM[i.combine]||"ENVMAP_BLENDING_NONE"}function sM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Q_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=eM(e),f=iM(e),u=q_(e),p=X_(r),g=s.createProgram(),y,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(qo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(qo).join(`
`),m.length>0&&(m+=`
`)):(y=[Vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),m=[Vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?oe.tonemapping_pars_fragment:"",e.toneMapping!==fi?G_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,H_("linearToOutputTexel",e.outputColorSpace),W_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),o=Iu(o),o=zp(o,e),o=kp(o,e),a=Iu(a),a=zp(a,e),a=kp(a,e),o=Hp(o),a=Hp(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+y+o,S=x+m+a,b=Bp(s,s.VERTEX_SHADER,v),T=Bp(s,s.FRAGMENT_SHADER,S);s.attachShader(g,b),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(T)||"",P=D.trim(),B=k.trim(),O=U.trim(),W=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,T);else{let G=Op(s,b,"vertex"),Z=Op(s,T,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+G+`
`+Z)}else P!==""?$t("WebGLProgram: Program Info Log:",P):(B===""||O==="")&&(J=!1);J&&(I.diagnostics={runnable:W,programLog:P,vertexShader:{log:B,prefix:y},fragmentShader:{log:O,prefix:m}})}s.deleteShader(b),s.deleteShader(T),M=new Er(s,g),w=Y_(s,g)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,U_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}var rM=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lu(t),e.set(t,n)),n}},Lu=class{constructor(t){this.id=rM++,this.code=t,this.usedTimes=0}};function oM(i){return i===es||i===Vo||i===Go}function aM(i,t,e,n,s,r){let o=new hr,a=new Nu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,w,F,I,D,k){let U=I.fog,P=D.geometry,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,O=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,W=t.get(M.envMap||B,O),J=u[M.type],G=n.precision;M.precision!==null&&(G=n.getMaxPrecision(M.precision),G!==M.precision&&$t("WebGLProgram.getParameters:",M.precision,"not supported, using",G,"instead."));let Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=Z!==void 0?Z.length:0,nt=0;P.morphAttributes.position!==void 0&&(nt=1),P.morphAttributes.normal!==void 0&&(nt=2),P.morphAttributes.color!==void 0&&(nt=3);let gt,$,ct,bt;if(J){let Rt=mi[J];gt=Rt.vertexShader,$=Rt.fragmentShader}else{gt=M.vertexShader,$=M.fragmentShader;let Rt=a.getVertexShaderStage(M),Se=a.getFragmentShaderStage(M);a.update(M,Rt,Se),ct=Rt.id,bt=Se.id}let Lt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ot=D.isInstancedMesh===!0,ve=D.isBatchedMesh===!0,Vt=!!M.map,It=!!M.matcap,Nt=!!W,tt=Nt&&W.isPMREMTexture===!0,it=!!M.aoMap,lt=!!M.lightMap,St=!!M.bumpMap&&M.wireframe===!1,ft=!!M.normalMap,Zt=!!M.displacementMap,Dt=!!M.emissiveMap,Qt=!!M.metalnessMap,ae=!!M.roughnessMap,le=M.anisotropy>0,V=M.clearcoat>0,ze=M.diffuseRoughness>0,ce=M.dispersion>0,Ae=M.retroreflectivity>0,wt=M.iridescence>0,Ue=M.sheen>0,Xt=M.transmission>0,te=le&&!!M.anisotropyMap,L=V&&!!M.clearcoatMap,A=V&&!!M.clearcoatNormalMap,X=V&&!!M.clearcoatRoughnessMap,ht=ze&&!!M.diffuseRoughnessMap,ot=wt&&!!M.iridescenceMap,xt=wt&&!!M.iridescenceThicknessMap,Et=Ue&&!!M.sheenColorMap,et=Ue&&!!M.sheenRoughnessMap,st=!!M.specularMap,vt=!!M.specularColorMap,z=!!M.specularIntensityMap,rt=Xt&&!!M.transmissionMap,Q=Xt&&!!M.thicknessMap,_t=!!M.gradientMap,pt=!!M.alphaMap,yt=M.alphaTest>0,Wt=!!M.alphaHash,re=!!M.extensions,dt=fi;M.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(dt=i.toneMapping);let qt=tt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,se={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:gt,fragmentShader:$,defines:M.defines,customVertexShaderID:ct,customFragmentShaderID:bt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:G,batching:ve,batchingColor:ve&&D._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&D.instanceColor!==null,instancingMorph:Ot&&D.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Vt,matcap:It,envMap:Nt,envMapMode:Nt&&W.mapping,envMapPMREM:tt,envMapMaxLod:tt?qt.length-1:null,envMapSize:tt?qt[0].width:null,aoMap:it,lightMap:lt,bumpMap:St,normalMap:ft,displacementMap:Zt,emissiveMap:Dt,normalMapObjectSpace:ft&&M.normalMapType===ip,normalMapTangentSpace:ft&&M.normalMapType===Sc,packedNormalMap:ft&&M.normalMapType===Sc&&oM(M.normalMap.format),metalnessMap:Qt,roughnessMap:ae,anisotropy:le,anisotropyMap:te,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:ze,diffuseRoughnessMap:ht,dispersion:ce,retroreflection:Ae,iridescence:wt,iridescenceMap:ot,iridescenceThicknessMap:xt,sheen:Ue,sheenColorMap:Et,sheenRoughnessMap:et,specularMap:st,specularColorMap:vt,specularIntensityMap:z,transmission:Xt,transmissionMap:rt,thicknessMap:Q,gradientMap:_t,opaque:M.transparent===!1&&M.blending===br&&M.alphaToCoverage===!1,alphaMap:pt,alphaTest:yt,alphaHash:Wt,combine:M.combine,mapUv:Vt&&p(M.map.channel),aoMapUv:it&&p(M.aoMap.channel),lightMapUv:lt&&p(M.lightMap.channel),bumpMapUv:St&&p(M.bumpMap.channel),normalMapUv:ft&&p(M.normalMap.channel),displacementMapUv:Zt&&p(M.displacementMap.channel),emissiveMapUv:Dt&&p(M.emissiveMap.channel),metalnessMapUv:Qt&&p(M.metalnessMap.channel),roughnessMapUv:ae&&p(M.roughnessMap.channel),anisotropyMapUv:te&&p(M.anisotropyMap.channel),clearcoatMapUv:L&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&p(M.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(M.sheenRoughnessMap.channel),specularMapUv:st&&p(M.specularMap.channel),specularColorMapUv:vt&&p(M.specularColorMap.channel),specularIntensityMapUv:z&&p(M.specularIntensityMap.channel),transmissionMapUv:rt&&p(M.transmissionMap.channel),thicknessMapUv:Q&&p(M.thicknessMap.channel),alphaMapUv:pt&&p(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ft||le),vertexNormals:!!P.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Vt||pt),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||P.attributes.normal===void 0&&ft===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:nt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Vt&&M.map.isVideoTexture===!0&&fe.getTransfer(M.map.colorSpace)===Me,decodeVideoTextureEmissive:Dt&&M.emissiveMap.isVideoTexture===!0&&fe.getTransfer(M.emissiveMap.colorSpace)===Me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ye,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:re&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&M.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function y(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let F in M.defines)w.push(F),w.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(m(w,M),x(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function m(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function x(M,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function v(M){let w=u[M.type],F;if(w){let I=mi[w];F=Sp.clone(I.uniforms)}else F=M.uniforms;return F}function S(M,w){let F=h.get(w);return F!==void 0?++F.usedTimes:(F=new sM(i,w,M,s),c.push(F),h.set(w,F)),F}function b(M){if(--M.usedTimes===0){let w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function T(M){a.remove(M)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:E}}function lM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,y,m,x){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:x},i[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=g,v.materialVariant=o(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=m,v.group=x),t++,v}function l(u,p,g,y,m,x,v){v.reversedDepth===!0&&(m=-m);let S=a(u,p,g,y,m,x);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(u,p,g,y,m,x){let v=a(u,p,g,y,m,x);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||cM),n.length>1&&n.sort(p||Gp),s.length>1&&s.sort(p||Gp)}function f(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function hM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wp,i.set(n,[o])):s>=r.length?(o=new Wp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function uM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new At};break;case"SpotLight":e={position:new N,direction:new N,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function dM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var fM=0;function pM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mM(i){let t=new uM,e=dM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new me,o=new me;function a(c){let h=0,f=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let p=0,g=0,y=0,m=0,x=0,v=0,S=0,b=0,T=0,E=0,M=0,w=0,F=0,I=0;c.sort(pM);for(let k=0,U=c.length;k<U;k++){let P=c[k],B=P.color,O=P.intensity,W=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===es?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*O,f+=B.g*O,u+=B.b*O;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],O);I++}else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,K=e.get(P);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=K,n.sunShadowMap[g]=J;let nt=Z.getViewportCount();for(let gt=0;gt<nt;gt++)n.sunShadowMatrix[y+gt]=Z.getMatrix(gt),n.sunShadowCascade[y+gt]=Z._cascadeData[gt];y+=nt,g++}n.sun[p]=G,p++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,K=e.get(P);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=G,m++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(B).multiplyScalar(O),G.distance=W,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[v]=G;let Z=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,Z.updateMatrices(P),P.castShadow&&F++),n.spotLightMatrix[v]=Z.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=J,M++}v++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(B).multiplyScalar(O),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=G,S++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let Z=P.shadow,K=e.get(P);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,K.shadowCameraNear=Z.camera.near,K.shadowCameraFar=Z.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=J,n.pointShadowMatrix[x]=P.shadow.matrix,E++}n.point[x]=G,x++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(O),G.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[b]=G,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.sunLength!==p||D.directionalLength!==m||D.pointLength!==x||D.spotLength!==v||D.rectAreaLength!==S||D.hemiLength!==b||D.numSunShadows!==g||D.numDirectionalShadows!==T||D.numPointShadows!==E||D.numSpotShadows!==M||D.numSpotMaps!==w||D.numLightProbes!==I)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=x,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+w-F,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=I,D.sunLength=p,D.directionalLength=m,D.pointLength=x,D.spotLength=v,D.rectAreaLength=S,D.hemiLength=b,D.numSunShadows=g,D.numDirectionalShadows=T,D.numPointShadows=E,D.numSpotShadows=M,D.numSpotMaps=w,D.numLightProbes=I,n.version=fM++)}function l(c,h){let f=0,u=0,p=0,g=0,y=0,m=0,x=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let b=c[v];if(b.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),f++}else if(b.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),u++}else if(b.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),g++}else if(b.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),p++}else if(b.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function qp(i){let t=new mM(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qp(i),t.set(s,[a])):r>=o.length?(a=new qp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var xM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yM=`uniform sampler2D shadow_pass;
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
}`,vM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],_M=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Xp=new me,Wo=new N,Au=new N;function MM(i,t,e){let n=new Ki,s=new ut,r=new ut,o=new Fe,a=new Sl,l=new wl,c={},h=e.maxTextureSize,f={[Bn]:sn,[sn]:Bn,[Ye]:Ye},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:xM,fragmentShader:yM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new at(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let x=this.type;this.render=function(E,M,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Ff&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let F=i.getRenderTarget(),I=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Es),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=x!==this.type;U&&M.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=E.length;P<B;P++){let O=E[P],W=O.shadow;if(W===void 0){$t("WebGLShadowMap:",O,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let J=W.getFrameExtents();s.multiply(J),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,W.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=G,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Mr){if(O.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Rn(s.x,s.y,{format:es,type:Jn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),W.map.texture.name=O.name+".shadowMap",W.map.depthTexture=new Ci(s.x,s.y,Un),W.map.depthTexture.name=O.name+".shadowMapDepth",W.map.depthTexture.format=Ri,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn}else O.isPointLight?(W.map=new Xo(s.x),W.map.depthTexture=new vo(s.x,$n)):(W.map=new Rn(s.x,s.y),W.map.depthTexture=new Ci(s.x,s.y,$n)),W.map.depthTexture.name=O.name+".shadowMap",W.map.depthTexture.format=Ri,this.type===ws?(W.map.depthTexture.compareFunction=G?du:uu,W.map.depthTexture.minFilter=gn,W.map.depthTexture.magFilter=gn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Z=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();O.isPointLight!==!0&&W.updateMatrices(O,w);let K=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let nt=0;nt<Z;nt++){let gt=W.getCamera(nt);if(O.isPointLight){let $=W.camera,ct=W.matrix,bt=O.distance||$.far;bt!==$.far&&($.far=bt,$.updateProjectionMatrix()),Wo.setFromMatrixPosition(O.matrixWorld),$.position.copy(Wo),Au.copy($.position),Au.add(vM[nt]),$.up.copy(_M[nt]),$.lookAt(Au),$.updateMatrixWorld(),ct.makeTranslation(-Wo.x,-Wo.y,-Wo.z),Xp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Xp,$.coordinateSystem,$.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(W.map),i.clear());let $=W.getViewport(nt);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(o)}n=W.getFrustum(nt),b(M,w,gt,O,K,this.type)}W.isPointLightShadow!==!0&&this.type===Mr&&v(W,w),W.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(F,I,D)};function v(E,M){let w=t.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Rn(s.x,s.y,{format:es,type:Jn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(M,null,w,u,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(M,null,w,p,y,null)}function S(E,M,w,F){let I=null,D=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)I=D;else if(I=w.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let k=I.uuid,U=M.uuid,P=c[k];P===void 0&&(P={},c[k]=P);let B=P[U];B===void 0&&(B=I.clone(),P[U]=B,M.addEventListener("dispose",T)),I=B}if(I.visible=M.visible,I.wireframe=M.wireframe,F===Mr?I.side=M.shadowSide!==null?M.shadowSide:M.side:I.side=M.shadowSide!==null?M.shadowSide:f[M.side],I.alphaMap=M.alphaMap,I.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,I.map=M.map,I.clipShadows=M.clipShadows,I.clippingPlanes=M.clippingPlanes,I.clipIntersection=M.clipIntersection,I.displacementMap=M.displacementMap,I.displacementScale=M.displacementScale,I.displacementBias=M.displacementBias,I.wireframeLinewidth=M.wireframeLinewidth,I.linewidth=M.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let k=i.properties.get(I);k.light=w}return I}function b(E,M,w,F,I,D){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Mr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let P=t.update(E),B=E.material;if(Array.isArray(B)){let O=P.groups;for(let W=0,J=O.length;W<J;W++){let G=O[W],Z=B[G.materialIndex];if(Z&&Z.visible){let K=S(E,Z,F,D);E.onBeforeShadow(i,E,M,w,P,K,G),i.renderBufferDirect(w,null,P,K,E,G),E.onAfterShadow(i,E,M,w,P,K,G)}}}else if(B.visible){let O=S(E,B,F,D);E.onBeforeShadow(i,E,M,w,P,O,null),i.renderBufferDirect(w,null,P,O,E,null),E.onAfterShadow(i,E,M,w,P,O,null)}}let U=E.children;for(let P=0,B=U.length;P<B;P++)b(U[P],M,w,F,I,D)}function T(E){E.target.removeEventListener("dispose",T);for(let w in c){let F=c[w],I=E.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function bM(i,t){function e(){let z=!1,rt=new Fe,Q=null,_t=new Fe(0,0,0,0);return{setMask:function(pt){Q!==pt&&!z&&(i.colorMask(pt,pt,pt,pt),Q=pt)},setLocked:function(pt){z=pt},setClear:function(pt,yt,Wt,re,dt){dt===!0&&(pt*=re,yt*=re,Wt*=re),rt.set(pt,yt,Wt,re),_t.equals(rt)===!1&&(i.clearColor(pt,yt,Wt,re),_t.copy(rt))},reset:function(){z=!1,Q=null,_t.set(-1,0,0,0)}}}function n(){let z=!1,rt=!1,Q=null,_t=null,pt=null;return{setReversed:function(yt){if(rt!==yt){let Wt=t.get("EXT_clip_control");yt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),rt=yt;let re=pt;pt=null,this.setClear(re)}},getReversed:function(){return rt},setTest:function(yt){yt?mt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(yt){Q!==yt&&!z&&(i.depthMask(yt),Q=yt)},setFunc:function(yt){if(rt&&(yt=fp[yt]),_t!==yt){switch(yt){case ja:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case tl:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case el:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=yt}},setLocked:function(yt){z=yt},setClear:function(yt){pt!==yt&&(pt=yt,rt&&(yt=1-yt),i.clearDepth(yt))},reset:function(){z=!1,Q=null,_t=null,pt=null,rt=!1}}}function s(){let z=!1,rt=null,Q=null,_t=null,pt=null,yt=null,Wt=null,re=null,dt=null;return{setTest:function(qt){z||(qt?mt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(qt){rt!==qt&&!z&&(i.stencilMask(qt),rt=qt)},setFunc:function(qt,se,Rt){(Q!==qt||_t!==se||pt!==Rt)&&(i.stencilFunc(qt,se,Rt),Q=qt,_t=se,pt=Rt)},setOp:function(qt,se,Rt){(yt!==qt||Wt!==se||re!==Rt)&&(i.stencilOp(qt,se,Rt),yt=qt,Wt=se,re=Rt)},setLocked:function(qt){z=qt},setClear:function(qt){dt!==qt&&(i.clearStencil(qt),dt=qt)},reset:function(){z=!1,rt=null,Q=null,_t=null,pt=null,yt=null,Wt=null,re=null,dt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],y=null,m=!1,x=null,v=null,S=null,b=null,T=null,E=null,M=null,w=new At(0,0,0),F=0,I=!1,D=null,k=null,U=null,P=null,B=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,J=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=J>=2);let Z=null,K={},nt=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),$=new Fe().fromArray(nt),ct=new Fe().fromArray(gt);function bt(z,rt,Q,_t){let pt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(z,yt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<Q;Wt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(rt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return yt}let Lt={};Lt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(rr),St(!1),ft(Xh),mt(i.CULL_FACE),it(Es);function mt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ot(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ve(z,rt){return u[z]!==rt?(i.bindFramebuffer(z,rt),u[z]=rt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Vt(z,rt){let Q=g,_t=!1;if(z){Q=p.get(rt),Q===void 0&&(Q=[],p.set(rt,Q));let pt=z.textures;if(Q.length!==pt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Wt=pt.length;yt<Wt;yt++)Q[yt]=i.COLOR_ATTACHMENT0+yt;Q.length=pt.length,_t=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,_t=!0);_t&&i.drawBuffers(Q)}function It(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let Nt={[Ts]:i.FUNC_ADD,[Bf]:i.FUNC_SUBTRACT,[Uf]:i.FUNC_REVERSE_SUBTRACT};Nt[Of]=i.MIN,Nt[zf]=i.MAX;let tt={[kf]:i.ZERO,[Hf]:i.ONE,[Vf]:i.SRC_COLOR,[$h]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[Xf]:i.DST_COLOR,[Wf]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[Jh]:i.ONE_MINUS_SRC_ALPHA,[Yf]:i.ONE_MINUS_DST_COLOR,[qf]:i.ONE_MINUS_DST_ALPHA,[$f]:i.CONSTANT_COLOR,[Jf]:i.ONE_MINUS_CONSTANT_COLOR,[Kf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function it(z,rt,Q,_t,pt,yt,Wt,re,dt,qt){if(z===Es){m===!0&&(Ot(i.BLEND),m=!1);return}if(m===!1&&(mt(i.BLEND),m=!0),z!==Df){if(z!==x||qt!==I){if((v!==Ts||T!==Ts)&&(i.blendEquation(i.FUNC_ADD),v=Ts,T=Ts),qt)switch(z){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oe:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",z);break}else switch(z){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oe:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",z);break}S=null,b=null,E=null,M=null,w.set(0,0,0),F=0,x=z,I=qt}return}pt=pt||rt,yt=yt||Q,Wt=Wt||_t,(rt!==v||pt!==T)&&(i.blendEquationSeparate(Nt[rt],Nt[pt]),v=rt,T=pt),(Q!==S||_t!==b||yt!==E||Wt!==M)&&(i.blendFuncSeparate(tt[Q],tt[_t],tt[yt],tt[Wt]),S=Q,b=_t,E=yt,M=Wt),(re.equals(w)===!1||dt!==F)&&(i.blendColor(re.r,re.g,re.b,dt),w.copy(re),F=dt),x=z,I=!1}function lt(z,rt){z.side===Ye?Ot(i.CULL_FACE):mt(i.CULL_FACE);let Q=z.side===sn;rt&&(Q=!Q),St(Q),z.blending===br&&z.transparent===!1?it(Es):it(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let _t=z.stencilWrite;a.setTest(_t),_t&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Dt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(z){D!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),D=z)}function ft(z){z!==Nf?(mt(i.CULL_FACE),z!==k&&(z===Xh?i.cullFace(i.BACK):z===Lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),k=z}function Zt(z){z!==U&&(W&&i.lineWidth(z),U=z)}function Dt(z,rt,Q){z?(mt(i.POLYGON_OFFSET_FILL),(P!==rt||B!==Q)&&(P=rt,B=Q,o.getReversed()&&(rt=-rt,Q=-Q),i.polygonOffset(rt,Q))):Ot(i.POLYGON_OFFSET_FILL)}function Qt(z){z?mt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function ae(z){z===void 0&&(z=i.TEXTURE0+O-1),Z!==z&&(i.activeTexture(z),Z=z)}function le(z,rt,Q){Q===void 0&&(Z===null?Q=i.TEXTURE0+O-1:Q=Z);let _t=K[Q];_t===void 0&&(_t={type:void 0,texture:void 0},K[Q]=_t),(_t.type!==z||_t.texture!==rt)&&(Z!==Q&&(i.activeTexture(Q),Z=Q),i.bindTexture(z,rt||Lt[z]),_t.type=z,_t.texture=rt)}function V(){let z=K[Z];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ze(){try{i.compressedTexImage2D(...arguments)}catch(z){Jt("WebGLState:",z)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(z){Jt("WebGLState:",z)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(z){Jt("WebGLState:",z)}}function wt(){try{i.texSubImage3D(...arguments)}catch(z){Jt("WebGLState:",z)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Jt("WebGLState:",z)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Jt("WebGLState:",z)}}function te(){try{i.texStorage2D(...arguments)}catch(z){Jt("WebGLState:",z)}}function L(){try{i.texStorage3D(...arguments)}catch(z){Jt("WebGLState:",z)}}function A(){try{i.texImage2D(...arguments)}catch(z){Jt("WebGLState:",z)}}function X(){try{i.texImage3D(...arguments)}catch(z){Jt("WebGLState:",z)}}function ht(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function ot(z,rt){f[z]!==rt&&(i.pixelStorei(z,rt),f[z]=rt)}function xt(z){$.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),$.copy(z))}function Et(z){ct.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ct.copy(z))}function et(z,rt){let Q=c.get(rt);Q===void 0&&(Q=new WeakMap,c.set(rt,Q));let _t=Q.get(z);_t===void 0&&(_t=i.getUniformBlockIndex(rt,z.name),i.uniformBlockBinding(rt,_t,_t),Q.set(z,_t))}function st(z,rt,Q){let pt=c.get(rt).get(z);l[pt]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,Q),l[pt]=Q)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,K={},u={},l={},p=new WeakMap,g=[],y=null,m=!1,x=null,v=null,S=null,b=null,T=null,E=null,M=null,w=new At(0,0,0),F=0,I=!1,D=null,k=null,U=null,P=null,B=null,$.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ot,bindFramebuffer:ve,drawBuffers:Vt,useProgram:It,setBlending:it,setMaterial:lt,setFlipSided:St,setCullFace:ft,setLineWidth:Zt,setPolygonOffset:Dt,setScissorTest:Qt,activeTexture:ae,bindTexture:le,unbindTexture:V,compressedTexImage2D:ze,compressedTexImage3D:ce,texImage2D:A,texImage3D:X,pixelStorei:ot,getParameter:ht,updateUBOMapping:et,uniformBlockBinding:st,texStorage2D:te,texStorage3D:L,texSubImage2D:Ae,texSubImage3D:wt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Xt,scissor:xt,viewport:Et,reset:vt}}function SM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,y=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,A){return m?new OffscreenCanvas(L,A):ar("canvas")}function v(L,A,X){let ht=1,ot=te(L);if((ot.width>X||ot.height>X)&&(ht=X/Math.max(ot.width,ot.height)),ht<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let xt=Math.floor(ht*ot.width),Et=Math.floor(ht*ot.height);u===void 0&&(u=x(xt,Et));let et=A?x(xt,Et):u;return et.width=xt,et.height=Et,et.getContext("2d").drawImage(L,0,0,xt,Et),$t("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+xt+"x"+Et+")."),et}else return"data"in L&&$t("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function S(L){return L.generateMipmaps}function b(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(L,A,X,ht,ot,xt=!1){if(L!==null){if(i[L]!==void 0)return i[L];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Et;ht&&(Et=t.get("EXT_texture_norm16"),Et||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=A;if(A===i.RED&&(X===i.FLOAT&&(et=i.R32F),X===i.HALF_FLOAT&&(et=i.R16F),X===i.UNSIGNED_BYTE&&(et=i.R8),X===i.UNSIGNED_SHORT&&Et&&(et=Et.R16_EXT),X===i.SHORT&&Et&&(et=Et.R16_SNORM_EXT)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.R8UI),X===i.UNSIGNED_SHORT&&(et=i.R16UI),X===i.UNSIGNED_INT&&(et=i.R32UI),X===i.BYTE&&(et=i.R8I),X===i.SHORT&&(et=i.R16I),X===i.INT&&(et=i.R32I)),A===i.RG&&(X===i.FLOAT&&(et=i.RG32F),X===i.HALF_FLOAT&&(et=i.RG16F),X===i.UNSIGNED_BYTE&&(et=i.RG8),X===i.UNSIGNED_SHORT&&Et&&(et=Et.RG16_EXT),X===i.SHORT&&Et&&(et=Et.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RG8UI),X===i.UNSIGNED_SHORT&&(et=i.RG16UI),X===i.UNSIGNED_INT&&(et=i.RG32UI),X===i.BYTE&&(et=i.RG8I),X===i.SHORT&&(et=i.RG16I),X===i.INT&&(et=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGB8UI),X===i.UNSIGNED_SHORT&&(et=i.RGB16UI),X===i.UNSIGNED_INT&&(et=i.RGB32UI),X===i.BYTE&&(et=i.RGB8I),X===i.SHORT&&(et=i.RGB16I),X===i.INT&&(et=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),X===i.UNSIGNED_INT&&(et=i.RGBA32UI),X===i.BYTE&&(et=i.RGBA8I),X===i.SHORT&&(et=i.RGBA16I),X===i.INT&&(et=i.RGBA32I)),A===i.RGB&&(X===i.UNSIGNED_SHORT&&Et&&(et=Et.RGB16_EXT),X===i.SHORT&&Et&&(et=Et.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),A===i.RGBA){let st=xt?lo:fe.getTransfer(ot);X===i.FLOAT&&(et=i.RGBA32F),X===i.HALF_FLOAT&&(et=i.RGBA16F),X===i.UNSIGNED_BYTE&&(et=st===Me?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Et&&(et=Et.RGBA16_EXT),X===i.SHORT&&Et&&(et=Et.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function M(L,A){let X;return L?A===null||A===$n||A===Cs?X=i.DEPTH24_STENCIL8:A===Un?X=i.DEPTH32F_STENCIL8:A===wr&&(X=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===$n||A===Cs?X=i.DEPTH_COMPONENT24:A===Un?X=i.DEPTH_COMPONENT32F:A===wr&&(X=i.DEPTH_COMPONENT16),X}function w(L,A){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==gn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function F(L){let A=new WeakRef(L);n.get(L).__ref=A,g.add(A),y.register(L,A,A)}function I(L){let A=n.get(L).__ref;A!==void 0&&(g.delete(A),y.unregister(A))}function D(L){U(L.target)}function k(L){P(L.target)}function U(L){L.removeEventListener("dispose",D),I(L),O(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function P(L){L.removeEventListener("dispose",k),I(L),J(L)}function B(){for(let L of g){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?P(A):U(A))}g.clear(),f.clear()}function O(L){let A=n.get(L);if(A.__webglInit===void 0)return;let X=L.source,ht=p.get(X);if(ht){let ot=ht[A.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&W(L),Object.keys(ht).length===0&&p.delete(X)}n.remove(L)}function W(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let X=L.source,ht=p.get(X);delete ht[A.__cacheKey],o.memory.textures--}function J(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&U(X),L.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(A.__webglFramebuffer[ot]))for(let xt=0;xt<A.__webglFramebuffer[ot].length;xt++)i.deleteFramebuffer(A.__webglFramebuffer[ot][xt]);else i.deleteFramebuffer(A.__webglFramebuffer[ot]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ot])}else{if(Array.isArray(A.__webglFramebuffer))for(let ot=0;ot<A.__webglFramebuffer.length;ot++)i.deleteFramebuffer(A.__webglFramebuffer[ot]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ot=0;ot<A.__webglColorRenderbuffer.length;ot++)A.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ot]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ht=L.textures;for(let ot=0,xt=ht.length;ot<xt;ot++){let Et=n.get(ht[ot]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(ht[ot])}n.remove(L)}let G=0;function Z(){G=0}function K(){return G}function nt(L){G=L}function gt(){let L=G;return L>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function $(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ct(L,A){let X=n.get(L);if(L.isVideoTexture&&Ue(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let ht=L.image;if(ht===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(X,L,A);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function bt(L,A){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){lt(X,L,A);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function Lt(L,A){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){lt(X,L,A);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function mt(L,A){let X=n.get(L);if(L.version>0&&X.__version!==L.version){St(X,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}let Ot={[oi]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[rl]:i.MIRRORED_REPEAT},ve={[nn]:i.NEAREST,[ep]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[zl]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Vt={[rp]:i.NEVER,[fu]:i.ALWAYS,[op]:i.LESS,[uu]:i.LEQUAL,[ap]:i.EQUAL,[du]:i.GEQUAL,[lp]:i.GREATER,[cp]:i.NOTEQUAL};function It(L,A){if(A.type===Un&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===gn||A.magFilter===zl||A.magFilter===Uo||A.magFilter===Ii||A.minFilter===gn||A.minFilter===zl||A.minFilter===Uo||A.minFilter===Ii)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Ot[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ot[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ot[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ve[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ve[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===nn||A.minFilter!==Uo&&A.minFilter!==Ii||A.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Nt(L,A){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",D),F(A));let ht=A.source,ot=p.get(ht);ot===void 0&&(ot={},p.set(ht,ot));let xt=$(A);if(xt!==L.__cacheKey){ot[xt]===void 0&&(ot[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ot[xt].usedTimes++;let Et=ot[L.__cacheKey];Et!==void 0&&(ot[L.__cacheKey].usedTimes--,Et.usedTimes===0&&W(A)),L.__cacheKey=xt,L.__webglTexture=ot[xt].texture}return X}function tt(L,A,X){return Math.floor(Math.floor(L/X)/A)}function it(L,A,X,ht){let xt=L.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,X,ht,A.data);else{xt.sort((z,rt)=>z.start-rt.start);let Et=0;for(let z=1;z<xt.length;z++){let rt=xt[Et],Q=xt[z],_t=rt.start+rt.count,pt=tt(Q.start,A.width,4),yt=tt(rt.start,A.width,4);Q.start<=_t+1&&pt===yt&&tt(Q.start+Q.count-1,A.width,4)===pt?rt.count=Math.max(rt.count,Q.start+Q.count-rt.start):(++Et,xt[Et]=Q)}xt.length=Et+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let z=0,rt=xt.length;z<rt;z++){let Q=xt[z],_t=Math.floor(Q.start/4),pt=Math.ceil(Q.count/4),yt=_t%A.width,Wt=Math.floor(_t/A.width),re=pt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Wt,re,dt,X,ht,A.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function lt(L,A,X){let ht=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ht=i.TEXTURE_3D);let ot=Nt(L,A),xt=A.source;e.bindTexture(ht,L.__webglTexture,i.TEXTURE0+X);let Et=n.get(xt);if(xt.version!==Et.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let dt=fe.getPrimaries(fe.workingColorSpace),qt=A.colorSpace===Li?null:fe.getPrimaries(A.colorSpace),se=A.colorSpace===Li||dt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let st=v(A.image,!1,s.maxTextureSize);st=Xt(A,st);let vt=r.convert(A.format,A.colorSpace),z=r.convert(A.type),rt=E(A.internalFormat,vt,z,A.normalized,A.colorSpace,A.isVideoTexture);It(ht,A);let Q,_t=A.mipmaps,pt=A.isVideoTexture!==!0,yt=Et.__version===void 0||ot===!0,Wt=xt.dataReady,re=w(A,st);if(A.isDepthTexture)rt=M(A.format===Ni,A.type),yt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,rt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,rt,st.width,st.height,0,vt,z,null));else if(A.isDataTexture)if(_t.length>0){pt&&yt&&e.texStorage2D(i.TEXTURE_2D,re,rt,_t[0].width,_t[0].height);for(let dt=0,qt=_t.length;dt<qt;dt++)Q=_t[dt],pt?Wt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Q.width,Q.height,vt,z,Q.data):e.texImage2D(i.TEXTURE_2D,dt,rt,Q.width,Q.height,0,vt,z,Q.data);A.generateMipmaps=!1}else pt?(yt&&e.texStorage2D(i.TEXTURE_2D,re,rt,st.width,st.height),Wt&&it(A,st,vt,z)):e.texImage2D(i.TEXTURE_2D,0,rt,st.width,st.height,0,vt,z,st.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){pt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,rt,_t[0].width,_t[0].height,st.depth);for(let dt=0,qt=_t.length;dt<qt;dt++)if(Q=_t[dt],A.format!==Kn)if(vt!==null)if(pt){if(Wt)if(A.layerUpdates.size>0){let se=_u(Q.width,Q.height,A.format,A.type);for(let Rt of A.layerUpdates){let Se=Q.data.subarray(Rt*se/Q.data.BYTES_PER_ELEMENT,(Rt+1)*se/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Rt,Q.width,Q.height,1,vt,Se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Q.width,Q.height,st.depth,vt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,rt,Q.width,Q.height,st.depth,0,Q.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Q.width,Q.height,st.depth,vt,z,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,rt,Q.width,Q.height,st.depth,0,vt,z,Q.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{pt&&yt&&e.texStorage2D(i.TEXTURE_2D,re,rt,_t[0].width,_t[0].height);for(let dt=0,qt=_t.length;dt<qt;dt++)Q=_t[dt],A.format!==Kn?vt!==null?pt?Wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Q.width,Q.height,vt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,rt,Q.width,Q.height,0,Q.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Wt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Q.width,Q.height,vt,z,Q.data):e.texImage2D(i.TEXTURE_2D,dt,rt,Q.width,Q.height,0,vt,z,Q.data)}else if(A.isDataArrayTexture)if(pt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,rt,st.width,st.height,st.depth),Wt)if(A.layerUpdates.size>0){let dt=_u(st.width,st.height,A.format,A.type);for(let qt of A.layerUpdates){let se=st.data.subarray(qt*dt/st.data.BYTES_PER_ELEMENT,(qt+1)*dt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,st.width,st.height,1,vt,z,se)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,z,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,st.width,st.height,st.depth,0,vt,z,st.data);else if(A.isData3DTexture)pt?(yt&&e.texStorage3D(i.TEXTURE_3D,re,rt,st.width,st.height,st.depth),Wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,z,st.data)):e.texImage3D(i.TEXTURE_3D,0,rt,st.width,st.height,st.depth,0,vt,z,st.data);else if(A.isFramebufferTexture){if(yt)if(pt)e.texStorage2D(i.TEXTURE_2D,re,rt,st.width,st.height);else{let dt=st.width,qt=st.height;for(let se=0;se<re;se++)e.texImage2D(i.TEXTURE_2D,se,rt,dt,qt,0,vt,z,null),dt>>=1,qt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),st.parentNode!==dt){dt.appendChild(st),f.add(A),dt.onpaint=qt=>{let se=qt.changedElements;for(let Rt of f)se.includes(Rt.image)&&(Rt.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{let se=i.RGBA,Rt=i.RGBA,Se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,Rt,Se,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(pt&&yt){let dt=te(_t[0]);e.texStorage2D(i.TEXTURE_2D,re,rt,dt.width,dt.height)}for(let dt=0,qt=_t.length;dt<qt;dt++)Q=_t[dt],pt?Wt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,vt,z,Q):e.texImage2D(i.TEXTURE_2D,dt,rt,vt,z,Q);A.generateMipmaps=!1}else if(pt){if(yt){let dt=te(st);e.texStorage2D(i.TEXTURE_2D,re,rt,dt.width,dt.height)}Wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,z,st)}else e.texImage2D(i.TEXTURE_2D,0,rt,vt,z,st);S(A)&&A.mipmapsAutoUpdate===!0&&b(ht),Et.__version=xt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function St(L,A,X){if(A.image.length!==6)return;let ht=Nt(L,A),ot=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);let xt=n.get(ot);if(ot.version!==xt.__version||ht===!0){e.activeTexture(i.TEXTURE0+X);let Et=fe.getPrimaries(fe.workingColorSpace),et=A.colorSpace===Li?null:fe.getPrimaries(A.colorSpace),st=A.colorSpace===Li||Et===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let vt=A.isCompressedTexture||A.image[0].isCompressedTexture,z=A.image[0]&&A.image[0].isDataTexture,rt=[];for(let Rt=0;Rt<6;Rt++)!vt&&!z?rt[Rt]=v(A.image[Rt],!0,s.maxCubemapSize):rt[Rt]=z?A.image[Rt].image:A.image[Rt],rt[Rt]=Xt(A,rt[Rt]);let Q=rt[0],_t=r.convert(A.format,A.colorSpace),pt=r.convert(A.type),yt=E(A.internalFormat,_t,pt,A.normalized,A.colorSpace),Wt=A.isVideoTexture!==!0,re=xt.__version===void 0||ht===!0,dt=ot.dataReady,qt=w(A,Q);It(i.TEXTURE_CUBE_MAP,A);let se;if(A.isDepthTexture){if(yt=M(A.format===Ni,A.type),re)if(Wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,Q.width,Q.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,yt,Q.width,Q.height,0,_t,pt,null)}else if(vt){Wt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,yt,Q.width,Q.height);for(let Rt=0;Rt<6;Rt++){se=rt[Rt].mipmaps;for(let Se=0;Se<se.length;Se++){let je=se[Se];A.format!==Kn?_t!==null?Wt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se,0,0,je.width,je.height,_t,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se,yt,je.width,je.height,0,je.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se,0,0,je.width,je.height,_t,pt,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se,yt,je.width,je.height,0,_t,pt,je.data)}}}else{if(se=A.mipmaps,Wt&&re){se.length>0&&qt++;let Rt=te(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,yt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(z){Wt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,rt[Rt].width,rt[Rt].height,_t,pt,rt[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,yt,rt[Rt].width,rt[Rt].height,0,_t,pt,rt[Rt].data);for(let Se=0;Se<se.length;Se++){let Wi=se[Se].image[Rt].image;Wt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se+1,0,0,Wi.width,Wi.height,_t,pt,Wi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se+1,yt,Wi.width,Wi.height,0,_t,pt,Wi.data)}}else{Wt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,_t,pt,rt[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,yt,_t,pt,rt[Rt]);for(let Se=0;Se<se.length;Se++){let je=se[Se];Wt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se+1,0,0,_t,pt,je.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se+1,yt,_t,pt,je.image[Rt])}}}S(A)&&A.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),xt.__version=ot.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ft(L,A,X,ht,ot,xt){let Et=r.convert(X.format,X.colorSpace),et=r.convert(X.type),st=E(X.internalFormat,Et,et,X.normalized,X.colorSpace),vt=n.get(A),z=n.get(X);if(z.__renderTarget=A,!vt.__hasExternalTextures){let rt=Math.max(1,A.width>>xt),Q=Math.max(1,A.height>>xt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,xt,st,rt,Q,A.depth,0,Et,et,null):e.texImage2D(ot,xt,st,rt,Q,0,Et,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),wt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ot,z.__webglTexture,0,Ae(A)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ot,z.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(L,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let ht=A.depthTexture,ot=ht&&ht.isDepthTexture?ht.type:null,xt=M(A.stencilBuffer,ot),Et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(A),xt,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(A),xt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,xt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,L)}else{let ht=A.textures;for(let ot=0;ot<ht.length;ot++){let xt=ht[ot],Et=r.convert(xt.format,xt.colorSpace),et=r.convert(xt.type),st=E(xt.internalFormat,Et,et,xt.normalized,xt.colorSpace);wt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(A),st,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(A),st,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,st,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(L,A,X){let ht=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(A.depthTexture);ot.__renderTarget=A;let xt=ht?A.depthTexture.image[0]:A.depthTexture.image;(!ot.__webglTexture||xt.width!==A.width||xt.height!==A.height)&&(xt.width=A.width,xt.height=A.height,A.depthTexture.needsUpdate=!0),ht?mt(A.depthTexture,0):ct(A.depthTexture,0);let Et=ot.__webglTexture,et=Ae(A),st=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,vt=A.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ri)wt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,st,Et,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,vt,st,Et,0);else if(A.depthTexture.format===Ni)wt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,st,Et,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,vt,st,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(L){let A=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ht=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ht){let ot=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ht.removeEventListener("dispose",ot)};ht.addEventListener("dispose",ot),A.__depthDisposeCallback=ot}A.__boundDepthTexture=ht}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let ht=0;ht<6;ht++)Dt(A.__webglFramebuffer[ht],L,ht);else L.texture.mipmaps.length>0?Dt(A.__webglFramebuffer[0],L,0):Dt(A.__webglFramebuffer,L,0);else if(X){A.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ht]),A.__webglDepthbuffer[ht]===void 0)A.__webglDepthbuffer[ht]=i.createRenderbuffer(),Zt(A.__webglDepthbuffer[ht],L,!1);else{let ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,xt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Zt(A.__webglDepthbuffer,L,!1);else{let ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(L,A,X){let ht=n.get(L);A!==void 0&&ft(ht.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Qt(L)}function le(L){let A=L.texture,X=n.get(L),ht=n.get(A);L.addEventListener("dispose",k),F(L);let ot=L.textures,xt=L.isWebGLCubeRenderTarget===!0,Et=ot.length>1;if(Et||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=A.version,o.memory.textures++),xt){X.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps.length>0){X.__webglFramebuffer[et]=[];for(let st=0;st<A.mipmaps.length;st++)X.__webglFramebuffer[et][st]=i.createFramebuffer()}else X.__webglFramebuffer[et]=i.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)X.__webglFramebuffer[et]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Et)for(let et=0,st=ot.length;et<st;et++){let vt=n.get(ot[et]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&wt(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let et=0;et<ot.length;et++){let st=ot[et];X.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[et]);let vt=r.convert(st.format,st.colorSpace),z=r.convert(st.type),rt=E(st.internalFormat,vt,z,st.normalized,st.colorSpace,L.isXRRenderTarget===!0),Q=Ae(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,rt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,X.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),It(i.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)ft(X.__webglFramebuffer[et][st],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,st);else ft(X.__webglFramebuffer[et],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(A)?b(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let et=0,st=ot.length;et<st;et++){let vt=ot[et],z=n.get(vt),rt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(rt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,z.__webglTexture),It(rt,vt),ft(X.__webglFramebuffer,L,vt,i.COLOR_ATTACHMENT0+et,rt,0),S(vt)&&b(rt)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ht.__webglTexture),It(et,A),A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)ft(X.__webglFramebuffer[st],L,A,i.COLOR_ATTACHMENT0,et,st);else ft(X.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,et,0);S(A)?b(et):A.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Qt(L)}function V(L){let A=L.textures;for(let X=0,ht=A.length;X<ht;X++){let ot=A[X];if(S(ot)&&ot.mipmapsAutoUpdate===!0){let xt=T(L),Et=n.get(ot).__webglTexture;e.bindTexture(xt,Et),b(xt),e.unbindTexture()}}}let ze=[];function ce(L){if(L.samples>0){if(wt(L)===!1){let A=L.textures,X=L.width,ht=L.height,ot=i.COLOR_BUFFER_BIT,xt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(L),et=A.length>1;if(et)for(let vt=0;vt<A.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let vt=0;vt<A.length;vt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[vt]);let z=n.get(A[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,X,ht,0,0,X,ht,ot,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+vt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ze.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let vt=0;vt<A.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[vt]);let z=n.get(A[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ae(L){return Math.min(s.maxSamples,L.samples)}function wt(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ue(L){let A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Xt(L,A){let X=L.colorSpace,ht=L.format,ot=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==ao&&X!==Li&&(fe.getTransfer(X)===Me?(ht!==Kn||ot!==bn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",X)),A}function te(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=Z,this.getTextureUnits=K,this.setTextureUnits=nt,this.setTexture2D=ct,this.setTexture2DArray=bt,this.setTexture3D=Lt,this.setTextureCube=mt,this.rebindTextures=ae,this.setupRenderTarget=le,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=wt,this.dispose=B}function wM(i,t){function e(n,s=Li){let r,o=fe.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ru)return i.BYTE;if(n===ou)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===hu)return i.RGB;if(n===Kn)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===es)return i.RG;if(n===ql)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===Oo||n===zo||n===ko||n===Ho)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Zl||n===$l||n===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===jl||n===Ql||n===tc||n===ec||n===Vo||n===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===jl)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===yc||n===vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===Mc||n===Go||n===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var EM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TM=`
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

}`,Fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:EM,fragmentShader:TM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new at(new ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new Fu,x={},v=e.getContextAttributes(),S=null,b=null,T=[],E=[],M=new ut,w=null,F=null,I=new en;I.viewport=new Fe;let D=new en;D.viewport=new Fe;let k=[I,D],U=new Dl,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ct=T[$];return ct===void 0&&(ct=new ur,T[$]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function($){let ct=T[$];return ct===void 0&&(ct=new ur,T[$]=ct),ct.getGripSpace()},this.getHand=function($){let ct=T[$];return ct===void 0&&(ct=new ur,T[$]=ct),ct.getHandSpace()};function O($){let ct=E.indexOf($.inputSource);if(ct===-1)return;let bt=T[ct];bt!==void 0&&(bt.update($.inputSource,$.frame,c||o),bt.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",J);for(let $=0;$<T.length;$++){let ct=E[$];ct!==null&&(E[$]=null,T[$].disconnect(ct))}P=null,B=null,m.reset();for(let $ in x)delete x[$];if(t.setRenderTarget(S),p=null,u=null,f=null,s=null,b=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(M.width,M.height,!1),F!==null){let $=F.camera;$.fov=F.fov,$.zoom=F.zoom,$.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",W),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(M),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Lt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?Ni:Ri,Lt=v.stencil?Cs:$n);let Ot={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Rn(u.textureWidth,u.textureHeight,{format:Kn,type:bn,depthTexture:new Ci(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Rn(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J($){for(let ct=0;ct<$.removed.length;ct++){let bt=$.removed[ct],Lt=E.indexOf(bt);Lt>=0&&(E[Lt]=null,T[Lt].disconnect(bt))}for(let ct=0;ct<$.added.length;ct++){let bt=$.added[ct],Lt=E.indexOf(bt);if(Lt===-1){for(let Ot=0;Ot<T.length;Ot++)if(Ot>=E.length){E.push(bt),Lt=Ot;break}else if(E[Ot]===null){E[Ot]=bt,Lt=Ot;break}if(Lt===-1)break}let mt=T[Lt];mt&&mt.connect(bt)}}function G($,ct){ct===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ct.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ct=$.near,bt=$.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),U.near=D.near=I.near=ct,U.far=D.far=I.far=bt,(P!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,B=U.far),U.layers.mask=$.layers.mask|6,I.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let Lt=$.parent,mt=U.cameras;G(U,Lt);for(let Ot=0;Ot<mt.length;Ot++)G(mt[Ot],Lt);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&$.isPerspectiveCamera&&(F={camera:$,fov:$.fov,zoom:$.zoom}),Z($,U,Lt)};function Z($,ct,bt){bt===null?$.matrix.copy(ct.matrixWorld):($.matrix.copy(bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ct.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ct.projectionMatrix),$.projectionMatrixInverse.copy(ct.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=al*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function($){return x[$]};let K=null;function nt($,ct){if(h=ct.getViewerPose(c||o),g=ct,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Lt=!1;bt.length!==U.cameras.length&&(U.cameras.length=0,Lt=!0);for(let Vt=0;Vt<bt.length;Vt++){let It=bt[Vt],Nt=null;if(p!==null)Nt=p.getViewport(It);else{let it=f.getViewSubImage(u,It);Nt=it.viewport,Vt===0&&(t.setRenderTargetTextures(b,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(b))}let tt=k[Vt];tt===void 0&&(tt=new en,tt.layers.enable(Vt),tt.viewport=new Fe,k[Vt]=tt),tt.matrix.fromArray(It.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(It.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),Vt===0&&(U.matrix.copy(tt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Lt===!0&&U.cameras.push(tt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Vt=f.getDepthInformation(bt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,s.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Vt=0;Vt<bt.length;Vt++){let It=bt[Vt].camera;if(It){let Nt=x[It];Nt||(Nt=new _o,x[It]=Nt);let tt=f.getCameraImage(It);Nt.sourceTexture=tt}}}}for(let bt=0;bt<T.length;bt++){let Lt=E[bt],mt=T[bt];Lt!==null&&mt!==void 0&&mt.update(Lt,ct,c||o)}K&&K($,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}let gt=new Yp;gt.setAnimationLoop(nt),this.setAnimationLoop=function($){K=$},this.dispose=function(){}}},AM=new me,im=new ee;im.set(-1,0,0,0,1,0,0,0,1);function RM(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,xu(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,S,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&p(m,x,b)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,S):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===sn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===sn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),S=v.envMap,b=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(AM.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(im),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=S*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===sn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function CM(i,t,e,n){let s={},r={};function o(v,S){let b=S.program;n.uniformBlockBinding(v,b,s[v.id])}function a(v,S){let b=s[v.id];b===void 0&&(g(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(v,T);let E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let S=i.createBuffer(),b=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],b=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,M=b.length;E<M;E++){let w=b[E];if(Array.isArray(w))for(let F=0,I=w.length;F<I;F++)h(w[F],E,F,T);else h(w,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,b,T){if(u(v,S,b,T)===!0){let E=v.__offset,M=v.value;if(Array.isArray(M)){let w=0;for(let F=0;F<M.length;F++){let I=M[F],D=y(I,!0);f(I,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function f(v,S,b){typeof v=="number"||typeof v=="boolean"?S[b]=v:v.isMatrix3?(S[b]=v.elements[0],S[b+1]=v.elements[1],S[b+2]=v.elements[2],S[b+3]=0,S[b+4]=v.elements[3],S[b+5]=v.elements[4],S[b+6]=v.elements[5],S[b+7]=0,S[b+8]=v.elements[6],S[b+9]=v.elements[7],S[b+10]=v.elements[8],S[b+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-b),b):v.toArray(S,b)}function u(v,S,b,T){let E=v.value,M=S+"_"+b;if(Array.isArray(E)){T[M]===void 0&&(T[M]=[]);let w=T[M],F=!1;for(let I=0;I<E.length;I++)p(E[I],w,I)===!0&&(F=!0);return F}return p(E,T,M)}function p(v,S,b){if(S[b]===void 0)return typeof v=="number"||typeof v=="boolean"?S[b]=v:ArrayBuffer.isView(v)?S[b]=v.slice():S[b]=v.clone(),!0;{let T=S[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let S=v.uniforms,b=0,T=16;for(let M=0,w=S.length;M<w;M++){let F=Array.isArray(S[M])?S[M]:[S[M]];for(let I=0,D=F.length;I<D;I++){let k=F[I],U=Array.isArray(k.value)?k.value:[k.value],P=Array.isArray(S[M])||Array.isArray(k.value),B=b;for(let W=0,J=U.length;W<J;W++){let G=U[W],Z=y(G,P),K=b%T,nt=K%Z.boundary,gt=K+nt;b+=nt,gt!==0&&T-gt<Z.storage&&(b+=T-gt),W===0&&(B=b),b+=Z.storage}let O=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new O((b-B)/Float32Array.BYTES_PER_ELEMENT),k.__offset=B}}let E=b%T;return E>0&&(b+=T-E),v.__size=b,v.__cache={},this}function y(v,S){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var PM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function IM(){return pi===null&&(pi=new mo(PM,16,16,es,Jn),pi.name="DFG_LUT",pi.minFilter=gn,pi.magFilter=gn,pi.wrapS=ri,pi.wrapT=ri,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Tr=class{constructor(t={}){let{canvas:e=hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=bn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=p,m=new Set([Xl,ql,Wl]),x=new Set([bn,$n,wr,Cs,Hl,Vl]),v=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,E=null,M=[],w=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,k=null,U=null,P=null,B=null;this._outputColorSpace=we;let O=0,W=0,J=null,G=-1,Z=null,K=new Fe,nt=new Fe,gt=null,$=new At(0),ct=0,bt=e.width,Lt=e.height,mt=1,Ot=null,ve=null,Vt=new Fe(0,0,bt,Lt),It=new Fe(0,0,bt,Lt),Nt=!1,tt=new Ki,it=new dl,lt=!1,St=!1,ft=new me,Zt=new N,Dt=new Fe,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function le(){return J===null?mt:1}let V=n;function ze(R,H){return e.getContext(R,H)}let ce,Ae,wt,Ue,Xt,te,L,A,X,ht,ot,xt,Et,et,st,vt,z,rt,Q,_t,pt,yt,Wt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),V===null){let H="webgl2";if(V=ze(H,R),V===null)throw ze(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(R){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Jt("WebGLRenderer: "+R.message),R}function re(){ce=new Vv(V),ce.init(),pt=new wM(V,ce),Ae=new Iv(V,ce,t,pt),wt=new bM(V,ce),Ae.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),U=V.createFramebuffer(),P=V.createFramebuffer(),B=V.createFramebuffer(),Ue=new qv(V),Xt=new lM,te=new SM(V,ce,wt,Xt,Ae,pt,Ue),L=new Hv(I),A=new Yg(V),yt=new Cv(V,A),X=new Gv(V,A,Ue,yt),ht=new Yv(V,X,A,yt,Ue),rt=new Xv(V,Ae,te),st=new Nv(Xt),ot=new aM(I,L,ce,Ae,yt,st),xt=new RM(I,Xt),Et=new hM,et=new gM(ce),z=new Rv(I,L,wt,ht,g,l),vt=new MM(I,ht,Ae),Wt=new CM(V,Ue,Ae,wt),Q=new Pv(V,ce,Ue),_t=new Wv(V,ce,Ue),Ue.programs=ot.programs,I.capabilities=Ae,I.extensions=ce,I.properties=Xt,I.renderLists=Et,I.shadowMap=vt,I.state=wt,I.info=Ue}y!==bn&&(F=new $v(y,e.width,e.height,a,s,r));let dt=new Du(I,V);this.xr=dt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=ce.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ce.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(R){R!==void 0&&(mt=R,this.setSize(bt,Lt,!1))},this.getSize=function(R){return R.set(bt,Lt)},this.setSize=function(R,H,j=!0){if(dt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=R,Lt=H,e.width=Math.floor(R*mt),e.height=Math.floor(H*mt),j===!0&&(e.style.width=R+"px",e.style.height=H+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(bt*mt,Lt*mt).floor()},this.setDrawingBufferSize=function(R,H,j){bt=R,Lt=H,mt=j,e.width=Math.floor(R*j),e.height=Math.floor(H*j),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(y===bn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(K)},this.getViewport=function(R){return R.copy(Vt)},this.setViewport=function(R,H,j,q){R.isVector4?Vt.set(R.x,R.y,R.z,R.w):Vt.set(R,H,j,q),wt.viewport(K.copy(Vt).multiplyScalar(le()).round())},this.getScissor=function(R){return R.copy(It)},this.setScissor=function(R,H,j,q){R.isVector4?It.set(R.x,R.y,R.z,R.w):It.set(R,H,j,q),wt.scissor(nt.copy(It).multiplyScalar(le()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(R){wt.setScissorTest(Nt=R)},this.setOpaqueSort=function(R){Ot=R},this.setTransparentSort=function(R){ve=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,j=!0){let q=0;if(R){let Y=!1;if(J!==null){let Tt=J.texture.format;Y=m.has(Tt)}if(Y){let Tt=J.texture.type,Bt=x.has(Tt),Mt=z.getClearColor(),Pt=z.getClearAlpha(),Ht=Mt.r,ie=Mt.g,ue=Mt.b;Bt?(v[0]=Ht,v[1]=ie,v[2]=ue,v[3]=Pt,V.clearBufferuiv(V.COLOR,0,v)):(S[0]=Ht,S[1]=ie,S[2]=ue,S[3]=Pt,V.clearBufferiv(V.COLOR,0,S))}else q|=V.COLOR_BUFFER_BIT}H&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),z.dispose(),Et.dispose(),et.dispose(),te.dispose(),Xt.dispose(),L.dispose(),ht.dispose(),X.dispose(),yt.dispose(),Wt.dispose(),ot.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Id),dt.removeEventListener("sessionend",Nd),as.stop()};function qt(R){R.preventDefault(),co("WebGLRenderer: Context Lost."),D=!0}function se(){co("WebGLRenderer: Context Restored."),D=!1;let R=Ue.autoReset,H=vt.enabled,j=vt.autoUpdate,q=vt.needsUpdate,Y=vt.type;re(),Ue.autoReset=R,vt.enabled=H,vt.autoUpdate=j,vt.needsUpdate=q,vt.type=Y}function Rt(R){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Se(R){let H=R.target;H.removeEventListener("dispose",Se),je(H)}function je(R){Wi(R),Xt.remove(R)}function Wi(R){let H=Xt.get(R).programs;H!==void 0&&(H.forEach(function(j){ot.releaseProgram(j)}),R.isShaderMaterial&&ot.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,j,q,Y,Tt){H===null&&(H=Qt);let Bt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Mt=F0(R,H,j,q,Y);wt.setMaterial(q,Bt);let Pt=j.index,Ht=1;if(q.wireframe===!0){if(Pt=X.getWireframeAttribute(j),Pt===void 0)return;Ht=2}let ie=j.drawRange,ue=j.attributes.position,zt=ie.start*Ht,de=(ie.start+ie.count)*Ht;Tt!==null&&(zt=Math.max(zt,Tt.start*Ht),de=Math.min(de,(Tt.start+Tt.count)*Ht)),Pt!==null?(zt=Math.max(zt,0),de=Math.min(de,Pt.count)):ue!=null&&(zt=Math.max(zt,0),de=Math.min(de,ue.count));let ke=de-zt;if(ke<0||ke===1/0)return;yt.setup(Y,q,Mt,j,Pt);let Ce,Re=Q;if(Pt!==null&&(Ce=A.get(Pt),Re=_t,Re.setIndex(Ce)),Y.isMesh)q.wireframe===!0?(wt.setLineWidth(q.wireframeLinewidth*le()),Re.setMode(V.LINES)):Re.setMode(V.TRIANGLES);else if(Y.isLine){let ln=q.linewidth;ln===void 0&&(ln=1),wt.setLineWidth(ln*le()),Y.isLineSegments?Re.setMode(V.LINES):Y.isLineLoop?Re.setMode(V.LINE_LOOP):Re.setMode(V.LINE_STRIP)}else Y.isPoints?Re.setMode(V.POINTS):Y.isSprite&&Re.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ln=Y._multiDrawStarts,kt=Y._multiDrawCounts,pn=Y._multiDrawCount,_e=Pt?A.get(Pt).bytesPerElement:1,ls=Xt.get(q).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)ls.setValue(V,"_gl_DrawID",cn),Re.render(ln[cn]/_e,kt[cn])}else if(Y.isInstancedMesh)Re.renderInstances(zt,ke,Y.count);else if(j.isInstancedBufferGeometry){let ln=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,kt=Math.min(j.instanceCount,ln);Re.renderInstances(zt,ke,kt)}else Re.render(zt,ke)};function Pd(R,H,j,q){k!==null&&R.isNodeMaterial&&k.setObject(q,R),lt===!0&&st.setState(R,j,!1),R.transparent===!0&&R.side===Ye&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,qr(R,H,q),R.side=Bn,R.needsUpdate=!0,qr(R,H,q),R.side=Ye):qr(R,H,q)}this.compile=function(R,H,j=null){j===null&&(j=R),k!==null&&k.renderStart(R,H,j),E=et.get(j),E.init(H),w.push(E),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),R!==j&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),St=this.localClippingEnabled,lt=st.init(this.clippingPlanes,St),lt===!0&&st.setGlobalState(this.clippingPlanes,H),k!==null&&vt.render(E.state.shadowsArray,j,H);let q=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Tt=Y.material;if(Tt)if(Array.isArray(Tt))for(let Bt=0;Bt<Tt.length;Bt++){let Mt=Tt[Bt];Pd(Mt,j,H,Y),q.add(Mt)}else Pd(Tt,j,H,Y),q.add(Tt)}),E=w.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(R,H,j=null){let q=this.compile(R,H,j);return new Promise(Y=>{function Tt(){if(q.forEach(function(Bt){let Pt=Xt.get(Bt).currentProgram;(Pt===void 0||Pt.isReady())&&q.delete(Bt)}),q.size===0){Y(R);return}setTimeout(Tt,10)}ce.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let sh=null;function N0(R){sh&&sh(R)}function Id(){as.stop()}function Nd(){as.start()}let as=new Yp;as.setAnimationLoop(N0),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(R){sh=R,dt.setAnimationLoop(R),R===null?as.stop():as.start()},dt.addEventListener("sessionstart",Id),dt.addEventListener("sessionend",Nd),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(R,H);let j=dt.enabled===!0&&dt.isPresenting===!0,q=F!==null&&(J===null||j)&&F.begin(I,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(H),H=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,H,J),E=et.get(R,w.length),E.init(H),E.state.textureUnits=te.getTextureUnits(),w.push(E),ft.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?it.setFromArrayCamera(H):tt.setFromProjectionMatrix(ft,Dn,H.reversedDepth),St=this.localClippingEnabled,lt=st.init(this.clippingPlanes,St),T=Et.get(R,M.length),T.init(),M.push(T),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Bt=I.xr.getDepthSensingMesh();Bt!==null&&rh(Bt,H,-1/0,I.sortObjects)}rh(R,H,0,I.sortObjects),T.finish(),k!==null&&k.updateLights(E.state.lightsArray),I.sortObjects===!0&&T.sort(Ot,ve),ae=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ae&&z.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),lt===!0&&st.beginShadows();let Y=E.state.shadowsArray;if(vt.render(Y,R,H),lt===!0&&st.endShadows(),(q&&F.hasRenderPass())===!1){let Bt=T.opaque,Mt=T.transmissive;if(E.setupLights(),H.isArrayCamera){let Pt=H.cameras;if(Mt.length>0)for(let Ht=0,ie=Pt.length;Ht<ie;Ht++){let ue=Pt[Ht];Fd(Bt,Mt,R,ue)}ae&&z.render(R);for(let Ht=0,ie=Pt.length;Ht<ie;Ht++){let ue=Pt[Ht];Ld(T,R,ue,ue.viewport)}}else Mt.length>0&&Fd(Bt,Mt,R,H),ae&&z.render(R),Ld(T,R,H)}J!==null&&W===0&&(te.updateMultisampleRenderTarget(J),te.updateRenderTargetMipmap(J)),q&&F.end(I),R.isScene===!0&&R.onAfterRender(I,R,H),yt.resetDefaultState(),G=-1,Z=null,w.pop(),w.length>0?(E=w[w.length-1],te.setTextureUnits(E.state.textureUnits),lt===!0&&st.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?T=M[M.length-1]:T=null,k!==null&&k.renderEnd()};function rh(R,H,j,q){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Bt=H.isArrayCamera?it:tt;if(!R.frustumCulled||R.intersectsFrustum(Bt)){q&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ft);let Mt=ht.update(R),Pt=R.material;Pt.visible&&T.push(R,Mt,Pt,j,Dt.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let Bt=H.isArrayCamera?it:tt;if(!R.frustumCulled||R.intersectsFrustum(Bt)){let Mt=ht.update(R),Pt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Dt.copy(Mt.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(ft)),Array.isArray(Pt)){let Ht=Mt.groups;for(let ie=0,ue=Ht.length;ie<ue;ie++){let zt=Ht[ie],de=Pt[zt.materialIndex];de&&de.visible&&T.push(R,Mt,de,j,Dt.z,zt,H)}}else Pt.visible&&T.push(R,Mt,Pt,j,Dt.z,null,H)}}}let Tt=R.children;for(let Bt=0,Mt=Tt.length;Bt<Mt;Bt++)rh(Tt[Bt],H,j,q)}function Ld(R,H,j,q){let{opaque:Y,transmissive:Tt,transparent:Bt}=R;E.setupLightsView(j),lt===!0&&st.setGlobalState(I.clippingPlanes,j),q&&wt.viewport(K.copy(q)),Y.length>0&&xa(Y,H,j),Tt.length>0&&xa(Tt,H,j),Bt.length>0&&xa(Bt,H,j),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Fd(R,H,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let zt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new Rn(1,1,{generateMipmaps:!0,type:zt?Jn:bn,minFilter:Ii,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Tt=E.state.transmissionRenderTarget[q.id],Bt=q.viewport||K;Tt.setSize(Bt.z*I.transmissionResolutionScale,Bt.w*I.transmissionResolutionScale);let Mt=I.getRenderTarget(),Pt=I.getActiveCubeFace(),Ht=I.getActiveMipmapLevel();I.setRenderTarget(Tt),I.getClearColor($),ct=I.getClearAlpha(),ct<1&&I.setClearColor(16777215,.5),I.clear(),ae&&z.render(j);let ie=I.toneMapping;I.toneMapping=fi;let ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),lt===!0&&st.setGlobalState(I.clippingPlanes,q),xa(R,j,q),te.updateMultisampleRenderTarget(Tt),te.updateRenderTargetMipmap(Tt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let de=0,ke=H.length;de<ke;de++){let Ce=H[de],{object:Re,geometry:ln,material:kt,group:pn}=Ce;if(kt.side===Ye&&Re.layers.test(q.layers)){let _e=kt.side;kt.side=sn,kt.needsUpdate=!0,Dd(Re,j,q,ln,kt,pn),kt.side=_e,kt.needsUpdate=!0,zt=!0}}zt===!0&&(te.updateMultisampleRenderTarget(Tt),te.updateRenderTargetMipmap(Tt))}I.setRenderTarget(Mt,Pt,Ht),I.setClearColor($,ct),ue!==void 0&&(q.viewport=ue),I.toneMapping=ie}function xa(R,H,j){let q=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,Tt=R.length;Y<Tt;Y++){let Bt=R[Y],{object:Mt,geometry:Pt,group:Ht}=Bt,ie=Bt.material;ie.allowOverride===!0&&q!==null&&(ie=q),Mt.layers.test(j.layers)&&Dd(Mt,H,j,Pt,ie,Ht)}}function Dd(R,H,j,q,Y,Tt){k!==null&&Y.isNodeMaterial&&k.setObject(R,Y),R.onBeforeRender(I,H,j,q,Y,Tt),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(I,H,j,q,R,Tt),Y.transparent===!0&&Y.side===Ye&&Y.forceSinglePass===!1?(Y.side=sn,Y.needsUpdate=!0,I.renderBufferDirect(j,H,q,Y,R,Tt),Y.side=Bn,Y.needsUpdate=!0,I.renderBufferDirect(j,H,q,Y,R,Tt),Y.side=Ye):I.renderBufferDirect(j,H,q,Y,R,Tt),R.onAfterRender(I,H,j,q,Y,Tt)}function Bd(R){let H=0;for(let j of R)j.texture!==null&&H++;return H}function qr(R,H,j){H.isScene!==!0&&(H=Qt);let q=Xt.get(R),Y=E.state.lights,Tt=E.state.shadowsArray,Bt=Y.state.version,Mt=ot.getParameters(R,Y.state,Tt,H,j,E.state.lightProbeGridArray),Pt=ot.getProgramCacheKey(Mt),Ht=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,q.fog=H.fog;let ie=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=L.get(R.envMap||q.environment,ie),q.envMapRotation=q.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Ht===void 0&&(R.addEventListener("dispose",Se),Ht=new Map,q.programs=Ht,q.programVariants=new Map);let ue=Ht.get(Pt);if(ue!==void 0){if(q.currentProgram===ue&&q.lightsStateVersion===Bt)return Od(R,Mt),ue}else Mt.uniforms=ot.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,j,Mt),R.onBeforeCompile(Mt,I),ue=ot.acquireProgram(Mt,Pt),Ht.set(Pt,ue),q.uniforms=Mt.uniforms;let zt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=st.uniform),Od(R,Mt),q.needsLights=B0(R),q.lightsStateVersion=Bt,q.needsLights&&(zt.ambientLightColor.value=Y.state.ambient,zt.lightProbe.value=Y.state.probe,zt.sunLights.value=Y.state.sun,zt.sunLightShadows.value=Y.state.sunShadow,zt.directionalLights.value=Y.state.directional,zt.directionalLightShadows.value=Y.state.directionalShadow,zt.spotLights.value=Y.state.spot,zt.spotLightShadows.value=Y.state.spotShadow,zt.rectAreaLights.value=Y.state.rectArea,zt.ltc_1.value=Y.state.rectAreaLTC1,zt.ltc_2.value=Y.state.rectAreaLTC2,zt.pointLights.value=Y.state.point,zt.pointLightShadows.value=Y.state.pointShadow,zt.hemisphereLights.value=Y.state.hemi,zt.sunShadowMatrix.value=Y.state.sunShadowMatrix,zt.sunShadowCascade.value=Y.state.sunShadowCascade,zt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,zt.spotLightMatrix.value=Y.state.spotLightMatrix,zt.spotLightMap.value=Y.state.spotLightMap,zt.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Bd(E.state.lightProbeGridArray),q.currentProgram=ue,q.uniformsList=null,ue}function L0(R,H,j,q,Y){let Tt=Xt.get(R),Bt=Tt.currentProgram.id+","+q+","+Y,Mt=Tt.programVariants.get(Bt);return Mt===void 0?(Mt=qr(R,H,j),Tt.programVariants.set(Bt,Mt)):(Tt.currentProgram=Mt,Tt.uniformsList=null,Tt.outputColorSpace=q,Tt.toneMapping=Y),Mt}function Ud(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Er.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Od(R,H){let j=Xt.get(R);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function F0(R,H,j,q,Y){H.isScene!==!0&&(H=Qt),te.resetTextureUnits();let Tt=H.fog,Bt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?H.environment:null,Mt=J===null?I.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:fe.workingColorSpace,Pt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ht=L.get(q.envMap||Bt,Pt),ie=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ue=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),zt=!!j.morphAttributes.position,de=!!j.morphAttributes.normal,ke=!!j.morphAttributes.color,Ce=fi;q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ce=I.toneMapping);let Re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ln=Re!==void 0?Re.length:0,kt=Xt.get(q),pn=E.state.lights;if(lt===!0&&(St===!0||R!==Z)){let De=R===Z&&q.id===G;st.setState(q,R,De)}let _e=!1,ls=!1;q.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==pn.state.version||Y.isBatchedMesh&&kt.batching===!1||!Y.isBatchedMesh&&kt.batching===!0||Y.isBatchedMesh&&kt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&kt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&kt.instancing===!1||!Y.isInstancedMesh&&kt.instancing===!0||Y.isSkinnedMesh&&kt.skinning===!1||!Y.isSkinnedMesh&&kt.skinning===!0||Y.isInstancedMesh&&kt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&kt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&kt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&kt.instancingMorph===!1&&Y.morphTexture!==null||kt.envMap!==Ht||q.fog===!0&&kt.fog!==Tt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==st.numPlanes||kt.numIntersection!==st.numIntersection)||kt.vertexAlphas!==ie||kt.vertexTangents!==ue||kt.morphTargets!==zt||kt.morphNormals!==de||kt.morphColors!==ke||kt.morphTargetsCount!==ln||kt.numLightProbeGrids!==Bd(E.state.lightProbeGridArray)?_e=!0:(kt.outputColorSpace!==Mt||kt.toneMapping!==Ce)&&(ls=!0):(_e=!0,kt.__version=q.version);let cn=kt.currentProgram;(_e===!0||ls===!0)&&(cn=ls===!0?L0(q,H,Y,Mt,Ce):qr(q,H,Y),k&&q.isNodeMaterial&&k.onUpdateProgram(q,cn,kt));let ya=!1,qi=!1,cs=!1,xe=cn.getUniforms(),on=kt.uniforms;if(wt.useProgram(cn.program)&&(ya=!0,qi=!0,cs=!0),q.id!==G&&(G=q.id,qi=!0),ya||Z!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xe.setValue(V,"projectionMatrix",R.projectionMatrix),xe.setValue(V,"viewMatrix",R.matrixWorldInverse);let Qe=xe.map.cameraPosition;Qe!==void 0&&Qe.setValue(V,Zt.setFromMatrixPosition(R.matrixWorld)),Ae.logarithmicDepthBuffer&&xe.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xe.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,qi=!0,cs=!0)}if(kt.needsLights&&(pn.state.sunShadowMap.length>0&&xe.setValue(V,"sunShadowMap",pn.state.sunShadowMap,te),pn.state.directionalShadowMap.length>0&&xe.setValue(V,"directionalShadowMap",pn.state.directionalShadowMap,te),pn.state.spotShadowMap.length>0&&xe.setValue(V,"spotShadowMap",pn.state.spotShadowMap,te),pn.state.pointShadowMap.length>0&&xe.setValue(V,"pointShadowMap",pn.state.pointShadowMap,te)),Y.isSkinnedMesh){xe.setOptional(V,Y,"bindMatrix"),xe.setOptional(V,Y,"bindMatrixInverse");let De=Y.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),xe.setValue(V,"boneTexture",De.boneTexture,te))}Y.isBatchedMesh&&(xe.setOptional(V,Y,"batchingTexture"),xe.setValue(V,"batchingTexture",Y._matricesTexture,te),xe.setOptional(V,Y,"batchingIdTexture"),xe.setValue(V,"batchingIdTexture",Y._indirectTexture,te),xe.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&xe.setValue(V,"batchingColorTexture",Y._colorsTexture,te));let Vn=j.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&rt.update(Y,j,cn),(qi||kt.receiveShadow!==Y.receiveShadow)&&(kt.receiveShadow=Y.receiveShadow,xe.setValue(V,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&H.environment!==null&&(on.envMapIntensity.value=H.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=IM()),qi){if(xe.setValue(V,"toneMappingExposure",I.toneMappingExposure),kt.needsLights&&D0(on,cs),Tt&&q.fog===!0&&xt.refreshFogUniforms(on,Tt),xt.refreshMaterialUniforms(on,q,mt,Lt,E.state.transmissionRenderTarget[R.id]),kt.needsLights&&kt.numLightProbeGrids>0){let De=b,Qe=0;for(let _i of E.state.lightProbeGridArray)_i.texture!==null&&(De.textures[Qe]=_i.texture,De.min[Qe]=_i.boundingBox.min,De.max[Qe]=_i.boundingBox.max,De.resolution[Qe]=_i.resolution,Qe++);for(let _i in De)De[_i].length=Qe;on.probesSH.value=De.textures,on.probesMin.value=De.min,on.probesMax.value=De.max,on.probesResolution.value=De.resolution}Er.upload(V,Ud(kt),on,te)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Er.upload(V,Ud(kt),on,te),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xe.setValue(V,"center",Y.center),xe.setValue(V,"modelViewMatrix",Y.modelViewMatrix),xe.setValue(V,"normalMatrix",Y.normalMatrix),xe.setValue(V,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let De=q.uniformsGroups;for(let Qe=0,_i=De.length;Qe<_i;Qe++){let kd=De[Qe];Wt.update(kd,cn),Wt.bind(kd,cn)}}return cn}function D0(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function B0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,H,j){let q=Xt.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Xt.get(R.texture).__webglTexture=H,Xt.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let j=Xt.get(R);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,j=0){J=R,O=H,W=j;let q=null,Y=!1,Tt=!1;if(R){let Mt=Xt.get(R);if(Mt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(V.FRAMEBUFFER,Mt.__webglFramebuffer),K.copy(R.viewport),nt.copy(R.scissor),gt=R.scissorTest,wt.viewport(K),wt.scissor(nt),wt.setScissorTest(gt),G=-1;return}else if(Mt.__webglFramebuffer===void 0)te.setupRenderTarget(R);else if(Mt.__hasExternalTextures)te.rebindTextures(R,Xt.get(R.texture).__webglTexture,Xt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ie=R.depthTexture;if(Mt.__boundDepthTexture!==ie){if(ie!==null&&Xt.has(ie)&&(R.width!==ie.image.width||R.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(R)}}let Pt=R.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Tt=!0);let Ht=Xt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[H])?q=Ht[H][j]:q=Ht[H],Y=!0):R.samples>0&&te.useMultisampledRTT(R)===!1?q=Xt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?q=Ht[j]:q=Ht,K.copy(R.viewport),nt.copy(R.scissor),gt=R.scissorTest}else K.copy(Vt).multiplyScalar(mt).floor(),nt.copy(It).multiplyScalar(mt).floor(),gt=Nt;if(j!==0&&(q=U),wt.bindFramebuffer(V.FRAMEBUFFER,q)&&wt.drawBuffers(R,q),wt.viewport(K),wt.scissor(nt),wt.setScissorTest(gt),Y){let Mt=Xt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Mt.__webglTexture,j)}else if(Tt){let Mt=H;for(let Pt=0;Pt<R.textures.length;Pt++){let Ht=Xt.get(R.textures[Pt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Pt,Ht.__webglTexture,j,Mt)}}else if(R!==null&&j!==0){let Mt=Xt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mt.__webglTexture,j)}G=-1};function zd(R){let H=Xt.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=Ae.textureFormatReadable(R.format),H.__typeReadable=Ae.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,j,q,Y,Tt,Bt,Mt=0){if(!(R&&R.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){wt.bindFramebuffer(V.FRAMEBUFFER,Pt);try{let Ht=R.textures[Mt],ie=Ht.format,ue=Ht.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt);let zt=zd(Ht);if(zt.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-q&&j>=0&&j<=R.height-Y&&V.readPixels(H,j,q,Y,pt.convert(ie),pt.convert(ue),Tt)}finally{let Ht=J!==null?Xt.get(J).__webglFramebuffer:null;wt.bindFramebuffer(V.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(R,H,j,q,Y,Tt,Bt,Mt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(H>=0&&H<=R.width-q&&j>=0&&j<=R.height-Y){wt.bindFramebuffer(V.FRAMEBUFFER,Pt);let Ht=R.textures[Mt],ie=Ht.format,ue=Ht.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt);let zt=zd(Ht);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,de),V.bufferData(V.PIXEL_PACK_BUFFER,Tt.byteLength,V.STREAM_READ),V.readPixels(H,j,q,Y,pt.convert(ie),pt.convert(ue),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let ke=J!==null?Xt.get(J).__webglFramebuffer:null;wt.bindFramebuffer(V.FRAMEBUFFER,ke);let Ce=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await dp(V,Ce,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,de),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Tt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(de),V.deleteSync(Ce),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,j=0){let q=Math.pow(2,-j),Y=Math.floor(R.image.width*q),Tt=Math.floor(R.image.height*q),Bt=H!==null?H.x:0,Mt=H!==null?H.y:0;te.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,j,0,0,Bt,Mt,Y,Tt),wt.unbindTexture()},this.copyTextureToTexture=function(R,H,j=null,q=null,Y=0,Tt=0){let Bt,Mt,Pt,Ht,ie,ue,zt,de,ke,Ce=R.isCompressedTexture?R.mipmaps[Tt]:R.image;if(j!==null)Bt=j.max.x-j.min.x,Mt=j.max.y-j.min.y,Pt=j.isBox3?j.max.z-j.min.z:1,Ht=j.min.x,ie=j.min.y,ue=j.isBox3?j.min.z:0;else{let xe=Math.pow(2,-Y);Bt=Math.floor(Ce.width*xe),Mt=Math.floor(Ce.height*xe),R.isDataArrayTexture?Pt=Ce.depth:R.isData3DTexture?Pt=Math.floor(Ce.depth*xe):Pt=1,Ht=0,ie=0,ue=0}q!==null?(zt=q.x,de=q.y,ke=q.z):(zt=0,de=0,ke=0);let Re=pt.convert(H.format),ln=pt.convert(H.type),kt;H.isData3DTexture?(te.setTexture3D(H,0),kt=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(te.setTexture2DArray(H,0),kt=V.TEXTURE_2D_ARRAY):(te.setTexture2D(H,0),kt=V.TEXTURE_2D),wt.activeTexture(V.TEXTURE0),wt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),wt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),wt.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let pn=wt.getParameter(V.UNPACK_ROW_LENGTH),_e=wt.getParameter(V.UNPACK_IMAGE_HEIGHT),ls=wt.getParameter(V.UNPACK_SKIP_PIXELS),cn=wt.getParameter(V.UNPACK_SKIP_ROWS),ya=wt.getParameter(V.UNPACK_SKIP_IMAGES);wt.pixelStorei(V.UNPACK_ROW_LENGTH,Ce.width),wt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ce.height),wt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ht),wt.pixelStorei(V.UNPACK_SKIP_ROWS,ie),wt.pixelStorei(V.UNPACK_SKIP_IMAGES,ue);let qi=R.isDataArrayTexture||R.isData3DTexture,cs=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let xe=Xt.get(R),on=Xt.get(H),Vn=Xt.get(xe.__renderTarget),De=Xt.get(on.__renderTarget);wt.bindFramebuffer(V.READ_FRAMEBUFFER,Vn.__webglFramebuffer),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Qe=0;Qe<Pt;Qe++)qi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xt.get(R).__webglTexture,Y,ue+Qe),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xt.get(H).__webglTexture,Tt,ke+Qe)),V.blitFramebuffer(Ht,ie,Ht+Bt,ie+Mt,zt,de,zt+Bt,de+Mt,V.DEPTH_BUFFER_BIT,V.NEAREST);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||Xt.has(R)){let xe=Xt.get(R),on=Xt.get(H);wt.bindFramebuffer(V.READ_FRAMEBUFFER,P),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,B);for(let Vn=0;Vn<Pt;Vn++)qi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xe.__webglTexture,Y,ue+Vn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xe.__webglTexture,Y),cs?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,on.__webglTexture,Tt,ke+Vn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,on.__webglTexture,Tt),Y!==0?V.blitFramebuffer(Ht,ie,Ht+Bt,ie+Mt,zt,de,zt+Bt,de+Mt,V.COLOR_BUFFER_BIT,V.NEAREST):cs?V.copyTexSubImage3D(kt,Tt,zt,de,ke+Vn,Ht,ie,Bt,Mt):V.copyTexSubImage2D(kt,Tt,zt,de,Ht,ie,Bt,Mt);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else cs?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(kt,Tt,zt,de,ke,Bt,Mt,Pt,Re,ln,Ce.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(kt,Tt,zt,de,ke,Bt,Mt,Pt,Re,Ce.data):V.texSubImage3D(kt,Tt,zt,de,ke,Bt,Mt,Pt,Re,ln,Ce):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Tt,zt,de,Bt,Mt,Re,ln,Ce.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Tt,zt,de,Ce.width,Ce.height,Re,Ce.data):V.texSubImage2D(V.TEXTURE_2D,Tt,zt,de,Bt,Mt,Re,ln,Ce);wt.pixelStorei(V.UNPACK_ROW_LENGTH,pn),wt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_e),wt.pixelStorei(V.UNPACK_SKIP_PIXELS,ls),wt.pixelStorei(V.UNPACK_SKIP_ROWS,cn),wt.pixelStorei(V.UNPACK_SKIP_IMAGES,ya),Tt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(kt),wt.unbindTexture()},this.initRenderTarget=function(R){Xt.get(R).__webglFramebuffer===void 0&&te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?te.setTextureCube(R,0):R.isData3DTexture?te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?te.setTexture2DArray(R,0):te.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){O=0,W=0,J=null,wt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var ss=class i{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new C);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new C);let n=this.elements,s=t.x,r=t.y,o=t.z;return e.x=n[0]*s+n[1]*r+n[2]*o,e.y=n[3]*s+n[4]*r+n[5]*o,e.z=n[6]*s+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new i);let n=this.elements,s=t.elements,r=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],f=n[5],u=n[6],p=n[7],g=n[8],y=s[0],m=s[1],x=s[2],v=s[3],S=s[4],b=s[5],T=s[6],E=s[7],M=s[8];return r[0]=o*y+a*v+l*T,r[1]=o*m+a*S+l*E,r[2]=o*x+a*b+l*M,r[3]=c*y+h*v+f*T,r[4]=c*m+h*S+f*E,r[5]=c*x+h*b+f*M,r[6]=u*y+p*v+g*T,r[7]=u*m+p*S+g*E,r[8]=u*x+p*b+g*M,e}scale(t,e){e===void 0&&(e=new i);let n=this.elements,s=e.elements;for(let r=0;r!==3;r++)s[3*r+0]=t.x*n[3*r+0],s[3*r+1]=t.y*n[3*r+1],s[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new C);let n=3,s=4,r=[],o,a;for(o=0;o<n*s;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+s*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3,c=l,h,f=4,u;do{if(o=c-l,r[o+s*o]===0){for(a=o+1;a<c;a++)if(r[o+s*a]!==0){h=f;do u=f-h,r[u+s*o]+=r[u+s*a];while(--h);break}}if(r[o+s*o]!==0)for(a=o+1;a<c;a++){let p=r[o+s*a]/r[o+s*o];h=f;do u=f-h,r[u+s*a]=u<=o?0:r[u+s*a]-r[u+s*o]*p;while(--h)}}while(--l);if(e.z=r[2*s+3]/r[2*s+2],e.y=(r[1*s+3]-r[1*s+2]*e.z)/r[1*s+1],e.x=(r[0*s+3]-r[0*s+2]*e.z-r[0*s+1]*e.y)/r[0*s+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new i);let e=3,n=6,s=NM,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)s[r+n*o]=this.elements[r+3*o];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let a=3,l=a,c,h=n,f;do{if(r=l-a,s[r+n*r]===0){for(o=r+1;o<l;o++)if(s[r+n*o]!==0){c=h;do f=h-c,s[f+n*r]+=s[f+n*o];while(--c);break}}if(s[r+n*r]!==0)for(o=r+1;o<l;o++){let u=s[r+n*o]/s[r+n*r];c=h;do f=h-c,s[f+n*o]=f<=r?0:s[f+n*o]-s[f+n*r]*u;while(--c)}}while(--a);r=2;do{o=r-1;do{let u=s[r+n*o]/s[r+n*r];c=n;do f=n-c,s[f+n*o]=s[f+n*o]-s[f+n*r]*u;while(--c)}while(o--)}while(--r);r=2;do{let u=1/s[r+n*r];c=n;do f=n-c,s[f+n*r]=s[f+n*r]*u;while(--c)}while(r--);r=2;do{o=2;do{if(f=s[e+o+n*r],isNaN(f)||f===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,f)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,s=t.z,r=t.w,o=e+e,a=n+n,l=s+s,c=e*o,h=e*a,f=e*l,u=n*a,p=n*l,g=s*l,y=r*o,m=r*a,x=r*l,v=this.elements;return v[0]=1-(u+g),v[1]=h-x,v[2]=f+m,v[3]=h+x,v[4]=1-(c+g),v[5]=p-y,v[6]=f-m,v[7]=p+y,v[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new i);let e=this.elements,n=t.elements,s;return n[0]=e[0],n[4]=e[4],n[8]=e[8],s=e[1],n[1]=e[3],n[3]=s,s=e[2],n[2]=e[6],n[6]=s,s=e[5],n[5]=e[7],n[7]=s,t}},NM=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],C=class i{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new i);let n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*s,e.y=l*n-o*r,e.z=o*s-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new i(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new i(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new ss([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,s=Math.sqrt(t*t+e*e+n*n);if(s>0){let r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(t){t===void 0&&(t=new i);let e=this.x,n=this.y,s=this.z,r=Math.sqrt(e*e+n*n+s*s);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=s*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s))}distanceSquared(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s)}scale(t,e){e===void 0&&(e=new i);let n=this.x,s=this.y,r=this.z;return e.x=t*n,e.y=t*s,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new i),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new i),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new i),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let s=LM,r=1/n;s.set(this.x*r,this.y*r,this.z*r);let o=FM;Math.abs(s.x)<.9?(o.set(1,0,0),s.cross(o,t)):(o.set(0,1,0),s.cross(o,t)),s.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let s=this.x,r=this.y,o=this.z;n.x=s+(t.x-s)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(sm),sm.almostEquals(t,e)}clone(){return new i(this.x,this.y,this.z)}};C.ZERO=new C(0,0,0);C.UNIT_X=new C(1,0,0);C.UNIT_Y=new C(0,1,0);C.UNIT_Z=new C(0,0,1);var LM=new C,FM=new C,sm=new C,Nn=class i{constructor(t){t===void 0&&(t={}),this.lowerBound=new C,this.upperBound=new C,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,s){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,rm),c=rm),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),s&&(r.x-=s,r.y-=s,r.z-=s,o.x+=s,o.y+=s,o.z+=s),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new i().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound,o=s.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=s.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,l=s.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound;return e.x<=s.x&&n.x>=r.x&&e.y<=s.y&&n.y>=r.y&&e.z<=s.z&&n.z>=r.z}getCorners(t,e,n,s,r,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),s.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=om,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],f=n[7];this.getCorners(s,r,o,a,l,c,h,f);for(let u=0;u!==8;u++){let p=n[u];t.pointToLocal(p,p)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=om,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],f=n[7];this.getCorners(s,r,o,a,l,c,h,f);for(let u=0;u!==8;u++){let p=n[u];t.pointToWorld(p,p)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,s=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,f=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(f,u)),g=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(f,u));return!(g<0||p>g)}},rm=new C,om=[new C,new C,new C,new C,new C,new C,new C,new C],Dc=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:s}=e;if(s>n){let r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(t,e,n){let{index:s}=t,{index:r}=e;if(r>s){let o=r;r=s,s=o}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Bc=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let s=n[t].indexOf(e);return s!==-1&&n[t].splice(s,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,t)}return this}},an=class i{constructor(t,e,n,s){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=t,this.y=e,this.z=n,this.w=s}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new C),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=DM,s=BM;t.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new i);let n=this.x,s=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+s*c-r*l,e.y=s*h+o*l+r*a-n*c,e.z=r*h+o*c+n*l-s*a,e.w=o*h-n*a-s*l-r*c,e}inverse(t){t===void 0&&(t=new i);let e=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+s*s+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new i),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new C);let n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*r-l*s,f=c*s+l*n-o*r,u=c*r+o*s-a*n,p=-o*n-a*s-l*r;return e.x=h*c+p*-o+f*-l-u*-a,e.y=f*c+p*-a+u*-o-h*-l,e.z=u*c+p*-l+h*-a-f*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,s,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),s=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,c),s=-Math.PI/2,r=0),n===void 0){let f=o*o,u=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*u-2*p),s=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*f-2*p)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=s,t.x=r}setFromEuler(t,e,n,s){s===void 0&&(s="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return s==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):s==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new i(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new i);let s=this.x,r=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,f=t.w,u,p,g,y,m;return p=s*l+r*c+o*h+a*f,p<0&&(p=-p,l=-l,c=-c,h=-h,f=-f),1-p>1e-6?(u=Math.acos(p),g=Math.sin(u),y=Math.sin((1-e)*u)/g,m=Math.sin(e*u)/g):(y=1-e,m=e),n.x=y*s+m*l,n.y=y*r+m*c,n.z=y*o+m*h,n.w=y*a+m*f,n}integrate(t,e,n,s){s===void 0&&(s=new i);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,f=this.w,u=e*.5;return s.x+=u*(r*f+o*h-a*c),s.y+=u*(o*f+a*l-r*h),s.z+=u*(a*f+r*c-o*l),s.w+=u*(-r*l-o*c-a*h),s}},DM=new C,BM=new C,UM={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ut=class i{constructor(t){t===void 0&&(t={}),this.id=i.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ut.idCounter=0;Ut.types=UM;var be=class i{constructor(t){t===void 0&&(t={}),this.position=new C,this.quaternion=new an,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return i.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return i.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,s){return s===void 0&&(s=new C),n.vsub(t,s),e.conjugate(am),am.vmult(s,s),s}static pointToWorldFrame(t,e,n,s){return s===void 0&&(s=new C),e.vmult(n,s),s.vadd(t,s),s}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new C),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,s){return s===void 0&&(s=new C),e.w*=-1,e.vmult(n,s),e.w*=-1,s}},am=new an,Vu=class i extends Ut{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:o}=t;super({type:Ut.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let s=new C;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],s),s.normalize();let h=!1;for(let f=0;f!==n.length;f++)if(n[f].almostEquals(s)||n[f].almostEquals(s)){h=!0;break}h||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let s=0;s<this.faces[t].length;s++)if(!this.vertices[this.faces[t][s]])throw new Error(`Vertex ${this.faces[t][s]} not found!`);let e=this.faceNormals[t]||new C;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[t].length;s++)console.warn(`.vertices[${this.faces[t][s]}] = Vec3(${this.vertices[this.faces[t][s]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],s=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];i.computeNormal(s,r,o,e)}static computeNormal(t,e,n,s){let r=new C,o=new C;e.vsub(t,o),n.vsub(e,r),r.cross(o,s),s.isZero()||s.normalize()}clipAgainstHull(t,e,n,s,r,o,a,l,c){let h=new C,f=-1,u=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),r.vmult(h,h);let y=h.dot(o);y>u&&(u=y,f=g)}let p=[];for(let g=0;g<n.faces[f].length;g++){let y=n.vertices[n.faces[f][g]],m=new C;m.copy(y),r.vmult(m,m),s.vadd(m,m),p.push(m)}f>=0&&this.clipFaceAgainstHull(o,t,e,p,a,l,c)}findSeparatingAxis(t,e,n,s,r,o,a,l){let c=new C,h=new C,f=new C,u=new C,p=new C,g=new C,y=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let x=0;x!==m.uniqueAxes.length;x++){n.vmult(m.uniqueAxes[x],c);let v=m.testSepAxis(c,t,e,n,s,r);if(v===!1)return!1;v<y&&(y=v,o.copy(c))}else{let x=a?a.length:m.faces.length;for(let v=0;v<x;v++){let S=a?a[v]:v;c.copy(m.faceNormals[S]),n.vmult(c,c);let b=m.testSepAxis(c,t,e,n,s,r);if(b===!1)return!1;b<y&&(y=b,o.copy(c))}}if(t.uniqueAxes)for(let x=0;x!==t.uniqueAxes.length;x++){r.vmult(t.uniqueAxes[x],h);let v=m.testSepAxis(h,t,e,n,s,r);if(v===!1)return!1;v<y&&(y=v,o.copy(h))}else{let x=l?l.length:t.faces.length;for(let v=0;v<x;v++){let S=l?l[v]:v;h.copy(t.faceNormals[S]),r.vmult(h,h);let b=m.testSepAxis(h,t,e,n,s,r);if(b===!1)return!1;b<y&&(y=b,o.copy(h))}}for(let x=0;x!==m.uniqueEdges.length;x++){n.vmult(m.uniqueEdges[x],u);for(let v=0;v!==t.uniqueEdges.length;v++)if(r.vmult(t.uniqueEdges[v],p),u.cross(p,g),!g.almostZero()){g.normalize();let S=m.testSepAxis(g,t,e,n,s,r);if(S===!1)return!1;S<y&&(y=S,o.copy(g))}}return s.vsub(e,f),f.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,s,r,o){let a=this;i.project(a,t,n,s,Bu),i.project(e,t,r,o,Uu);let l=Bu[0],c=Bu[1],h=Uu[0],f=Uu[1];if(l<f||h<c)return!1;let u=l-f,p=h-c;return u<p?u:p}calculateLocalInertia(t,e){let n=new C,s=new C;this.computeLocalAABB(s,n);let r=n.x-s.x,o=n.y-s.y,a=n.z-s.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],s=this.vertices[e[0]];return-n.dot(s)}clipFaceAgainstHull(t,e,n,s,r,o,a){let l=new C,c=new C,h=new C,f=new C,u=new C,p=new C,g=new C,y=new C,m=this,x=[],v=s,S=x,b=-1,T=Number.MAX_VALUE;for(let I=0;I<m.faces.length;I++){l.copy(m.faceNormals[I]),n.vmult(l,l);let D=l.dot(t);D<T&&(T=D,b=I)}if(b<0)return;let E=m.faces[b];E.connectedFaces=[];for(let I=0;I<m.faces.length;I++)for(let D=0;D<m.faces[I].length;D++)E.indexOf(m.faces[I][D])!==-1&&I!==b&&E.connectedFaces.indexOf(I)===-1&&E.connectedFaces.push(I);let M=E.length;for(let I=0;I<M;I++){let D=m.vertices[E[I]],k=m.vertices[E[(I+1)%M]];D.vsub(k,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),f.copy(this.faceNormals[b]),n.vmult(f,f),e.vadd(f,f),h.cross(f,u),u.negate(u),p.copy(D),n.vmult(p,p),e.vadd(p,p);let U=E.connectedFaces[I];g.copy(this.faceNormals[U]);let P=this.getPlaneConstantOfFace(U);y.copy(g),n.vmult(y,y);let B=P-y.dot(e);for(this.clipFaceAgainstPlane(v,S,y,B);v.length;)v.shift();for(;S.length;)v.push(S.shift())}g.copy(this.faceNormals[b]);let w=this.getPlaneConstantOfFace(b);y.copy(g),n.vmult(y,y);let F=w-y.dot(e);for(let I=0;I<v.length;I++){let D=y.dot(v[I])+F;if(D<=r&&(console.log(`clamped: depth=${D} to minDist=${r}`),D=r),D<=o){let k=v[I];if(D<=1e-6){let U={point:k,normal:y,depth:D};a.push(U)}}}}clipFaceAgainstPlane(t,e,n,s){let r,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=n.dot(l)+s;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+s,r<0)if(o<0){let f=new C;f.copy(c),e.push(f)}else{let f=new C;l.lerp(c,r/(r-o),f),e.push(f)}else if(o<0){let f=new C;l.lerp(c,r/(r-o),f),e.push(f),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new C);let n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],s[r]),t.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){let r=n[s];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new C);let n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let s=e[n].lengthSquared();s>t&&(t=s)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,s){let r=this.vertices,o,a,l,c,h,f,u=new C;for(let p=0;p<r.length;p++){u.copy(r[p]),e.vmult(u,u),t.vadd(u,u);let g=u;(o===void 0||g.x<o)&&(o=g.x),(c===void 0||g.x>c)&&(c=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(l===void 0||g.z<l)&&(l=g.z),(f===void 0||g.z>f)&&(f=g.z)}n.set(o,a,l),s.set(c,h,f)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new C);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,s=this.vertices;if(e){for(let r=0;r<n;r++){let o=s[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=s[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,s=this.faceNormals,r=null,o=new C;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=s[a],c=e[n[a][0]],h=new C;t.vsub(c,h);let f=l.dot(h),u=new C;o.vsub(c,u);let p=l.dot(u);if(f<0&&p>0||f>0&&p<0)return!1}return r?1:-1}static project(t,e,n,s,r){let o=t.vertices.length,a=zM,l=0,c=0,h=kM,f=t.vertices;h.setZero(),be.vectorToLocalFrame(n,s,e,a),be.pointToLocalFrame(n,s,h,h);let u=h.dot(a);c=l=f[0].dot(a);for(let p=1;p<o;p++){let g=f[p].dot(a);g>l&&(l=g),g<c&&(c=g)}if(c-=u,l-=u,c>l){let p=c;c=l,l=p}r[0]=l,r[1]=c}},Bu=[],Uu=[],OM=new C,zM=new C,kM=new C,vn=class i extends Ut{constructor(t){super({type:Ut.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,s=C,r=[new s(-t,-e,-n),new s(t,-e,-n),new s(t,e,-n),new s(-t,e,-n),new s(-t,-e,n),new s(t,-e,n),new s(t,e,n),new s(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new Vu({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new C),i.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let s=t;n.x=1/12*e*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*e*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*e*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(t,e){let n=t,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let o=0;o<r.length;o++)is.set(r[o][0],r[o][1],r[o][2]),e.vmult(is,is),t.vadd(is,is),n(is.x,is.y,is.z)}calculateWorldAABB(t,e,n,s){let r=this.halfExtents;gi[0].set(r.x,r.y,r.z),gi[1].set(-r.x,r.y,r.z),gi[2].set(-r.x,-r.y,r.z),gi[3].set(-r.x,-r.y,-r.z),gi[4].set(r.x,-r.y,-r.z),gi[5].set(r.x,r.y,-r.z),gi[6].set(-r.x,r.y,-r.z),gi[7].set(r.x,-r.y,r.z);let o=gi[0];e.vmult(o,o),t.vadd(o,o),s.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=gi[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,f=l.z;c>s.x&&(s.x=c),h>s.y&&(s.y=h),f>s.z&&(s.z=f),c<n.x&&(n.x=c),h<n.y&&(n.y=h),f<n.z&&(n.z=f)}}},is=new C,gi=[new C,new C,new C,new C,new C,new C,new C,new C],ju={DYNAMIC:1,STATIC:2,KINEMATIC:4},Qu={AWAKE:0,SLEEPY:1,SLEEPING:2},Kt=class i extends Bc{constructor(t){t===void 0&&(t={}),super(),this.id=i.idCounter++,this.index=-1,this.world=null,this.vlambda=new C,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new C,this.previousPosition=new C,this.interpolatedPosition=new C,this.initPosition=new C,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new C,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new C,this.force=new C;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?i.STATIC:i.DYNAMIC,typeof t.type==typeof i.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=i.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new C,this.quaternion=new an,this.initQuaternion=new an,this.previousQuaternion=new an,this.interpolatedQuaternion=new an,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new C,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new C,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new C,this.invInertia=new C,this.invInertiaWorld=new ss,this.invMassSolve=0,this.invInertiaSolve=new C,this.invInertiaWorldSolve=new ss,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new C(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new C(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Nn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new C,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=i.AWAKE,this.wakeUpAfterNarrowphase=!1,t===i.SLEEPING&&this.dispatchEvent(i.wakeupEvent)}sleep(){this.sleepState=i.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;e===i.AWAKE&&n<s?(this.sleepState=i.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(i.sleepyEvent)):e===i.SLEEPY&&n>s?this.wakeUp():e===i.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(i.sleepEvent))}}updateSolveMassProperties(){this.sleepState===i.SLEEPING||this.type===i.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new C),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new C),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}addShape(t,e,n){let s=new C,r=new an;return e&&s.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,s=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),l=o.boundingSphereRadius;a+l>s&&(s=a+l)}this.boundingRadius=s}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,s=t.length,r=HM,o=VM,a=this.quaternion,l=this.aabb,c=GM;for(let h=0;h!==s;h++){let f=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),f.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=WM,s=qM;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(e,n),n.mmult(s,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=YM;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;let n=ZM,s=$M;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyForce(n,s)}applyTorque(t){this.type===i.DYNAMIC&&(this.sleepState===i.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=e,s=JM;s.copy(t),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);let r=KM;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;let n=jM,s=QM;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyImpulse(n,s)}updateMassProperties(){let t=tb;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),vn.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new C;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===i.DYNAMIC||this.type===i.KINEMATIC)||this.sleepState===i.SLEEPING)return;let s=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,f=this.invInertiaWorld,u=this.linearFactor,p=h*t;s.x+=a.x*p*u.x,s.y+=a.y*p*u.y,s.z+=a.z*p*u.z;let g=f.elements,y=this.angularFactor,m=l.x*y.x,x=l.y*y.y,v=l.z*y.z;r.x+=t*(g[0]*m+g[1]*x+g[2]*v),r.y+=t*(g[3]*m+g[4]*x+g[5]*v),r.z+=t*(g[6]*m+g[7]*x+g[8]*v),o.x+=s.x*t,o.y+=s.y*t,o.z+=s.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Kt.idCounter=0;Kt.COLLIDE_EVENT_NAME="collide";Kt.DYNAMIC=ju.DYNAMIC;Kt.STATIC=ju.STATIC;Kt.KINEMATIC=ju.KINEMATIC;Kt.AWAKE=Qu.AWAKE;Kt.SLEEPY=Qu.SLEEPY;Kt.SLEEPING=Qu.SLEEPING;Kt.wakeupEvent={type:"wakeup"};Kt.sleepyEvent={type:"sleepy"};Kt.sleepEvent={type:"sleep"};var HM=new C,VM=new an,GM=new Nn,WM=new ss,qM=new ss,XM=new ss,YM=new C,ZM=new C,$M=new C,JM=new C,KM=new C,jM=new C,QM=new C,tb=new C,Uc=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Kt.STATIC)!==0||t.sleepState===Kt.SLEEPING)&&((e.type&Kt.STATIC)!==0||e.sleepState===Kt.SLEEPING))}intersectionTest(t,e,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,s):this.doBoundingSphereBroadphase(t,e,n,s)}doBoundingSphereBroadphase(t,e,n,s){let r=eb;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),s.push(e))}doBoundingBoxBroadphase(t,e,n,s){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),s.push(e))}makePairsUnique(t,e){let n=nb,s=ib,r=sb,o=t.length;for(let a=0;a!==o;a++)s[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=s[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(s[c]),e.push(r[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new C;t.position.vsub(e.position,n);let s=t.shapes[0],r=e.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},eb=new C;new C;new an;new C;var nb={keys:[]},ib=[],sb=[];new C;var fR=new C;new C;var Gu=class extends Uc{constructor(){super()}collisionPairs(t,e,n){let s=t.bodies,r=s.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=s[l],a=s[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let s=0;s<t.bodies.length;s++){let r=t.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},Pr=class{constructor(){this.rayFromWorld=new C,this.rayToWorld=new C,this.hitNormalWorld=new C,this.hitPointWorld=new C,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,s,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=o,this.distance=a}},vm,_m,Mm,bm,Sm,wm,Em,td={CLOSEST:1,ANY:2,ALL:4};vm=Ut.types.SPHERE;_m=Ut.types.PLANE;Mm=Ut.types.BOX;bm=Ut.types.CYLINDER;Sm=Ut.types.CONVEXPOLYHEDRON;wm=Ut.types.HEIGHTFIELD;Em=Ut.types.TRIMESH;var On=class i{get[vm](){return this._intersectSphere}get[_m](){return this._intersectPlane}get[Mm](){return this._intersectBox}get[bm](){return this._intersectConvex}get[Sm](){return this._intersectConvex}get[wm](){return this._intersectHeightfield}get[Em](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new C),e===void 0&&(e=new C),this.from=t.clone(),this.to=e.clone(),this.direction=new C,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=i.ANY,this.result=new Pr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||i.ANY,this.result=e.result||new Pr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(lm),Ou.length=0,t.broadphase.aabbQuery(t,lm,Ou),this.intersectBodies(Ou),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let s=rb,r=ob;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],s),s.vadd(t.position,s),this.intersectShape(l,r,s,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,s=t.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,s){let r=this.from;if(bb(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,s,t)}_intersectBox(t,e,n,s,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,s,r)}_intersectPlane(t,e,n,s,r){let o=this.from,a=this.to,l=this.direction,c=new C(0,0,1);e.vmult(c,c);let h=new C;o.vsub(n,h);let f=h.dot(c);a.vsub(n,h);let u=h.dot(c);if(f*u>0||o.distanceTo(a)<f)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let g=new C,y=new C,m=new C;o.vsub(n,g);let x=-c.dot(g)/p;l.scale(x,y),o.vadd(y,m),this.reportIntersection(c,m,r,s,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,s=this.to,r=this.from;e.x=Math.min(s.x,r.x),e.y=Math.min(s.y,r.y),e.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(t,e,n,s,r){t.data,t.elementSize;let o=ab;o.from.copy(this.from),o.to.copy(this.to),be.pointToLocalFrame(n,e,o.from,o.from),be.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=lb,l,c,h,f;l=c=0,h=f=t.data.length-1;let u=new Nn;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),f=Math.min(f,a[1]+1);for(let p=l;p<h;p++)for(let g=c;g<f;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(p,g,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(p,g,!1),be.pointToWorldFrame(n,e,t.pillarOffset,Pc),this._intersectConvex(t.pillarConvex,e,Pc,s,r,cm),this.result.shouldStop)return;t.getConvexTrianglePillar(p,g,!0),be.pointToWorldFrame(n,e,t.pillarOffset,Pc),this._intersectConvex(t.pillarConvex,e,Pc,s,r,cm)}}}_intersectSphere(t,e,n,s,r){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),f=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,u=h**2-4*c*f,p=cb,g=hb;if(!(u<0))if(u===0)o.lerp(a,u,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,r,s,-1);else{let y=(-h-Math.sqrt(u))/(2*c),m=(-h+Math.sqrt(u))/(2*c);if(y>=0&&y<=1&&(o.lerp(a,y,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,r,s,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,r,s,-1))}}_intersectConvex(t,e,n,s,r,o){let a=ub,l=hm,c=o&&o.faceList||null,h=t.faces,f=t.vertices,u=t.faceNormals,p=this.direction,g=this.from,y=this.to,m=g.distanceTo(y),x=c?c.length:h.length,v=this.result;for(let S=0;!v.shouldStop&&S<x;S++){let b=c?c[S]:S,T=h[b],E=u[b],M=e,w=n;l.copy(f[T[0]]),M.vmult(l,l),l.vadd(w,l),l.vsub(g,l),M.vmult(E,a);let F=p.dot(a);if(Math.abs(F)<this.precision)continue;let I=a.dot(l)/F;if(!(I<0)){p.scale(I,Sn),Sn.vadd(g,Sn),jn.copy(f[T[0]]),M.vmult(jn,jn),w.vadd(jn,jn);for(let D=1;!v.shouldStop&&D<T.length-1;D++){xi.copy(f[T[D]]),yi.copy(f[T[D+1]]),M.vmult(xi,xi),M.vmult(yi,yi),w.vadd(xi,xi),w.vadd(yi,yi);let k=Sn.distanceTo(g);!(i.pointInTriangle(Sn,jn,xi,yi)||i.pointInTriangle(Sn,xi,jn,yi))||k>m||this.reportIntersection(a,Sn,r,s,b)}}}}_intersectTrimesh(t,e,n,s,r,o){let a=pb,l=_b,c=Mb,h=hm,f=mb,u=gb,p=xb,g=vb,y=yb,m=t.indices;t.vertices;let x=this.from,v=this.to,S=this.direction;c.position.copy(n),c.quaternion.copy(e),be.vectorToLocalFrame(n,e,S,f),be.pointToLocalFrame(n,e,x,u),be.pointToLocalFrame(n,e,v,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,p.vsub(u,f),f.normalize();let b=u.distanceSquared(p);t.tree.rayQuery(this,c,l);for(let T=0,E=l.length;!this.result.shouldStop&&T!==E;T++){let M=l[T];t.getNormal(M,a),t.getVertex(m[M*3],jn),jn.vsub(u,h);let w=f.dot(a),F=a.dot(h)/w;if(F<0)continue;f.scale(F,Sn),Sn.vadd(u,Sn),t.getVertex(m[M*3+1],xi),t.getVertex(m[M*3+2],yi);let I=Sn.distanceSquared(u);!(i.pointInTriangle(Sn,xi,jn,yi)||i.pointInTriangle(Sn,jn,xi,yi))||I>b||(be.vectorToWorldFrame(e,a,y),be.pointToWorldFrame(n,e,Sn,g),this.reportIntersection(y,g,r,s,M))}l.length=0}reportIntersection(t,e,n,s,r){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case i.ALL:this.hasHit=!0,c.set(o,a,t,e,n,s,l),c.hasHit=!0,this.callback(c);break;case i.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,s,l));break;case i.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,s){s.vsub(e,Ns),n.vsub(e,$o),t.vsub(e,zu);let r=Ns.dot(Ns),o=Ns.dot($o),a=Ns.dot(zu),l=$o.dot($o),c=$o.dot(zu),h,f;return(h=l*a-o*c)>=0&&(f=r*c-o*a)>=0&&h+f<r*l-o*o}};On.CLOSEST=td.CLOSEST;On.ANY=td.ANY;On.ALL=td.ALL;var lm=new Nn,Ou=[],$o=new C,zu=new C,rb=new C,ob=new an,Sn=new C,jn=new C,xi=new C,yi=new C;new C;new Pr;var cm={faceList:[0]},Pc=new C,ab=new On,lb=[],cb=new C,hb=new C,ub=new C,db=new C,fb=new C,hm=new C,pb=new C,mb=new C,gb=new C,xb=new C,yb=new C,vb=new C;new Nn;var _b=[],Mb=new be,Ns=new C,Ic=new C;function bb(i,t,e){e.vsub(i,Ns);let n=Ns.dot(t);return t.scale(n,Ic),Ic.vadd(i,Ic),e.distanceTo(Ic)}var Ir=class i extends Uc{static checkBounds(t,e,n){let s,r;n===0?(s=t.position.x,r=e.position.x):n===1?(s=t.position.y,r=e.position.y):n===2&&(s=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=s+o;return r-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let s=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=s.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=s}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let s=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=s.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=s}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let s=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=s.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=s}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let s=e.indexOf(n.body);s!==-1&&e.splice(s,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let s=this.axisList,r=s.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=s[a];for(l=a+1;l<r;l++){let h=s[l];if(this.needBroadphaseCollision(c,h)){if(!i.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let s=0;s!==n;s++){let r=t[s];r.aabbNeedsUpdate&&r.updateAABB()}e===0?i.insertionSortX(t):e===1?i.insertionSortY(t):e===2&&i.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,s=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){let g=a[p],y=g.position.x;t+=y,e+=y*y;let m=g.position.y;n+=m,s+=m*m;let x=g.position.z;r+=x,o+=x*x}let h=e-t*t*c,f=s-n*n*c,u=o-r*r*c;h>f?h>u?this.axisIndex=0:this.axisIndex=2:f>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let s=this.axisIndex,r="x";s===1&&(r="y"),s===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},Oc=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},Wu=class i{constructor(t,e,n){n===void 0&&(n={}),n=Oc.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=i.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};Wu.idCounter=0;var zc=class{constructor(){this.spatial=new C,this.rotational=new C}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},Qo=class i{constructor(t,e,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=i.idCounter++,this.minForce=n,this.maxForce=s,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new zc,this.jacobianElementB=new zc,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let s=e,r=t,o=n;this.a=4/(o*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(o*o*r*(1+4*s))}computeB(t,e,n){let s=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-s*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,o=s.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,o=s.velocity,a=n.angularVelocity,l=s.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,o=s.vlambda,a=n.wlambda,l=s.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,o=n.torque,a=s.force,l=s.torque,c=n.invMassSolve,h=s.invMassSolve;return r.scale(c,um),a.scale(h,dm),n.invInertiaWorldSolve.vmult(o,fm),s.invInertiaWorldSolve.vmult(l,pm),t.multiplyVectors(um,fm)+e.multiplyVectors(dm,pm)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,o=s.invMassSolve,a=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve,c=r+o;return a.vmult(t.rotational,Nc),c+=Nc.dot(t.rotational),l.vmult(e.rotational,Nc),c+=Nc.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,o=Sb;s.vlambda.addScaledVector(s.invMassSolve*t,e.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(e.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Qo.idCounter=0;var um=new C,dm=new C,fm=new C,pm=new C,Nc=new C,Sb=new C,qu=class extends Qo{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new C,this.rj=new C,this.ni=new C}computeB(t){let e=this.a,n=this.b,s=this.bi,r=this.bj,o=this.ri,a=this.rj,l=wb,c=Eb,h=s.velocity,f=s.angularVelocity;s.force,s.torque;let u=r.velocity,p=r.angularVelocity;r.force,r.torque;let g=Tb,y=this.jacobianElementA,m=this.jacobianElementB,x=this.ni;o.cross(x,l),a.cross(x,c),x.negate(y.spatial),l.negate(y.rotational),m.spatial.copy(x),m.rotational.copy(c),g.copy(r.position),g.vadd(a,g),g.vsub(s.position,g),g.vsub(o,g);let v=x.dot(g),S=this.restitution+1,b=S*u.dot(x)-S*h.dot(x)+p.dot(c)-f.dot(l),T=this.computeGiMf();return-v*e-b*n-t*T}getImpactVelocityAlongNormal(){let t=Ab,e=Rb,n=Cb,s=Pb,r=Ib;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(s,e),t.vsub(e,r),this.ni.dot(r)}},wb=new C,Eb=new C,Tb=new C,Ab=new C,Rb=new C,Cb=new C,Pb=new C,Ib=new C;var pR=new C,mR=new C;var gR=new C,xR=new C;new C;new C;var yR=new C,vR=new C;var _R=new C,MR=new C,kc=class extends Qo{constructor(t,e,n){super(t,e,-n,n),this.ri=new C,this.rj=new C,this.t=new C}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,s=this.rj,r=Nb,o=Lb,a=this.t;n.cross(a,r),s.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),f=this.computeGiMf();return-h*e-t*f}},Nb=new C,Lb=new C,Qn=class i{constructor(t,e,n){n=Oc.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=i.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Qn.idCounter=0;var ti=class i{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=i.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};ti.idCounter=0;var bR=new C,SR=new C,wR=new C,ER=new C,TR=new C,AR=new C,RR=new C,CR=new C,PR=new C,IR=new C,NR=new C;var LR=new C,FR=new C;new C;new C;new C;var DR=new C,BR=new C,UR=new C;new On;new C;var OR=new C,zR=new C,kR=[new C(1,0,0),new C(0,1,0),new C(0,0,1)],HR=new C;var VR=new C,GR=new C,WR=new C;var qR=new C,XR=new C,YR=new C,ZR=new C;var $R=new C,JR=new C,KR=new C;var jR=new C,QR=new C;var t2=new C,e2=new C,n2=new C,i2=new C,s2=new C,r2=new C,o2=new C;var Nr=class extends Ut{constructor(){super({type:Ut.types.PLANE}),this.worldNormal=new C,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new C),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,s){Fi.set(0,0,1),e.vmult(Fi,Fi);let r=Number.MAX_VALUE;n.set(-r,-r,-r),s.set(r,r,r),Fi.x===1?s.x=t.x:Fi.x===-1&&(n.x=t.x),Fi.y===1?s.y=t.y:Fi.y===-1&&(n.y=t.y),Fi.z===1?s.z=t.z:Fi.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Fi=new C;var a2=new C,l2=new C,c2=new C,h2=new C,u2=new C,d2=new C,f2=new C,p2=new C,m2=new C;var g2=new C,x2=new Nn;var y2=new C,v2=new Nn,_2=new C,M2=new C,b2=new C,S2=new C,w2=new C,E2=new C,T2=new C,A2=new Nn,R2=new C,C2=new be,P2=new Nn,Xu=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},Yu=class extends Xu{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,s=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,f,u,p,g,y,m;if(a!==0)for(let b=0;b!==c;b++)l[b].updateSolveMassProperties();let x=Db,v=Bb,S=Fb;x.length=a,v.length=a,S.length=a;for(let b=0;b!==a;b++){let T=o[b];S[b]=0,v[b]=T.computeB(h),x[b]=1/T.computeC()}if(a!==0){for(let E=0;E!==c;E++){let M=l[E],w=M.vlambda,F=M.wlambda;w.set(0,0,0),F.set(0,0,0)}for(n=0;n!==s;n++){g=0;for(let E=0;E!==a;E++){let M=o[E];f=v[E],u=x[E],m=S[E],y=M.computeGWlambda(),p=u*(f-y-M.eps*m),m+p<M.minForce?p=M.minForce-m:m+p>M.maxForce&&(p=M.maxForce-m),S[E]+=p,g+=p>0?p:-p,M.addToWlambda(p)}if(g*g<r)break}for(let E=0;E!==c;E++){let M=l[E],w=M.velocity,F=M.angularVelocity;M.vlambda.vmul(M.linearFactor,M.vlambda),w.vadd(M.vlambda,w),M.wlambda.vmul(M.angularFactor,M.wlambda),F.vadd(M.wlambda,F)}let b=o.length,T=1/h;for(;b--;)o[b].multiplier=S[b]*T}return n}},Fb=[],Db=[],Bb=[];var I2=Kt.STATIC;var Zu=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},$u=class extends Zu{constructor(){super(...arguments),this.type=C}constructObject(){return new C}},Ne={sphereSphere:Ut.types.SPHERE,spherePlane:Ut.types.SPHERE|Ut.types.PLANE,boxBox:Ut.types.BOX|Ut.types.BOX,sphereBox:Ut.types.SPHERE|Ut.types.BOX,planeBox:Ut.types.PLANE|Ut.types.BOX,convexConvex:Ut.types.CONVEXPOLYHEDRON,sphereConvex:Ut.types.SPHERE|Ut.types.CONVEXPOLYHEDRON,planeConvex:Ut.types.PLANE|Ut.types.CONVEXPOLYHEDRON,boxConvex:Ut.types.BOX|Ut.types.CONVEXPOLYHEDRON,sphereHeightfield:Ut.types.SPHERE|Ut.types.HEIGHTFIELD,boxHeightfield:Ut.types.BOX|Ut.types.HEIGHTFIELD,convexHeightfield:Ut.types.CONVEXPOLYHEDRON|Ut.types.HEIGHTFIELD,sphereParticle:Ut.types.PARTICLE|Ut.types.SPHERE,planeParticle:Ut.types.PLANE|Ut.types.PARTICLE,boxParticle:Ut.types.BOX|Ut.types.PARTICLE,convexParticle:Ut.types.PARTICLE|Ut.types.CONVEXPOLYHEDRON,cylinderCylinder:Ut.types.CYLINDER,sphereCylinder:Ut.types.SPHERE|Ut.types.CYLINDER,planeCylinder:Ut.types.PLANE|Ut.types.CYLINDER,boxCylinder:Ut.types.BOX|Ut.types.CYLINDER,convexCylinder:Ut.types.CONVEXPOLYHEDRON|Ut.types.CYLINDER,heightfieldCylinder:Ut.types.HEIGHTFIELD|Ut.types.CYLINDER,particleCylinder:Ut.types.PARTICLE|Ut.types.CYLINDER,sphereTrimesh:Ut.types.SPHERE|Ut.types.TRIMESH,planeTrimesh:Ut.types.PLANE|Ut.types.TRIMESH},Ju=class{get[Ne.sphereSphere](){return this.sphereSphere}get[Ne.spherePlane](){return this.spherePlane}get[Ne.boxBox](){return this.boxBox}get[Ne.sphereBox](){return this.sphereBox}get[Ne.planeBox](){return this.planeBox}get[Ne.convexConvex](){return this.convexConvex}get[Ne.sphereConvex](){return this.sphereConvex}get[Ne.planeConvex](){return this.planeConvex}get[Ne.boxConvex](){return this.boxConvex}get[Ne.sphereHeightfield](){return this.sphereHeightfield}get[Ne.boxHeightfield](){return this.boxHeightfield}get[Ne.convexHeightfield](){return this.convexHeightfield}get[Ne.sphereParticle](){return this.sphereParticle}get[Ne.planeParticle](){return this.planeParticle}get[Ne.boxParticle](){return this.boxParticle}get[Ne.convexParticle](){return this.convexParticle}get[Ne.cylinderCylinder](){return this.convexConvex}get[Ne.sphereCylinder](){return this.sphereConvex}get[Ne.planeCylinder](){return this.planeConvex}get[Ne.boxCylinder](){return this.boxConvex}get[Ne.convexCylinder](){return this.convexConvex}get[Ne.heightfieldCylinder](){return this.heightfieldCylinder}get[Ne.particleCylinder](){return this.particleCylinder}get[Ne.sphereTrimesh](){return this.sphereTrimesh}get[Ne.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new $u,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,s,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new qu(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&s.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=s.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||n,a.sj=o||s,a}createFrictionEquationsFromContact(t,e){let n=t.bi,s=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,f=o.material||s.material;if(h&&f&&h.friction>=0&&f.friction>=0&&(c=h.friction*f.friction),c>0){let u=c*(a.frictionGravity||a.gravity).length(),p=n.invMass+s.invMass;p>0&&(p=1/p);let g=this.frictionEquationPool,y=g.length?g.pop():new kc(n,s,u*p),m=g.length?g.pop():new kc(n,s,u*p);return y.bi=m.bi=n,y.bj=m.bj=s,y.minForce=m.minForce=-u*p,y.maxForce=m.maxForce=u*p,y.ri.copy(t.ri),y.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(y.t,m.t),y.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),y.enabled=m.enabled=t.enabled,e.push(y,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];Is.setZero(),Rr.setZero(),Cr.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(Is.vadd(e.ni,Is),Rr.vadd(e.ri,Rr),Cr.vadd(e.rj,Cr)):(Is.vsub(e.ni,Is),Rr.vadd(e.rj,Rr),Cr.vadd(e.ri,Cr));let o=1/t;Rr.scale(o,n.ri),Cr.scale(o,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),Is.normalize(),Is.tangents(n.t,s.t)}getContacts(t,e,n,s,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=s,this.frictionResult=o;let l=zb,c=kb,h=Ub,f=Ob;for(let u=0,p=t.length;u!==p;u++){let g=t[u],y=e[u],m=null;g.material&&y.material&&(m=n.getContactMaterial(g.material,y.material)||null);let x=g.type&Kt.KINEMATIC&&y.type&Kt.STATIC||g.type&Kt.STATIC&&y.type&Kt.KINEMATIC||g.type&Kt.KINEMATIC&&y.type&Kt.KINEMATIC;for(let v=0;v<g.shapes.length;v++){g.quaternion.mult(g.shapeOrientations[v],l),g.quaternion.vmult(g.shapeOffsets[v],h),h.vadd(g.position,h);let S=g.shapes[v];for(let b=0;b<y.shapes.length;b++){y.quaternion.mult(y.shapeOrientations[b],c),y.quaternion.vmult(y.shapeOffsets[b],f),f.vadd(y.position,f);let T=y.shapes[b];if(!(S.collisionFilterMask&T.collisionFilterGroup&&T.collisionFilterMask&S.collisionFilterGroup)||h.distanceTo(f)>S.boundingSphereRadius+T.boundingSphereRadius)continue;let E=null;S.material&&T.material&&(E=n.getContactMaterial(S.material,T.material)||null),this.currentContactMaterial=E||m||n.defaultContactMaterial;let M=S.type|T.type,w=this[M];if(w){let F=!1;S.type<T.type?F=w.call(this,S,T,h,f,l,c,g,y,S,T,x):F=w.call(this,T,S,f,h,c,l,y,g,S,T,x),F&&x&&(n.shapeOverlapKeeper.set(S.id,T.id),n.bodyOverlapKeeper.set(g.id,y.id))}}}}}sphereSphere(t,e,n,s,r,o,a,l,c,h,f){if(f)return n.distanceSquared(s)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,l,t,e,c,h);s.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(s,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,s,r,o,a,l,c,h,f){let u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(s,Lc),u.ni.scale(u.ni.dot(Lc),mm),Lc.vsub(mm,u.rj),-Lc.dot(u.ni)<=t.radius){if(f)return!0;let p=u.ri,g=u.rj;p.vadd(n,p),p.vsub(a.position,p),g.vadd(s,g),g.vsub(l.position,g),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,s,r,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,s,r,o,a,l,t,e,f)}sphereBox(t,e,n,s,r,o,a,l,c,h,f){let u=this.v3pool,p=dS;n.vsub(s,Fc),e.getSideNormals(p,o);let g=t.radius,y=!1,m=pS,x=mS,v=gS,S=null,b=0,T=0,E=0,M=null;for(let O=0,W=p.length;O!==W&&y===!1;O++){let J=cS;J.copy(p[O]);let G=J.length();J.normalize();let Z=Fc.dot(J);if(Z<G+g&&Z>0){let K=hS,nt=uS;K.copy(p[(O+1)%3]),nt.copy(p[(O+2)%3]);let gt=K.length(),$=nt.length();K.normalize(),nt.normalize();let ct=Fc.dot(K),bt=Fc.dot(nt);if(ct<gt&&ct>-gt&&bt<$&&bt>-$){let Lt=Math.abs(Z-G-g);if((M===null||Lt<M)&&(M=Lt,T=ct,E=bt,S=G,m.copy(J),x.copy(K),v.copy(nt),b++,f))return!0}}}if(b){y=!0;let O=this.createContactEquation(a,l,t,e,c,h);m.scale(-g,O.ri),O.ni.copy(m),O.ni.negate(O.ni),m.scale(S,m),x.scale(T,x),m.vadd(x,m),v.scale(E,v),m.vadd(v,O.rj),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(s,O.rj),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}let w=u.get(),F=fS;for(let O=0;O!==2&&!y;O++)for(let W=0;W!==2&&!y;W++)for(let J=0;J!==2&&!y;J++)if(w.set(0,0,0),O?w.vadd(p[0],w):w.vsub(p[0],w),W?w.vadd(p[1],w):w.vsub(p[1],w),J?w.vadd(p[2],w):w.vsub(p[2],w),s.vadd(w,F),F.vsub(n,F),F.lengthSquared()<g*g){if(f)return!0;y=!0;let G=this.createContactEquation(a,l,t,e,c,h);G.ri.copy(F),G.ri.normalize(),G.ni.copy(G.ri),G.ri.scale(g,G.ri),G.rj.copy(w),G.ri.vadd(n,G.ri),G.ri.vsub(a.position,G.ri),G.rj.vadd(s,G.rj),G.rj.vsub(l.position,G.rj),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult)}u.release(w),w=null;let I=u.get(),D=u.get(),k=u.get(),U=u.get(),P=u.get(),B=p.length;for(let O=0;O!==B&&!y;O++)for(let W=0;W!==B&&!y;W++)if(O%3!==W%3){p[W].cross(p[O],I),I.normalize(),p[O].vadd(p[W],D),k.copy(n),k.vsub(D,k),k.vsub(s,k);let J=k.dot(I);I.scale(J,U);let G=0;for(;G===O%3||G===W%3;)G++;P.copy(n),P.vsub(U,P),P.vsub(D,P),P.vsub(s,P);let Z=Math.abs(J),K=P.length();if(Z<p[G].length()&&K<g){if(f)return!0;y=!0;let nt=this.createContactEquation(a,l,t,e,c,h);D.vadd(U,nt.rj),nt.rj.copy(nt.rj),P.negate(nt.ni),nt.ni.normalize(),nt.ri.copy(nt.rj),nt.ri.vadd(s,nt.ri),nt.ri.vsub(n,nt.ri),nt.ri.normalize(),nt.ri.scale(g,nt.ri),nt.ri.vadd(n,nt.ri),nt.ri.vsub(a.position,nt.ri),nt.rj.vadd(s,nt.rj),nt.rj.vsub(l.position,nt.rj),this.result.push(nt),this.createFrictionEquationsFromContact(nt,this.frictionResult)}}u.release(I,D,k,U,P)}planeBox(t,e,n,s,r,o,a,l,c,h,f){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,s,r,o,a,l,t,e,f)}convexConvex(t,e,n,s,r,o,a,l,c,h,f,u,p){let g=IS;if(!(n.distanceTo(s)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,s,o,g,u,p)){let y=[],m=NS;t.clipAgainstHull(n,r,e,s,o,g,-100,100,y);let x=0;for(let v=0;v!==y.length;v++){if(f)return!0;let S=this.createContactEquation(a,l,t,e,c,h),b=S.ri,T=S.rj;g.negate(S.ni),y[v].normal.negate(m),m.scale(y[v].depth,m),y[v].point.vadd(m,b),T.copy(y[v].point),b.vsub(n,b),T.vsub(s,T),b.vadd(n,b),b.vsub(a.position,b),T.vadd(s,T),T.vsub(l.position,T),this.result.push(S),x++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(S,this.frictionResult)}this.enableFrictionReduction&&x&&this.createFrictionFromAverage(x)}}sphereConvex(t,e,n,s,r,o,a,l,c,h,f){let u=this.v3pool;n.vsub(s,xS);let p=e.faceNormals,g=e.faces,y=e.vertices,m=t.radius,x=!1;for(let v=0;v!==y.length;v++){let S=y[v],b=MS;o.vmult(S,b),s.vadd(b,b);let T=_S;if(b.vsub(n,T),T.lengthSquared()<m*m){if(f)return!0;x=!0;let E=this.createContactEquation(a,l,t,e,c,h);E.ri.copy(T),E.ri.normalize(),E.ni.copy(E.ri),E.ri.scale(m,E.ri),b.vsub(s,E.rj),E.ri.vadd(n,E.ri),E.ri.vsub(a.position,E.ri),E.rj.vadd(s,E.rj),E.rj.vsub(l.position,E.rj),this.result.push(E),this.createFrictionEquationsFromContact(E,this.frictionResult);return}}for(let v=0,S=g.length;v!==S&&x===!1;v++){let b=p[v],T=g[v],E=bS;o.vmult(b,E);let M=SS;o.vmult(y[T[0]],M),M.vadd(s,M);let w=wS;E.scale(-m,w),n.vadd(w,w);let F=ES;w.vsub(M,F);let I=F.dot(E),D=TS;if(n.vsub(M,D),I<0&&D.dot(E)>0){let k=[];for(let U=0,P=T.length;U!==P;U++){let B=u.get();o.vmult(y[T[U]],B),s.vadd(B,B),k.push(B)}if(lS(k,E,n)){if(f)return!0;x=!0;let U=this.createContactEquation(a,l,t,e,c,h);E.scale(-m,U.ri),E.negate(U.ni);let P=u.get();E.scale(-I,P);let B=u.get();E.scale(-m,B),n.vsub(s,U.rj),U.rj.vadd(B,U.rj),U.rj.vadd(P,U.rj),U.rj.vadd(s,U.rj),U.rj.vsub(l.position,U.rj),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),u.release(P),u.release(B),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult);for(let O=0,W=k.length;O!==W;O++)u.release(k[O]);return}else for(let U=0;U!==T.length;U++){let P=u.get(),B=u.get();o.vmult(y[T[(U+1)%T.length]],P),o.vmult(y[T[(U+2)%T.length]],B),s.vadd(P,P),s.vadd(B,B);let O=yS;B.vsub(P,O);let W=vS;O.unit(W);let J=u.get(),G=u.get();n.vsub(P,G);let Z=G.dot(W);W.scale(Z,J),J.vadd(P,J);let K=u.get();if(J.vsub(n,K),Z>0&&Z*Z<O.lengthSquared()&&K.lengthSquared()<m*m){if(f)return!0;let nt=this.createContactEquation(a,l,t,e,c,h);J.vsub(s,nt.rj),J.vsub(n,nt.ni),nt.ni.normalize(),nt.ni.scale(m,nt.ri),nt.rj.vadd(s,nt.rj),nt.rj.vsub(l.position,nt.rj),nt.ri.vadd(n,nt.ri),nt.ri.vsub(a.position,nt.ri),this.result.push(nt),this.createFrictionEquationsFromContact(nt,this.frictionResult);for(let gt=0,$=k.length;gt!==$;gt++)u.release(k[gt]);u.release(P),u.release(B),u.release(J),u.release(K),u.release(G);return}u.release(P),u.release(B),u.release(J),u.release(K),u.release(G)}for(let U=0,P=k.length;U!==P;U++)u.release(k[U])}}}planeConvex(t,e,n,s,r,o,a,l,c,h,f){let u=AS,p=RS;p.set(0,0,1),r.vmult(p,p);let g=0,y=CS;for(let m=0;m!==e.vertices.length;m++)if(u.copy(e.vertices[m]),o.vmult(u,u),s.vadd(u,u),u.vsub(n,y),p.dot(y)<=0){if(f)return!0;let v=this.createContactEquation(a,l,t,e,c,h),S=PS;p.scale(p.dot(y),S),u.vsub(S,S),S.vsub(n,v.ri),v.ni.copy(p),u.vsub(s,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(s,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,n,s,r,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,f)}sphereHeightfield(t,e,n,s,r,o,a,l,c,h,f){let u=e.data,p=t.radius,g=e.elementSize,y=WS,m=GS;be.pointToLocalFrame(s,o,n,m);let x=Math.floor((m.x-p)/g)-1,v=Math.ceil((m.x+p)/g)+1,S=Math.floor((m.y-p)/g)-1,b=Math.ceil((m.y+p)/g)+1;if(v<0||b<0||x>u.length||S>u[0].length)return;x<0&&(x=0),v<0&&(v=0),S<0&&(S=0),b<0&&(b=0),x>=u.length&&(x=u.length-1),v>=u.length&&(v=u.length-1),b>=u[0].length&&(b=u[0].length-1),S>=u[0].length&&(S=u[0].length-1);let T=[];e.getRectMinMax(x,S,v,b,T);let E=T[0],M=T[1];if(m.z-p>M||m.z+p<E)return;let w=this.result;for(let F=x;F<v;F++)for(let I=S;I<b;I++){let D=w.length,k=!1;if(e.getConvexTrianglePillar(F,I,!1),be.pointToWorldFrame(s,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(k=this.sphereConvex(t,e.pillarConvex,n,y,r,o,a,l,t,e,f)),f&&k||(e.getConvexTrianglePillar(F,I,!0),be.pointToWorldFrame(s,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(k=this.sphereConvex(t,e.pillarConvex,n,y,r,o,a,l,t,e,f)),f&&k))return!0;if(w.length-D>2)return}}boxHeightfield(t,e,n,s,r,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,f)}convexHeightfield(t,e,n,s,r,o,a,l,c,h,f){let u=e.data,p=e.elementSize,g=t.boundingSphereRadius,y=HS,m=VS,x=kS;be.pointToLocalFrame(s,o,n,x);let v=Math.floor((x.x-g)/p)-1,S=Math.ceil((x.x+g)/p)+1,b=Math.floor((x.y-g)/p)-1,T=Math.ceil((x.y+g)/p)+1;if(S<0||T<0||v>u.length||b>u[0].length)return;v<0&&(v=0),S<0&&(S=0),b<0&&(b=0),T<0&&(T=0),v>=u.length&&(v=u.length-1),S>=u.length&&(S=u.length-1),T>=u[0].length&&(T=u[0].length-1),b>=u[0].length&&(b=u[0].length-1);let E=[];e.getRectMinMax(v,b,S,T,E);let M=E[0],w=E[1];if(!(x.z-g>w||x.z+g<M))for(let F=v;F<S;F++)for(let I=b;I<T;I++){let D=!1;if(e.getConvexTrianglePillar(F,I,!1),be.pointToWorldFrame(s,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.convexConvex(t,e.pillarConvex,n,y,r,o,a,l,null,null,f,m,null)),f&&D||(e.getConvexTrianglePillar(F,I,!0),be.pointToWorldFrame(s,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.convexConvex(t,e.pillarConvex,n,y,r,o,a,l,null,null,f,m,null)),f&&D))return!0}}sphereParticle(t,e,n,s,r,o,a,l,c,h,f){let u=BS;if(u.set(0,0,1),s.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(f)return!0;let g=this.createContactEquation(l,a,e,t,c,h);u.normalize(),g.rj.copy(u),g.rj.scale(t.radius,g.rj),g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,n,s,r,o,a,l,c,h,f){let u=LS;u.set(0,0,1),a.quaternion.vmult(u,u);let p=FS;if(s.vsub(a.position,p),u.dot(p)<=0){if(f)return!0;let y=this.createContactEquation(l,a,e,t,c,h);y.ni.copy(u),y.ni.negate(y.ni),y.ri.set(0,0,0);let m=DS;u.scale(u.dot(s),m),s.vsub(m,m),y.rj.copy(m),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}boxParticle(t,e,n,s,r,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,f)}convexParticle(t,e,n,s,r,o,a,l,c,h,f){let u=-1,p=OS,g=zS,y=null,m=US;if(m.copy(s),m.vsub(n,m),r.conjugate(gm),gm.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let x=0,v=t.faces.length;x!==v;x++){let S=[t.worldVertices[t.faces[x][0]]],b=t.worldFaceNormals[x];s.vsub(S[0],xm);let T=-b.dot(xm);if(y===null||Math.abs(T)<Math.abs(y)){if(f)return!0;y=T,u=x,p.copy(b)}}if(u!==-1){let x=this.createContactEquation(l,a,e,t,c,h);p.scale(y,g),g.vadd(s,g),g.vsub(n,g),x.rj.copy(g),p.negate(x.ni),x.ri.set(0,0,0);let v=x.ri,S=x.rj;v.vadd(s,v),v.vsub(l.position,v),S.vadd(n,S),S.vsub(a.position,S),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,s,r,o,a,l,c,h,f){return this.convexHeightfield(e,t,s,n,o,r,l,a,c,h,f)}particleCylinder(t,e,n,s,r,o,a,l,c,h,f){return this.convexParticle(e,t,s,n,o,r,l,a,c,h,f)}sphereTrimesh(t,e,n,s,r,o,a,l,c,h,f){let u=Zb,p=$b,g=Jb,y=Kb,m=jb,x=Qb,v=iS,S=Yb,b=qb,T=sS;be.pointToLocalFrame(s,o,n,m);let E=t.radius;v.lowerBound.set(m.x-E,m.y-E,m.z-E),v.upperBound.set(m.x+E,m.y+E,m.z+E),e.getTrianglesInAABB(v,T);let M=Xb,w=t.radius*t.radius;for(let U=0;U<T.length;U++)for(let P=0;P<3;P++)if(e.getVertex(e.indices[T[U]*3+P],M),M.vsub(m,b),b.lengthSquared()<=w){if(S.copy(M),be.pointToWorldFrame(s,o,S,M),M.vsub(n,b),f)return!0;let B=this.createContactEquation(a,l,t,e,c,h);B.ni.copy(b),B.ni.normalize(),B.ri.copy(B.ni),B.ri.scale(t.radius,B.ri),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),B.rj.copy(M),B.rj.vsub(l.position,B.rj),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}for(let U=0;U<T.length;U++)for(let P=0;P<3;P++){e.getVertex(e.indices[T[U]*3+P],u),e.getVertex(e.indices[T[U]*3+(P+1)%3],p),p.vsub(u,g),m.vsub(p,x);let B=x.dot(g);m.vsub(u,x);let O=x.dot(g);if(O>0&&B<0&&(m.vsub(u,x),y.copy(g),y.normalize(),O=x.dot(y),y.scale(O,x),x.vadd(u,x),x.distanceTo(m)<t.radius)){if(f)return!0;let J=this.createContactEquation(a,l,t,e,c,h);x.vsub(m,J.ni),J.ni.normalize(),J.ni.scale(t.radius,J.ri),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),be.pointToWorldFrame(s,o,x,x),x.vsub(l.position,J.rj),be.vectorToWorldFrame(o,J.ni,J.ni),be.vectorToWorldFrame(o,J.ri,J.ri),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult)}}let F=tS,I=eS,D=nS,k=Wb;for(let U=0,P=T.length;U!==P;U++){e.getTriangleVertices(T[U],F,I,D),e.getNormal(T[U],k),m.vsub(F,x);let B=x.dot(k);if(k.scale(B,x),m.vsub(x,x),B=x.distanceTo(m),On.pointInTriangle(x,F,I,D)&&B<t.radius){if(f)return!0;let O=this.createContactEquation(a,l,t,e,c,h);x.vsub(m,O.ni),O.ni.normalize(),O.ni.scale(t.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),be.pointToWorldFrame(s,o,x,x),x.vsub(l.position,O.rj),be.vectorToWorldFrame(o,O.ni,O.ni),be.vectorToWorldFrame(o,O.ri,O.ri),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}T.length=0}planeTrimesh(t,e,n,s,r,o,a,l,c,h,f){let u=new C,p=Hb;p.set(0,0,1),r.vmult(p,p);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,u);let y=new C;y.copy(u),be.pointToWorldFrame(s,o,y,u);let m=Vb;if(u.vsub(n,m),p.dot(m)<=0){if(f)return!0;let v=this.createContactEquation(a,l,t,e,c,h);v.ni.copy(p);let S=Gb;p.scale(m.dot(p),S),u.vsub(S,S),v.ri.copy(S),v.ri.vsub(a.position,v.ri),v.rj.copy(u),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},Is=new C,Rr=new C,Cr=new C,Ub=new C,Ob=new C,zb=new an,kb=new an,Hb=new C,Vb=new C,Gb=new C,Wb=new C,qb=new C;new C;var Xb=new C,Yb=new C,Zb=new C,$b=new C,Jb=new C,Kb=new C,jb=new C,Qb=new C,tS=new C,eS=new C,nS=new C,iS=new Nn,sS=[],Lc=new C,mm=new C,rS=new C,oS=new C,aS=new C;function lS(i,t,e){let n=null,s=i.length;for(let r=0;r!==s;r++){let o=i[r],a=rS;i[(r+1)%s].vsub(o,a);let l=oS;a.cross(t,l);let c=aS;e.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Fc=new C,cS=new C,hS=new C,uS=new C,dS=[new C,new C,new C,new C,new C,new C],fS=new C,pS=new C,mS=new C,gS=new C,xS=new C,yS=new C,vS=new C,_S=new C,MS=new C,bS=new C,SS=new C,wS=new C,ES=new C,TS=new C;new C;new C;var AS=new C,RS=new C,CS=new C,PS=new C,IS=new C,NS=new C,LS=new C,FS=new C,DS=new C,BS=new C,gm=new an,US=new C;new C;var OS=new C,xm=new C,zS=new C,kS=new C,HS=new C,VS=[0],GS=new C,WS=new C,Hc=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),s=this.current,r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let o=s.length-1;o>=r;o--)s[o+1]=s[o];s[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,s=this.previous,r=n.length,o=s.length,a=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>s[a];)a++;c=h===s[a],c||ym(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=s[l];for(;h>n[a];)a++;c=n[a]===h,c||ym(e,h)}}};function ym(i,t){i.push((t&4294901760)>>16,t&65535)}var ku=(i,t)=>i<t?`${i}-${t}`:`${t}-${i}`,Ku=class{constructor(){this.data={keys:[]}}get(t,e){let n=ku(t,e);return this.data[n]}set(t,e,n){let s=ku(t,e);this.get(t,e)||this.data.keys.push(s),this.data[s]=n}delete(t,e){let n=ku(t,e),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Lr=class extends Bc{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new C,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new C,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Gu,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Yu,this.constraints=[],this.narrowphase=new Ju(this),this.collisionMatrix=new Dc,this.collisionMatrixPrevious=new Dc,this.bodyOverlapKeeper=new Hc,this.shapeOverlapKeeper=new Hc,this.contactmaterials=[],this.contactMaterialTable=new Ku,this.defaultMaterial=new ti("default"),this.defaultContactMaterial=new Qn(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Pr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,s){return n===void 0&&(n={}),n.mode=On.ALL,n.from=t,n.to=e,n.callback=s,Hu.intersectWorld(this,n)}raycastAny(t,e,n,s){return n===void 0&&(n={}),n.mode=On.ANY,n.from=t,n.to=e,n.result=s,Hu.intersectWorld(this,n)}raycastClosest(t,e,n,s){return n===void 0&&(n={}),n.mode=On.CLOSEST,n.from=t,n.to=e,n.result=s,Hu.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Kt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,s=n.indexOf(t);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let s=e[n].shapes;for(let r=0;r<s.length;r++){let o=s[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Je.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let s=n-this.lastCallTime;this.step(t,s,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let s=Je.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Je.now()-s>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=$S,s=JS,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,f=Kt.DYNAMIC,u=-1/0,p=this.constraints,g=ZS;l.length();let y=l.x,m=l.y,x=l.z,v=0;for(c&&(u=Je.now()),v=0;v!==r;v++){let U=o[v];if(U.type===f){let P=U.force,B=U.mass;P.x+=B*y,P.y+=B*m,P.z+=B*x}}for(let U=0,P=this.subsystems.length;U!==P;U++)this.subsystems[U].update();c&&(u=Je.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(h.broadphase=Je.now()-u);let S=p.length;for(v=0;v!==S;v++){let U=p[v];if(!U.collideConnected)for(let P=n.length-1;P>=0;P-=1)(U.bodyA===n[P]&&U.bodyB===s[P]||U.bodyB===n[P]&&U.bodyA===s[P])&&(n.splice(P,1),s.splice(P,1))}this.collisionMatrixTick(),c&&(u=Je.now());let b=YS,T=e.length;for(v=0;v!==T;v++)b.push(e[v]);e.length=0;let E=this.frictionEquations.length;for(v=0;v!==E;v++)g.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,e,b,this.frictionEquations,g),c&&(h.narrowphase=Je.now()-u),c&&(u=Je.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let M=e.length;for(let U=0;U!==M;U++){let P=e[U],B=P.bi,O=P.bj,W=P.si,J=P.sj,G;if(B.material&&O.material?G=this.getContactMaterial(B.material,O.material)||this.defaultContactMaterial:G=this.defaultContactMaterial,G.friction,B.material&&O.material&&(B.material.friction>=0&&O.material.friction>=0&&B.material.friction*O.material.friction,B.material.restitution>=0&&O.material.restitution>=0&&(P.restitution=B.material.restitution*O.material.restitution)),a.addEquation(P),B.allowSleep&&B.type===Kt.DYNAMIC&&B.sleepState===Kt.SLEEPING&&O.sleepState===Kt.AWAKE&&O.type!==Kt.STATIC){let Z=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),K=O.sleepSpeedLimit**2;Z>=K*2&&(B.wakeUpAfterNarrowphase=!0)}if(O.allowSleep&&O.type===Kt.DYNAMIC&&O.sleepState===Kt.SLEEPING&&B.sleepState===Kt.AWAKE&&B.type!==Kt.STATIC){let Z=B.velocity.lengthSquared()+B.angularVelocity.lengthSquared(),K=B.sleepSpeedLimit**2;Z>=K*2&&(O.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(B,O,!0),this.collisionMatrixPrevious.get(B,O)||(Jo.body=O,Jo.contact=P,B.dispatchEvent(Jo),Jo.body=B,O.dispatchEvent(Jo)),this.bodyOverlapKeeper.set(B.id,O.id),this.shapeOverlapKeeper.set(W.id,J.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Je.now()-u,u=Je.now()),v=0;v!==r;v++){let U=o[v];U.wakeUpAfterNarrowphase&&(U.wakeUp(),U.wakeUpAfterNarrowphase=!1)}for(S=p.length,v=0;v!==S;v++){let U=p[v];U.update();for(let P=0,B=U.equations.length;P!==B;P++){let O=U.equations[P];a.addEquation(O)}}a.solve(t,this),c&&(h.solve=Je.now()-u),a.removeAllEquations();let w=Math.pow;for(v=0;v!==r;v++){let U=o[v];if(U.type&f){let P=w(1-U.linearDamping,t),B=U.velocity;B.scale(P,B);let O=U.angularVelocity;if(O){let W=w(1-U.angularDamping,t);O.scale(W,O)}}}this.dispatchEvent(XS),c&&(u=Je.now());let I=this.stepnumber%(this.quatNormalizeSkip+1)===0,D=this.quatNormalizeFast;for(v=0;v!==r;v++)o[v].integrate(t,I,D);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Je.now()-u),this.stepnumber+=1,this.dispatchEvent(qS);let k=!0;if(this.allowSleep)for(k=!1,v=0;v!==r;v++){let U=o[v];U.sleepTick(this.time),U.sleepState!==Kt.SLEEPING&&(k=!0)}this.hasActiveBodies=k}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Di,Bi),t){for(let r=0,o=Di.length;r<o;r+=2)Ko.bodyA=this.getBodyById(Di[r]),Ko.bodyB=this.getBodyById(Di[r+1]),this.dispatchEvent(Ko);Ko.bodyA=Ko.bodyB=null}if(e){for(let r=0,o=Bi.length;r<o;r+=2)jo.bodyA=this.getBodyById(Bi[r]),jo.bodyB=this.getBodyById(Bi[r+1]),this.dispatchEvent(jo);jo.bodyA=jo.bodyB=null}Di.length=Bi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(Di,Bi),n){for(let r=0,o=Di.length;r<o;r+=2){let a=this.getShapeById(Di[r]),l=this.getShapeById(Di[r+1]);Ui.shapeA=a,Ui.shapeB=l,a&&(Ui.bodyA=a.body),l&&(Ui.bodyB=l.body),this.dispatchEvent(Ui)}Ui.bodyA=Ui.bodyB=Ui.shapeA=Ui.shapeB=null}if(s){for(let r=0,o=Bi.length;r<o;r+=2){let a=this.getShapeById(Bi[r]),l=this.getShapeById(Bi[r+1]);Oi.shapeA=a,Oi.shapeB=l,a&&(Oi.bodyA=a.body),l&&(Oi.bodyB=l.body),this.dispatchEvent(Oi)}Oi.bodyA=Oi.bodyB=Oi.shapeA=Oi.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let s=t[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}};new Nn;var Hu=new On,Je=globalThis.performance||{};if(!Je.now){let i=Date.now();Je.timing&&Je.timing.navigationStart&&(i=Je.timing.navigationStart),Je.now=()=>Date.now()-i}new C;var qS={type:"postStep"},XS={type:"preStep"},Jo={type:Kt.COLLIDE_EVENT_NAME,body:null,contact:null},YS=[],ZS=[],$S=[],JS=[],Di=[],Bi=[],Ko={type:"beginContact",bodyA:null,bodyB:null},jo={type:"endContact",bodyA:null,bodyB:null},Ui={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Oi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var zi=40,ei=3.05,Ls=.2286,Vc=.24,Fs=[{name:"Layup",d:1.6,a:-.5,pts:1},{name:"Free throw",d:4.6,a:0,pts:2},{name:"Left elbow",d:4.9,a:-.42,pts:2},{name:"Right elbow",d:4.9,a:.42,pts:2},{name:"Left wing three",d:6.9,a:-.75,pts:3},{name:"Top of the key three",d:7.1,a:0,pts:3},{name:"Right corner three",d:6.8,a:1.3,pts:3},{name:"Half court",d:14,a:.05,pts:5}],ta=(i,t,e)=>Math.max(t,Math.min(e,i));function ed(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Yn(n);return s.colorSpace=we,s.anisotropy=4,s}function KS(){return ed(512,300,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#4a2a14"),n.addColorStop(1,"#2e1a0c"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<400;s++)i.fillStyle=`rgba(0,0,0,${Math.random()*.12})`,i.fillRect(0,Math.random()*e,t,1);i.strokeStyle="#d9a64a",i.lineWidth=10,i.strokeRect(10,10,t-20,e-20),i.lineWidth=3,i.strokeRect(26,26,t-52,e-52),i.lineWidth=7,i.strokeRect(t/2-90,e-150,180,120),i.fillStyle="#d9a64a",i.font="italic 600 30px Georgia, serif",i.textAlign="center",i.fillText("Ex Libris",t/2,70)})}function jS(){return ed(1024,1024,(i,t,e)=>{i.clearRect(0,0,t,e);let n=t/16,s=o=>t/2+o*n,r=o=>1.6*n+o*n;i.strokeStyle="rgba(232,186,96,.75)",i.lineWidth=6,i.beginPath(),i.arc(s(0),r(0),6.75*n,Math.PI*.08,Math.PI*.92),i.stroke(),i.strokeRect(s(-2.45),r(-1.6),4.9*n,5.8*n),i.beginPath(),i.arc(s(0),r(4.2),1.8*n,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(s(-8),r(12.4)),i.lineTo(s(8),r(12.4)),i.stroke(),i.beginPath(),i.arc(s(0),r(14.2),1.8*n,Math.PI,Math.PI*2),i.stroke()})}function QS(){return ed(512,1024,(i,t,e)=>{i.fillStyle="#1e1008",i.fillRect(0,0,t,e);let n=7,s=e/n,r=["#5a1d14","#2c3d2a","#6b4a1e","#1f2a3d","#7a2f1c","#3d2a14","#4a3a24","#26322a","#5e3b1c","#2e1f33"];for(let o=0;o<n;o++){let a=6,l=(o+1)*s-14;for(;a<t-10;){let c=12+Math.random()*22,h=s*(.62+Math.random()*.3);i.fillStyle=r[Math.random()*r.length|0],i.fillRect(a,l-h,c,h),i.fillStyle="rgba(220,170,80,.55)",i.fillRect(a+2,l-h+10,c-4,3),i.fillRect(a+2,l-18,c-4,3),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(a+c-3,l-h,3,h),a+=c+(Math.random()<.1?14:1)}i.fillStyle="#4a2c16",i.fillRect(0,l,t,14),i.fillStyle="rgba(255,200,120,.15)",i.fillRect(0,l,t,2)}})}function Am(i,t){let{woodMat:e,glowTex:n,dotTex:s}=t,r=new Ee;r.position.set(zi,0,0),i.scene.add(r);let o=new at(new ne(16,20),e(new At(10119742),4,5,0,.45));o.rotation.x=-Math.PI/2,o.position.z=8.4,o.receiveShadow=!0,r.add(o);let a=new at(new ne(16,16),new Gt({map:jS(),transparent:!0,roughness:.5,metalness:.3}));a.rotation.x=-Math.PI/2,a.position.set(0,.004,6.4),a.receiveShadow=!0,r.add(a);let l=new at(new ne(16,9),e(new At(3810324),5,3,Math.PI/2,.85));l.position.set(0,4.5,-1.6),l.receiveShadow=!0,r.add(l);for(let G of[-1,1]){let Z=new at(new ne(20,9),e(new At(3021840),6,3,Math.PI/2,.85));Z.position.set(G*7,4.5,8.4),Z.rotation.y=-G*Math.PI/2,Z.receiveShadow=!0,r.add(Z)}let c=QS(),h=e(new At(4860950),.5,2,Math.PI/2);for(let G of[-1,1])for(let Z of[0,1]){let K=G*(2.9+Z*2.4),nt=new at(new ge(2.3,4.6,.5),h);nt.position.set(K,2.3,-1.3),nt.castShadow=nt.receiveShadow=!0,r.add(nt);let gt=new at(new ne(2.05,4.3),new Gt({map:c,roughness:.8}));gt.position.set(K,2.3,-1.04),r.add(gt);for(let $ of[-1,1]){let ct=new Cn(new Mn({map:n,color:16756832,transparent:!0,depthWrite:!1,blending:Oe,opacity:.6}));ct.position.set(K+$*1.2,3.4,-.95),ct.scale.set(.8,.8,1),r.add(ct)}}let f=new Gt({color:2759698,metalness:.7,roughness:.4}),u=new Gt({color:14263882,metalness:.9,roughness:.28,emissive:3809288}),p=new at(new Te(.07,.09,3.6,16),f);p.position.set(0,1.8,-1.05),p.castShadow=!0,r.add(p);let g=new at(new ge(.12,.12,.65),f);g.position.set(0,3.3,-.72),r.add(g);let y=new at(new ge(1.83,1.07,.05),[f,f,f,f,new Gt({map:KS(),roughness:.5}),f]);y.position.set(0,2.9+.535,-.405),y.castShadow=!0,y.receiveShadow=!0,r.add(y);let m=new at(new Pi(Ls,.011,10,40),u);m.rotation.x=Math.PI/2,m.position.set(0,ei,0),m.castShadow=!0,r.add(m);let x=new at(new ge(.1,.05,.16),u);x.position.set(0,ei-.02,-.3),r.add(x);let v=14,S=Ls,b=.12,T=.42,E=[];for(let G=0;G<v;G++){let Z=G/v*Math.PI*2,K=(G+.5)/v*Math.PI*2,nt=(G+1)/v*Math.PI*2;for(let gt=0;gt<3;gt++){let $=-gt*T/3,ct=-(gt+1)*T/3,bt=S+(b-S)*gt/3,Lt=S+(b-S)*(gt+1)/3,mt=gt%2?K:Z,Ot=gt%2?Z+(nt-Z):K;E.push(Math.cos(mt)*bt,$,Math.sin(mt)*bt,Math.cos(Ot)*Lt,ct,Math.sin(Ot)*Lt),E.push(Math.cos(Ot)*bt,$,Math.sin(Ot)*bt,Math.cos(mt)*Lt,ct,Math.sin(mt)*Lt)}}let M=new Pe;M.setAttribute("position",new pe(E,3));let w=new xo(M,new fr({color:15918796,transparent:!0,opacity:.85}));w.position.set(0,ei,0),r.add(w);let F=new Lr({gravity:new C(0,-9.8,0)});F.allowSleep=!0,F.broadphase=new Ir(F);let I=new ti("book"),D=new ti("floor"),k=new ti("rim"),U=new ti("board");F.addContactMaterial(new Qn(I,D,{friction:.55,restitution:.08})),F.addContactMaterial(new Qn(I,k,{friction:.3,restitution:.2})),F.addContactMaterial(new Qn(I,U,{friction:.3,restitution:.3})),F.addContactMaterial(new Qn(I,I,{friction:.5,restitution:.05}));let P=(G,Z,K,nt,gt,$)=>{let ct=new Kt({mass:0,material:gt||D});return ct.addShape(G),ct.position.set(Z,K,nt),$&&ct.quaternion.copy($),F.addBody(ct),ct},B=new Kt({mass:0,material:D});B.addShape(new Nr),B.quaternion.setFromEuler(-Math.PI/2,0,0),F.addBody(B),P(new vn(new C(.915,.535,.15)),0,2.9+.535,-.38-.15,U),P(new vn(new C(8,5,.5)),0,5,-1.6),P(new vn(new C(.5,5,12)),-7.4,5,8),P(new vn(new C(.5,5,12)),7.4,5,8),P(new vn(new C(8,5,.5)),0,5,18.9),P(new vn(new C(.05,.025,.08)),0,ei-.02,-.3,k);let O=24,W=2*Math.PI*Ls/O*1.08;for(let G=0;G<O;G++){let Z=(G+.5)/O*Math.PI*2,K=new an;K.setFromEuler(0,-Z,0),P(new vn(new C(.011,.011,W/2)),Math.cos(Z)*Ls,ei,Math.sin(Z)*Ls,k,K)}let J={R:i,H:r,world:F,mat:I,acc:0,net:w,rim:m,shots:[],ready:null,readyIdx:0,spot:1,score:0,streak:0,best:0,made:0,att:0,cam:{p:new N,t:new N},camFrom:null,camT:1,aim:null,swish:0,flash:0,sparks:null,dotTex:s};return Rm(J,J.spot,J.cam),J}function Rm(i,t,e){let n=Fs[t];e.p.set(zi+Math.sin(n.a)*n.d,1.62,Math.cos(n.a)*n.d);let s=n.d>10?2.4:2.55;return e.t.set(zi,s+(n.d<3?.25:0),0),e}function tw(i){let t=Fs[i.spot];return{name:t.name,pts:t.pts,index:i.spot,count:Fs.length}}function Gc(i,t){i.camFrom={p:i.cam.p.clone(),t:i.cam.t.clone()},i.camT=0,i.spot=(t+Fs.length)%Fs.length}function ew(i){let t=[...i.R.books.values()],e=t.length?t[i.readyIdx++%t.length]:null,n=new Ee,s=e?e.wv||e.w:.68,r=1,o=e?e.t:.16,a=e?e.spineMat:new Gt({color:5905684,roughness:.6}),l=e?e.coverMat:a,c=new Gt({map:i.R.tex.edge,roughness:.9}),h=new at(new ge(s,r,o),[c,a,c,c,l,a]);return h.castShadow=!0,n.add(h),n.scale.setScalar(Vc),n.userData.half=new C(s/2*Vc,r/2*Vc,o/2*Vc),i.R.scene.add(n),n}function ea(i){i.ready||(i.ready=ew(i))}function Cm(i,t,e){ea(i),i.aim={x0:t,y0:e,x:t,y:e,hist:[{x:t,y:e,t:performance.now()}]}}function Pm(i,t,e){let n=i.aim;if(n)for(n.x=t,n.y=e,n.hist.push({x:t,y:e,t:performance.now()});n.hist.length>24;)n.hist.shift()}function Im(i,t,e,n){let s=i.aim;if(i.aim=null,!s||!i.ready)return;let r=performance.now(),o=s.hist.filter(u=>r-u.t<110);if(o.length<2)return;let a=o[o.length-1],l=o[0],c=Math.max(30,a.t-l.t)/1e3,h=(a.x-l.x)/c,f=(a.y-l.y)/c;-f<350||a.y-s.y0>-25||nd(i,h,f,n)}function nd(i,t,e,n){let s=i.R,r=i.ready;i.ready=null;let o=Fs[i.spot],a=r.position.clone();a.x-=zi;let l=new N(-a.x,0,-a.z).normalize(),c=ta(t/Math.max(600,-e),-1,1)*.28*.45;l.applyAxisAngle(new N(0,1,0),-c);let h=Math.hypot(a.x,a.z),f=(61+ta((4-h)*5,0,12))*Math.PI/180,u=ta(2.6+-e*.0023,2.5,15.5),p=ei+.03-a.y,g=Math.cos(f),y=2*g*g*(h*Math.tan(f)-p);if(y>0){let S=Math.sqrt(9.8*h*h/y),b=(u-S)/S;Math.abs(b)<.3?u=S*(1+b*.3):u=S*(1+Math.sign(b)*(.09+(Math.abs(b)-.3)))}let m=l.multiplyScalar(u*Math.cos(f));m.y=u*Math.sin(f);let x=new Kt({mass:.45,material:i.mat,linearDamping:.03,angularDamping:.08,allowSleep:!0,sleepSpeedLimit:.15,sleepTimeLimit:.4});x.addShape(new vn(r.userData.half)),x.position.set(a.x,a.y,a.z),x.quaternion.copy(r.quaternion),x.velocity.set(m.x,m.y,m.z);let v=new N(l.z,0,-l.x).normalize();for(x.angularVelocity.set(v.x*-4+(Math.random()-.5)*1.5,(Math.random()-.5)*1.5,v.z*-4+(Math.random()-.5)*1.5),i.world.addBody(x),i.att++,i.shots.push({g:r,body:x,t:0,prevY:a.y,scored:!1,done:!1,cover:0});i.shots.length>7;){let S=i.shots.shift();i.world.removeBody(S.body),s.scene.remove(S.g),S.done||Nm(i,S,n)}setTimeout(()=>ea(i),450),n&&n({type:"shot"})}function Nm(i,t,e){t.done||(t.done=!0,t.scored||(i.streak=0,e&&e({type:"miss"})))}function Lm(i,t,e,n){let s=Rm(i,i.spot,{p:new N,t:new N});if(i.camT<1&&i.camFrom){i.camT=Math.min(1,i.camT+t/.9);let r=i.camT<.5?4*i.camT**3:1-Math.pow(-2*i.camT+2,3)/2;i.cam.p.lerpVectors(i.camFrom.p,s.p,r),i.cam.t.lerpVectors(i.camFrom.t,s.t,r)}else i.cam.p.copy(s.p),i.cam.t.copy(s.t);if(i.ready){let r=new N;e.getWorldDirection(r);let o=new N(0,1,0).applyQuaternion(e.quaternion),a=new N(1,0,0).applyQuaternion(e.quaternion),l=0,c=0;i.aim&&(l=ta((i.aim.x-i.aim.x0)/400,-.25,.25),c=ta((i.aim.y-i.aim.y0)/400,-.3,.3));let h=e.position.clone().addScaledVector(r,.85).addScaledVector(o,-.34-c*.5).addScaledVector(a,l*.5);i.ready.position.lerp(h,.45);let f=e.quaternion.clone().multiply(new Ge().setFromEuler(new qe(-.35+c,l*1.2,l*-.6)));i.ready.quaternion.slerp(f,.4)}if(i.shots.length)for(i.acc=Math.min((i.acc||0)+t,.1);i.acc>=1/240;){i.world.step(1/240),i.acc-=1/240;for(let r of i.shots){let o=r.body,a=o.position,l=Math.hypot(a.x,a.z);a.y<ei&&a.y>ei-.45&&l<Ls*1.05&&(o.velocity.x*=.985,o.velocity.z*=.985,o.velocity.y<-2.5&&(o.velocity.y*=.992),o.velocity.x-=a.x*.35,o.velocity.z-=a.z*.35),a.y<.25&&o.angularVelocity.scale(.995,o.angularVelocity)}}for(let r of i.shots){let o=r.body,a=o.position;if(r.t+=t,r.g.position.set(a.x+zi,a.y,a.z),r.g.quaternion.copy(o.quaternion),!r.scored&&r.prevY>ei&&a.y<=ei&&Math.hypot(a.x,a.z)<Ls-.02&&o.velocity.y<0){r.scored=!0,r.done=!0;let l=Fs[i.spot].pts*(i.streak>=2?2:1);i.score+=l,i.streak++,i.made++,i.best=Math.max(i.best,i.score),i.swish=1,i.flash=1,nw(i),n&&n({type:"make",pts:l,onFire:i.streak>=3}),setTimeout(()=>Gc(i,i.spot+1),650)}r.prevY=a.y,!r.done&&(r.t>4.5||a.y<.5&&r.t>1.2||o.sleepState===Kt.SLEEPING)&&Nm(i,r,n)}if(i.swish>0){i.swish=Math.max(0,i.swish-t*1.6);let r=i.swish;i.net.scale.set(1-r*.25,1+Math.sin(r*18)*.12*r,1-r*.25),i.net.rotation.y+=t*r*6}if(i.flash>0&&(i.flash=Math.max(0,i.flash-t*1.5),i.rim.material.emissive.setRGB(.23+i.flash*.9,.12+i.flash*.55,.03+i.flash*.1)),i.sparks){let r=i.sparks;r.t+=t;let o=r.pts.geometry.attributes.position;for(let a=0;a<o.count;a++)o.setXYZ(a,o.getX(a)+r.v[a].x*t,o.getY(a)+r.v[a].y*t,o.getZ(a)+r.v[a].z*t),r.v[a].y-=3*t;o.needsUpdate=!0,r.pts.material.opacity=Math.max(0,1-r.t/1.2),r.t>1.3&&(i.R.scene.remove(r.pts),r.pts.geometry.dispose(),i.sparks=null)}}function nw(i){i.sparks&&i.R.scene.remove(i.sparks.pts);let t=60,e=new Pe,n=new Float32Array(t*3),s=[];for(let o=0;o<t;o++){n[o*3]=zi,n[o*3+1]=ei,n[o*3+2]=0;let a=Math.random()*Math.PI*2,l=.6+Math.random()*1.6;s.push(new N(Math.cos(a)*l,.5+Math.random()*2,Math.sin(a)*l))}e.setAttribute("position",new Ve(n,3));let r=new ui(e,new hi({map:i.dotTex,color:16767120,size:.09,transparent:!0,depthWrite:!1,blending:Oe}));r.frustumCulled=!1,i.R.scene.add(r),i.sparks={pts:r,v:s,t:0}}function id(i){return{score:i.score,streak:i.streak,best:i.best,made:i.made,att:i.att,...tw(i)}}function Fm(i){i.score=0,i.streak=0,i.made=0,i.att=0,Gc(i,1)}function Dm(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Yn(s);return n&&(r.colorSpace=we),r.anisotropy=4,r}function Bm(){return Dm(384,768,(i,t,e)=>{let r=[],o=["#f4b841","#e89a2c","#f6d37a","#7fb04a","#4c8a3a","#2f6b3a","#b8452f","#d06a2a","#3f6fa8","#f2e4b0","#9fc75a","#c98a2e"];for(let u=0;u<70;u++)r.push([Math.random()*168,Math.random()*336,o[Math.random()*o.length|0]]);for(let u=0;u<12;u++){let p=u/12*Math.PI*2;r.push([168/2+Math.cos(p)*168*.19,336*.27+Math.sin(p)*168*.19,u%2?"#b8452f":"#f4b841"])}r.push([168/2,336*.27,"#3f6fa8"]);let a=i.createImageData(168,336),l=a.data,c=u=>[parseInt(u.slice(1,3),16),parseInt(u.slice(3,5),16),parseInt(u.slice(5,7),16)];for(let u=0;u<336;u++)for(let p=0;p<168;p++){let g=1e9,y=1e9,m=null;for(let T of r){let E=(T[0]-p)**2+(T[1]-u)**2;E<g?(y=g,g=E,m=T[2]):E<y&&(y=E)}let x=(u*168+p)*4;if(Math.sqrt(y)-Math.sqrt(g)<2.1){l[x]=30,l[x+1]=22,l[x+2]=14,l[x+3]=255;continue}let S=c(m),b=(Math.random()-.5)*18+(1-Math.sqrt(g)/24)*22;l[x]=Math.min(255,S[0]+b),l[x+1]=Math.min(255,S[1]+b),l[x+2]=Math.min(255,S[2]+b),l[x+3]=255}let h=document.createElement("canvas");h.width=168,h.height=336,h.getContext("2d").putImageData(a,0,0),i.imageSmoothingEnabled=!0,i.drawImage(h,0,0,t,e),i.strokeStyle="#1e160e",i.lineWidth=14,i.beginPath(),i.moveTo(7,e),i.lineTo(7,t/2),i.arc(t/2,t/2,t/2-7,Math.PI,0),i.lineTo(t-7,e),i.closePath(),i.stroke(),i.lineWidth=9,i.beginPath(),i.moveTo(t/2,t*.55),i.lineTo(t/2,e),i.stroke();for(let u of[e*.48,e*.74])i.beginPath(),i.moveTo(0,u),i.lineTo(t,u),i.stroke();i.beginPath(),i.arc(t/2,t*.54,t*.22,0,Math.PI*2),i.stroke();let f=i.createRadialGradient(t/2,e*.42,10,t/2,e*.42,e*.6);f.addColorStop(0,"rgba(255,250,220,.22)"),f.addColorStop(1,"rgba(255,250,220,0)"),i.fillStyle=f,i.fillRect(0,0,t,e),i.globalCompositeOperation="destination-in",i.fillStyle="#000",i.beginPath(),i.moveTo(0,e),i.lineTo(0,t/2),i.arc(t/2,t/2,t/2,Math.PI,0),i.lineTo(t,e),i.closePath(),i.fill()})}function Um(){return Dm(512,1024,(i,t,e)=>{i.fillStyle="#1e1008",i.fillRect(0,0,t,e);let n=7,s=e/n,r=["#5a1d14","#2c3d2a","#6b4a1e","#1f2a3d","#7a2f1c","#3d2a14","#4a3a24","#26322a","#5e3b1c","#2e1f33","#3a4a2a"];for(let o=0;o<n;o++){let a=6,l=(o+1)*s-14;for(;a<t-10;){if(Math.random()<.04){let u=s*.7;i.save(),i.translate(a,l),i.rotate(-.25),i.fillStyle=r[Math.random()*r.length|0],i.fillRect(0,-u,16,u),i.restore(),a+=30;continue}let c=12+Math.random()*22,h=s*(.62+Math.random()*.3);i.fillStyle=r[Math.random()*r.length|0],i.fillRect(a,l-h,c,h),i.fillStyle="rgba(220,170,80,.55)",i.fillRect(a+2,l-h+10,c-4,3),i.fillRect(a+2,l-18,c-4,3),c>22&&(i.fillStyle="rgba(220,170,80,.4)",i.fillRect(a+c/2-1,l-h*.7,2,h*.35)),i.fillStyle="rgba(255,255,255,.06)",i.fillRect(a+2,l-h,3,h),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(a+c-3,l-h,3,h),a+=c+(Math.random()<.1?14:1)}i.fillStyle="#4a2c16",i.fillRect(0,l,t,14),i.fillStyle="rgba(255,200,120,.15)",i.fillRect(0,l,t,2)}})}var Fr=-40;function Om(i,t,e){let n=new gr;return n.moveTo(-i/2,0),n.lineTo(-i/2,t-e),n.absarc(0,t-e,e,Math.PI,0,!0),n.lineTo(i/2,0),n.lineTo(-i/2,0),n}function zm(i,t){let{woodMat:e,glowTex:n,shaftTex:s,rugTex:r,paperTex:o}=t,a=new Ee;a.position.set(Fr,0,0),i.scene.add(a);let l=(It,Nt,tt,it,lt=!0)=>(It.position.set(Nt,tt,it),It.castShadow=lt,It.receiveShadow=!0,a.add(It),It),c=new at(new ne(10,10),e(new At(9067058),3,3,0,.5));c.rotation.x=-Math.PI/2,l(c,0,0,3,!1);let h=new at(new ys(1.3,48),new Gt({map:r,roughness:1}));h.rotation.x=-Math.PI/2,h.scale.set(1.3,1,1),l(h,-.1,.006,1.7,!1);let f=new at(new ne(10,8),e(new At(3810326),4,3,Math.PI/2,.85));l(f,0,4,-.62,!1);let u=1.5,p=2.9,g=1.05,y=new at(new ne(u,u*2*(p/u)/2*1),new xn({map:Bm(),transparent:!0,alphaTest:.4,toneMapped:!1,fog:!1}));y.geometry=new ne(u,p),y.material.color.setRGB(1.05,1,.92),l(y,0,g+p/2,-.58,!1);let m=new Cn(new Mn({map:n,color:16767392,transparent:!0,opacity:.3,depthWrite:!1,blending:Oe}));m.scale.set(3.6,4.6,1),l(m,0,g+p*.55,-.2,!1);let x=Om(u+.34,p+.17,(u+.34)/2),v=Om(u,p,u/2);x.holes.push(new vs(v.getPoints(40).reverse()));let S=new Co(x,{depth:.24,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:40}),b=e(new At(4860950),.6,.6,0,.6);l(new at(S,b),0,g,-.66),l(new at(new ge(u+.6,.08,.5),b),0,g-.04,-.38),l(new at(new ge(2.3,.5,.7),e(new At(5911576),1,.3)),0,.25,-.25);let T=new Gt({color:2902566,roughness:.92,metalness:0,sheen:1}),E=new at(new ge(2.2,.14,.64),T);l(E,0,.57,-.24);let M=(It,Nt,tt)=>{let it=new at(new di(.22,20,14),new Gt({color:Nt,roughness:.9}));it.scale.set(1.1,.85,.45),it.rotation.z=tt,l(it,It,.82,-.43)};M(-.88,3103274,.25),M(-.6,12092974,-.1),M(.95,6956056,-.2);let w=new Ee,F=new Gt({map:o,roughness:.95,side:Ye});for(let It of[-1,1]){let Nt=new at(new ge(.2,.012,.27),F);Nt.position.set(It*.1,.008,0),Nt.rotation.z=It*-.12,Nt.castShadow=!0,w.add(Nt)}let I=new at(new ge(.43,.008,.29),new Gt({color:5905684,roughness:.6}));I.position.y=-.004,w.add(I),w.position.set(.28,.655,-.12),w.rotation.y=.35,a.add(w);let D=new at(new Te(.045,.035,.08,20),new Gt({color:15919832,roughness:.3}));l(D,.55,g+.04,-.3);let k=Um(),U=e(new At(4860950),.5,2,Math.PI/2);for(let It of[-1,1]){let Nt=It*1.85;l(new at(new ge(1.6,4.6,.5),U),Nt,2.3,-.4);let tt=new at(new ne(1.4,4.3),new Gt({map:k,roughness:.8}));l(tt,Nt,2.3,-.14,!1),l(new at(new ge(1.75,.14,.62),U),Nt,4.65,-.36)}let P=new Gt({color:13145406,metalness:.85,roughness:.3});l(new at(new Te(.018,.018,1.55,10),P),-1.05,.78,.55),l(new at(new Te(.16,.18,.03,24),P),-1.05,.015,.55);let B=new at(new Te(.14,.26,.3,28,1,!0),new Gt({color:15913882,emissive:16752704,emissiveIntensity:1.6,side:Ye,roughness:.8}));l(B,-1.05,1.62,.55,!1);let O=new Cn(new Mn({map:n,color:16756832,transparent:!0,opacity:.85,depthWrite:!1,blending:Oe}));O.scale.set(1.6,1.6,1),l(O,-1.05,1.58,.6,!1);let W=new Ee;W.position.set(1.15,0,1.75),a.add(W);let J=e(new At(6963748),.3,.3),G=new Gt({color:1709072,metalness:.7,roughness:.45}),Z=24,K=.19,nt=.32,gt=.82,$=new at(new Te(.05,.05,Z*K+1.2,12),G);$.position.y=(Z*K+1.2)/2,$.castShadow=!0,W.add($);let ct=[];for(let It=0;It<Z;It++){let Nt=2.3+It*nt,tt=(It+1)*K,it=new at(new ge(gt,.045,.34),J);it.position.set(Math.cos(Nt)*gt/2,tt,-Math.sin(Nt)*gt/2),it.rotation.y=Nt,it.castShadow=it.receiveShadow=!0,W.add(it),ct.push(new N(Math.cos(Nt)*(gt-.04),tt+.45,-Math.sin(Nt)*(gt-.04)))}let bt=new dr(new Te(.01,.01,.9,6),G,ct.length),Lt=new me;ct.forEach((It,Nt)=>{Lt.makeTranslation(It.x,It.y,It.z),bt.setMatrixAt(Nt,Lt)}),bt.castShadow=!0,W.add(bt);let mt=new mr(Array.from({length:Z+1},(It,Nt)=>{let tt=2.3+Nt*nt;return new N(Math.cos(tt)*(gt-.04),(Nt+1)*K+.9,-Math.sin(tt)*(gt-.04))})),Ot=new at(new Io(mt,160,.028,8,!1),e(new At(5911576),.2,2));Ot.castShadow=!0,W.add(Ot);let ve=new Ee;a.add(ve);for(let It=0;It<5;It++){let Nt=new at(new ne(.45+Math.random()*.4,5.5),new xn({map:s,color:[16765066,16769704,14217376,16760944,16771256][It],transparent:!0,opacity:.1,depthWrite:!1,blending:Oe,side:Ye}));Nt.geometry.translate(0,-2.75,0),Nt.position.set(-.5+It*.25,g+p*.7-It%2*.4,-.5),Nt.rotation.set(-.95-Math.random()*.2,(Math.random()-.5)*.35,.12-It*.06),ve.add(Nt)}let Vt=new at(new ne(1.6,2.6),new xn({map:y.material.map,transparent:!0,opacity:.16,depthWrite:!1,blending:Oe}));return Vt.rotation.x=-Math.PI/2,Vt.rotation.z=.15,Vt.position.set(.1,.012,1.9),a.add(Vt),{G:a,rays:ve,halo:m,lampGlow:O,shade:B,pose:{p:new N(Fr+.1,1.85,6.2),t:new N(Fr-.05,1.55,0)},lampPos:new N(Fr-1.05,1.62,.6)}}function km(i,t){i.rays.children.forEach((n,s)=>{n.material.opacity=.075+Math.sin(t*.35+s*1.9)*.03}),i.halo.material.opacity=.28+Math.sin(t*.4)*.05;let e=.92+Math.sin(t*6.1)*.03+Math.sin(t*11.7)*.02;i.lampGlow.material.opacity=.8*e,i.shade.material.emissiveIntensity=1.6*e}var ld=1,zn=1.42,rn=.62,Ds=.075,ii=.14,rw=-26,Br=rn/2,oa=Br+.55,sa=Math.PI*2,Ke=(i,t,e)=>Math.max(t,Math.min(e,i)),na=(i,t,e)=>i+(t-i)*e,sd=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,ow=i=>1-Math.pow(1-i,3),_;function Hm(i,t=!0){let e=new Ms().load(i,()=>{_&&(_.dirty=!0,_.texN=(_.texN||0)+1,_.texN>=2&&(_.woodReady=!0,cd(_.rows||4),zr()))});return t&&(e.colorSpace=we),e.wrapS=e.wrapT=oi,e.anisotropy=4,e}function os(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Yn(s);return n&&(r.colorSpace=we),r.anisotropy=4,r}function aw(){return os(256,64,(i,t,e)=>{i.fillStyle="#efe2c4",i.fillRect(0,0,t,e);for(let s=0;s<e;s+=1){let r=200+Math.random()*40|0;i.fillStyle=`rgba(${r-40},${r-60},${r-100},${Math.random()*.35})`,i.fillRect(0,s,t,1)}let n=i.createLinearGradient(0,0,t,0);n.addColorStop(0,"rgba(120,80,30,.25)"),n.addColorStop(.08,"rgba(0,0,0,0)"),n.addColorStop(.92,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(120,80,30,.25)"),i.fillStyle=n,i.fillRect(0,0,t,e)})}function lw(){return os(256,256,(i,t,e)=>{i.fillStyle="#f2e4c6",i.fillRect(0,0,t,e);let n=i.getImageData(0,0,t,e),s=n.data;for(let o=0;o<s.length;o+=4){let a=(Math.random()-.5)*14;s[o]+=a,s[o+1]+=a,s[o+2]+=a*.8}i.putImageData(n,0,0);let r=i.createRadialGradient(t/2,e/2,t*.2,t/2,e/2,t*.75);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(110,70,20,.28)"),i.fillStyle=r,i.fillRect(0,0,t,e),i.fillStyle="rgba(60,40,20,.16)";for(let o=40;o<e-30;o+=11)i.fillRect(28,o,t-56-(Math.random()*40|0),2)})}function Xm(){return os(64,64,(i,t,e)=>{let n=i.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.55)"),n.addColorStop(.6,"rgba(255,255,255,.12)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e)},!1)}function cw(){return os(128,512,(i,t,e)=>{let n=i.createLinearGradient(0,0,t,0);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.3,"rgba(255,255,255,.7)"),n.addColorStop(.5,"rgba(255,255,255,1)"),n.addColorStop(.7,"rgba(255,255,255,.7)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e),i.globalCompositeOperation="destination-in";let s=i.createLinearGradient(0,0,0,e);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.6,"rgba(0,0,0,.45)"),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,t,e)},!1)}function hw(i="255,190,100"){return os(128,128,(t,e,n)=>{let s=t.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,`rgba(${i},1)`),s.addColorStop(.2,`rgba(${i},.55)`),s.addColorStop(.55,`rgba(${i},.12)`),s.addColorStop(1,`rgba(${i},0)`),t.fillStyle=s,t.fillRect(0,0,e,n)},!1)}function uw(i,t){return os(360,520,(e,n,s)=>{let r=`hsl(${t},45%,22%)`;e.fillStyle=r,e.fillRect(0,0,n,s);let o=e.getImageData(0,0,n,s),a=o.data;for(let g=0;g<a.length;g+=4){let y=(Math.random()-.5)*18;a[g]+=y,a[g+1]+=y,a[g+2]+=y}e.putImageData(o,0,0),e.strokeStyle="rgba(232,186,96,.85)",e.lineWidth=4,e.strokeRect(22,22,n-44,s-44),e.lineWidth=1.5,e.strokeRect(32,32,n-64,s-64),e.fillStyle="#e8ba60",e.textAlign="center",e.font="600 34px Georgia, serif";let l=String(i).split(/\s+/),c=[],h="";for(let g of l){let y=h?h+" "+g:g;e.measureText(y).width>n-90&&h?(c.push(h),h=g):h=y}h&&c.push(h);let f=c.slice(0,6),u=s/2-(f.length-1)*21;for(let g of f)e.fillText(g,n/2,u),u+=42;let p=e.createLinearGradient(0,0,n,0);p.addColorStop(0,"rgba(0,0,0,.45)"),p.addColorStop(.07,"rgba(255,255,255,.06)"),p.addColorStop(.12,"rgba(0,0,0,0)"),e.fillStyle=p,e.fillRect(0,0,n,s)})}function dw(i,t){return os(256,72,(e,n,s)=>{e.clearRect(0,0,n,s);let r=14,o=8,a=8,l=n-16,c=s-16;e.beginPath(),e.roundRect(o,a,l,c,r);let h=e.createLinearGradient(0,a,0,a+c);t==="new"?(h.addColorStop(0,"#c8a6ff"),h.addColorStop(1,"#6b3fd6")):(h.addColorStop(0,"#f8dc98"),h.addColorStop(.5,"#d9a64a"),h.addColorStop(1,"#9a6a22")),e.fillStyle=h,e.fill(),e.strokeStyle="rgba(60,30,5,.6)",e.lineWidth=2,e.stroke(),e.fillStyle="rgba(255,255,255,.35)",e.fillRect(o+10,a+4,l-20,3),e.fillStyle=t==="new"?"#fff":"#2a1608",e.font="700 34px -apple-system, Helvetica, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,n/2,s/2+2),e.fillStyle="rgba(40,20,5,.7)";for(let f of[o+14,o+l-14])e.beginPath(),e.arc(f,s/2,4,0,sa),e.fill()})}function fw(i){let t=new Pe,e=new Float32Array(i*3),n=new Float32Array(i);for(let o=0;o<i;o++)e[o*3]=Math.random(),e[o*3+1]=Math.random(),e[o*3+2]=Math.random(),n[o]=Math.random();t.setAttribute("position",new Ve(e,3)),t.setAttribute("seed",new Ve(n,1));let s=new yn({transparent:!0,depthWrite:!1,blending:Oe,uniforms:{uTime:{value:0},uBox:{value:new N(6,7,4)},uOrigin:{value:new N},uMap:{value:Xm()},uPx:{value:1},uFocus:{value:4},uAlpha:{value:1}},vertexShader:`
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
      }`}),r=new ui(t,s);return r.frustumCulled=!1,r.renderOrder=10,r}var F2=new Ge;function pw(i){try{let e=document.createElement("canvas");e.width=e.height=24;let n=e.getContext("2d");n.drawImage(i,0,0,24,24);let s=n.getImageData(0,0,24,24).data,r=(c,h)=>{let f=0,u=0,p=0,g=0;for(let y=0;y<24;y++)for(let m=c;m<h;m++){let x=(y*24+m)*4;f+=s[x],u+=s[x+1],p+=s[x+2],g++}return[f/g,u/g,p/g]},o=r(0,3),a=r(0,24),l=[0,1,2].map(c=>(o[c]*.7+a[c]*.3)/255);return new At().setRGB(l[0],l[1],l[2],we)}catch{return new At(.3,.15,.08)}}function mw(i){let t=0;for(let e of String(i))t=t*31+e.charCodeAt(0)|0;return[8,18,28,140,160,210,350,0][Math.abs(t)%8]}function gw(i){let t=i.ratio||1.45,e=1,n=Ke(e/t,.55,.85),s=Ke(.07+(i.pages||200)*75e-5,.09,.32),r=.018,o=new Ee;o.userData.id=i.id;let a=new Ee;o.add(a);let l=new Gt({color:3807756,roughness:.55,metalness:.05}),c=new Gt({map:_.tex.edge,roughness:.9}),h=new Gt({map:_.tex.paper,roughness:.95}),f=-n/2+.006,u=n-.04,p=s-r*2-.008,g=new at(new ge(u,e-.04,p),[c,l,c,c,h,h]);g.position.x=n/2-.008-u/2,g.castShadow=!0,g.receiveShadow=!0,a.add(g);let y=new at(new ge(g.position.x-u/2-f,e-.04,p),l);y.position.x=f+(g.position.x-u/2-f)/2,a.add(y);let m=new Ee;m.position.set(f,0,-s/2+r/2),a.add(m);let x=new at(new ge(n-.006,e,r),[l,l,l,l,_.paperInside||l,l]);x.position.x=(n-.006)/2,x.castShadow=!0,m.add(x);let v=new Te(s/2+.002,s/2+.002,e+.002,14,1,!1,Math.PI,Math.PI),S=new at(v,l);S.position.x=f,S.scale.x=.38,S.castShadow=!0,a.add(S);let b=new Ee;b.position.set(f,0,s/2-r/2),a.add(b);let T=new Gt({color:16777215,roughness:.45,metalness:0}),E=new Gt({map:_.tex.paper,roughness:.95}),M=new at(new ge(n-.006,e,r),[l,l,l,l,T,E]);M.position.x=(n-.006)/2,M.castShadow=!0,b.add(M);let w=new at(new ne(n*1.6,e*1.3),new xn({map:_.tex.glow,transparent:!0,opacity:0,depthWrite:!1,blending:Oe}));w.position.set(.02,0,s/2-r*1.5+.004),a.add(w);let F=new at(new ne(.52,.146),new Gt({transparent:!0,roughness:.35,metalness:.6,emissive:2759173}));_.scene.add(F);let I={id:i.id,edgeMat:c,paperMat:h,insideMat:E,grp:o,inner:a,hinge:b,backHinge:m,backAng:0,backV:0,frontV:0,ph:Math.random()*10,front:M,coverMat:T,spineMat:l,glow:w,plate:F,w:n,h:e,t:s,info:{},state:"shelf",slot:-1,coverAng:0,coverVel:0,body:null,target:new N,yaw:(Math.random()<.5?-1:1)*(.12+Math.random()*.16),lean:-.05-Math.random()*.04,lift:0};return _.scene.add(o),Ym(I,i),I}function Ym(i,t){if(i.info.cover!==t.cover||i.info.title!==t.title)if(i.coverMat.map&&i.coverMat.map.dispose(),t.cover){let e=new Image;e.onload=()=>{let n=new We(e);n.colorSpace=we,n.anisotropy=4,n.needsUpdate=!0,i.coverMat.map=n,i.coverMat.color.set(16777215),i.coverMat.needsUpdate=!0;let s=pw(e);s.multiplyScalar(.92),i.spineMat.color.copy(s),_.dirty=!0;let r=Ke(i.h/(e.height/e.width),.5,.9);i.inner.scale.x=r/i.w,i.wv=r},e.src=t.cover}else{let e=mw(t.title);i.coverMat.map=uw(t.title||"Untitled",e),i.coverMat.needsUpdate=!0,i.spineMat.color.setHSL(e/360,.45,.2,we)}if((i.info.plate!==t.plate||i.info.plateKind!==t.plateKind)&&(i.plate.material.map&&i.plate.material.map.dispose(),i.plate.material.map=dw(t.plate||"",t.plateKind),i.plate.material.needsUpdate=!0),(i.info.burn||0)!==(t.burn||0)){let e=Ke(t.burn||0,0,1),n=new At(1,1,1).lerp(new At(.16,.11,.08),Math.pow(e,.7));i.edgeMat.color.copy(n),i.paperMat.color.copy(n),i.insideMat.color.copy(new At(1,1,1).lerp(new At(.5,.38,.28),e)),_.dirty=!0}i.info={...t}}function xw(i){_.scene.remove(i.grp),_.scene.remove(i.plate),i.grp.traverse(t=>{t.geometry&&t.geometry.dispose()}),i.coverMat.map&&i.coverMat.map.dispose(),i.plate.material.map&&i.plate.material.map.dispose(),i.body&&_.world.removeBody(i.body)}function rs(i,t=1,e=1,n=0,s=.62){if(!_.woodReady)return new Gt({color:i.clone().multiplyScalar(1.6),roughness:s});let r=_.tex.wood.clone();r.repeat.set(t,e),r.rotation=n;let o=_.tex.woodBump.clone();return o.repeat.set(t,e),o.rotation=n,new Gt({map:r,bumpMap:o,bumpScale:1.2,color:i,roughness:s,metalness:0})}function vi(i,t,e,n,s,r,o,a=!0){let l=new at(new ge(i,t,e),n);return l.position.set(s,r,o),l.castShadow=a,l.receiveShadow=!0,_.caseGroup.add(l),l}function Dr(i,t,e,n,s,r){let o=new Kt({mass:0,type:Kt.STATIC,material:_.physMat});return o.addShape(new vn(new C(i/2,t/2,e/2))),o.position.set(n,s,r),_.world.addBody(o),_.caseBodies.push(o),o}function cd(i){_.caseGroup&&(_.scene.remove(_.caseGroup),_.caseGroup.traverse(S=>{S.geometry&&S.geometry.dispose()}));for(let S of _.caseBodies)_.world.removeBody(S);_.caseBodies=[],_.caseGroup=new Ee,_.scene.add(_.caseGroup),_.rows=i;let t=_.cols,e=t*ld+.16,n=0,s=-i*zn;_.caseW=e,_.caseTop=n,_.caseBottom=s,_.floorY=s-.32;let r=new At(6175264),o=new At(4532506),a=new At(8213556),l=rs(o,.5,2.2,Math.PI/2),c=rs(a,.9,.125),h=rs(new At(3810838),1.3,i*.55,Math.PI/2,.75),f=rs(r,1,.2),u=vi(e+.02,i*zn+.1,.05,h,0,(n+s)/2,-rn/2-.03,!1);for(let S of[-1,1]){let b=S*(e/2+ii/2);vi(ii,i*zn+.5,rn+.12,l,b,(n+s)/2+.05,.02),vi(ii*.45,i*zn+.4,.03,f,b,(n+s)/2+.05,rn/2+.09,!1),Dr(ii,i*zn+4,rn+2.2,b,(n+s)/2,.5)}vi(e+ii*2+.22,.14,rn+.3,f,0,n+.32,.06),vi(e+ii*2+.12,.1,rn+.22,l,0,n+.2,.05),vi(e+ii*2+.3,.05,rn+.36,f,0,n+.415,.07);for(let S=0;S<=i;S++){let b=n-S*zn;vi(e,Ds,rn,c,0,b-Ds/2,0),vi(e,Ds*1.5,.045,f,0,b-Ds*.6,rn/2+.02),Dr(e,Ds,rn,0,b-Ds/2,0)}vi(e+ii*2+.06,.26,rn+.16,l,0,s-.2,.04),Dr(e+ii*2+.06,.26,rn+.16,0,s-.2,.04);let p=rs(new At(2758154),4,6,Math.PI/2,.85),g=new at(new ne(e+12,i*zn+14),p);g.position.set(0,(n+s)/2,-rn/2-.1),g.receiveShadow=!0,_.caseGroup.add(g);let y=rs(new At(8014374),3,3,0,.55),m=new at(new ne(e+12,10),y);m.rotation.x=-Math.PI/2,m.position.set(0,_.floorY,3),m.receiveShadow=!0,_.caseGroup.add(m);let x=new at(new ys(1.5,48),new Gt({map:_.tex.rug,roughness:1}));x.rotation.x=-Math.PI/2,x.position.set(0,_.floorY+.005,1.6),x.scale.set(1.4,1,1),x.receiveShadow=!0,_.caseGroup.add(x);let v=new Kt({mass:0,material:_.physMat});v.addShape(new Nr),v.quaternion.setFromEuler(-Math.PI/2,0,0),v.position.set(0,_.floorY,0),_.world.addBody(v),_.caseBodies.push(v),Dr(e+8,i*zn+20,.2,0,(n+s)/2,-rn/2-.12),Dr(e+8,i*zn+20,.2,0,(n+s)/2,oa+.9),Dr(e+8,.2,6,0,n+3,0),_.sconces=[];for(let S=1;S<i;S+=3)for(let b of[-1,1]){let T=b*(e/2+ii+.02),E=n-S*zn+.2,M=vi(.05,.26,.08,new Gt({color:9071152,metalness:.8,roughness:.35}),T,E-.1,rn/2+.12,!1),w=new Cn(new Mn({map:_.tex.glow,color:16756832,transparent:!0,depthWrite:!1,blending:Oe}));w.position.set(T,E+.08,rn/2+.16),w.scale.set(.9,.9,1),_.caseGroup.add(w);let F=new Cn(new Mn({map:_.tex.glow,color:16773312,transparent:!0,depthWrite:!1,blending:Oe}));F.position.copy(w.position),F.scale.set(.16,.24,1),_.caseGroup.add(F),_.sconces.push({flame:w,core:F,ph:Math.random()*10})}}function yw(){return os(512,512,(i,t,e)=>{i.fillStyle="#3a0f0c",i.fillRect(0,0,t,e);let n=t/2,s=e/2,r=["#6a1a14","#c8923c","#1d2a3a","#7a2218","#d6a24a","#203024","#5a1410"];for(let l=0;l<7;l++)i.strokeStyle=r[l],i.lineWidth=10+l*2,i.beginPath(),i.arc(n,s,240-l*30,0,sa),i.stroke();for(let l=0;l<3;l++)for(let c=0;c<24;c++){let h=c/24*sa+l*.13,f=200-l*55;i.fillStyle=["#e0b05a","#9a2a1a","#2a4a5a"][l],i.beginPath(),i.ellipse(n+Math.cos(h)*f,s+Math.sin(h)*f,9,4,h,0,sa),i.fill()}let o=i.getImageData(0,0,t,e),a=o.data;for(let l=0;l<a.length;l+=4){let c=(Math.random()-.5)*30;a[l]+=c,a[l+1]+=c,a[l+2]+=c}i.putImageData(o,0,0)})}function vw(i,t){let e=Math.floor(i/_.cols),n=i%_.cols,s=-_.caseW/2+.08+(n+.5)*ld,r=_.caseTop-(e+1)*zn+t.h/2+.005,o=Br-.13-t.t/2;return new N(s,r,o)}function ra(){let i=[];for(let t of _.books.values())t.state==="shelf"&&i.push(t);return i}function Ur(i){let t=new Map;for(let e of ra())e!==i&&e.slot>=0&&t.set(e.slot,e);return t}function Yc(i,t=0){let e=t;for(;i.has(e);)e++;return e}function Zm(i,t,e){let n=Ur(t),s=new Map;s.set(t,i);let r=n.get(i);if(!r)return s;let o=Math.floor(i/_.cols),a=o*_.cols,l=a+_.cols-1,c=-1;for(let h=i+1;h<=l;h++)if(!n.has(h)){c=h;break}if(c>=0){for(let h=i;h<c;h++)s.set(n.get(h),h+1);return s}for(let h=i-1;h>=a;h--)if(!n.has(h)){c=h;break}if(c>=0){for(let h=c+1;h<=i;h++)s.set(n.get(h),h-1);return s}return e!=null&&e>=0?(s.set(r,e),s):(s.set(r,Yc(n,i+1)),s)}function zr(){let i=_.drag&&_.drag.plan;for(let t of ra()){t.slot<0&&(t.slot=Yc(Ur(t)));let e=i&&i.has(t)?i.get(t):t.slot;t.target.copy(vw(e,t))}_.order=ra().sort((t,e)=>t.slot-e.slot).map(t=>t.id)}function _w(){let i=ra(),t=-1;for(let n of i)t=Math.max(t,n.slot);let e=i.length+(_.drag?1:0);return Math.max(5,Math.ceil(e/_.cols)+1,Math.floor(t/_.cols)+1)}function Mw(){let i={};for(let t of ra())t.slot>=0&&(i[t.id]=t.slot);return i}function rd(){zr(),_.cb.onOrder&&_.cb.onOrder(_.order.slice(),Cw(),Mw())}function kr(i,t){i.body&&_.world.removeBody(i.body);let e=new Kt({mass:t==="dyn"?1:0,type:t==="dyn"?Kt.DYNAMIC:Kt.KINEMATIC,material:_.physMat,linearDamping:.08,angularDamping:.12,allowSleep:!0,sleepSpeedLimit:.25,sleepTimeLimit:.6});return e.addShape(new vn(new C(i.w/2,i.h/2,i.t/2))),e.position.copy(i.grp.position),e.quaternion.copy(i.grp.quaternion),e.userData={book:i},t==="dyn"&&e.addEventListener("collide",n=>bw(i,n)),_.world.addBody(e),i.body=e,e}function bw(i,t){let e=t.body.userData?.book,n=0;try{n=Math.abs(t.contact.getImpactVelocityAlongNormal())}catch{}n>2.2&&_.cb.onImpact&&_.cb.onImpact(Math.min(1,n/10)),e&&e.state==="shelf"&&n>4.2&&_.knock.push({b:e,v:i.body.velocity.clone()})}function qc(i,t,e){i.state="loose";let n=kr(i,"dyn");t&&n.velocity.copy(t),e&&n.angularVelocity.copy(e),n.wakeUp()}var Xc=new Ss,hd=new ut;function $m(i,t){let e=_.canvas.getBoundingClientRect();hd.set((i-e.left)/e.width*2-1,-(t-e.top)/e.height*2+1)}function Sw(i,t){$m(i,t),Xc.setFromCamera(hd,_.camera);let e=[];for(let r of _.books.values())r.grp.visible&&e.push(r.grp);let n=Xc.intersectObjects(e,!0)[0];if(!n)return null;let s=n.object;for(;s&&!s.userData.id;)s=s.parent;return s?_.books.get(s.userData.id):null}function ww(i,t){let e=_.canvas.getBoundingClientRect(),n=null,s=70;for(let r of _.books.values()){if(r.state!=="loose"||!r.body||r.body.velocity.length()<.6)continue;let o=r.grp.position.clone().project(_.camera),a=(o.x+1)/2*e.width+e.left,l=(1-o.y)/2*e.height+e.top,c=Math.hypot(a-i,l-t);c<s&&(s=c,n=r)}return n}function ud(i,t,e){$m(i,t),Xc.setFromCamera(hd,_.camera);let n=new dn(new N(0,0,1),-e),s=new N;return Xc.ray.intersectPlane(n,s)||s.set(0,0,e)}function Ew(i){if(_.active&&_.view==="hoops"&&_.mode==="hoops"&&_.hoop&&!_.xfading){_.canvas.setPointerCapture?.(i.pointerId),_.hptr={id:i.pointerId,sx:i.clientX,sy:i.clientY},Cm(_.hoop,i.clientX,i.clientY);return}if(_.active&&!_.opening&&_.mode==="home"&&_.view==="nook"){_.canvas.setPointerCapture?.(i.pointerId),_.ptr={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),sx:i.clientX,sy:i.clientY,hist:[],mode:"pending",book:null,homeOnly:!0};return}if(!_.active||_.opening||_.mode!=="library"||_.view!=="room")return;_.canvas.setPointerCapture?.(i.pointerId);let t={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),sx:i.clientX,sy:i.clientY,hist:[],mode:"pending"};if(t.book=Sw(i.clientX,i.clientY)||ww(i.clientX,i.clientY),_.ptr=t,_.scrollVel=0,t.book&&t.book.state==="loose"&&t.book.body&&t.book.body.velocity.length()>.6){Gm(t);return}t.book&&(t.timer=setTimeout(()=>{_.ptr===t&&t.mode==="pending"&&Gm(t)},230))}function Tw(i){if(_.hptr&&_.hptr.id===i.pointerId){Pm(_.hoop,i.clientX,i.clientY);return}let t=_.ptr;if(!t||t.id!==i.pointerId)return;let e=performance.now();for(t.hist.push({x:i.clientX,y:i.clientY,t:e});t.hist.length>8;)t.hist.shift();let n=i.clientX-t.sx,s=i.clientY-t.sy;if(t.mode==="pending"&&Math.hypot(n,s)>9&&(clearTimeout(t.timer),t.mode=Math.abs(n)>Math.abs(s)*1.4?"hswipe":"scroll"),t.mode==="scroll"&&!t.homeOnly)_.scroll=Ke(_.scroll-(i.clientY-t.y)*_.wpp,_.scrollMin-.4,_.scrollMax+.4),_.dirty=!0;else if(t.mode==="hold"){let r=ud(i.clientX,i.clientY,oa);_.drag.goal.copy(r),_.drag.sx=i.clientX,_.drag.sy=i.clientY,dd()}t.x=i.clientX,t.y=i.clientY}function Aw(i){let t=i.hist;if(t.length<2)return{vx:0,vy:0};let e=t[0],n=t[t.length-1],s=Math.max(16,n.t-e.t)/1e3;return performance.now()-n.t>90?{vx:0,vy:0}:{vx:(n.x-e.x)/s,vy:(n.y-e.y)/s}}function Vm(i){if(_.hptr&&_.hptr.id===i.pointerId){let n=_.hptr;_.hptr=null;let s=i.clientX-n.sx,r=i.clientY-n.sy;if(Math.abs(s)>80&&Math.abs(s)>Math.abs(r)*2){_.hoop.aim=null,_.cb.onSwipe&&_.cb.onSwipe(s<0?1:-1);return}Im(_.hoop,i.clientX,i.clientY,aa);return}let t=_.ptr;if(!t||t.id!==i.pointerId)return;_.ptr=null,clearTimeout(t.timer);let e=Aw(t);if(t.mode==="pending"){t.book&&_.cb.onOpen&&_.cb.onOpen(t.book.id);return}if(!(t.homeOnly&&t.mode!=="hswipe")){if(t.mode==="scroll"){_.scrollVel=-e.vy*_.wpp;return}if(t.mode==="hswipe"){let n=i.clientX-t.sx;Math.abs(n)>60&&_.cb.onSwipe&&_.cb.onSwipe(n<0?1:-1);return}t.mode==="hold"&&fd(i.clientX,i.clientY,e)}}function Gm(i){let t=i.book;i.mode="hold";let e=t.state==="shelf";t.body&&t.state==="loose"&&(_.world.removeBody(t.body),t.body=null),t.state="held";let n=ud(i.x,i.y,oa);_.drag={b:t,goal:n,insert:void 0,plan:null,from:e?t.slot:-1,sx:i.x,sy:i.y,x0:i.x,y0:i.y,wasShelf:e,prev:t.grp.position.clone()},kr(t,"kin"),_.cb.onHold&&_.cb.onHold(!0),navigator.vibrate&&navigator.vibrate(8),dd(),_.dirty=!0}function Jm(i,t){let e=_.optEl;if(!e)return!1;let n=e.getBoundingClientRect();return i>n.left-20&&i<n.right+20&&t>n.top-20&&t<n.bottom+30}function Rw(i){let t=Math.floor((_.caseTop-i.y)/zn);if(t<0||t>=_.rows||Math.abs(i.x)>_.caseW/2+.2)return null;let e=Ke(Math.floor((i.x+_.caseW/2-.08)/ld),0,_.cols-1);return t*_.cols+e}function dd(){let i=_.drag;if(!i)return;let t=Jm(i.sx,i.sy);_.optEl&&_.optEl.classList.toggle("hot",t);let e=t?null:Rw(i.goal);e!==i.insert&&(i.insert=e,i.plan=e==null?null:Zm(e,i.b,i.from),zr())}function fd(i,t,e){let n=_.drag,s=n.b,r=n.plan;_.drag=null,_.cb.onHold&&_.cb.onHold(!1);let o=Math.hypot(e.vx,e.vy),l=n.x0!=null&&Math.hypot(i-n.x0,t-n.y0)<14&&o<400||Jm(i,t),c=_.wpp;if(l)Wm(s,n.wasShelf?n.from:-1),_.cb.onMenu&&_.cb.onMenu(s.id);else if(o>650){let h=new C(e.vx*c*1.15,-e.vy*c*1.15+2,-(1.5+Math.random()*2.5)),f=o*c*.9;s.slot=-1,qc(s,h,new C((Math.random()-.5)*f,(Math.random()-.5)*f,(Math.random()-.5)*f)),s.coverVel+=.4}else if(r){for(let[h,f]of r)h.slot=f;Wm(s,r.get(s))}else s.slot=-1,qc(s,new C(e.vx*c*.5,-e.vy*c*.5,-1),null);Km(),rd(),_.dirty=!0}function Wm(i,t){i.body&&(_.world.removeBody(i.body),i.body=null),i.state="shelf",i.slot=t!=null&&t>=0&&!Ur(i).has(t)?t:Yc(Ur(i)),kr(i,"kin")}function Cw(){let i={};for(let t of _.books.values())if(t.state==="loose"&&t.body){let e=t.body.position,n=t.body.quaternion;i[t.id]=[e.x,e.y,e.z,n.x,n.y,n.z,n.w].map(s=>+s.toFixed(3))}return i}function Km(){let i=_w();i!==_.rows&&(cd(i),zr(),jm())}function jm(){let i=_.visH;isFinite(_.scroll)||(_.scroll=0),isFinite(i)&&(_.scrollMin=0,_.scrollMax=Math.max(0,_.caseTop-_.floorY+.9-(i-_.insetTopW-_.insetBotW)),_.scroll=Ke(_.scroll,_.scrollMin,_.scrollMax))}function Or(){let i=_.canvas.clientWidth,t=_.canvas.clientHeight;!i||!t||(_.renderer.setSize(i,t,!1),_.camera.aspect=i/t,_.camera.fov=44,Pw(i,t),_.view&&_.view!=="room"&&pd())}function Pw(i,t){let e=_.camera.fov*Math.PI/180,n=_.caseW+ii*2+.45;_.dist=n/(2*Math.tan(e/2)*_.camera.aspect),_.visH=2*_.dist*Math.tan(e/2),_.wpp=_.visH/t,_.insetTopW=_.insetTop*_.wpp,_.insetBotW=_.insetBot*_.wpp,_.camera.updateProjectionMatrix(),_.scene.fog.near=_.dist+1.5,_.scene.fog.far=_.dist+14,_.dust.material.uniforms.uBox.value.set(6,7,4);let s=_.key.shadow.camera;s.top=_.visH/2+.8,s.bottom=-_.visH/2-.8,s.left=-2.8,s.right=2.8,s.far=20,s.updateProjectionMatrix(),_.dust.material.uniforms.uPx.value=_.renderer.getPixelRatio()*t/700,jm(),_.dirty=!0}function Iw(i){let e=_.caseTop+.55-_.scroll+_.insetTopW-_.visH/2,n={p:new N(0,e+.12,Br+_.dist),t:new N(0,e,0)},s={p:new N(-.5,_.caseTop-1.2,Br+_.dist+3.2),t:new N(.2,_.caseTop-1.9,0)},r=sd(_.modeT);return i.p.lerpVectors(s.p,n.p,r),i.t.lerpVectors(s.t,n.t,r),i}function Nw(i){let t=_.books.get(i);return!t||_.opening?Promise.resolve(!1):new Promise(e=>{_.opening={b:t,t0:performance.now(),from:t.grp.position.clone(),fromQ:t.grp.quaternion.clone(),res:e,fired:!1,sparks:[]},t.body&&(_.world.removeBody(t.body),t.body=null),t.state="opening",_.dirty=!0,Lw()})}function Lw(){let t=new Pe,e=new Float32Array(120);t.setAttribute("position",new Ve(e,3));let n=new hi({map:_.tex.dot,color:16767120,size:.05,transparent:!0,depthWrite:!1,blending:Oe,opacity:0}),s=new ui(t,n);s.frustumCulled=!1,_.scene.add(s);let r=[];for(let o=0;o<40;o++){let a=Math.random()*sa,l=.4+Math.random()*1.2;r.push(new N(Math.cos(a)*l,Math.sin(a)*l+.6,(Math.random()-.2)*.6))}_.sparks={pts:s,vel:r,t:0,started:!1}}function Fw(i,t){let e=_.opening;if(!e){qm(t);return}let n=e.b,s=(i-e.t0)/1e3,r=_.camera,o=new N;r.getWorldDirection(o);let a=new N().crossVectors(o,r.up).normalize(),l=Math.tan(r.fov*Math.PI/360),c=Math.max(2.2,2*n.w/(.88*2*l*r.aspect));e.od=c;let h=r.position.clone().addScaledVector(o,c),f=r.quaternion.clone(),u=.5,p=1.25,g=1.75;if(s<u){let y=ow(s/u);n.grp.position.lerpVectors(e.from,h,y),n.grp.position.y+=Math.sin(y*Math.PI)*.25,n.grp.quaternion.slerpQuaternions(e.fromQ,f,y),n.grp.scale.setScalar(1+y*.05),_.dim=y*.82}else if(s<p){let y=sd((s-u)/(p-u));if(n.grp.position.copy(h).addScaledVector(a,n.w/2*y),n.grp.quaternion.copy(f),n.coverAng=-Math.PI*.985*y,n.glow.material.opacity=Ke((s-u-.25)/.4,0,1)*.95,!e.fired&&s>u+.15&&(e.fired=!0,_.cb.onOpenStart&&_.cb.onOpenStart(n.id)),_.sparks&&!_.sparks.started&&s>u+.3){_.sparks.started=!0;let m=n.grp.position.clone().addScaledVector(o,-.05),x=_.sparks.pts.geometry.attributes.position;for(let v=0;v<x.count;v++)x.setXYZ(v,m.x+n.w/2,m.y,m.z);_.sparks.pts.material.opacity=1,x.needsUpdate=!0}}else if(s<g){let y=sd((s-p)/(g-p)),m=h.clone().addScaledVector(a,n.w/2),x=r.position.clone().addScaledVector(o,.3);n.grp.position.lerpVectors(m,x,y),n.grp.quaternion.copy(f),_.fade=Ke((s-p-.22)/.28,0,1)}else{_.fade=1;let y=e.res;_.opening=null,y(!0)}qm(t)}function qm(i){if(!_.sparks||!_.sparks.started)return;let t=_.sparks;t.t+=i;let e=t.pts.geometry.attributes.position;for(let n=0;n<e.count;n++)e.setXYZ(n,e.getX(n)+t.vel[n].x*i,e.getY(n)+t.vel[n].y*i,e.getZ(n)+t.vel[n].z*i),t.vel[n].y-=.6*i;e.needsUpdate=!0,t.pts.material.opacity=Math.max(0,1-t.t/1.1),t.t>1.2&&Qm()}function Qm(){_.sparks&&(_.scene.remove(_.sparks.pts),_.sparks.pts.geometry.dispose(),_.sparks.pts.material.dispose(),_.sparks=null)}function Dw(i){let t=_.books.get(i);if(!t)return;Qm(),t.coverAng=0,t.backAng=0,t.frontV=t.backV=0,t.glow.material.opacity=0,t.grp.scale.setScalar(1),t.state==="opening"&&(t.state="shelf",(t.slot<0||Ur(t).has(t.slot))&&(t.slot=Yc(Ur(t))),kr(t,"kin")),zr();let e=t.target;t.grp.position.copy(e),_.dim=0,_.fade=0,_.dirty=!0}function od(){return _.hoop||(_.hoop=Am(_,{woodMat:rs,glowTex:_.tex.glow,dotTex:_.tex.dot}),_.hoopBest&&(_.hoop.best=_.hoopBest),ea(_.hoop)),_.hoop}function ad(){return _.nook&&(_.nook.wood||!_.woodReady)||(_.nook&&(_.scene.remove(_.nook.G),_.nook.G.traverse(i=>{i.geometry&&i.geometry.dispose()})),_.nook=zm(_,{woodMat:rs,glowTex:_.tex.glow,shaftTex:_.tex.shaft,rugTex:_.tex.rug,paperTex:_.tex.paper}),_.nook.wood=!!_.woodReady),_.nook}function pd(){let i=_.key.shadow.camera;if(_.view==="nook"){_.scene.fog.near=7,_.scene.fog.far=24,i.top=5,i.bottom=-3,i.left=-4,i.right=4,i.far=22,_.camera.fov=50,_.dust.material.uniforms.uBox.value.set(5,5,6),i.updateProjectionMatrix(),_.camera.updateProjectionMatrix();return}if(_.view==="hoops")_.scene.fog.near=16,_.scene.fog.far=40,i.top=6,i.bottom=-6,i.left=-7,i.right=7,i.far=30,_.camera.fov=58;else{_.camera.fov=44,Or();return}i.updateProjectionMatrix(),_.camera.updateProjectionMatrix(),_.dust.material.uniforms.uBox.value.set(9,6,9)}function aa(i){_.cb.onHoop&&_.cb.onHoop(i,id(_.hoop))}var ni={p:new N,t:new N},ia=new Ge,Wc=new qe;function t0(i){if(!_.active){_.raf=0;return}_.raf=requestAnimationFrame(t0);let t=Math.min(.05,(i-(_.last||i))/1e3);_.last=i;let e=_.canvas.clientWidth,n=_.canvas.clientHeight;e&&n&&(e!==_.lastW||n!==_.lastH)&&(_.lastW=e,_.lastH=n,Or()),_.time+=t;let s=_.mode==="hoops"?"hoops":_.mode==="home"?"nook":"room";s!==_.view?(_.xfading=!0,_.xf=Math.min(1,_.xf+t/.22),_.xf>=1&&(s==="hoops"&&od(),s==="nook"&&ad(),_.view=s,pd())):_.xf>0&&(_.xf=Math.max(0,_.xf-t/.3),_.xf===0&&(_.xfading=!1));let r=1;if(_.modeT!==r&&(_.modeT=r>_.modeT?Math.min(1,_.modeT+t/.55):Math.max(0,_.modeT-t/.55)),isFinite(_.scroll)||(_.scroll=0),isFinite(_.scrollVel)||(_.scrollVel=0),(!_.ptr||_.ptr.mode!=="scroll")&&(_.scroll+=_.scrollVel*t,_.scrollVel*=Math.pow(.04,t),_.scroll<_.scrollMin&&(_.scroll=na(_.scroll,_.scrollMin,1-Math.pow(5e-4,t)),_.scrollVel=0),_.scroll>_.scrollMax&&(_.scroll=na(_.scroll,_.scrollMax,1-Math.pow(5e-4,t)),_.scrollVel=0)),_.drag){let h=_.canvas.clientHeight,f=_.drag.sy,u=90;f<_.insetTop+u?_.scroll=Ke(_.scroll-(1-(f-_.insetTop)/u)*3.5*t,_.scrollMin,_.scrollMax):f>h-_.insetBot-u&&(_.scroll=Ke(_.scroll+(1-(h-_.insetBot-f)/u)*3.5*t,_.scrollMin,_.scrollMax)),_.drag.goal.copy(ud(_.drag.sx,_.drag.sy,oa)),dd()}if(_.view==="hoops"&&_.hoop)ni.p.copy(_.hoop.cam.p),ni.t.copy(_.hoop.cam.t);else if(_.view==="nook"&&_.nook)ad(),ni.p.copy(_.nook.pose.p),ni.t.copy(_.nook.pose.t),ni.p.x+=Math.sin(_.time*.11)*.08,ni.p.y+=Math.sin(_.time*.17)*.04;else if(_.closeup){let h=_.closeup.grp.position;ni.t.copy(h),ni.p.set(h.x-1.5,h.y+.35,h.z+2.4)}else Iw(ni);for(_.camera.position.copy(ni.p),_.camera.position.x+=Math.sin(_.time*.23)*.012,_.camera.position.y+=Math.sin(_.time*.31)*.008,_.camera.lookAt(ni.t);_.knock.length;){let h=_.knock.shift();if(h.b.state!=="shelf")continue;h.b.slot=-1;let f=h.v;qc(h.b,new C(f.x*.5,f.y*.3+1,f.z*.5),new C(Math.random()*3,Math.random()*3,Math.random()*3)),rd()}if(_.drag){let h=_.drag.b,f=h.grp,u=f.position.clone();f.position.lerp(_.drag.goal,1-Math.pow(1e-4,t));let p=f.position.clone().sub(u).divideScalar(Math.max(t,.001));Wc.set(Ke(-p.y*.05,-.5,.5)+.15,Ke(p.x*.04,-.5,.5),Ke(-p.x*.06,-.6,.6)),ia.setFromEuler(Wc),f.quaternion.slerp(ia,1-Math.pow(.002,t)),f.scale.setScalar(na(f.scale.x,1.12,1-Math.pow(.001,t))),h.body&&(h.body.position.copy(f.position),h.body.quaternion.copy(f.quaternion),h.body.velocity.set(p.x,p.y,p.z)),h.coverVel+=Ke(p.length()*.02,0,.3)*t*8}let o=!1;for(let h of _.books.values())if(h.state==="loose"&&h.body&&h.body.sleepState!==Kt.SLEEPING){o=!0;break}o||_.drag?(_.world.step(1/60,t,3),_.dirty=!0,_.settled=!1):_.settled||(_.settled=!0,rd());for(let h of _.books.values()){if(h.state==="shelf"){let f=h.grp;f.position.lerp(h.target,1-Math.pow(2e-5,t)),Wc.set(h.lean,h.yaw,0),ia.setFromEuler(Wc),f.quaternion.slerp(ia,1-Math.pow(5e-4,t)),f.scale.setScalar(na(f.scale.x,1,1-Math.pow(.001,t))),h.body&&(h.body.position.copy(h.target),h.body.quaternion.copy(ia)),h.plate.visible=!0,h.plate.position.set(h.target.x,h.target.y-h.h/2-Ds*.62,rn/2+.046),h.plate.scale.setScalar(.85)}else if(h.plate.visible=!1,h.state==="loose"&&h.body){h.grp.position.copy(h.body.position),h.grp.quaternion.copy(h.body.quaternion),h.grp.scale.setScalar(na(h.grp.scale.x,1,.2));let f=h.body.angularVelocity.length(),u=h.body.velocity.length();h.body.sleepState!==Kt.SLEEPING&&(h.coverVel+=Ke(f*.05+u*.02,0,.6)*t*10)}if(h.state!=="opening"){let f=Ke(h.coverVel,0,1.3);h.coverVel*=Math.pow(.08,t);let u=-f*(.75+.25*Math.sin(_.time*7.1+h.ph)),p=f*(.6+.4*Math.sin(_.time*5.7+h.ph*1.7));h.frontV+=((u-h.coverAng)*70-h.frontV*9)*t,h.coverAng=Ke(h.coverAng+h.frontV*t,-2.9,0),h.backV+=((p-h.backAng)*55-h.backV*8)*t,h.backAng=Ke(h.backAng+h.backV*t,0,2.9),(h.coverAng===0||h.coverAng===-2.9)&&(h.frontV*=-.3),(h.backAng===0||h.backAng===2.9)&&(h.backV*=-.3)}h.hinge.rotation.y=h.coverAng,h.backHinge.rotation.y=h.backAng}Fw(i,t),_.view==="hoops"&&_.hoop&&Lm(_.hoop,t,_.camera,aa);let a=_.camera.position.y-.12;if(_.view==="nook"&&_.nook){let h=Fr;km(_.nook,_.time),_.key.position.set(h-1.6,6.5,-4.5),_.key.target.position.set(h+.6,0,2.2),_.key.target.updateMatrixWorld(),_.lampL.position.copy(_.nook.lampPos),_.lampR.position.set(h+1.6,2.6,2.2)}else if(_.view==="hoops"){let h=zi;_.key.position.set(h-4,9,7),_.key.target.position.set(h,1.5,1.5),_.key.target.updateMatrixWorld(),_.lampL.position.set(h-2.6,3.6,.6),_.lampR.position.set(h+2.6,3.2,1.2)}else _.key.position.set(-3.2,a+4.5,4.5),_.key.target.position.set(.3,a-.6,0),_.key.target.updateMatrixWorld(),_.lampL.position.set(-_.caseW/2-.1,a+1.1,1.4),_.lampR.position.set(_.caseW/2+.2,a-1.2,1.5);let l=.9+Math.sin(_.time*7.3)*.04+Math.sin(_.time*13.1)*.03+Math.sin(_.time*2.1)*.03;_.lampL.intensity=2.3*l,_.lampR.intensity=1.7*(1.9-l);for(let h of _.sconces){let f=.85+Math.sin(_.time*9+h.ph)*.08+Math.sin(_.time*23+h.ph)*.05;h.flame.material.opacity=f,h.core.scale.set(.16*f,.24*f,1)}_.shafts.visible=_.view==="room",_.view==="hoops"?_.shafts.position.set(zi-1,2.5,1.5):_.shafts.position.set(_.camera.position.x*.5,_.camera.position.y+.4,Br+.5),_.shafts.children.forEach((h,f)=>{h.material.opacity=(.055+Math.sin(_.time*.4+f*1.7)*.02)*(1-_.dim)});let c=_.dust.material.uniforms;c.uTime.value=_.time,c.uOrigin.value.set(_.camera.position.x,_.camera.position.y-.3,Br+1.2),c.uFocus.value=_.dist*.55,c.uAlpha.value=1-_.dim*.7,_.dimPlane.material.opacity=_.dim,_.dimPlane.position.copy(_.camera.position).add(new N(0,0,-(_.opening&&_.opening.od||3)-.5).applyQuaternion(_.camera.quaternion)),_.dimPlane.quaternion.copy(_.camera.quaternion),_.canvas.style.opacity=String(1-Math.max(_.fade,_.xf)),_.renderer.render(_.scene,_.camera)}function Bw(i,t){let e=new Tr({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1});e.setPixelRatio(Math.min(devicePixelRatio||1,2)),e.outputColorSpace=we,e.toneMapping=As,e.toneMappingExposure=1.45,e.shadowMap.enabled=!0,e.shadowMap.type=ws;let n=new gs;n.background=new At(853764),n.fog=new ms(853764,12,30);let s=new en(44,1,.05,80),r=new Lr({gravity:new C(0,rw,0)});r.allowSleep=!0,r.broadphase=new Ir(r);let o=new ti("m");r.addContactMaterial(new Qn(o,o,{friction:.45,restitution:.22})),r.defaultContactMaterial.friction=.45,_={canvas:i,renderer:e,scene:n,camera:s,world:r,physMat:o,cb:t||{},books:new Map,order:[],cols:3,rows:0,caseBodies:[],knock:[],scroll:0,scrollVel:0,scrollMin:0,scrollMax:0,insetTop:120,insetBot:100,mode:"library",view:"room",xf:0,xfading:!1,modeT:1,time:0,active:!1,dim:0,fade:0,dirty:!0,settled:!0,sconces:[]},_.tex={wood:Hm(t.assetBase+"wood.jpg"),woodBump:Hm(t.assetBase+"wood_bump.jpg",!1),edge:aw(),paper:lw(),dot:Xm(),glow:hw(),rug:yw()},_.paperInside=new Gt({map:_.tex.paper,roughness:.95}),n.add(new bs(16769720,2757640,.75));let a=new Bo(16766362,3.2);a.castShadow=!0,a.shadow.mapSize.set(1024,1024);let l=a.shadow.camera;l.left=-3,l.right=3,l.top=4,l.bottom=-4,l.near=1,l.far=14,a.shadow.bias=-8e-4,a.shadow.normalBias=.02,a.shadow.radius=4,n.add(a),n.add(a.target),_.key=a,_.lampL=new Zn(16751168,2.3,5.5,1.6),n.add(_.lampL),_.lampR=new Zn(16747056,1.7,5,1.6),n.add(_.lampR);let c=new Ee,h=cw();_.tex.shaft=h;for(let f=0;f<3;f++){let u=new at(new ne(.55+f*.25,7),new xn({map:h,color:16765066,transparent:!0,opacity:.06,depthWrite:!1,blending:Oe,side:Ye}));u.position.set(-1.3+f*.75,1.6,-.2-f*.25),u.rotation.z=-.55,c.add(u)}n.add(c),_.shafts=c,_.dust=fw(260),n.add(_.dust),_.dimPlane=new at(new ne(30,30),new xn({color:525314,transparent:!0,opacity:0,depthWrite:!1})),_.dimPlane.renderOrder=5,n.add(_.dimPlane),cd(4),_.optEl=document.createElement("div"),_.optEl.className="l3-opt",_.optEl.innerHTML="<span>\u22EF</span> Book options",_.optEl.hidden=!0,i.parentElement.appendChild(_.optEl),i.style.touchAction="none",i.addEventListener("pointerdown",Ew),i.addEventListener("pointermove",Tw),i.addEventListener("pointerup",Vm),i.addEventListener("pointercancel",Vm),addEventListener("resize",()=>setTimeout(Or,50)),Or()}function Uw(i,t={}){if(!_)return;t.cols&&t.cols!==_.cols&&(_.cols=t.cols);let e=new Set(i.map(a=>a.id));for(let[a,l]of _.books)e.has(a)||(xw(l),_.books.delete(a));let n=t.loose||{};for(let a of i){let l=_.books.get(a.id);if(l)Ym(l,a);else{l=gw(a),_.books.set(a.id,l);let c=n[a.id];c&&(l.grp.position.set(c[0],c[1],c[2]),l.grp.quaternion.set(c[3],c[4],c[5],c[6]),qc(l))}}let s=t.slots||{},r=new Set;for(let a of i){let l=_.books.get(a.id);if(l.state!=="shelf")continue;let c=s[a.id];Number.isInteger(c)&&c>=0&&!r.has(c)?(l.slot=c,r.add(c)):l.slot>=0&&!r.has(l.slot)?r.add(l.slot):l.slot=-1}for(let a of i){let l=_.books.get(a.id);if(l.state==="shelf"&&l.slot<0){let c=0;for(;r.has(c);)c++;l.slot=c,r.add(c)}}for(let a of _.books.values())a.state==="shelf"&&!a.body&&kr(a,"kin");let o=!_.rows||_.firstLayout!==!0;if(Km(),zr(),Or(),o){for(let a of _.books.values())a.state==="shelf"&&a.grp.position.copy(a.target);_.firstLayout=!0}for(let a of _.books.values())a.state==="shelf"&&a.grp.position.lengthSq()===0&&a.grp.position.copy(a.target);_.dirty=!0}function Ow(i,t){_&&(_.insetTop=i,_.insetBot=t,Or())}function zw(i,t){_&&(_.mode=i,t&&(_.view=i==="hoops"?"hoops":i==="home"?"nook":"room",_.view==="hoops"&&od(),_.view==="nook"&&ad(),pd()),i==="hoops"&&_.woodReady&&od())}function kw(i){_&&_.hoop&&(Gc(_.hoop,_.hoop.spot+i),aa({type:"spot"}))}function Hw(){_&&_.hoop&&(Fm(_.hoop),aa({type:"reset"}))}function Vw(){return _&&_.hoop?id(_.hoop):null}function Gw(i){_&&(_.hoopBest=i,_.hoop&&(_.hoop.best=Math.max(_.hoop.best,i)))}function Ww(i,t){_&&_.hoop&&(ea(_.hoop),_.hoop.ready.position.copy(_.camera.position).add(new N(0,-.34,-.85).applyQuaternion(_.camera.quaternion)),nd(_.hoop,i,t,aa))}function qw(i){_&&(_.active=i,i&&!_.raf&&(_.last=0,_.raf=requestAnimationFrame(t0)))}function Xw(i){return Nw(i)}function Yw(i){Dw(i)}function Zw(i){_&&_.optEl&&(_.optEl.hidden=!i,_.optEl.classList.remove("hot"))}function $w(i){let t=_&&_.books.get(i);if(!t)return null;let e=t.grp.position.clone().project(_.camera),n=_.canvas.getBoundingClientRect();return{x:(e.x+1)/2*n.width+n.left,y:(1-e.y)/2*n.height+n.top}}function Jw(){_&&(_.scroll=0,_.scrollVel=0)}function Kw(){return _?{calls:_.renderer.info.render.calls,tris:_.renderer.info.render.triangles,books:_.books.size,rows:_.rows,scroll:_.scroll,scrollMax:_.scrollMax,order:_.order.slice(),states:[..._.books.values()].map(i=>i.state)}:null}function jw(){return _}function Qw(i,t,e){let n=_.books.get(i);n&&(_.drag={b:n,goal:n.grp.position.clone(),insert:null,sx:0,sy:0,wasShelf:!0,from:n.slot},n.state="held",n.grp.position.z=oa,kr(n,"kin"),fd(200,400,{vx:t,vy:e}))}function tE(i,t){let e=_.books.get(i);if(!e)return;let n=e.state==="shelf"?e.slot:-1;e.state="held",_.drag={b:e,goal:e.grp.position.clone(),insert:t,plan:Zm(t,e,n),from:n,sx:0,sy:0,wasShelf:n>=0},fd(200,400,{vx:0,vy:0})}function eE(i){let t=_.books.get(i);_.closeup=t}var Cd={};Hd(Cd,{_ballScreen:()=>f1,_burn:()=>h1,_hold:()=>c1,_poke:()=>l1,_screen:()=>o1,_standScreen:()=>u1,_throw:()=>a1,_throwBall:()=>d1,active:()=>r1,close:()=>t1,init:()=>jE,open:()=>QE,refreshPages:()=>n1,setPage:()=>e1,setView:()=>i1,state:()=>s1,turnPage:()=>Zc});var jt=(i,t,e)=>Math.max(t,Math.min(e,i)),Us=(i,t,e)=>i+(t-i)*e,eh=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Ft=Math.PI,d=null;function nh(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function kn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function _n(i,t=!0,e){let n=new Yn(i);return t&&(n.colorSpace=we),n.anisotropy=8,e&&(n.wrapS=n.wrapT=oi),n}function e0(i,t=0){let n=kn(1024,1024),s=kn(1024,1024),r=n.getContext("2d"),o=s.getContext("2d"),a=nh(i);r.fillStyle="#2c251f",r.fillRect(0,0,1024,1024),o.fillStyle="#000",o.fillRect(0,0,1024,1024);let l=[],c=0;for(;c<1024;){let h=64+a()*60;1024-c-h<50&&(h=1024-c),l.push([c,h]),c+=h}for(let[h,f]of l){let u=-a()*120,p=u,g=[];for(;u<1024+p;){let y=f*(1+a()*1.4);g.push([u,y]),u+=y}for(let[y,m]of g)for(let x of[0,1024,-1024]){let v=y+x+3+a()*3,S=y+x+m-3-a()*3,b=h+3+a()*3,T=h+f-3-a()*3;if(S<0||v>1024)continue;let E=Math.min(S-v,T-b)*(.12+a()*.14),M=()=>(a()-.5)*8,w=[[v+E,b+M()],[(v+S)/2+M()*2,b+M()*.6],[S-E,b+M()],[S+M()*.5,b+E],[S+M()*.6,(b+T)/2],[S+M()*.5,T-E],[S-E,T+M()],[(v+S)/2,T+M()*.6],[v+E,T+M()],[v+M()*.5,T-E],[v+M()*.6,(b+T)/2],[v+M()*.5,b+E]],F=P=>{P.beginPath(),w.forEach((B,O)=>O?P.lineTo(B[0],B[1]):P.moveTo(B[0],B[1])),P.closePath()},I=20+a()*22,D=4+a()*12+t,k=26+a()*22;F(r),r.fillStyle=`hsl(${I},${D}%,${k}%)`,r.fill(),r.save(),F(r),r.clip();let U=r.createLinearGradient(v,b,S*.3+v*.7,T);U.addColorStop(0,"rgba(255,240,220,.12)"),U.addColorStop(1,"rgba(0,0,0,.18)"),r.fillStyle=U,r.fillRect(v-5,b-5,S-v+10,T-b+10);for(let P=0;P<220;P++)r.fillStyle=`rgba(${a()<.55?"0,0,0":"255,235,210"},${a()*.08})`,r.fillRect(v+a()*(S-v),b+a()*(T-b),1+a()*3,1+a()*2.5);for(let P=0;P<3;P++){r.strokeStyle="rgba(0,0,0,.22)",r.lineWidth=1,r.beginPath();let B=v+a()*(S-v),O=b+a()*(T-b);r.moveTo(B,O),r.lineTo(B+(a()-.5)*60,O+(a()-.5)*30),r.stroke()}r.lineWidth=3,r.strokeStyle="rgba(0,0,0,.2)",F(r),r.stroke(),r.restore(),F(o),o.fillStyle=`rgb(${190+a()*50|0},${190+a()*50|0},${190+a()*50|0})`,o.fill(),o.save(),F(o),o.clip(),o.lineWidth=14,o.strokeStyle="rgba(0,0,0,.55)",F(o),o.stroke();for(let P=0;P<160;P++)o.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},${a()*.12})`,o.fillRect(v+a()*(S-v),b+a()*(T-b),1+a()*3,1+a()*3);o.restore()}}return{map:_n(n,!0,1),bump:_n(s,!1,1)}}function nE(){let t=kn(512,512),e=t.getContext("2d");e.fillStyle="#2a2e38",e.fillRect(0,0,512,512);let n=[[0,60,"rgba(70,78,96,.7)"],[90,14,"rgba(150,130,110,.45)"],[140,40,"rgba(25,28,36,.7)"],[210,8,"rgba(160,60,40,.35)"],[260,60,"rgba(70,78,96,.7)"],[350,14,"rgba(150,130,110,.45)"],[400,40,"rgba(25,28,36,.7)"],[470,8,"rgba(160,60,40,.35)"]];for(let[o,a,l]of n)e.fillStyle=l,e.fillRect(o,0,a,512),e.fillRect(0,o,512,a);let s=e.getImageData(0,0,512,512),r=s.data;for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=(a+o)%4<2?10:-10,h=(Math.random()-.5)*26+c;r[l]+=h,r[l+1]+=h,r[l+2]+=h}return e.putImageData(s,0,0),_n(t,!0,1)}function iE(){let i=kn(256,512),t=i.getContext("2d"),e=nh(3);t.fillStyle="#2b1a0f",t.fillRect(0,0,256,512);for(let n=0;n<300;n++)t.fillStyle=`rgba(${e()<.5?"10,6,3":"90,60,36"},${.2+e()*.4})`,t.fillRect(e()*256,e()*512,2+e()*6,20+e()*90);return _n(i,!0,1)}function sE(){let i=kn(256,512),t=i.getContext("2d"),e=nh(9);t.fillStyle="#000",t.fillRect(0,0,256,512);for(let n=0;n<90;n++){let s=e()*256,r=e()*512;t.strokeStyle=`rgba(255,${80+e()*100|0},20,${.4+e()*.6})`,t.lineWidth=1+e()*2.5,t.beginPath(),t.moveTo(s,r),t.lineTo(s+(e()-.5)*20,r+10+e()*50),t.stroke()}return _n(i,!0,1)}function rE(){let i=kn(128,128),t=i.getContext("2d");t.fillStyle="#7a5030",t.fillRect(0,0,128,128);for(let e=1;e<9;e++)t.strokeStyle=`rgba(50,25,10,${.25+e%2*.2})`,t.lineWidth=2,t.beginPath(),t.arc(64,64,e*7,0,7),t.stroke();return t.strokeStyle="#140a05",t.lineWidth=10,t.beginPath(),t.arc(64,64,62,0,7),t.stroke(),_n(i)}function oE(){let i=kn(256,256),t=i.getContext("2d");t.fillStyle="#4a2414",t.fillRect(0,0,256,256);let e=t.getImageData(0,0,256,256),n=e.data;for(let s=0;s<n.length;s+=4){let r=(Math.random()-.5)*18;n[s]+=r,n[s+1]+=r*.7,n[s+2]+=r*.5}return t.putImageData(e,0,0),_n(i,!0,1)}function aE(){let i=kn(64,256),t=i.getContext("2d");t.fillStyle="#e9dcc0",t.fillRect(0,0,64,256);for(let e=0;e<64;e++)t.fillStyle=`rgba(120,95,60,${Math.random()*.35})`,t.fillRect(e,0,1,256);return _n(i)}function lE(){let i=kn(128,128),t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),_n(i)}function gd(i){let t=kn(256,380),e=t.getContext("2d");return e.fillStyle="#f4ecdc",e.fillRect(0,0,256,380),i&&(e.fillStyle="rgba(120,90,50,.45)",e.font="italic 22px Georgia,serif",e.textAlign="center",e.fillText(i,128,196)),_n(t)}var l0=`
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(3.1,1.7);a*=.5;}return v;}`;function Sd(i){return new yn({uniforms:{T:{value:0},S:{value:i},P:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision mediump float;varying vec2 vUv;uniform float T,S,P;${l0}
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
}`,transparent:!0,depthWrite:!1,blending:Oe,side:Ye})}function cE(){return new yn({uniforms:{T:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision mediump float;varying vec2 vUv;uniform float T;${l0}
void main(){vec2 p=vUv*vec2(14.,6.);float c=n(p*2.+vec2(0.,T*.2));float g=n(p*.7-vec2(T*.15,0.));
 float k=smoothstep(.45,.9,c*.6+g*.6);float e=smoothstep(.5,.1,length((vUv-.5)*vec2(1.,1.8)));
 vec3 col=mix(vec3(.08,.05,.04),vec3(1.,.32,.05),k)+vec3(1.,.7,.3)*pow(k,4.)*.6;
 gl_FragColor=vec4(col*e,e);}`,transparent:!0,depthWrite:!1})}var Yt={z:-3,w:1.6,h:1.1,y0:.32,depth:.75};function n0(i,t=1.6){let e=i.attributes.position,n=i.attributes.normal,s=i.attributes.uv;for(let r=0;r<s.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),l=e.getX(r),c=e.getY(r),h=e.getZ(r);a>.5?s.setXY(r,l/t,h/t):o>.5?s.setXY(r,h/t,c/t):s.setXY(r,l/t,c/t)}return i}function Hr(i,t,e,n,s,r){let o=new ne(e-t,s-n);o.translate((t+e)/2,(n+s)/2,r);let a=o.attributes.uv,l=o.attributes.position;for(let c=0;c<a.count;c++)a.setXY(c,l.getX(c)/1.6,l.getY(c)/1.6);return new at(o,i)}function hE(i,t){let e=e0(11),n=e0(23,6),s=new Gt({map:e.map,bumpMap:e.bump,bumpScale:2,roughness:.95,color:11576474}),r=new Gt({map:n.map,bumpMap:n.bump,bumpScale:2,roughness:.95,color:6180936}),{z:o,w:a,h:l,y0:c,depth:h}=Yt,f=-a/2,u=a/2,p=c+l,g=4.5,y=3.4,m=new Ee;i.add(m),m.add(Hr(s,-g,f,0,y,o),Hr(s,u,g,0,y,o),Hr(s,f,u,p,y,o),Hr(s,f,u,0,c,o));let x=Hr(r,f+.2,u-.2,c,p,o-h);m.add(x);for(let it of[-1,1]){let lt=new ne(Math.hypot(h,.2),l),St=new at(lt,r);St.position.set(it*(a/2-.1),c+l/2,o-h/2),St.rotation.y=it*(Ft/2-Math.atan2(.2,h)*-1)*-1,St.rotation.y=-it*(Ft/2)+it*Math.atan2(.2,h),m.add(St)}let v=new at(new ne(a,h),new Gt({color:2761244,roughness:1}));v.rotation.x=-Ft/2,v.position.set(0,c+.001,o-h/2),m.add(v);let S=new at(new ne(a,h),new Gt({color:788486,roughness:1}));S.rotation.x=Ft/2,S.position.set(0,p,o-h/2),m.add(S);let b=new at(n0(new ge(a+.5,.26,.2)),s);b.position.set(0,p+.13,o+.06),m.add(b);let T=new Gt({map:e.map,bumpMap:e.bump,bumpScale:2,roughness:.9,color:10127480}),E=new at(n0(new ge(a+1.4,c,.75),1.1),T);E.position.set(0,c/2,o+.37),m.add(E);let M=new We,w=new Ms().load(t+"wood.jpg",it=>{M.image=it.image,M.needsUpdate=!0});w.colorSpace=we,w.wrapS=w.wrapT=oi,w.repeat.set(3,3),w.anisotropy=8;let F=new at(new ne(12,12),new Gt({map:w,color:6965812,roughness:.8}));F.rotation.x=-Ft/2,F.position.z=-2,m.add(F),M.colorSpace=we,M.wrapS=M.wrapT=oi,M.repeat.set(4,.5),M.anisotropy=8;let I=new Gt({map:M,color:5913124,roughness:.75}),D=new at(new ge(g*2,.3,.32),I);D.position.set(0,y-.15,o+.12),m.add(D);for(let it of[-1.4,1.4]){let lt=new at(new ge(.28,.26,4),I);lt.position.set(it,y+.1,o+2),m.add(lt)}let k=new at(new ne(12,8),new Gt({color:1313799,roughness:1}));k.rotation.x=Ft/2,k.position.set(0,y+.24,-1),m.add(k);for(let it of[-1,1]){let lt=Hr(s,-4,4,0,y,0);lt.rotation.y=-it*Ft/2,lt.position.set(it*g,0,o+4),lt.scale.set(1,1,1),m.add(lt)}let U=new Gt({color:1315088,roughness:.5,metalness:.7}),P=o-h*.48,B=c+.1;for(let it=0;it<7;it++){let lt=new at(new Te(.009,.009,.34,6),U);lt.rotation.x=Ft/2,lt.position.set(-.33+it*.11,B,P),m.add(lt)}for(let it of[-1,1]){let lt=new at(new Te(.011,.011,.72,6),U);lt.rotation.z=Ft/2,lt.position.set(0,B,P+it*.17),m.add(lt);for(let St of[-.36,.36]){let ft=new at(new Te(.012,.012,it>0?.26:.14,6),U);if(ft.position.set(St,B+(it>0?.1:.04),P+it*.17),m.add(ft),it>0){let Dt=new at(new di(.024,10,8),U);Dt.position.set(St,B+.24,P+.17),m.add(Dt)}let Zt=new at(new Te(.01,.01,.12,6),U);Zt.position.set(St,c+.05,P+it*.17),m.add(Zt)}}let O=new at(new ne(.9,.5),cE());O.rotation.x=-Ft/2,O.position.set(0,c+.006,P),m.add(O);let W=iE(),J=sE(),G=rE(),Z=new Gt({map:W,emissiveMap:J,emissive:16742960,emissiveIntensity:1,roughness:.9,color:9075306}),K=new Gt({map:G,emissiveMap:G,emissive:4200456,roughness:.9}),nt=[[-.05,B+.06,P+.02,.62,.055,0,.25,0],[.05,B+.065,P-.06,.58,.05,0,-.4,.05],[0,B+.14,P-.02,.5,.045,.9,.1,.35]],gt=[];for(let[it,lt,St,ft,Zt,Dt,Qt,ae]of nt){let le=new at(new Te(Zt,Zt*1.08,ft,14,1),[Z,K,K]);le.rotation.set(Dt,Qt,Ft/2+ae),le.position.set(it,lt,St),m.add(le),gt.push({m:le,r:Zt,len:ft,v:new N,roll:0,home:le.position.clone()})}let $=[];[[0,0,.78,1.05,0],[-.12,.03,.55,.8,.6],[.14,-.03,.55,.85,-.55],[0,-.08,.7,.95,.25]].forEach(([it,lt,St,ft,Zt],Dt)=>{let Qt=new at(new ne(St,ft),Sd(Dt*1.37+.2));Qt.position.set(it,B+.04+ft/2,P+lt),Qt.rotation.y=Zt,Qt.renderOrder=2,Qt.userData.home=Qt.position.clone(),m.add(Qt),$.push(Qt)});let bt=lE(),Lt=new Cn(new Mn({map:bt,color:16742960,transparent:!0,opacity:.5,depthWrite:!1,blending:Oe}));Lt.scale.set(2.6,2,1),Lt.position.set(0,B+.35,P-.3),m.add(Lt);let mt=70,Ot=new Float32Array(mt*3),ve=[];for(let it=0;it<mt;it++)ve.push({life:Math.random()*3,max:1.5+Math.random()*2,x:0,y:0,z:0,vx:0,vy:0});let Vt=new Pe;Vt.setAttribute("position",new Ve(Ot,3));let It=new ui(Vt,new hi({map:bt,color:16752704,size:.025,transparent:!0,depthWrite:!1,blending:Oe}));m.add(It);let Nt=new Zn(16754792,11,0,1.7);Nt.position.set(0,B+.45,P-.02),m.add(Nt);let tt=new Zn(16742960,1.2,0,2);return tt.position.set(0,B+.2,P-.1),m.add(tt),i.add(new bs(5914672,1050628,.35)),{flames:$,ember:O,embers:It,ev:ve,fire:Nt,fire2:tt,halo:Lt,logMat:Z,fz:P,gy:B,logs:gt}}function uE(i){let t=new ne(1.6,1.1,40,30),e=t.attributes.position;for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),l=Math.exp(-Math.pow((o-.17)/.17,2))*.07+Math.exp(-Math.pow((o+.17)/.17,2))*.07,c=Math.sin(o*9+a*4)*.012+Math.sin(o*23-a*7)*.005,h=-Math.pow(Math.max(0,Math.abs(o)-.32),2)*1.6;e.setZ(r,l*(1-Math.max(0,a-.2))+c+h)}t.computeVertexNormals();let n=nE();n.repeat.set(2.4,1.7);let s=new at(t,new Gt({map:n,roughness:1,color:12630192}));return s.rotation.x=-Ft/2,s.position.set(0,.44,-.26),i.add(s),s}var ye={pw:.16,ph:.235},Wr=.0022,c0=new At(16769732);function h0(i){let t=new ne(ye.pw,ye.ph,24,1);return t.translate(i*ye.pw/2,0,0),t}function i0(i,t,e){let n=i.attributes.position;for(let s=0;s<n.count;s++){let r=Math.abs(n.getX(s))/ye.pw;n.setZ(s,e-Math.min(e+.001,.007)*Math.exp(-r*12)+.006*Math.sin(Ft*Math.min(1,r*1.1))*(1-r*.4))}n.needsUpdate=!0,i.computeVertexNormals()}function la(i=Bn){return new Gt({roughness:.92,emissive:c0,emissiveIntensity:.3,side:i,alphaTest:.5})}function dE(i){let t=new Ee;i.add(t);let e=new Gt({map:oE(),roughness:.7}),n=new Gt({map:aE(),roughness:.95}),s=new Gt({roughness:.55,color:16777215,emissive:16767152,emissiveIntensity:.22}),r=new Gt({map:d.endpaper,roughness:.95}),o=new at(new ge(1,1,.003),e);o.position.z=-.0025,t.add(o);let a=new Ee;t.add(a);let l=new at(new ge(1,1,.003),[e,e,e,e,s,r]);a.add(l);let c=new at(new Te(.01,.01,1,12,1,!1,0,Ft),e);c.rotation.y=Ft/2,c.position.z=-.004,t.add(c);let h=[-1,1].map(E=>{let M=new at(new ge(1,1,1),n);return t.add(M),M}),f=E=>{let M=new at(h0(E),la());return t.add(M),M},u=f(-1),p=f(1),g=new ne(ye.pw,ye.ph,32,1),y=g.clone(),m=y.attributes.uv;for(let E=0;E<m.count;E++)m.setX(E,1-m.getX(E));let x=new at(g,la(Bn)),v=new at(y,la(sn));x.visible=v.visible=!1,t.add(x,v);let S=new Zn(16758904,.8,0,1.2);S.position.set(-.2,.28,.38),t.add(S);let b=new Zn(16747072,1.4,0,1.4);b.position.set(.35,.05,.5),t.add(b);let T=new Gt({roughness:1,alphaTest:.5,color:16777215});return{grp:t,left:u,right:p,blocks:h,turnF:x,turnB:v,lamp:S,glow:b,back:o,hinge:a,front:l,spine:c,coverMat:s,edge:n,leather:e,body:T,inside:r}}function fE(){let i=d.book,{pw:t,ph:e}=ye,n=t+Wr,s=e+Wr*2;i.back.scale.set(n,s,1),i.back.position.x=n/2,i.front.scale.set(n,s,1),i.front.position.x=n/2,i.spine.scale.y=s,i.blocks.forEach((r,o)=>{let a=o?1:-1;r.scale.x=t-.022,r.scale.y=e-.003,r.position.x=a*(t/2+.0095)})}function u0(i){let t=d.cache;if(i<d.first||i>=d.num)return i<d.first?d.endBurnt||d.endpaper:d.blank;let e=t.get(i);if(!e){let n=d.stale.get(i);d.stale.delete(i),e={tex:null,loading:!0,used:0,old:n},t.set(i,e),Promise.resolve(d.hooks.pageCanvas&&d.hooks.pageCanvas(i,1100,{side:th(i)})).then(s=>{if(!(!d||!s||d.cache.get(i)!==e)){if(e.loading=!1,e.tex=_n(s),e.tex.anisotropy=d.renderer.capabilities.getMaxAnisotropy(),e.old){let r=e.old;e.old=null,setTimeout(()=>r.dispose(),0)}for(let r of d.mats)r.userData.p===i&&wn(r,i)}}).catch(()=>{e.loading=!1})}if(e.used=performance.now(),t.size>10){let n=[...t.entries()].filter(([s])=>!d.mats.some(r=>r.userData.p===s)).sort((s,r)=>s[1].used-r[1].used);for(;t.size>10&&n.length;){let[s,r]=n.shift();r.tex&&r.tex.dispose(),r.old&&r.old.dispose(),t.delete(s)}}return e.tex||e.old||d.loadingTex}function wn(i,t){i.userData.p=t;let e=u0(t);i.map=e,i.emissiveMap=e,i.needsUpdate=!0}var Vi=i=>d.first+2*i-1,Gi=i=>d.first+2*i,$c=i=>Gi(i)<d.num;function pE(){let i=d.spread;for(let t of[Gi(i)+1,Gi(i)+2,Vi(i)-1,Vi(i)-2])t>=d.first&&t<d.num&&u0(t)}var d0=i=>Math.floor((Math.max(i,d.first)-d.first+1)/2),f0=()=>Math.floor((d.num-d.first)/2);function fa(i){d.spread=i=jt(i,0,f0()),wn(d.book.left.material,Vi(i)),wn(d.book.right.material,Gi(i));let t=d.num>1?jt(2*i/(d.num-d.first),0,1):0,e=jt(d.num*9e-5,.006,.028);d.lift.T=e;let n=Math.max(.0012,e*t),s=Math.max(.0012,e*(1-t));d.lift.l=n,d.lift.r=s;let[r,o]=d.book.blocks;r.scale.z=n,r.position.z=n/2,o.scale.z=s,o.position.z=s/2,i0(d.book.left.geometry,-1,n+4e-4),i0(d.book.right.geometry,1,s+4e-4),pE()}function wd(i){let{pw:t}=ye,e=[d.book.turnF.geometry,d.book.turnB.geometry],n=Us(d.lift.r,d.lift.l,i/Ft)+.0012,s=33,r=t/(s-1),o=Math.sin(i)*.9,a=[],l=[],c=0,h=n;for(let f=0;f<s;f++){let u=f/(s-1);a.push(c),l.push(h);let p=i+o*u*u*(d.turn&&d.turn.dir<0?-1:1);c+=Math.cos(p)*r,h+=Math.sin(p)*r}for(let f of e){let u=f.attributes.position;for(let p=0;p<u.count;p++){let g=p%s;u.setX(p,a[g]),u.setZ(p,l[g])}u.needsUpdate=!0,f.computeVertexNormals()}}function p0(i){let t=d.spread;if(i>0&&t>=f0()||i<0&&t<=0)return null;let e=d.book;return i>0?(wn(e.turnF.material,Gi(t)),wn(e.turnB.material,Gi(t)+1),wn(e.right.material,Gi(t)+2)):(wn(e.turnF.material,Vi(t)-1),wn(e.turnB.material,Vi(t)),wn(e.left.material,Vi(t)-2)),e.turnF.visible=e.turnB.visible=!0,d.turn={dir:i,theta:i>0?0:Ft,target:null,from:t,follow:d.view.side===(i>0?1:-1)?d.view.side:0},wd(d.turn.theta),d.turn}function mE(i){let t=d.turn;if(!t)return;d.turn=null;let e=d.book;e.turnF.visible=e.turnB.visible=!1,fa(i?t.from+t.dir:t.from),t.follow&&(i&&(d.view.side=-t.follow),Hn(!0)),i&&(d.hooks.onTurn&&d.hooks.onTurn(t.dir),Ed())}function gE(i){let t=d.turn;if(!t||t.target==null)return;let e=t.target-t.theta;t.theta+=Math.sign(e)*Math.min(Math.abs(e),5.5*i*(.35+Math.abs(e))),wd(t.theta),Math.abs(t.target-t.theta)<.002&&mE(t.target===(t.dir>0?Ft:0))}function Zc(i){if(d.turn||d.rip||d.closed||d.fly||d.burning||d.toss||d.grounded)return!1;let t=p0(i);return t?(t.target=i>0?Ft:0,!0):!1}function Ed(){let i=d.spread,e=d.view.side<0?Vi(i):Gi(i);e>=d.num&&(e=Vi(i)),e<d.first&&(e=d.first),d.page=jt(e,0,d.num-1),d.hooks.onPage&&d.hooks.onPage(d.page)}function Jc(){d.turn||d.rip||d.fly||d.burning||d.ashes||(d.viewBefore=d.view.side,d.cover.target=0,d.closing=!0,En(0),d.hooks.sfx&&d.hooks.sfx("swish"))}function m0(){d.cover.target=Ft,d.closed=!1,d.viewBefore&&En(d.viewBefore),d.hooks.sfx&&d.hooks.sfx("swish")}function xE(){return-(ye.pw+Wr)/2*(1-d.cover.ang/Ft)}function g0(){let i=Td().q;return{p:ua.clone().add(new N(xE(),0,0).applyQuaternion(i)),q:i}}function x0(i){let t=d.cover,e=d.book;if(t.ang!==t.target){let a=t.target-t.ang;t.ang+=Math.sign(a)*Math.min(Math.abs(a),i*4.2*(.3+Math.abs(a)/Ft)),Math.abs(t.target-t.ang)<.003&&(t.ang=t.target)}t.ang===0&&d.closing&&(d.closing=!1,d.closed=!0);let n=t.ang/Ft,s=Us(d.lift.T,d.lift.r,n),r=e.blocks[1];r.scale.z=s,r.position.z=s/2,e.hinge.rotation.y=-t.ang,e.hinge.position.z=Us(d.lift.T+.0017,-.0025,n);let o=t.ang>Ft-.01;if(e.left.visible=o,e.blocks[0].visible=o,e.right.visible=t.ang>Ft*.5,!d.fly&&!d.burning&&!d.lifting&&!d.toss&&!d.grounded){let a=g0();e.grp.position.copy(a.p),e.grp.quaternion.copy(a.q)}}function yE(){let i=d.hooks.coverInfo?d.hooks.coverInfo():null;if(!i)return;d.coverInfo=i,d.burnL=i.burn||0,d.charrer=null,Kc(d.burnL),d.endBurnt=null,d.book.inside.map=d.endpaper,d.book.inside.alphaTest=0,d.book.inside.needsUpdate=!0;let t=e=>{if(!(!d||d.coverInfo!==i)&&(d.charrer=d.hooks.makeCharrer?d.hooks.makeCharrer(e,i.seed,i.title):null,!!d.charrer&&(d.charrer.set(d.burnL,!1,0),d.burnL>=.999&&(d.ashes=!0,d.book.grp.visible=!1,y0(ua.clone().add(new N(0,-.03,.02)),1.4),Le("Only ashes left. Tap here to buy a new copy",!0)),d.coverTex&&d.coverTex.dispose(),d.coverTex=_n(d.charrer.canvas),d.book.coverMat.map=d.coverTex,d.book.coverMat.emissiveMap=d.coverTex,d.book.coverMat.needsUpdate=!0,Kc(d.burnL),d.burnL>0&&d.hooks.charPage))){let n=kn(d.endpaper.image.width*2,d.endpaper.image.height*2);n.getContext("2d").drawImage(d.endpaper.image,0,0,n.width,n.height),Promise.resolve(d.hooks.charPage(n,-1)).then(()=>{if(!(!d||d.coverInfo!==i)){d.endBurnt=_n(n),d.book.inside.map=d.endBurnt,d.book.inside.alphaTest=.5,d.book.inside.needsUpdate=!0;for(let s of d.mats)s.userData.p!=null&&s.userData.p<d.first&&wn(s,s.userData.p)}})}};if(i.src){let e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=i.src}else t(null)}function vE(){if(!d.charrer)return;let i=d.charrer.canvas,t=i.width,e=i.height;(!d.bodyCv||d.bodyCv.width!==t||d.bodyCv.height!==e)&&(d.bodyCv=kn(t,e),d.bodyTex&&d.bodyTex.dispose(),d.bodyTex=_n(d.bodyCv),d.book.body.map=d.bodyTex,d.book.body.needsUpdate=!0);let n=i.getContext("2d").getImageData(0,0,t,e),s=n.data;for(let r=0;r<s.length;r+=4){let o=(r*2654435761>>>24)/255;s[r]=18+o*22,s[r+1]=13+o*14,s[r+2]=10+o*10}d.bodyCv.getContext("2d").putImageData(n,0,0),d.bodyTex.needsUpdate=!0}function Kc(i){let t=jt(i/.7,0,1),e=d.book;e.edge.color.copy(new At(1,1,1).lerp(new At(.26,.17,.11),Math.pow(t,.8))),e.leather.color.copy(new At(1,1,1).lerp(new At(.3,.22,.17),t));let n=1-.3*jt((i-.4)/.6,0,1);e.back.scale.x=(ye.pw+Wr)*n,e.back.scale.y=(ye.ph+Wr*2)*n,e.back.position.x=(ye.pw+Wr)/2,e.blocks.forEach(r=>{r.scale.y=(ye.ph-.003)*n}),e.blocks[1].scale.x=(ye.pw-.022)*n,e.coverMat.alphaTest=i>.4?.5:0,e.coverMat.needsUpdate=!0;let s=i>.45&&d.charrer;s&&vE(),e.blocks.forEach(r=>{r.material=s?e.body:e.edge}),e.back.material=s?e.body:e.leather;for(let r=0;r<4;r++)e.front.material[r]=s?e.body:e.leather;e.front.material[5]=s?e.body:e.inside,e.spine.visible=i<.6,i>.7&&e.edge.color.lerp(new At(.08,.06,.05),jt((i-.7)/.2,0,1))}function ca(){let i=Math.round(d.burnL*100),t=d.burnL;return`${t<.3?`Scorched ${i}%`:t<.7?`On fire! ${i}%`:`Charred black ${i}%`}. Tap the book to pull it out, or tap here to grab the poker`}function Le(i,t){d.label.textContent=i||"",d.label.style.opacity=i?1:0,d.label.style.pointerEvents=t?"auto":"none",d.labelAct=typeof t=="function"?t:t?()=>d.hooks.onNewCopy&&d.hooks.onNewCopy():null}function _E(){let i=new di(1,24,12,0,Ft*2,0,Ft/2),t=i.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),o=t.getZ(n),a=1+.25*Math.sin(s*9)*Math.cos(o*7)+.15*Math.sin(s*23+o*19);t.setXYZ(n,s*a,r*.35*a,o*a)}i.computeVertexNormals();let e=new at(i,new Gt({color:5920080,roughness:1,emissive:16730640,emissiveIntensity:.25}));return e.visible=!1,d.scene.add(e),e}function y0(i,t){let e=d.ash;e.visible=t>0,e.position.copy(i),e.position.y-=.02,e.scale.set(.09*t+.001,.09*t+.001,.07*t+.001)}function v0(i,t){let e=jt(-t,0,4.5),n=jt(i*1.4,-2.2,2.2);d.lifting=null,d.watch=null,d.toss={v:new N(n*.95,.45+e*1.15,-e*1.85),w:new N(-1.5-e*1.6+(Math.random()-.5)*2,n*1.5+(Math.random()-.5),(Math.random()-.5)*3),still:0,inBox:!1},Hn(),d.hooks.sfx&&d.hooks.sfx("tap")}var xd=()=>pa()+.1;function ME(i){let t=d.toss;if(!t)return;let e=d.book.grp,n=.06,s=Yt.y0+Yt.h,r=Yt.z+.745,o=(Yt.w+1.4)/2,a=!1,l=0,c=4,h=i/c;for(let f=0;f<c;f++){let u=e.position,p=u.z;t.v.y-=9.8*h,u.addScaledVector(t.v,h),t.w.lengthSq()>1e-4&&e.rotateOnWorldAxis(t.w.clone().normalize(),t.w.length()*h);let g=Math.abs(u.x)<Yt.w/2-.07&&u.y<s-.05&&u.y>Yt.y0-.05;if(p-n>=Yt.z&&u.z-n<Yt.z&&!g&&(u.z=Yt.z+n,l=Math.max(l,Math.abs(t.v.z)),t.v.z=-t.v.z*.3,t.v.x*=.8,t.w.multiplyScalar(.6)),u.z<Yt.z){t.inBox=!0;let y=Yt.z-Yt.depth+.09,m=Yt.w/2-.12;u.z<y&&(u.z=y,l=Math.max(l,Math.abs(t.v.z)),t.v.z=-t.v.z*.3),Math.abs(u.x)>m&&(u.x=Math.sign(u.x)*m,t.v.x=-t.v.x*.3),u.y>s-.06&&(u.y=s-.06,t.v.y=-Math.abs(t.v.y)*.2),u.y<xd()&&(u.y=xd(),a=!0,l=Math.max(l,-t.v.y),t.v.y=Math.abs(t.v.y)>.6?-t.v.y*.25:0,t.v.x*=.7,t.v.z*=.7,t.w.multiplyScalar(.6))}else{let y=u.z<=r&&Math.abs(u.x)<o,m=y?Yt.y0+.02:.02;u.y<m&&(u.y=m,a=!0,l=Math.max(l,-t.v.y),t.v.y=Math.abs(t.v.y)>.6?-t.v.y*.3:0,t.v.x*=.7,t.v.z*=.7,t.w.multiplyScalar(.55)),Math.abs(u.x)>4.2&&(u.x=Math.sign(u.x)*4.2,t.v.x*=-.3),u.z>.8&&(u.z=.8,t.v.z*=-.3)}}if(l>1.1&&d.hooks.sfx&&d.hooks.sfx("thud",Math.min(1,l/4)),t.still=a&&t.v.length()<.3?t.still+i:0,t.still>.25){d.toss=null;let f=new qe().setFromQuaternion(e.quaternion,"YXZ").y;e.position.z<Yt.z?(d.restQ=new Ge().setFromEuler(new qe(-.62,jt(f,-.6,.6),0,"YXZ")),e.position.y=xd(),d.bookVel.set(0,0,0),d.bookSpin=0,d.burning={t:0,rt:0},d.fireSpot=e.position.clone(),d.watch="fire",Hn(),d.hooks.sfx&&(d.hooks.sfx("whoosh"),d.hooks.sfx("fireLevel",.9)),ma(e.position,40,1.2),Le(ca(),()=>Ln(!0))):(d.grounded={q:new Ge().setFromEuler(new qe(-Ft/2,f,0,"YXZ")),t:d.time},Le("Missed!"))}}function ha(i=.8,t=.4){let e=g0();d.fly={t:0,dur:i,from:{p:d.book.grp.position.clone(),q:d.book.grp.quaternion.clone()},to:e,arc:t,spin:0,then:"lap"}}function bE(i){let t=d.fly;if(!t)return;t.t=Math.min(1,t.t+i/t.dur);let e=t.then==="fire"?t.t:eh(t.t),n=d.book.grp;if(n.position.lerpVectors(t.from.p,t.to.p,e),n.position.y+=t.arc*4*e*(1-e),n.quaternion.slerpQuaternions(t.from.q,t.to.q,e),t.spin&&n.rotateZ(t.spin*Math.sin(e*Ft)),t.t>=1)if(d.fly=null,t.then==="fire"){d.burning={t:0,rt:0},d.fireSpot=d.book.grp.position.clone(),d.restQ=d.book.grp.quaternion.clone(),d.hooks.sfx&&(d.hooks.sfx("thud"),d.hooks.sfx("whoosh"),d.hooks.sfx("fireLevel",.9));for(let s of d.room.ev)s.life=s.max;Le(ca(),()=>Ln(!0))}else d.watch=null,Hn()}function SE(i){let t=d.burning,e=d.room,n=!!(t||d.toss&&d.toss.inBox),s=n?.45:1;d.litK!==s&&(d.litK=s,d.book.coverMat.color.setScalar(s),d.book.coverMat.emissiveIntensity=n?.3:.22,d.book.lamp.visible=d.book.glow.visible=!n,Kc(d.burnL));let r=t?jt((d.burnL-.25)/.15,0,1)*(1-.7*jt((d.burnL-.9)/.1,0,1)):0,o=(t?.35+.6*r:0)+(d.ballFlare||0);if(d.flare+=(o-d.flare)*Math.min(1,i*2.5),d.bookFire+=(r-d.bookFire)*Math.min(1,i*2),e.bookFlames.forEach((l,c)=>{l.visible=d.bookFire>.02,l.material.uniforms.P.value=d.bookFire*(.85+.2*Math.sin(d.time*3+c));let h=d.fireSpot||d.book.grp.position;l.position.set(h.x+(c-.5)*.06,h.y+.2,h.z-.05-c*.03)}),!t||t.ash)return;t.t+=i,d.burnL=Math.min(1,d.burnL+i/24),t.rt+=i,t.rt>.1&&d.charrer&&(t.rt=0,d.charrer.set(d.burnL,!0,d.time),d.coverTex.needsUpdate=!0,Kc(d.burnL)),d.fly||d.fireSpot.copy(d.book.grp.position);let a=jt((d.burnL-.93)/.07,0,1);if(a>0&&(d.book.grp.scale.setScalar(1-a*.97),y0(d.fireSpot,a)),d.burnL>=1){t.ash=!0,d.book.grp.visible=!1,d.ashes=!0;for(let l of d.room.ev)l.life=l.max;d.hooks.onBookBurn&&d.hooks.onBookBurn(1),Ln(!1),d.hooks.sfx&&d.hooks.sfx("fireLevel",0),Le("Burned to ashes. Tap here to buy a new copy",!0);return}!d.poker.held&&d.label.textContent!==ca()&&Le(ca(),()=>Ln(!0))}function _0(){!d.burning||d.burning.ash||(Ln(!1),d.burning=null,d.bookVel.set(0,0,0),d.bookSpin=0,d.charrer&&(d.charrer.set(d.burnL,!1,0),d.coverTex.needsUpdate=!0),d.hooks.sfx&&(d.hooks.sfx("hiss"),d.hooks.sfx("fireLevel",0)),Le(""),ha(.85,.45),d.hooks.onBookBurn&&d.hooks.onBookBurn(d.burnL))}var Hi=.065,Vr=18,Bs=14,Os=.03,wE=(i,t,e)=>{let n=jt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function M0(i,t){return t-Math.min(t+.001,.007)*Math.exp(-i*12)+.006*Math.sin(Ft*Math.min(1,i*1.1))*(1-i*.4)}function s0(i,t){return Hi+(Math.sin(i*37+t)*.5+Math.sin(i*91+t*3)*.3+Math.sin(i*173+t*7)*.2)*.012}var jc=()=>ua.clone().add(new N(.085,0,.18));function EE(){try{return d.hooks.coverInfo&&d.hooks.coverInfo().torn||{}}catch{return{}}}function b0(){return d.active&&!d.closed&&d.cover.ang>=Ft&&!d.turn&&!d.fly&&!d.toss&&!d.grounded&&!d.burning&&!d.ashes&&!d.poker.held&&!d.pinch&&!d.rip&&!d.lifting}function TE(i){!d||d.ptr!==i||i.mode!=="pending"||!b0()||AE(i)&&(i.mode="rip")}function AE(i){let t=i.L0,{pw:e,ph:n}=ye;if(!t||Math.abs(t.y)>n/2||Math.abs(t.x)>e||Math.abs(t.x)<e*Hi+.004)return!1;let s=t.x<0?-1:1,r=s<0?Vi(d.spread):Gi(d.spread);if(r<d.first||r>=d.num)return!1;let o=EE()[r];if(o&&!o.taped)return!1;let a=r+s,l=a>=d.first&&a<d.num?[r,a]:[r],c=la(Bn),h=la(sn),f=new ne(1,1,Vr,Bs),u=new ne(1,1,Vr,Bs),p=new ne(1,1,1,Bs),g=new at(f,c),y=new at(u,h),m=new at(p,c);d.book.grp.add(g,y,m),wn(c,r),wn(h,a),d.mats.push(c,h);let x=d.rip={p:r,mate:a,leaf:l,side:s,phase:"grab",L0:t.clone(),Lc:t.clone(),y0:i.y0,yc:i.y0,k:0,kSnd:0,free:0,ret:1,cr:0,mf:g,mb:y,ms:m,front:c,back:h,seed:Math.random()*50,lift:(s<0?d.lift.l:d.lift.r)+9e-4,own:[]};x.ab=[];let v=f.attributes.uv,S=u.attributes.uv;for(let E=0;E<=Bs;E++)for(let M=0;M<=Vr;M++){let w=1-E/Bs,F=s>0?M:Vr-M,I=F===0?s0(w,x.seed):Hi+(1-Hi)*F/Vr,D=s>0?I:1-I,k=E*(Vr+1)+M;x.ab.push([I,w]),v.setXY(k,D,w),S.setXY(k,1-D,w)}v.needsUpdate=S.needsUpdate=!0;let b=p.attributes.position,T=p.attributes.uv;for(let E=0;E<=Bs;E++)for(let M=0;M<=1;M++){let w=1-E/Bs,F=s>0?M===0:M===1,I=F?0:s0(w,x.seed),D=E*2+M;b.setXYZ(D,s*e*I,(w-.5)*n,M0(I,x.lift)),T.setXY(D,s>0?I:1-I,w)}return b.needsUpdate=T.needsUpdate=!0,p.computeVertexNormals(),wn(s>0?d.book.right.material:d.book.left.material,r+2*s),S0(),d.hooks.sfx&&d.hooks.sfx("tap"),Le("Pull down hard to tear it out"),!0}function S0(){let i=d.rip,{pw:t,ph:e}=ye,n=i.mf.geometry.attributes.position,s=i.mb.geometry.attributes.position,r=new ut(i.Lc.x-i.L0.x,i.Lc.y-i.L0.y),o;i.phase==="grab"||i.phase==="ret"?(r.length()>.06&&r.setLength(.06),r.multiplyScalar(i.ret),o=(.008+r.length()*.45+i.k*.02)*i.ret):o=.03+r.length()*.25,i.D=r,i.lz=o;let a=jt(Math.abs(i.L0.x)/t,Hi+.08,1),l=jt(i.L0.y/e+.5,0,1),c=Math.max(.2,Math.pow((a-Hi)/(1-Hi),1.3)),h=1-i.k;for(let f=0;f<i.ab.length;f++){let[u,p]=i.ab[f],g=Math.exp(-Math.pow(Math.hypot((u-a)*t,(p-l)*e)/.11,2)),y=Math.min(1.15,Math.pow(Math.max(0,u-Hi)/(1-Hi),1.3)/c*(.4+.6*g));i.k>0&&(y=Math.max(y,wE(h-.05,h+.03,p)*(.3+.7*g))),y=Us(y,1,i.free);let m=i.side*t*u+r.x*y,x=(p-.5)*e+r.y*y,v=M0(u,i.lift)+o*y+Math.sin(Ft*jt(y,0,1))*.006;n.setXYZ(f,m,x,v),s.setXYZ(f,m,x,v)}n.needsUpdate=s.needsUpdate=!0,i.mf.geometry.computeVertexNormals(),i.mb.geometry.computeVertexNormals(),i.mf.geometry.computeBoundingSphere(),i.mb.geometry.computeBoundingSphere()}function RE(i,t){let e=d.rip;if(!e)return;let n=da(i,t);n&&e.Lc.copy(n),e.yc=t}function w0(){let i=d.rip;if(i){if(i.phase==="grab"){i.phase="ret",Le("");return}if(i.phase==="free"){i.phase="crumple",i.cr=0,Le("");let t=i.mf.geometry.attributes.position;i.snap=Float32Array.from(t.array),i.c0=new N(i.L0.x+i.D.x,i.L0.y+i.D.y,i.lz+.01),i.front.flatShading=i.back.flatShading=!0,i.front.needsUpdate=i.back.needsUpdate=!0,i.ms.visible=!1,d.hooks.sfx&&d.hooks.sfx("crumple"),En(0)}}}function Qc(){let i=d.rip;if(i){d.rip=null;for(let t of[i.mf,i.mb,i.ms])t.parent&&t.parent.remove(t),t.geometry.dispose();d.mats=d.mats.filter(t=>t!==i.front&&t!==i.back),i.front.dispose(),i.back.dispose(),d.active&&fa(d.spread)}}function CE(){let i=d.rip;i.phase="free";for(let t of i.leaf){let e=d.cache.get(t);e&&(d.cache.delete(t),e.tex&&i.own.push(e.tex),e.old&&e.old.dispose())}d.mats=d.mats.filter(t=>t!==i.front&&t!==i.back),d.hooks.sfx&&d.hooks.sfx("rip"),d.hooks.onTear&&d.hooks.onTear(i.leaf),fa(d.spread),Le("Let go to crumple it up")}function PE(i){let t=d.rip;if(!t)return;if(t.phase==="grab"){let l=d.canvas.clientHeight||innerHeight,c=jt((t.yc-t.y0)/(l*.2),0,1);c>t.k&&(t.k=c,t.k-t.kSnd>.07&&(t.kSnd=t.k,d.hooks.sfx&&d.hooks.sfx("tear",.5+t.k*.6))),t.k>=1&&CE()}if(t.phase==="free"&&(t.free=Math.min(1,t.free+i/.18)),t.phase==="ret"&&(t.ret=Math.max(0,t.ret-i/.22),t.k=Math.max(0,t.k-i*5),t.ret<=0)){Qc();return}if(t.phase!=="crumple"){S0();return}t.cr=Math.min(1,t.cr+i/.5);let e=eh(t.cr),n=d.book.grp;n.updateMatrixWorld();let s=t.c0.clone().lerp(n.worldToLocal(jc()),e),r=t.mf.geometry.attributes.position,o=t.mb.geometry.attributes.position,a=t.snap;for(let l=0;l<t.ab.length;l++){let[c,h]=t.ab[l],f=c*7.5+h*3.1,u=h*Ft,p=1+.35*Math.sin(c*23+h*17)*Math.sin(h*29-c*11),g=s.x+Math.sin(u)*Math.cos(f)*Os*p,y=s.y+Math.cos(u)*Os*p,m=s.z+Math.sin(u)*Math.sin(f)*Os*p,x=Math.sin(Ft*e)*.012*Math.sin(c*31+h*13),v=Us(a[l*3],g,e)+x,S=Us(a[l*3+1],y,e)-x,b=Us(a[l*3+2],m,e)+x;r.setXYZ(l,v,S,b),o.setXYZ(l,v,S,b)}if(r.needsUpdate=o.needsUpdate=!0,t.mf.geometry.computeVertexNormals(),t.mb.geometry.computeVertexNormals(),t.cr>=1){let l=t.own.find(h=>h&&h.image)||null;for(let h of t.own)h!==l&&h.dispose();let c=E0(l,t.p,t.leaf);c.m.position.copy(jc()),c.held=!0,d.ballHeld=c,Qc(),d.hooks.onPageFate&&d.hooks.onPageFate(c.leaf,"crumpled"),d.burning||Le("Flick the paper ball into the fire")}}function IE(){let i=new Po(1,2),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e),o=1+.22*Math.sin(n*9.1+s*4.3)*Math.sin(s*7.7+r*8.9)*Math.sin(r*6.3+n*5.1)+.08*Math.sin(n*21+r*17);t.setXYZ(e,n*o,s*o,r*o)}return i.computeVertexNormals(),i}function E0(i,t,e){d.ballGeo=d.ballGeo||IE();let n=new Gt({map:i,emissiveMap:i,emissive:c0,emissiveIntensity:.18,roughness:.95,flatShading:!0,color:i?16777215:15788248}),s=new at(d.ballGeo,n);s.scale.setScalar(Os),s.rotation.set(Math.random()*6,Math.random()*6,0),d.scene.add(s);let r={m:s,map:i,p:t,leaf:e,r:Os,v:null,w:new N,held:!1,fly:null,burn:null,still:0,thrown:!1};return d.balls.push(r),r}function T0(i){d.balls=d.balls.filter(t=>t!==i),d.ballHeld===i&&(d.ballHeld=null),d.scene.remove(i.m),i.m.material.dispose(),i.map&&i.map.dispose(),i.flame&&(d.scene.remove(i.flame),i.flame.geometry.dispose(),i.flame.material.dispose())}function NE(){for(let i of[...d.balls])T0(i);d.ballHeld=null}function LE(i){let t=new Set,e=nh(d.coverInfo&&d.coverInfo.seed||7);for(let n of Object.keys(i||{})){let s=i[n];if(!s||s.taped||s.fate!=="crumpled")continue;let r=s.leaf||[+n],o=Math.min(...r);if(t.has(o))continue;t.add(o);let a=E0(null,o,r),l=-1.15+e()*1.75,c=Yt.z+.14+e()*.26;a.m.position.set(l,Yt.y0+Os,c),Promise.resolve(d.hooks.pageCanvas&&d.hooks.pageCanvas(o,420,{raw:!0})).then(h=>{if(!h||!d.balls.includes(a))return;a.map=_n(h);let f=a.m.material;f.map=f.emissiveMap=a.map,f.color.set(16777215),f.needsUpdate=!0}).catch(()=>{})}}function A0(i,t){let e=d.ballHeld;if(!e)return;d.ballHeld=null,e.held=!1;let n=jt(-t,0,4.5),s=jt(i*1.4,-2.2,2.2);e.v=new N(s*.95,.45+n*1.15,-n*1.85),e.w.set(-4-Math.random()*6,(Math.random()-.5)*6,(Math.random()-.5)*6),e.still=0,e.thrown=!0,d.burning||Le(""),d.hooks.sfx&&d.hooks.sfx("swish")}function FE(i){d.ballHeld||i.burn!=null||(i.v=null,i.fly={t:0,from:i.m.position.clone()},d.ballHeld=i,d.poker.held&&Ln(!1),En(0),d.hooks.sfx&&d.hooks.sfx("tap"))}function DE(i,t){let e=d.canvas.getBoundingClientRect(),n=null,s=44;for(let r of d.balls){if(r.held||r.fly||r.burn!=null)continue;let o=r.m.position.clone().project(d.camera);if(o.z>1)continue;let a=Math.hypot(e.left+(o.x+1)/2*e.width-i,e.top+(1-o.y)/2*e.height-t);a<s&&(s=a,n=r)}return n}function yd(i){Le(i),clearTimeout(d.blT),d.blT=setTimeout(()=>{d&&d.label.textContent===i&&Le("")},2600)}function BE(i){i.burn=0;let t=new at(new ne(.24,.36),Sd(3.3+Math.random()*4));t.renderOrder=3,d.scene.add(t),i.flame=t;let e=i.m.material;e.emissiveMap=null,e.emissive.set(16734736),e.needsUpdate=!0,ma(i.m.position,22,1),d.hooks.sfx&&d.hooks.sfx("whoosh",.45),!d.burning&&i.thrown&&yd(`Page ${i.p+1} is burning`)}function UE(i,t){let e=i.m.position,n=i.r,s=Yt.y0+Yt.h,r=Yt.z+.745,o=(Yt.w+1.4)/2,a=i.v,l=!1,c=0,h=4,f=t/h;for(let p=0;p<h;p++){let g=e.z;a.y-=9.8*f,e.addScaledVector(a,f);let y=Math.abs(e.x)<Yt.w/2-n&&e.y<s-n&&e.y>Yt.y0-.05;if(g-n>=Yt.z&&e.z-n<Yt.z&&!y&&(e.z=Yt.z+n,c=Math.max(c,Math.abs(a.z)),a.z=-a.z*.35,a.x*=.8),e.z<Yt.z){let m=Yt.z-Yt.depth+.05+n,x=Yt.w/2-.1,v=pa()+.02;e.z<m&&(e.z=m,c=Math.max(c,Math.abs(a.z)),a.z=-a.z*.35),Math.abs(e.x)>x&&(e.x=Math.sign(e.x)*x,a.x=-a.x*.35),e.y>s-n&&(e.y=s-n,a.y=-Math.abs(a.y)*.2),e.y<v&&(e.y=v,l=!0,c=Math.max(c,-a.y),a.y=Math.abs(a.y)>.5?-a.y*.3:0,a.x*=.75,a.z*=.75,i.inFire=!0)}else{let m=e.z<=r&&Math.abs(e.x)<o,x=(m?Yt.y0:0)+n;e.y<x&&(e.y=x,l=!0,c=Math.max(c,-a.y),a.y=Math.abs(a.y)>.5?-a.y*.35:0,a.x*=.8,a.z*=.8),Math.abs(e.x)>4.2&&(e.x=Math.sign(e.x)*4.2,a.x*=-.3),e.z>.8&&(e.z=.8,a.z*=-.3)}}c>1.2&&d.hooks.sfx&&d.hooks.sfx("tap");let u=Math.hypot(a.x,a.z);l?(a.x*=Math.pow(.12,t),a.z*=Math.pow(.12,t),i.w.multiplyScalar(Math.pow(.02,t)),u>.01&&i.m.rotateOnWorldAxis(new N(a.z,0,-a.x).normalize(),u/n*t)):i.w.lengthSq()>1e-4&&i.m.rotateOnWorldAxis(i.w.clone().normalize(),i.w.length()*t),i.still=l&&a.length()<.05?i.still+t:0,i.inFire&&i.burn==null&&BE(i),i.still>.2&&(i.v=null,i.thrown&&i.burn==null&&(i.thrown=!1,e.z>=Yt.z&&e.z<=r&&Math.abs(e.x)<o&&e.y>Yt.y0-.01?!d.burning&&!d.ballHeld&&yd("Missed! Tap the paper ball to pick it up"):d.ballHeld||(d.ballHeld=i,i.back=d.time+.7,d.burning||yd("Missed!"))))}function OE(i){d.ballFlare=0;for(let t of[...d.balls]){let e=t.m;if(t.back&&d.time>t.back&&(t.back=0,t.fly={t:0,from:e.position.clone()}),t.fly){t.fly.t=Math.min(1,t.fly.t+i/.6);let n=eh(t.fly.t);e.position.lerpVectors(t.fly.from,jc(),n),e.position.y+=.35*4*n*(1-n),e.rotateX(i*6),t.fly.t>=1&&(t.fly=null,t.held=!0,t.inFire=!1,d.burning||Le("Flick the paper ball into the fire"))}else t.held?(e.position.copy(jc()),e.position.y+=Math.sin(d.time*2.2)*.002,e.rotateY(i*.25)):t.v&&UE(t,i);if(t.burn!=null){t.burn=Math.min(1,t.burn+i/2.4);let n=t.burn,s=e.material;s.color.setRGB(1,1,1).lerp(new At(.09,.07,.06),Math.min(1,n*1.6)),s.emissiveIntensity=(.25+.5*Math.sin(d.time*11+t.p)*.5+.5)*Math.sin(Ft*Math.min(1,n*1.2))*.9,n>.75&&e.scale.setScalar(Os*(1-(n-.75)/.25*.85));let r=t.flame;r.material.uniforms.T.value=d.time*1.3,r.material.uniforms.P.value=Math.sin(Ft*Math.min(1,n*1.25))*1.05,r.position.set(e.position.x,e.position.y+.15,e.position.z+.02),d.ballFlare=Math.max(d.ballFlare,.3*Math.sin(Ft*n)),n>=1&&(ma(e.position,14,.6),T0(t),d.hooks.onPageFate&&d.hooks.onPageFate(t.leaf,"burned"))}}}function zE(i){let t=d.poker;if(!(!d.poking||t.vel.length()<.1)){for(let e of d.balls)if(!(e.held||e.fly)&&e.m.position.distanceTo(t.tip)<e.r+.035){let n=t.vel.clone();n.y=0,n.length()>2&&n.setLength(2),e.v=(e.v||new N).addScaledVector(n,7*i),e.v.y=Math.max(e.v.y,Math.min(.6,n.length()*.2)),e.still=0,(!e.hit||d.time-e.hit>.3)&&(e.hit=d.time,d.hooks.sfx&&d.hooks.sfx("tap"))}}}function kE(i){let t=new Gt({color:1709588,roughness:.45,metalness:.8}),e=new Gt({color:10122032,roughness:.35,metalness:.9}),n=new Ee;i.add(n),n.visible=!1;let s=new at(new Te(.007,.007,1,10),t);n.add(s);let r=new at(new Te(.006,.004,.07,8),t);n.add(r);let o=new at(new Pi(.035,.007,8,20),e);n.add(o);let a=new at(new di(.009,10,8),new xn({color:16738848}));n.add(a);let l=new Ee;i.add(l);let c=new at(new Te(.07,.08,.02,20),t);c.position.y=.01,l.add(c);let h=new at(new Te(.008,.008,.62,8),t);h.position.y=.32,l.add(h);let f=new at(new Pi(.03,.006,8,16,Ft),e);f.position.set(0,.6,0),f.rotation.y=Ft/2,l.add(f);let u=new at(new di(.016,12,10),e);u.position.y=.64,l.add(u);let p=new Ee;l.add(p);let g=new at(new Te(.007,.007,.66,10),t);g.position.set(.032,.3,0),p.add(g);let y=new at(new Pi(.03,.007,8,20),e);y.position.set(.032,.66,0),y.rotation.y=Ft/2,p.add(y);let m=new at(new Te(.006,.004,.06,8),t);m.position.set(.05,0,0),m.rotation.z=.9,p.add(m),l.position.set(Yt.w/2+.07,Yt.y0,Yt.z+.09),l.rotation.y=-.7;let x=new at(new Te(.09,.09,.75,8),new xn({visible:!1}));return x.position.y=.36,l.add(x),Object.assign(n,{shaft:s,hook:r,ring:o,glow:a,stand:l,hung:p,hit:x,tip:new N,vel:new N,heat:0,held:!1})}function HE(i,t){return ih(i,t),ga.intersectObject(d.poker.hit,!1).length>0}function Ln(i){let t=d.poker;if(t.held!==i){if(t.held=i,t.hung.visible=!i,t.visible=i,d.poking=!1,i){let e=new N(.12,pa()+.2,d.room.fz+.25);t.goal=e.clone(),t.tip.copy(e),t.vel.set(0,0,0),C0(e),t.heat=0,d.hooks.sfx&&d.hooks.sfx("tap"),d.burning||(d.watch="fire",Hn())}else!d.burning&&!d.toss&&!d.grounded&&d.active&&(d.watch=null,Hn());d.burning&&!d.burning.ash?i?Le("Drag to poke the book. Tap here to put the poker back",()=>Ln(!1)):Le(ca(),()=>Ln(!0)):!d.burning&&!d.ashes&&Le(i?"Drag to poke the fire. Tap here to put the poker back":"",i?()=>Ln(!1):null)}}var pa=()=>d.room.gy+.07,vd=.7,R0=2.6;function VE(){d.burning||d.ashes||(Le(`Zoom ${Math.round(d.zoom*100)}%`),clearTimeout(d.zlT),d.zlT=setTimeout(()=>{d&&!d.burning&&!d.ashes&&!d.poker.held&&Le("")},900))}function _d(i,t){ih(i,t);let e=new N(0,.5,.87).normalize(),n=new dn().setFromNormalAndCoplanarPoint(e,new N(0,pa()+.08,d.room.fz)),s=new N;return ga.ray.intersectPlane(n,s)?(s.x=jt(s.x,-Yt.w/2+.07,Yt.w/2-.07),s.y=jt(s.y,Yt.y0+.02,Yt.y0+.6),s.z=jt(s.z,Yt.z-Yt.depth+.06,Yt.z+.32),s):null}function GE(i){let t=d.poker;if(!t.held||!t.goal)return;let e=t.tip.clone();t.tip.lerp(t.goal,1-Math.exp(-i*24));let n=t.tip.clone().sub(e).divideScalar(Math.max(i,.001));t.vel.lerp(n,.6),C0(t.tip),t.heat=Math.min(1,t.heat+i*.4*(d.burning?1:.5)),t.glow.material.color.setRGB(.3+.7*t.heat,.12+.3*t.heat*t.heat,.05),WE(i),qE(i),zE(i)}function ma(i,t=14,e=.8){let n=d.room.ev;for(let s=0;s<t;s++){let r=n[(d.evi=(d.evi||0)+1)%n.length];r.life=0,r.max=.5+Math.random()*.9,r.x=i.x,r.y=i.y,r.z=i.z,r.vx=(Math.random()-.5)*.7,r.vy=.3+Math.random()*e}}function WE(i){let t=d.room,e=d.poker,n=e.vel.clone();n.y=0;let s=n.length(),r=0,o=0;for(let a of t.logs){let l=a.m,c=new N(0,1,0).applyQuaternion(l.quaternion).normalize();if(d.poking&&s>.1){let h=l.position.clone().addScaledVector(c,-a.len/2),f=c.clone().multiplyScalar(a.len),u=jt(e.tip.clone().sub(h).dot(f)/f.lengthSq(),0,1),p=h.clone().addScaledVector(f,u);if(p.distanceTo(e.tip)<a.r+.035){let y=n.clone();y.length()>2.5&&y.setLength(2.5),a.v.addScaledVector(y,4*i);let m=new N().crossVectors(c,new N(0,1,0)).normalize();a.roll+=y.dot(m)/a.r*.25*i*10,l.rotateOnWorldAxis(new N(0,1,0),(u-.5)*y.length()*i*2),(!a.hit||d.time-a.hit>.3)&&(a.hit=d.time,ma(p,16),d.hooks.sfx&&d.hooks.sfx("thud",.3))}}l.position.addScaledVector(a.v,i),a.v.multiplyScalar(Math.pow(.03,i)),Math.abs(a.roll)>.001&&(l.rotateOnWorldAxis(c,a.roll*i),a.roll*=Math.pow(.05,i)),l.position.x=jt(l.position.x,-Yt.w/2+.3,Yt.w/2-.3),l.position.z=jt(l.position.z,t.fz-.24,t.fz+.22),r+=l.position.x-a.home.x,o+=l.position.z-a.home.z}r/=t.logs.length,o/=t.logs.length;for(let a of t.flames)a.position.x+=(a.userData.home.x+r*.8-a.position.x)*Math.min(1,i*3),a.position.z+=(a.userData.home.z+o*.8-a.position.z)*Math.min(1,i*3)}function qE(i){let t=d.ash,e=d.poker;if(!t.visible||!d.poking||!d.burning)return;let n=t.position.clone().sub(e.tip);n.y=0;let s=e.vel.clone();s.y=0,n.length()<t.scale.x+.03&&s.length()>.08&&(t.position.addScaledVector(s,i*.6),t.position.x=jt(t.position.x,-.6,.6),t.position.z=jt(t.position.z,d.room.fz-.25,d.room.fz+.25),t.scale.x=Math.min(.2,t.scale.x*(1+i*.8)),t.scale.z=Math.min(.17,t.scale.z*(1+i*.6)),t.scale.y=Math.max(.02,t.scale.y*(1-i*.5)),Math.random()<i*12&&ma(t.position,3,.4))}function C0(i){let t=d.poker,e=d.camera,n=new N,s=new N,r=new N;e.getWorldDirection(n),s.crossVectors(n,e.up).normalize(),r.crossVectors(s,n).normalize();let o=e.position.clone().addScaledVector(n,.35).addScaledVector(s,.2).addScaledVector(r,-.28),a=i.clone().sub(o),l=a.length(),c=o.clone().addScaledVector(a,.5);t.shaft.position.copy(c),t.shaft.scale.y=l,t.shaft.quaternion.setFromUnitVectors(new N(0,1,0),a.clone().normalize()),t.ring.position.copy(o),t.ring.quaternion.copy(t.shaft.quaternion),t.hook.position.copy(i).add(new N(0,.03,0)),t.glow.position.copy(i)}function XE(i){let t=d.burning;if(!t||t.ash||d.fly)return;let e=d.book.grp,n=d.bookVel;if(d.poker.visible&&d.poking){let l=e.position.clone().sub(d.poker.tip);if(l.y=0,l.length()<.14&&d.poker.vel.length()>.1){let h=d.poker.vel.clone();if(h.y=0,h.length()>2.2&&h.setLength(2.2),n.addScaledVector(h,7*i),n.y=Math.max(n.y,Math.min(1,h.length()*.38)),d.bookSpin+=(Math.random()-.5)*h.length()*4,!d.lastHit||d.time-d.lastHit>.25){d.lastHit=d.time;for(let f=0;f<18;f++){let u=d.room.ev[(d.evi=(d.evi||0)+1)%d.room.ev.length];u.life=0,u.max=.6+Math.random(),u.x=e.position.x,u.y=e.position.y,u.z=e.position.z,u.vx=(Math.random()-.5)*.6,u.vy=.4+Math.random()*.8}d.hooks.sfx&&d.hooks.sfx("thud",.4)}}}let s=pa()+.1;n.y-=4.5*i,e.position.addScaledVector(n,i),e.position.y<=s&&(e.position.y=s,n.y<-.4&&d.hooks.sfx&&d.hooks.sfx("thud",.25),n.y=Math.abs(n.y)>.5?-n.y*.3:0,n.x*=Math.pow(.01,i),n.z*=Math.pow(.01,i),d.bookSpin*=Math.pow(.03,i));let r=.34,o=d.room.fz-.06,a=d.room.fz+.26;Math.abs(e.position.x)>r&&(e.position.x=Math.sign(e.position.x)*r,n.x*=-.4),e.position.z<o&&(e.position.z=o,n.z*=-.4),e.position.z>a&&(e.position.z=a,n.z*=-.4),Math.abs(d.bookSpin)>.01&&e.rotateOnWorldAxis(new N(0,1,0),d.bookSpin*i),e.position.y>s+.01?(e.rotateX(n.length()*i*4),e.rotateZ(d.bookSpin*i*.5)):d.restQ&&e.quaternion.slerp(d.restQ,Math.min(1,i*5))}var ua=new N(0,.66,-.36),YE=-Ft/2+1.05;function Td(){let i=new Ge().setFromEuler(new qe(YE,0,0));return{q:i,n:new N(0,0,1).applyQuaternion(i),up:new N(0,1,0).applyQuaternion(i)}}function Ad(){let i=d.camera,t=Math.tan(i.fov*Ft/360),e=t*i.aspect;return Math.max(ye.pw/2*1.08/e,ye.ph/2*1.05/t)}function ki(){let i=d.camera,t=Math.tan(i.fov*Ft/360),e=t*i.aspect,n=Ad()/d.zoom;return{x:Math.max(0,ye.pw/2+.006-e*n),y:Math.max(0,ye.ph/2+.006-t*n)}}function Md(i,t){let e=d.camera,n=Math.tan(e.fov*Ft/360),s=n*e.aspect,{q:r,n:o,up:a}=Td();if(d.watch==="fire"){let m=Yt.z-Yt.depth*.45;return{pos:new N(.12,Yt.y0+.55,Yt.z+1.2),tgt:new N(.09,Yt.y0+.22,m+.1),up:new N(0,1,0)}}if(d.watch==="spot"&&d.spot)return{pos:d.spot.clone().add(new N(0,.65,.85)),tgt:d.spot.clone(),up:new N(0,1,0)};if(!i){let m=ye.pw*2+.018,x=m/2/(s*.995),v=new N(0,-.5,-.87).normalize(),S=ua.clone().sub(v.clone().multiplyScalar(x)),b=S.clone().add(v.clone().applyAxisAngle(new N(1,0,0),Math.atan(n*.42)));return{pos:S,tgt:b,up:new N(0,1,0)}}let l=Ad()/d.zoom,c=ki(),h=t||d.pan,f=Math.max(0,n*l-ye.ph/2),u=jt(h.x,-c.x,c.x),p=jt(h.y,-c.y,c.y)+f*.55,g=(i<0?d.lift.l:d.lift.r)+.0045,y=new N(i*ye.pw/2+u,p,g).applyQuaternion(r).add(ua);return{pos:y.clone().add(o.clone().multiplyScalar(l)),tgt:y,up:a}}function Hn(i){let t=Md(d.view.side);d.camGoal={pos:t.pos,tgt:t.tgt,up:t.up},(i||!d.camCur)&&(d.camCur={pos:t.pos.clone(),tgt:t.tgt.clone(),up:t.up.clone()}),d.camT=i?1:0,d.camFrom={pos:d.camCur.pos.clone(),tgt:d.camCur.tgt.clone(),up:d.camCur.up.clone()}}function ZE(i){if(!d.camGoal)return;let t=d.camCur,e=d.turn;if(e&&e.follow&&!d.watch){let s=e.dir>0?e.theta/Ft:1-e.theta/Ft,r=s*s*(3-2*s),o=Md(e.follow),a=Md(-e.follow);t.pos.lerpVectors(o.pos,a.pos,r),t.tgt.lerpVectors(o.tgt,a.tgt,r),t.up.lerpVectors(o.up,a.up,r).normalize(),d.camT=1}else{d.camT=Math.min(1,d.camT+i/.6);let s=eh(d.camT),r=d.camFrom,o=d.camGoal;t.pos.lerpVectors(r.pos,o.pos,s),t.tgt.lerpVectors(r.tgt,o.tgt,s),t.up.lerpVectors(r.up,o.up,s).normalize()}let n=d.camera;n.position.copy(t.pos),d.view.side||(n.position.x+=Math.sin(d.time*.21)*.004,n.position.y+=Math.sin(d.time*.29)*.003),n.up.copy(t.up),n.lookAt(t.tgt)}var ga=new Ss,r0=new ut;function ih(i,t){let e=d.canvas.getBoundingClientRect();r0.set((i-e.left)/e.width*2-1,-(t-e.top)/e.height*2+1),ga.setFromCamera(r0,d.camera)}function da(i,t){ih(i,t);let e=d.book.grp;e.updateMatrixWorld();let n=new N(0,0,1).applyQuaternion(e.quaternion),s=new dn().setFromNormalAndCoplanarPoint(n,e.position),r=new N;return ga.ray.intersectPlane(s,r)?e.worldToLocal(r):null}function o0(i,t){return ih(i,t),ga.intersectObject(d.book.grp,!0).length>0}function bd(i){return!i||Math.abs(i.y)>ye.ph/2+.008?!1:d.closed||d.cover.target<Ft?i.x>-.006&&i.x<ye.pw+.008:Math.abs(i.x)<ye.pw+.008}var th=i=>i-d.first>0&&(i-d.first)%2===1?-1:1;function En(i){d.view.side!==i&&(d.view.side=i,Hn(),Ed(),d.hooks.onView&&d.hooks.onView(i))}function P0(){let i=[...d.touches.values()];return Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)}function Gr(i){let t=d.view.side;if(!t){i<0&&d.spread===0?Jc():Zc(i);return}i>0?t<0?$c(d.spread)&&En(1):Zc(1):t>0?d.spread>0?En(-1):Jc():Zc(-1)}function $E(i){if(d.hooks.onInteract&&d.hooks.onInteract(),d.touches.set(i.pointerId,{x:i.clientX,y:i.clientY}),d.touches.size===2){d.ptr&&clearTimeout(d.ptr.hold),d.rip&&d.rip.phase==="grab"&&w0(),d.turn&&d.turn.target==null&&(d.turn.target=d.turn.dir>0?0:Ft),d.lifting&&(d.lifting=null,ha(.3,.02)),d.ptr=null;let e=[...d.touches.values()];d.pinch={d0:P0(),mx:(e[0].x+e[1].x)/2,my:(e[0].y+e[1].y)/2,done:!1,z0:d.zoom};return}if(d.ptr||d.pinch)return;let t=d.ptr={id:i.pointerId,x0:i.clientX,y0:i.clientY,t0:performance.now(),L0:da(i.clientX,i.clientY),hist:[],mode:"pending"};b0()&&(t.hold=setTimeout(()=>TE(t),380));try{d.canvas.setPointerCapture(i.pointerId)}catch{}}function JE(i){if(d.touches.has(i.pointerId)&&d.touches.set(i.pointerId,{x:i.clientX,y:i.clientY}),d.pinch&&d.touches.size>=2&&!d.pinch.done){let s=P0()/Math.max(1,d.pinch.d0);if(d.fly||d.burning||d.ashes)return;if(d.closed||d.cover.target<Ft){s>1.18&&(d.pinch.done=!0,m0());return}if(s<.85&&!d.view.side&&!d.turn){d.pinch.done=!0,Jc();return}if(s>1.18&&!d.view.side){d.pinch.done=!0;let r=da(d.pinch.mx,d.pinch.my);En(r&&r.x<0&&d.spread>0?-1:$c(d.spread)?1:-1)}else if(d.view.side&&!d.turn){if(d.pinch.zoomed=!0,d.zoom=jt(d.pinch.z0*s,vd,R0),d.pinch.z0*s<vd*.82){d.pinch.done=!0,d.pinch.zoomed=!1,d.zoom=d.pinch.z0,En(0);return}Hn(!0),VE()}return}let t=d.ptr;if(!t||t.id!==i.pointerId)return;let e=i.clientX-t.x0,n=i.clientY-t.y0;if(t.hist.push([i.clientX,i.clientY,i.timeStamp]),t.hist.length>6&&t.hist.shift(),t.mode==="rip"){RE(i.clientX,i.clientY);return}if(t.mode==="pending"&&Math.hypot(e,n)>8)if(clearTimeout(t.hold),d.ballHeld&&!d.ballHeld.fly&&!d.view.side&&n<0&&Math.abs(n)>Math.abs(e)&&!(d.closed&&bd(t.L0)))t.mode="ball";else if(d.poker.held&&!d.fly&&!d.toss){t.mode="poke",d.poking=!0;let s=_d(i.clientX,i.clientY);s&&(d.poker.goal=s)}else if(d.burning)t.mode="none";else if(d.closed&&!d.fly&&!d.burning&&!d.toss&&!d.grounded&&bd(t.L0)){t.mode="lift";let s=d.book.grp;d.lifting={base:s.position.clone()},d.hooks.sfx&&d.hooks.sfx("tap")}else if(d.view.side&&!d.closed&&!d.turn&&(ki().x>5e-4||ki().y>5e-4))t.mode="pan",t.pan0={x:jt(d.pan.x,-ki().x,ki().x),y:jt(d.pan.y,-ki().y,ki().y)};else if(!d.closed&&!d.fly&&!d.burning&&d.cover.ang>=Ft&&Math.abs(e)>Math.abs(n)&&!d.turn){let s=t.L0?t.L0.x<0?-1:1:e>0?-1:1;s>0&&e<0||s<0&&e>0?s<0&&d.spread===0?(Jc(),t.mode="none"):t.mode=p0(s)?"turn":"none":t.mode=d.view.side?"slide":"none"}else!d.closed&&d.view.side&&n>0&&Math.abs(n)>Math.abs(e)*1.3&&!d.fly&&!d.burning?t.mode="down":t.mode="none";if(t.mode==="pan"){let s=d.canvas.clientWidth||innerWidth,r=d.camera,o=Math.tan(r.fov*Ft/360)*r.aspect,a=2*o*(Ad()/d.zoom)/s,l=ki();d.pan={x:jt(t.pan0.x-e*a,-l.x,l.x),y:jt(t.pan0.y+n*a,-l.y,l.y)},t.over={x:t.pan0.x-e*a-d.pan.x,y:t.pan0.y+n*a-d.pan.y,mpp:a},Hn(!0);return}if(t.mode==="poke"){let s=_d(i.clientX,i.clientY);s&&(d.poker.goal=s);return}if(t.mode==="lift"&&d.lifting){let s=d.canvas.clientWidth||innerWidth,r=.9/s,o=d.book.grp,a=new N(1,0,0),l=new N(0,1,0);o.position.copy(d.lifting.base).addScaledVector(a,e*r*.45).addScaledVector(l,Math.max(-.02,-n*r*.5)+.03).add(new N(0,0,.06)),o.quaternion.copy(Td().q),o.rotateX(jt(-n/600,-.2,.5)),o.rotateY(jt(e/900,-.3,.3))}if(t.mode==="turn"&&d.turn){let s=da(i.clientX,i.clientY),r,o=d.canvas.clientWidth||innerWidth;d.view.side?r=d.turn.dir>0?jt(-e/(o*.75),0,1)*Ft:Ft-jt(e/(o*.75),0,1)*Ft:s?r=Math.acos(jt(s.x/(ye.pw*.92),-1,1)):r=d.turn.dir>0?jt(-e/200,0,1)*Ft:Ft-jt(e/200,0,1)*Ft,d.turn.theta=jt(r,0,Ft),d.turn.target=null,wd(d.turn.theta)}}function a0(i){if(d.touches.delete(i.pointerId),d.pinch){if(d.touches.size===0){if(d.pinch.zoomed){let u=ki();d.pan={x:jt(d.pan.x,-u.x,u.x),y:jt(d.pan.y,-u.y,u.y)},d.hooks.onZoom&&d.hooks.onZoom(d.zoom,d.pan)}d.pinch=null}return}let t=d.ptr;if(!t||t.id!==i.pointerId)return;if(d.ptr=null,clearTimeout(t.hold),t.mode==="rip"){w0();return}let e=t.hist,n=e[e.length-1],s=e[0],r=e.length>1?Math.max(1,n[2]-s[2]):1,o=e.length>1?(n[0]-s[0])/r:0,a=e.length>1?(n[1]-s[1])/r:0;if(t.mode==="poke"){d.poking=!1;return}if(t.mode==="ball"){a<-.4&&i.timeStamp-n[2]<220&&A0(o,a);return}if(t.mode==="lift"){let u=d.canvas.clientWidth||innerWidth;a<-.4&&i.timeStamp-n[2]<220?v0(o,a):(d.lifting=null,ha(.35,.03));return}if(t.mode==="turn"&&d.turn){let u=d.turn,p=u.dir>0,g=p?u.theta>Ft/2||o<-.25:u.theta<Ft/2||o>.25;p&&o>.25&&(g=!1),!p&&o<-.25&&(g=!1),u.target=p?g?Ft:0:g?0:Ft;return}if(t.mode==="pan"){d.hooks.onZoom&&d.hooks.onZoom(d.zoom,d.pan);let u=t.over;if(!u)return;u.x/u.mpp>70?Gr(1):u.x/u.mpp<-70?Gr(-1):u.y/u.mpp>90&&Math.abs(u.x/u.mpp)<40&&En(0);return}if(t.mode==="down"){i.clientY-t.y0>60&&En(0);return}if(t.mode==="slide"){let u=i.clientX-t.x0;u<-50&&d.view.side<0&&$c(d.spread)?En(1):u>50&&d.view.side>0&&d.spread>0&&En(-1);return}if(t.mode!=="pending"||performance.now()-t.t0>400)return;if(!d.fly&&!d.toss&&HE(i.clientX,i.clientY)){Ln(!d.poker.held);return}if(!d.fly&&!d.toss&&!d.ballHeld&&!d.rip){let u=DE(i.clientX,i.clientY);if(u){FE(u);return}}if(d.rip||d.poker.held&&!d.burning||d.toss)return;if(d.grounded){o0(i.clientX,i.clientY)&&(d.grounded=null,Le(""),ha(.8,.35));return}if(d.ashes){d.hooks.onTap&&d.hooks.onTap();return}if(d.burning){o0(i.clientX,i.clientY)&&_0();return}if(d.fly)return;let l=da(i.clientX,i.clientY),c=bd(l);if(d.closed||d.cover.target<Ft){c?m0():d.hooks.onTap&&d.hooks.onTap();return}if(d.cover.ang<Ft)return;if(!d.view.side){if(!c){d.hooks.onTap&&d.hooks.onTap();return}if(l.x>ye.pw*.62)return Gr(1);if(l.x<-ye.pw*.62)return Gr(-1);En(l.x<0?d.spread>0?-1:1:$c(d.spread)?1:-1);return}if(!c){En(0);return}let h=d.canvas.getBoundingClientRect(),f=(i.clientX-h.left)/h.width;f>.72?Gr(1):f<.28?Gr(-1):d.hooks.onTap&&d.hooks.onTap()}function KE(i){if(!d||!d.active)return;d.raf=requestAnimationFrame(Rd);let t=Math.min(.05,(i-(d.last||i))/1e3);d.last=i,d.time+=t;let e=d.room,n=d.time;for(let c of e.flames)c.material.uniforms.T.value=n;for(let c of e.bookFlames)c.material.uniforms.T.value=n*1.2;e.ember.material.uniforms.T.value=n;let s=.82+.1*Math.sin(n*7.3)+.06*Math.sin(n*13.1+1)+.05*Math.sin(n*2.3),r=1+d.flare*.7;e.fire.intensity=11*s*r,e.fire2.intensity=1.2*(1.6-s),e.halo.material.opacity=(.32+.12*s)*r,e.logMat.emissiveIntensity=.9+.5*Math.sin(n*1.7)*Math.sin(n*.9),e.fire.position.x=Math.sin(n*3.1)*.03;let o=d.book;o.lamp.intensity=.55+.35*s,o.glow.intensity=(1.1+.6*(s-.82)*5)*r;let a=.27+.05*s;for(let c of d.mats)c.emissiveIntensity=a;let l=e.embers.geometry.attributes.position;if(e.ev.forEach((c,h)=>{c.life+=t,c.life>c.max&&(c.life=0,c.max=1.2+Math.random()*2.2,c.x=(Math.random()-.5)*.5,c.y=e.gy+.1,c.z=e.fz+(Math.random()-.5)*.2,c.vx=(Math.random()-.5)*.05,c.vy=.25+Math.random()*.35+d.flare*.3),c.vx+=Math.sin(n*3+h)*.08*t,c.x+=c.vx*t,c.y+=c.vy*t;let f=c.y<Yt.y0+Yt.h+.3;l.setXYZ(h,c.x,f?c.y:-10,c.z)}),l.needsUpdate=!0,gE(t),PE(t),OE(t),x0(t),bE(t),ME(t),GE(t),XE(t),SE(t),ZE(t),d.grounded&&(d.book.grp.quaternion.slerp(d.grounded.q,Math.min(1,t*6)),d.time-d.grounded.t>.7&&(d.grounded=null,Le(""),d.watch=null,ha(.75,.4))),d.renderer.render(d.scene,d.camera),!d.checked){d.checked=!0;let c=d.renderer.getContext();if(c.isContextLost&&c.isContextLost())throw new Error("3D graphics are unavailable right now")}}function Rd(i){try{KE(i)}catch(t){d&&(d.active=!1,cancelAnimationFrame(d.raf)),d&&d.hooks.onError&&d.hooks.onError(t)}}function jE(i,t,e={}){if(d){d.hooks=t;return}let n=document.createElement("canvas");n.className="fside",i.prepend(n),n.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none";let s=document.createElement("div");s.className="fslabel",s.style.cssText="position:absolute;left:0;right:0;margin:auto;width:max-content;max-width:86%;bottom:calc(env(safe-area-inset-bottom) + 96px);padding:9px 15px;border-radius:18px;background:rgba(30,16,8,.72);color:#ffd9a8;font:600 14px -apple-system,system-ui,sans-serif;text-align:center;pointer-events:none;opacity:0;transition:opacity .3s;z-index:2;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)",i.append(s);let r=new Tr({canvas:n,antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(devicePixelRatio||1,2)),r.outputColorSpace=we,r.toneMapping=As,r.toneMappingExposure=1.25;let o=new gs;o.background=new At(459779),o.fog=new ms(459779,5,11);let a=new en(60,1,.02,30);d={canvas:n,label:s,renderer:r,scene:o,camera:a,hooks:t,active:!1,time:0,num:0,spread:0,page:0,view:{side:0},cache:new Map,mats:[],lift:{l:.002,r:.002,T:.01},first:0,turn:null,ptr:null,touches:new Map,pinch:null,cover:{ang:Ft,target:Ft},ashes:!1,bookFire:0,bookVel:new N,bookSpin:0,poking:!1,fireSpot:new N,closed:!1,closing:!1,fly:null,burning:null,lifting:null,flare:0,burnL:0,watch:null,toss:null,grounded:null,zoom:1,pan:{x:0,y:0},rip:null,balls:[],ballHeld:null,ballFlare:0,stale:new Map},d.blank=gd(""),d.endpaper=gd("Ex Libris"),d.loadingTex=gd("\u2026"),d.room=hE(o,e.assetBase||"assets/"),d.room.bookFlames=[0,1].map(l=>{let c=new at(new ne(.38,.5),Sd(7.3+l*2.1));return c.rotation.y=l?.5:-.4,c.visible=!1,c.renderOrder=3,o.add(c),c}),d.lap=uE(o),d.book=dE(o),d.poker=kE(o),d.ash=_E(),s.addEventListener("click",l=>{l.stopPropagation(),d.labelAct&&d.labelAct()}),d.mats=[d.book.left.material,d.book.right.material,d.book.turnF.material,d.book.turnB.material],n.addEventListener("pointerdown",$E),n.addEventListener("pointermove",JE),n.addEventListener("pointerup",a0),n.addEventListener("pointercancel",a0),addEventListener("resize",()=>setTimeout(I0,60)),document.addEventListener("visibilitychange",()=>{d.active&&(document.hidden?(cancelAnimationFrame(d.raf),d.raf=0):(d.last=0,d.raf=requestAnimationFrame(Rd)))})}function I0(){if(!d)return;let i=d.canvas.clientWidth||innerWidth,t=d.canvas.clientHeight||innerHeight;d.renderer.setSize(i,t,!1),d.camera.aspect=i/t,d.camera.fov=jt(2*Math.atan(Math.tan(18*Ft/180)/d.camera.aspect)*180/Ft,40,72),d.camera.updateProjectionMatrix(),Hn(!0)}function QE(i){if(!d)return;if(d.rip){for(let r of d.rip.own)r.dispose();Qc()}NE();for(let[,r]of d.cache)r.tex&&r.tex.dispose(),r.old&&r.old.dispose();d.cache.clear();for(let[,r]of d.stale)r.dispose();d.stale.clear(),d.num=i.num,d.first=i.skipFirst&&i.num>2?1:0,d.turn=null,d.fly=null,d.burning=null,d.lifting=null,d.toss=null,d.grounded=null,d.flare=0,d.watch=null,Le(""),d.zoom=jt(i.zoom||1,vd,R0),d.pan=i.pan?{x:+i.pan.x||0,y:+i.pan.y||0}:{x:0,y:1},d.cover.ang=d.cover.target=Ft,d.closed=!1,d.closing=!1,d.ashes=!1,d.bookFire=0,d.bookVel.set(0,0,0),d.bookSpin=0,d.poking=!1,d.poker.held=!0,Ln(!1),d.ash.visible=!1,d.viewBefore=0,d.hooks.sfx&&d.hooks.sfx("fireLevel",0),d.book.grp.visible=!0,d.book.grp.scale.setScalar(1);let t=i.ratio&&i.ratio>.8&&i.ratio<2?i.ratio:1.47;ye.ph=ye.pw*t;for(let r of[d.book.left,d.book.right])r.geometry.dispose(),r.geometry=h0(r===d.book.left?-1:1);let e=new ne(ye.pw,ye.ph,32,1),n=e.clone(),s=n.attributes.uv;for(let r=0;r<s.count;r++)s.setX(r,1-s.getX(r));d.book.turnF.geometry.dispose(),d.book.turnB.geometry.dispose(),d.book.turnF.geometry=e,d.book.turnB.geometry=n,fE(),fa(d0(i.page||0)),d.view.side=i.close?th(i.page||0):0,d.touches.clear(),d.pinch=null,yE(),LE(d.coverInfo&&d.coverInfo.torn),d.canvas.style.display="block",d.active=!0,I0(),x0(0),d.last=0,d.checked=!1,cancelAnimationFrame(d.raf),d.raf=requestAnimationFrame(Rd)}function t1(){if(d){if(d.burning&&!d.burning.ash&&_0(),d.poker.held&&Ln(!1),d.ptr&&clearTimeout(d.ptr.hold),d.rip){let i=d.rip;(i.phase==="free"||i.phase==="crumple")&&d.hooks.onPageFate&&d.hooks.onPageFate(i.leaf,"crumpled");for(let t of i.own)t.dispose();d.active=!1,Qc()}d.active=!1,cancelAnimationFrame(d.raf),d.raf=0,d.canvas.style.display="none",Le(""),d.turn=null,d.ptr=null,d.touches.clear(),d.pinch=null,d.fly=null,d.lifting=null,d.toss=null,d.grounded=null}}function e1(i){if(!d||!d.active||d.turn||d.closed)return;i=jt(i,d.first,d.num-1);let t=d0(i);t!==d.spread&&fa(t),d.view.side&&th(i)!==d.view.side&&(d.view.side=th(i),Hn()),d.page=i}function n1(i){if(d){for(let[t,e]of[...d.cache]){if(i&&!i.includes(t))continue;let n=e.tex||e.old;if(e.tex&&e.old&&e.old.dispose(),n){let s=d.stale.get(t);s&&s!==n&&s.dispose(),d.stale.set(t,n)}d.cache.delete(t)}for(let t of d.mats)t.userData.p!=null&&wn(t,t.userData.p);for(let[t,e]of[...d.stale])d.cache.has(t)||(e.dispose(),d.stale.delete(t))}}function i1(i){d&&(d.view.side=i,Hn(),Ed())}function s1(){return d&&{rip:d.rip&&{phase:d.rip.phase,k:d.rip.k,p:d.rip.p},balls:d.balls.map(i=>({p:i.p,held:i.held,fly:!!i.fly||!!i.back,moving:!!i.v,burn:i.burn,x:+i.m.position.x.toFixed(3),y:+i.m.position.y.toFixed(3),z:+i.m.position.z.toFixed(3)})),spread:d.spread,page:d.page,side:d.view.side,turning:!!d.turn,num:d.num,closed:d.closed,cover:d.cover.ang,burning:!!d.burning,burn:d.burnL,flying:!!d.fly,tossing:!!d.toss,grounded:!!d.grounded,zoom:d.zoom,pan:d.pan,held:d.poker.held,ashes:d.ashes,first:d.first}}function r1(){return!!(d&&d.active)}function o1(i,t){let e=d.book.grp;e.updateMatrixWorld();let n=e.localToWorld(new N(i,t,.003)).project(d.camera),s=d.canvas.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}function a1(i=0,t=-2){d&&d.closed&&v0(i,t)}function l1(i,t,e){if(!d)return;let n=_d(i,t);n&&(d.poker.goal=n),d.poking=e!=="up"}function c1(){Ln(!0)}function h1(i){d&&(d.burnL=i)}function u1(){let i=d.poker.stand.localToWorld(new N(0,.36,0)).project(d.camera),t=d.canvas.getBoundingClientRect();return{x:t.left+(i.x+1)/2*t.width,y:t.top+(1-i.y)/2*t.height}}function d1(i=0,t=-2){d&&A0(i,t)}function f1(i=0){let t=d.balls[i];if(!t)return null;let e=t.m.position.clone().project(d.camera),n=d.canvas.getBoundingClientRect();return{x:n.left+(e.x+1)/2*n.width,y:n.top+(1-e.y)/2*n.height}}window.Lib3D=md;window.Fireside=Cd;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
