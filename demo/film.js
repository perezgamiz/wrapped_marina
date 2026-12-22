(()=>{var rf=0,nh=1,af=2;var ws=1,of=2,_r=3,es=0,xn=1,Ne=2,As=0,ns=1,Ci=2,ih=3,sh=4,lf=5;var Rs=100,cf=101,hf=102,uf=103,ff=104,df=200,pf=201,mf=202,gf=203,rh=204,ah=205,xf=206,_f=207,vf=208,yf=209,Mf=210,Sf=211,Lf=212,Ef=213,bf=214,_o=0,vo=1,yo=2,er=3,Mo=4,So=5,Lo=6,Eo=7,el=0,Tf=1,wf=2,$n=0,oh=1,lh=2,ch=3,hh=4,uh=5,fh=6,dh=7;var ph=300,Gi=301,is=302,xa=303,_a=304,nr=1e3,Li=1001,bo=1002,Ve=1003,nl=1004;var mh=1005;var mn=1006,Af=1007;var Cs=1008;var In=1009,gh=1010,xh=1011,vr=1012,il=1013,mi=1014,Qn=1015,kn=1016,sl=1017,rl=1018,Qs=1020,_h=35902,vh=35899,yh=1021,Mh=1022,gi=1023,bi=1026,Qi=1027,al=1028,ol=1029,ss=1030,ll=1031;var cl=1033,va=33776,ya=33777,Ma=33778,Sa=33779,hl=35840,ul=35841,fl=35842,dl=35843,pl=36196,ml=37492,gl=37496,xl=37488,_l=37489,La=37490,vl=37491,yl=37808,Ml=37809,Sl=37810,Ll=37811,El=37812,bl=37813,Tl=37814,wl=37815,Al=37816,Rl=37817,Cl=37818,Ql=37819,Pl=37820,Il=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,Ea=36285,Bl=36286;var Hr=2300,To=2301,go=2302,Vc=2303,Wc=2400,Xc=2401,qc=2402;var Rf=3200;var ba=0,Cf=1,xi="",pn="srgb",kr="srgb-linear",Gr="linear",Ee="srgb";var xo=7680;var Qf=519,Pf=512,If=513,Df=514,Sh=515,Nf=516,Uf=517,Lh=518,Eh=519,bh=35044;var Th="300 es",Yn=2e3,ir=2001;function yp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Mp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mp.Float16Array=Float16Array);function Sp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=Vr("canvas");return i.style.display="block",i}var _u={},sr=null;function Wr(...i){let t="THREE."+i.shift();sr?sr("log",t,...i):console.log(t,...i)}function Of(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Of(i);let t="THREE."+i.shift();if(sr)sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Of(i);let t="THREE."+i.shift();if(sr)sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ei(...i){let t=i.join(" ");t in _u||(_u[t]=!0,Kt(...i))}function Bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zf={[_o]:_o,[yo]:Lo,[Mo]:Mo,[er]:So,[vo]:vo,[Lo]:yo,[Eo]:Eo,[So]:er},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gc=Math.PI/180,wo=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Lp(i,t){return(i%t+t)%t}function xc(i,t,e){return(1-e)*i+e*t}function zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function kf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ph=class Ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ph.prototype.isVector2=!0;var pt=Ph,He=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+_*o}else{c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+_*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ih=class Ih{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ih.prototype.isVector3=!0;var P=Ih,_c=new P,vu=new He,Dh=class Dh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],S=s[4],M=s[7],R=s[2],L=s[5],x=s[8];return r[0]=a*_+o*v+c*R,r[3]=a*m+o*S+c*L,r[6]=a*g+o*M+c*x,r[1]=l*_+h*v+u*R,r[4]=l*m+h*S+u*L,r[7]=l*g+h*M+u*x,r[2]=f*_+d*v+p*R,r[5]=f*m+d*S+p*L,r[8]=f*g+d*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dh.prototype.isMatrix3=!0;var ie=Dh,vc=new ie,yu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var me=Ep();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,Ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Vr("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Tp=0,Mc=new P,wn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Li,s=Li,r=mn,a=Cs,o=gi,c=In,l=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=rs(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=ph;wn.DEFAULT_ANISOTROPY=1;var Nh=class Nh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(d+1)/2,R=(g+1)/2,L=(h+f)/4,x=(u+_)/4,y=(p+m)/4;return S>M&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=L/n,r=x/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nh.prototype.isVector4=!0;var Re=Nh,Ro=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var tl=class tl{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,_,m)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),a=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wp,t,Ap)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Xi.crossVectors(n,On),Xi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Xi.crossVectors(n,On)),Xi.normalize(),Ua.crossVectors(On,Xi),s[0]=Xi.x,s[4]=Ua.x,s[8]=On.x,s[1]=Xi.y,s[5]=Ua.y,s[9]=On.y,s[2]=Xi.z,s[6]=Ua.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],S=n[7],M=n[11],R=n[15],L=s[0],x=s[4],y=s[8],A=s[12],w=s[1],I=s[5],U=s[9],T=s[13],Q=s[2],B=s[6],V=s[10],z=s[14],W=s[3],H=s[7],X=s[11],st=s[15];return r[0]=a*L+o*w+c*Q+l*W,r[4]=a*x+o*I+c*B+l*H,r[8]=a*y+o*U+c*V+l*X,r[12]=a*A+o*T+c*z+l*st,r[1]=h*L+u*w+f*Q+d*W,r[5]=h*x+u*I+f*B+d*H,r[9]=h*y+u*U+f*V+d*X,r[13]=h*A+u*T+f*z+d*st,r[2]=p*L+_*w+m*Q+g*W,r[6]=p*x+_*I+m*B+g*H,r[10]=p*y+_*U+m*V+g*X,r[14]=p*A+_*T+m*z+g*st,r[3]=v*L+S*w+M*Q+R*W,r[7]=v*x+S*I+M*B+R*H,r[11]=v*y+S*U+M*V+R*X,r[15]=v*A+S*T+M*z+R*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=c*d-l*f,S=o*d-l*u,M=o*f-c*u,R=a*d-l*h,L=a*f-c*h,x=a*u-o*h;return e*(_*v-m*S+g*M)-n*(p*v-m*R+g*L)+s*(p*S-_*R+g*x)-r*(p*M-_*L+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*o-n*a,S=e*c-s*a,M=e*l-r*a,R=n*c-s*o,L=n*l-r*o,x=s*l-r*c,y=h*_-u*p,A=h*m-f*p,w=h*g-d*p,I=u*m-f*_,U=u*g-d*_,T=f*g-d*m,Q=v*T-S*U+M*I+R*w-L*A+x*y;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/Q;return t[0]=(o*T-c*U+l*I)*B,t[1]=(s*U-n*T-r*I)*B,t[2]=(_*x-m*L+g*R)*B,t[3]=(f*L-u*x-d*R)*B,t[4]=(c*w-a*T-l*A)*B,t[5]=(e*T-s*w+r*A)*B,t[6]=(m*M-p*x-g*S)*B,t[7]=(h*x-f*M+d*S)*B,t[8]=(a*U-o*w+l*y)*B,t[9]=(n*w-e*U-r*y)*B,t[10]=(p*L-_*M+g*v)*B,t[11]=(u*M-h*L-d*v)*B,t[12]=(o*A-a*I-c*y)*B,t[13]=(e*I-n*A+s*y)*B,t[14]=(_*S-p*R-m*v)*B,t[15]=(h*R-u*S+f*v)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,_=a*h,m=a*u,g=o*u,v=c*l,S=c*h,M=c*u,R=n.x,L=n.y,x=n.z;return s[0]=(1-(_+g))*R,s[1]=(d+M)*R,s[2]=(p-S)*R,s[3]=0,s[4]=(d-M)*L,s[5]=(1-(f+g))*L,s[6]=(m+v)*L,s[7]=0,s[8]=(p+S)*x,s[9]=(m-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),c=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let l=1/a,h=1/o,u=1/c;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Yn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===Yn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ir)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===Yn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ir)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};tl.prototype.isMatrix4=!0;var de=tl,Fs=new P,ai=new de,wp=new P(0,0,0),Ap=new P(1,1,1),Xi=new P,Ua=new P,On=new P,Su=new de,Lu=new He,en=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rp=0,Eu=new P,Os=new He,Di=new de,Fa=new P,Rr=new P,Cp=new P,Qp=new He,bu=new P(1,0,0),Tu=new P(0,1,0),wu=new P(0,0,1),Au={type:"added"},Pp={type:"removed"},Bs={type:"childadded",child:null},Sc={type:"childremoved",child:null},Lc=!0,Ec=!0,Ye=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new en,n=new He,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ie}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Lc,this.matrixWorldAutoUpdate=Ec,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Rr,Fa,this.up):Di.lookAt(Fa,Rr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(Di),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Au),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Au),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec=t}};Ye.DEFAULT_UP=new P(0,1,0);var ve=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},gs={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Lp(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bc(a,r,t+1/3),this.g=bc(a,r,t),this.b=bc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=Gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return me.workingToColorSpace(Sn.copy(this),t),Math.round(ce(Sn.r*255,0,255))*65536+Math.round(ce(Sn.g*255,0,255))*256+Math.round(ce(Sn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=pn){me.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(gs),oi.s===0&&(oi.h=gs.h),gs.s===0&&(gs.h=oi.h);let n=xc(oi.h,gs.h,e),s=xc(oi.s,gs.s,e),r=xc(oi.l,gs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Xt;Xt.NAMES=Gf;var Ce=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new P,Ni=new P,Tc=new P,Ui=new P,zs=new P,Hs=new P,Ru=new P,wc=new P,Ac=new P,Rc=new P,Cc=new Re,Qc=new Re,Pc=new Re,or=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Ni.subVectors(n,e),Tc.subVectors(t,e);let a=li.dot(li),o=li.dot(Ni),c=li.dot(Tc),l=Ni.dot(Ni),h=Ni.dot(Tc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(a,Ui.y),c.addScaledVector(o,Ui.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Cc.setScalar(0),Qc.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,n),Pc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Ni.subVectors(t,e),li.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),li.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,n),Hs.subVectors(r,n),wc.subVectors(t,n);let c=zs.dot(wc),l=Hs.dot(wc);if(c<=0&&l<=0)return e.copy(n);Ac.subVectors(t,s);let h=zs.dot(Ac),u=Hs.dot(Ac);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(zs,a);Rc.subVectors(t,r);let d=zs.dot(Rc),p=Hs.dot(Rc);if(p>=0&&d<=p)return e.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Hs,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Ru.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Ru,o);let g=1/(m+_+f);return a=_*g,o=f*g,e.copy(n).addScaledVector(zs,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Cr),Ba.subVectors(this.max,Cr),ks.subVectors(t.a,Cr),Gs.subVectors(t.b,Cr),Vs.subVectors(t.c,Cr),!Ic(Dp,ks,Gs,Vs,Ba)))return!1;qi.subVectors(Gs,ks),Yi.subVectors(Vs,Gs),xs.subVectors(ks,Vs);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-xs.z,xs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,xs.z,0,-xs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-xs.y,xs.x,0];return Ic(e,ks,Gs,Vs,Ba)?(za.crossVectors(qi,Yi),e=[za.x,za.y,za.z],Ic(e,ks,Gs,Vs,Ba)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new P,new P,new P,new P,new P,new P,new P,new P],ci=new P,Oa=new wi,ks=new P,Gs=new P,Vs=new P,qi=new P,Yi=new P,xs=new P,Cr=new P,Ba=new P,za=new P,_s=new P,Dp=[1,0,0,0,1,0,0,0,1];function Ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),c=t.dot(_s),l=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var tn=new P,Ha=new pt,Np=0,Ke=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Np++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=t!==void 0?Hl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kf(t,this.array)}};var lr=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cr=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Up=new wi,Qr=new P,Dc=new P,zi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Up.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Dc)),this.expandByPoint(Qr.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fp=0,qn=new de,Nc=new Ye,Ws=new P,Bn=new wi,Pr=new wi,Mi=new P,ka=new P,Ga=new P,Qe=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yp(t)?cr:lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(ka.addVectors(this.boundingBox.min,Bn.min),Ga.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(ka),this.boundingBox.expandByPoint(Ga)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(ka.addVectors(Bn.min,Pr.min),Ga.addVectors(Bn.max,Pr.max),Bn.expandByPoint(ka),Bn.expandByPoint(Ga)):(Bn.expandByPoint(Pr.min),Bn.expandByPoint(Pr.max))}Bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Mi.fromBufferAttribute(o,l),c&&(Ws.fromBufferAttribute(t,l),Mi.add(Ws)),s=Math.max(s,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new P,c[A]=new P;let h=new P,u=new P,f=new P,d=new pt,p=new pt,_=new pt,m=new P,g=new P;function v(A,w,I){l[A]=l[w]=l[I]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,I),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(U),o[A].add(m),o[w].add(m),o[I].add(m),c[A].add(g),c[w].add(g),c[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,w=S.length;A<w;++A){let I=S[A],U=I.start,T=I.count;for(let Q=U,B=Math.min(t.count,U+T);Q<B;Q+=3)v(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let M=new P,R=new P,L=new P,x=new P;function y(A){L.fromBufferAttribute(s,A),x.copy(L);let w=o[A];M.copy(w),M.sub(L.multiplyScalar(L.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),R.crossVectors(x,w);let U=R.dot(c[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,U)}for(let A=0,w=n.count;A<w;++A)l[A]&&y(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new Ke(f,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Cu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new P,hr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Hl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kf(t,this.data.array)}},Uc=new P,Op=new P,Bp=new ie,hi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uc.subVectors(n,e).cross(Op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bp.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zp=0,Zn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=ns,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=ah,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ur=class extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xs,Ir=new P,qs=new P,Ys=new P,Zs=new pt,Dr=new pt,Vf=new de,Va=new P,Nr=new P,Wa=new P,Qu=new pt,Fc=new pt,Pu=new pt,Zr=class extends Ye{constructor(t=new ur){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new Qe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(e,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new hr(n,3,0,!1)),Xs.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=Xs,this.material=t,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),Vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xa(Va.set(-.5,-.5,0),Ys,a,qs,s,r),Xa(Nr.set(.5,-.5,0),Ys,a,qs,s,r),Xa(Wa.set(.5,.5,0),Ys,a,qs,s,r),Qu.set(0,0),Fc.set(1,0),Pu.set(1,1);let o=t.ray.intersectTriangle(Va,Nr,Wa,!1,Ir);if(o===null&&(Xa(Nr.set(-.5,.5,0),Ys,a,qs,s,r),Fc.set(0,1),o=t.ray.intersectTriangle(Va,Wa,Nr,!1,Ir),o===null))return;let c=t.ray.origin.distanceTo(Ir);c<t.near||c>t.far||e.push({distance:c,point:Ir.clone(),uv:or.getInterpolation(Ir,Va,Nr,Wa,Qu,Fc,Pu,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Xa(i,t,e,n,s,r){Zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Dr.x=r*Zs.x-s*Zs.y,Dr.y=s*Zs.x+r*Zs.y):Dr.copy(Zs),i.copy(t),i.x+=Dr.x,i.y+=Dr.y,i.applyMatrix4(Vf)}var Oi=new P,Oc=new P,qa=new P,Ya=new P,Jr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oc.copy(t).add(e).multiplyScalar(.5),qa.copy(e).sub(t).normalize(),Ya.copy(this.origin).sub(Oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qa),o=Ya.dot(this.direction),c=-Ya.dot(qa),l=Ya.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oc).addScaledVector(qa,f),d}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(c),R=Math.abs(l),L=Math.abs(h),x,y,A,w,I,U,T,Q,B,V,z,W;if(M>=R&&M>=L?(A=c,U=u,B=p,W=g,c>=0?(x=l,y=h,w=f,I=d,T=_,Q=m,V=v,z=S):(x=h,y=l,w=d,I=f,T=m,Q=_,V=S,z=v)):R>=L?(A=l,U=f,B=_,W=v,l>=0?(x=h,y=c,w=d,I=u,T=m,Q=p,V=S,z=g):(x=c,y=h,w=u,I=d,T=p,Q=m,V=g,z=S)):(A=h,U=d,B=m,W=S,h>=0?(x=c,y=l,w=u,I=f,T=p,Q=_,V=g,z=v):(x=l,y=c,w=f,I=u,T=_,Q=p,V=v,z=g)),A===0)return null;let H=x/A,X=y/A,st=1/A,ht=w-H*U,yt=I-X*U,F=T-H*B,O=Q-X*B,nt=V-H*W,et=z-X*W,tt=nt*O-et*F,dt=ht*et-yt*nt,bt=F*yt-O*ht;if(s){if(tt<0||dt<0||bt<0)return null}else if((tt<0||dt<0||bt<0)&&(tt>0||dt>0||bt>0))return null;let vt=tt+dt+bt;if(vt===0)return null;let K=st*(tt*U+dt*B+bt*W);return(vt>0?K<0:K>0)?null:this.at(K/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Iu=new de,vs=new Jr,Za=new zi,Du=new P,Ja=new P,$a=new P,Ka=new P,Nu=new P,Uu=new P,Fu=new P,ja=new pt,to=new pt,eo=new pt,Bc=new Re,no=new Re,Ou=new P,io=new P,Nt=class extends Ye{constructor(t=new Qe,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){no.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Bc.fromBufferAttribute(a[l],e),o?no.addScaledVector(Bc,u):no.addScaledVector(Bc.sub(n),u))}n.add(no)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(Za.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Za,Du)===null||vs.origin.distanceToSquared(Du)>(t.far-t.near)**2))&&(Iu.copy(r).invert(),vs.copy(t.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,R=S;M<R;M+=3){let L=o.getX(M),x=o.getX(M+1),y=o.getX(M+2);s=so(this,g,t,n,l,h,u,L,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=so(this,a,t,n,l,h,u,v,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,R=S;M<R;M+=3){let L=M,x=M+1,y=M+2;s=so(this,g,t,n,l,h,u,L,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,S=m+1,M=m+2;s=so(this,a,t,n,l,h,u,v,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Hp(i,t,e,n,s,r,a,o){let c;if(t.side===xn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===es,o),c===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(io);return l<e.near||l>e.far?null:{distance:l,point:io.clone(),object:i}}function so(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ja),i.getVertexAttribute("position",c,$a),i.getVertexAttribute("position",l,Ka);let h=Hp(i,t,e,n,Ja,$a,Ka,Ou);if(h){let u=new P;or.getBarycoord(Ou,Ja,$a,Ka,u),s&&(i.getVertexAttribute("uv",o,ja),i.getVertexAttribute("uv",c,to),i.getVertexAttribute("uv",l,eo),h.uv=new pt().addScaledVector(ja,u.x).addScaledVector(to,u.y).addScaledVector(eo,u.z)),r&&(i.getVertexAttribute("uv1",o,ja),i.getVertexAttribute("uv1",c,to),i.getVertexAttribute("uv1",l,eo),h.uv1=new pt().addScaledVector(ja,u.x).addScaledVector(to,u.y).addScaledVector(eo,u.z)),a&&(i.getVertexAttribute("normal",o,Nu),i.getVertexAttribute("normal",c,Uu),i.getVertexAttribute("normal",l,Fu),h.normal=new P().addScaledVector(Nu,u.x).addScaledVector(Uu,u.y).addScaledVector(Fu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new P,materialIndex:0};or.getNormal(Ja,$a,Ka,f.normal),h.face=f,h.barycoord=u}return h}var $r=class extends wn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ve,h=Ve,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new de,Bu=new de,ro=[],zu=new wi,kp=new de,Ur=new Nt,Fr=new zi,di=class extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),zu.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Fr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Bu.multiplyMatrices(n,Js),Ur.matrixWorld=Bu,Ur.raycast(t,ro);for(let a=0,o=ro.length;a<o;a++){let c=ro[a];c.instanceId=r,c.object=this,e.push(c)}ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(s*this.count),s,this.count,al,Qn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ys=new zi,Gp=new pt(.5,.5),ao=new P,Ji=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],S=r[13],M=r[14],R=r[15];if(s[0].setComponents(l-a,d-h,g-p,R-v).normalize(),s[1].setComponents(l+a,d+h,g+p,R+v).normalize(),s[2].setComponents(l+o,d+u,g+_,R+S).normalize(),s[3].setComponents(l-o,d-u,g-_,R-S).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,g-m,R-M).normalize();else if(s[4].setComponents(l-c,d-f,g-m,R-M).normalize(),e===Yn)s[5].setComponents(l+c,d+f,g+m,R+M).normalize();else if(e===ir)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=Gp.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hu=new de,Qo=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Hu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Po=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ku=new de,Yc=new Jr,oo=new zi,lo=new P,Kr=class extends Ye{constructor(t=new Qe,e=new Po){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;ku.copy(s).invert(),Yc.copy(t.ray).applyMatrix4(ku);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,_=d;p<_;p++){let m=l.getX(p);lo.fromBufferAttribute(u,m),Gu(lo,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,_=d;p<_;p++)lo.fromBufferAttribute(u,p),Gu(lo,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gu(i,t,e,n,s,r,a){let o=Yc.distanceSqToPoint(i);if(o<e){let c=new P;Yc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jr=class extends wn{constructor(t=[],e=Gi,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ms=class extends wn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends wn{constructor(t,e,n=mi,s,r,a,o=Ve,c=Ve,l,h=bi,u=1){if(h!==bi&&h!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends Hi{constructor(t,e=mi,n=Gi,s,r,a=Ve,o=Ve,c,l=bi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rn=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function p(_,m,g,v,S,M,R,L,x,y,A){let w=M/x,I=R/y,U=M/2,T=R/2,Q=L/2,B=x+1,V=y+1,z=0,W=0,H=new P;for(let X=0;X<V;X++){let st=X*I-T;for(let ht=0;ht<B;ht++){let yt=ht*w-U;H[_]=yt*v,H[m]=st*S,H[g]=Q,l.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[g]=L>0?1:-1,h.push(H.x,H.y,H.z),u.push(ht/x),u.push(1-X/y),z+=1}}for(let X=0;X<y;X++)for(let st=0;st<x;st++){let ht=f+st+B*X,yt=f+st+B*(X+1),F=f+(st+1)+B*(X+1),O=f+(st+1)+B*X;c.push(ht,yt,O),c.push(yt,F,O),W+=6}o.addGroup(d,W,A),d+=W,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ze=class i extends Qe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,_=s+1,m=new P,g=new P;for(let v=0;v<=p;v++){let S=0,M=0,R=0,L=0;if(v<=n){let A=v/n,w=A*Math.PI/2;M=-h-t*Math.cos(w),R=t*Math.sin(w),L=-t*Math.cos(w),S=A*u}else if(v<=n+r){let A=(v-n)/r;M=-h+A*e,R=t,L=0,S=u+A*f}else{let A=(v-n-r)/n,w=A*Math.PI/2;M=h+t*Math.sin(w),R=t*Math.cos(w),L=t*Math.sin(w),S=u+f+A*u}let x=Math.max(0,Math.min(1,S/d)),y=0;v===0?y=-.5/s:v===p&&(y=.5/s);for(let A=0;A<=s;A++){let w=A/s,I=w*Math.PI*2,U=Math.sin(I),T=Math.cos(I);g.x=-R*T,g.y=M,g.z=R*U,o.push(g.x,g.y,g.z),m.set(-R*T,L,R*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+y,x)}if(v>0){let A=(v-1)*_;for(let w=0;w<s;w++){let I=A+w,U=A+w+1,T=v*_+w,Q=v*_+w+1;a.push(I,U,T),a.push(U,Q,T)}}}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$i=class i extends Qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new P,h=new pt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gn=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function v(){let M=new P,R=new P,L=0,x=(e-t)/n;for(let y=0;y<=r;y++){let A=[],w=y/r,I=w*(e-t)+t;for(let U=0;U<=s;U++){let T=U/s,Q=T*c+o,B=Math.sin(Q),V=Math.cos(Q);R.x=I*B,R.y=-w*n+m,R.z=I*V,u.push(R.x,R.y,R.z),M.set(B,x,V).normalize(),f.push(M.x,M.y,M.z),d.push(T,1-w),A.push(p++)}_.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let w=_[A][y],I=_[A+1][y],U=_[A+1][y+1],T=_[A][y+1];(t>0||A!==0)&&(h.push(w,I,T),L+=3),(e>0||A!==r-1)&&(h.push(I,U,T),L+=3)}l.addGroup(g,L,0),g+=L}function S(M){let R=p,L=new pt,x=new P,y=0,A=M===!0?t:e,w=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),p++;let I=p;for(let U=0;U<=s;U++){let Q=U/s*c+o,B=Math.cos(Q),V=Math.sin(Q);x.x=A*V,x.y=m*w,x.z=A*B,u.push(x.x,x.y,x.z),f.push(0,w,0),L.x=B*.5+.5,L.y=V*.5*w+.5,d.push(L.x,L.y),p++}for(let U=0;U<s;U++){let T=R+U,Q=I+U;M===!0?h.push(Q,Q+1,T):h.push(Q+1,Q,T),y+=3}l.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jn=class i extends gn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Io=class i extends Qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new P,M=new P,R=new P;for(let L=0;L<e.length;L+=3)d(e[L+0],S),d(e[L+1],M),d(e[L+2],R),c(S,M,R,v)}function c(v,S,M,R){let L=R+1,x=[];for(let y=0;y<=L;y++){x[y]=[];let A=v.clone().lerp(M,y/L),w=S.clone().lerp(M,y/L),I=L-y;for(let U=0;U<=I;U++)U===0&&y===L?x[y][U]=A:x[y][U]=A.clone().lerp(w,U/I)}for(let y=0;y<L;y++)for(let A=0;A<2*(L-y)-1;A++){let w=Math.floor(A/2);A%2===0?(f(x[y][w+1]),f(x[y+1][w]),f(x[y][w])):(f(x[y][w+1]),f(x[y+1][w+1]),f(x[y+1][w]))}}function l(v){let S=new P;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new P;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=m(v)/2/Math.PI+.5,R=g(v)/Math.PI+.5;a.push(M,1-R)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],R=a[v+4],L=Math.max(S,M,R),x=Math.min(S,M,R);L>.9&&x<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,S){let M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function p(){let v=new P,S=new P,M=new P,R=new P,L=new pt,x=new pt,y=new pt;for(let A=0,w=0;A<r.length;A+=9,w+=6){v.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),L.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),y.set(a[w+4],a[w+5]),R.copy(v).add(S).add(M).divideScalar(3);let I=m(R);_(L,w+0,v,I),_(x,w+2,S,I),_(y,w+4,M,I)}}function _(v,S,M,R){R<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new pt:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],a=[],o=new P,c=new de;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Do=class extends fr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Vu=new P,Wu=new P,zc=new wh,Hc=new wh,kc=new wh,dr=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Wu.subVectors(s[0],s[1]).add(s[0]),l=Wu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),zc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,_,m),Hc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,_,m),kc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Hc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),kc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(zc.calc(c),Hc.calc(c),kc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Vp(i,t){let e=1-i;return e*e*t}function Wp(i,t){return 2*(1-i)*i*t}function Xp(i,t){return i*i*t}function Br(i,t,e,n){return Vp(i,t)+Wp(i,e)+Xp(i,n)}function qp(i,t){let e=1-i;return e*e*e*t}function Yp(i,t){let e=1-i;return 3*e*e*i*t}function Zp(i,t){return 3*(1-i)*i*i*t}function Jp(i,t){return i*i*i*t}function zr(i,t,e,n,s){return qp(i,t)+Yp(i,e)+Zp(i,n)+Jp(i,s)}var na=class extends zn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zr(t,s.x,r.x,a.x,o.x),zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends zn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zr(t,s.x,r.x,a.x,o.x),zr(t,s.y,r.y,a.y,o.y),zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends zn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends zn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends zn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Br(t,s.x,r.x,a.x),Br(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ss=class extends zn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Br(t,s.x,r.x,a.x),Br(t,s.y,r.y,a.y),Br(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Xu(o,c.x,l.x,h.x,u.x),Xu(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Fo=Object.freeze({__proto__:null,ArcCurve:Do,CatmullRomCurve3:dr,CubicBezierCurve:na,CubicBezierCurve3:No,EllipseCurve:fr,LineCurve:ia,LineCurve3:Uo,QuadraticBezierCurve:sa,QuadraticBezierCurve3:Ss,SplineCurve:ra}),Oo=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ai=class extends Oo{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ia(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sa(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new na(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ra(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new fr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ze=class extends Ai{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ai().fromJSON(s))}return this}};function $p(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=n0(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return aa(r,a,e,o,c,l,0),a}function Wf(i,t,e,n,s){let r;if(s===d0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=qu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=qu(a/n|0,i[a],i[a+1],r);return r&&pr(r,r.next)&&(la(r),r=r.next),r}function Ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pr(e,e.next)||Ge(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function aa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&o0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?jp(i,n,s,r):Kp(i)){t.push(c.i,i.i,l.i),la(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=t0(Ls(i),t),aa(i,t,e,n,s,r,2)):a===2&&e0(i,t,e,n,s,r):aa(Ls(i),t,e,n,s,r,1);break}}}function Kp(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Or(s,o,r,c,a,l,p.x,p.y)&&Ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function jp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ge(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),p=Math.min(h,u,f),_=Math.max(o,c,l),m=Math.max(h,u,f),g=Zc(d,p,t,e,n),v=Zc(_,m,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=g&&M&&M.z<=v;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Or(o,h,c,u,l,f,S.x,S.y)&&Ge(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Or(o,h,c,u,l,f,M.x,M.y)&&Ge(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Or(o,h,c,u,l,f,S.x,S.y)&&Ge(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Or(o,h,c,u,l,f,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function t0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!pr(n,s)&&qf(n,e,e.next,s)&&oa(n,s)&&oa(s,n)&&(t.push(n.i,e.i,s.i),la(e),la(e.next),e=i=s),e=e.next}while(e!==i);return Ls(e)}function e0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&h0(a,o)){let c=Yf(a,o);a=Ls(a,a.next),c=Ls(c,c.next),aa(a,t,e,n,s,r,0),aa(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function n0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Wf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(c0(l))}s.sort(i0);for(let r=0;r<s.length;r++)e=s0(s[r],e);return e}function i0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function s0(i,t){let e=r0(i,t);if(!e)return t;let n=Yf(e,i);return Ls(n,n.next),Ls(e,e.next)}function r0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(pr(i,e))return e;do{if(pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Xf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);oa(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&a0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function a0(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function o0(i,t,e,n){let s=i;do s.z===0&&(s.z=Zc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,l0(s)}function l0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Zc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function c0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Or(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Xf(i,t,e,n,s,r,a,o)}function h0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!u0(i,t)&&(oa(i,t)&&oa(t,i)&&f0(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||pr(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pr(i,t){return i.x===t.x&&i.y===t.y}function qf(i,t,e,n){let s=ho(Ge(i,t,e)),r=ho(Ge(i,t,n)),a=ho(Ge(e,n,i)),o=ho(Ge(e,n,t));return!!(s!==r&&a!==o||s===0&&co(i,e,t)||r===0&&co(i,n,t)||a===0&&co(e,i,n)||o===0&&co(e,t,n))}function co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ho(i){return i>0?1:i<0?-1:0}function u0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oa(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function f0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yf(i,t){let e=Jc(i.i,i.x,i.y),n=Jc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qu(i,t,e,n){let s=Jc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function d0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $c=class{static triangulate(t,e,n=2){return $p(t,e,n)}},ui=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yu(t),Zu(n,t);let a=t.length;e.forEach(Yu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Zu(n,e[c]);let o=$c.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Cn=class i extends Qe{constructor(t=new Ze([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:p0,S,M=!1,R,L,x,y;if(g){S=g.getSpacedPoints(h),M=!0,f=!1;let G=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,G),L=new P,x=new P,y=new P}f||(m=0,d=0,p=0,_=0);let A=o.extractPoints(l),w=A.shape,I=A.holes;!ui.isClockWise(w)&&(w=w.reverse());for(let G=0,rt=I.length;G<rt;G++){let at=I[G];ui.isClockWise(at)&&(I[G]=at.reverse())}function T(G){let at=10000000000000001e-36,ot=G[0];for(let $=1;$<=G.length;$++){let At=$%G.length,Rt=G[At],qt=Rt.x-ot.x,Lt=Rt.y-ot.y,Bt=qt*qt+Lt*Lt,D=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(ot.x),Math.abs(ot.y)),ue=at*D*D;if(Bt<=ue){G.splice(At,1),$--;continue}ot=Rt}}T(w),I.forEach(T);let Q=I.length,B=w;for(let G=0;G<Q;G++){let rt=I[G];w=w.concat(rt)}function V(G,rt,at){return rt||$t("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(rt,at)}let z=w.length;function W(G,rt,at){let ot,$,At,Rt=G.x-rt.x,qt=G.y-rt.y,Lt=at.x-G.x,Bt=at.y-G.y,D=Rt*Rt+qt*qt,ue=Rt*Bt-qt*Lt;if(Math.abs(ue)>Number.EPSILON){let re=Math.sqrt(D),be=Math.sqrt(Lt*Lt+Bt*Bt),Tt=rt.x-qt/re,Xe=rt.y+Rt/re,Jt=at.x-Bt/be,ne=at.y+Lt/be,C=((Jt-Tt)*Bt-(ne-Xe)*Lt)/(Rt*Bt-qt*Lt);ot=Tt+Rt*C-G.x,$=Xe+qt*C-G.y;let E=ot*ot+$*$;if(E<=2)return new pt(ot,$);At=Math.sqrt(E/2)}else{let re=!1;Rt>Number.EPSILON?Lt>Number.EPSILON&&(re=!0):Rt<-Number.EPSILON?Lt<-Number.EPSILON&&(re=!0):Math.sign(qt)===Math.sign(Bt)&&(re=!0),re?(ot=-qt,$=Rt,At=Math.sqrt(D)):(ot=Rt,$=qt,At=Math.sqrt(D/2))}return new pt(ot/At,$/At)}let H=[];for(let G=0,rt=B.length,at=rt-1,ot=G+1;G<rt;G++,at++,ot++)at===rt&&(at=0),ot===rt&&(ot=0),H[G]=W(B[G],B[at],B[ot]);let X=[],st,ht=H.concat();for(let G=0,rt=Q;G<rt;G++){let at=I[G];st=[];for(let ot=0,$=at.length,At=$-1,Rt=ot+1;ot<$;ot++,At++,Rt++)At===$&&(At=0),Rt===$&&(Rt=0),st[ot]=W(at[ot],at[At],at[Rt]);X.push(st),ht=ht.concat(st)}let yt;if(m===0)yt=ui.triangulateShape(B,I);else{let G=[],rt=[];for(let at=0;at<m;at++){let ot=at/m,$=d*Math.cos(ot*Math.PI/2),At=p*Math.sin(ot*Math.PI/2)+_;for(let Rt=0,qt=B.length;Rt<qt;Rt++){let Lt=V(B[Rt],H[Rt],At);dt(Lt.x,Lt.y,-$),ot===0&&G.push(Lt)}for(let Rt=0,qt=Q;Rt<qt;Rt++){let Lt=I[Rt];st=X[Rt];let Bt=[];for(let D=0,ue=Lt.length;D<ue;D++){let re=V(Lt[D],st[D],At);dt(re.x,re.y,-$),ot===0&&Bt.push(re)}ot===0&&rt.push(Bt)}}yt=ui.triangulateShape(G,rt)}let F=yt.length,O=p+_;for(let G=0;G<z;G++){let rt=f?V(w[G],ht[G],O):w[G];M?(x.copy(R.normals[0]).multiplyScalar(rt.x),L.copy(R.binormals[0]).multiplyScalar(rt.y),y.copy(S[0]).add(x).add(L),dt(y.x,y.y,y.z)):dt(rt.x,rt.y,0)}for(let G=1;G<=h;G++)for(let rt=0;rt<z;rt++){let at=f?V(w[rt],ht[rt],O):w[rt];M?(x.copy(R.normals[G]).multiplyScalar(at.x),L.copy(R.binormals[G]).multiplyScalar(at.y),y.copy(S[G]).add(x).add(L),dt(y.x,y.y,y.z)):dt(at.x,at.y,u/h*G)}for(let G=m-1;G>=0;G--){let rt=G/m,at=d*Math.cos(rt*Math.PI/2),ot=p*Math.sin(rt*Math.PI/2)+_;for(let $=0,At=B.length;$<At;$++){let Rt=V(B[$],H[$],ot);dt(Rt.x,Rt.y,u+at)}for(let $=0,At=I.length;$<At;$++){let Rt=I[$];st=X[$];for(let qt=0,Lt=Rt.length;qt<Lt;qt++){let Bt=V(Rt[qt],st[qt],ot);M?dt(Bt.x,Bt.y+S[h-1].y,S[h-1].x+at):dt(Bt.x,Bt.y,u+at)}}}nt(),et();function nt(){let G=s.length/3;if(f){let rt=0,at=z*rt;for(let ot=0;ot<F;ot++){let $=yt[ot];bt($[2]+at,$[1]+at,$[0]+at)}rt=h+m*2,at=z*rt;for(let ot=0;ot<F;ot++){let $=yt[ot];bt($[0]+at,$[1]+at,$[2]+at)}}else{for(let rt=0;rt<F;rt++){let at=yt[rt];bt(at[2],at[1],at[0])}for(let rt=0;rt<F;rt++){let at=yt[rt];bt(at[0]+z*h,at[1]+z*h,at[2]+z*h)}}n.addGroup(G,s.length/3-G,0)}function et(){let G=s.length/3,rt=0;tt(B,rt),rt+=B.length;for(let at=0,ot=I.length;at<ot;at++){let $=I[at];tt($,rt),rt+=$.length}n.addGroup(G,s.length/3-G,1)}function tt(G,rt){let at=G.length;for(;--at>=0;){let ot=at,$=at-1;$<0&&($=G.length-1);for(let At=0,Rt=h+m*2;At<Rt;At++){let qt=z*At,Lt=z*(At+1),Bt=rt+ot+qt,D=rt+$+qt,ue=rt+$+Lt,re=rt+ot+Lt;vt(Bt,D,ue,re)}}}function dt(G,rt,at){c.push(G),c.push(rt),c.push(at)}function bt(G,rt,at){K(G),K(rt),K(at);let ot=s.length/3,$=v.generateTopUV(n,s,ot-3,ot-2,ot-1);Mt($[0]),Mt($[1]),Mt($[2])}function vt(G,rt,at,ot){K(G),K(rt),K(ot),K(rt),K(at),K(ot);let $=s.length/3,At=v.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);Mt(At[0]),Mt(At[1]),Mt(At[3]),Mt(At[1]),Mt(At[2]),Mt(At[3])}function K(G){s.push(c[G*3+0]),s.push(c[G*3+1]),s.push(c[G*3+2])}function Mt(G){r.push(G.x),r.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return m0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fo[s.type]().fromJSON(s)),new i(n,t.options)}},p0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,c),new pt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new pt(a,1-c),new pt(l,1-u),new pt(f,1-p),new pt(_,1-g)]:[new pt(o,1-c),new pt(h,1-u),new pt(d,1-p),new pt(m,1-g)]}};function m0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mr=class i extends Io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Es=class i extends Qe{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new P,f=new pt,d=new P,p=new P,_=new P,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=e;v++){let S=n+v*h*s,M=Math.sin(S),R=Math.cos(S);for(let L=0;L<=t.length-1;L++){u.x=t[L].x*M,u.y=t[L].y,u.z=t[L].x*R,a.push(u.x,u.y,u.z),f.x=v/e,f.y=L/(t.length-1),o.push(f.x,f.y);let x=c[3*L+0]*M,y=c[3*L+1],A=c[3*L+0]*R;l.push(x,y,A)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let M=S+v*t.length,R=M,L=M+t.length,x=M+t.length+1,y=M+1;r.push(R,L,y),r.push(x,y,L)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Pe=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let S=0;S<l;S++){let M=S*u-r;p.push(M,-v,0),_.push(0,0,1),m.push(S/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let S=v+l*g,M=v+l*(g+1),R=v+1+l*(g+1),L=v+1+l*g;d.push(S,M,L),d.push(M,R,L)}this.setIndex(d),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var pi=class i extends Qe{constructor(t=new Ze([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(a,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;ui.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];ui.isClockWise(v)===!0&&(p[m]=v.reverse())}let _=ui.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){let v=_[m],S=v[0]+u,M=v[1]+u,R=v[2]+u;n.push(S,M,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return g0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function g0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var xe=class i extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,f=new P,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,M=a+S*o,R=t*Math.cos(M),L=Math.sqrt(t*t-R*R),x=0;g===0&&a===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let A=y/e,w=s+A*r;u.x=-L*Math.cos(w),u.y=R,u.z=L*Math.sin(w),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(A+x,1-S),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=h[g][v+1],M=h[g][v],R=h[g+1][v],L=h[g+1][v+1];(g!==0||a>0)&&d.push(S,M,L),(g!==n-1||c<Math.PI)&&d.push(M,R,L)}this.setIndex(d),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var dn=class i extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new P,d=new P,p=new P;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),l.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,M=(s+1)*_+m;c.push(g,v,M),c.push(v,S,M)}this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var bs=class i extends Qe{constructor(t=new Ss(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new pt,h=new P,u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function _(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),v(),g()}function m(S){h=t.getPointAt(S/e,h);let M=a.normals[S],R=a.binormals[S];for(let L=0;L<=s;L++){let x=L/s*Math.PI*2,y=Math.sin(x),A=-Math.cos(x);c.x=A*M.x+y*R.x,c.y=A*M.y+y*R.y,c.z=A*M.z+y*R.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){let R=(s+1)*(S-1)+(M-1),L=(s+1)*S+(M-1),x=(s+1)*S+M,y=(s+1)*(S-1)+M;p.push(R,L,y),p.push(L,x,y)}}function v(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)l.x=S/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ki=class extends Zn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Xt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ju(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ju(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=Ps(i[e]);for(let s in n)t[s]=n[s]}return t}function Ju(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function x0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Zf={clone:Ps,merge:Ln},_0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ie=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=x0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bo=class extends Ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},We=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ca=class extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=el,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zo=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,o=2*e-n;break;case qc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xc:a=t,c=2*n-e;break;case qc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+v*a[l+R]+S*a[c+R]+M*a[u+R];return r}},Go=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Vo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wo=class extends Ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[l+p],m=a[c+p],g=d*f+p*2,v=u[g],S=u[g+1],M=t*f+p*2,R=h[M],L=h[M+1],x=M0(n,e,v,R,s);r[p]=Jf(x,_,S,L,m)}return r}};function Jf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function y0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function M0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Jf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=y0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),uo(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case go:e=this.InterpolantFactoryMethodSmooth;break;case Vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;uo(this.settings)&&($u(this.settings.inTangents,t),$u(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;uo(this.settings)&&(Ku(this.settings.inTangents,t),Ku(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){$t("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){$t("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Sp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){$t("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===go,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $u(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=To;var ji=class extends Hn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Hr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="color";var qo=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};qo.prototype.ValueTypeName="number";var Yo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)He.slerpFlat(r,0,a,l-o,a,l,c);return r}},ha=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Hn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Hr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$f=new Jo,$o=class{constructor(t){this.manager=t!==void 0?t:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ua=class extends gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gc=new de,ju=new P,tf=new P,fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fo=new P,po=new He,Si=new P,da=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fo,po,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fo,po,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,Si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new P,ef=new pt,nf=new pt,ge=class extends da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kc=class extends fa{constructor(){super(new ge(90,1,.5,500)),this.isPointLightShadow=!0}},Ri=class extends gr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ts=class extends da{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jc=class extends fa{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ma=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ks=-90,js=1,xr=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ge(Ks,js,t,e);s.layers=this.layers,this.add(s);let r=new ge(Ks,js,t,e);r.layers=this.layers,this.add(r);let a=new ge(Ks,js,t,e);a.layers=this.layers,this.add(a);let o=new ge(Ks,js,t,e);o.layers=this.layers,this.add(o);let c=new ge(Ks,js,t,e);c.layers=this.layers,this.add(c);let l=new ge(Ks,js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ko=class extends ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rh="\\[\\]\\.:\\/",S0=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",L0="[^"+Rh.replace("\\.","")+"]",E0=/((?:WC+[\/:])*)/.source.replace("WC",Ch),b0=/(WCOD+)?/.source.replace("WCOD",L0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),w0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),A0=new RegExp("^"+E0+b0+T0+w0+"$"),R0=["material","materials","bones","map"],mo=["__proto__","constructor","prototype"],th=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(t){let e=A0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(mo.includes(n)||mo.includes(e.objectIndex)||mo.includes(s)||mo.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=th;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r4=new Float32Array(1);var Uh=class Uh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Uh.prototype.isMatrix2=!0;var eh=Uh,sf=new pt,jo=class{constructor(t=new pt(1/0,1/0),e=new pt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=sf.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sf).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var ga=class{constructor(){this.type="ShapePath",this.color=new Xt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Ai,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(c,l){let h=!1,u=l.length;for(let f=0,d=u-1;f<u;d=f++){let p=l[f],_=l[d];p.y>c.y!=_.y>c.y&&c.x<(_.x-p.x)*(c.y-p.y)/(_.y-p.y)+p.x&&(h=!h)}return h}function e(c,l){let h=l.getCenter(new pt);if(t(h,c))return h;let u=h.y,f=[],d=c.length;for(let p=0;p<d;p++){let _=c[p],m=c[(p+1)%d];if(_.y>u!=m.y>u){let g=_.x+(u-_.y)*(m.x-_.x)/(m.y-_.y);f.push(g)}}return f.length>1&&(f.sort((p,_)=>p-_),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Kt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(c=>c!==0):(c=>(c&1)!==0),r=[];for(let c of this.subPaths){let l=c.getPoints();if(l.length<3)continue;let h=ui.area(l);if(h===0)continue;let u=new jo;for(let f=0;f<l.length;f++)u.expandByPoint(l[f]);r.push({subPath:c,points:l,boundingBox:u,interiorPoint:e(l,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((c,l)=>l.absArea-c.absArea);for(let c=0;c<r.length;c++){let l=r[c],h=0;for(let u=c-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(l.boundingBox)&&t(l.interiorPoint,f.points)){l.container=f.exclude?f.container:f,h=f.winding,l.winding+=h;break}}s(l.winding)===s(h)&&(l.exclude=!0)}for(let c of r)c.exclude||(c.role=c.container===null||c.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let c of r){if(c.exclude||c.role!=="outer")continue;let l=new Ze;l.curves=c.subPath.curves,a.push(l),o.set(c,l)}for(let c of r){if(c.exclude||c.role!=="hole")continue;let l=o.get(c.container);if(!l)continue;let h=new Ai;h.curves=c.subPath.curves,l.holes.push(h)}return a}};function Qh(i,t,e,n){let s=C0(n);switch(e){case yh:return i*t;case al:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case ss:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case Mh:return i*t*3/s.components*s.byteLength;case gi:return i*t*4/s.components*s.byteLength;case cl:return i*t*4/s.components*s.byteLength;case va:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:case dl:return Math.max(i,16)*Math.max(t,8)/4;case hl:case fl:return Math.max(i,8)*Math.max(t,8)/2;case pl:case ml:case xl:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gl:case La:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function C0(i){switch(i){case In:case gh:return{byteLength:1,components:1};case vr:case xh:case kn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case mi:case il:case Qn:return{byteLength:4,components:1};case _h:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function U0(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],m=f[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W0=`#ifdef USE_BATCHING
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
#endif`,X0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,$0=`#ifdef USE_BUMPMAP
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Am=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Dm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Nm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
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
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r1=`#ifdef USE_NORMALMAP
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
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M1=`float getShadowMask() {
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
}`,S1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,E1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,T1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
}`,V1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,J1=`#include <common>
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
}`,$1=`uniform vec3 diffuse;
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
}`,K1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,t2=`#define MATCAP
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
}`,e2=`#define MATCAP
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
}`,n2=`#define NORMAL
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
}`,i2=`#define NORMAL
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
}`,s2=`#define PHONG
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
}`,r2=`#define PHONG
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
}`,a2=`#define STANDARD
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
}`,o2=`#define STANDARD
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
}`,l2=`#define TOON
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
}`,c2=`#define TOON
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
}`,h2=`uniform float size;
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
}`,u2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,d2=`uniform vec3 color;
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
}`,p2=`uniform float rotation;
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
}`,m2=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:F0,alphahash_pars_fragment:O0,alphamap_fragment:B0,alphamap_pars_fragment:z0,alphatest_fragment:H0,alphatest_pars_fragment:k0,aomap_fragment:G0,aomap_pars_fragment:V0,batching_pars_vertex:W0,batching_vertex:X0,begin_vertex:q0,beginnormal_vertex:Y0,bsdfs:Z0,iridescence_fragment:J0,bumpmap_pars_fragment:$0,clipping_planes_fragment:K0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:am,defaultnormal_vertex:om,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:fm,colorspace_pars_fragment:dm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Am,envmap_vertex:_m,fog_vertex:vm,fog_pars_vertex:ym,fog_fragment:Mm,fog_pars_fragment:Sm,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Em,lights_lambert_fragment:bm,lights_lambert_pars_fragment:Tm,lights_pars_begin:wm,lights_toon_fragment:Rm,lights_toon_pars_fragment:Cm,lights_phong_fragment:Qm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Im,lights_physical_pars_fragment:Dm,lights_fragment_begin:Nm,lights_fragment_maps:Um,lights_fragment_end:Fm,lightprobes_pars_fragment:Om,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:km,map_fragment:Gm,map_pars_fragment:Vm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:Zm,morphcolor_vertex:Jm,morphnormal_vertex:$m,morphtarget_pars_vertex:Km,morphtarget_vertex:jm,normal_fragment_begin:t1,normal_fragment_maps:e1,normal_pars_fragment:n1,normal_pars_vertex:i1,normal_vertex:s1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:l1,iridescence_pars_fragment:c1,opaque_fragment:h1,packing:u1,premultiplied_alpha_fragment:f1,project_vertex:d1,dithering_fragment:p1,dithering_pars_fragment:m1,roughnessmap_fragment:g1,roughnessmap_pars_fragment:x1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:v1,shadowmap_vertex:y1,shadowmask_pars_fragment:M1,skinbase_vertex:S1,skinning_pars_vertex:L1,skinning_vertex:E1,skinnormal_vertex:b1,specularmap_fragment:T1,specularmap_pars_fragment:w1,tonemapping_fragment:A1,tonemapping_pars_fragment:R1,transmission_fragment:C1,transmission_pars_fragment:Q1,uv_pars_fragment:P1,uv_pars_vertex:I1,uv_vertex:D1,worldpos_vertex:N1,background_vert:U1,background_frag:F1,backgroundCube_vert:O1,backgroundCube_frag:B1,cube_vert:z1,cube_frag:H1,depth_vert:k1,depth_frag:G1,distance_vert:V1,distance_frag:W1,equirect_vert:X1,equirect_frag:q1,linedashed_vert:Y1,linedashed_frag:Z1,meshbasic_vert:J1,meshbasic_frag:$1,meshlambert_vert:K1,meshlambert_frag:j1,meshmatcap_vert:t2,meshmatcap_frag:e2,meshnormal_vert:n2,meshnormal_frag:i2,meshphong_vert:s2,meshphong_frag:r2,meshphysical_vert:a2,meshphysical_frag:o2,meshtoon_vert:l2,meshtoon_frag:c2,points_vert:h2,points_frag:u2,shadow_vert:f2,shadow_frag:d2,sprite_vert:p2,sprite_frag:m2},Aa=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:As});r.uniforms.tEquirect.value=e;let a=new Nt(s,r),o=e.minFilter;return e.minFilter===Cs&&(e.minFilter=mn),new xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Vl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Nt(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Gi||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wl(i,t,e){return new Aa(i,{minFilter:Cs,generateMipmaps:t,type:kn,colorSpace:kr,depthBuffer:e})}function Sr(i,t,e){return new Ie({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:xn,blending:As,depthTest:!1,depthWrite:!1})}function Kf(i){return Sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jf(i){return Sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var g2=256,td=256,x2=512,Bh=class{constructor(t){this._cubeMapGenerator=new Vl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(zl(6/r),16),g2),o=Math.min(2*a,td),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wl(a,!1,!1),n.texture.minFilter=mn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=_2());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gi||t.mapping===is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(zl(s),td),x2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function _2(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ot={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Ii={basic:{uniforms:Ln([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Ln([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Ln([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Ln([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Ln([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Xt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Ln([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Ln([Ot.points,Ot.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Ln([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Ln([Ot.common,Ot.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Ln([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Ln([Ot.sprite,Ot.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Ln([Ot.common,Ot.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Ln([Ot.lights,Ot.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ii.physical={uniforms:Ln([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var kl={r:0,b:0,g:0},v2=new de,yd=new ie;yd.set(-1,0,0,0,1,0,0,0,1);function y2(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function _(R){let L=R.isScene===!0?R.background:null;if(L&&L.isTexture){let x=L.mapping;(x===Gi||x===is||x===xa||x===_a)&&R.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=m(R):L=t.get(L)}return L}function m(R){let L=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let y=R.backgroundBlurriness;if(x.texture!==L||x.version!==L.pmremVersion||x.blurriness!==y){let A=L.image;if(!(A&&(L.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Bh(i)),x.renderTarget=p.fromTexture(L,y,x.renderTarget),x.texture!==L&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),L.addEventListener("dispose",x.onTextureDispose),x.texture=L),x.version=L.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(R){let L=!1,x=_(R);x===null?S(a,o):x&&x.isColor&&(S(x,1),L=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,L){let x=_(L);x&&x.isCubeTexture?(l===void 0&&(l=new Nt(new Rn(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:Ps(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(v2.makeRotationFromEuler(L.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yd),l.material.toneMapped=me.getTransfer(x.colorSpace)!==Ee,(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Nt(new Pe(2,2),new Ie({name:"BackgroundMaterial",uniforms:Ps(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.toneMapped=me.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function S(R,L){R.getRGB(kl,Ah(i)),e.buffers.color.setClear(kl.r,kl.g,kl.b,L,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,L=1){a.set(R),o=L,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:g,addToRenderList:v,dispose:M}}function M2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,U,T,Q,B){let V=!1,z=u(I,Q,T,U);r!==z&&(r=z,l(r.object)),V=d(I,Q,T,B),V&&p(I,Q,T,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(I,U,T,Q),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,U,T,Q){let B=Q.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let z=I.isInstancedMesh===!0?I.id:0,W=V[z];W===void 0&&(W={},V[z]=W);let H=W[T.id];H===void 0&&(H={},W[T.id]=H);let X=H[B];return X===void 0&&(X=f(c()),H[B]=X),X}function f(I){let U=[],T=[],Q=[];for(let B=0;B<e;B++)U[B]=0,T[B]=0,Q[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:T,attributeDivisors:Q,object:I,attributes:{},index:null}}function d(I,U,T,Q){let B=r.attributes,V=U.attributes,z=0,W=T.getAttributes();for(let H in W)if(W[H].location>=0){let st=B[H],ht=V[H];if(ht===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),st===void 0||st.attribute!==ht||ht&&st.data!==ht.data)return!0;z++}return r.attributesNum!==z||r.index!==Q}function p(I,U,T,Q){let B={},V=U.attributes,z=0,W=T.getAttributes();for(let H in W)if(W[H].location>=0){let st=V[H];st===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(st=I.instanceColor));let ht={};ht.attribute=st,st&&st.data&&(ht.data=st.data),B[H]=ht,z++}r.attributes=B,r.attributesNum=z,r.index=Q}function _(){let I=r.newAttributes;for(let U=0,T=I.length;U<T;U++)I[U]=0}function m(I){g(I,0)}function g(I,U){let T=r.newAttributes,Q=r.enabledAttributes,B=r.attributeDivisors;T[I]=1,Q[I]===0&&(i.enableVertexAttribArray(I),Q[I]=1),B[I]!==U&&(i.vertexAttribDivisor(I,U),B[I]=U)}function v(){let I=r.newAttributes,U=r.enabledAttributes;for(let T=0,Q=U.length;T<Q;T++)U[T]!==I[T]&&(i.disableVertexAttribArray(T),U[T]=0)}function S(I,U,T,Q,B,V,z){z===!0?i.vertexAttribIPointer(I,U,T,B,V):i.vertexAttribPointer(I,U,T,Q,B,V)}function M(I,U,T,Q){_();let B=Q.attributes,V=T.getAttributes(),z=U.defaultAttributeValues;for(let W in V){let H=V[W];if(H.location>=0){let X=B[W];if(X===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let st=X.normalized,ht=X.itemSize,yt=t.get(X);if(yt===void 0)continue;let F=yt.buffer,O=yt.type,nt=yt.bytesPerElement,et=O===i.INT||O===i.UNSIGNED_INT||X.gpuType===il;if(X.isInterleavedBufferAttribute){let tt=X.data,dt=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,bt=X.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let vt=0;vt<H.locationSize;vt++)g(H.location+vt,tt.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<H.locationSize;vt++)m(H.location+vt);i.bindBuffer(i.ARRAY_BUFFER,F);for(let vt=0;vt<H.locationSize;vt++)S(H.location+vt,ht/H.locationSize,O,st,dt*nt,(bt+ht/H.locationSize*vt)*nt,et)}else{if(X.isInstancedBufferAttribute){for(let tt=0;tt<H.locationSize;tt++)g(H.location+tt,X.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let tt=0;tt<H.locationSize;tt++)m(H.location+tt);i.bindBuffer(i.ARRAY_BUFFER,F);for(let tt=0;tt<H.locationSize;tt++)S(H.location+tt,ht/H.locationSize,O,st,ht*nt,ht/H.locationSize*tt*nt,et)}}else if(z!==void 0){let st=z[W];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(H.location,st);break;case 3:i.vertexAttrib3fv(H.location,st);break;case 4:i.vertexAttrib4fv(H.location,st);break;default:i.vertexAttrib1fv(H.location,st)}}}}v()}function R(){A();for(let I in n){let U=n[I];for(let T in U){let Q=U[T];for(let B in Q){let V=Q[B];for(let z in V)h(V[z].object),delete V[z];delete Q[B]}}delete n[I]}}function L(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let T in U){let Q=U[T];for(let B in Q){let V=Q[B];for(let z in V)h(V[z].object),delete V[z];delete Q[B]}}delete n[I.id]}function x(I){for(let U in n){let T=n[U];for(let Q in T){let B=T[Q];if(B[I.id]===void 0)continue;let V=B[I.id];for(let z in V)h(V[z].object),delete V[z];delete B[I.id]}}}function y(I){for(let U in n){let T=n[U],Q=I.isInstancedMesh===!0?I.id:0,B=T[Q];if(B!==void 0){for(let V in B){let z=B[V];for(let W in z)h(z[W].object),delete z[W];delete B[V]}delete T[Q],Object.keys(T).length===0&&delete n[U]}}}function A(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:L,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function S2(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function L2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==gi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==In&&x!==Qn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:R,samples:L}}function E2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new hi,o=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,S=v*4,M=g.clippingState||null;c.value=M,M=h(p,f,S,d);for(let R=0;R!==S;++R)M[R]=e[R];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=d;S!==_;++S,M+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var ed=256,b2=3,T2=20,Md=256,Sd=16,w2=3,A2=new P,R2=new Xt,Mr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=A2}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(R2));let m=new xr(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ed,zl(t))}_fromTexture(t,e){t.mapping===Gi||t.mapping===is?this._setSize(t.image.length===0?ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wl(t,!1,!1),n=Math.log2(t)-b2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C2(),this._integrationMaterial=Q2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-w2)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Md*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function C2(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Md}u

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
	`)}function Q2(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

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
	`)}function P2(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T2}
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
	`)}function I2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===xa||d===_a)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Aa(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",l),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===xa||d===_a,_=d===Gi||d===is;if(p||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Mr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new Mr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===xa?f.mapping=Gi:d===_a&&(f.mapping=is),f}function c(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function D2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ei("WebGLRenderer: "+n+" extension not supported."),s}}}function N2(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,S=m.count>=65535?cr:lr,M=new S(Math.ceil(v/3)*6,1),R=M.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,A=0;y<v;y+=3){let w=x[y+0],I=x[y+1],U=x[y+2];R[A++]=w,R[A++]=I,R[A++]=I,R[A++]=U,R[A++]=U,R[A++]=w}}else{g=m.version;for(let x=0,y=0;x<v;x+=3){let A=x+0,w=x+1,I=x+2;R[y++]=A,R[y++]=w,R[y++]=w,R[y++]=I,R[y++]=I,R[y++]=A}}M.version=g;let L=r.get(p);L&&t.remove(L),r.set(p,M)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function U2(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function F2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function O2(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let A=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let L=new Float32Array(M*R*4*u),x=new Xr(L,M,R,u);x.type=Qn,x.needsUpdate=!0;let y=S*4;for(let w=0;w<u;w++){let I=m[w],U=g[w],T=v[w],Q=M*R*4*w;for(let B=0;B<I.count;B++){let V=B*y;d===!0&&(s.fromBufferAttribute(I,B),L[Q+V+0]=s.x,L[Q+V+1]=s.y,L[Q+V+2]=s.z,L[Q+V+3]=0),p===!0&&(s.fromBufferAttribute(U,B),L[Q+V+4]=s.x,L[Q+V+5]=s.y,L[Q+V+6]=s.z,L[Q+V+7]=0),_===!0&&(s.fromBufferAttribute(T,B),L[Q+V+8]=s.x,L[Q+V+9]=s.y,L[Q+V+10]=s.z,L[Q+V+11]=T.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new pt(M,R)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function B2(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var z2={[oh]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[fh]:"AGX_TONE_MAPPING",[dh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function H2(i,t,e,n,s,r){let a=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Qe;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let u=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Nt(h,u),d=new Ts(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,S=[],M=!1,R=performance.now();this.setSize=function(L,x){a.setSize(L,x),o!==null&&o.setSize(L,x),c!==null&&c.setSize(L,x);for(let y=0;y<S.length;y++){let A=S[y];A.setSize&&A.setSize(L,x)}},this.setEffects=function(L){S=L,M=S.length>0&&S[0].isRenderPass===!0;let x=a.width,y=a.height;S.length>0&&o===null&&(o=new An(x,y,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new An(x,y,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(w=>w.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&l===null&&(l=new Hi(x,y),r===!0&&(l.format=Qi,l.type=Qs)),a.dispose(),a.depthTexture=A?l:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let w=0;w<S.length;w++){let I=S[w];I.setSize&&I.setSize(x,y),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(L,x){if(m||L.toneMapping===$n&&S.length===0)return!1;if(v=x,x!==null){let y=x.width,A=x.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return M===!1&&L.setRenderTarget(a),g=L.toneMapping,L.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(L){L.toneMapping=g,m=!0;let x=performance.now(),y=(x-R)/1e3;R=x;let A=a,w=o;for(let I=0;I<S.length;I++){let U=S[I];U.enabled!==!1&&(U.render(L,w,A,y),U.needsSwap!==!1&&(A=w,w=w===o?c:o))}if(p!==L.outputColorSpace||_!==L.toneMapping){p=L.outputColorSpace,_=L.toneMapping,u.defines={},me.getTransfer(p)===Ee&&(u.defines.SRGB_TRANSFER="");let I=z2[_];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,L.setRenderTarget(v),L.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ld=new wn,Ed=new Hi(1,1),bd=new ta(1),Td=new Xr,wd=new Co,Ad=new jr,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function Lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ql(i,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function V2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function W2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function X2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),cn(e,n)}}function q2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),cn(e,n)}}function Y2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),cn(e,n)}}function Z2(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function $2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function K2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function j2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function e3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function n3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function Yl(i){return i.version===0&&(i.compareFunction=Eh,i.needsUpdate=!0),i}function i3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yl(Ed):r=Ld,e.setTexture2D(t||r,s)}function s3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wd,s)}function r3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yl(bd):r=Ad,e.setTextureCube(t||r,s)}function a3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Td,s)}function o3(i){switch(i){case 5126:return k2;case 35664:return G2;case 35665:return V2;case 35666:return W2;case 35674:return X2;case 35675:return q2;case 35676:return Y2;case 5124:case 35670:return Z2;case 35667:case 35671:return J2;case 35668:case 35672:return $2;case 35669:case 35673:return K2;case 5125:return j2;case 36294:return t3;case 36295:return e3;case 36296:return n3;case 35678:case 36198:case 36298:case 36306:case 35682:return i3;case 35679:case 36299:case 36307:return s3;case 35680:case 36300:case 36308:case 36293:return r3;case 36289:case 36303:case 36311:case 36292:return a3}}function l3(i,t){i.uniform1fv(this.addr,t)}function c3(i,t){let e=Lr(t,this.size,2);i.uniform2fv(this.addr,e)}function h3(i,t){let e=Lr(t,this.size,3);i.uniform3fv(this.addr,e)}function u3(i,t){let e=Lr(t,this.size,4);i.uniform4fv(this.addr,e)}function f3(i,t){let e=Lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function d3(i,t){let e=Lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p3(i,t){let e=Lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m3(i,t){i.uniform1iv(this.addr,t)}function g3(i,t){i.uniform2iv(this.addr,t)}function x3(i,t){i.uniform3iv(this.addr,t)}function _3(i,t){i.uniform4iv(this.addr,t)}function v3(i,t){i.uniform1uiv(this.addr,t)}function y3(i,t){i.uniform2uiv(this.addr,t)}function M3(i,t){i.uniform3uiv(this.addr,t)}function S3(i,t){i.uniform4uiv(this.addr,t)}function L3(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yl(Ed):a=Ld;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function E3(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wd,r[a])}function b3(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yl(bd):a=Ad;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function T3(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Td,r[a])}function w3(i){switch(i){case 5126:return l3;case 35664:return c3;case 35665:return h3;case 35666:return u3;case 35674:return f3;case 35675:return d3;case 35676:return p3;case 5124:case 35670:return m3;case 35667:case 35671:return g3;case 35668:case 35672:return x3;case 35669:case 35673:return _3;case 5125:return v3;case 36294:return y3;case 36295:return M3;case 36296:return S3;case 35678:case 36198:case 36298:case 36306:case 35682:return L3;case 35679:case 36299:case 36307:return E3;case 35680:case 36300:case 36308:case 36293:return b3;case 36289:case 36303:case 36311:case 36292:return T3}}var zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o3(e.type)}},Hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w3(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function A3(i,t,e){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),a=Fh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){od(e,l===void 0?new zh(o,i,t):new Hh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new kh(o),od(e,u)),e=u}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);A3(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var R3=37297,C3=0;function Q3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var cd=new ie;function P3(i){me._getMatrix(cd,me.workingColorSpace,i);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Q3(i.getShaderSource(t),o)}else return r}function I3(i,t){let e=P3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var D3={[oh]:"Linear",[lh]:"Reinhard",[ch]:"Cineon",[hh]:"ACESFilmic",[fh]:"AgX",[dh]:"Neutral",[uh]:"Custom"};function N3(i,t){let e=D3[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gl=new P;function U3(){me.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function O3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function wa(i){return i!==""}function ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(i){return i.replace(z3,H3)}function H3(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gh(e)}var k3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(i){return i.replace(k3,G3)}function G3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var V3={[ws]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function W3(i){return V3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var X3={[is]:"ENVMAP_MODE_REFRACTION"};function q3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":X3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Y3={[el]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function Z3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Y3[i.combine]||"ENVMAP_BLENDING_NONE"}function J3(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=W3(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=q3(e),u=Z3(e),f=F3(e),d=O3(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(wa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(wa).join(`
`),m.length>0&&(m+=`
`)):(_=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),m=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?le.tonemapping_pars_fragment:"",e.toneMapping!==$n?N3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,I3("linearToOutputTexel",e.outputColorSpace),U3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wa).join(`
`)),a=Gh(a),a=ud(a,e),a=fd(a,e),o=Gh(o),o=ud(o,e),o=fd(o,e),a=dd(a),o=dd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,S=g+m+o,M=ld(s,s.VERTEX_SHADER,v),R=ld(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function L(w){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",T=s.getShaderInfoLog(R)||"",Q=I.trim(),B=U.trim(),V=T.trim(),z=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,R);else{let H=hd(s,M,"vertex"),X=hd(s,R,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+Q+`
`+H+`
`+X)}else Q!==""?Kt("WebGLProgram: Program Info Log:",Q):(B===""||V==="")&&(W=!1);W&&(w.diagnostics={runnable:z,programLog:Q,vertexShader:{log:B,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(M),s.deleteShader(R),x=new yr(s,p),y=B3(s,p)}let x;this.getUniforms=function(){return x===void 0&&L(this),x};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,R3)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C3++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=R,this}var $3=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wh(t),e.set(t,n)),n}},Wh=class{constructor(t){this.id=$3++,this.code=t,this.usedTimes=0}};function K3(i){return i===ss||i===La||i===Ea}function j3(i,t,e,n,s,r){let a=new qr,o=new Vh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,y,A,w,I,U){let T=w.fog,Q=I.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||B,V),W=f[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&Kt("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let X=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,st=X!==void 0?X.length:0,ht=0;Q.morphAttributes.position!==void 0&&(ht=1),Q.morphAttributes.normal!==void 0&&(ht=2),Q.morphAttributes.color!==void 0&&(ht=3);let yt,F,O,nt;if(W){let Ft=Ii[W];yt=Ft.vertexShader,F=Ft.fragmentShader}else{yt=x.vertexShader,F=x.fragmentShader;let Ft=o.getVertexShaderStage(x),oe=o.getFragmentShaderStage(x);o.update(x,Ft,oe),O=Ft.id,nt=oe.id}let et=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),dt=I.isInstancedMesh===!0,bt=I.isBatchedMesh===!0,vt=!!x.map,K=!!x.matcap,Mt=!!z,G=Mt&&z.isPMREMTexture===!0,rt=!!x.aoMap,at=!!x.lightMap,ot=!!x.bumpMap&&x.wireframe===!1,$=!!x.normalMap,At=!!x.displacementMap,Rt=!!x.emissiveMap,qt=!!x.metalnessMap,Lt=!!x.roughnessMap,Bt=x.anisotropy>0,D=x.clearcoat>0,ue=x.diffuseRoughness>0,re=x.dispersion>0,be=x.retroreflectivity>0,Tt=x.iridescence>0,Xe=x.sheen>0,Jt=x.transmission>0,ne=Bt&&!!x.anisotropyMap,C=D&&!!x.clearcoatMap,E=D&&!!x.clearcoatNormalMap,Y=D&&!!x.clearcoatRoughnessMap,gt=ue&&!!x.diffuseRoughnessMap,ut=Tt&&!!x.iridescenceMap,wt=Tt&&!!x.iridescenceThicknessMap,Qt=Xe&&!!x.sheenColorMap,lt=Xe&&!!x.sheenRoughnessMap,ct=!!x.specularMap,Ct=!!x.specularColorMap,Ht=!!x.specularIntensityMap,N=Jt&&!!x.transmissionMap,it=Jt&&!!x.thicknessMap,xt=!!x.gradientMap,Et=!!x.alphaMap,Dt=x.alphaTest>0,Ut=!!x.alphaHash,jt=!!x.extensions,_t=$n;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(_t=i.toneMapping);let ae=G?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Wt={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:yt,fragmentShader:F,defines:x.defines,customVertexShaderID:O,customFragmentShaderID:nt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:bt,batchingColor:bt&&I._colorsTexture!==null,instancing:dt,instancingColor:dt&&I.instanceColor!==null,instancingMorph:dt&&I.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:vt,matcap:K,envMap:Mt,envMapMode:Mt&&z.mapping,envMapPMREM:G,envMapMaxLod:G?ae.length-1:null,envMapSize:G?ae[0].width:null,aoMap:rt,lightMap:at,bumpMap:ot,normalMap:$,displacementMap:At,emissiveMap:Rt,normalMapObjectSpace:$&&x.normalMapType===Cf,normalMapTangentSpace:$&&x.normalMapType===ba,packedNormalMap:$&&x.normalMapType===ba&&K3(x.normalMap.format),metalnessMap:qt,roughnessMap:Lt,anisotropy:Bt,anisotropyMap:ne,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:ue,diffuseRoughnessMap:gt,dispersion:re,retroreflection:be,iridescence:Tt,iridescenceMap:ut,iridescenceThicknessMap:wt,sheen:Xe,sheenColorMap:Qt,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:Ct,specularIntensityMap:Ht,transmission:Jt,transmissionMap:N,thicknessMap:it,gradientMap:xt,opaque:x.transparent===!1&&x.blending===ns&&x.alphaToCoverage===!1,alphaMap:Et,alphaTest:Dt,alphaHash:Ut,combine:x.combine,mapUv:vt&&d(x.map.channel),aoMapUv:rt&&d(x.aoMap.channel),lightMapUv:at&&d(x.lightMap.channel),bumpMapUv:ot&&d(x.bumpMap.channel),normalMapUv:$&&d(x.normalMap.channel),displacementMapUv:At&&d(x.displacementMap.channel),emissiveMapUv:Rt&&d(x.emissiveMap.channel),metalnessMapUv:qt&&d(x.metalnessMap.channel),roughnessMapUv:Lt&&d(x.roughnessMap.channel),anisotropyMapUv:ne&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:lt&&d(x.sheenRoughnessMap.channel),specularMapUv:ct&&d(x.specularMap.channel),specularColorMapUv:Ct&&d(x.specularColorMap.channel),specularIntensityMapUv:Ht&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:it&&d(x.thicknessMap.channel),alphaMapUv:Et&&d(x.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&($||Bt),vertexNormals:!!Q.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!Q.attributes.uv&&(vt||Et),fog:!!T,useFog:x.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Q.attributes.normal===void 0&&$===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:tt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ht,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:vt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:Rt&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ne,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&x.extensions.multiDraw===!0||bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)y.push(A),y.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=f[x.type],A;if(y){let w=Ii[y];A=Zf.clone(w.uniforms)}else A=x.uniforms;return A}function S(x,y){let A=h.get(y);return A!==void 0?++A.usedTimes:(A=new J3(i,y,x,s),l.push(A),h.set(y,A)),A}function M(x){if(--x.usedTimes===0){let y=l.indexOf(x);l[y]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function L(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:R,programs:l,dispose:L}}function tg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function c(f,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(f,d,p,_,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function l(f,d,p,_,m,g){let v=o(f,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||eg),n.length>1&&n.sort(d||md),s.length>1&&s.sort(d||md)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function ng(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gd,i.set(n,[a])):s>=r.length?(a=new gd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Xt};break;case"SpotLight":e={position:new P,direction:new P,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function sg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var rg=0;function ag(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function og(i){let t=new ig,e=sg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new de,a=new de;function o(l){let h=0,u=0,f=0,d=0,p=0,_=0,m=0,g=0,v=0,S=0,M=0,R=0,L=0,x=0,y=0,A=0;l.sort(ag);for(let I=0,U=l.length;I<U;I++){let T=l[I],Q=T.color,B=T.intensity,V=T.distance,z=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===ss?z=T.shadow.map.texture:z=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=Q.r*B,u+=Q.g*B,f+=Q.b*B;else if(T.isSunLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let H=T.shadow,X=e.get(T);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=z;let st=H.getViewportCount();for(let ht=0;ht<st;ht++)n.sunShadowMatrix[_+ht]=H.getMatrix(ht),n.sunShadowCascade[_+ht]=H._cascadeData[ht];_+=st,p++}n.sun[d]=W,d++}else if(T.isDirectionalLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let H=T.shadow,X=e.get(T);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=T.shadow.matrix,R++}n.directional[m]=W,m++}else if(T.isSpotLight){let W=t.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(Q).multiplyScalar(B),W.distance=V,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[v]=W;let H=T.shadow;if(T.map&&(n.spotLightMap[y]=T.map,y++,H.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[v]=H.matrix,T.castShadow){let X=e.get(T);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=z,x++}v++}else if(T.isRectAreaLight){let W=t.get(T);W.color.copy(Q).multiplyScalar(B),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[S]=W,S++}else if(T.isPointLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let H=T.shadow,X=e.get(T);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,X.shadowCameraNear=H.camera.near,X.shadowCameraFar=H.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=T.shadow.matrix,L++}n.point[g]=W,g++}else if(T.isHemisphereLight){let W=t.get(T);W.skyColor.copy(T.color).multiplyScalar(B),W.groundColor.copy(T.groundColor).multiplyScalar(B),n.hemi[M]=W,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.sunLength!==d||w.directionalLength!==m||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==S||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==R||w.numPointShadows!==L||w.numSpotShadows!==x||w.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,w.sunLength=d,w.directionalLength=m,w.pointLength=g,w.spotLength=v,w.rectAreaLength=S,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=R,w.numPointShadows=L,w.numSpotShadows=x,w.numSpotMaps=y,n.version=rg++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let M=l[v];if(M.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(M.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function xd(i){let t=new og(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function lg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new xd(i),t.set(s,[o])):r>=a.length?(o=new xd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ug=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],fg=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],_d=new de,Ta=new P,Oh=new P;function dg(i,t,e){let n=new Ji,s=new pt,r=new pt,a=new Re,o=new zo,c=new Ho,l={},h=e.maxTextureSize,u={[es]:xn,[xn]:es,[Ne]:Ne},f=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:cg,fragmentShader:hg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Qe;p.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Nt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let g=this.type;this.render=function(L,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;this.type===of&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let A=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(As),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let T=g!==this.type;T&&x.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(B=>B.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,B=L.length;Q<B;Q++){let V=L[Q],z=V.shadow;if(z===void 0){Kt("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let W=z.getFrameExtents();s.multiply(W),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,z.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||T===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===_r){if(V.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new An(s.x,s.y,{format:ss,type:kn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new Hi(s.x,s.y,Qn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=bi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ve,z.map.depthTexture.magFilter=Ve}else V.isPointLight?(z.map=new Aa(s.x),z.map.depthTexture=new ta(s.x,mi)):(z.map=new An(s.x,s.y),z.map.depthTexture=new Hi(s.x,s.y,mi)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=bi,this.type===ws?(z.map.depthTexture.compareFunction=H?Lh:Sh,z.map.depthTexture.minFilter=mn,z.map.depthTexture.magFilter=mn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ve,z.map.depthTexture.magFilter=Ve);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let X=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,y);let st=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let ht=0;ht<X;ht++){let yt=z.getCamera(ht);if(V.isPointLight){let F=z.camera,O=z.matrix,nt=V.distance||F.far;nt!==F.far&&(F.far=nt,F.updateProjectionMatrix()),Ta.setFromMatrixPosition(V.matrixWorld),F.position.copy(Ta),Oh.copy(F.position),Oh.add(ug[ht]),F.up.copy(fg[ht]),F.lookAt(Oh),F.updateMatrixWorld(),O.makeTranslation(-Ta.x,-Ta.y,-Ta.z),_d.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),z._frustum.setFromProjectionMatrix(_d,F.coordinateSystem,F.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(z.map),i.clear());let F=z.getViewport(ht);a.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),U.viewport(a)}n=z.getFrustum(ht),M(x,y,yt,V,st,this.type)}z.isPointLightShadow!==!0&&this.type===_r&&v(z,y),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,w,I)};function v(L,x){let y=t.update(_);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null?L.mapPass=new An(s.x,s.y,{format:ss,type:kn}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),f.uniforms.shadow_pass.value=L.map.depthTexture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(x,null,y,f,_,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value.set(L.map.width,L.map.height),d.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(x,null,y,d,_,null)}function S(L,x,y,A){let w=null,I=y.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(I!==void 0)w=I;else if(w=y.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=w.uuid,T=x.uuid,Q=l[U];Q===void 0&&(Q={},l[U]=Q);let B=Q[T];B===void 0&&(B=w.clone(),Q[T]=B,x.addEventListener("dispose",R)),w=B}if(w.visible=x.visible,w.wireframe=x.wireframe,A===_r?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:u[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=i.properties.get(w);U.light=y}return w}function M(L,x,y,A,w,I){if(L.visible===!1)return;if(L.layers.test(w)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&I===_r)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,L.matrixWorld);let Q=t.update(L),B=L.material;if(Array.isArray(B)){let V=Q.groups;for(let z=0,W=V.length;z<W;z++){let H=V[z],X=B[H.materialIndex];if(X&&X.visible){let st=S(L,X,A,I);L.onBeforeShadow(i,L,x,y,Q,st,H),i.renderBufferDirect(y,null,Q,st,L,H),L.onAfterShadow(i,L,x,y,Q,st,H)}}}else if(B.visible){let V=S(L,B,A,I);L.onBeforeShadow(i,L,x,y,Q,V,null),i.renderBufferDirect(y,null,Q,V,L,null),L.onAfterShadow(i,L,x,y,Q,V,null)}}let T=L.children;for(let Q=0,B=T.length;Q<B;Q++)M(T[Q],x,y,A,w,I)}function R(L){L.target.removeEventListener("dispose",R);for(let y in l){let A=l[y],w=L.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function pg(i,t){function e(){let N=!1,it=new Re,xt=null,Et=new Re(0,0,0,0);return{setMask:function(Dt){xt!==Dt&&!N&&(i.colorMask(Dt,Dt,Dt,Dt),xt=Dt)},setLocked:function(Dt){N=Dt},setClear:function(Dt,Ut,jt,_t,ae){ae===!0&&(Dt*=_t,Ut*=_t,jt*=_t),it.set(Dt,Ut,jt,_t),Et.equals(it)===!1&&(i.clearColor(Dt,Ut,jt,_t),Et.copy(it))},reset:function(){N=!1,xt=null,Et.set(-1,0,0,0)}}}function n(){let N=!1,it=!1,xt=null,Et=null,Dt=null;return{setReversed:function(Ut){if(it!==Ut){let jt=t.get("EXT_clip_control");Ut?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),it=Ut;let _t=Dt;Dt=null,this.setClear(_t)}},getReversed:function(){return it},setTest:function(Ut){Ut?tt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Ut){xt!==Ut&&!N&&(i.depthMask(Ut),xt=Ut)},setFunc:function(Ut){if(it&&(Ut=zf[Ut]),Et!==Ut){switch(Ut){case _o:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case Lo:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Ut}},setLocked:function(Ut){N=Ut},setClear:function(Ut){Dt!==Ut&&(Dt=Ut,it&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){N=!1,xt=null,Et=null,Dt=null,it=!1}}}function s(){let N=!1,it=null,xt=null,Et=null,Dt=null,Ut=null,jt=null,_t=null,ae=null;return{setTest:function(Wt){N||(Wt?tt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Wt){it!==Wt&&!N&&(i.stencilMask(Wt),it=Wt)},setFunc:function(Wt,Ft,oe){(xt!==Wt||Et!==Ft||Dt!==oe)&&(i.stencilFunc(Wt,Ft,oe),xt=Wt,Et=Ft,Dt=oe)},setOp:function(Wt,Ft,oe){(Ut!==Wt||jt!==Ft||_t!==oe)&&(i.stencilOp(Wt,Ft,oe),Ut=Wt,jt=Ft,_t=oe)},setLocked:function(Wt){N=Wt},setClear:function(Wt){ae!==Wt&&(i.clearStencil(Wt),ae=Wt)},reset:function(){N=!1,it=null,xt=null,Et=null,Dt=null,Ut=null,jt=null,_t=null,ae=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,S=null,M=null,R=null,L=null,x=null,y=new Xt(0,0,0),A=0,w=!1,I=null,U=null,T=null,Q=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,W=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=W>=2);let X=null,st={},ht=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),F=new Re().fromArray(ht),O=new Re().fromArray(yt);function nt(N,it,xt,Et){let Dt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(N,Ut),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<xt;jt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(it+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Ut}let et={};et[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(er),$(!1),At(nh),tt(i.CULL_FACE),at(As);function tt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function dt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function bt(N,it){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===it&&f[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),f[i.DRAW_FRAMEBUFFER]=it,f[i.READ_FRAMEBUFFER]=it,!0):f[N]===it?!1:(i.bindFramebuffer(N,it),f[N]=it,!0)}function vt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function K(N,it){let xt=p,Et=!1;if(N){xt=d.get(it),xt===void 0&&(xt=[],d.set(it,xt));let Dt=N.textures;if(xt.length!==Dt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,jt=Dt.length;Ut<jt;Ut++)xt[Ut]=i.COLOR_ATTACHMENT0+Ut;xt.length=Dt.length,Et=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(xt)}function Mt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let G={[Rs]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};G[uf]=i.MIN,G[ff]=i.MAX;let rt={[df]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[xf]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function at(N,it,xt,Et,Dt,Ut,jt,_t,ae,Wt){if(N===As){m===!0&&(dt(i.BLEND),m=!1);return}if(m===!1&&(tt(i.BLEND),m=!0),N!==lf){if(N!==g||Wt!==w){if((v!==Rs||R!==Rs)&&(i.blendEquation(i.FUNC_ADD),v=Rs,R=Rs),Wt)switch(N){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",N);break}else switch(N){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",N);break}S=null,M=null,L=null,x=null,y.set(0,0,0),A=0,g=N,w=Wt}return}Dt=Dt||it,Ut=Ut||xt,jt=jt||Et,(it!==v||Dt!==R)&&(i.blendEquationSeparate(G[it],G[Dt]),v=it,R=Dt),(xt!==S||Et!==M||Ut!==L||jt!==x)&&(i.blendFuncSeparate(rt[xt],rt[Et],rt[Ut],rt[jt]),S=xt,M=Et,L=Ut,x=jt),(_t.equals(y)===!1||ae!==A)&&(i.blendColor(_t.r,_t.g,_t.b,ae),y.copy(_t),A=ae),g=N,w=!1}function ot(N,it){N.side===Ne?dt(i.CULL_FACE):tt(i.CULL_FACE);let xt=N.side===xn;it&&(xt=!xt),$(xt),N.blending===ns&&N.transparent===!1?at(As):at(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Et=N.stencilWrite;o.setTest(Et),Et&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),qt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function At(N){N!==rf?(tt(i.CULL_FACE),N!==U&&(N===nh?i.cullFace(i.BACK):N===af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),U=N}function Rt(N){N!==T&&(z&&i.lineWidth(N),T=N)}function qt(N,it,xt){N?(tt(i.POLYGON_OFFSET_FILL),(Q!==it||B!==xt)&&(Q=it,B=xt,a.getReversed()&&(it=-it,xt=-xt),i.polygonOffset(it,xt))):dt(i.POLYGON_OFFSET_FILL)}function Lt(N){N?tt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Bt(N){N===void 0&&(N=i.TEXTURE0+V-1),X!==N&&(i.activeTexture(N),X=N)}function D(N,it,xt){xt===void 0&&(X===null?xt=i.TEXTURE0+V-1:xt=X);let Et=st[xt];Et===void 0&&(Et={type:void 0,texture:void 0},st[xt]=Et),(Et.type!==N||Et.texture!==it)&&(X!==xt&&(i.activeTexture(xt),X=xt),i.bindTexture(N,it||et[N]),Et.type=N,Et.texture=it)}function ue(){let N=st[X];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function Xe(){try{i.texSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function Y(){try{i.texImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function gt(){try{i.texImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function ut(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function wt(N,it){u[N]!==it&&(i.pixelStorei(N,it),u[N]=it)}function Qt(N){F.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),F.copy(N))}function lt(N){O.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),O.copy(N))}function ct(N,it){let xt=l.get(it);xt===void 0&&(xt=new WeakMap,l.set(it,xt));let Et=xt.get(N);Et===void 0&&(Et=i.getUniformBlockIndex(it,N.name),i.uniformBlockBinding(it,Et,Et),xt.set(N,Et))}function Ct(N,it,xt){let Dt=l.get(it).get(N);c[Dt]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Dt,xt),c[Dt]=xt)}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,st={},f={},c={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,S=null,M=null,R=null,L=null,x=null,y=new Xt(0,0,0),A=0,w=!1,I=null,U=null,T=null,Q=null,B=null,F.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:dt,bindFramebuffer:bt,getBoundFramebuffer:vt,drawBuffers:K,useProgram:Mt,setBlending:at,setMaterial:ot,setFlipSided:$,setCullFace:At,setLineWidth:Rt,setPolygonOffset:qt,setScissorTest:Lt,activeTexture:Bt,bindTexture:D,unbindTexture:ue,compressedTexImage2D:re,compressedTexImage3D:be,texImage2D:Y,texImage3D:gt,pixelStorei:wt,getParameter:ut,updateUBOMapping:ct,uniformBlockBinding:Ct,texStorage2D:C,texStorage3D:E,texSubImage2D:Tt,texSubImage3D:Xe,compressedTexSubImage2D:Jt,compressedTexSubImage3D:ne,scissor:Qt,viewport:lt,reset:Ht}}function mg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):Vr("canvas")}function v(C,E,Y){let gt=1,ut=ne(C);if((ut.width>Y||ut.height>Y)&&(gt=Y/Math.max(ut.width,ut.height)),gt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let wt=Math.floor(gt*ut.width),Qt=Math.floor(gt*ut.height);f===void 0&&(f=g(wt,Qt));let lt=E?g(wt,Qt):f;return lt.width=wt,lt.height=Qt,lt.getContext("2d").drawImage(C,0,0,wt,Qt),Kt("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+wt+"x"+Qt+")."),lt}else return"data"in C&&Kt("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),C;return C}function S(C){return C.type===Qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(C,E,Y,gt,ut,wt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Qt;gt&&(Qt=t.get("EXT_texture_norm16"),Qt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=E;if(E===i.RED&&(Y===i.FLOAT&&(lt=i.R32F),Y===i.HALF_FLOAT&&(lt=i.R16F),Y===i.UNSIGNED_BYTE&&(lt=i.R8),Y===i.UNSIGNED_SHORT&&Qt&&(lt=Qt.R16_EXT),Y===i.SHORT&&Qt&&(lt=Qt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(lt=i.R8UI),Y===i.UNSIGNED_SHORT&&(lt=i.R16UI),Y===i.UNSIGNED_INT&&(lt=i.R32UI),Y===i.BYTE&&(lt=i.R8I),Y===i.SHORT&&(lt=i.R16I),Y===i.INT&&(lt=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(lt=i.RG32F),Y===i.HALF_FLOAT&&(lt=i.RG16F),Y===i.UNSIGNED_BYTE&&(lt=i.RG8),Y===i.UNSIGNED_SHORT&&Qt&&(lt=Qt.RG16_EXT),Y===i.SHORT&&Qt&&(lt=Qt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(lt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(lt=i.RG16UI),Y===i.UNSIGNED_INT&&(lt=i.RG32UI),Y===i.BYTE&&(lt=i.RG8I),Y===i.SHORT&&(lt=i.RG16I),Y===i.INT&&(lt=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),Y===i.UNSIGNED_INT&&(lt=i.RGB32UI),Y===i.BYTE&&(lt=i.RGB8I),Y===i.SHORT&&(lt=i.RGB16I),Y===i.INT&&(lt=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(lt=i.RGBA32UI),Y===i.BYTE&&(lt=i.RGBA8I),Y===i.SHORT&&(lt=i.RGBA16I),Y===i.INT&&(lt=i.RGBA32I)),E===i.RGB&&(Y===i.UNSIGNED_SHORT&&Qt&&(lt=Qt.RGB16_EXT),Y===i.SHORT&&Qt&&(lt=Qt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),E===i.RGBA){let ct=wt?Gr:me.getTransfer(ut);Y===i.FLOAT&&(lt=i.RGBA32F),Y===i.HALF_FLOAT&&(lt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(lt=ct===Ee?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Qt&&(lt=Qt.RGBA16_EXT),Y===i.SHORT&&Qt&&(lt=Qt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(C,E){let Y;return C?E===null||E===mi||E===Qs?Y=i.DEPTH24_STENCIL8:E===Qn?Y=i.DEPTH32F_STENCIL8:E===vr&&(Y=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===mi||E===Qs?Y=i.DEPTH_COMPONENT24:E===Qn?Y=i.DEPTH_COMPONENT32F:E===vr&&(Y=i.DEPTH_COMPONENT16),Y}function y(C,E){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ve&&C.minFilter!==mn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function A(C){let E=new WeakRef(C);n.get(C).__ref=E,p.add(E),_.register(C,E,E)}function w(C){let E=n.get(C).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function I(C){T(C.target)}function U(C){Q(C.target)}function T(C){C.removeEventListener("dispose",I),w(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function Q(C){C.removeEventListener("dispose",U),w(C),W(C)}function B(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?Q(E):T(E))}p.clear(),u.clear()}function V(C){let E=n.get(C);if(E.__webglInit===void 0)return;let Y=C.source,gt=d.get(Y);if(gt){let ut=gt[E.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&z(C),Object.keys(gt).length===0&&d.delete(Y)}n.remove(C)}function z(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let Y=C.source,gt=d.get(Y);delete gt[E.__cacheKey],a.memory.textures--}function W(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&T(Y),C.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(E.__webglFramebuffer[ut]))for(let wt=0;wt<E.__webglFramebuffer[ut].length;wt++)i.deleteFramebuffer(E.__webglFramebuffer[ut][wt]);else i.deleteFramebuffer(E.__webglFramebuffer[ut]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ut])}else{if(Array.isArray(E.__webglFramebuffer))for(let ut=0;ut<E.__webglFramebuffer.length;ut++)i.deleteFramebuffer(E.__webglFramebuffer[ut]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ut=0;ut<E.__webglColorRenderbuffer.length;ut++)E.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ut]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let gt=C.textures;for(let ut=0,wt=gt.length;ut<wt;ut++){let Qt=n.get(gt[ut]);Qt.__webglTexture&&(i.deleteTexture(Qt.__webglTexture),a.memory.textures--),n.remove(gt[ut])}n.remove(C)}let H=0;function X(){H=0}function st(){return H}function ht(C){H=C}function yt(){let C=H;return C>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function F(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function O(C,E){let Y=n.get(C);if(C.isVideoTexture&&Xe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let gt=C.image;if(gt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(Y,C,E);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function nt(C,E){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){at(Y,C,E);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function et(C,E){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){at(Y,C,E);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function tt(C,E){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){ot(Y,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}let dt={[nr]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},bt={[Ve]:i.NEAREST,[nl]:i.NEAREST_MIPMAP_NEAREST,[mh]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Af]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},vt={[Pf]:i.NEVER,[Eh]:i.ALWAYS,[If]:i.LESS,[Sh]:i.LEQUAL,[Df]:i.EQUAL,[Lh]:i.GEQUAL,[Nf]:i.GREATER,[Uf]:i.NOTEQUAL};function K(C,E){let Y=E.magFilter,gt=E.minFilter;if(E.type===Qn&&E.format!==bi&&E.format!==Qi&&t.has("OES_texture_float_linear")===!1&&((Y!==Ve||gt!==Ve&&gt!==nl)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ve,gt=gt!==Ve&&gt!==mn&&E.mipmaps.length>0?nl:Ve),i.texParameteri(C,i.TEXTURE_WRAP_S,dt[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,dt[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,dt[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,bt[Y]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,bt[gt]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ve||E.minFilter!==mh&&E.minFilter!==Cs||E.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Mt(C,E){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",I),A(E));let gt=E.source,ut=d.get(gt);ut===void 0&&(ut={},d.set(gt,ut));let wt=F(E);if(wt!==C.__cacheKey){ut[wt]===void 0&&(ut[wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ut[wt].usedTimes++;let Qt=ut[C.__cacheKey];Qt!==void 0&&(ut[C.__cacheKey].usedTimes--,Qt.usedTimes===0&&z(E)),C.__cacheKey=wt,C.__webglTexture=ut[wt].texture}return Y}function G(C,E,Y){return Math.floor(Math.floor(C/Y)/E)}function rt(C,E,Y,gt){let wt=C.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Y,gt,E.data);else{wt.sort((Ht,N)=>Ht.start-N.start);let Qt=0;for(let Ht=1;Ht<wt.length;Ht++){let N=wt[Qt],it=wt[Ht],xt=N.start+N.count,Et=G(it.start,E.width,4),Dt=G(N.start,E.width,4);it.start<=xt+1&&Et===Dt&&G(it.start+it.count-1,E.width,4)===Et?N.count=Math.max(N.count,it.start+it.count-N.start):(++Qt,wt[Qt]=it)}wt.length=Qt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ht=0,N=wt.length;Ht<N;Ht++){let it=wt[Ht],xt=Math.floor(it.start/4),Et=Math.ceil(it.count/4),Dt=xt%E.width,Ut=Math.floor(xt/E.width),jt=Et,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,Dt,Ut,jt,_t,Y,gt,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function at(C,E,Y){let gt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(gt=i.TEXTURE_3D);let ut=Mt(C,E),wt=E.source;e.bindTexture(gt,C.__webglTexture,i.TEXTURE0+Y);let Qt=n.get(wt);if(wt.version!==Qt.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let _t=me.getPrimaries(me.workingColorSpace),ae=E.colorSpace===xi?null:me.getPrimaries(E.colorSpace),Wt=E.colorSpace===xi||_t===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ct=v(E.image,!1,s.maxTextureSize);ct=Jt(E,ct);let Ct=r.convert(E.format,E.colorSpace),Ht=r.convert(E.type),N=L(E.internalFormat,Ct,Ht,E.normalized,E.colorSpace,E.isVideoTexture);K(gt,E);let it,xt=E.mipmaps,Et=E.isVideoTexture!==!0,Dt=Qt.__version===void 0||ut===!0,Ut=wt.dataReady,jt=y(E,ct);if(E.isDepthTexture)N=x(E.format===Qi,E.type),Dt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,N,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,N,ct.width,ct.height,0,Ct,Ht,null));else if(E.isDataTexture)if(xt.length>0){Et&&Dt&&e.texStorage2D(i.TEXTURE_2D,jt,N,xt[0].width,xt[0].height);for(let _t=0,ae=xt.length;_t<ae;_t++)it=xt[_t],Et?Ut&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,it.width,it.height,Ct,Ht,it.data):e.texImage2D(i.TEXTURE_2D,_t,N,it.width,it.height,0,Ct,Ht,it.data);E.generateMipmaps=!1}else Et?(Dt&&e.texStorage2D(i.TEXTURE_2D,jt,N,ct.width,ct.height),Ut&&rt(E,ct,Ct,Ht)):e.texImage2D(i.TEXTURE_2D,0,N,ct.width,ct.height,0,Ct,Ht,ct.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Et&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,N,xt[0].width,xt[0].height,ct.depth);for(let _t=0,ae=xt.length;_t<ae;_t++)if(it=xt[_t],E.format!==gi)if(Ct!==null)if(Et){if(Ut)if(E.layerUpdates.size>0){let Wt=Qh(it.width,it.height,E.format,E.type);for(let Ft of E.layerUpdates){let oe=it.data.subarray(Ft*Wt/it.data.BYTES_PER_ELEMENT,(Ft+1)*Wt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Ft,it.width,it.height,1,Ct,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,it.width,it.height,ct.depth,Ct,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,N,it.width,it.height,ct.depth,0,it.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,it.width,it.height,ct.depth,Ct,Ht,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,N,it.width,it.height,ct.depth,0,Ct,Ht,it.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Et&&Dt&&e.texStorage2D(i.TEXTURE_2D,jt,N,xt[0].width,xt[0].height);for(let _t=0,ae=xt.length;_t<ae;_t++)it=xt[_t],E.format!==gi?Ct!==null?Et?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,it.width,it.height,Ct,it.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,N,it.width,it.height,0,it.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Ut&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,it.width,it.height,Ct,Ht,it.data):e.texImage2D(i.TEXTURE_2D,_t,N,it.width,it.height,0,Ct,Ht,it.data)}else if(E.isDataArrayTexture)if(Et){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,N,ct.width,ct.height,ct.depth),Ut)if(E.layerUpdates.size>0){let _t=Qh(ct.width,ct.height,E.format,E.type);for(let ae of E.layerUpdates){let Wt=ct.data.subarray(ae*_t/ct.data.BYTES_PER_ELEMENT,(ae+1)*_t/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,ct.width,ct.height,1,Ct,Ht,Wt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Ht,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ct.width,ct.height,ct.depth,0,Ct,Ht,ct.data);else if(E.isData3DTexture)Et?(Dt&&e.texStorage3D(i.TEXTURE_3D,jt,N,ct.width,ct.height,ct.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Ht,ct.data)):e.texImage3D(i.TEXTURE_3D,0,N,ct.width,ct.height,ct.depth,0,Ct,Ht,ct.data);else if(E.isFramebufferTexture){if(Dt)if(Et)e.texStorage2D(i.TEXTURE_2D,jt,N,ct.width,ct.height);else{let _t=ct.width,ae=ct.height;for(let Wt=0;Wt<jt;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,N,_t,ae,0,Ct,Ht,null),_t>>=1,ae>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==_t){_t.appendChild(ct),u.add(E),_t.onpaint=oe=>{let je=oe.changedElements;for(let si of u)je.includes(si.image)&&(si.needsUpdate=!0)},_t.requestPaint();return}let ae;try{ae=_t.getElementImageDefaultSize(ct)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;_t.requestPaint();return}let Wt=Math.ceil(ae.width),Ft=Math.ceil(ae.height);if(Wt===0||Ft===0)return;(Dt||C.__width!==Wt||C.__height!==Ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Wt,Ft,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Wt,C.__height=Ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Wt,height:Ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(Et&&Dt){let _t=ne(xt[0]);e.texStorage2D(i.TEXTURE_2D,jt,N,_t.width,_t.height)}for(let _t=0,ae=xt.length;_t<ae;_t++)it=xt[_t],Et?Ut&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Ct,Ht,it):e.texImage2D(i.TEXTURE_2D,_t,N,Ct,Ht,it);E.generateMipmaps=!1}else if(Et){if(Dt){let _t=ne(ct);e.texStorage2D(i.TEXTURE_2D,jt,N,_t.width,_t.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Ht,ct)}else e.texImage2D(i.TEXTURE_2D,0,N,Ct,Ht,ct);S(E)&&E.mipmapsAutoUpdate===!0&&M(gt),Qt.__version=wt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ot(C,E,Y){if(E.image.length!==6)return;let gt=Mt(C,E),ut=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);let wt=n.get(ut);if(ut.version!==wt.__version||gt===!0){e.activeTexture(i.TEXTURE0+Y);let Qt=me.getPrimaries(me.workingColorSpace),lt=E.colorSpace===xi?null:me.getPrimaries(E.colorSpace),ct=E.colorSpace===xi||Qt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Ct=E.isCompressedTexture||E.image[0].isCompressedTexture,Ht=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Ft=0;Ft<6;Ft++)!Ct&&!Ht?N[Ft]=v(E.image[Ft],!0,s.maxCubemapSize):N[Ft]=Ht?E.image[Ft].image:E.image[Ft],N[Ft]=Jt(E,N[Ft]);let it=N[0],xt=r.convert(E.format,E.colorSpace),Et=r.convert(E.type),Dt=L(E.internalFormat,xt,Et,E.normalized,E.colorSpace),Ut=E.isVideoTexture!==!0,jt=wt.__version===void 0||gt===!0,_t=ut.dataReady,ae=y(E,it);K(i.TEXTURE_CUBE_MAP,E);let Wt;if(E.isDepthTexture){if(Dt=x(E.format===Qi,E.type),jt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Dt,it.width,it.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Dt,it.width,it.height,0,xt,Et,null)}else if(Ct){Ut&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Dt,it.width,it.height);for(let Ft=0;Ft<6;Ft++){Wt=N[Ft].mipmaps;for(let oe=0;oe<Wt.length;oe++){let je=Wt[oe];E.format!==gi?xt!==null?Ut?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,0,0,je.width,je.height,xt,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,Dt,je.width,je.height,0,je.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,0,0,je.width,je.height,xt,Et,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,Dt,je.width,je.height,0,xt,Et,je.data)}}}else{if(Wt=E.mipmaps,Ut&&jt){Wt.length>0&&ae++;let Ft=ne(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Dt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Ht){Ut?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,N[Ft].width,N[Ft].height,xt,Et,N[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Dt,N[Ft].width,N[Ft].height,0,xt,Et,N[Ft].data);for(let oe=0;oe<Wt.length;oe++){let si=Wt[oe].image[Ft].image;Ut?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,0,0,si.width,si.height,xt,Et,si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,Dt,si.width,si.height,0,xt,Et,si.data)}}else{Ut?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,xt,Et,N[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Dt,xt,Et,N[Ft]);for(let oe=0;oe<Wt.length;oe++){let je=Wt[oe];Ut?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,0,0,xt,Et,je.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,Dt,xt,Et,je.image[Ft])}}}S(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),wt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function $(C,E,Y,gt,ut,wt){let Qt=r.convert(Y.format,Y.colorSpace),lt=r.convert(Y.type),ct=L(Y.internalFormat,Qt,lt,Y.normalized,Y.colorSpace),Ct=n.get(E),Ht=n.get(Y);if(Ht.__renderTarget=E,!Ct.__hasExternalTextures){let N=Math.max(1,E.width>>wt),it=Math.max(1,E.height>>wt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,wt,ct,N,it,E.depth,0,Qt,lt,null):e.texImage2D(ut,wt,ct,N,it,0,Qt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,ut,Ht.__webglTexture,0,be(E)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,ut,Ht.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(C,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let gt=E.depthTexture,ut=gt&&gt.isDepthTexture?gt.type:null,wt=x(E.stencilBuffer,ut),Qt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(E),wt,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(E),wt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,wt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Qt,i.RENDERBUFFER,C)}else{let gt=E.textures;for(let ut=0;ut<gt.length;ut++){let wt=gt[ut],Qt=r.convert(wt.format,wt.colorSpace),lt=r.convert(wt.type),ct=L(wt.internalFormat,Qt,lt,wt.normalized,wt.colorSpace);Tt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(E),ct,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(E),ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ct,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(C,E,Y){let gt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(E.depthTexture);ut.__renderTarget=E;let wt=gt?E.depthTexture.image[0]:E.depthTexture.image;(!ut.__webglTexture||wt.width!==E.width||wt.height!==E.height)&&(wt.width=E.width,wt.height=E.height,E.depthTexture.needsUpdate=!0),gt?tt(E.depthTexture,0):O(E.depthTexture,0);let Qt=ut.__webglTexture,lt=be(E),ct=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Ct=E.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===bi)Tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ct,Qt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ct,Qt,0);else if(E.depthTexture.format===Qi)Tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ct,Qt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ct,Qt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(C){let E=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let gt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),gt){let ut=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,gt.removeEventListener("dispose",ut)};gt.addEventListener("dispose",ut),E.__depthDisposeCallback=ut}E.__boundDepthTexture=gt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let gt=0;gt<6;gt++)Rt(E.__webglFramebuffer[gt],C,gt);else C.texture.mipmaps.length>0?Rt(E.__webglFramebuffer[0],C,0):Rt(E.__webglFramebuffer,C,0);else if(Y){E.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[gt]),E.__webglDepthbuffer[gt]===void 0)E.__webglDepthbuffer[gt]=i.createRenderbuffer(),At(E.__webglDepthbuffer[gt],C,!1);else{let ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,wt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),At(E.__webglDepthbuffer,C,!1);else{let ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(C,E,Y){let gt=n.get(C);E!==void 0&&$(gt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&qt(C)}function Bt(C){let E=C.texture,Y=n.get(C),gt=n.get(E);C.addEventListener("dispose",U),A(C);let ut=C.textures,wt=C.isWebGLCubeRenderTarget===!0,Qt=ut.length>1;if(Qt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=E.version,a.memory.textures++),wt){Y.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(E.mipmaps.length>0){Y.__webglFramebuffer[lt]=[];for(let ct=0;ct<E.mipmaps.length;ct++)Y.__webglFramebuffer[lt][ct]=i.createFramebuffer()}else Y.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let lt=0;lt<E.mipmaps.length;lt++)Y.__webglFramebuffer[lt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Qt)for(let lt=0,ct=ut.length;lt<ct;lt++){let Ct=n.get(ut[lt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Tt(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let lt=0;lt<ut.length;lt++){let ct=ut[lt];Y.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[lt]);let Ct=r.convert(ct.format,ct.colorSpace),Ht=r.convert(ct.type),N=L(ct.internalFormat,Ct,Ht,ct.normalized,ct.colorSpace,C.isXRRenderTarget===!0),it=be(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),At(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),K(i.TEXTURE_CUBE_MAP,E);for(let lt=0;lt<6;lt++)if(E.mipmaps.length>0)for(let ct=0;ct<E.mipmaps.length;ct++)$(Y.__webglFramebuffer[lt][ct],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else $(Y.__webglFramebuffer[lt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);S(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Qt){for(let lt=0,ct=ut.length;lt<ct;lt++){let Ct=ut[lt],Ht=n.get(Ct),N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Ht.__webglTexture),K(N,Ct),$(Y.__webglFramebuffer,C,Ct,i.COLOR_ATTACHMENT0+lt,N,0),S(Ct)&&M(N)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,gt.__webglTexture),K(lt,E),E.mipmaps.length>0)for(let ct=0;ct<E.mipmaps.length;ct++)$(Y.__webglFramebuffer[ct],C,E,i.COLOR_ATTACHMENT0,lt,ct);else $(Y.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,lt,0);S(E)?M(lt):E.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&qt(C)}function D(C){let E=C.textures;for(let Y=0,gt=E.length;Y<gt;Y++){let ut=E[Y];if(S(ut)&&ut.mipmapsAutoUpdate===!0){let wt=R(C),Qt=n.get(ut).__webglTexture;e.bindTexture(wt,Qt),M(wt),e.unbindTexture()}}}let ue=[];function re(C){if(C.samples>0){if(Tt(C)===!1){let E=C.textures,Y=C.width,gt=C.height,ut=i.COLOR_BUFFER_BIT,wt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qt=n.get(C),lt=E.length>1;if(lt)for(let Ct=0;Ct<E.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Ct=0;Ct<E.length;Ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[Ct]);let Ht=n.get(E[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,Y,gt,0,0,Y,gt,ut,i.NEAREST),c===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+Ct),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ue.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Ct=0;Ct<E.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[Ct]);let Ht=n.get(E[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function be(C){return Math.min(s.maxSamples,C.samples)}function Tt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Xe(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Jt(C,E){let Y=C.colorSpace,gt=C.format,ut=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==kr&&Y!==xi&&(me.getTransfer(Y)===Ee?(gt!==gi||ut!==In)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",Y)),E}function ne(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=yt,this.resetTextureUnits=X,this.getTextureUnits=st,this.setTextureUnits=ht,this.setTexture2D=O,this.setTexture2DArray=nt,this.setTexture3D=et,this.setTextureCube=tt,this.rebindTextures=Lt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Tt,this.dispose=B}function gg(i,t){function e(n,s=xi){let r,a=me.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===xh)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===gi)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===va||n===ya||n===Ma||n===Sa)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===La||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===La)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yl||n===Ml||n===Sl||n===Ll||n===El||n===bl||n===Tl||n===wl||n===Al||n===Rl||n===Cl||n===Ql||n===Pl||n===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===Ea||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_g=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ie({vertexShader:xg,fragmentShader:_g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new Pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Xh,g={},v=e.getContextAttributes(),S=null,M=null,R=[],L=[],x=new pt,y=null,A=null,w=new ge;w.viewport=new Re;let I=new ge;I.viewport=new Re;let U=[w,I],T=new Ko,Q=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let O=R[F];return O===void 0&&(O=new ar,R[F]=O),O.getTargetRaySpace()},this.getControllerGrip=function(F){let O=R[F];return O===void 0&&(O=new ar,R[F]=O),O.getGripSpace()},this.getHand=function(F){let O=R[F];return O===void 0&&(O=new ar,R[F]=O),O.getHandSpace()};function V(F){let O=L.indexOf(F.inputSource);if(O===-1)return;let nt=R[O];nt!==void 0&&(nt.update(F.inputSource,F.frame,l||a),nt.dispatchEvent({type:F.type,data:F.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",W);for(let F=0;F<R.length;F++){let O=L[F];O!==null&&(L[F]=null,R[F].disconnect(O))}Q=null,B=null,m.reset();for(let F in g)delete g[F];if(t.setRenderTarget(S),d=null,f=null,u=null,s=null,M=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),A!==null){let F=A.camera;F.fov=A.fov,F.zoom=A.zoom,F.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,et=null,tt=null;v.depth&&(tt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?Qi:bi,et=v.stencil?Qs:mi);let dt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new An(f.textureWidth,f.textureHeight,{format:gi,type:In,depthTexture:new Hi(f.textureWidth,f.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new An(d.framebufferWidth,d.framebufferHeight,{format:gi,type:In,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(F){for(let O=0;O<F.removed.length;O++){let nt=F.removed[O],et=L.indexOf(nt);et>=0&&(L[et]=null,R[et].disconnect(nt))}for(let O=0;O<F.added.length;O++){let nt=F.added[O],et=L.indexOf(nt);if(et===-1){for(let dt=0;dt<R.length;dt++)if(dt>=L.length){L.push(nt),et=dt;break}else if(L[dt]===null){L[dt]=nt,et=dt;break}if(et===-1)break}let tt=R[et];tt&&tt.connect(nt)}}function H(F,O){O===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(O.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let O=F.near,nt=F.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),T.near=I.near=w.near=O,T.far=I.far=w.far=nt,(Q!==T.near||B!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),Q=T.near,B=T.far),T.layers.mask=F.layers.mask|6,w.layers.mask=T.layers.mask&-5,I.layers.mask=T.layers.mask&-3;let et=F.parent,tt=T.cameras;H(T,et);for(let dt=0;dt<tt.length;dt++)H(tt[dt],et);T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&F.isPerspectiveCamera&&(A={camera:F,fov:F.fov,zoom:F.zoom}),X(F,T,et)};function X(F,O,nt){nt===null?F.matrix.copy(O.matrixWorld):(F.matrix.copy(nt.matrixWorld),F.matrix.invert(),F.matrix.multiply(O.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(O.projectionMatrix),F.projectionMatrixInverse.copy(O.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=wo*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(F){return g[F]};let st=null;function ht(F,O){if(h=O.getViewerPose(l||a),p=O,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let et=!1;nt.length!==T.cameras.length&&(T.cameras.length=0,et=!0);for(let vt=0;vt<nt.length;vt++){let K=nt[vt],Mt=null;if(d!==null)Mt=d.getViewport(K);else{let rt=u.getViewSubImage(f,K);Mt=rt.viewport,vt===0&&(t.setRenderTargetTextures(M,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(M))}let G=U[vt];G===void 0&&(G=new ge,G.layers.enable(vt),G.viewport=new Re,U[vt]=G),G.matrix.fromArray(K.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(K.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),vt===0&&(T.matrix.copy(G.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),et===!0&&T.cameras.push(G)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let vt=u.getDepthInformation(nt[0]);vt&&vt.isValid&&vt.texture&&m.init(vt,s.renderState)}if(tt&&tt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let vt=0;vt<nt.length;vt++){let K=nt[vt].camera;if(K){let Mt=g[K];Mt||(Mt=new ea,g[K]=Mt);let G=u.getCameraImage(K);Mt.sourceTexture=G}}}}for(let nt=0;nt<R.length;nt++){let et=L[nt],tt=R[nt];et!==null&&tt!==void 0&&tt.update(et,O,l||a)}st&&st(F,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),p=null}let yt=new vd;yt.setAnimationLoop(ht),this.setAnimationLoop=function(F){st=F},this.dispose=function(){}}},vg=new de,Rd=new ie;Rd.set(-1,0,0,0,1,0,0,0,1);function yg(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ah(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(vg.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mg(i,t,e,n){let s={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(p(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",m));let R=S.program;n.updateUBOMapping(v,R);let L=t.render.frame;r[v.id]!==L&&(l(v),r[v.id]=L)}function c(v){let S=i.createBuffer(),M=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],M=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let L=0,x=M.length;L<x;L++){let y=M[L];if(Array.isArray(y))for(let A=0,w=y.length;A<w;A++)h(y[A],L,A,R);else h(y,L,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,R){if(f(v,S,M,R)===!0){let L=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let A=0;A<x.length;A++){let w=x[A],I=_(w,!0);u(w,v.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,v.__data)}}function u(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,R){let L=v.value,x=S+"_"+M;if(Array.isArray(L)){R[x]===void 0&&(R[x]=[]);let y=R[x],A=!1;for(let w=0;w<L.length;w++)d(L[w],y,w)===!0&&(A=!0);return A}return d(L,R,x)}function d(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let R=S[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){let S=v.uniforms,M=0,R=16;for(let x=0,y=S.length;x<y;x++){let A=Array.isArray(S[x])?S[x]:[S[x]];for(let w=0,I=A.length;w<I;w++){let U=A[w],T=Array.isArray(U.value)?U.value:[U.value],Q=Array.isArray(S[x])||Array.isArray(U.value),B=M;for(let z=0,W=T.length;z<W;z++){let H=T[z],X=_(H,Q),st=M%R,ht=st%X.boundary,yt=st+ht;M+=ht,yt!==0&&R-yt<X.storage&&(M+=R-yt),z===0&&(B=M),M+=X.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((M-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let L=M%R;return L>0&&(M+=R-L),v.__size=M,v.__cache={},this}function _(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Sg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Lg(){return Pi===null&&(Pi=new $r(Sg,16,16,ss,kn),Pi.name="DFG_LUT",Pi.minFilter=mn,Pi.magFilter=mn,Pi.wrapS=Li,Pi.wrapT=Li,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Xl=class{constructor(t={}){let{canvas:e=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=In}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([cl,ll,ol]),g=new Set([In,mi,vr,Qs,sl,rl]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,L=null,x=[],y=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,U=null,T=null,Q=null,B=null;this._outputColorSpace=pn;let V=0,z=0,W=null,H=-1,X=null,st=new Re,ht=new Re,yt=null,F=new Xt(0),O=0,nt=e.width,et=e.height,tt=1,dt=null,bt=null,vt=new Re(0,0,nt,et),K=new Re(0,0,nt,et),Mt=!1,G=new Ji,rt=new Qo,at=!1,ot=!1,$=new de,At=new P,Rt=new Re,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Bt(){return W===null?tt:1}let D=n;function ue(b,k){return e.getContext(b,k)}let re,be,Tt,Xe,Jt,ne,C,E,Y,gt,ut,wt,Qt,lt,ct,Ct,Ht,N,it,xt,Et,Dt,Ut;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),D===null){let k="webgl2";if(D=ue(k,b),D===null)throw ue(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(b){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),$t("WebGLRenderer: "+b.message),b}function jt(){re=new D2(D),re.init(),Et=new gg(D,re),be=new L2(D,re,t,Et),Tt=new pg(D,re),be.reversedDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),T=D.createFramebuffer(),Q=D.createFramebuffer(),B=D.createFramebuffer(),Xe=new F2(D),Jt=new tg,ne=new mg(D,re,Tt,Jt,be,Et,Xe),C=new I2(w),E=new U0(D),Dt=new M2(D,E),Y=new N2(D,E,Xe,Dt),gt=new B2(D,Y,E,Dt,Xe),N=new O2(D,be,ne),ct=new E2(Jt),ut=new j3(w,C,re,be,Dt,ct),wt=new yg(w,Jt),Qt=new ng,lt=new lg(re),Ht=new y2(w,C,Tt,gt,p,c),Ct=new dg(w,gt,be),Ut=new Mg(D,Xe,be,Tt),it=new S2(D,re,Xe),xt=new U2(D,re,Xe),Xe.programs=ut.programs,w.capabilities=be,w.extensions=re,w.properties=Jt,w.renderLists=Qt,w.shadowMap=Ct,w.state=Tt,w.info=Xe}_!==In&&(A=new H2(_,e.width,e.height,o,s,r));let _t=new qh(w,D);this.xr=_t,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=re.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=re.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(b){b===void 0||b===tt||(tt=b,this.setSize(nt,et,!1))},this.getSize=function(b){return b.set(nt,et)},this.setSize=function(b,k,j=!0){if(_t.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=b,et=k,e.width=Math.floor(b*tt),e.height=Math.floor(k*tt),j===!0&&(e.style.width=b+"px",e.style.height=k+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(nt*tt,et*tt).floor()},this.setDrawingBufferSize=function(b,k,j){nt=b,et=k,tt=j,e.width=Math.floor(b*j),e.height=Math.floor(k*j),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(_===In){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(st)},this.getViewport=function(b){return b.copy(vt)},this.setViewport=function(b,k,j,Z){b.isVector4?vt.set(b.x,b.y,b.z,b.w):vt.set(b,k,j,Z),Tt.viewport(st.copy(vt).multiplyScalar(Bt()).round())},this.getScissor=function(b){return b.copy(K)},this.setScissor=function(b,k,j,Z){b.isVector4?K.set(b.x,b.y,b.z,b.w):K.set(b,k,j,Z),Tt.scissor(ht.copy(K).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(b){Tt.setScissorTest(Mt=b)},this.setOpaqueSort=function(b){dt=b},this.setTransparentSort=function(b){bt=b},this.getClearColor=function(b){return b.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,j=!0){let Z=0;if(b){let J=!1;if(W!==null){let Pt=W.texture.format;J=m.has(Pt)}if(J){let Pt=W.texture.type,kt=g.has(Pt),It=Ht.getClearColor(),zt=Ht.getClearAlpha(),Yt=It.r,te=It.g,pe=It.b;kt?(v[0]=Yt,v[1]=te,v[2]=pe,v[3]=zt,D.clearBufferuiv(D.COLOR,0,v)):(S[0]=Yt,S[1]=te,S[2]=pe,S[3]=zt,D.clearBufferiv(D.COLOR,0,S))}else Z|=D.COLOR_BUFFER_BIT}k&&(Z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),A!==null&&A.dispose(),Ht.dispose(),Qt.dispose(),lt.dispose(),ne.dispose(),Jt.dispose(),C.dispose(),gt.dispose(),Y.dispose(),Dt.dispose(),Ut.dispose(),ut.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",lu),_t.removeEventListener("sessionend",cu),ds.stop()};function ae(b){b.preventDefault(),Wr("WebGLRenderer: Context Lost."),I=!0}function Wt(){Wr("WebGLRenderer: Context Restored."),I=!1;let b=Xe.autoReset,k=Ct.enabled,j=Ct.autoUpdate,Z=Ct.needsUpdate,J=Ct.type;jt(),Xe.autoReset=b,Ct.enabled=k,Ct.autoUpdate=j,Ct.needsUpdate=Z,Ct.type=J}function Ft(b){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function oe(b){let k=b.target;k.removeEventListener("dispose",oe),je(k)}function je(b){si(b),Jt.remove(b)}function si(b){let k=Jt.get(b).programs;k!==void 0&&(k.forEach(function(j){ut.releaseProgram(j)}),(b.isShaderMaterial||b.isNodeMaterial)&&ut.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,j,Z,J,Pt){k===null&&(k=qt);let kt=J.isMesh&&J.matrixWorld.determinantAffine()<0,It=xp(b,k,j,Z,J);Tt.setMaterial(Z,kt);let zt=j.index,Yt=1;if(Z.wireframe===!0){if(zt=Y.getWireframeAttribute(j),zt===void 0)return;Yt=2}let te=j.drawRange,pe=j.attributes.position,Vt=te.start*Yt,fe=(te.start+te.count)*Yt;Pt!==null&&(Vt=Math.max(Vt,Pt.start*Yt),fe=Math.min(fe,(Pt.start+Pt.count)*Yt)),zt!==null?(Vt=Math.max(Vt,0),fe=Math.min(fe,zt.count)):pe!=null&&(Vt=Math.max(Vt,0),fe=Math.min(fe,pe.count));let qe=fe-Vt;if(qe<0||qe===1/0)return;Dt.setup(J,Z,It,j,zt);let De,Ae=it;if(zt!==null&&(De=E.get(zt),Ae=xt,Ae.setIndex(De)),J.isMesh)Z.wireframe===!0?(Tt.setLineWidth(Z.wireframeLinewidth*Bt()),Ae.setMode(D.LINES)):Ae.setMode(D.TRIANGLES);else if(J.isLine){let vn=Z.linewidth;vn===void 0&&(vn=1),Tt.setLineWidth(vn*Bt()),J.isLineSegments?Ae.setMode(D.LINES):J.isLineLoop?Ae.setMode(D.LINE_LOOP):Ae.setMode(D.LINE_STRIP)}else J.isPoints?Ae.setMode(D.POINTS):J.isSprite&&Ae.setMode(D.TRIANGLES);if(J.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Ae.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let vn=J._multiDrawStarts,Gt=J._multiDrawCounts,bn=J._multiDrawCount,Me=zt?E.get(zt).bytesPerElement:1,ps=Jt.get(Z).currentProgram.getUniforms();for(let yn=0;yn<bn;yn++)ps.setValue(D,"_gl_DrawID",yn),Ae.render(vn[yn]/Me,Gt[yn])}else if(J.isInstancedMesh)Ae.renderInstances(Vt,qe,J.count);else if(j.isInstancedBufferGeometry){let vn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Gt=Math.min(j.instanceCount,vn);Ae.renderInstances(Vt,qe,Gt)}else Ae.render(Vt,qe)};function ou(b,k,j,Z){U!==null&&b.isNodeMaterial&&U.setObject(Z,b),at===!0&&ct.setState(b,j,!1),b.transparent===!0&&b.side===Ne&&b.forceSinglePass===!1?(b.side=xn,b.needsUpdate=!0,Ar(b,k,Z),b.side=es,b.needsUpdate=!0,Ar(b,k,Z),b.side=Ne):Ar(b,k,Z)}this.compile=function(b,k,j=null){j===null&&(j=b),U!==null&&U.renderStart(b,k,j),L=lt.get(j),L.init(k),y.push(L),j.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(L.pushLight(J),J.castShadow&&L.pushShadow(J))}),b!==j&&b.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(L.pushLight(J),J.castShadow&&L.pushShadow(J))}),L.setupLights(),U!==null&&U.updateLights(L.state.lightsArray),ot=this.localClippingEnabled,at=ct.init(this.clippingPlanes,ot),at===!0&&ct.setGlobalState(this.clippingPlanes,k),U!==null&&Ct.render(L.state.shadowsArray,j,k);let Z=new Set;return b.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Pt=J.material;if(Pt)if(Array.isArray(Pt))for(let kt=0;kt<Pt.length;kt++){let It=Pt[kt];ou(It,j,k,J),Z.add(It)}else ou(Pt,j,k,J),Z.add(Pt)}),L=y.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(b,k,j=null){let Z=this.compile(b,k,j);return new Promise(J=>{function Pt(){if(Z.forEach(function(kt){let zt=Jt.get(kt).currentProgram;(zt===void 0||zt.isReady())&&Z.delete(kt)}),Z.size===0){J(b);return}setTimeout(Pt,10)}re.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let pc=null;function mp(b){pc&&pc(b)}function lu(){ds.stop()}function cu(){ds.start()}let ds=new vd;ds.setAnimationLoop(mp),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(b){pc=b,_t.setAnimationLoop(b),b===null?ds.stop():ds.start()},_t.addEventListener("sessionstart",lu),_t.addEventListener("sessionend",cu),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(b,k);let j=_t.enabled===!0&&_t.isPresenting===!0,Z=A!==null&&(W===null||j)&&A.begin(w,W);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(k),k=_t.getCamera()),b.isScene===!0&&b.onBeforeRender(w,b,k,W),L=lt.get(b,y.length),L.init(k),L.state.textureUnits=ne.getTextureUnits(),y.push(L),$.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?rt.setFromArrayCamera(k):G.setFromProjectionMatrix($,Yn,k.reversedDepth),ot=this.localClippingEnabled,at=ct.init(this.clippingPlanes,ot),R=Qt.get(b,x.length),R.init(),x.push(R),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let kt=w.xr.getDepthSensingMesh();kt!==null&&mc(kt,k,-1/0,w.sortObjects)}mc(b,k,0,w.sortObjects),R.finish(),U!==null&&U.updateLights(L.state.lightsArray),w.sortObjects===!0&&R.sort(dt,bt),Lt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Lt&&Ht.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),at===!0&&ct.beginShadows();let J=L.state.shadowsArray;if(Ct.render(J,b,k),at===!0&&ct.endShadows(),(Z&&A.hasRenderPass())===!1){let kt=R.opaque,It=R.transmissive;if(L.setupLights(),k.isArrayCamera){let zt=k.cameras;if(It.length>0)for(let Yt=0,te=zt.length;Yt<te;Yt++){let pe=zt[Yt];uu(kt,It,b,pe)}Lt&&Ht.render(b);for(let Yt=0,te=zt.length;Yt<te;Yt++){let pe=zt[Yt];hu(R,b,pe,pe.viewport)}}else It.length>0&&uu(kt,It,b,k),Lt&&Ht.render(b),hu(R,b,k)}W!==null&&z===0&&(ne.updateMultisampleRenderTarget(W),ne.updateRenderTargetMipmap(W)),Z&&A.end(w),b.isScene===!0&&b.onAfterRender(w,b,k),Dt.resetDefaultState(),H=-1,X=null,y.pop(),y.length>0?(L=y[y.length-1],ne.setTextureUnits(L.state.textureUnits),at===!0&&ct.setGlobalState(w.clippingPlanes,L.state.camera)):L=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,U!==null&&U.renderEnd()};function mc(b,k,j,Z){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)L.pushLight(b),b.castShadow&&L.pushShadow(b);else if(b.isSprite){let kt=k.isArrayCamera?rt:G;if(!b.frustumCulled||b.intersectsFrustum(kt)){Z&&Rt.setFromMatrixPosition(b.matrixWorld).applyMatrix4($);let It=gt.update(b),zt=b.material;zt.visible&&R.push(b,It,zt,j,Rt.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){let kt=k.isArrayCamera?rt:G;if(!b.frustumCulled||b.intersectsFrustum(kt)){let It=gt.update(b),zt=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Rt.copy(b.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Rt.copy(It.boundingSphere.center)),Rt.applyMatrix4(b.matrixWorld).applyMatrix4($)),Array.isArray(zt)){let Yt=It.groups;for(let te=0,pe=Yt.length;te<pe;te++){let Vt=Yt[te],fe=zt[Vt.materialIndex];fe&&fe.visible&&R.push(b,It,fe,j,Rt.z,Vt,k)}}else zt.visible&&R.push(b,It,zt,j,Rt.z,null,k)}}}let Pt=b.children;for(let kt=0,It=Pt.length;kt<It;kt++)mc(Pt[kt],k,j,Z)}function hu(b,k,j,Z){let{opaque:J,transmissive:Pt,transparent:kt}=b;L.setupLightsView(j),at===!0&&ct.setGlobalState(w.clippingPlanes,j),Z&&Tt.viewport(st.copy(Z)),J.length>0&&Da(J,k,j),Pt.length>0&&Da(Pt,k,j),kt.length>0&&Da(kt,k,j),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function uu(b,k,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[Z.id]===void 0){let Vt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[Z.id]=new An(1,1,{generateMipmaps:!0,type:Vt?kn:In,minFilter:Cs,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Pt=L.state.transmissionRenderTarget[Z.id],kt=Z.viewport||st;Pt.setSize(kt.z*w.transmissionResolutionScale,kt.w*w.transmissionResolutionScale);let It=w.getRenderTarget(),zt=w.getActiveCubeFace(),Yt=w.getActiveMipmapLevel();w.setRenderTarget(Pt),w.getClearColor(F),O=w.getClearAlpha(),O<1&&w.setClearColor(16777215,.5),w.clear(),Lt&&Ht.render(j);let te=w.toneMapping;w.toneMapping=$n;let pe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),L.setupLightsView(Z),at===!0&&ct.setGlobalState(w.clippingPlanes,Z),Da(b,j,Z),ne.updateMultisampleRenderTarget(Pt),ne.updateRenderTargetMipmap(Pt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let fe=0,qe=k.length;fe<qe;fe++){let De=k[fe],{object:Ae,geometry:vn,material:Gt,group:bn}=De;if(Gt.side===Ne&&Ae.layers.test(Z.layers)){let Me=Gt.side;Gt.side=xn,Gt.needsUpdate=!0,fu(Ae,j,Z,vn,Gt,bn),Gt.side=Me,Gt.needsUpdate=!0,Vt=!0}}Vt===!0&&(ne.updateMultisampleRenderTarget(Pt),ne.updateRenderTargetMipmap(Pt))}w.setRenderTarget(It,zt,Yt),w.setClearColor(F,O),pe!==void 0&&(Z.viewport=pe),w.toneMapping=te}function Da(b,k,j){let Z=k.isScene===!0?k.overrideMaterial:null;for(let J=0,Pt=b.length;J<Pt;J++){let kt=b[J],{object:It,geometry:zt,group:Yt}=kt,te=kt.material;te.allowOverride===!0&&Z!==null&&(te=Z),It.layers.test(j.layers)&&fu(It,k,j,zt,te,Yt)}}function fu(b,k,j,Z,J,Pt){U!==null&&J.isNodeMaterial&&U.setObject(b,J),b.onBeforeRender(w,k,j,Z,J,Pt),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),J.onBeforeRender(w,k,j,Z,b,Pt),J.transparent===!0&&J.side===Ne&&J.forceSinglePass===!1?(J.side=xn,J.needsUpdate=!0,w.renderBufferDirect(j,k,Z,J,b,Pt),J.side=es,J.needsUpdate=!0,w.renderBufferDirect(j,k,Z,J,b,Pt),J.side=Ne):w.renderBufferDirect(j,k,Z,J,b,Pt),b.onAfterRender(w,k,j,Z,J,Pt)}function du(b){let k=0;for(let j of b)j.texture!==null&&k++;return k}function Ar(b,k,j){k.isScene!==!0&&(k=qt);let Z=Jt.get(b),J=L.state.lights,Pt=L.state.shadowsArray,kt=J.state.version,It=ut.getParameters(b,J.state,Pt,k,j,L.state.lightProbeGridArray),zt=ut.getProgramCacheKey(It),Yt=Z.programs;Z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let te=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Z.envMap=C.get(b.envMap||Z.environment,te),Z.envMapRotation=Z.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Yt===void 0&&(b.addEventListener("dispose",oe),Yt=new Map,Z.programs=Yt,Z.programVariants=new Map);let pe=Yt.get(zt);if(pe!==void 0){if(Z.currentProgram===pe&&Z.lightsStateVersion===kt)return mu(b,It),pe}else It.uniforms=ut.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,j,It),b.onBeforeCompile(It,w),pe=ut.acquireProgram(It,zt),Yt.set(zt,pe),Z.uniforms=It.uniforms;let Vt=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Vt.clippingPlanes=ct.uniform),mu(b,It),Z.needsLights=vp(b),Z.lightsStateVersion=kt,Z.needsLights&&(Vt.ambientLightColor.value=J.state.ambient,Vt.sunLights.value=J.state.sun,Vt.sunLightShadows.value=J.state.sunShadow,Vt.directionalLights.value=J.state.directional,Vt.directionalLightShadows.value=J.state.directionalShadow,Vt.spotLights.value=J.state.spot,Vt.spotLightShadows.value=J.state.spotShadow,Vt.rectAreaLights.value=J.state.rectArea,Vt.ltc_1.value=J.state.rectAreaLTC1,Vt.ltc_2.value=J.state.rectAreaLTC2,Vt.pointLights.value=J.state.point,Vt.pointLightShadows.value=J.state.pointShadow,Vt.hemisphereLights.value=J.state.hemi,Vt.sunShadowMatrix.value=J.state.sunShadowMatrix,Vt.sunShadowCascade.value=J.state.sunShadowCascade,Vt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Vt.spotLightMatrix.value=J.state.spotLightMatrix,Vt.spotLightMap.value=J.state.spotLightMap,Vt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=du(L.state.lightProbeGridArray),Z.currentProgram=pe,Z.uniformsList=null,pe}function gp(b,k,j,Z,J){let Pt=Jt.get(b),kt=Pt.currentProgram.id+","+Z+","+J,It=Pt.programVariants.get(kt);return It===void 0?(It=Ar(b,k,j),Pt.programVariants.set(kt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=Z,Pt.toneMapping=J),It}function pu(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=yr.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function mu(b,k){let j=Jt.get(b);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function xp(b,k,j,Z,J){k.isScene!==!0&&(k=qt),ne.resetTextureUnits();let Pt=k.fog,kt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,It=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:me.workingColorSpace,zt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Yt=C.get(Z.envMap||kt,zt),te=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pe=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Vt=!!j.morphAttributes.position,fe=!!j.morphAttributes.normal,qe=!!j.morphAttributes.color,De=$n;Z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(De=w.toneMapping);let Ae=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,vn=Ae!==void 0?Ae.length:0,Gt=Jt.get(Z),bn=L.state.lights;if(at===!0&&(ot===!0||b!==X)){let Oe=b===X&&Z.id===H;ct.setState(Z,b,Oe)}let Me=!1,ps=!1;Z.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==bn.state.version||J.isBatchedMesh&&Gt.batching===!1||!J.isBatchedMesh&&Gt.batching===!0||J.isBatchedMesh&&Gt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Gt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Gt.instancing===!1||!J.isInstancedMesh&&Gt.instancing===!0||J.isSkinnedMesh&&Gt.skinning===!1||!J.isSkinnedMesh&&Gt.skinning===!0||J.isInstancedMesh&&Gt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Gt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Gt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Gt.instancingMorph===!1&&J.morphTexture!==null||Gt.envMap!==Yt||Z.fog===!0&&Gt.fog!==Pt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ct.numPlanes||Gt.numIntersection!==ct.numIntersection)||Gt.vertexAlphas!==te||Gt.vertexTangents!==pe||Gt.morphTargets!==Vt||Gt.morphNormals!==fe||Gt.morphColors!==qe||Gt.morphTargetsCount!==vn||Gt.numLightProbeGrids!==du(L.state.lightProbeGridArray)?Me=!0:(Gt.outputColorSpace!==It||Gt.toneMapping!==De)&&(ps=!0):(Me=!0,Gt.__version=Z.version);let yn=Gt.currentProgram;(Me===!0||ps===!0)&&(yn=ps===!0?gp(Z,k,J,It,De):Ar(Z,k,J),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,yn,Gt));let Na=!1,Wi=!1,ms=!1,_e=yn.getUniforms(),fn=Gt.uniforms;if(Tt.useProgram(yn.program)&&(Na=!0,Wi=!0,ms=!0),Z.id!==H&&(H=Z.id,Wi=!0),Na||X!==b){Tt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_e.setValue(D,"projectionMatrix",b.projectionMatrix),_e.setValue(D,"viewMatrix",b.matrixWorldInverse);let on=_e.map.cameraPosition;on!==void 0&&on.setValue(D,At.setFromMatrixPosition(b.matrixWorld)),be.logarithmicDepthBuffer&&_e.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&_e.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),X!==b&&(X=b,Wi=!0,ms=!0)}if(Gt.needsLights&&(bn.state.sunShadowMap.length>0&&_e.setValue(D,"sunShadowMap",bn.state.sunShadowMap,ne),bn.state.directionalShadowMap.length>0&&_e.setValue(D,"directionalShadowMap",bn.state.directionalShadowMap,ne),bn.state.spotShadowMap.length>0&&_e.setValue(D,"spotShadowMap",bn.state.spotShadowMap,ne),bn.state.pointShadowMap.length>0&&_e.setValue(D,"pointShadowMap",bn.state.pointShadowMap,ne)),J.isSkinnedMesh){_e.setOptional(D,J,"bindMatrix"),_e.setOptional(D,J,"bindMatrixInverse");let Oe=J.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),_e.setValue(D,"boneTexture",Oe.boneTexture,ne))}J.isBatchedMesh&&(_e.setOptional(D,J,"batchingTexture"),_e.setValue(D,"batchingTexture",J._matricesTexture,ne),_e.setOptional(D,J,"batchingIdTexture"),_e.setValue(D,"batchingIdTexture",J._indirectTexture,ne),_e.setOptional(D,J,"batchingColorTexture"),J._colorsTexture!==null&&_e.setValue(D,"batchingColorTexture",J._colorsTexture,ne));let ri=j.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&N.update(J,j,yn),(Wi||Gt.receiveShadow!==J.receiveShadow)&&(Gt.receiveShadow=J.receiveShadow,_e.setValue(D,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(fn.envMapIntensity.value=k.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Lg()),Wi){if(_e.setValue(D,"toneMappingExposure",w.toneMappingExposure),Gt.needsLights&&_p(fn,ms),Pt&&Z.fog===!0&&wt.refreshFogUniforms(fn,Pt),wt.refreshMaterialUniforms(fn,Z,tt,et,L.state.transmissionRenderTarget[b.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Oe=M,on=0;for(let yi of L.state.lightProbeGridArray)yi.texture!==null&&(Oe.textures[on]=yi.texture,Oe.min[on]=yi.boundingBox.min,Oe.max[on]=yi.boundingBox.max,Oe.resolution[on]=yi.resolution,Oe.intensity[on]=yi.intensity,on++);for(let yi in Oe)Oe[yi].length=on;fn.probesSH.value=Oe.textures,fn.probesMin.value=Oe.min,fn.probesMax.value=Oe.max,fn.probesResolution.value=Oe.resolution,fn.probesIntensity.value=Oe.intensity}yr.upload(D,pu(Gt),fn,ne)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(yr.upload(D,pu(Gt),fn,ne),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&_e.setValue(D,"center",J.center),_e.setValue(D,"modelViewMatrix",J.modelViewMatrix),_e.setValue(D,"normalMatrix",J.normalMatrix),_e.setValue(D,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Oe=Z.uniformsGroups;for(let on=0,yi=Oe.length;on<yi;on++){let xu=Oe[on];Ut.update(xu,yn),Ut.bind(xu,yn)}}return yn}function _p(b,k){b.ambientLightColor.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function vp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(b,k,j){let Z=Jt.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Jt.get(b.texture).__webglTexture=k,Jt.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let j=Jt.get(b);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,j=0){W=b,V=k,z=j;let Z=null,J=!1,Pt=!1;if(b){let It=Jt.get(b);if(It.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(D.FRAMEBUFFER,It.__webglFramebuffer),st.copy(b.viewport),ht.copy(b.scissor),yt=b.scissorTest,Tt.viewport(st),Tt.scissor(ht),Tt.setScissorTest(yt),H=-1;return}else if(It.__webglFramebuffer===void 0)ne.setupRenderTarget(b);else if(It.__hasExternalTextures)ne.rebindTextures(b,Jt.get(b.texture).__webglTexture,Jt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let te=b.depthTexture;if(It.__boundDepthTexture!==te){if(te!==null&&Jt.has(te)&&(b.width!==te.image.width||b.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(b)}}let zt=b.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Pt=!0);let Yt=Jt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Yt[k])?Z=Yt[k][j]:Z=Yt[k],J=!0):b.samples>0&&ne.useMultisampledRTT(b)===!1?Z=Jt.get(b).__webglMultisampledFramebuffer:Array.isArray(Yt)?Z=Yt[j]:Z=Yt,st.copy(b.viewport),ht.copy(b.scissor),yt=b.scissorTest}else st.copy(vt).multiplyScalar(tt).round(),ht.copy(K).multiplyScalar(tt).round(),yt=Mt;if(j!==0&&(Z=T),Tt.bindFramebuffer(D.FRAMEBUFFER,Z)&&Tt.drawBuffers(b,Z),Tt.viewport(st),Tt.scissor(ht),Tt.setScissorTest(yt),J){let It=Jt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,It.__webglTexture,j)}else if(Pt){let It=k;for(let zt=0;zt<b.textures.length;zt++){let Yt=Jt.get(b.textures[zt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+zt,Yt.__webglTexture,j,It)}}else if(b!==null&&j!==0){let It=Jt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,j)}H=-1};function gu(b){let k=Jt.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=be.textureFormatReadable(b.format),k.__typeReadable=be.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,j,Z,J,Pt,kt,It=0){if(!(b&&b.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Jt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt]),Array.isArray(zt)&&(zt=zt[0]),zt){let Yt=Tt.getBoundFramebuffer(D.READ_FRAMEBUFFER);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,zt);try{let te=b.textures[It],pe=te.format,Vt=te.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It);let fe=gu(te);if(fe.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-Z&&j>=0&&j<=b.height-J&&D.readPixels(k,j,Z,J,Et.convert(pe),Et.convert(Vt),Pt)}finally{Tt.bindFramebuffer(D.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(b,k,j,Z,J,Pt,kt,It=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Jt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt]),Array.isArray(zt)&&(zt=zt[0]),zt)if(k>=0&&k<=b.width-Z&&j>=0&&j<=b.height-J){let Yt=Tt.getBoundFramebuffer(D.READ_FRAMEBUFFER);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,zt);let te=b.textures[It],pe=te.format,Vt=te.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It);let fe=gu(te);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.bufferData(D.PIXEL_PACK_BUFFER,Pt.byteLength,D.STREAM_READ),D.readPixels(k,j,Z,J,Et.convert(pe),Et.convert(Vt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(D.READ_FRAMEBUFFER,Yt);let De=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Bf(D,De,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Pt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(qe),D.deleteSync(De),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,j=0){let Z=Math.pow(2,-j),J=Math.floor(b.image.width*Z),Pt=Math.floor(b.image.height*Z),kt=k!==null?k.x:0,It=k!==null?k.y:0;ne.setTexture2D(b,0),Tt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,kt,It,J,Pt),Tt.unbindTexture()},this.copyTextureToTexture=function(b,k,j=null,Z=null,J=0,Pt=0){let kt,It,zt,Yt,te,pe,Vt,fe,qe,De=b.isCompressedTexture?b.mipmaps[Pt]:b.image;if(j!==null)kt=j.max.x-j.min.x,It=j.max.y-j.min.y,zt=j.isBox3?j.max.z-j.min.z:1,Yt=j.min.x,te=j.min.y,pe=j.isBox3?j.min.z:0;else{let _e=Math.pow(2,-J);kt=Math.floor(b.width*_e),It=Math.floor(b.height*_e),b.isDataArrayTexture?zt=De.depth:b.isData3DTexture?zt=Math.floor(De.depth*_e):zt=1,Yt=0,te=0,pe=0}Z!==null?(Vt=Z.x,fe=Z.y,qe=Z.z):(Vt=0,fe=0,qe=0);let Ae=Et.convert(k.format),vn=Et.convert(k.type),Gt;k.isData3DTexture?(ne.setTexture3D(k,0),Gt=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ne.setTexture2DArray(k,0),Gt=D.TEXTURE_2D_ARRAY):(ne.setTexture2D(k,0),Gt=D.TEXTURE_2D),Tt.activeTexture(D.TEXTURE0),Tt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),Tt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Tt.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let bn=Tt.getParameter(D.UNPACK_ROW_LENGTH),Me=Tt.getParameter(D.UNPACK_IMAGE_HEIGHT),ps=Tt.getParameter(D.UNPACK_SKIP_PIXELS),yn=Tt.getParameter(D.UNPACK_SKIP_ROWS),Na=Tt.getParameter(D.UNPACK_SKIP_IMAGES);Tt.pixelStorei(D.UNPACK_ROW_LENGTH,De.width),Tt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,De.height),Tt.pixelStorei(D.UNPACK_SKIP_PIXELS,Yt),Tt.pixelStorei(D.UNPACK_SKIP_ROWS,te),Tt.pixelStorei(D.UNPACK_SKIP_IMAGES,pe);let Wi=b.isDataArrayTexture||b.isData3DTexture,ms=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let _e=Jt.get(b),fn=Jt.get(k),ri=Jt.get(_e.__renderTarget),Oe=Jt.get(fn.__renderTarget);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,ri.__webglFramebuffer),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let on=0;on<zt;on++)Wi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.get(b).__webglTexture,J,pe+on),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.get(k).__webglTexture,Pt,qe+on)),D.blitFramebuffer(Yt,te,Yt+kt,te+It,Vt,fe,Vt+kt,fe+It,D.DEPTH_BUFFER_BIT,D.NEAREST);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(J!==0||b.isRenderTargetTexture||Jt.has(b)){let _e=Jt.get(b),fn=Jt.get(k);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,Q),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let ri=0;ri<zt;ri++)Wi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.__webglTexture,J,pe+ri):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,J),ms?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fn.__webglTexture,Pt,qe+ri):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fn.__webglTexture,Pt),J!==0?D.blitFramebuffer(Yt,te,Yt+kt,te+It,Vt,fe,Vt+kt,fe+It,D.COLOR_BUFFER_BIT,D.NEAREST):ms?D.copyTexSubImage3D(Gt,Pt,Vt,fe,qe+ri,Yt,te,kt,It):D.copyTexSubImage2D(Gt,Pt,Vt,fe,Yt,te,kt,It);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ms?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Gt,Pt,Vt,fe,qe,kt,It,zt,Ae,vn,De.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Gt,Pt,Vt,fe,qe,De.width,De.height,zt,Ae,De.data):D.texSubImage3D(Gt,Pt,Vt,fe,qe,kt,It,zt,Ae,vn,De):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Pt,Vt,fe,kt,It,Ae,vn,De.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Pt,Vt,fe,De.width,De.height,Ae,De.data):D.texSubImage2D(D.TEXTURE_2D,Pt,Vt,fe,kt,It,Ae,vn,De);Tt.pixelStorei(D.UNPACK_ROW_LENGTH,bn),Tt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me),Tt.pixelStorei(D.UNPACK_SKIP_PIXELS,ps),Tt.pixelStorei(D.UNPACK_SKIP_ROWS,yn),Tt.pixelStorei(D.UNPACK_SKIP_IMAGES,Na),Pt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&D.generateMipmap(Gt),Tt.unbindTexture()},this.initRenderTarget=function(b){Jt.get(b).__webglFramebuffer===void 0&&ne.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ne.setTextureCube(b,0):b.isData3DTexture?ne.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ne.setTexture2DArray(b,0):ne.setTexture2D(b,0),Tt.unbindTexture()},this.resetState=function(){V=0,z=0,W=null,Tt.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Zl=class extends Ce{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Rn;t.deleteAttribute("uv");let e=new We({side:xn}),n=new We,s=new Ri(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Nt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new di(t,n,6),o=new Ye;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Nt(t,Er(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Nt(t,Er(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Nt(t,Er(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Nt(t,Er(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Nt(t,Er(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Nt(t,Er(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Er(i){return new ca({color:0,emissive:16777215,emissiveIntensity:i})}function Qd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Qe;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Cd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);let p=Cd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Cd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Qn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ke(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let _=h.getComponent(f,p);o.setComponent(f+u,p,_)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Eg=new Float64Array(1),ex=new Int32Array(Eg.buffer);var bg=112,Se=60/bg,Pn=16,se=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),St=(i,t,e)=>i+(t-i)*e,ft=(i,t,e)=>se((i-t)/(e-t));var mt={in2:i=>i*i,in3:i=>i*i*i,out2:i=>1-(1-i)**2,out3:i=>1-(1-i)**3,out5:i=>1-(1-i)**5,io:i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,ios:i=>.5-.5*Math.cos(Math.PI*i),back:(i,t=1.9)=>1+(t+1)*(i-1)**3+t*(i-1)**2,elastic:i=>i<=0?0:i>=1?1:2**(-9*i)*Math.sin((i*9-.75)*2*Math.PI/3)+1,bounce:i=>i<1/2.75?7.5625*i*i:i<2/2.75?7.5625*(i-=1.5/2.75)*i+.75:i<2.5/2.75?7.5625*(i-=2.25/2.75)*i+.9375:7.5625*(i-=2.625/2.75)*i+.984375},Te=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ue=(i,t=5)=>i<0?0:Math.exp(-(i-Math.floor(i))*t);var he=i=>new Xt(i),Tg=i=>{i=i.index?i.toNonIndexed():i;for(let t of Object.keys(i.attributes))["position","normal"].includes(t)||i.deleteAttribute(t);return i};function wg(i,t){i=Tg(i);let e=new Xt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new Ke(s,3)),i}var Jl=new de,Pd=new He,Id=new en,Dd=new P,Nd=new P;function q(i,t,e=[0,0,0],n=[0,0,0],s=1){i=wg(i,t);let r=Array.isArray(s)?s:[s,s,s];return Jl.compose(Dd.set(...e),Pd.setFromEuler(Id.set(...n)),Nd.set(...r)),i.applyMatrix4(Jl),i}var ye=i=>Qd(i,!1),hn=(i={})=>new We({vertexColors:!0,roughness:.55,metalness:0,...i}),Zt=(i,t={})=>new We({color:i,roughness:.5,metalness:0,...t});function Kn(i,t,e,n,s,r=0,a=0,o=0,c=1,l=c,h=c){Jl.compose(Dd.set(e,n,s),Pd.setFromEuler(Id.set(r,a,o)),Nd.set(c,l,h)),Jl.toArray(i.instanceMatrix.array,t*16)}function Gn(i,t,e,n=!0){let s=new di(i,t,e);return s.frustumCulled=!1,s.castShadow=n,s.receiveShadow=n,s}function sn(i,{hemi:t=1.7,sky:e="#ffffff",ground:n="#b090c0",dir:s=2.4,color:r="#fff3e0",pos:a=[6,12,10],size:o=12,shadow:c=!0,map:l=1024}={}){let h=new ua(e,n,t);i.add(h);let u=new pa(r,s);if(u.position.set(...a),i.add(u,u.target),c){u.castShadow=!0,u.shadow.mapSize.set(l,l);let f=u.shadow.camera;f.left=f.bottom=-o,f.right=f.top=o,f.near=.5,f.far=60,u.shadow.bias=-6e-4,u.shadow.normalBias=.04,u.shadow.radius=4}return{h,d:u}}function rn(i,t,e,n="#ffffff",s=0,r=[.5,.5],a=.5){let o=new Ie({depthTest:!1,depthWrite:!1,uniforms:{a:{value:he(t)},b:{value:he(e)},g:{value:he(n)},ga:{value:s},gp:{value:new pt(...r)},gr:{value:a},rays:{value:0},rt:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy*2.,1.,1.);}",fragmentShader:`varying vec2 v;uniform vec3 a,b,g;uniform float ga,gr,rays,rt;uniform vec2 gp;
    float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
    void main(){vec3 c=mix(b,a,smoothstep(0.,1.,v.y));vec2 d=(v-gp)*vec2(1.,1.9);float r=length(d);c=mix(c,g,ga*exp(-r*r/(gr*gr)));
    if(rays>0.){float an=atan(d.y,d.x)+rt;float k=smoothstep(-.04,.04,sin(an*9.));c=mix(c,g,k*rays);}
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(h(mod(gl_FragCoord.xy,311.))-.5)*.009;
    }`}),c=new Nt(new Pe(1,1),o);return c.frustumCulled=!1,c.renderOrder=-1e3,i.add(c),o.uniforms}function ke(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function un(i,t={}){let e=new Ms(i);return e.colorSpace=pn,e.anisotropy=8,Object.assign(e,t),e}var Yh;function Ud(){if(Yh)return Yh;let[i,t]=ke(128,128),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.45)"),e.addColorStop(.6,"rgba(255,255,255,.1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Yh=un(i)}function Vn(i,t,e=1){let n=new Zr(new ur({map:Ud(),color:i,transparent:!0,opacity:e,blending:Ci,depthWrite:!1}));return n.scale.setScalar(t),n}function Wn(i,{additive:t=!0}={}){let e=new Qe;e.setAttribute("position",new Ke(new Float32Array(i*3),3)),e.setAttribute("aC",new Ke(new Float32Array(i*3),3)),e.setAttribute("aS",new Ke(new Float32Array(i),1));let n=new Ie({transparent:!0,depthWrite:!1,blending:t?Ci:ns,uniforms:{t:{value:Ud()},px:{value:1e3},op:{value:1}},vertexShader:"attribute vec3 aC;attribute float aS;varying vec3 vC;uniform float px;void main(){vC=aC;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(160.,aS*px*projectionMatrix[1][1]/-p.z);if(aS<.004)gl_Position=vec4(9.,9.,9.,1.);}",fragmentShader:`uniform sampler2D t;uniform float op;varying vec3 vC;void main(){float a=min(1.,texture2D(t,gl_PointCoord).a*1.9);gl_FragColor=vec4(vC,a*op);
#include <colorspace_fragment>
}`}),s=new Kr(e,n);return s.frustumCulled=!1,s.setP=(r,a,o,c,l)=>{let h=e.attributes.position.array;h[r*3]=a,h[r*3+1]=o,h[r*3+2]=c,e.attributes.aS.array[r]=l},s.setC=(r,a,o=1)=>{let c=e.attributes.aC.array;c[r*3]=a.r*o,c[r*3+1]=a.g*o,c[r*3+2]=a.b*o},s.flush=()=>{e.attributes.position.needsUpdate=e.attributes.aS.needsUpdate=e.attributes.aC.needsUpdate=!0},s}function an(i,t,e,n=10,s=16.5){i.aspect=e;let r=Math.max(n/e,s*1.075),a=se((e-.48)/.1)*.028;return i.setViewOffset(1e3*e,1e3,0,-1e3*a,1e3*e,1e3),i.fov=2*Math.atan(r/2/t)*180/Math.PI,i.updateProjectionMatrix(),r}function Ra(i){let t=i[0].length-1,e=i.map((n,s)=>{let r=i[Math.max(0,s-1)],a=i[Math.min(i.length-1,s+1)],o=a[0]-r[0]||1;return n.slice(1).map((c,l)=>s===0||s===i.length-1?0:(a[l+1]-r[l+1])/o)});return n=>{if(n<=i[0][0])return i[0].slice(1);if(n>=i[i.length-1][0])return i[i.length-1].slice(1);let s=0;for(;n>i[s+1][0];)s++;let r=i[s],a=i[s+1],o=a[0]-r[0],c=(n-r[0])/o,l=c*c,h=l*c,u=[];for(let f=0;f<t;f++)u.push((2*h-3*l+1)*r[f+1]+(h-2*l+c)*o*e[s][f]+(-2*h+3*l)*a[f+1]+(h-l)*o*e[s+1][f]);return u}}function Fd(i){i.beginPath(),i.moveTo(0,.5),i.bezierCurveTo(.1,.3,.42,.02,.8,.03),i.bezierCurveTo(.98,.04,1,.18,.93,.32),i.bezierCurveTo(.86,.46,.62,.6,.34,.6),i.bezierCurveTo(.18,.6,.06,.57,0,.53),i.closePath()}function Od(i){i.beginPath(),i.moveTo(0,.52),i.bezierCurveTo(.2,.52,.52,.52,.68,.64),i.bezierCurveTo(.8,.75,.7,.93,.52,.965),i.bezierCurveTo(.4,.99,.33,.9,.25,.8),i.bezierCurveTo(.14,.68,.03,.62,0,.56),i.closePath()}function _i(i=256){let[t,e]=ke(i,i);e.fillStyle="#fff";for(let n of[1,-1])e.save(),e.translate(i/2,0),e.scale(n*i*.5,i),Fd(e),e.fill(),Od(e),e.fill(),e.restore();return e.beginPath(),e.ellipse(i/2,i*.56,i*.022,i*.19,0,0,7),e.fill(),t}function Bd(i={},t=512){let{a:e="#ff9cc4",b:n="#ff3f86",c:s="#ffd98a",d:r="#ff9a3c",edge:a="#35103a",dot:o="#fff4e6"}=i,[c,l]=ke(t,t);l.scale(t,t);let h=(d,p,_,m)=>{l.save(),d(l),l.fillStyle=a,l.fill(),l.clip(),l.save(),l.translate(.035,.018),l.scale(.905,.945),d(l),l.fillStyle=p,l.fill(),l.clip(),l.strokeStyle=a,l.lineCap="round";for(let g of _)l.lineWidth=g[6]||.01,l.globalAlpha=.75,l.beginPath(),l.moveTo(g[0],g[1]),l.quadraticCurveTo(g[2],g[3],g[4],g[5]),l.stroke();l.globalAlpha=1,l.restore(),l.fillStyle=o;for(let g of m)l.beginPath(),l.arc(g[0],g[1],g[2],0,7),l.fill();l.restore()},u=l.createRadialGradient(.05,.5,.02,.35,.32,.75);u.addColorStop(0,"#fff0d8"),u.addColorStop(.25,e),u.addColorStop(.75,n),u.addColorStop(1,a);let f=[[0,.52,.35,.3,.82,.05],[0,.52,.4,.36,.95,.16],[0,.52,.42,.42,.92,.3],[0,.52,.4,.48,.78,.44],[0,.52,.34,.53,.58,.56]];return h(Od,(()=>{let d=l.createRadialGradient(.05,.55,.02,.3,.7,.55);return d.addColorStop(0,"#fff0d8"),d.addColorStop(.3,s),d.addColorStop(.8,r),d.addColorStop(1,n),d})(),[[0,.55,.35,.58,.7,.66],[0,.55,.32,.66,.71,.8],[0,.55,.28,.72,.6,.92],[0,.55,.2,.7,.42,.94]],[[.66,.7,.013],[.685,.77,.015],[.665,.845,.015],[.61,.905,.013],[.53,.94,.011]]),h(Fd,u,f,[[.8,.062,.013],[.875,.085,.016],[.925,.14,.018],[.925,.21,.016],[.9,.28,.014],[.85,.35,.012],[.78,.41,.01]]),un(c,{})}var Ag=`attribute vec4 aW;/*fase,velocidad,amplitud,base*/ attribute vec3 aT; attribute float aSide;
uniform float t;varying vec2 vU;varying vec3 vP;varying vec3 vT;varying float vB;
void main(){vU=uv;vT=aT;vB=aSide==0.?1.:0.;vec3 p=position;
 if(aSide!=0.){float r=p.x;float q=t*aW.y+aW.x;float an=aW.w+aW.z*sin(q-r*1.15)+.10*sin(q*2.-r*2.);
  float hl=1.-.16*(1.-abs(sin(an)));p=vec3(cos(an)*r*aSide,p.y+.05*sin(q-.6)*r*sign(p.y-.02),sin(an)*r);}
 else p.z+=.02;
 #ifdef USE_INSTANCING
 vec4 m=modelViewMatrix*instanceMatrix*vec4(p,1.);
 #else
 vec4 m=modelViewMatrix*vec4(p,1.);
 #endif
 vP=m.xyz;gl_Position=projectionMatrix*m;}`,Rg=`uniform sampler2D map;uniform float irid,lum,op;uniform vec3 bodyC;varying vec2 vU;varying vec3 vP;varying vec3 vT;varying float vB;
void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));vec3 v=normalize(-vP);float f=abs(dot(n,v));vec3 c;float a=1.;
 if(vB>.5){c=bodyC*(.6+.7*f);}else{vec4 x=texture2D(map,vU);if(x.a<.5)discard;c=x.rgb*vT;
  float l=.62+.55*abs(dot(n,normalize(vec3(.3,.5,.8))));c*=l;
  vec3 r=.5+.5*cos(6.283*(f*1.4+vU.x*.6+vec3(0.,.33,.67)));c+=r*irid*pow(1.-f*.75,1.5)*(.35+dot(x.rgb,vec3(.33)));}
 gl_FragColor=vec4(c*lum,op);
 #include <colorspace_fragment>
}`;function Cg(i){let t=[],e=[],n=[],s=[];for(let h of[1,-1]){let u=t.length/3;for(let f=0;f<=i;f++)for(let d=0;d<=i;d++){let p=d/i,_=f/i;t.push(p,.5-_,0),e.push(p,1-_),n.push(h)}for(let f=0;f<i;f++)for(let d=0;d<i;d++){let p=u+f*(i+1)+d;s.push(p,p+i+1,p+1,p+1,p+i+1,p+i+2)}}let r=h=>{h=h.toNonIndexed();let u=t.length/3,f=h.attributes.position;for(let d=0;d<f.count;d++)t.push(f.getX(d),f.getY(d),f.getZ(d)),e.push(0,0),n.push(0),s.push(u+d)},a=i<6,o=new xe(1,a?6:16,a?5:12);o.scale(.032,.19,.035),o.translate(0,-.06,0),r(o);let c=new xe(.042,a?6:14,a?5:10);if(c.translate(0,.13,0),r(c),!a)for(let h of[1,-1]){let u=new Ss(new P(h*.012,.15,0),new P(h*.04,.33,.02),new P(h*.17,.42,.05));r(new bs(u,14,.006,5));let f=new xe(.014,8,6);f.translate(h*.17,.42,.05),r(f)}let l=new ma;return l.setAttribute("position",new ee(t,3)),l.setAttribute("uv",new ee(e,2)),l.setAttribute("aSide",new ee(n,1)),l.setIndex(s),l}function as(i,t,{detail:e=i<4?14:4,irid:n=.35,lum:s=1,body:r="#2a0f2e"}={}){let a=Cg(e),o=new Float32Array(i*4),c=new Float32Array(i*3).fill(1);a.setAttribute("aW",new fi(o,4)),a.setAttribute("aT",new fi(c,3));let l=new Ie({side:Ne,uniforms:{t:{value:0},map:{value:t},irid:{value:n},lum:{value:s},op:{value:1},bodyC:{value:new Xt(r)}},vertexShader:Ag,fragmentShader:Rg}),h=new di(a,l,i);h.frustumCulled=!1;for(let u=0;u<i;u++)o[u*4]=u*2.399,o[u*4+1]=12,o[u*4+2]=.95,o[u*4+3]=.25;return h.W=o,h.T=c,h.touch=()=>{h.instanceMatrix.needsUpdate=!0,a.attributes.aW.needsUpdate=!0},h.tint=(u,f)=>{c[u*3]=f.r,c[u*3+1]=f.g,c[u*3+2]=f.b},h.u=l.uniforms,h}function $l(i,t,e){let n=i.width,s=i.getContext("2d").getImageData(0,0,n,n).data,r=[];for(;r.length<t;){let a=e()*n|0,o=e()*n|0;s[(o*n+a)*4+3]>128&&r.push([a/n-.5,.5-o/n])}return r}var Kl={g:{"0":[729,[["M",368,720],["L",368,720],["Q",473,720,547,677],["Q",621,634,660,551],["Q",699,468,699,349],["L",699,349],["Q",699,236,657,153],["Q",615,71,540,26],["Q",464,-19,361,-19],["L",361,-19],["Q",256,-19,182,24],["Q",108,67,69,149],["Q",30,232,30,352],["L",30,352],["Q",30,464,72,547],["Q",114,630,189,675],["Q",265,720,368,720],["Z"],["M",463,325],["L",463,325],["Q",463,448,452,522],["Q",441,596,418,628],["Q",395,661,360,661],["L",360,661],["Q",328,661,307,633],["Q",286,605,276,542],["Q",266,479,266,376],["L",266,376],["Q",266,252,277,178],["Q",288,105,311,72],["Q",334,39,369,39],["L",369,39],["Q",401,39,422,67],["Q",443,96,453,158],["Q",463,221,463,325],["Z"]]],"1":[509,[["M",85,585],["L",85,585],["L",116,585],["Q",134,585,141,576],["Q",149,568,149,543],["L",149,543],["L",149,124],["Q",149,104,141,94],["Q",133,84,119,80],["L",119,80],["L",69,69],["Q",36,61,36,34],["L",36,34],["Q",36,18,47,9],["Q",57,0,79,0],["L",79,0],["L",443,0],["Q",462,0,471,9],["Q",481,18,481,34],["L",481,34],["Q",481,62,453,69],["L",453,69],["L",409,80],["Q",395,84,388,94],["Q",380,104,380,124],["L",380,124],["L",380,677],["Q",380,716,341,716],["L",341,716],["Q",329,716,318,713],["Q",307,710,293,703],["L",293,703],["Q",252,683,218,673],["Q",184,662,133,662],["L",133,662],["L",88,662],["Q",67,662,55,651],["Q",43,640,43,624],["L",43,624],["Q",43,607,53,596],["Q",63,585,85,585],["Z"]]],"2":[666,[["M",30,90],["L",30,90],["Q",30,149,76,185],["L",76,185],["Q",95,199,121,208],["L",121,208],["L",189,242],["Q",243,270,281,306],["Q",319,343,339,392],["Q",359,441,359,506],["L",359,506],["Q",359,567,352,603],["Q",345,639,332,655],["Q",320,671,302,671],["L",302,671],["Q",276,671,266,648],["Q",256,625,256,584],["L",256,584],["L",256,514],["Q",256,468,227,440],["Q",199,413,149,413],["L",149,413],["Q",102,413,73,442],["Q",45,472,45,525],["L",45,525],["Q",45,576,75,620],["Q",105,665,167,692],["Q",229,720,326,720],["L",326,720],["Q",421,720,481,693],["Q",542,667,571,621],["Q",601,574,601,514],["L",601,514],["Q",601,461,571,416],["Q",541,371,477,330],["Q",414,289,315,247],["L",315,247],["L",247,219],["Q",266,217,285,215],["L",285,215],["Q",320,210,353,204],["Q",386,198,421,193],["Q",456,189,495,189],["L",495,189],["Q",529,189,549,201],["Q",570,214,587,242],["L",587,242],["Q",595,255,604,260],["Q",613,265,624,264],["L",624,264],["Q",636,263,643,252],["Q",649,241,648,217],["L",648,217],["Q",641,131,618,79],["Q",594,28,555,4],["Q",517,-19,464,-19],["L",464,-19],["Q",422,-19,391,-8],["Q",360,4,337,31],["Q",315,59,299,106],["L",299,106],["Q",291,130,284,138],["Q",277,145,267,145],["L",267,145],["Q",255,145,247,134],["Q",239,123,236,97],["L",236,97],["Q",233,54,218,28],["Q",204,3,180,-8],["Q",156,-19,122,-19],["L",122,-19],["Q",82,-19,56,10],["Q",30,40,30,90],["Z"]]],"3":[617,[["M",556,607],["L",319,387],["Q",320,387,322,388],["L",322,388],["Q",335,389,349,389],["L",349,389],["Q",421,389,475,367],["Q",529,345,559,304],["Q",590,264,590,207],["L",590,207],["Q",590,138,555,87],["Q",520,36,454,8],["Q",389,-19,299,-19],["L",299,-19],["Q",212,-19,154,2],["Q",96,23,67,60],["Q",38,97,38,144],["L",38,144],["Q",38,192,70,222],["Q",101,253,147,253],["L",147,253],["Q",197,253,222,227],["Q",248,201,248,158],["L",248,158],["L",248,104],["Q",248,74,261,53],["Q",274,33,298,33],["L",298,33],["Q",321,33,338,47],["Q",354,61,363,93],["Q",372,124,372,176],["L",372,176],["Q",372,252,348,285],["Q",324,318,283,318],["L",283,318],["L",247,318],["Q",227,318,217,327],["Q",207,336,207,353],["L",207,353],["Q",207,365,213,375],["Q",219,385,233,398],["L",233,398],["L",385,530],["L",195,530],["Q",174,530,163,522],["Q",152,515,148,499],["L",148,499],["L",137,459],["Q",134,445,124,436],["Q",115,428,97,428],["L",97,428],["Q",79,428,68,437],["Q",57,447,59,466],["L",59,466],["L",77,654],["Q",79,676,94,688],["Q",109,700,135,700],["L",135,700],["L",543,700],["Q",572,700,585,693],["Q",598,686,598,669],["L",598,669],["Q",598,659,590,645],["Q",582,631,556,607],["L",556,607],["Z"]]],"4":[697,[["M",327,239],["L",327,303],["Q",327,317,331,327],["Q",336,337,345,345],["L",345,345],["L",484,470],["Q",497,482,506,485],["Q",515,489,523,489],["L",523,489],["Q",534,489,541,482],["Q",547,476,547,461],["L",547,461],["L",548,239],["L",614,239],["Q",632,239,643,232],["Q",654,225,654,209],["L",654,209],["Q",654,175,613,175],["L",613,175],["L",548,175],["L",548,115],["Q",548,99,555,92],["Q",561,84,573,80],["L",573,80],["L",607,68],["Q",623,63,631,55],["Q",639,47,639,34],["L",639,34],["Q",639,18,629,9],["Q",619,0,597,0],["L",597,0],["L",270,0],["Q",228,0,228,33],["L",228,33],["Q",228,59,259,68],["L",259,68],["L",303,80],["Q",315,84,321,91],["Q",327,98,327,114],["L",327,114],["L",327,175],["L",57,175],["Q",37,175,26,185],["Q",15,196,15,214],["L",15,214],["Q",15,223,21,234],["Q",28,245,45,261],["L",45,261],["L",201,403],["Q",227,426,240,446],["Q",253,467,253,487],["L",253,487],["Q",253,504,247,520],["Q",241,536,232,551],["Q",224,567,217,585],["Q",211,604,211,628],["L",211,628],["Q",211,659,227,684],["Q",243,709,274,723],["Q",306,737,354,737],["L",354,737],["Q",411,737,445,710],["Q",480,682,480,632],["L",480,632],["Q",480,611,473,589],["Q",466,567,443,537],["Q",421,508,376,468],["L",376,468],["L",121,239],["L",327,239],["Z"]]],"5":[632,[["M",40,141],["L",40,141],["Q",40,190,71,221],["Q",103,253,150,253],["L",150,253],["Q",199,253,224,226],["Q",249,199,249,157],["L",249,157],["L",249,86],["Q",249,63,262,46],["Q",276,29,301,29],["L",301,29],["Q",332,29,352,66],["Q",372,103,372,183],["L",372,183],["Q",372,273,342,312],["Q",312,352,262,352],["L",262,352],["Q",246,352,232,348],["Q",218,344,203,336],["Q",188,327,171,314],["L",171,314],["Q",156,302,145,297],["Q",134,292,121,292],["L",121,292],["Q",107,292,96,300],["Q",85,309,85,326],["L",85,326],["L",85,660],["Q",85,684,99,697],["Q",113,711,142,711],["L",142,711],["Q",154,711,167,709],["Q",180,707,201,701],["L",201,701],["Q",227,694,259,688],["Q",290,683,325,680],["Q",359,677,393,677],["L",393,677],["Q",451,677,484,685],["Q",516,694,534,707],["Q",552,720,563,722],["Q",574,724,581,721],["Q",588,719,592,710],["Q",597,702,594,685],["L",594,685],["Q",585,614,556,571],["Q",527,528,475,509],["Q",423,490,347,490],["L",347,490],["Q",305,490,261,495],["Q",218,500,179,510],["L",179,510],["Q",169,512,160,515],["L",160,515],["L",160,376],["Q",174,386,189,394],["L",189,394],["Q",217,410,251,417],["Q",285,424,330,424],["L",330,424],["Q",408,424,467,398],["Q",526,372,558,324],["Q",591,277,591,212],["L",591,212],["Q",591,137,554,86],["Q",517,34,449,7],["Q",382,-19,292,-19],["L",292,-19],["Q",208,-19,152,2],["Q",96,23,68,59],["Q",40,95,40,141],["Z"]]],"6":[673,[["M",383,720],["L",383,720],["Q",461,720,514,698],["Q",568,677,596,641],["Q",624,606,624,565],["L",624,565],["Q",624,515,593,487],["Q",563,459,512,459],["L",512,459],["Q",461,459,432,485],["Q",404,511,404,559],["L",404,559],["L",404,609],["Q",404,636,393,649],["Q",381,662,358,662],["L",358,662],["Q",337,662,318,644],["Q",300,626,287,585],["Q",274,545,267,478],["L",267,478],["Q",262,435,260,379],["L",260,379],["Q",282,395,310,407],["L",310,407],["Q",358,427,417,427],["L",417,427],["Q",487,427,537,403],["Q",588,380,615,334],["Q",643,288,643,221],["L",643,221],["Q",643,150,606,95],["Q",570,41,503,11],["Q",437,-19,346,-19],["L",346,-19],["Q",245,-19,174,23],["Q",104,66,67,144],["Q",30,222,30,327],["L",30,327],["Q",30,450,72,538],["Q",115,626,194,673],["Q",273,720,383,720],["Z"],["M",259,315],["L",259,315],["Q",259,314,259,313],["L",259,313],["Q",259,204,271,144],["Q",282,84,301,61],["Q",320,38,343,38],["L",343,38],["Q",380,38,401,75],["Q",423,113,423,195],["L",423,195],["Q",423,270,396,308],["Q",370,346,329,346],["L",329,346],["Q",308,346,288,336],["L",288,336],["Q",272,328,259,315],["Z"]]],"7":[572,[["M",282,385],["L",398,508],["L",173,508],["Q",152,508,142,502],["Q",133,495,129,478],["L",129,478],["L",115,425],["Q",112,410,102,402],["Q",91,393,74,393],["L",74,393],["Q",55,393,45,403],["Q",35,413,36,433],["L",36,433],["L",50,655],["Q",51,675,64,688],["Q",77,700,100,700],["L",100,700],["L",529,700],["Q",558,700,573,687],["Q",588,675,588,655],["L",588,655],["Q",588,642,579,628],["Q",571,614,550,589],["L",550,589],["L",451,475],["Q",412,429,389,400],["Q",366,370,354,351],["Q",343,332,340,319],["Q",337,305,337,292],["L",337,292],["Q",337,264,349,244],["Q",361,225,376,206],["Q",392,187,404,163],["Q",416,139,416,104],["L",416,104],["Q",416,55,380,17],["Q",345,-20,274,-20],["L",274,-20],["Q",206,-20,165,17],["Q",123,54,123,122],["L",123,122],["Q",123,157,137,192],["Q",150,228,185,273],["Q",219,319,282,385],["L",282,385],["Z"]]],"8":[690,[["M",321,-19],["L",321,-19],["Q",222,-19,161,4],["Q",100,27,72,67],["Q",44,107,44,157],["L",44,157],["Q",44,197,69,229],["Q",95,261,150,281],["L",150,281],["Q",176,291,211,297],["L",211,297],["Q",138,324,100,364],["L",100,364],["Q",48,419,48,487],["L",48,487],["Q",48,547,82,600],["Q",116,653,187,686],["Q",259,720,371,720],["L",371,720],["Q",457,720,519,695],["Q",582,670,616,626],["Q",650,582,650,525],["L",650,525],["Q",650,483,624,445],["Q",599,407,542,383],["L",542,383],["Q",521,373,494,367],["L",494,367],["Q",562,340,601,304],["L",601,304],["Q",653,254,653,190],["L",653,190],["Q",653,130,615,82],["Q",576,35,502,8],["Q",428,-19,321,-19],["Z"],["M",400,399],["L",400,399],["Q",402,404,405,408],["L",405,408],["Q",417,432,424,462],["Q",431,491,431,525],["L",431,525],["Q",431,572,421,604],["Q",412,636,392,653],["Q",372,670,342,670],["L",342,670],["Q",317,670,300,657],["Q",284,644,276,622],["Q",268,600,268,571],["L",268,571],["Q",268,525,284,490],["Q",300,456,337,431],["L",337,431],["Q",362,413,400,399],["Z"],["M",281,275],["L",281,275],["Q",275,260,273,241],["L",273,241],["Q",268,206,268,173],["L",268,173],["Q",268,106,287,67],["Q",306,28,348,28],["L",348,28],["Q",385,28,402,55],["Q",419,81,419,126],["L",419,126],["Q",419,160,406,189],["Q",393,218,361,240],["L",361,240],["Q",332,261,281,275],["Z"]]],"9":[673,[["M",290,-19],["L",290,-19],["Q",212,-19,158,2],["Q",105,24,77,59],["Q",49,95,49,135],["L",49,135],["Q",49,186,80,213],["Q",110,241,161,241],["L",161,241],["Q",212,241,240,215],["Q",269,189,269,141],["L",269,141],["L",269,91],["Q",269,65,280,52],["Q",292,39,315,39],["L",315,39],["Q",344,39,366,71],["Q",388,104,401,181],["L",401,181],["Q",411,239,414,329],["L",414,329],["Q",392,313,363,301],["L",363,301],["Q",315,281,256,281],["L",256,281],["Q",186,281,135,304],["Q",85,327,57,372],["Q",30,417,30,482],["L",30,482],["Q",30,553,66,606],["Q",103,660,169,690],["Q",236,720,327,720],["L",327,720],["Q",429,720,499,677],["Q",570,634,606,556],["Q",643,479,643,373],["L",643,373],["Q",643,251,601,163],["Q",558,75,479,28],["Q",400,-19,290,-19],["Z"],["M",414,390],["L",414,390],["Q",414,498,403,557],["L",403,557],["Q",391,616,372,639],["Q",353,663,331,663],["L",331,663],["Q",293,663,272,626],["Q",250,589,250,508],["L",250,508],["Q",250,437,276,399],["Q",303,362,344,362],["L",344,362],["Q",366,362,386,371],["L",386,371],["Q",402,378,414,390],["Z"]]],A:[785,[["M",257,33],["L",257,33],["Q",257,18,247,9],["Q",237,0,216,0],["L",216,0],["L",55,0],["Q",34,0,24,9],["Q",14,18,14,33],["L",14,33],["Q",14,44,19,52],["Q",24,59,36,67],["L",36,67],["L",46,73],["Q",63,83,72,98],["Q",82,113,93,150],["L",93,150],["L",221,565],["Q",230,595,228,608],["Q",225,622,207,630],["L",207,630],["Q",193,637,187,646],["Q",182,655,182,667],["L",182,667],["Q",182,683,192,691],["Q",203,700,224,700],["L",224,700],["L",544,700],["Q",566,700,576,691],["Q",586,683,586,667],["L",586,667],["Q",586,654,580,645],["Q",574,637,562,631],["L",562,631],["Q",550,625,547,615],["Q",545,605,552,583],["L",552,583],["L",691,143],["Q",702,110,710,94],["Q",719,79,732,72],["L",732,72],["Q",750,63,755,55],["Q",761,47,761,33],["L",761,33],["Q",761,18,751,9],["Q",741,0,719,0],["L",719,0],["L",455,0],["Q",433,0,423,9],["Q",413,18,413,33],["L",413,33],["Q",413,46,419,53],["Q",425,61,438,67],["L",438,67],["L",454,74],["Q",467,80,465,90],["Q",464,100,457,123],["L",457,123],["L",426,225],["L",205,225],["L",186,162],["Q",178,137,178,121],["Q",178,105,187,94],["Q",197,84,219,73],["L",219,73],["L",232,66],["Q",244,60,250,53],["Q",257,46,257,33],["Z"],["M",227,297],["L",404,297],["L",317,586],["L",227,297],["Z"]]],B:[773,[["M",755,168],["L",755,168],["Q",755,93,690,46],["Q",626,0,490,0],["L",490,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,82,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",402,700],["Q",500,700,570,674],["Q",640,648,677,602],["Q",715,555,715,493],["L",715,493],["Q",715,442,685,403],["Q",655,365,597,343],["L",597,343],["Q",584,338,569,334],["L",569,334],["Q",598,329,624,320],["L",624,320],["Q",686,298,720,258],["Q",755,219,755,168],["Z"],["M",346,637],["L",346,347],["L",387,347],["Q",424,347,449,361],["Q",474,375,486,405],["Q",498,434,498,479],["L",498,479],["Q",498,528,482,563],["Q",465,598,434,617],["Q",403,637,360,637],["L",360,637],["L",346,637],["Z"],["M",411,293],["L",411,293],["L",346,293],["L",346,122],["Q",346,92,363,78],["Q",380,64,411,64],["L",411,64],["L",437,64],["Q",465,64,485,77],["Q",505,90,516,115],["Q",528,140,528,175],["L",528,175],["Q",528,231,497,262],["Q",466,293,411,293],["Z"]]],C:[721,[["M",692,202],["L",692,202],["Q",692,162,671,122],["Q",650,83,611,51],["Q",572,19,517,-1],["Q",462,-20,394,-20],["L",394,-20],["Q",282,-20,200,27],["Q",119,74,74,156],["Q",30,239,30,347],["L",30,347],["Q",30,427,56,495],["Q",83,563,130,614],["Q",178,664,242,692],["Q",306,720,380,720],["L",380,720],["Q",426,720,455,712],["Q",484,704,501,696],["Q",519,687,531,687],["L",531,687],["Q",546,687,555,695],["Q",565,703,574,711],["Q",584,718,599,718],["L",599,718],["Q",611,718,619,710],["Q",627,702,633,684],["L",633,684],["L",684,505],["Q",689,490,680,478],["Q",672,466,657,462],["L",657,462],["Q",641,459,627,465],["Q",613,471,606,488],["L",606,488],["Q",580,549,549,582],["Q",519,616,485,629],["Q",452,643,418,643],["L",418,643],["Q",381,643,352,625],["Q",324,608,304,574],["Q",284,541,273,494],["Q",262,448,262,389],["L",262,389],["Q",262,293,288,229],["Q",313,165,359,133],["Q",404,101,464,101],["L",464,101],["Q",516,101,559,128],["Q",603,155,631,208],["L",631,208],["Q",640,224,649,228],["Q",659,233,671,231],["L",671,231],["Q",682,229,687,221],["Q",692,214,692,202],["Z"]]],D:[835,[["M",44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,82,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",396,700],["Q",488,700,563,673],["Q",639,645,693,595],["Q",747,545,776,476],["Q",806,407,806,324],["L",806,324],["Q",806,230,761,157],["Q",717,84,636,42],["Q",555,0,444,0],["L",444,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["Z"],["M",402,70],["L",416,70],["Q",458,70,493,96],["Q",527,122,547,179],["Q",568,235,568,327],["L",568,327],["Q",568,399,554,455],["Q",541,511,515,550],["Q",490,590,453,610],["Q",417,630,370,630],["L",370,630],["L",346,630],["L",346,125],["Q",346,96,361,83],["Q",375,70,402,70],["L",402,70],["Z"]]],E:[691,[["M",44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",466,700],["Q",489,700,503,705],["Q",518,709,531,714],["Q",544,718,562,718],["L",562,718],["Q",584,718,595,706],["Q",606,693,614,665],["L",614,665],["L",657,523],["Q",662,505,657,493],["Q",652,482,636,476],["L",636,476],["Q",619,470,605,476],["Q",591,483,582,499],["L",582,499],["Q",560,540,541,565],["Q",521,591,501,605],["Q",482,619,461,625],["Q",439,630,413,630],["L",413,630],["L",346,630],["L",346,390],["L",390,390],["Q",421,390,435,403],["Q",448,415,459,451],["L",459,451],["Q",464,468,473,475],["Q",482,482,495,482],["L",495,482],["Q",521,482,527,453],["L",527,453],["L",567,295],["Q",571,277,567,266],["Q",562,256,548,251],["L",548,251],["Q",534,246,522,249],["Q",510,253,501,265],["L",501,265],["Q",486,288,472,300],["Q",459,313,442,317],["Q",426,322,400,322],["L",400,322],["L",346,322],["L",346,130],["Q",346,100,361,85],["Q",376,70,404,70],["L",404,70],["L",428,70],["Q",465,70,494,82],["Q",523,94,549,127],["Q",576,160,606,222],["L",606,222],["Q",613,238,626,243],["Q",638,249,654,246],["L",654,246],["Q",671,242,678,230],["Q",686,218,681,199],["L",681,199],["L",634,35],["Q",626,8,615,-5],["Q",603,-18,580,-18],["L",580,-18],["Q",564,-18,552,-13],["Q",539,-9,524,-4],["Q",508,0,486,0],["L",486,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["Z"]]],F:[650,[["M",86,700],["L",451,700],["Q",473,700,489,704],["Q",505,708,518,712],["Q",531,716,544,716],["L",544,716],["Q",567,716,579,704],["Q",591,693,599,665],["L",599,665],["L",643,511],["Q",647,496,638,486],["Q",629,475,613,473],["L",613,473],["Q",600,471,587,476],["Q",575,480,567,497],["L",567,497],["Q",539,552,513,580],["Q",487,609,460,619],["Q",432,630,399,630],["L",399,630],["L",346,630],["L",346,370],["L",397,370],["Q",430,370,443,382],["Q",457,395,470,433],["L",470,433],["Q",475,448,483,454],["Q",492,460,503,460],["L",503,460],["Q",532,460,539,433],["L",539,433],["L",578,273],["Q",582,255,577,245],["Q",571,235,559,230],["L",559,230],["Q",545,226,533,230],["Q",521,234,510,248],["L",510,248],["Q",495,269,482,280],["Q",469,292,453,296],["Q",436,301,410,301],["L",410,301],["L",346,301],["L",346,109],["Q",346,97,352,88],["Q",358,80,372,77],["L",372,77],["L",402,70],["Q",418,67,425,58],["Q",432,50,432,33],["L",432,33],["Q",432,18,421,9],["Q",411,0,390,0],["L",390,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["Z"]]],G:[783,[["M",701,249],["L",701,19],["Q",701,0,691,-10],["Q",682,-20,662,-20],["L",662,-20],["Q",646,-20,632,-11],["Q",618,-2,605,9],["Q",592,21,580,29],["Q",569,38,558,38],["L",558,38],["Q",546,38,532,29],["Q",517,21,497,9],["Q",477,-2,448,-11],["Q",419,-19,378,-19],["L",378,-19],["Q",296,-19,231,7],["Q",167,33,122,81],["Q",77,130,53,197],["Q",30,265,30,350],["L",30,350],["Q",30,429,57,497],["Q",85,564,135,614],["Q",185,664,251,692],["Q",318,720,396,720],["L",396,720],["Q",446,720,477,712],["Q",507,704,527,695],["Q",546,687,559,687],["L",559,687],["Q",574,687,583,695],["Q",593,703,603,710],["Q",613,718,628,718],["L",628,718],["Q",640,718,648,710],["Q",656,702,661,684],["L",661,684],["L",713,504],["Q",717,490,709,478],["Q",701,466,686,462],["L",686,462],["Q",669,458,655,464],["Q",642,470,634,487],["L",634,487],["Q",608,549,575,582],["Q",543,616,506,629],["Q",469,643,432,643],["L",432,643],["Q",379,643,341,612],["Q",303,581,282,523],["Q",262,466,262,387],["L",262,387],["Q",262,287,286,219],["Q",310,152,352,118],["Q",394,84,448,84],["L",448,84],["Q",461,84,470,88],["Q",479,92,485,99],["Q",491,105,493,114],["Q",496,124,496,135],["L",496,135],["L",496,249],["Q",496,259,491,265],["Q",486,270,471,275],["L",471,275],["L",448,281],["Q",433,286,424,294],["Q",416,302,416,315],["L",416,315],["Q",416,330,426,338],["Q",436,347,458,347],["L",458,347],["L",717,347],["Q",739,347,749,338],["Q",760,330,760,315],["L",760,315],["Q",760,303,753,296],["Q",747,288,734,283],["L",734,283],["L",723,278],["Q",713,274,707,268],["Q",701,261,701,249],["L",701,249],["Z"]]],H:[900,[["M",346,295],["L",346,109],["Q",346,97,353,89],["Q",359,81,372,77],["L",372,77],["L",391,70],["Q",416,60,416,33],["L",416,33],["Q",416,18,406,9],["Q",396,0,374,0],["L",374,0],["L",87,0],["Q",65,0,55,9],["Q",45,18,45,33],["L",45,33],["Q",45,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",45,641,45,667],["L",45,667],["Q",45,683,55,691],["Q",65,700,87,700],["L",87,700],["L",374,700],["Q",396,700,406,691],["Q",416,683,416,667],["L",416,667],["Q",416,641,391,631],["L",391,631],["L",372,624],["Q",359,619,353,611],["Q",346,604,346,591],["L",346,591],["L",346,368],["L",554,368],["L",554,591],["Q",554,604,548,611],["Q",542,619,529,624],["L",529,624],["L",509,631],["Q",484,641,484,667],["L",484,667],["Q",484,683,494,691],["Q",504,700,526,700],["L",526,700],["L",814,700],["Q",835,700,845,691],["Q",856,683,856,667],["L",856,667],["Q",856,641,830,631],["L",830,631],["L",811,624],["Q",799,619,792,611],["Q",786,604,786,591],["L",786,591],["L",786,109],["Q",786,97,792,89],["Q",799,81,811,77],["L",811,77],["L",830,70],["Q",856,60,856,33],["L",856,33],["Q",856,18,845,9],["Q",835,0,814,0],["L",814,0],["L",526,0],["Q",504,0,494,9],["Q",484,18,484,33],["L",484,33],["Q",484,60,509,70],["L",509,70],["L",529,77],["Q",542,81,548,89],["Q",554,97,554,109],["L",554,109],["L",554,295],["L",346,295],["Z"]]],I:[460,[["M",346,591],["L",346,109],["Q",346,97,353,89],["Q",359,81,372,77],["L",372,77],["L",391,70],["Q",416,60,416,33],["L",416,33],["Q",416,18,406,9],["Q",396,0,374,0],["L",374,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",374,700],["Q",396,700,406,691],["Q",416,683,416,667],["L",416,667],["Q",416,641,391,631],["L",391,631],["L",372,624],["Q",359,619,353,611],["Q",346,604,346,591],["L",346,591],["Z"]]],J:[598,[["M",527,141],["L",527,141],["Q",527,70,458,26],["Q",390,-18,270,-18],["L",270,-18],["Q",155,-18,90,24],["Q",25,66,25,140],["L",25,140],["Q",25,191,53,222],["Q",82,253,129,253],["L",129,253],["Q",171,253,198,224],["Q",226,195,226,142],["L",226,142],["L",226,97],["Q",226,71,238,56],["Q",251,42,277,42],["L",277,42],["Q",303,42,317,56],["Q",332,70,332,96],["L",332,96],["Q",332,121,320,144],["Q",308,167,292,194],["Q",276,221,264,256],["Q",252,292,252,341],["L",252,341],["L",252,591],["Q",252,604,246,612],["Q",241,621,227,624],["L",227,624],["L",197,630],["Q",182,634,175,642],["Q",168,651,168,667],["L",168,667],["Q",168,683,178,691],["Q",188,700,210,700],["L",210,700],["L",511,700],["Q",533,700,543,691],["Q",554,683,554,667],["L",554,667],["Q",554,641,528,631],["L",528,631],["L",509,624],["Q",497,619,490,611],["Q",484,604,484,591],["L",484,591],["L",484,356],["Q",484,316,490,288],["Q",497,260,505,237],["Q",514,215,520,192],["Q",527,170,527,141],["Z"]]],K:[863,[["M",346,254],["L",346,109],["Q",346,97,351,89],["Q",356,82,367,77],["L",367,77],["L",381,70],["Q",396,62,401,54],["Q",407,46,407,33],["L",407,33],["Q",407,18,396,9],["Q",386,0,365,0],["L",365,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",374,700],["Q",396,700,406,691],["Q",416,683,416,667],["L",416,667],["Q",416,641,391,631],["L",391,631],["L",372,624],["Q",359,619,353,611],["Q",346,604,346,591],["L",346,591],["L",346,349],["L",532,524],["Q",560,550,569,569],["Q",578,589,572,603],["Q",566,617,547,625],["L",547,625],["L",533,632],["Q",520,638,514,646],["Q",507,654,507,667],["L",507,667],["Q",507,683,518,691],["Q",528,700,550,700],["L",550,700],["L",771,700],["Q",793,700,803,691],["Q",813,683,813,667],["L",813,667],["Q",813,654,805,646],["Q",798,639,776,630],["L",776,630],["Q",769,627,761,622],["Q",753,617,739,606],["Q",726,595,702,574],["Q",678,553,639,517],["L",639,517],["L",577,462],["L",786,112],["Q",798,92,807,84],["Q",816,76,826,73],["L",826,73],["Q",839,66,845,56],["Q",850,46,850,33],["L",850,33],["Q",850,18,840,9],["Q",830,0,808,0],["L",808,0],["L",525,0],["Q",503,0,493,9],["Q",483,18,483,34],["L",483,34],["Q",483,47,489,55],["Q",495,64,504,68],["L",504,68],["L",518,73],["Q",527,76,526,85],["Q",526,95,514,115],["L",514,115],["L",404,305],["L",346,254],["Z"]]],L:[665,[["M",391,631],["L",391,631],["L",372,624],["Q",359,619,353,611],["Q",346,604,346,591],["L",346,591],["L",346,107],["Q",346,87,356,78],["Q",366,70,384,70],["L",384,70],["L",423,70],["Q",449,70,469,78],["Q",489,85,506,106],["Q",524,126,543,166],["L",543,166],["L",578,237],["Q",586,254,598,260],["Q",611,265,627,260],["L",627,260],["Q",644,256,651,244],["Q",658,233,652,214],["L",652,214],["L",602,35],["Q",594,8,583,-5],["Q",571,-18,548,-18],["L",548,-18],["Q",535,-18,522,-13],["Q",509,-9,493,-4],["Q",477,0,454,0],["L",454,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",374,700],["Q",396,700,406,691],["Q",416,683,416,667],["L",416,667],["Q",416,641,391,631],["Z"]]],M:[983,[["M",379,636],["L",498,331],["L",610,634],["Q",624,672,642,686],["Q",661,700,693,700],["L",693,700],["L",888,700],["Q",910,700,920,691],["Q",930,683,930,667],["L",930,667],["Q",930,653,924,644],["Q",917,635,905,631],["L",905,631],["L",886,624],["Q",871,619,865,610],["Q",860,602,861,584],["L",861,584],["L",893,114],["Q",894,96,899,88],["Q",904,81,917,77],["L",917,77],["L",936,70],["Q",947,66,953,57],["Q",959,48,959,35],["L",959,35],["Q",959,20,949,10],["Q",939,0,917,0],["L",917,0],["L",637,0],["Q",615,0,605,9],["Q",595,18,595,33],["L",595,33],["Q",595,46,600,55],["Q",606,65,620,70],["L",620,70],["L",640,77],["Q",655,82,660,90],["Q",665,98,664,115],["L",664,115],["L",638,472],["L",491,73],["Q",477,35,462,25],["Q",448,15,428,15],["L",428,15],["Q",413,15,401,18],["Q",389,22,379,35],["Q",368,48,357,76],["L",357,76],["L",202,469],["L",175,133],["Q",173,109,185,96],["Q",198,84,217,73],["L",217,73],["L",231,65],["Q",239,61,244,53],["Q",248,46,248,35],["L",248,35],["Q",248,19,238,10],["Q",228,0,207,0],["L",207,0],["L",58,0],["Q",37,0,27,9],["Q",17,18,17,33],["L",17,33],["Q",17,49,25,57],["Q",33,65,45,71],["L",45,71],["L",56,76],["Q",72,84,83,97],["Q",95,110,97,134],["L",97,134],["L",131,561],["Q",133,590,128,604],["Q",122,618,106,624],["L",106,624],["L",87,631],["Q",74,636,68,644],["Q",62,653,62,667],["L",62,667],["Q",62,700,104,700],["L",104,700],["L",297,700],["Q",327,700,345,687],["Q",364,675,379,636],["L",379,636],["Z"]]],N:[770,[["M",273,33],["L",273,33],["Q",273,18,263,9],["Q",253,1,232,0],["L",232,0],["L",75,0],["Q",54,1,44,9],["Q",33,18,33,33],["L",33,33],["Q",33,59,62,71],["L",62,71],["L",73,76],["Q",96,87,105,100],["Q",115,114,115,143],["L",115,143],["L",115,519],["Q",115,537,111,547],["Q",108,558,95,574],["L",95,574],["L",57,627],["Q",46,642,41,650],["Q",37,659,37,669],["L",37,669],["Q",37,684,47,692],["Q",58,700,74,700],["L",74,700],["L",245,700],["Q",264,700,277,694],["Q",289,687,302,669],["L",302,669],["L",595,253],["L",595,557],["Q",595,585,587,599],["Q",578,613,553,624],["L",553,624],["L",543,629],["Q",514,643,514,667],["L",514,667],["Q",514,683,524,691],["Q",535,700,556,700],["L",556,700],["L",712,700],["Q",734,700,744,691],["Q",754,683,754,667],["L",754,667],["Q",754,642,726,629],["L",726,629],["L",715,624],["Q",692,614,682,600],["Q",673,587,673,557],["L",673,557],["L",673,182],["Q",673,163,676,147],["Q",679,132,688,120],["L",688,120],["L",719,77],["Q",732,60,735,51],["Q",737,43,737,33],["L",737,33],["Q",737,18,727,9],["Q",717,0,700,0],["L",700,0],["L",503,0],["Q",472,0,472,26],["L",472,26],["Q",472,35,468,44],["Q",464,52,448,75],["L",448,75],["L",193,436],["L",193,143],["Q",193,116,201,102],["Q",210,88,235,76],["L",235,76],["L",245,71],["Q",273,58,273,33],["Z"]]],O:[803,[["M",399,720],["L",399,720],["Q",486,720,555,693],["Q",625,667,673,617],["Q",722,568,747,499],["Q",773,430,773,346],["L",773,346],["Q",773,269,747,203],["Q",722,136,674,86],["Q",626,36,558,8],["Q",490,-19,405,-19],["L",405,-19],["Q",318,-19,248,7],["Q",179,34,130,83],["Q",82,133,56,201],["Q",30,270,30,355],["L",30,355],["Q",30,431,56,498],["Q",81,564,129,614],["Q",177,664,245,692],["Q",314,720,399,720],["Z"],["M",535,208],["L",535,208],["Q",535,275,524,340],["Q",514,404,495,460],["Q",477,517,453,559],["Q",430,602,404,626],["Q",378,651,352,651],["L",352,651],["Q",325,651,307,633],["Q",289,615,279,580],["Q",270,545,270,493],["L",270,493],["Q",270,425,281,361],["Q",292,296,310,240],["Q",329,184,352,141],["Q",376,98,401,74],["Q",427,50,453,50],["L",453,50],["Q",481,50,499,68],["Q",517,86,526,121],["Q",535,156,535,208],["Z"]]],P:[765,[["M",738,437],["L",738,437],["Q",738,371,703,323],["Q",669,275,603,248],["Q",537,222,446,222],["L",446,222],["Q",390,222,346,233],["L",346,233],["L",346,109],["Q",346,97,352,88],["Q",358,80,372,77],["L",372,77],["L",402,70],["Q",417,67,424,58],["Q",431,50,431,33],["L",431,33],["Q",431,18,420,9],["Q",410,0,389,0],["L",389,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,82,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",365,700],["Q",485,700,568,666],["Q",651,633,695,573],["Q",738,514,738,437],["Z"],["M",346,631],["L",346,295],["Q",362,293,381,293],["L",381,293],["Q",418,293,448,309],["Q",478,326,496,359],["Q",515,393,515,443],["L",515,443],["Q",515,501,494,543],["Q",474,585,439,608],["Q",404,631,358,631],["L",358,631],["L",346,631],["Z"]]],Q:[804,[["M",398,720],["L",398,720],["Q",485,720,554,693],["Q",623,667,672,617],["Q",721,568,746,499],["Q",772,430,772,346],["L",772,346],["Q",772,269,747,203],["Q",721,136,673,86],["L",673,86],["Q",632,43,576,17],["L",576,17],["Q",595,4,617,-3],["L",617,-3],["Q",648,-12,686,-12],["L",686,-12],["Q",714,-12,728,-6],["Q",743,0,752,6],["Q",762,12,775,13],["L",775,13],["Q",785,13,789,7],["Q",794,2,794,-8],["L",794,-8],["Q",794,-16,792,-24],["Q",789,-33,784,-44],["L",784,-44],["L",759,-105],["Q",751,-125,734,-134],["Q",717,-142,683,-142],["L",683,-142],["Q",639,-142,599,-125],["Q",560,-108,525,-70],["L",525,-70],["Q",502,-46,482,-13],["L",482,-13],["Q",445,-19,404,-19],["L",404,-19],["Q",317,-19,247,7],["Q",178,34,129,83],["Q",81,133,55,201],["Q",29,270,29,355],["L",29,355],["Q",29,431,55,498],["Q",80,564,128,614],["Q",176,664,244,692],["Q",313,720,398,720],["Z"],["M",535,208],["L",535,208],["Q",535,275,524,340],["Q",514,404,495,460],["Q",477,517,453,559],["Q",430,602,404,627],["Q",378,651,352,651],["L",352,651],["Q",325,651,307,633],["Q",289,615,279,580],["Q",270,545,270,493],["L",270,493],["Q",270,426,281,361],["Q",292,297,310,240],["Q",329,184,352,141],["Q",376,98,402,74],["L",402,74],["Q",426,51,449,49],["L",449,49],["Q",426,101,408,169],["L",408,169],["Q",403,188,407,202],["Q",411,217,428,222],["L",428,222],["Q",446,227,457,217],["Q",468,208,474,190],["L",474,190],["Q",492,129,514,90],["L",514,90],["Q",514,90,514,89],["L",514,89],["Q",521,103,526,121],["L",526,121],["Q",535,156,535,208],["Z"]]],R:[829,[["M",757,455],["L",757,455],["Q",757,409,735,370],["Q",714,332,674,306],["L",674,306],["Q",659,296,641,288],["L",641,288],["L",748,105],["Q",757,90,764,82],["Q",772,74,783,69],["L",783,69],["Q",795,63,801,54],["Q",807,46,807,33],["L",807,33],["Q",807,18,796,9],["Q",786,0,765,0],["L",765,0],["L",516,0],["Q",476,0,476,33],["L",476,33],["Q",476,41,479,47],["Q",482,54,490,59],["L",490,59],["L",496,63],["Q",505,70,506,77],["Q",507,83,501,96],["L",501,96],["L",426,244],["Q",401,245,380,249],["L",380,249],["Q",362,251,346,256],["L",346,256],["L",346,109],["Q",346,97,351,89],["Q",356,82,367,77],["L",367,77],["L",381,70],["Q",396,62,401,54],["Q",407,46,407,33],["L",407,33],["Q",407,0,365,0],["L",365,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,82,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",375,700],["Q",498,700,583,669],["Q",669,638,713,583],["Q",757,528,757,455],["Z"],["M",346,637],["L",346,318],["Q",351,317,355,316],["L",355,316],["Q",373,313,395,313],["L",395,313],["Q",454,313,487,346],["Q",520,379,520,449],["L",520,449],["Q",520,503,500,546],["Q",480,588,445,612],["Q",410,637,366,637],["L",366,637],["L",346,637],["Z"]]],S:[647,[["M",342,-15],["L",342,-15],["Q",307,-15,282,-8],["Q",257,0,240,7],["Q",223,14,212,14],["L",212,14],["Q",200,14,190,9],["Q",180,4,171,-2],["Q",162,-8,152,-13],["Q",142,-18,132,-18],["L",132,-18],["Q",116,-18,106,-9],["Q",97,0,93,21],["L",93,21],["L",65,193],["Q",63,207,69,217],["Q",76,228,91,233],["L",91,233],["Q",108,239,120,233],["Q",133,227,142,209],["L",142,209],["Q",174,149,204,116],["Q",234,83,263,70],["Q",293,57,325,57],["L",325,57],["Q",366,57,391,76],["Q",417,96,417,131],["L",417,131],["Q",417,156,405,174],["Q",393,192,357,209],["Q",322,226,251,247],["L",251,247],["Q",173,270,126,302],["Q",79,334,58,381],["Q",37,427,37,491],["L",37,491],["Q",37,556,68,606],["Q",100,656,158,685],["Q",217,713,296,713],["L",296,713],["Q",336,713,365,706],["Q",394,699,414,692],["Q",434,685,449,685],["L",449,685],["Q",462,685,472,692],["Q",482,700,493,708],["Q",504,716,521,716],["L",521,716],["Q",537,716,548,706],["Q",559,696,566,668],["L",566,668],["L",611,502],["Q",616,484,610,470],["Q",603,456,587,451],["L",587,451],["Q",571,446,558,452],["Q",546,458,537,474],["L",537,474],["Q",504,538,468,574],["Q",432,611,395,626],["Q",358,642,324,642],["L",324,642],["Q",284,642,262,620],["Q",240,598,240,563],["L",240,563],["Q",240,541,251,522],["Q",263,503,297,485],["Q",332,466,401,441],["L",401,441],["Q",478,415,524,382],["Q",570,350,591,307],["Q",612,265,612,207],["L",612,207],["Q",612,145,579,95],["Q",547,45,486,15],["Q",426,-15,342,-15],["Z"]]],T:[744,[["M",203,700],["L",203,700],["L",542,700],["Q",564,700,580,704],["Q",597,708,609,712],["Q",622,716,635,716],["L",635,716],["Q",659,716,670,704],["Q",682,693,690,665],["L",690,665],["L",722,497],["Q",726,478,718,465],["Q",711,453,694,450],["L",694,450],["Q",679,447,667,452],["Q",655,458,647,474],["L",647,474],["Q",617,534,595,567],["Q",574,600,555,613],["Q",536,626,513,626],["L",513,626],["L",488,626],["L",488,109],["Q",488,97,495,89],["Q",501,81,514,77],["L",514,77],["L",533,70],["Q",558,60,558,33],["L",558,33],["Q",558,0,516,0],["L",516,0],["L",228,0],["Q",207,0,196,9],["Q",186,18,186,33],["L",186,33],["Q",186,60,212,70],["L",212,70],["L",231,77],["Q",244,81,250,89],["Q",257,97,257,109],["L",257,109],["L",257,626],["L",231,626],["Q",209,626,190,613],["Q",171,600,149,567],["Q",128,534,98,474],["L",98,474],["Q",90,458,78,452],["Q",66,447,50,450],["L",50,450],["Q",34,453,26,465],["Q",19,478,23,497],["L",23,497],["L",55,665],["Q",62,693,74,704],["Q",86,716,110,716],["L",110,716],["Q",122,716,135,712],["Q",148,708,164,704],["Q",180,700,203,700],["Z"]]],U:[766,[["M",601,310],["L",601,310],["L",583,559],["Q",581,588,571,603],["Q",561,619,540,624],["L",540,624],["L",526,628],["Q",506,634,498,642],["Q",490,651,490,667],["L",490,667],["Q",490,682,500,691],["Q",510,700,529,700],["L",529,700],["L",715,700],["Q",734,700,744,691],["Q",755,682,755,667],["L",755,667],["Q",755,651,746,643],["Q",737,635,719,629],["L",719,629],["L",705,624],["Q",676,615,667,598],["Q",658,582,660,554],["L",660,554],["L",680,313],["Q",683,286,684,261],["Q",685,235,685,208],["L",685,208],["Q",685,143,654,92],["Q",623,40,559,10],["Q",495,-19,394,-19],["L",394,-19],["Q",293,-19,226,8],["Q",159,36,126,87],["Q",92,138,92,207],["L",92,207],["Q",92,216,93,229],["Q",93,242,94,264],["Q",96,287,98,323],["L",98,323],["L",116,591],["Q",117,605,111,612],["Q",105,620,88,624],["L",88,624],["L",68,628],["Q",32,637,32,667],["L",32,667],["Q",32,682,42,691],["Q",53,700,72,700],["L",72,700],["L",390,700],["Q",409,700,419,691],["Q",429,682,429,667],["L",429,667],["Q",429,651,421,642],["Q",412,633,394,629],["L",394,629],["L",373,624],["Q",360,621,354,613],["Q",349,606,348,591],["L",348,591],["L",331,320],["Q",329,289,328,263],["Q",328,237,328,220],["L",328,220],["Q",328,135,361,97],["Q",394,60,453,60],["L",453,60],["Q",500,60,534,78],["Q",568,97,587,130],["Q",605,164,605,210],["L",605,210],["Q",605,246,604,268],["Q",603,290,601,310],["Z"]]],V:[756,[["M",507,667],["L",507,667],["Q",507,683,518,691],["Q",528,700,549,700],["L",549,700],["L",708,700],["Q",729,700,739,691],["Q",750,683,750,667],["L",750,667],["Q",750,656,743,648],["Q",737,641,725,635],["L",725,635],["L",710,628],["Q",692,619,679,602],["Q",667,585,655,548],["L",655,548],["L",519,126],["Q",511,101,508,87],["Q",504,73,504,59],["L",504,59],["L",504,31],["Q",504,16,495,8],["Q",486,0,472,0],["L",472,0],["L",288,0],["Q",275,0,266,8],["Q",257,16,257,33],["L",257,33],["L",257,60],["Q",257,68,253,80],["Q",250,92,246,106],["L",246,106],["L",85,583],["Q",78,602,71,611],["Q",65,619,52,626],["L",52,626],["L",37,633],["Q",16,644,16,667],["L",16,667],["Q",16,683,26,691],["Q",37,700,58,700],["L",58,700],["L",346,700],["Q",368,700,378,691],["Q",388,683,388,667],["L",388,667],["Q",388,655,382,647],["Q",376,640,362,634],["L",362,634],["L",346,627],["Q",333,621,329,608],["Q",326,596,334,572],["L",334,572],["L",457,196],["L",576,556],["Q",584,582,578,598],["Q",572,615,547,628],["L",547,628],["L",533,635],["Q",521,641,514,647],["Q",507,654,507,667],["Z"]]],W:[1118,[["M",885,667],["L",885,667],["Q",885,683,895,691],["Q",906,700,927,700],["L",927,700],["L",1075,700],["Q",1096,700,1106,691],["Q",1116,683,1116,667],["L",1116,667],["Q",1116,656,1111,649],["Q",1105,642,1091,635],["L",1091,635],["L",1077,628],["Q",1058,618,1045,601],["Q",1033,585,1024,551],["L",1024,551],["L",906,111],["Q",900,89,898,78],["Q",896,67,896,53],["L",896,53],["L",896,32],["Q",896,16,887,8],["Q",878,0,865,0],["L",865,0],["L",686,0],["Q",673,0,664,8],["Q",655,16,655,32],["L",655,32],["L",655,53],["Q",655,61,654,69],["Q",652,77,647,95],["L",647,95],["L",563,391],["L",477,111],["Q",472,97,469,84],["Q",467,71,467,53],["L",467,53],["L",467,32],["Q",467,16,458,8],["Q",449,0,436,0],["L",436,0],["L",261,0],["Q",248,0,239,8],["Q",230,16,230,32],["L",230,32],["L",230,53],["Q",230,63,228,70],["Q",227,78,222,95],["L",222,95],["L",76,588],["Q",71,605,64,613],["Q",57,621,44,627],["L",44,627],["L",25,634],["Q",15,639,10,648],["Q",5,657,5,668],["L",5,668],["Q",5,683,15,691],["Q",25,700,46,700],["L",46,700],["L",326,700],["Q",347,700,357,691],["Q",367,683,367,668],["L",367,668],["Q",367,645,346,637],["L",346,637],["L",329,631],["Q",317,627,314,614],["Q",311,601,317,579],["L",317,579],["L",425,207],["L",525,526],["L",507,588],["Q",500,612,495,619],["Q",491,626,482,630],["L",482,630],["L",465,637],["Q",454,642,449,649],["Q",444,656,444,667],["L",444,667],["Q",444,683,454,691],["Q",464,700,485,700],["L",485,700],["L",755,700],["Q",776,700,786,691],["Q",796,683,796,667],["L",796,667],["Q",796,655,790,647],["Q",785,640,772,635],["L",772,635],["L",758,630],["Q",746,626,743,615],["Q",740,604,747,578],["L",747,578],["L",849,208],["L",946,561],["Q",953,586,947,603],["Q",941,621,917,631],["L",917,631],["L",905,637],["Q",895,642,890,649],["Q",885,656,885,667],["Z"]]],X:[752,[["M",486,392],["L",664,116],["Q",674,101,681,92],["Q",689,84,697,79],["Q",706,75,718,70],["L",718,70],["Q",731,64,738,55],["Q",746,46,746,33],["L",746,33],["Q",746,18,735,9],["Q",725,0,704,0],["L",704,0],["L",391,0],["Q",369,0,359,9],["Q",349,18,349,33],["L",349,33],["Q",349,48,356,56],["Q",363,65,377,71],["L",377,71],["Q",388,76,392,84],["Q",397,92,394,104],["Q",391,117,382,132],["L",382,132],["L",307,247],["L",215,129],["Q",197,105,199,90],["Q",202,76,217,69],["L",217,69],["L",224,66],["Q",235,60,241,53],["Q",246,46,246,33],["L",246,33],["Q",246,18,236,9],["Q",226,0,206,0],["L",206,0],["L",55,0],["Q",34,0,24,9],["Q",14,18,14,33],["L",14,33],["Q",14,45,20,53],["Q",26,61,43,70],["L",43,70],["Q",64,81,80,94],["Q",96,107,110,123],["Q",123,139,138,158],["L",138,158],["L",262,317],["L",84,592],["Q",77,603,71,610],["Q",66,617,59,621],["Q",52,626,41,631],["L",41,631],["Q",27,638,21,646],["Q",15,654,15,667],["L",15,667],["Q",15,683,25,691],["Q",36,700,57,700],["L",57,700],["L",355,700],["Q",377,700,386,691],["Q",395,682,395,667],["L",395,667],["Q",395,654,391,645],["Q",387,637,375,633],["L",375,633],["L",362,629],["Q",350,625,349,616],["Q",348,607,360,588],["L",360,588],["L",441,462],["L",519,567],["Q",536,589,534,604],["Q",533,619,516,627],["L",516,627],["L",505,632],["Q",496,637,489,645],["Q",483,654,483,667],["L",483,667],["Q",483,683,493,691],["Q",502,700,523,700],["L",523,700],["L",673,700],["Q",715,700,715,668],["L",715,668],["Q",715,655,706,646],["Q",697,637,680,627],["L",680,627],["Q",661,618,645,599],["Q",630,581,601,543],["L",601,543],["L",486,392],["Z"]]],Y:[709,[["M",616,548],["L",481,256],["L",481,109],["Q",481,97,487,89],["Q",493,81,505,77],["L",505,77],["L",525,70],["Q",551,60,551,33],["L",551,33],["Q",551,18,540,9],["Q",530,0,508,0],["L",508,0],["L",221,0],["Q",199,0,189,9],["Q",179,18,179,33],["L",179,33],["Q",179,60,204,70],["L",204,70],["L",224,77],["Q",237,81,243,89],["Q",249,97,249,109],["L",249,109],["L",249,246],["L",80,587],["Q",70,607,63,615],["Q",56,623,44,627],["L",44,627],["L",31,633],["Q",20,638,15,647],["Q",9,656,9,667],["L",9,667],["Q",9,683,19,691],["Q",30,700,51,700],["L",51,700],["L",335,700],["Q",357,700,367,691],["Q",377,683,377,667],["L",377,667],["Q",377,640,352,631],["L",352,631],["L",338,627],["Q",323,621,321,611],["Q",318,602,327,580],["L",327,580],["L",431,338],["L",533,557],["Q",543,580,538,599],["Q",533,618,508,628],["L",508,628],["L",497,633],["Q",488,637,482,646],["Q",476,654,476,667],["L",476,667],["Q",476,683,486,691],["Q",497,700,518,700],["L",518,700],["L",663,700],["Q",684,700,694,691],["Q",704,683,704,667],["L",704,667],["Q",704,655,699,648],["Q",694,640,684,634],["L",684,634],["L",676,630],["Q",666,625,657,616],["Q",649,608,639,592],["Q",629,577,616,548],["L",616,548],["Z"]]],Z:[660,[["M",613,623],["L",613,623],["L",278,70],["L",398,70],["Q",421,70,441,75],["Q",462,80,480,93],["Q",499,106,515,130],["Q",531,154,547,190],["L",547,190],["L",561,225],["Q",568,243,581,248],["Q",594,253,609,250],["L",609,250],["Q",627,247,633,234],["Q",640,222,636,204],["L",636,204],["L",599,35],["Q",593,9,581,-3],["Q",568,-15,544,-15],["L",544,-15],["Q",532,-15,519,-12],["Q",505,-8,490,-4],["Q",474,0,451,0],["L",451,0],["L",44,0],["Q",26,0,17,9],["Q",8,18,8,33],["L",8,33],["Q",8,42,12,53],["Q",16,64,25,78],["L",25,78],["L",360,630],["L",254,630],["Q",223,630,200,622],["Q",178,613,160,592],["Q",143,570,125,531],["L",125,531],["L",112,504],["Q",103,488,90,483],["Q",77,479,64,481],["L",64,481],["Q",48,483,40,494],["Q",32,505,35,525],["L",35,525],["L",59,665],["Q",64,692,77,704],["Q",90,716,114,716],["L",114,716],["Q",126,716,139,712],["Q",152,708,168,704],["Q",185,700,207,700],["L",207,700],["L",594,700],["Q",612,700,622,692],["Q",631,684,631,669],["L",631,669],["Q",631,660,627,649],["Q",622,637,613,623],["Z"]]],a:[599,[["M",27,107],["L",27,107],["Q",27,175,89,214],["Q",151,254,263,254],["L",263,254],["Q",292,254,314,250],["L",314,250],["Q",315,250,316,250],["L",316,250],["L",316,404],["Q",316,423,305,434],["Q",295,446,278,446],["L",278,446],["Q",265,446,255,439],["Q",245,433,245,422],["L",245,422],["L",245,368],["Q",245,326,217,303],["Q",188,280,135,280],["L",135,280],["Q",90,280,68,299],["Q",46,318,46,353],["L",46,353],["Q",46,386,75,418],["Q",105,451,165,473],["Q",225,495,316,495],["L",316,495],["Q",422,495,473,456],["Q",525,418,525,351],["L",525,351],["L",525,112],["Q",525,102,529,96],["Q",534,90,544,90],["L",544,90],["Q",553,90,558,94],["Q",563,99,568,103],["L",568,103],["Q",571,107,575,109],["Q",578,112,583,112],["L",583,112],["Q",592,112,595,106],["Q",599,100,599,90],["L",599,90],["Q",599,68,583,44],["Q",567,20,535,3],["Q",503,-14,457,-14],["L",457,-14],["Q",401,-14,367,10],["L",367,10],["Q",344,25,336,44],["L",336,44],["Q",314,21,280,6],["L",280,6],["Q",234,-14,182,-14],["L",182,-14],["Q",113,-14,70,21],["Q",27,55,27,107],["Z"],["M",316,83],["L",316,204],["Q",314,204,313,205],["L",313,205],["Q",304,207,293,207],["L",293,207],["Q",268,207,254,191],["Q",240,174,240,143],["L",240,143],["Q",240,111,254,94],["Q",268,77,291,77],["L",291,77],["Q",304,77,316,83],["L",316,83],["Z"]]],b:[648,[["M",271,711],["L",271,711],["L",271,437],["Q",282,448,295,457],["L",295,457],["Q",348,496,416,496],["L",416,496],["Q",476,496,522,466],["Q",569,435,596,382],["Q",624,328,624,258],["L",624,258],["Q",624,176,590,115],["Q",557,54,499,20],["Q",442,-14,369,-14],["L",369,-14],["Q",309,-14,264,12],["L",264,12],["Q",252,18,241,27],["L",241,27],["L",186,9],["Q",144,-5,128,-9],["Q",111,-13,97,-13],["L",97,-13],["Q",80,-13,70,-4],["Q",60,6,60,24],["L",60,24],["L",60,600],["Q",60,616,55,623],["Q",51,629,43,632],["L",43,632],["L",32,635],["Q",21,639,17,645],["Q",12,651,12,661],["L",12,661],["Q",12,673,18,680],["Q",25,687,42,693],["L",42,693],["L",155,737],["Q",182,747,197,751],["Q",212,755,224,755],["L",224,755],["Q",247,755,259,743],["Q",271,730,271,711],["Z"],["M",271,369],["L",271,89],["Q",277,83,283,79],["L",283,79],["Q",303,65,327,65],["L",327,65],["Q",351,65,368,82],["Q",386,99,396,137],["Q",406,175,406,236],["L",406,236],["Q",406,293,395,327],["Q",385,362,368,378],["Q",350,394,328,394],["L",328,394],["Q",300,394,277,375],["L",277,375],["Q",274,372,271,369],["L",271,369],["Z"]]],c:[555,[["M",524,342],["L",524,342],["Q",524,304,496,278],["Q",467,252,420,252],["L",420,252],["Q",373,252,350,276],["Q",327,301,327,340],["L",327,340],["L",327,357],["Q",327,389,313,407],["Q",300,426,278,426],["L",278,426],["Q",261,426,245,413],["Q",230,400,221,373],["Q",211,346,211,305],["L",211,305],["Q",211,247,231,208],["Q",251,169,285,149],["Q",320,129,363,129],["L",363,129],["Q",396,129,422,137],["Q",448,145,473,168],["L",473,168],["Q",487,180,494,185],["Q",501,189,508,189],["L",508,189],["Q",518,189,522,179],["Q",527,170,527,156],["L",527,156],["Q",527,111,497,72],["Q",468,33,415,10],["Q",362,-14,292,-14],["L",292,-14],["Q",216,-14,156,16],["Q",95,47,60,101],["Q",25,155,25,227],["L",25,227],["Q",25,305,59,365],["Q",93,426,156,461],["Q",218,496,303,496],["L",303,496],["Q",372,496,421,475],["Q",471,455,497,420],["Q",524,385,524,342],["Z"]]],d:[658,[["M",25,225],["L",25,225],["Q",25,306,58,367],["Q",91,428,149,462],["Q",207,496,280,496],["L",280,496],["Q",335,496,377,475],["L",377,475],["L",377,600],["Q",377,616,373,623],["Q",369,629,361,632],["L",361,632],["L",349,635],["Q",339,639,334,645],["Q",330,651,330,661],["L",330,661],["Q",330,673,336,680],["Q",342,687,360,693],["L",360,693],["L",473,737],["Q",498,746,513,751],["Q",529,755,544,755],["L",544,755],["Q",566,755,577,743],["Q",589,730,589,711],["L",589,711],["L",589,103],["Q",589,84,592,75],["Q",595,67,602,64],["L",602,64],["L",613,59],["Q",625,54,629,47],["Q",634,39,634,30],["L",634,30],["Q",634,16,625,8],["Q",617,0,597,0],["L",597,0],["L",468,0],["Q",435,0,410,24],["L",410,24],["Q",395,39,389,57],["L",389,57],["Q",372,40,354,26],["L",354,26],["Q",300,-14,232,-14],["L",232,-14],["Q",173,-14,126,17],["Q",79,47,52,101],["Q",25,154,25,225],["Z"],["M",377,113],["L",377,394],["Q",371,400,366,404],["L",366,404],["Q",345,417,321,417],["L",321,417],["Q",298,417,280,400],["Q",262,383,252,346],["Q",243,308,243,246],["L",243,246],["Q",243,190,253,155],["Q",263,121,281,105],["Q",298,89,321,89],["L",321,89],["Q",349,89,371,108],["L",371,108],["Q",374,110,377,113],["L",377,113],["Z"]]],e:[558,[["M",534,303],["L",534,303],["Q",534,269,515,250],["Q",497,231,462,231],["L",462,231],["L",219,231],["Q",230,194,252,171],["L",252,171],["Q",293,129,364,129],["L",364,129],["Q",397,129,424,137],["Q",452,145,477,168],["L",477,168],["Q",491,181,498,185],["Q",505,190,513,190],["L",513,190],["Q",523,190,527,180],["Q",532,170,532,156],["L",532,156],["Q",532,111,501,72],["Q",471,33,418,10],["Q",364,-14,293,-14],["L",293,-14],["Q",217,-14,156,16],["Q",95,47,60,101],["Q",24,155,24,228],["L",24,228],["Q",24,309,57,369],["Q",89,429,151,463],["Q",213,496,301,496],["L",301,496],["Q",378,496,430,471],["Q",482,446,507,402],["Q",534,359,534,303],["Z"],["M",211,282],["L",299,282],["Q",326,282,326,307],["L",326,307],["Q",326,371,311,399],["Q",296,426,273,426],["L",273,426],["Q",255,426,241,413],["Q",227,400,219,373],["Q",211,346,211,305],["L",211,305],["Q",211,293,211,282],["L",211,282],["Z"]]],f:[454,[["M",315,387],["L",315,104],["Q",315,86,320,77],["Q",326,67,339,66],["L",339,66],["L",390,59],["Q",405,58,411,49],["Q",417,41,417,30],["L",417,30],["Q",417,0,382,0],["L",382,0],["L",71,0],["Q",55,0,46,8],["Q",36,15,36,29],["L",36,29],["Q",36,41,42,48],["Q",49,56,63,60],["L",63,60],["L",77,64],["Q",92,69,98,78],["Q",104,87,104,103],["L",104,103],["L",104,356],["Q",104,366,99,372],["Q",94,379,80,386],["L",80,386],["L",61,394],["Q",42,403,35,411],["Q",28,419,28,430],["L",28,430],["Q",28,441,37,449],["Q",45,457,63,457],["L",63,457],["L",105,457],["Q",105,466,96,476],["L",96,476],["Q",87,487,75,500],["Q",63,514,54,533],["Q",46,552,46,579],["L",46,579],["Q",46,648,100,689],["Q",154,731,253,731],["L",253,731],["Q",316,731,359,712],["Q",402,693,424,661],["Q",446,629,446,592],["L",446,592],["Q",446,551,423,530],["Q",399,508,363,508],["L",363,508],["Q",321,508,296,532],["Q",271,557,271,598],["L",271,598],["L",271,640],["Q",271,660,259,670],["Q",247,679,228,679],["L",228,679],["Q",207,679,196,666],["Q",185,654,185,630],["L",185,630],["Q",185,605,197,585],["Q",208,565,225,548],["Q",242,531,259,516],["Q",276,501,287,486],["L",287,486],["Q",297,472,298,457],["L",298,457],["L",393,457],["Q",408,457,417,450],["Q",426,443,426,431],["L",426,431],["Q",426,412,408,400],["Q",390,387,348,387],["L",348,387],["L",315,387],["Z"]]],g:[616,[["M",388,74],["L",388,74],["Q",320,81,290,86],["Q",260,91,253,96],["Q",246,100,246,105],["L",246,105],["Q",246,110,250,114],["L",250,114],["Q",252,115,255,117],["L",255,117],["Q",273,116,293,116],["L",293,116],["Q",380,116,443,140],["Q",505,165,539,210],["Q",572,255,572,315],["L",572,315],["Q",572,365,542,406],["Q",513,446,456,470],["L",456,470],["Q",447,473,437,477],["L",437,477],["Q",443,489,449,496],["L",449,496],["Q",460,510,479,510],["L",479,510],["Q",498,510,507,501],["Q",518,493,525,481],["Q",533,470,544,461],["Q",556,453,577,453],["L",577,453],["Q",608,453,627,476],["Q",646,499,646,537],["L",646,537],["Q",646,578,622,600],["Q",597,622,559,622],["L",559,622],["Q",509,622,466,589],["Q",422,556,395,488],["L",395,488],["L",394,487],["Q",358,493,315,493],["L",315,493],["Q",228,493,165,468],["Q",102,443,69,398],["Q",35,354,35,294],["L",35,294],["Q",35,244,65,203],["Q",95,163,153,139],["L",153,139],["Q",174,131,198,125],["L",198,125],["Q",170,121,151,114],["L",151,114],["Q",112,99,95,75],["Q",79,52,79,24],["Q",79,-4,95,-23],["L",95,-23],["Q",108,-40,141,-51],["L",141,-51],["Q",82,-62,56,-81],["L",56,-81],["Q",21,-107,21,-142],["L",21,-142],["Q",21,-173,44,-196],["Q",67,-219,123,-232],["Q",180,-245,280,-245],["L",280,-245],["Q",444,-245,530,-195],["Q",615,-146,615,-69],["L",615,-69],["Q",615,-25,592,3],["Q",570,32,520,49],["Q",470,66,388,74],["Z"],["M",185,-64],["L",185,-64],["Q",220,-71,269,-77],["L",269,-77],["Q",331,-84,366,-91],["Q",401,-98,416,-108],["Q",431,-117,431,-132],["Q",431,-148,421,-159],["Q",411,-169,387,-175],["Q",362,-180,317,-180],["L",317,-180],["Q",239,-180,209,-157],["Q",179,-133,179,-93],["L",179,-93],["Q",179,-83,181,-74],["L",181,-74],["Q",183,-68,185,-64],["Z"],["M",278,436],["L",278,436],["Q",302,441,320,411],["Q",338,382,351,316],["L",351,316],["Q",364,249,358,215],["Q",353,181,329,176],["L",329,176],["Q",313,173,299,185],["Q",286,197,276,225],["Q",265,253,256,297],["L",256,297],["Q",248,341,247,371],["Q",247,401,254,417],["Q",262,433,278,436],["Z"]]],h:[684,[["M",286,711],["L",286,711],["L",286,404],["Q",336,447,374,469],["L",374,469],["Q",423,496,465,496],["L",465,496],["Q",530,496,566,452],["Q",603,408,609,338],["L",609,338],["L",632,103],["Q",634,84,636,75],["Q",638,67,645,64],["L",645,64],["L",657,59],["Q",668,54,673,47],["Q",678,39,678,30],["L",678,30],["Q",678,16,669,8],["Q",660,0,641,0],["L",641,0],["L",416,0],["Q",378,0,378,32],["L",378,32],["Q",378,49,395,58],["L",395,58],["L",405,64],["Q",412,68,416,76],["Q",420,84,418,103],["L",418,103],["L",399,308],["Q",396,340,384,355],["Q",372,371,347,371],["L",347,371],["Q",331,371,315,365],["L",315,365],["Q",299,358,286,347],["L",286,347],["L",286,103],["Q",286,84,289,76],["Q",292,68,299,64],["L",299,64],["L",309,58],["Q",326,49,326,32],["L",326,32],["Q",326,0,288,0],["L",288,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,600],["Q",75,616,70,623],["Q",66,629,58,632],["L",58,632],["L",47,635],["Q",36,639,31,645],["Q",27,651,27,661],["L",27,661],["Q",27,673,33,680],["Q",40,687,57,693],["L",57,693],["L",170,737],["Q",195,746,211,751],["Q",226,755,241,755],["L",241,755],["Q",263,755,274,743],["Q",286,730,286,711],["Z"]]],i:[350,[["M",286,452],["L",286,452],["L",286,103],["Q",286,84,289,75],["Q",292,67,299,64],["L",299,64],["L",310,59],["Q",322,54,327,47],["Q",332,39,332,30],["L",332,30],["Q",332,16,323,8],["Q",314,0,294,0],["L",294,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,342],["Q",75,357,70,364],["Q",66,370,58,373],["L",58,373],["L",47,376],["Q",36,380,31,386],["Q",27,392,27,402],["L",27,402],["Q",27,414,33,421],["Q",40,428,57,434],["L",57,434],["L",170,478],["Q",197,488,212,492],["Q",227,496,239,496],["L",239,496],["Q",262,496,274,484],["Q",286,471,286,452],["Z"],["M",169,540],["L",169,540],["Q",114,540,81,566],["Q",49,592,49,637],["L",49,637],["Q",49,681,81,707],["Q",114,733,169,733],["L",169,733],["Q",225,733,257,707],["Q",290,681,290,637],["L",290,637],["Q",290,592,257,566],["Q",225,540,169,540],["Z"]]],j:[350,[["M",286,452],["L",286,137],["Q",286,107,295,80],["Q",304,54,316,28],["Q",328,2,337,-24],["Q",346,-50,346,-78],["L",346,-78],["Q",346,-149,293,-191],["Q",241,-233,150,-233],["L",150,-233],["Q",84,-233,40,-215],["Q",-4,-196,-26,-167],["Q",-48,-137,-48,-102],["L",-48,-102],["Q",-48,-56,-23,-33],["Q",3,-10,45,-10],["L",45,-10],["Q",86,-10,110,-37],["Q",134,-63,134,-106],["L",134,-106],["L",134,-144],["Q",134,-163,144,-172],["Q",154,-181,172,-181],["L",172,-181],["Q",191,-181,202,-170],["Q",212,-159,212,-136],["L",212,-136],["Q",212,-112,198,-89],["Q",184,-66,164,-43],["Q",143,-19,123,3],["Q",103,26,89,50],["Q",75,74,75,99],["L",75,99],["L",75,342],["Q",75,357,70,364],["Q",66,370,58,373],["L",58,373],["L",47,376],["Q",36,380,31,386],["Q",27,392,27,402],["L",27,402],["Q",27,414,33,421],["Q",40,428,57,434],["L",57,434],["L",170,478],["Q",197,488,212,492],["Q",228,496,240,496],["L",240,496],["Q",263,496,274,484],["Q",286,471,286,452],["L",286,452],["Z"],["M",169,540],["L",169,540],["Q",114,540,81,566],["Q",49,592,49,637],["L",49,637],["Q",49,681,81,707],["Q",114,733,169,733],["L",169,733],["Q",225,733,257,707],["Q",290,681,290,637],["L",290,637],["Q",290,592,257,566],["Q",225,540,169,540],["Z"]]],k:[660,[["M",288,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,600],["Q",75,616,70,623],["Q",66,629,58,632],["L",58,632],["L",47,635],["Q",36,639,31,645],["Q",27,651,27,661],["L",27,661],["Q",27,673,33,680],["Q",40,687,57,693],["L",57,693],["L",170,737],["Q",195,746,211,751],["Q",226,755,241,755],["L",241,755],["Q",263,755,274,743],["Q",286,730,286,711],["L",286,711],["L",286,266],["L",413,369],["Q",430,383,428,397],["Q",427,412,408,420],["L",408,420],["L",395,426],["Q",386,430,382,436],["Q",378,442,378,452],["L",378,452],["Q",378,466,388,473],["Q",397,481,413,481],["L",413,481],["L",609,481],["Q",626,481,635,474],["Q",645,466,645,454],["L",645,454],["Q",645,441,637,432],["Q",629,424,604,417],["L",604,417],["Q",577,409,553,396],["Q",529,383,496,356],["L",496,356],["L",458,326],["L",614,93],["Q",622,81,628,75],["Q",635,68,644,62],["L",644,62],["Q",655,54,662,45],["Q",668,37,668,27],["L",668,27],["Q",668,15,659,7],["Q",649,0,633,0],["L",633,0],["L",397,0],["Q",383,0,374,8],["Q",366,16,366,29],["L",366,29],["Q",366,37,369,43],["Q",373,49,381,54],["L",381,54],["L",390,59],["Q",398,63,399,71],["Q",400,80,389,97],["L",389,97],["L",313,213],["L",286,192],["L",286,103],["Q",286,84,289,76],["Q",292,68,299,64],["L",299,64],["L",309,58],["Q",326,49,326,32],["L",326,32],["Q",326,0,288,0],["L",288,0],["Z"]]],l:[351,[["M",286,711],["L",286,711],["L",286,103],["Q",286,84,289,75],["Q",292,67,299,64],["L",299,64],["L",311,59],["Q",322,54,327,47],["Q",332,39,332,30],["L",332,30],["Q",332,16,323,8],["Q",314,0,295,0],["L",295,0],["L",66,0],["Q",47,0,38,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,600],["Q",75,616,70,623],["Q",66,629,58,632],["L",58,632],["L",47,635],["Q",36,639,32,645],["Q",27,651,27,661],["L",27,661],["Q",27,673,33,680],["Q",40,687,57,693],["L",57,693],["L",170,737],["Q",197,747,212,751],["Q",227,755,239,755],["L",239,755],["Q",262,755,274,743],["Q",286,730,286,711],["Z"]]],m:[1006,[["M",286,452],["L",286,452],["L",286,405],["Q",336,449,375,470],["L",375,470],["Q",425,496,468,496],["L",468,496],["Q",535,496,574,453],["L",574,453],["Q",595,429,605,398],["L",605,398],["Q",659,445,699,468],["L",699,468],["Q",747,496,788,496],["L",788,496],["Q",853,496,889,452],["Q",926,408,932,337],["L",932,337],["L",955,103],["Q",957,84,959,75],["Q",961,67,969,64],["L",969,64],["L",980,59],["Q",991,54,996,47],["Q",1001,39,1001,30],["L",1001,30],["Q",1001,16,992,8],["Q",983,0,963,0],["L",963,0],["L",739,0],["Q",702,0,702,32],["L",702,32],["Q",702,49,718,58],["L",718,58],["L",728,64],["Q",735,68,739,76],["Q",743,84,741,103],["L",741,103],["L",722,308],["Q",719,339,707,355],["Q",695,371,669,371],["L",669,371],["Q",655,371,641,365],["L",641,365],["Q",626,358,614,347],["L",614,347],["Q",614,342,614,337],["L",614,337],["L",614,103],["Q",614,84,617,76],["Q",620,68,627,64],["L",627,64],["L",637,58],["Q",653,49,653,32],["L",653,32],["Q",653,0,616,0],["L",616,0],["L",400,0],["Q",363,0,363,32],["L",363,32],["Q",363,49,379,58],["L",379,58],["L",389,64],["Q",397,68,400,76],["Q",403,84,403,103],["L",403,103],["L",403,308],["Q",403,339,389,355],["Q",376,371,349,371],["L",349,371],["Q",333,371,316,365],["L",316,365],["Q",300,358,286,347],["L",286,347],["L",286,103],["Q",286,84,289,76],["Q",292,68,299,64],["L",299,64],["L",310,58],["Q",326,49,326,32],["L",326,32],["Q",326,0,288,0],["L",288,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,341],["Q",75,357,70,364],["Q",66,370,58,373],["L",58,373],["L",47,376],["Q",36,380,31,386],["Q",27,392,27,402],["L",27,402],["Q",27,414,33,421],["Q",40,428,57,434],["L",57,434],["L",170,478],["Q",195,488,211,492],["Q",226,496,241,496],["L",241,496],["Q",263,496,274,484],["Q",286,471,286,452],["Z"]]],n:[683,[["M",286,452],["L",286,452],["L",286,404],["Q",336,447,374,469],["L",374,469],["Q",423,496,465,496],["L",465,496],["Q",530,496,566,452],["Q",603,408,609,338],["L",609,338],["L",632,103],["Q",634,84,636,75],["Q",638,67,645,64],["L",645,64],["L",657,59],["Q",668,54,673,47],["Q",678,39,678,30],["L",678,30],["Q",678,16,669,8],["Q",660,0,641,0],["L",641,0],["L",416,0],["Q",378,0,378,32],["L",378,32],["Q",378,49,395,58],["L",395,58],["L",405,64],["Q",412,68,416,76],["Q",420,84,418,103],["L",418,103],["L",399,308],["Q",396,340,384,355],["Q",372,371,347,371],["L",347,371],["Q",331,371,315,365],["L",315,365],["Q",299,358,286,347],["L",286,347],["L",286,103],["Q",286,84,289,76],["Q",292,68,299,64],["L",299,64],["L",309,58],["Q",326,49,326,32],["L",326,32],["Q",326,0,288,0],["L",288,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,342],["Q",75,357,70,364],["Q",66,370,58,373],["L",58,373],["L",47,376],["Q",36,380,31,386],["Q",27,392,27,402],["L",27,402],["Q",27,414,33,421],["Q",40,428,57,434],["L",57,434],["L",170,478],["Q",195,487,211,492],["Q",226,496,241,496],["L",241,496],["Q",263,496,274,484],["Q",286,471,286,452],["Z"]]],o:[621,[["M",314,496],["L",314,496],["Q",399,496,462,464],["Q",526,432,561,374],["Q",596,316,596,239],["L",596,239],["Q",596,168,559,111],["Q",522,54,457,20],["Q",392,-14,306,-14],["L",306,-14],["Q",222,-14,158,19],["Q",95,52,60,109],["Q",25,167,25,243],["L",25,243],["Q",25,316,62,373],["Q",99,430,164,463],["Q",229,496,314,496],["Z"],["M",351,57],["L",351,57],["Q",370,62,380,84],["Q",390,106,389,148],["Q",388,190,374,255],["L",374,255],["Q",361,317,344,356],["Q",328,396,309,413],["Q",291,430,270,425],["L",270,425],["Q",251,421,241,399],["Q",231,377,232,335],["Q",234,293,247,227],["L",247,227],["Q",260,166,276,126],["Q",293,87,311,70],["Q",330,53,351,57],["Z"]]],p:[662,[["M",276,452],["L",276,452],["L",276,427],["Q",292,444,310,457],["L",310,457],["Q",363,496,431,496],["L",431,496],["Q",490,496,537,466],["Q",584,435,611,382],["Q",638,328,638,258],["L",638,258],["Q",638,176,605,115],["Q",572,54,514,20],["Q",456,-14,383,-14],["L",383,-14],["Q",328,-14,286,8],["L",286,8],["L",286,-130],["Q",286,-149,289,-158],["Q",292,-166,299,-169],["L",299,-169],["L",310,-174],["Q",322,-179,326,-186],["Q",331,-194,331,-203],["L",331,-203],["Q",331,-217,322,-225],["Q",314,-233,294,-233],["L",294,-233],["L",66,-233],["Q",46,-233,37,-225],["Q",29,-217,29,-203],["L",29,-203],["Q",29,-194,34,-186],["Q",39,-179,50,-174],["L",50,-174],["L",61,-169],["Q",68,-166,71,-158],["Q",74,-149,74,-130],["L",74,-130],["L",74,342],["Q",74,357,70,364],["Q",66,370,58,373],["L",58,373],["L",46,376],["Q",36,380,31,386],["Q",27,392,27,402],["L",27,402],["Q",27,414,33,420],["Q",40,426,57,434],["L",57,434],["L",160,478],["Q",184,488,200,492],["Q",216,496,229,496],["L",229,496],["Q",252,496,264,484],["Q",276,471,276,452],["Z"],["M",286,369],["L",286,369],["L",286,88],["Q",292,83,298,79],["L",298,79],["Q",318,65,342,65],["L",342,65],["Q",365,65,383,82],["Q",401,99,410,137],["Q",420,175,420,236],["L",420,236],["Q",420,293,410,327],["Q",400,362,383,378],["Q",365,394,342,394],["L",342,394],["Q",315,394,292,375],["L",292,375],["Q",289,372,286,369],["Z"]]],q:[649,[["M",598,-233],["L",369,-233],["Q",350,-233,341,-225],["Q",332,-217,332,-203],["L",332,-203],["Q",332,-194,337,-186],["Q",342,-179,353,-174],["L",353,-174],["L",364,-169],["Q",372,-166,375,-158],["Q",378,-149,378,-130],["L",378,-130],["L",378,46],["Q",366,35,354,26],["L",354,26],["Q",301,-14,233,-14],["L",233,-14],["Q",173,-14,126,17],["Q",79,47,52,101],["Q",25,154,25,225],["L",25,225],["Q",25,306,58,367],["Q",92,428,149,462],["Q",207,496,280,496],["L",280,496],["Q",341,496,385,471],["L",385,471],["Q",397,464,408,456],["L",408,456],["L",463,474],["Q",500,486,519,491],["Q",537,495,549,495],["L",549,495],["Q",568,495,579,486],["Q",589,477,589,459],["L",589,459],["L",589,-130],["Q",589,-149,592,-158],["Q",595,-166,603,-169],["L",603,-169],["L",614,-174],["Q",625,-179,630,-186],["Q",635,-194,635,-203],["L",635,-203],["Q",635,-217,626,-225],["Q",617,-233,598,-233],["L",598,-233],["Z"],["M",378,113],["L",378,113],["L",378,394],["Q",372,400,366,404],["L",366,404],["Q",346,417,322,417],["L",322,417],["Q",298,417,280,400],["Q",263,383,253,346],["Q",243,308,243,246],["L",243,246],["Q",243,190,253,155],["Q",264,121,281,105],["Q",299,89,321,89],["L",321,89],["Q",349,89,372,108],["L",372,108],["Q",375,110,378,113],["Z"]]],r:[533,[["M",272,452],["L",272,452],["L",281,383],["Q",284,391,287,399],["L",287,399],["Q",307,448,340,472],["Q",373,496,412,496],["L",412,496],["Q",465,496,493,464],["Q",521,433,521,369],["L",521,369],["Q",521,304,495,273],["Q",469,242,427,242],["L",427,242],["Q",384,242,363,264],["Q",342,286,342,324],["L",342,324],["L",342,345],["Q",342,358,336,365],["Q",331,372,320,372],["L",320,372],["Q",310,372,302,363],["Q",295,354,290,334],["Q",286,314,286,281],["L",286,281],["L",286,103],["Q",286,86,291,79],["Q",296,72,313,68],["L",313,68],["L",352,61],["Q",366,58,373,50],["Q",380,43,380,30],["L",380,30],["Q",380,16,371,8],["Q",361,0,342,0],["L",342,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,340],["Q",75,355,70,362],["Q",66,369,58,371],["L",58,371],["L",47,374],["Q",36,378,31,384],["Q",27,391,27,400],["L",27,400],["Q",27,412,33,419],["Q",40,426,57,433],["L",57,433],["L",167,475],["Q",202,488,217,492],["Q",232,496,240,496],["L",240,496],["Q",254,496,261,486],["Q",269,476,272,452],["Z"]]],s:[532,[["M",267,49],["L",267,49],["Q",295,49,309,61],["Q",323,74,323,91],["L",323,91],["Q",323,102,319,111],["Q",315,121,300,128],["Q",285,136,254,142],["L",254,142],["Q",162,157,113,183],["Q",65,209,47,244],["Q",30,279,30,323],["L",30,323],["Q",30,404,86,450],["Q",143,496,253,496],["L",253,496],["Q",291,496,313,490],["Q",336,484,350,478],["Q",364,472,374,472],["L",374,472],["Q",387,472,394,478],["Q",401,484,408,490],["Q",416,496,429,496],["L",429,496],["Q",439,496,448,489],["Q",456,483,461,464],["L",461,464],["L",487,374],["Q",495,348,492,333],["Q",489,318,473,312],["L",473,312],["Q",457,306,446,311],["Q",434,317,423,333],["L",423,333],["Q",400,367,375,389],["Q",350,412,323,423],["Q",296,434,266,434],["L",266,434],["Q",233,434,216,421],["Q",200,409,200,388],["L",200,388],["Q",200,375,206,365],["Q",213,355,234,347],["Q",255,340,297,332],["L",297,332],["Q",370,319,412,294],["Q",454,270,472,235],["Q",491,200,491,152],["L",491,152],["Q",491,102,464,65],["Q",437,27,390,7],["Q",344,-14,284,-14],["L",284,-14],["Q",248,-14,226,-8],["Q",205,-1,192,5],["Q",178,11,165,11],["L",165,11],["Q",153,11,143,5],["Q",133,-1,124,-8],["Q",115,-14,103,-14],["L",103,-14],["Q",92,-14,85,-6],["Q",78,2,74,21],["L",74,21],["L",59,108],["Q",54,133,58,146],["Q",62,158,76,164],["L",76,164],["Q",91,170,102,164],["Q",114,157,127,140],["L",127,140],["Q",161,90,197,69],["Q",233,49,267,49],["Z"]]],t:[440,[["M",48,418],["L",48,418],["L",31,424],["Q",21,429,15,435],["Q",10,442,10,452],["L",10,452],["Q",10,466,19,474],["Q",29,481,44,481],["L",44,481],["L",72,481],["Q",81,481,89,486],["Q",97,491,110,503],["L",110,503],["L",193,587],["Q",209,603,223,611],["Q",237,619,250,619],["L",250,619],["Q",264,619,272,609],["Q",281,600,281,582],["L",281,582],["L",281,481],["L",390,481],["Q",405,481,414,475],["Q",424,468,424,456],["L",424,456],["Q",424,437,405,424],["Q",387,412,346,412],["L",346,412],["L",281,412],["L",281,181],["Q",281,145,293,125],["Q",306,106,329,106],["L",329,106],["Q",348,106,358,116],["Q",369,125,375,137],["Q",381,149,388,159],["Q",395,168,407,169],["L",407,169],["Q",417,169,422,162],["Q",428,155,428,139],["L",428,139],["Q",428,96,404,62],["Q",380,27,337,7],["Q",294,-14,240,-14],["L",240,-14],["Q",158,-14,114,25],["Q",70,65,70,144],["L",70,144],["L",70,386],["Q",70,400,64,406],["Q",59,413,48,418],["Z"]]],u:[672,[["M",65,145],["L",65,145],["L",65,341],["Q",65,357,60,364],["Q",56,370,48,373],["L",48,373],["L",37,376],["Q",26,380,22,386],["Q",17,392,17,402],["L",17,402],["Q",17,414,23,421],["Q",30,428,47,434],["L",47,434],["L",160,478],["Q",187,488,202,492],["Q",217,496,229,496],["L",229,496],["Q",252,496,264,484],["Q",276,471,276,452],["L",276,452],["L",276,175],["Q",276,143,290,127],["Q",305,111,332,111],["L",332,111],["Q",348,111,366,118],["L",366,118],["Q",377,122,387,128],["L",387,128],["L",387,341],["Q",387,357,382,364],["Q",378,370,370,373],["L",370,373],["L",359,376],["Q",348,380,344,386],["Q",339,392,339,402],["L",339,402],["Q",339,414,345,421],["Q",352,428,369,434],["L",369,434],["L",483,478],["Q",507,487,523,492],["Q",538,496,553,496],["L",553,496],["Q",575,496,586,484],["Q",598,471,598,452],["L",598,452],["L",598,103],["Q",598,84,601,75],["Q",604,67,611,64],["L",611,64],["L",623,59],["Q",634,54,639,47],["Q",644,39,644,30],["L",644,30],["Q",644,16,635,8],["Q",626,0,607,0],["L",607,0],["L",482,0],["Q",447,0,421,30],["L",421,30],["Q",402,51,397,77],["L",397,77],["Q",347,33,308,13],["L",308,13],["Q",256,-14,213,-14],["L",213,-14],["Q",147,-14,106,30],["Q",65,74,65,145],["Z"]]],v:[581,[["M",332,0],["L",332,0],["L",251,0],["Q",230,0,215,11],["Q",200,21,191,44],["L",191,44],["L",51,386],["Q",44,403,39,409],["Q",35,416,29,418],["L",29,418],["L",18,423],["Q",9,428,4,435],["Q",0,441,0,452],["L",0,452],["Q",0,466,9,473],["Q",19,481,35,481],["L",35,481],["L",305,481],["Q",340,481,340,452],["L",340,452],["Q",340,441,334,435],["Q",328,428,316,424],["L",316,424],["L",302,420],["Q",282,414,277,401],["Q",273,388,285,356],["L",285,356],["L",364,149],["L",438,355],["Q",450,388,446,401],["Q",441,415,422,420],["L",422,420],["L",408,424],["Q",396,428,390,435],["Q",384,441,384,452],["L",384,452],["Q",384,466,393,473],["Q",403,481,419,481],["L",419,481],["L",548,481],["Q",565,481,574,473],["Q",584,466,584,452],["L",584,452],["Q",584,443,580,436],["Q",575,429,562,424],["L",562,424],["L",553,421],["Q",544,417,535,402],["Q",527,387,514,353],["L",514,353],["L",393,39],["Q",384,16,367,8],["Q",351,0,332,0],["Z"]]],w:[886,[["M",313,0],["L",313,0],["L",237,0],["Q",216,0,201,10],["Q",186,20,177,44],["L",177,44],["L",51,386],["Q",44,404,39,410],["Q",35,416,29,418],["L",29,418],["L",18,423],["Q",9,428,4,435],["Q",0,441,0,452],["L",0,452],["Q",0,466,9,473],["Q",19,481,35,481],["L",35,481],["L",289,481],["Q",305,481,314,473],["Q",324,466,324,452],["L",324,452],["Q",324,441,318,435],["Q",313,428,300,424],["L",300,424],["L",286,420],["Q",275,417,273,405],["Q",271,394,282,361],["L",282,361],["L",351,159],["L",417,338],["L",400,386],["Q",394,404,389,410],["Q",384,416,378,418],["L",378,418],["L",368,423],["Q",358,428,354,435],["Q",349,441,349,452],["L",349,452],["Q",349,481,385,481],["L",385,481],["L",632,481],["Q",668,481,668,452],["L",668,452],["Q",668,441,662,434],["Q",657,427,647,425],["L",647,425],["L",625,421],["Q",614,419,612,406],["Q",611,393,621,361],["L",621,361],["L",685,162],["L",743,347],["Q",756,386,754,401],["Q",753,417,740,420],["L",740,420],["L",726,424],["Q",714,428,708,435],["Q",702,441,702,452],["L",702,452],["Q",702,466,712,473],["Q",721,481,737,481],["L",737,481],["L",853,481],["Q",870,481,879,473],["Q",889,466,889,452],["L",889,452],["Q",889,443,884,436],["Q",880,429,867,424],["L",867,424],["L",858,421],["Q",849,417,841,402],["Q",833,387,821,353],["L",821,353],["L",714,39],["Q",706,16,689,8],["Q",672,0,653,0],["L",653,0],["L",580,0],["Q",560,0,544,10],["Q",528,20,520,44],["L",520,44],["L",452,239],["L",374,39],["Q",365,16,348,8],["Q",332,0,313,0],["Z"]]],x:[598,[["M",322,386],["L",322,386],["L",375,310],["L",408,354],["Q",425,378,422,395],["Q",420,412,403,420],["L",403,420],["L",394,424],["Q",384,429,379,436],["Q",374,442,374,452],["L",374,452],["Q",374,466,384,473],["Q",394,481,410,481],["L",410,481],["L",548,481],["Q",566,481,575,473],["Q",584,466,584,452],["L",584,452],["Q",584,442,579,435],["Q",573,428,560,420],["L",560,420],["Q",534,408,515,388],["Q",495,367,463,327],["L",463,327],["L",412,260],["L",527,105],["Q",543,85,552,75],["Q",561,65,570,60],["L",570,60],["Q",580,54,585,47],["Q",590,40,590,30],["L",590,30],["Q",590,16,580,8],["Q",571,0,554,0],["L",554,0],["L",290,0],["Q",273,0,263,8],["Q",253,16,253,31],["L",253,31],["Q",253,40,257,46],["Q",262,53,270,56],["L",270,56],["L",281,60],["Q",291,64,291,72],["Q",291,81,281,96],["L",281,96],["L",224,177],["L",187,127],["Q",170,104,173,87],["Q",176,70,192,63],["L",192,63],["L",201,58],["Q",211,53,216,47],["Q",221,40,221,31],["L",221,31],["Q",221,17,211,9],["Q",201,1,185,1],["L",185,1],["L",47,1],["Q",30,1,20,9],["Q",11,17,11,31],["L",11,31],["Q",11,40,16,47],["Q",22,55,35,62],["L",35,62],["Q",53,70,66,81],["Q",80,93,95,110],["Q",111,128,132,155],["L",132,155],["L",188,227],["L",82,381],["Q",71,398,59,406],["Q",48,414,37,419],["L",37,419],["Q",24,424,19,432],["Q",15,439,15,451],["L",15,451],["Q",15,465,25,473],["Q",35,481,52,481],["L",52,481],["L",308,481],["Q",325,481,334,473],["Q",344,466,344,452],["L",344,452],["Q",344,442,341,436],["Q",337,430,330,425],["L",330,425],["L",320,418],["Q",312,413,312,406],["Q",313,399,322,386],["Z"]]],y:[604,[["M",278,-70],["L",278,-70],["L",58,383],["Q",49,401,41,409],["Q",32,417,19,423],["L",19,423],["Q",9,428,4,435],["Q",0,441,0,452],["L",0,452],["Q",0,466,9,473],["Q",19,481,35,481],["L",35,481],["L",305,481],["Q",321,481,330,473],["Q",340,466,340,452],["L",340,452],["Q",340,441,334,435],["Q",329,428,316,424],["L",316,424],["L",302,420],["Q",282,414,279,401],["Q",275,387,289,355],["L",289,355],["L",377,156],["L",452,345],["Q",465,377,462,394],["Q",458,410,438,417],["L",438,417],["L",421,422],["Q",409,426,403,434],["Q",397,441,397,452],["L",397,452],["Q",397,466,406,473],["Q",416,481,432,481],["L",432,481],["L",572,481],["Q",588,481,598,473],["Q",607,466,607,452],["L",607,452],["Q",607,443,602,436],["Q",597,429,585,423],["L",585,423],["Q",567,413,554,399],["Q",541,384,528,352],["L",528,352],["L",375,-19],["Q",340,-105,311,-151],["Q",283,-198,250,-216],["Q",217,-233,167,-233],["L",167,-233],["Q",95,-233,52,-195],["Q",10,-156,10,-97],["L",10,-97],["Q",10,-56,31,-32],["Q",52,-7,88,-7],["L",88,-7],["Q",123,-7,142,-27],["Q",160,-47,175,-80],["L",175,-80],["L",185,-104],["Q",192,-121,201,-131],["Q",210,-140,221,-140],["L",221,-140],["Q",230,-140,238,-134],["Q",247,-128,259,-107],["L",259,-107],["Q",267,-93,278,-70],["Z"]]],z:[528,[["M",488,397],["L",488,397],["L",262,60],["L",278,60],["Q",314,60,339,68],["Q",363,77,384,98],["Q",404,120,429,161],["L",429,161],["L",446,189],["Q",454,203,466,207],["Q",477,212,490,209],["L",490,209],["Q",504,206,509,197],["Q",515,187,513,171],["L",513,171],["L",483,15],["Q",480,0,472,-7],["Q",463,-14,450,-14],["L",450,-14],["Q",435,-14,420,-7],["Q",405,0,374,0],["L",374,0],["L",75,0],["Q",47,0,35,8],["Q",23,16,23,32],["L",23,32],["Q",23,42,27,54],["Q",32,67,45,85],["L",45,85],["L",271,421],["L",245,421],["Q",216,421,195,415],["Q",175,409,157,392],["Q",140,376,122,344],["L",122,344],["L",98,304],["Q",91,293,81,288],["Q",70,284,56,288],["L",56,288],["Q",44,292,37,302],["Q",31,313,35,329],["L",35,329],["L",61,466],["Q",64,481,72,489],["Q",81,496,95,496],["L",95,496],["Q",109,496,124,489],["Q",139,481,169,481],["L",169,481],["L",458,481],["Q",486,481,498,473],["Q",510,466,510,450],["L",510,450],["Q",510,440,505,427],["Q",500,415,488,397],["Z"]]],\u00E1:[599,[["M",27,107],["L",27,107],["Q",27,175,89,214],["Q",151,254,263,254],["L",263,254],["Q",292,254,314,250],["L",314,250],["Q",315,250,316,250],["L",316,250],["L",316,404],["Q",316,423,305,434],["Q",295,446,278,446],["L",278,446],["Q",265,446,255,439],["Q",245,433,245,422],["L",245,422],["L",245,368],["Q",245,326,217,303],["Q",188,280,135,280],["L",135,280],["Q",90,280,68,299],["Q",46,318,46,353],["L",46,353],["Q",46,386,75,418],["Q",105,451,165,473],["Q",225,495,316,495],["L",316,495],["Q",422,495,473,456],["Q",525,418,525,351],["L",525,351],["L",525,112],["Q",525,102,529,96],["Q",534,90,544,90],["L",544,90],["Q",553,90,558,94],["Q",563,99,568,103],["L",568,103],["Q",571,107,575,109],["Q",578,112,583,112],["L",583,112],["Q",592,112,595,106],["Q",599,100,599,90],["L",599,90],["Q",599,68,583,44],["Q",567,20,535,3],["Q",503,-14,457,-14],["L",457,-14],["Q",401,-14,367,10],["L",367,10],["Q",344,25,336,44],["L",336,44],["Q",314,21,280,6],["L",280,6],["Q",234,-14,182,-14],["L",182,-14],["Q",113,-14,70,21],["Q",27,55,27,107],["Z"],["M",316,83],["L",316,204],["Q",314,204,313,205],["L",313,205],["Q",304,207,293,207],["L",293,207],["Q",268,207,254,191],["Q",240,174,240,143],["L",240,143],["Q",240,111,254,94],["Q",268,77,291,77],["L",291,77],["Q",304,77,316,83],["L",316,83],["Z"],["M",265,567],["L",301,668],["Q",318,710,343,734],["Q",368,758,407,753],["L",407,753],["Q",442,749,460,724],["Q",478,699,474,672],["L",474,672],["Q",470,641,451,620],["Q",432,600,395,581],["L",395,581],["L",306,529],["Q",295,524,283,525],["Q",272,525,265,532],["L",265,532],["Q",257,539,259,548],["Q",260,558,265,567],["L",265,567],["Z"]]],\u00E9:[558,[["M",534,303],["L",534,303],["Q",534,269,515,250],["Q",497,231,462,231],["L",462,231],["L",219,231],["Q",230,194,252,171],["L",252,171],["Q",293,129,364,129],["L",364,129],["Q",397,129,424,137],["Q",452,145,477,168],["L",477,168],["Q",491,181,498,185],["Q",505,190,513,190],["L",513,190],["Q",523,190,527,180],["Q",532,170,532,156],["L",532,156],["Q",532,111,501,72],["Q",471,33,418,10],["Q",364,-14,293,-14],["L",293,-14],["Q",217,-14,156,16],["Q",95,47,60,101],["Q",24,155,24,228],["L",24,228],["Q",24,309,57,369],["Q",89,429,151,463],["Q",213,496,301,496],["L",301,496],["Q",378,496,430,471],["Q",482,446,507,402],["Q",534,359,534,303],["Z"],["M",211,282],["L",299,282],["Q",326,282,326,307],["L",326,307],["Q",326,371,311,399],["Q",296,426,273,426],["L",273,426],["Q",255,426,241,413],["Q",227,400,219,373],["Q",211,346,211,305],["L",211,305],["Q",211,293,211,282],["L",211,282],["Z"],["M",252,567],["L",288,668],["Q",305,710,329,734],["Q",354,758,394,753],["L",394,753],["Q",429,749,446,724],["Q",464,699,460,672],["L",460,672],["Q",457,641,437,620],["Q",418,600,381,581],["L",381,581],["L",292,529],["Q",281,524,270,525],["Q",258,525,252,532],["L",252,532],["Q",244,539,245,548],["Q",247,558,252,567],["L",252,567],["Z"]]],\u00ED:[343,[["M",283,464],["L",283,464],["L",283,103],["Q",283,84,286,76],["Q",290,68,297,64],["L",297,64],["L",307,59],["Q",317,54,322,47],["Q",327,39,327,29],["L",327,29],["Q",327,15,318,8],["Q",308,0,291,0],["L",291,0],["L",66,0],["Q",49,0,40,8],["Q",30,15,30,29],["L",30,29],["Q",30,39,35,47],["Q",41,54,50,59],["L",50,59],["L",61,64],["Q",68,68,71,76],["Q",75,84,75,103],["L",75,103],["L",75,345],["Q",75,361,70,367],["Q",66,373,58,376],["L",58,376],["L",47,379],["Q",37,383,32,388],["Q",27,394,27,405],["L",27,405],["Q",27,416,34,423],["Q",42,430,57,436],["L",57,436],["L",191,482],["Q",212,489,224,492],["Q",236,495,251,495],["L",251,495],["Q",265,495,274,486],["Q",283,478,283,464],["Z"],["M",139,567],["L",175,668],["Q",192,710,216,734],["Q",241,758,281,753],["L",281,753],["Q",316,749,333,724],["Q",351,699,347,672],["L",347,672],["Q",344,641,324,620],["Q",305,600,268,581],["L",268,581],["L",179,529],["Q",168,524,157,525],["Q",145,525,139,532],["L",139,532],["Q",131,539,132,548],["Q",134,558,139,567],["L",139,567],["Z"]]],\u00F3:[621,[["M",314,496],["L",314,496],["Q",399,496,462,464],["Q",526,432,561,374],["Q",596,316,596,239],["L",596,239],["Q",596,168,559,111],["Q",522,54,457,20],["Q",392,-14,306,-14],["L",306,-14],["Q",222,-14,158,19],["Q",95,52,60,109],["Q",25,167,25,243],["L",25,243],["Q",25,316,62,373],["Q",99,430,164,463],["Q",229,496,314,496],["Z"],["M",351,57],["L",351,57],["Q",370,62,380,84],["Q",390,106,389,148],["Q",388,190,374,255],["L",374,255],["Q",361,317,344,356],["Q",328,396,309,413],["Q",291,430,270,425],["L",270,425],["Q",251,421,241,399],["Q",231,377,232,335],["Q",234,293,247,227],["L",247,227],["Q",260,166,276,126],["Q",293,87,311,70],["Q",330,53,351,57],["Z"],["M",275,567],["L",311,668],["Q",328,710,352,734],["Q",377,758,417,753],["L",417,753],["Q",452,749,469,724],["Q",487,699,483,672],["L",483,672],["Q",480,641,460,620],["Q",441,600,404,581],["L",404,581],["L",315,529],["Q",304,524,293,525],["Q",281,525,275,532],["L",275,532],["Q",267,539,268,548],["Q",270,558,275,567],["L",275,567],["Z"]]],\u00FA:[672,[["M",65,145],["L",65,145],["L",65,341],["Q",65,357,60,364],["Q",56,370,48,373],["L",48,373],["L",37,376],["Q",26,380,22,386],["Q",17,392,17,402],["L",17,402],["Q",17,414,23,421],["Q",30,428,47,434],["L",47,434],["L",160,478],["Q",187,488,202,492],["Q",217,496,229,496],["L",229,496],["Q",252,496,264,484],["Q",276,471,276,452],["L",276,452],["L",276,175],["Q",276,143,290,127],["Q",305,111,332,111],["L",332,111],["Q",348,111,366,118],["L",366,118],["Q",377,122,387,128],["L",387,128],["L",387,341],["Q",387,357,382,364],["Q",378,370,370,373],["L",370,373],["L",359,376],["Q",348,380,344,386],["Q",339,392,339,402],["L",339,402],["Q",339,414,345,421],["Q",352,428,369,434],["L",369,434],["L",483,478],["Q",507,487,523,492],["Q",538,496,553,496],["L",553,496],["Q",575,496,586,484],["Q",598,471,598,452],["L",598,452],["L",598,103],["Q",598,84,601,75],["Q",604,67,611,64],["L",611,64],["L",623,59],["Q",634,54,639,47],["Q",644,39,644,30],["L",644,30],["Q",644,16,635,8],["Q",626,0,607,0],["L",607,0],["L",482,0],["Q",447,0,421,30],["L",421,30],["Q",402,51,397,77],["L",397,77],["Q",347,33,308,13],["L",308,13],["Q",256,-14,213,-14],["L",213,-14],["Q",147,-14,106,30],["Q",65,74,65,145],["Z"],["M",296,567],["L",332,668],["Q",349,710,374,734],["Q",399,758,438,753],["L",438,753],["Q",473,749,491,724],["Q",508,699,504,672],["L",504,672],["Q",501,641,482,620],["Q",463,600,426,581],["L",426,581],["L",337,529],["Q",326,524,314,525],["Q",303,525,296,532],["L",296,532],["Q",288,539,290,548],["Q",291,558,296,567],["L",296,567],["Z"]]],\u00F1:[683,[["M",286,452],["L",286,452],["L",286,404],["Q",336,447,374,469],["L",374,469],["Q",423,496,465,496],["L",465,496],["Q",530,496,566,452],["Q",603,408,609,338],["L",609,338],["L",632,103],["Q",634,84,636,75],["Q",638,67,645,64],["L",645,64],["L",657,59],["Q",668,54,673,47],["Q",678,39,678,30],["L",678,30],["Q",678,16,669,8],["Q",660,0,641,0],["L",641,0],["L",416,0],["Q",378,0,378,32],["L",378,32],["Q",378,49,395,58],["L",395,58],["L",405,64],["Q",412,68,416,76],["Q",420,84,418,103],["L",418,103],["L",399,308],["Q",396,340,384,355],["Q",372,371,347,371],["L",347,371],["Q",331,371,315,365],["L",315,365],["Q",299,358,286,347],["L",286,347],["L",286,103],["Q",286,84,289,76],["Q",292,68,299,64],["L",299,64],["L",309,58],["Q",326,49,326,32],["L",326,32],["Q",326,0,288,0],["L",288,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,342],["Q",75,357,70,364],["Q",66,370,58,373],["L",58,373],["L",47,376],["Q",36,380,31,386],["Q",27,392,27,402],["L",27,402],["Q",27,414,33,421],["Q",40,428,57,434],["L",57,434],["L",170,478],["Q",195,487,211,492],["Q",226,496,241,496],["L",241,496],["Q",263,496,274,484],["Q",286,471,286,452],["Z"],["M",420,528],["L",420,528],["Q",397,528,377,537],["Q",358,547,341,560],["Q",324,573,309,583],["Q",295,593,281,593],["L",281,593],["Q",265,593,257,581],["Q",248,569,243,544],["L",243,544],["Q",236,526,216,526],["L",216,526],["Q",189,526,189,562],["L",189,562],["Q",189,632,214,669],["Q",240,706,283,706],["L",283,706],["Q",307,706,326,696],["Q",346,686,362,673],["Q",379,661,393,651],["Q",408,641,422,641],["L",422,641],["Q",439,641,447,653],["Q",456,665,460,690],["L",460,690],["Q",468,708,488,708],["L",488,708],["Q",515,708,515,673],["L",515,673],["Q",515,602,489,565],["Q",464,528,420,528],["Z"]]],\u00C1:[785,[["M",257,33],["L",257,33],["Q",257,18,247,9],["Q",237,0,216,0],["L",216,0],["L",55,0],["Q",34,0,24,9],["Q",14,18,14,33],["L",14,33],["Q",14,44,19,52],["Q",24,59,36,67],["L",36,67],["L",46,73],["Q",63,83,72,98],["Q",82,113,93,150],["L",93,150],["L",221,565],["Q",230,595,228,608],["Q",225,622,207,630],["L",207,630],["Q",193,637,187,646],["Q",182,655,182,667],["L",182,667],["Q",182,683,192,691],["Q",203,700,224,700],["L",224,700],["L",544,700],["Q",566,700,576,691],["Q",586,683,586,667],["L",586,667],["Q",586,654,580,645],["Q",574,637,562,631],["L",562,631],["Q",550,625,547,615],["Q",545,605,552,583],["L",552,583],["L",691,143],["Q",702,110,710,94],["Q",719,79,732,72],["L",732,72],["Q",750,63,755,55],["Q",761,47,761,33],["L",761,33],["Q",761,18,751,9],["Q",741,0,719,0],["L",719,0],["L",455,0],["Q",433,0,423,9],["Q",413,18,413,33],["L",413,33],["Q",413,46,419,53],["Q",425,61,438,67],["L",438,67],["L",454,74],["Q",467,80,465,90],["Q",464,100,457,123],["L",457,123],["L",426,225],["L",205,225],["L",186,162],["Q",178,137,178,121],["Q",178,105,187,94],["Q",197,84,219,73],["L",219,73],["L",232,66],["Q",244,60,250,53],["Q",257,46,257,33],["Z"],["M",227,297],["L",404,297],["L",317,586],["L",227,297],["Z"],["M",365,782],["L",414,871],["Q",434,908,460,927],["Q",486,946,521,939],["L",521,939],["Q",553,934,569,908],["Q",585,883,579,857],["L",579,857],["Q",574,826,552,807],["Q",530,789,492,776],["L",492,776],["L",400,742],["Q",389,738,378,739],["Q",367,740,361,747],["L",361,747],["Q",355,755,357,763],["Q",359,772,365,782],["L",365,782],["Z"]]],\u00C9:[691,[["M",44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",466,700],["Q",489,700,503,705],["Q",518,709,531,714],["Q",544,718,562,718],["L",562,718],["Q",584,718,595,706],["Q",606,693,614,665],["L",614,665],["L",657,523],["Q",662,505,657,493],["Q",652,482,636,476],["L",636,476],["Q",619,470,605,476],["Q",591,483,582,499],["L",582,499],["Q",560,540,541,565],["Q",521,591,501,605],["Q",482,619,461,625],["Q",439,630,413,630],["L",413,630],["L",346,630],["L",346,390],["L",390,390],["Q",421,390,435,403],["Q",448,415,459,451],["L",459,451],["Q",464,468,473,475],["Q",482,482,495,482],["L",495,482],["Q",521,482,527,453],["L",527,453],["L",567,295],["Q",571,277,567,266],["Q",562,256,548,251],["L",548,251],["Q",534,246,522,249],["Q",510,253,501,265],["L",501,265],["Q",486,288,472,300],["Q",459,313,442,317],["Q",426,322,400,322],["L",400,322],["L",346,322],["L",346,130],["Q",346,100,361,85],["Q",376,70,404,70],["L",404,70],["L",428,70],["Q",465,70,494,82],["Q",523,94,549,127],["Q",576,160,606,222],["L",606,222],["Q",613,238,626,243],["Q",638,249,654,246],["L",654,246],["Q",671,242,678,230],["Q",686,218,681,199],["L",681,199],["L",634,35],["Q",626,8,615,-5],["Q",603,-18,580,-18],["L",580,-18],["Q",564,-18,552,-13],["Q",539,-9,524,-4],["Q",508,0,486,0],["L",486,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["Z"],["M",311,782],["L",360,871],["Q",380,908,406,927],["Q",432,946,467,939],["L",467,939],["Q",499,934,515,908],["Q",531,883,525,857],["L",525,857],["Q",520,826,498,807],["Q",476,789,438,776],["L",438,776],["L",346,742],["Q",335,738,324,739],["Q",313,740,307,747],["L",307,747],["Q",301,755,303,763],["Q",305,772,311,782],["L",311,782],["Z"]]],\u00CD:[460,[["M",346,591],["L",346,109],["Q",346,97,353,89],["Q",359,81,372,77],["L",372,77],["L",391,70],["Q",416,60,416,33],["L",416,33],["Q",416,18,406,9],["Q",396,0,374,0],["L",374,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",374,700],["Q",396,700,406,691],["Q",416,683,416,667],["L",416,667],["Q",416,641,391,631],["L",391,631],["L",372,624],["Q",359,619,353,611],["Q",346,604,346,591],["L",346,591],["Z"],["M",195,782],["L",244,871],["Q",264,908,290,927],["Q",316,946,351,939],["L",351,939],["Q",383,934,399,908],["Q",415,883,409,857],["L",409,857],["Q",404,826,382,807],["Q",360,789,322,776],["L",322,776],["L",230,742],["Q",219,738,208,739],["Q",197,740,191,747],["L",191,747],["Q",185,755,187,763],["Q",189,772,195,782],["L",195,782],["Z"]]],\u00D3:[803,[["M",399,720],["L",399,720],["Q",486,720,555,693],["Q",625,667,673,617],["Q",722,568,747,499],["Q",773,430,773,346],["L",773,346],["Q",773,269,747,203],["Q",722,136,674,86],["Q",626,36,558,8],["Q",490,-19,405,-19],["L",405,-19],["Q",318,-19,248,7],["Q",179,34,130,83],["Q",82,133,56,201],["Q",30,270,30,355],["L",30,355],["Q",30,431,56,498],["Q",81,564,129,614],["Q",177,664,245,692],["Q",314,720,399,720],["Z"],["M",535,208],["L",535,208],["Q",535,275,524,340],["Q",514,404,495,460],["Q",477,517,453,559],["Q",430,602,404,626],["Q",378,651,352,651],["L",352,651],["Q",325,651,307,633],["Q",289,615,279,580],["Q",270,545,270,493],["L",270,493],["Q",270,425,281,361],["Q",292,296,310,240],["Q",329,184,352,141],["Q",376,98,401,74],["Q",427,50,453,50],["L",453,50],["Q",481,50,499,68],["Q",517,86,526,121],["Q",535,156,535,208],["Z"],["M",367,782],["L",416,871],["Q",436,908,462,927],["Q",488,946,523,939],["L",523,939],["Q",555,934,571,908],["Q",587,883,581,857],["L",581,857],["Q",576,826,554,807],["Q",532,789,494,776],["L",494,776],["L",402,742],["Q",391,738,380,739],["Q",369,740,363,747],["L",363,747],["Q",357,755,359,763],["Q",361,772,367,782],["L",367,782],["Z"]]],\u00DA:[766,[["M",601,310],["L",601,310],["L",583,559],["Q",581,588,571,603],["Q",561,619,540,624],["L",540,624],["L",526,628],["Q",506,634,498,642],["Q",490,651,490,667],["L",490,667],["Q",490,682,500,691],["Q",510,700,529,700],["L",529,700],["L",715,700],["Q",734,700,744,691],["Q",755,682,755,667],["L",755,667],["Q",755,651,746,643],["Q",737,635,719,629],["L",719,629],["L",705,624],["Q",676,615,667,598],["Q",658,582,660,554],["L",660,554],["L",680,313],["Q",683,286,684,261],["Q",685,235,685,208],["L",685,208],["Q",685,143,654,92],["Q",623,40,559,10],["Q",495,-19,394,-19],["L",394,-19],["Q",293,-19,226,8],["Q",159,36,126,87],["Q",92,138,92,207],["L",92,207],["Q",92,216,93,229],["Q",93,242,94,264],["Q",96,287,98,323],["L",98,323],["L",116,591],["Q",117,605,111,612],["Q",105,620,88,624],["L",88,624],["L",68,628],["Q",32,637,32,667],["L",32,667],["Q",32,682,42,691],["Q",53,700,72,700],["L",72,700],["L",390,700],["Q",409,700,419,691],["Q",429,682,429,667],["L",429,667],["Q",429,651,421,642],["Q",412,633,394,629],["L",394,629],["L",373,624],["Q",360,621,354,613],["Q",349,606,348,591],["L",348,591],["L",331,320],["Q",329,289,328,263],["Q",328,237,328,220],["L",328,220],["Q",328,135,361,97],["Q",394,60,453,60],["L",453,60],["Q",500,60,534,78],["Q",568,97,587,130],["Q",605,164,605,210],["L",605,210],["Q",605,246,604,268],["Q",603,290,601,310],["Z"],["M",413,782],["L",463,871],["Q",483,908,508,927],["Q",535,946,570,939],["L",570,939],["Q",602,934,617,908],["Q",633,883,628,857],["L",628,857],["Q",622,826,600,807],["Q",579,789,540,776],["L",540,776],["L",448,742],["Q",438,738,427,739],["Q",416,740,410,747],["L",410,747],["Q",403,755,405,763],["Q",408,772,413,782],["L",413,782],["Z"]]],\u00D1:[770,[["M",273,33],["L",273,33],["Q",273,18,263,9],["Q",253,1,232,0],["L",232,0],["L",75,0],["Q",54,1,44,9],["Q",33,18,33,33],["L",33,33],["Q",33,59,62,71],["L",62,71],["L",73,76],["Q",96,87,105,100],["Q",115,114,115,143],["L",115,143],["L",115,519],["Q",115,537,111,547],["Q",108,558,95,574],["L",95,574],["L",57,627],["Q",46,642,41,650],["Q",37,659,37,669],["L",37,669],["Q",37,684,47,692],["Q",58,700,74,700],["L",74,700],["L",245,700],["Q",264,700,277,694],["Q",289,687,302,669],["L",302,669],["L",595,253],["L",595,557],["Q",595,585,587,599],["Q",578,613,553,624],["L",553,624],["L",543,629],["Q",514,643,514,667],["L",514,667],["Q",514,683,524,691],["Q",535,700,556,700],["L",556,700],["L",712,700],["Q",734,700,744,691],["Q",754,683,754,667],["L",754,667],["Q",754,642,726,629],["L",726,629],["L",715,624],["Q",692,614,682,600],["Q",673,587,673,557],["L",673,557],["L",673,182],["Q",673,163,676,147],["Q",679,132,688,120],["L",688,120],["L",719,77],["Q",732,60,735,51],["Q",737,43,737,33],["L",737,33],["Q",737,18,727,9],["Q",717,0,700,0],["L",700,0],["L",503,0],["Q",472,0,472,26],["L",472,26],["Q",472,35,468,44],["Q",464,52,448,75],["L",448,75],["L",193,436],["L",193,143],["Q",193,116,201,102],["Q",210,88,235,76],["L",235,76],["L",245,71],["Q",273,58,273,33],["Z"],["M",478,743],["L",478,743],["Q",455,743,436,751],["Q",417,759,401,769],["Q",384,780,370,787],["Q",355,795,342,795],["L",342,795],["Q",314,795,305,756],["L",305,756],["Q",298,738,279,738],["L",279,738],["Q",252,738,252,773],["L",252,773],["Q",252,838,277,871],["Q",302,905,344,905],["L",344,905],["Q",367,905,386,897],["Q",405,890,421,879],["Q",438,869,452,861],["Q",467,854,480,854],["L",480,854],["Q",509,854,517,893],["L",517,893],["Q",524,911,544,911],["L",544,911],["Q",570,911,570,876],["L",570,876],["Q",570,811,545,777],["Q",520,743,478,743],["Z"]]],".":[326,[["M",163,-15],["L",163,-15],["Q",130,-15,103,2],["Q",76,19,60,47],["Q",45,75,45,107],["L",45,107],["Q",45,140,60,167],["Q",76,195,103,211],["Q",130,227,163,227],["L",163,227],["Q",197,227,223,211],["Q",250,195,266,167],["Q",282,140,282,107],["L",282,107],["Q",282,75,266,47],["Q",250,19,223,2],["Q",197,-15,163,-15],["Z"]]],",":[339,[["M",188,-10],["L",158,-10],["Q",104,-10,78,18],["Q",53,47,53,91],["L",53,91],["Q",53,140,86,173],["Q",120,206,170,206],["L",170,206],["Q",225,206,262,167],["Q",299,129,299,50],["L",299,50],["Q",299,-1,286,-42],["Q",273,-83,248,-115],["Q",223,-146,186,-167],["Q",149,-188,101,-199],["L",101,-199],["Q",75,-205,60,-201],["Q",46,-196,43,-185],["L",43,-185],["Q",40,-172,49,-161],["Q",57,-151,82,-143],["L",82,-143],["Q",128,-130,156,-112],["Q",184,-95,196,-74],["Q",209,-53,209,-28],["L",209,-28],["Q",209,-20,204,-15],["Q",200,-10,188,-10],["L",188,-10],["Z"]]],":":[326,[["M",163,-15],["L",163,-15],["Q",130,-15,103,2],["Q",76,19,60,47],["Q",45,75,45,107],["L",45,107],["Q",45,140,60,167],["Q",76,195,103,211],["Q",130,227,163,227],["L",163,227],["Q",197,227,223,211],["Q",250,195,266,167],["Q",282,140,282,107],["L",282,107],["Q",282,75,266,47],["Q",250,19,223,2],["Q",197,-15,163,-15],["Z"],["M",163,269],["L",163,269],["Q",130,269,103,286],["Q",76,303,60,331],["Q",45,359,45,391],["L",45,391],["Q",45,424,60,451],["Q",76,479,103,495],["Q",130,511,163,511],["L",163,511],["Q",197,511,223,495],["Q",250,479,266,451],["Q",282,424,282,391],["L",282,391],["Q",282,359,266,331],["Q",250,303,223,286],["Q",197,269,163,269],["Z"]]],"!":[344,[["M",172,753],["L",172,753],["Q",238,753,268,723],["Q",299,694,299,645],["L",299,645],["Q",299,630,296,612],["Q",294,595,288,574],["L",288,574],["L",215,303],["Q",208,279,199,268],["Q",189,256,172,256],["L",172,256],["Q",155,256,146,268],["Q",137,279,130,303],["L",130,303],["L",56,574],["Q",50,595,47,613],["Q",45,630,45,645],["L",45,645],["Q",45,694,76,723],["Q",107,753,172,753],["Z"],["M",172,-15],["L",172,-15],["Q",139,-15,112,2],["Q",85,19,69,47],["Q",54,75,54,107],["L",54,107],["Q",54,140,69,167],["Q",85,195,112,211],["Q",139,227,172,227],["L",172,227],["Q",205,227,232,211],["Q",259,195,275,167],["Q",291,140,291,107],["L",291,107],["Q",291,75,275,47],["Q",259,19,232,2],["Q",205,-15,172,-15],["Z"]]],"\xA1":[325,[["M",166,-178],["L",166,-178],["Q",100,-178,69,-149],["Q",39,-120,39,-70],["L",39,-70],["Q",39,-56,41,-38],["Q",44,-20,50,1],["L",50,1],["L",123,271],["Q",130,295,139,307],["Q",149,318,166,318],["L",166,318],["Q",183,318,192,307],["Q",201,295,208,271],["L",208,271],["L",282,0],["Q",288,-21,290,-38],["Q",293,-56,293,-70],["L",293,-70],["Q",293,-120,262,-149],["Q",231,-178,166,-178],["Z"],["M",166,589],["L",166,589],["Q",199,589,226,572],["Q",253,556,269,528],["Q",284,500,284,468],["L",284,468],["Q",284,434,269,407],["Q",253,380,226,363],["Q",199,347,166,347],["L",166,347],["Q",133,347,106,363],["Q",79,380,63,407],["Q",47,434,47,468],["L",47,468],["Q",47,500,63,528],["Q",79,556,106,572],["Q",133,589,166,589],["Z"]]],"?":[607,[["M",215,334],["L",215,334],["L",227,292],["Q",232,273,242,265],["Q",253,257,271,257],["L",271,257],["Q",288,257,297,264],["Q",306,272,314,294],["L",314,294],["L",325,327],["Q",330,344,337,351],["Q",345,359,362,362],["L",362,362],["L",398,368],["Q",494,386,536,430],["Q",579,474,579,547],["L",579,547],["Q",579,640,511,689],["Q",443,738,298,738],["L",298,738],["Q",218,738,155,712],["Q",93,687,58,644],["Q",23,602,23,551],["L",23,551],["Q",23,500,51,473],["Q",80,446,126,446],["L",126,446],["Q",181,446,210,478],["Q",240,510,240,570],["L",240,570],["L",240,617],["Q",240,647,254,662],["Q",268,677,291,677],["L",291,677],["Q",319,677,331,651],["Q",344,625,344,577],["L",344,577],["Q",344,508,334,471],["Q",324,434,293,420],["L",293,420],["L",257,406],["Q",228,393,218,376],["Q",208,359,215,334],["Z"],["M",267,-15],["L",267,-15],["Q",301,-15,327,2],["Q",354,19,370,47],["Q",386,75,386,107],["L",386,107],["Q",386,140,370,167],["Q",354,195,327,211],["Q",301,227,267,227],["L",267,227],["Q",234,227,207,211],["Q",180,195,164,167],["Q",149,140,149,107],["L",149,107],["Q",149,75,164,47],["Q",180,19,207,2],["Q",234,-15,267,-15],["Z"]]],"\xBF":[577,[["M",389,240],["L",389,240],["L",378,283],["Q",373,301,362,309],["Q",352,318,333,318],["L",333,318],["Q",317,318,307,310],["Q",298,302,291,281],["L",291,281],["L",280,247],["Q",275,231,267,223],["Q",260,216,243,213],["L",243,213],["L",206,206],["Q",111,189,68,145],["Q",25,101,25,28],["L",25,28],["Q",25,-65,93,-114],["Q",162,-163,307,-163],["L",307,-163],["Q",387,-163,449,-138],["Q",511,-112,546,-70],["Q",582,-28,582,24],["L",582,24],["Q",582,74,553,101],["Q",525,129,478,129],["L",478,129],["Q",423,129,394,96],["Q",365,64,365,4],["L",365,4],["L",365,-43],["Q",365,-72,350,-88],["Q",336,-103,314,-103],["L",314,-103],["Q",286,-103,273,-77],["Q",261,-51,261,-2],["L",261,-2],["Q",261,66,271,103],["Q",281,141,312,154],["L",312,154],["L",347,169],["Q",377,181,386,198],["Q",396,215,389,240],["Z"],["M",338,589],["L",338,589],["Q",304,589,277,572],["Q",250,556,234,528],["Q",219,500,219,468],["L",219,468],["Q",219,434,234,407],["Q",250,380,277,363],["Q",304,347,338,347],["L",338,347],["Q",371,347,398,363],["Q",425,380,440,407],["Q",456,434,456,468],["L",456,468],["Q",456,500,440,528],["Q",425,556,398,572],["Q",371,589,338,589],["Z"]]],"\xD7":[555,[["M",94,150],["L",94,150],["Q",80,163,79,176],["L",79,176],["Q",79,191,95,206],["L",95,206],["L",223,342],["L",95,478],["Q",81,491,81,505],["Q",81,520,96,532],["L",96,532],["Q",124,558,154,532],["L",154,532],["L",278,400],["L",403,533],["Q",416,545,431,545],["Q",447,546,462,532],["L",462,532],["Q",478,518,478,505],["Q",478,493,463,479],["L",463,479],["L",334,341],["L",465,202],["Q",477,190,477,176],["Q",477,163,463,150],["L",463,150],["Q",449,137,432,138],["Q",414,139,403,150],["L",403,150],["L",279,283],["L",156,152],["Q",141,139,125,137],["Q",110,136,94,150],["Z"]]],"+":[571,[["M",53,341],["L",53,341],["Q",53,359,63,370],["Q",74,380,88,380],["L",88,380],["L",244,380],["L",244,547],["Q",244,561,254,571],["Q",265,582,283,582],["Q",301,582,311,571],["Q",321,561,321,547],["L",321,547],["L",321,380],["L",484,380],["Q",498,380,508,370],["Q",518,359,518,341],["Q",518,323,508,313],["Q",498,303,484,303],["L",484,303],["L",321,303],["L",321,151],["Q",321,138,311,127],["Q",301,116,283,116],["Q",265,116,254,127],["Q",244,138,244,152],["L",244,152],["L",244,303],["L",88,303],["Q",74,303,63,313],["Q",53,323,53,341],["Z"]]],"-":[398,[["M",95,343],["L",339,343],["Q",361,343,369,332],["L",369,332],["Q",379,320,369,292],["L",369,292],["L",353,248],["Q",345,224,334,215],["Q",322,207,304,207],["L",304,207],["L",59,207],["Q",37,207,29,217],["L",29,217],["Q",20,230,30,258],["L",30,258],["L",45,302],["Q",54,326,65,334],["Q",76,343,95,343],["L",95,343],["Z"]]],"%":[868,[["M",231,717],["L",231,717],["Q",317,717,371,667],["Q",426,617,426,529],["L",426,529],["Q",426,462,399,417],["Q",373,371,328,348],["Q",283,324,226,324],["L",226,324],["Q",130,324,77,375],["Q",25,426,25,521],["L",25,521],["Q",25,610,80,663],["Q",136,717,231,717],["Z"],["M",270,518],["L",270,518],["Q",270,605,258,639],["Q",247,673,226,673],["L",226,673],["Q",202,673,191,639],["Q",180,604,180,529],["L",180,529],["Q",180,437,192,402],["Q",204,368,227,368],["L",227,368],["Q",240,368,249,380],["Q",259,393,264,426],["Q",270,458,270,518],["Z"],["M",487,388],["L",487,388],["Q",477,375,469,372],["Q",462,369,449,375],["L",449,375],["Q",440,381,438,389],["Q",437,397,443,411],["L",443,411],["Q",450,426,461,449],["Q",472,473,485,500],["Q",499,528,512,556],["Q",525,585,538,610],["Q",551,636,561,655],["Q",571,675,577,684],["L",577,684],["Q",592,707,613,713],["Q",633,720,658,706],["L",658,706],["Q",682,693,686,673],["Q",690,654,675,631],["L",675,631],["Q",669,621,656,604],["Q",643,586,626,563],["Q",609,540,589,515],["Q",570,490,551,465],["Q",532,441,515,421],["Q",499,401,487,388],["Z"],["M",381,316],["L",381,316],["Q",392,328,400,331],["Q",409,335,421,329],["L",421,329],["Q",431,323,431,315],["Q",432,306,425,292],["L",425,292],["Q",419,277,408,254],["Q",397,231,384,203],["Q",371,175,357,146],["Q",344,118,331,92],["Q",318,66,308,47],["Q",298,28,292,18],["L",292,18],["Q",277,-4,256,-11],["Q",236,-17,211,-3],["L",211,-3],["Q",188,9,184,29],["Q",180,49,195,72],["L",195,72],["Q",201,81,213,99],["Q",226,117,244,140],["Q",261,163,281,188],["Q",300,214,319,238],["Q",338,262,354,283],["Q",371,303,381,316],["Z"],["M",649,375],["L",649,375],["Q",735,375,789,325],["Q",844,275,844,187],["L",844,187],["Q",844,120,817,75],["Q",791,29,746,6],["Q",701,-18,644,-18],["L",644,-18],["Q",548,-18,495,33],["Q",443,84,443,179],["L",443,179],["Q",443,268,498,321],["Q",554,375,649,375],["Z"],["M",688,176],["L",688,176],["Q",688,263,676,297],["Q",665,331,644,331],["L",644,331],["Q",620,331,609,297],["Q",598,262,598,187],["L",598,187],["Q",598,95,610,60],["Q",622,26,645,26],["L",645,26],["Q",658,26,667,38],["Q",677,51,682,84],["Q",688,116,688,176],["Z"]]],"\u2026":[1042,[["M",183,-15],["L",183,-15],["Q",150,-15,123,2],["Q",96,19,80,47],["Q",65,75,65,107],["L",65,107],["Q",65,140,80,167],["Q",96,195,123,211],["Q",150,227,183,227],["L",183,227],["Q",217,227,243,211],["Q",270,195,286,167],["Q",302,140,302,107],["L",302,107],["Q",302,75,286,47],["Q",270,19,243,2],["Q",217,-15,183,-15],["Z"],["M",521,-15],["L",521,-15],["Q",488,-15,461,2],["Q",435,19,419,47],["Q",403,75,403,107],["L",403,107],["Q",403,140,419,167],["Q",435,195,461,211],["Q",488,227,521,227],["L",521,227],["Q",555,227,582,211],["Q",609,195,624,167],["Q",640,140,640,107],["L",640,107],["Q",640,75,624,47],["Q",609,19,582,2],["Q",555,-15,521,-15],["Z"],["M",858,-15],["L",858,-15],["Q",825,-15,798,2],["Q",772,19,756,47],["Q",740,75,740,107],["L",740,107],["Q",740,140,756,167],["Q",772,195,798,211],["Q",825,227,858,227],["L",858,227],["Q",892,227,919,211],["Q",946,195,961,167],["Q",977,140,977,107],["L",977,107],["Q",977,75,961,47],["Q",946,19,919,2],["Q",892,-15,858,-15],["Z"]]]},k:{"47":-37,"70":-13,"74":-74,"78":-12,AT:-37,AV:-37,AW:-37,AY:-25,Ag:-24,Av:-49,Aw:-49,Ay:-49,BV:-24,BW:-24,FA:-37,FJ:-37,Fa:-25,Fc:-25,Fd:-25,Fe:-25,Fg:-37,Fo:-25,Fq:-25,Fs:-24,F\u00E1:-25,F\u00E9:-25,F\u00F3:-25,F\u00C1:-37,"F.":-48,"F,":-48,"F:":-48,"F\u2026":-48,Kv:-25,Kw:-25,Ky:-25,LT:-37,LV:-37,LW:-37,LY:-37,Lv:-15,Lw:-15,Ly:-15,PA:-49,Pc:-24,Pd:-24,Pe:-24,Po:-24,Pq:-24,Ps:-14,P\u00E9:-24,P\u00F3:-24,P\u00C1:-49,"P.":-73,"P,":-73,"P:":-73,"P\u2026":-73,RV:-24,RW:-24,RY:-25,TA:-37,TJ:-36,Ta:-50,Tc:-50,Td:-50,Te:-50,Tg:-50,Ti:-25,Tm:-25,Tn:-25,To:-50,Tp:-13,Tq:-50,Tr:-25,Ts:-50,Tu:-13,Tz:-25,T\u00E1:-50,T\u00E9:-50,T\u00ED:-25,T\u00F3:-50,T\u00FA:-13,T\u00F1:-25,T\u00C1:-37,"T.":-73,"T,":-73,"T:":-73,"T\u2026":-73,VA:-38,VJ:-37,Va:-62,Vc:-62,Vd:-62,Ve:-62,Vg:-59,Vi:-50,Vm:-50,Vn:-50,Vo:-62,Vp:-38,Vq:-62,Vr:-50,Vs:-59,Vt:-37,Vu:-38,Vv:-38,Vw:-38,Vx:-38,Vy:-38,Vz:-59,V\u00E1:-62,V\u00E9:-62,V\u00ED:-50,V\u00F3:-62,V\u00FA:-38,V\u00F1:-50,V\u00C1:-38,"V.":-73,"V,":-73,"V:":-73,"V\u2026":-73,WA:-38,WJ:-37,Wa:-62,Wc:-62,Wd:-62,We:-62,Wg:-59,Wi:-50,Wm:-50,Wn:-50,Wo:-62,Wp:-38,Wq:-62,Wr:-50,Ws:-59,Wt:-37,Wu:-38,Wv:-38,Ww:-38,Wx:-38,Wy:-38,Wz:-59,W\u00E1:-62,W\u00E9:-62,W\u00ED:-50,W\u00F3:-62,W\u00FA:-38,W\u00F1:-50,W\u00C1:-38,"W.":-73,"W,":-73,"W:":-73,"W\u2026":-73,Xc:-24,Xd:-24,Xe:-24,Xo:-24,Xq:-24,Xv:-25,Xw:-25,Xy:-25,X\u00E9:-24,X\u00F3:-24,YA:-25,YJ:-36,Ya:-50,Yc:-59,Yd:-59,Ye:-59,Yg:-59,Yi:-38,Ym:-38,Yn:-38,Yo:-59,Yp:-50,Yq:-59,Yr:-38,Ys:-59,Yt:-38,Yu:-38,Yv:-38,Yw:-38,Yx:-38,Yy:-38,Yz:-50,Y\u00E1:-50,Y\u00E9:-59,Y\u00ED:-38,Y\u00F3:-59,Y\u00FA:-38,Y\u00F1:-38,Y\u00C1:-25,"Y.":-73,"Y,":-73,"Y:":-73,"Y\u2026":-73,Zv:-24,Zw:-24,Zy:-24,aT:-25,aV:-37,aW:-37,aY:-38,bT:-49,bV:-59,bW:-59,bX:-25,bY:-59,cT:-25,cV:-36,cW:-36,cY:-50,eT:-25,eV:-36,eW:-36,eY:-50,gT:25,hT:-25,hV:-37,hW:-37,hY:-38,mT:-25,mV:-37,mW:-37,mY:-38,nT:-25,nV:-37,nW:-37,nY:-38,oT:-49,oV:-59,oW:-59,oX:-25,oY:-59,pT:-49,pV:-59,pW:-59,pX:-25,pY:-59,qV:-37,qW:-37,qY:-49,rA:-25,rV:-36,rW:-36,rX:-25,rY:-49,r\u00C1:-25,"r.":-36,"r,":-36,"r:":-36,"r\u2026":-36,sV:-49,sW:-49,sY:-49,tV:-36,tW:-36,tY:-37,vA:-49,vV:-36,vW:-36,vX:-24,vY:-37,v\u00C1:-49,"v.":-36,"v,":-36,"v:":-36,"v\u2026":-36,wA:-49,wV:-36,wW:-36,wX:-24,wY:-37,w\u00C1:-49,"w.":-36,"w,":-36,"w:":-36,"w\u2026":-36,xV:-37,xW:-37,xY:-37,yA:-49,yV:-36,yW:-36,yX:-24,yY:-37,y\u00C1:-49,"y.":-36,"y,":-36,"y:":-36,"y\u2026":-36,zV:-36,zW:-36,zY:-36,\u00E1T:-25,\u00E1V:-37,\u00E1W:-37,\u00E1Y:-38,\u00E9T:-25,\u00E9V:-36,\u00E9W:-36,\u00E9Y:-50,\u00F3T:-49,\u00F3V:-59,\u00F3W:-59,\u00F3X:-25,\u00F3Y:-59,\u00F1T:-25,\u00F1V:-37,\u00F1W:-37,\u00F1Y:-38,\u00C1T:-37,\u00C1V:-37,\u00C1W:-37,\u00C1Y:-25,\u00C1g:-24,\u00C1v:-49,\u00C1w:-49,\u00C1y:-49,".T":-73,".V":-73,".W":-73,".Y":-73,".v":-36,".w":-36,".y":-36,",T":-73,",V":-73,",W":-73,",Y":-73,",v":-36,",w":-36,",y":-36,":T":-73,":V":-73,":W":-73,":Y":-73,":v":-36,":w":-36,":y":-36,"\u2026T":-73,"\u2026V":-73,"\u2026W":-73,"\u2026Y":-73,"\u2026v":-36,"\u2026w":-36,"\u2026y":-36}};var Zh=new Map;function Pg(i,t,e){let n=i+t+"|"+e;if(Zh.has(n))return Zh.get(n);let s=new ga,r=.001;for(let h of Kl.g[i][1]){let u=h.slice(1).map(f=>f*r);h[0]==="M"?s.moveTo(u[0],u[1]):h[0]==="L"?s.lineTo(u[0],u[1]):h[0]==="Q"?s.quadraticCurveTo(...u):h[0]==="C"&&s.bezierCurveTo(...u)}let a=new Cn(s.toShapes(),{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e*.7,bevelOffset:-e*.35,bevelSegments:3,curveSegments:7});a.computeBoundingBox();let o=a.boundingBox,c=(o.min.x+o.max.x)/2,l=.35;return a.translate(-c,-l,-t/2),a.userData={cx:c,cy:l},Zh.set(n,a),a}function Fe(i,{size:t=2,depth:e=.28,bevel:n=.022,mat:s,side:r,width:a,track:o=-.012,shadow:c=!0}={}){let l=new ve,h=[],u=0,f="",d=r?[s,r]:s;for(let _ of i){if(_===" "){u+=.24,f="";continue}u+=(Kl.k[f+_]||0)*.001;let m=Pg(_,e,n),g=new Nt(m,d);g.castShadow=g.receiveShadow=c,g.home=new P(u+m.userData.cx,0,0),u+=Kl.g[_][0]*.001+o,f=_,h.push(g),l.add(g)}h.forEach(_=>{_.home.x-=u/2,_.position.copy(_.home)});let p=a?a/u:t;return l.scale.setScalar(p),l.letters=h,l.w=u*p,l.sc=p,l}function jl(i,{color:t="#fff",width:e=6,weight:n=800,font:s="Manrope",align:r="center",px:a=96,lh:o=1.25,bg:c,pad:l=0,ls:h=0}={}){i=[].concat(i);let[u,f]=ke(4,4),d=`${n} ${a}px ${s}`;f.font=d,f.letterSpacing=h+"px";let p=Math.max(...i.map(R=>f.measureText(R).width))+a*.3+l*2,_=i.length*a*o+l*1.2,m=Math.min(1,2048/p),[g,v]=ke(Math.ceil(p*m),Math.ceil(_*m));v.scale(m,m),v.font=d,v.letterSpacing=h+"px",c&&(v.fillStyle=c,v.beginPath(),v.roundRect(0,0,p,_,_/2),v.fill()),v.fillStyle=t,v.textBaseline="middle",v.textAlign=r;let S=r==="center"?p/2:a*.15+l;i.forEach((R,L)=>v.fillText(R,S,(L+.53)*a*o+l*.6));let M=new Nt(new Pe(e,e*_/p),new nn({map:un(g),transparent:!0,depthWrite:!1}));return M.h=e*_/p,M}function zd(i,{color:t="#fff",px:e=150,weight:n=900,font:s="Fraunces",w:r=1024,h:a=200}={}){let[o,c]=ke(r,a),l=un(o,{generateMipmaps:!1,minFilter:mn}),h=new Nt(new Pe(i,i*a/r),new nn({map:l,transparent:!0,depthWrite:!1})),u;return h.set=f=>{if(f===u)return;u=f,c.clearRect(0,0,r,a);let d=e;c.font=`${n} ${d}px ${s}`;let p=c.measureText(f).width;p>r*.96&&(d*=r*.96/p,c.font=`${n} ${d}px ${s}`),c.fillStyle=t,c.textAlign="center",c.textBaseline="middle",c.fillText(f,r/2,a*.53),l.needsUpdate=!0},h}function Hd(i){let t=new Ce,e=new ge(40,1,.1,200),n={scene:t,cam:e,target:new P(0,0,0)},s=rn(t,"#4a1658","#12041c","#ff5f97",0,[.5,.58],.42),r=sn(t,{hemi:.55,sky:"#c9a7ff",ground:"#3a0f3e",dir:.5,shadow:!1}),a=new Ri("#ffd9a0",0,40,1.5);t.add(a);let o=as(1,i.wing,{irid:.55});t.add(o);let c=Vn("#ff7fae",9,.5),l=Vn("#ffd98a",4,.5);t.add(c,l);let h=Zt("#ff6fa3",{roughness:.35}),u=Zt("#ffc857",{roughness:.3}),f=Zt("#7a1f5a",{roughness:.5}),d=Fe("Nuestro",{width:8.6,depth:.34,mat:h,side:f,shadow:!1}),p=Fe("2026",{width:8.6,depth:.34,mat:u,side:Zt("#9a4a1c"),shadow:!1});d.position.y=-1.5,p.position.y=-4.7,t.add(d,p);let _=6500,m=Te(7),g=Wn(_);t.add(g);let v=$l(_i(256),_,m),S=7.4,M=i.wing.image.getContext("2d").getImageData(0,0,512,512).data,R=v.map(Q=>{let B=Math.min(511,Math.abs(Q[0])*2*512|0),V=Math.min(511,(.5-Q[1])*512|0),z=(V*512+B)*4,W=new Xt().setRGB(M[z]/255,M[z+1]/255,M[z+2]/255,pn);return(M[z+3]<99||W.r+W.g+W.b<.12)&&W.set("#ff8fbf"),{x:Q[0]*S,y:Q[1]*S,d:m()*.55+Math.abs(Q[0])*.9,a:m()*6.283,R:4+m()*11,h:(m()-.5)*16,z:(m()-.5)*12,s:.035+m()*.06,w:.5+m()*.9,c:W,k:m()}}),L=he("#c9a7ff"),x=he("#ffb3cf"),y=new Xt,A=420,w=Wn(A);t.add(w);let I=Array.from({length:A},()=>[m()-.5,m()-.5,m()-.5,m()]),U=[he("#ffd98a"),he("#ff9cc4"),he("#ffffff")];I.forEach((Q,B)=>w.setC(B,U[B%3]));let T=Ra([[4,0,1.4,0,3.7],[5.4,0,2.4,.5,3.5],[6.6,-2.6,4.6,-1,2.4],[7.8,-4.6,-.6,1.5,1.7],[9,-.5,-2.9,4,1.6],[10.2,4.4,-1.2,1,1.6],[11.2,2.2,2.2,-3.2,1.7],[12.4,-3.4,3.6,-2,1.8],[13.6,-1.2,2.8,1,2.2],[14.6,.3,1.2,6,2.8],[15.5,.05,.2,13,3.2],[16.3,0,-.1,18.5,3.6]]);return n.frame=Q=>an(e,20,Q),n.update=Q=>{let B=Q*Se,V=B;e.position.set(Math.sin(Q*.12)*1.1,Math.sin(Q*.2)*.4,St(24,20,mt.io(ft(Q,0,6))));let z=ft(Q,0,4);for(let tt=0;tt<_;tt++){let dt=R[tt],bt=mt.io(ft(Q,dt.d*1.5,dt.d*1.5+1.75)),vt=dt.a+V*dt.w*(1.2+1.6*z),K=dt.R*(1-.35*z),Mt=Math.cos(vt)*K,G=dt.h*(1-.3*z)+Math.sin(vt*1.3)*1.2,rt=Math.sin(vt)*K*.8,at=mt.out3(ft(Q,3.95,5.6)),ot=1+at*(1.2+dt.k*3),$=dt.x*ot,At=1.4+dt.y*ot,Rt=at*(dt.k-.3)*9,qt=Math.sin(bt*Math.PI)*1.3;Mt=St(Mt,$,bt)+Math.sin(dt.a*3+bt*5)*qt,G=St(G,At,bt)+Math.cos(dt.a*2+bt*4)*qt,rt=St(rt,Rt,bt);let Lt=(1-at)*ft(Q,-.2,.5);g.setP(tt,Mt,G,rt,dt.s*(.6+.4*Math.sin(V*5+dt.a*9))*Lt*(1+bt*.35)),y.copy(dt.k>.5?L:x).lerp(dt.c,bt),g.setC(tt,y,St(.55,.8,bt))}g.visible=Q<5.7,g.visible&&g.flush();let W=T(Q),H=T(Q+.12),X=(H[0]-W[0])*8,st=(H[1]-W[1])*8,ht=ft(Q,3.8,4.05);o.visible=Q>3.8;let yt=Q<5?mt.io(ft(Q,4,5)):1;o.W.set([0,Q<14?11.7:9,St(.05,.8,yt),St(0,.3,yt)],0);let F=St(0,-.55,ft(Q,4.3,6))*(1-ft(Q,14,15.6)*.7),O=o;{let tt=new en(F,se(X*.05,-.7,.7),se(-X*.07,-.7,.7)),dt=new de().compose(new P(W[0],W[1]+Math.sin(V*11.7)*.12*yt,W[2]),new He().setFromEuler(tt),new P(1,1,1).multiplyScalar(W[3]*(ht?1:.001)));O.setMatrixAt(0,dt)}o.touch(),o.u.t.value=V-4*Se,o.u.lum.value=1+3.2*Math.exp(-Math.max(0,Q-3.95)*2.6);let nt=Math.exp(-Math.max(0,Q-4)*1.6)*(Q>3.9?1:0);c.position.set(W[0],W[1],W[2]-.6),l.position.copy(c.position),c.material.opacity=(Q>3.7?.42:.25*z)+nt*.6,c.scale.setScalar((Q>3.7?W[3]*3:6*z)*(1+nt*1.4)),l.material.opacity=Q>3.7?.35:0,l.scale.setScalar(W[3]*1.5),a.position.set(W[0],W[1],W[2]+1.8),a.intensity=Q>3.7?55+nt*160:0,r.h.intensity=.5+1.05*mt.io(ft(Q,8,11.5)),r.d.intensity=.4+1.1*mt.io(ft(Q,8,11.5)),s.ga.value=.16+.5*nt+.12*ft(Q,6,9)+.05*Ue(Q);let et=2.6;for(let tt=0;tt<A;tt++){let dt=I[tt],bt=((Q*1-tt/A*et)%et+et)%et,vt=Q-bt,K=1-bt/et;if(vt<4.1){w.setP(tt,0,-99,0,0);continue}let Mt=T(vt);w.setP(tt,Mt[0]+dt[0]*(.8+bt*1.4),Mt[1]+dt[1]*(.8+bt*1.2)-bt*bt*.35,Mt[2]+dt[2]*(.6+bt),(.06+dt[3]*.13)*K*(.5+.5*Math.abs(Math.sin(V*9+tt))))}w.flush(),[[d,5.8],[p,7]].forEach(([tt,dt],bt)=>tt.letters.forEach((vt,K)=>{let Mt=dt+K*.17,G=ft(Q,Mt,Mt+1.6),rt=mt.back(G,1.6),at=mt.in3(ft(Q,14.2+K*.05,16));vt.position.set(vt.home.x,vt.home.y-(1-rt)*2.6-at*.4,(1-mt.out3(G))*-6+Math.sin(V*1.3+K*.7+bt)*.06-at*5),vt.rotation.set((1-rt)*-1.7,(1-rt)*.9*(K%2?1:-1)+Math.sin(V*.9+K*.5)*.07,0),vt.scale.setScalar(G<=0?.001:1),vt.visible=G>0}))},n}function Ig(i,t,e,n){let[s,r]=ke(700,420),a=360;r.font=`900 ${a}px Fraunces`;let o=r.measureText(i).width,c=Math.min(660/o,1);a*=c,r.font=`900 ${a}px Fraunces`,r.textAlign="center",r.textBaseline="alphabetic",r.fillText(i,350,210+a*.35);let l=r.getImageData(0,0,700,420).data,h=Math.min(e/660,n/(a*.72)),u=(g,v)=>{let S=Math.round(g/h+350),M=Math.round(210-v/h);return S>=0&&M>=0&&S<700&&M<420&&l[(M*700+S)*4+3]>120},f=g=>{let v=[],S=0;for(let M=-4;M<=4;M+=g*.866,S++)for(let R=-5.4+S%2*g/2;R<=5.4;R+=g)u(R,M)&&v.push([R,M]);return v},d=.12,p=.7;for(let g=0;g<14;g++){let v=(d+p)/2;f(v).length*3>t?d=v:p=v}let _=f(p),m=[];for(let g of[-1,0,1])for(let v of _)m.push([v[0],v[1],g*p*.82]);return{P:m,r:p*.53}}function kd(i){let t=new Ce,e=new ge(36,1,.1,200),n={scene:t,cam:e,target:new P},s=rn(t,"#ff7fae","#ff3f7f","#ffd0e0",.35,[.5,.6],.5);sn(t,{hemi:1.75,sky:"#fff",ground:"#ff7fae",dir:2.6,pos:[-5,9,14],size:11});let r=new Nt(new Pe(60,60),new ki({color:"#7a0038",opacity:.28}));r.position.z=-2.2,r.receiveShadow=!0,t.add(r);let a=1290,o=Te(3),c=Gn(new xe(1,14,10),new We({roughness:.28}),a);t.add(c);let l=["#fff4e6","#ffffff","#ffe9b8","#fff4e6","#ffd77a","#ffc857","#4a1560"].map(he),h=[[2,"7"],[4,"100"],[6,"365"],[8,String(i.days)]].map(([m,g])=>{let v=Ig(g,a,8.3,5.4),S=v.P.map(M=>[...M,v.r]);for(let M=S.length-1;M>0;M--){let R=o()*(M+1)|0;[S[M],S[R]]=[S[R],S[M]]}return{t:m,o:S}}),u=Array.from({length:a},(m,g)=>{c.setColorAt(g,l[o()*l.length|0]);let v=o()*6.283,S=o()*2-1,M=Math.sqrt(1-S*S),R=3+o()*3.2;return{a:v,R,x:Math.cos(v)*M,y:S,z:Math.sin(v)*M,k:o(),vx:(o()-.5)*17,vy:4+o()*13,vz:o()*13-2}}),f=jl("Llevamos juntos",{width:5.4,color:"#fff"});f.position.set(0,5.4,.5),t.add(f);let d=Fe("d\xEDas",{width:5.6,depth:.3,mat:Zt("#fff4e6",{roughness:.35}),side:Zt("#c21f5e")});d.position.y=-3.6,t.add(d);let p=zd(7.4,{px:120});p.position.set(0,-6,.3),t.add(p),n.frame=m=>an(e,22,m);let _=[0,0,0,0];return n.update=m=>{let g=m*Se;e.position.set(Math.sin(m*.35)*3.2,Math.sin(m*.22)*1.2,22-ft(m,8,8.6)*0-mt.out3(ft(m,7.9,8.5))*1.4+mt.io(ft(m,9,13))*1.4);let v=h.length,S=0;for(;S<v&&m>=h[S].t-1.05;)S++;for(let x=0;x<a;x++){let y=u[x],A=g*2.2*(1+y.k*.5)+y.a,w=Math.cos(A)*y.R*Math.sqrt(1-y.y*y.y*.8),I=Math.sin(A)*y.R*.9,U=1+y.y*y.R*1.15,T=mt.out3(ft(m,-.6,1)),Q=[w*T,St(1,U,T),St(9,I,T),.12+y.k*.1],B=O=>O<0?Q:h[O].o[x]?[h[O].o[x][0],h[O].o[x][1]+1,h[O].o[x][2],h[O].o[x][3]]:[w*1.12,U,I-1.5,.1+y.k*.08],V=B(S-1),z=B(S-2),W=1;if(S>0){let O=h[S-1].t;W=mt.back(ft(m,O-1+y.k*.42,O-.1+y.k*.18),1.3)}let H=Math.sin(se(W)*Math.PI),X=St(z[0],V[0],W)+y.x*H*1.9,st=St(z[1],V[1],W)+y.y*H*1.7,ht=St(z[2],V[2],W)+y.z*H*2.6,yt=Math.max(.02,St(z[3],V[3],W));if(m>8){let O=Math.hypot(X,st-1),nt=(m-Math.floor(m))*9,et=Math.exp(-((O-nt)**2)*.7)*(1-ft(m,14,14.4));ht+=et*1.1,yt*=1+et*.12}let F=(m-14.1)*Se;F>0&&(X+=y.vx*F+X*F*2,st+=y.vy*F-22*F*F,ht+=y.vz*F*1.5),Kn(c,x,X,st,ht,0,0,0,yt)}c.instanceMatrix.needsUpdate=!0;let M=mt.back(ft(m,.8,1.8)),R=mt.in3(ft(m,14,15));f.scale.setScalar(Math.max(.001,M*(1-R))),d.letters.forEach((x,y)=>{let A=mt.elastic(ft(m,8.6+y*.22,11+y*.22)),w=mt.in3(ft(m,14+y*.08,15.2));x.position.set(x.home.x,x.home.y+(1-A)*-1.2-w*5,w*3),x.rotation.set(0,(1-A)*2.4,w*(y-1.5)*.6),x.scale.setScalar(Math.max(.001,A)),x.visible=m>8.5});let L=mt.out3(ft(m,10,13));p.set(Math.round(St(0,i.days*24,L)).toLocaleString("de-DE")+" horas"),p.material.opacity=ft(m,9.8,10.4)*(1-ft(m,14,14.6)),p.scale.setScalar(1+.06*Ue(m)*(m>13?1:0)),s.ga.value=.3+.35*Ue(m,4),n.shake=.16*Math.exp(-Math.max(0,m-8)*3)*(m>=8?1:0)+.2*Math.exp(-Math.max(0,m-14.1)*3)*(m>=14.1?1:0)},n}function Jh({body:i="#ff5f97",hair:t="#4a2418",skin:e="#f2c19b",long:n=!1}={}){let s=new ve,r=[];r.push(q(new Es([[0,0],[.42,0],[.46,.06],[.44,.3],[.3,.85],[.2,1.02],[0,1.05]].map(o=>new pt(...o)),24),i)),r.push(q(new xe(.34,24,18),e,[0,1.3,0])),r.push(q(new xe(.365,24,14,0,6.3,0,1.55),t,[0,1.33,-.03],[-.28,0,0])),n?r.push(q(new ze(.24,.5,6,14),t,[0,1.05,-.2],[.12,0,0],[1.25,1,.6])):r.push(q(new xe(.16,12,10),t,[.12,1.6,.1],[0,0,0],[1.4,.8,1]));for(let o of[1,-1])r.push(q(new xe(.035,8,8),"#2a0f2e",[o*.12,1.32,.315])),r.push(q(new xe(.05,8,6),"#ff8fa8",[o*.2,1.22,.265],[0,0,0],[1,.7,.4]));r.push(q(new dn(.06,.014,6,12,Math.PI),"#7a2436",[0,1.22,.322],[0,0,Math.PI]));let a=new Nt(ye(r),hn({roughness:.6}));return a.castShadow=a.receiveShadow=!0,s.add(a),s.arms=[1,-1].map(o=>{let c=new ve,l=new Nt(ye([q(new ze(.075,.36,4,10),i,[0,-.2,0]),q(new xe(.085,10,8),e,[0,-.45,0])]),a.material);return l.castShadow=!0,c.add(l),c.position.set(o*.27,.86,.02),c.s=o,s.add(c),c}),s.pose=(o,c)=>{s.arms[0].rotation.z=o,s.arms[1].rotation.z=-c},s}function Gd(i){let t=new Ce,e=new ge(40,1,.1,200),n={scene:t,cam:e,target:new P},s=rn(t,"#1a0b3a","#5a1470","#ff4f9a",.25,[.5,.42],.5),r=sn(t,{hemi:.7,sky:"#c9a7ff",ground:"#ff5f97",dir:1.5,color:"#ffe6c8",pos:[4,14,9],size:11}),a=new Ri("#ff5f97",0,40,1.2),o=new Ri("#4fd8ff",0,40,1.2);a.position.set(-7,5,3),o.position.set(7,5,3),t.add(a,o);let c=new ve;t.add(c);let l=new Nt(new gn(4.6,4.6,.22,96),Zt("#140a18",{roughness:.35}));l.position.y=-.11,l.receiveShadow=!0,c.add(l);let h=new Nt(new $i(4.6,96),new Ie({uniforms:{an:{value:0},e:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float an,e;void main(){float r=length(p),a=atan(p.y,p.x);float g=.5+.5*sin(r*95.);g*=smoothstep(4.6,4.5,r);float band=smoothstep(.02,.05,abs(fract(r*.83)-.5));
    vec3 c=mix(vec3(.018,.008,.026),vec3(.04,.022,.055),g*band);float w=a+an;float h=pow(abs(cos(w+.5)),26.)+.6*pow(abs(cos(w-.75)),40.);
    vec3 rb=.5+.5*cos(6.283*(r*.35+vec3(0.,.33,.67)+w*.5));c+=h*(.35+.65*g)*band*mix(vec3(.75,.7,.9),rb,.55)*.55*smoothstep(1.4,1.7,r);
    c+=vec3(1.,.25,.55)*e*.35*exp(-pow((r-1.6-e*3.)*1.6,2.));
    gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));h.rotation.x=-Math.PI/2,h.position.y=.012,c.add(h);let u=new Nt(new $i(4.6,64),new ki({opacity:.5}));u.rotation.x=-Math.PI/2,u.position.y=.02,u.receiveShadow=!0,c.add(u);let[f,d]=ke(512,512);d.fillStyle="#ff5f97",d.beginPath(),d.arc(256,256,256,0,7),d.fill(),d.fillStyle="#ffc857",d.beginPath(),d.arc(256,256,190,0,7),d.fill(),d.fillStyle="#ff5f97",d.beginPath(),d.arc(256,256,178,0,7),d.fill(),d.fillStyle="#fff4e6",d.font="900 40px Fraunces",d.textAlign="center";let p="CARA A \xB7 NUESTRO A\xD1O \xB7 CARA A \xB7 NUESTRO A\xD1O \xB7 ";for(let O=0;O<p.length;O++)d.save(),d.translate(256,256),d.rotate(O/p.length*6.283),d.font="800 27px Manrope",d.fillText(p[O],0,-206),d.restore();d.fillStyle="#2a0f2e",d.beginPath(),d.arc(256,256,12,0,7),d.fill();let _=new Nt(new gn(1.5,1.5,.1,64),[Zt("#d13d74"),new We({map:un(f),roughness:.6}),Zt("#d13d74")]);_.position.y=.05,_.receiveShadow=!0,c.add(_);let m=72,g=Gn(new Rn(.26,1,.26).translate(0,.5,0),new We({roughness:.4,emissiveIntensity:.5}),m);t.add(g);let v=he("#ff5f97"),S=he("#ffc857"),M=he("#8f6bff");for(let O=0;O<m;O++){let nt=Math.abs(O/m*2-1);g.setColorAt(O,nt<.5?v.clone().lerp(S,nt*2):S.clone().lerp(M,nt*2-1))}let R=new ve;R.position.set(5.6,.6,-3.4);let L=Zt("#f3e6d8",{roughness:.25,metalness:.35}),x=new Nt(ye([q(new gn(.5,.6,.7,24),"#ffc857",[0,-.2,0]),q(new ze(.09,4.6,6,12),"#fff4e6",[-2.3,.25,0],[0,0,Math.PI/2]),q(new Rn(.7,.22,.36),"#ff5f97",[-4.8,.1,.05]),q(new Jn(.05,.24,8),"#fff",[-5,-.1,.05],[Math.PI,0,0])]),hn({roughness:.3}));x.castShadow=!0,R.add(x),t.add(R);let y=Jh({body:"#3f6bff",hair:"#3a2016"}),A=Jh({body:"#ff5f97",hair:"#5a2c18",long:!0}),w=new ve;w.add(y,A),t.add(w);let I=ye([q(new ze(.36,.8,4,10),"#fff",[0,.4,0]),q(new xe(.3,12,10),"#fff",[0,1.45,0]),q(new ze(.09,.7,4,8),"#fff",[.42,1.35,0],[0,0,-.35]),q(new ze(.09,.7,4,8),"#fff",[-.42,1.35,0],[0,0,.35])]),U=150,T=Te(11),Q=Gn(I,hn({roughness:.8}),U,!1);t.add(Q);let B=["#2b1048","#3a1458","#24104a","#4a1560","#1d0d3c"].map(he),V=Array.from({length:U},(O,nt)=>{let et=St(.02,Math.PI-.02,T()),tt=6.6+T()*8;return Q.setColorAt(nt,B[T()*5|0]),{x:Math.cos(et)*tt*1.05,z:Math.sin(et)*tt*.86+.4,p:T(),h:.8+T()*.35,ry:T()}}),z=Wn(60);t.add(z);for(let O=0;O<60;O++)z.setC(O,he(O%3?"#fff4e6":"#ffd0e8"));let W=new Jn(1.7,17,24,1,!0).translate(0,-8.5,0),H=["#ff5f97","#ffc857","#6fd8ff","#c9a7ff","#ff5f97","#ffc857"].map(O=>{let nt=new Ie({transparent:!0,depthWrite:!1,side:Ne,blending:Ci,uniforms:{c:{value:he(O)},o:{value:.3}},vertexShader:"varying float h;varying vec3 n,v;void main(){h=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:`varying float h;varying vec3 n,v;uniform vec3 c;uniform float o;void main(){float f=pow(abs(dot(n,v)),1.5);gl_FragColor=vec4(c,f*o*pow(h,1.4));
#include <colorspace_fragment>
}`}),et=new Nt(W,nt);return t.add(et),et});H.forEach((O,nt)=>O.position.set((nt-2.5)*2.5,12.2,-5));let X=Fe("Nuestra banda",{width:11.2,depth:.3,mat:Zt("#fff4e6",{roughness:.4}),side:Zt("#ff5f97")}),st=Fe("sonora",{width:8.8,depth:.3,mat:Zt("#ffc857",{roughness:.35}),side:Zt("#c2571a")});X.position.set(0,10.2,-6),st.position.set(0,7.3,-5.8),t.add(X,st);let ht=as(9,i.wing,{irid:.6,lum:1.2,detail:5});t.add(ht);let yt=Ra([[-1,0,17,.01],[0,0,16,.01],[2.5,0,15,.6],[6,-3,8.5,13],[8,.6,5,17],[13,3.4,5.2,16.4],[14.4,2.4,8,15],[16.5,.3,17.5,2]]),F=Ra([[-1,0,0,0],[3,0,0,0],[6,0,1.5,0],[8,0,3.4,0],[13,0,3.2,0],[16.5,0,.5,0]]);return n.frame=O=>an(e,17,O,11.5,16),n.update=O=>{let nt=O*Se,et=O>=2?1:0,tt=yt(O),dt=F(O);e.position.set(...tt),n.target.set(...dt);let bt=mt.io(ft(O,-1,2))*0+Math.max(0,O)*.42;c.rotation.y=-bt,h.material.uniforms.an.value=-bt,h.material.uniforms.e.value=et*Ue(O,3.5);let vt=St(-.95,-.42,mt.io(ft(O,.4,1.7)))-.12*ft(O,2,16);R.rotation.set(0,vt,St(.12,0,mt.bounce(ft(O,1.5,2))));for(let ot=0;ot<m;ot++){let $=ot/m*6.283+nt*.12,At=Math.abs(ot/m*2-1),Rt=et*i.spec(O,At*15.9),qt=.08+Rt*3.1*(.55+.45*ft(O,2,4))*(1-.62*se(Math.sin($)*1.6)*ft(O,5,7));Kn(g,ot,Math.cos($)*5.35,-.1,Math.sin($)*5.35,0,-$,0,1,Math.max(.05,qt),1)}g.instanceMatrix.needsUpdate=!0;let K=Math.abs(Math.sin(O*Math.PI)),Mt=mt.back(ft(O,2.6,3.6)),G=nt*1.5;w.rotation.y=G*.8,w.position.y=.1,[y,A].forEach((ot,$)=>{let At=$?1:-1;ot.position.set(At*.62,et*K*.42*($?1:.8),0),ot.rotation.set(0,At*-.9+(O>8?Math.sin(O*Math.PI)*.5:0),Math.sin(O*Math.PI+$)*.16);let Rt=1-(1-K)*.12*et;ot.scale.set(Mt*(2-Rt)*1.12||.001,Mt*Rt*1.12||.001,Mt*(2-Rt)*1.12||.001);let qt=O>7.5?2.7+Math.sin(O*Math.PI*2+$)*.35:.7+K*.8;ot.pose(qt,O>7.5?2.7-Math.sin(O*Math.PI*2+$)*.35:.5+K)});let rt=mt.back(ft(O,5.5,7.6),1.2);for(let ot=0;ot<U;ot++){let $=V[ot],At=Math.abs(Math.sin((O+$.p*.22)*Math.PI))*(.45+$.p*.75);Kn(Q,ot,$.x,-3.2+St(-6,0,rt)+At,$.z,0,$.ry-.5,Math.sin(O*Math.PI+$.p*6)*.13,O<5?.001:$.h)}Q.instanceMatrix.needsUpdate=!0;for(let ot=0;ot<60;ot++){let $=V[ot*2],At=Math.abs(Math.sin((O+$.p*.22)*Math.PI))*(.45+$.p*.75);z.setP(ot,$.x+.55*$.h,-3.2+St(-6,0,rt)+At+1.95*$.h,$.z,ft(O,8,9)*(.75+.35*Math.sin(nt*7+ot*2)))}z.flush();let at=ft(O,7.6,8.1);H.forEach((ot,$)=>{ot.rotation.set(-.12+Math.sin(O*.785+$)*.18,0,Math.sin(O*Math.PI/4+$*1.05)*.55),ot.material.uniforms.o.value=at*(.42+.55*Ue(O+$*.5,3))}),a.intensity=(at*45+18*et)*(.35+Ue(O,3)),o.intensity=(at*45+10*et)*(.35+Ue(O+.5,3)),r.d.intensity=St(1.9,1.1,at),[[X,8],[st,9]].forEach(([ot,$])=>ot.letters.forEach((At,Rt)=>{let qt=mt.back(ft(O,$+Rt*.07,$+.9+Rt*.07),2.2)*(1-mt.in3(ft(O,14+Rt*.03,15.2+Rt*.03)));At.position.set(At.home.x,At.home.y+(1-qt)*4+.1*Ue(O+Rt*.08,4),At.home.z),At.rotation.x=(1-qt)*1.6,At.scale.setScalar(Math.max(.001,qt)),At.visible=O>$-.05})),ht.u.t.value=nt;for(let ot=0;ot<9;ot++){let $=nt*(.7+ot*.05)+ot*.7,At=2.6+ot%3*1.3,Rt=mt.back(ft(O,3+ot*.2,4.4+ot*.2));Kn(ht,ot,Math.cos($)*At,2+Math.sin(nt*1.8+ot)*.8+ot%4*.55,Math.sin($)*At,-1,0,-$,.62*Math.max(.001,Rt))}ht.touch(),s.ga.value=.22+.4*Ue(O,3)*(et*.5+at*.5),n.shake=at*.05*Ue(O,6)},n}var we=(i,t,e)=>new Rn(i,t,e),Dn=(i,t,e,n=12)=>new gn(i,t,e,n),Ca=(i,t,e=8)=>new Jn(i,t,e),br=(i,t=12,e=9)=>new xe(i,t,e),$h=(i,t=1)=>new mr(i,t),ec=(i,t,e)=>{let n=new Ze;return n.moveTo(-i/2,0),n.lineTo(i/2,0),n.lineTo(0,t),n.closePath(),new Cn(n,{depth:e,bevelEnabled:!1}).translate(0,0,-e/2)},Vd=(i,t)=>{let e=new Ze;return e.moveTo(-i/2,0),e.lineTo(i/2,0),e.lineTo(i/2,t-i/2),e.absarc(0,t-i/2,i/2,0,Math.PI),e.closePath(),e},tc=(i,t,e=.06)=>new Cn(Vd(i,t),{depth:e,bevelEnabled:!1,curveSegments:10}),Wd=(i,t,e,n,s="#2f8f5b",r=0)=>{i.push(q(Dn(.08,.1,.5),"#7a4a2a",[t,r+.2*n,e],[0,0,0],n));for(let a=0;a<3;a++)i.push(q(Ca(.55-a*.13,.7,7),s,[t,r+(.65+a*.38)*n,e],[0,a,0],n))};function Dg(){let i=[],t=Te(5),e=[[-2.5,1.1,0,1.1],[-1.5,1.6,-.6,1.2],[-.5,1.3,.2,1.1],[.6,1.9,-.7,1.2],[1.5,1.2,.1,1.1],[2.4,1.5,-.5,1],[-2,2.3,-1.4,1.1],[.1,2.8,-1.6,1.2],[1.7,2.4,-1.5,1.1]];for(let[r,a,o,c]of e){i.push(q(we(c,a,1),"#fffaf2",[r,a/2-.1,o])),i.push(q(ec(c+.16,.34,1.16),"#e07a4a",[r,a-.1,o])),i.push(q(tc(.26,.52),"#2a78d6",[r-.2,-.05,o+.5]));for(let l=0;l<2;l++)a>1.2+l*.6&&i.push(q(we(.2,.26,.05),"#2a78d6",[r+(l?-.2:.24),.75+l*.62,o+.51]))}i.push(q(we(.8,3.6,.8),"#fffaf2",[-.8,1.8,-1.9]),q(Ca(.62,.6,4),"#e07a4a",[-.8,3.9,-1.9],[0,.785,0]),q(tc(.3,.6),"#3a2a4a",[-.8,2.7,-1.48]));let n=new xe(.7,16,8,0,6.3,1.57,1.57);i.push(q(n,"#ff5f5f",[1.2,.02,2.3],[0,.3,0],[1.1,.6,.45]),q(Dn(.03,.03,1.5),"#7a4a2a",[1.2,.75,2.3]));let s=new Ze;return s.moveTo(0,0),s.lineTo(.85,.05),s.lineTo(0,1.2),s.closePath(),i.push(q(new pi(s),"#fff",[1.25,.22,2.3]),q(new pi(s),"#fff",[1.25,.22,2.29],[0,Math.PI,0],[.6,.8,1])),i}function Ng(){let i=[];for(let[t,e,n,s]of[[-1.5,-1,2,4],[.9,-1.4,2.4,5],[2.7,-.6,1.4,2.8]])i.push(q(Ca(n,s,6),"#8391b5",[t,s/2-.3,e],[0,t,0])),i.push(q(Ca(n*.47,s*.46,6),"#ffffff",[t,s-.3-s*.215,e],[0,t,0]));i.push(q(we(1.3,.75,1),"#9a5a34",[-1.1,.3,1.3]),q(ec(1.75,.75,1.35),"#ffffff",[-1.1,.62,1.3]),q(we(.28,.45,.05),"#ffd98a",[-1.1,.25,1.82]),q(we(.22,.22,.05),"#ffd98a",[-.72,.4,1.82]),q(we(.2,.5,.2),"#7a4a3a",[-.75,1.2,1.1]));for(let[t,e,n]of[[.4,1.2,.8],[1.3,1.5,1],[2.2,1.1,.75],[-2.5,1,.9],[-2,.4,.7]])Wd(i,t,e,n,"#e9f4ff");i.push(q(Dn(.04,.04,2.4),"#4a4a6a",[-3,1.1,.8]),q(Dn(.04,.04,3),"#4a4a6a",[3,1.4,.4]),q(Dn(.018,.018,6.1),"#4a4a6a",[0,2.5,.6],[0,.065,Math.PI/2-.1]));for(let t of[-1.7,0,1.7])i.push(q(new ze(.2,.16,4,10),t?"#ff5f97":"#ffc857",[t,2.08+t*.1,.6]),q(we(.03,.3,.03),"#4a4a6a",[t,2.38+t*.1,.6]));return i}function Ug(){let i=[],t=[["#ff9a76",-2.7,2.2],["#ffd08a",-1.75,2.8],["#ff7f8f",-.75,2.3],["#ffe3b0",1.2,2.6],["#ff9a76",2.2,2.1]];for(let[s,r,a]of t){i.push(q(we(.95,a,.9),s,[r,a/2,-1]),q(we(1.05,.12,1),"#fff4e6",[r,a,-1]));for(let o=0;o<Math.floor(a/.75);o++)for(let c of[-.22,.22])i.push(q(tc(.22,.42),o?"#4a2a5a":"#2f7f8f",[r+c,.2+o*.75,-.54]))}i.push(q(we(.8,4.3,.8),"#d9694a",[.25,2.15,-1.9]),q(we(.95,.7,.95),"#fff4e6",[.25,4.5,-1.9]),q(Ca(.72,1.1,4),"#4fae8f",[.25,5.4,-1.9],[0,.785,0]),q(br(.09),"#ffc857",[.25,6,-1.9]));let e=new Ze;e.moveTo(-1.7,0),e.quadraticCurveTo(0,1.75,1.7,0),e.lineTo(1.15,0),e.quadraticCurveTo(0,1.05,-1.15,0),e.closePath(),i.push(q(new Cn(e,{depth:.6,bevelEnabled:!1,curveSegments:16}),"#fff4e6",[1.1,0,.1]));let n=new Ze;return n.moveTo(-1.5,.75),n.quadraticCurveTo(-1.2,0,-.6,0),n.lineTo(.7,0),n.quadraticCurveTo(1.3,.05,1.55,.95),n.quadraticCurveTo(1.15,.32,.7,.28),n.lineTo(-.7,.28),n.quadraticCurveTo(-1.2,.32,-1.5,.75),i.push(q(new Cn(n,{depth:.34,bevelEnabled:!1}),"#2a1230",[-.9,.02,1.7])),i.push(q(we(.5,.25,.3),"#ff5f97",[-.8,.38,1.87]),q(new ze(.12,.4,4,8),"#fff",[.05,.6,1.87]),q(br(.13),"#f2c19b",[.05,1.02,1.87]),q(Dn(.2,.2,.04),"#ffc857",[.05,1.13,1.87]),q(Dn(.02,.02,2),"#7a4a2a",[.3,.75,1.95],[0,0,-.35])),i}function Fg(){let i=[];for(let[n,s,r]of[[-2.9,4.6,"#7f8fd6"],[-2.1,3.7,"#a6b2ee"],[2.2,4.2,"#8f9be0"],[3,3.4,"#b9c2f4"]]){i.push(q(we(.7,s,.7),r,[n,s/2,-1.7]));for(let a=0;a<s/.36-1;a++)i.push(q(we(.56,.09,.02),"#ffe9b0",[n,.3+a*.36,-1.34]))}let t="#f3dcc0",e=new Ze;e.moveTo(-2.4,0),e.lineTo(2.4,0),e.lineTo(2.4,1.9),e.lineTo(-2.4,1.9),e.closePath();for(let[n,s,r]of[[0,.72,1.5],[-1.02,.62,1.35],[1.02,.62,1.35]]){let a=new Ai,o=Vd(s,r).getPoints(10).map(c=>new pt(c.x+n,c.y+.01));a.setFromPoints(o),e.holes.push(a)}for(let n of[-1.92,1.92]){let s=new Ai;s.setFromPoints([[-.22,.02],[.22,.02],[.22,1],[-.22,1]].map(r=>new pt(r[0]+n,r[1]))),e.holes.push(s)}i.push(q(new Cn(e,{depth:.8,bevelEnabled:!1,curveSegments:10}),t,[0,0,-.2]),q(we(5,.16,1),"#fff0dc",[0,1.98,.2]),q(we(1.7,.6,.8),t,[0,2.35,.2]),q(ec(1.95,.5,.9),"#fff0dc",[0,2.65,.2]));for(let n of[-2.3,-1.52,-.52,.52,1.52,2.3])i.push(q(Dn(.08,.09,1.75,10),"#fff0dc",[n,.9,.66]));for(let n of[-2,-1.3,1.3,2])i.push(q(br(.13),"#fff0dc",[n,2.2,.4]));for(let n of[-1.6,-.9,.9,1.6])i.push(q($h(.3),["#ff5f97","#ffc857"][Math.abs(n)>1?0:1],[n,.12,1.5],[0,n,0],[1,.7,1]));return i}function Og(){let i=[],t="#efc98a";i.push(q(we(3,1.5,1.2),t,[-.6,.75,-1]));for(let[n,s,r]of[[-2.1,.6,2.7],[.95,.65,3.2]]){i.push(q(Dn(s,s*1.05,r,16),t,[n,r/2,-.9]));for(let a=0;a<8;a++)i.push(q(we(.2,.26,.2),t,[n+Math.cos(a*.785)*s*.88,r+.1,-.9+Math.sin(a*.785)*s*.88]))}for(let n=0;n<6;n++)i.push(q(we(.24,.26,.24),t,[-1.45+n*.36,1.62,-.5]));i.push(q(tc(.5,.9),"#6a3a2a",[-.6,0,-.38]),q(Dn(.025,.025,1.1),"#6a3a2a",[.95,3.8,-.9]),q(we(.6,.34,.03),"#ff5f97",[1.27,4.12,-.9]));let e=ec(1.5,1.15,1.5);i.push(q(e,"#ff8a3d",[2.35,0,.7],[0,.35,0]),q(new pi(new Ze([[-.3,0],[.3,0],[0,.75]].map(n=>new pt(...n)))),"#4a1a2f",[2.61,.01,1.43],[0,.35,0])),i.push(q(new ze(.52,1.05,6,14),"#fff4e6",[-1.9,.72,1.3],[0,0,Math.PI/2]),q(we(1.7,.14,1.07),"#1fb5a3",[-1.9,.6,1.3]),q(we(.42,.32,.05),"#7fd0ff",[-2.2,.88,1.8]),q(we(.3,.32,.05),"#7fd0ff",[-1.55,.88,1.8]),q(Dn(.2,.2,.12,14),"#2a0f2e",[-1.9,.2,1.8],[Math.PI/2,0,0]));for(let[n,s,r]of[[-3,-.2,1.2],[3.1,-.5,1.35],[.5,.9,.8]])i.push(q(Dn(.07,.11,1.4),"#8a5a34",[n,.65*r,s],[0,0,.08],r),q($h(.72,1),"#3fa66a",[n-.05,1.55*r,s],[0,n,0],[r,r*.6,r]));return i}function Bg(){let i=[],t="#c9a7ff";for(let[n,s]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let r=new dr([[1.35,0],[.85,1.2],[.5,2.4],[.24,3.8],[.07,5.4]].map(([a,o])=>new P(n*a,o,s*a)));i.push(q(new bs(r,20,.13,6),t))}i.push(q(we(2.1,.2,2.1),"#fff4e6",[0,1.15,0]),q(we(1.25,.17,1.25),"#fff4e6",[0,2.35,0]),q(we(.45,.2,.45),"#fff4e6",[0,4.6,0]),q(Dn(.03,.07,1.1),t,[0,5.7,0]),q(br(.1),"#ffc857",[0,6.3,0]));for(let n=0;n<9;n++){let s=1.5+n*.36,r=St(.75,.2,n/8);i.push(q(we(r*2,.05,.05),t,[0,s,r]),q(we(r*2,.05,.05),t,[0,s,-r]))}let e=new dn(.95,.07,6,16,Math.PI);i.push(q(e,"#fff4e6",[0,.1,1.2]),q(e,"#fff4e6",[0,.1,-1.2]));for(let[n,s]of[[-2.3,.4],[2.3,.6],[-2.8,-.6],[2.9,-.3]])i.push(q(Dn(.06,.08,.6),"#7a4a2a",[n,.25,s]),q(br(.45),"#5fc98a",[n,.85,s]));return i}function Xd(i){let t=new Ce,e=new ge(34,1,.1,300),n={scene:t,cam:e,target:new P},s=rn(t,"#58c4ff","#ffd3e2","#fff6c9",.6,[.72,.74],.3);sn(t,{hemi:1.75,sky:"#ffffff",ground:"#e0a0c8",dir:2.7,pos:[7,12,12],size:10});let r=9,a=-12.2,o=new ve;o.position.y=a,t.add(o);let c=6,l=Math.PI*2/c,h=Te(21),u=["#7fd18a","#d8e8fb","#8fd6a0","#f0d79a","#b9dc8a","#a6e0b0"].map(he),f=he("#2fa3e6"),d=he("#ffe3a8"),p=new mr(r,18),_=p.attributes.position,m=new Float32Array(_.count*3),g=new P;for(let F=0;F<_.count;F+=3){let O=0,nt=0,et=0;for(let rt=0;rt<3;rt++)O+=_.getX(F+rt)/3,nt+=_.getY(F+rt)/3,et+=_.getZ(F+rt)/3;let tt=(Math.atan2(O,nt)/l+c)%c,dt=Math.round(tt)%c,bt=tt-Math.round(tt),vt=Math.sin(O*1.3+et)*.35+Math.sin(nt*1.7-et*1.4)*.35,K,Mt=dt===0?1.25:dt===2?1.15:dt===4?2.6:99;et>Mt+vt*.6?K=et<Mt+vt*.6+.35?d:f:K=u[dt].clone().lerp(u[(dt+(bt>0?1:c-1))%c],se((Math.abs(bt)-.36)*6)*.5),K=K.clone().multiplyScalar(.95+h()*.09);let G=K.b>K.r*1.6?.985:1;for(let rt=0;rt<3;rt++)m[(F+rt)*3]=K.r,m[(F+rt)*3+1]=K.g,m[(F+rt)*3+2]=K.b}p.setAttribute("color",new Ke(m,3));let v=new Nt(p,hn({flatShading:!0,roughness:.8}));v.receiveShadow=!0,o.add(v);let S=["Cadaqu\xE9s","Andorra","Venezia","Madrid","Tamarit","Par\xEDs"],M=[Dg,Ng,Ug,Fg,Og,Bg],R=hn({roughness:.7,side:Ne}),L=["#ff5f97","#ffffff","#ffc857","#ff5f97","#ff8a3d","#c9a7ff"],x=["#8a1f55","#7f9fd0","#b0641c","#8a1f55","#9a3a12","#6a3fb0"],y=M.map((F,O)=>{let nt=new ve;nt.rotation.z=-O*l,o.add(nt);let et=new ve;et.position.y=r-.22,nt.add(et);let tt=new Nt(ye(F()),R);tt.castShadow=tt.receiveShadow=!0,et.add(tt);let dt=Fe(S[O],{width:Math.min(7.3,S[O].length*1.12),depth:.3,mat:Zt(L[O],{roughness:.35}),side:Zt(x[O])});if(dt.position.set(0,7.6,.6),et.add(dt),O===5){let bt=jl("PR\xD3XIMO DESTINO",{width:4.4,color:"#fff",bg:"#6a3fb0",pad:50,ls:6});bt.position.set(0,9.1,.8),et.add(bt),et.l=bt}return{o:et,m:tt,w:dt}}),A=ye((()=>{let F=[];return Wd(F,0,0,1),F})()),w=Gn(A,hn({roughness:.8}),46);o.add(w);let I=new Ye;for(let F=0;F<46;F++){let O=F%6,nt=(O+.5+(h()-.5)*.42)*l,et=-3+h()*4.2,tt=Math.sqrt(r*r-et*et);I.position.set(Math.sin(nt)*tt,Math.cos(nt)*tt,et),I.quaternion.setFromUnitVectors(new P(0,1,0),I.position.clone().normalize()),I.scale.setScalar(.6+h()*.7),I.updateMatrix(),w.setMatrixAt(F,I.matrix)}let U=ye([[0,0,0,1],[.9,-.1,.1,.75],[-.9,-.12,0,.7],[.4,.45,0,.72],[-.35,.35,.1,.6]].map(F=>q($h(F[3],3),"#fff",F.slice(0,3)))),T=Gn(U,hn({roughness:1,emissive:"#ffffff",emissiveIntensity:.12}),12);T.castShadow=!1,t.add(T);let Q=Array.from({length:12},(F,O)=>({x:h()*26,y:1.5+h()*8,z:O<3?4+h()*2:-7-h()*6,s:.55+h()*.7,v:.5+h()*.7})),B=new Nt(br(1.5,32,24),new nn({color:"#fff2b0"}));B.position.set(4.6,8.4,-14),t.add(B);let V=Vn("#ffe08a",11,.55);V.position.copy(B.position),t.add(V);let z=new Qe,W=F=>F.flat();z.setAttribute("position",new ee(W([[1.2,0,0],[-1,.18,-.95],[-.75,0,-.08],[1.2,0,0],[-.75,0,.08],[-1,.18,.95],[1.2,0,0],[-.75,0,-.08],[-.9,-.42,0],[1.2,0,0],[-.9,-.42,0],[-.75,0,.08]]),3)),z.computeVertexNormals();let H=new Nt(z,new We({color:"#fff",side:Ne,roughness:.7,flatShading:!0}));H.castShadow=!0,t.add(H);let X=46,st=Gn(new xe(.07,8,6),new nn({color:"#fff"}),X,!1);t.add(st);let ht=F=>{let O=F*.62;return[Math.sin(O)*4.1+Math.sin(O*2.3)*.6,3.7+Math.sin(O*1.7+1)*1.5+Math.cos(O*.9)*.6,3.4+Math.cos(O)*2.6]};n.frame=F=>an(e,26,F,10,17);let yt=F=>{let O=se((F-1)/2.3,-1,5),nt=Math.floor(O),et=O-nt;return nt+St(et,mt.io(et),.72)};return n.update=F=>{let O=F*Se,nt=yt(F);o.rotation.z=nt*l+.03*Math.sin(O),o.rotation.x=.05,e.position.set(Math.sin(F*.3)*2.6,1.6+Math.sin(F*.23)*.8,26-mt.io(ft(F,12.2,14))*2),n.target.set(0,-.2,0),y.forEach((bt,vt)=>{let K=vt-nt,Mt=mt.elastic(se(1.25-Math.max(0,K)*2.1)*.999);bt.m.scale.set(1.02,Math.max(.02,St(.12,1,Mt))*1.02,1.02);let G=mt.back(se((.55-Math.abs(K))*3.4),1.8);bt.w.visible=G>.01,bt.w.letters.forEach((rt,at)=>{let ot=mt.back(se((.62-Math.abs(K))*3.6-at*.12),2);rt.scale.setScalar(Math.max(.001,ot)),rt.position.y=rt.home.y+(1-ot)*-.8+.05*Math.sin(O*4+at),rt.rotation.y=(1-ot)*1.5}),bt.o.l&&bt.o.l.scale.setScalar(Math.max(.001,mt.back(ft(F,12.6,13.4))))});for(let bt=0;bt<12;bt++){let vt=Q[bt],K=((vt.x-O*vt.v*1.6)%26+26)%26-13;Kn(T,bt,K,vt.z>0?vt.y*.35-6.5:vt.y,vt.z,0,bt,0,vt.s*(vt.z>0?.6:1))}T.instanceMatrix.needsUpdate=!0;let et=ht(F),tt=ht(F+.08),dt=mt.in3(ft(F,14.4,16.4));et[0]=St(et[0],9,dt),et[1]=St(et[1],-7,dt),et[2]=St(et[2],15,dt),H.position.set(...et),H.lookAt(et[0]+(tt[0]-et[0])*9,et[1]+(tt[1]-et[1])*9,et[2]+(tt[2]-et[2])*9),H.rotateY(-Math.PI/2),H.rotateX(Math.sin(O*2)*.35+(tt[0]-et[0])*2.2),H.scale.setScalar(.95+dt*2.6);for(let bt=0;bt<X;bt++){let vt=Math.floor(F*7)/7-bt/7-.12,K=ht(vt);Kn(st,bt,K[0],K[1],K[2],0,0,0,dt>.05?.001:Math.max(.001,(1-bt/X)*1.1))}st.instanceMatrix.needsUpdate=!0,s.gp.value.set(.72,.74),V.scale.setScalar(11+Ue(F)*1.2),n.shake=0},n}var Qa=new P;function jn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Qa.copy(t),Qa[n]=0,Qa.normalize();let l=.5*a/(a+o),h=1-Qa.angleTo(i)/c;return Math.sign(Qa[e])===1?h*l:o/(a+o)+l+l*(1-h)}var os=class i extends Rn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new P,l=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,_=new P,m=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:_.set(1,0,0),d[v+0]=jn(_,l,"z","y",r,n),d[v+1]=1-jn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[v+0]=1-jn(_,l,"z","y",r,n),d[v+1]=1-jn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[v+0]=1-jn(_,l,"x","z",r,t),d[v+1]=jn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-jn(_,l,"x","z",r,t),d[v+1]=1-jn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-jn(_,l,"x","y",r,t),d[v+1]=1-jn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[v+0]=jn(_,l,"x","y",r,t),d[v+1]=1-jn(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ti=(i,t,e,n=24)=>new gn(i,t,e,n),Tr=(i,t=20,e=14)=>new xe(i,t,e),nc=(i,t,e,n=.12)=>new os(i,t,e,3,n),qd=[()=>{let i=[q(nc(1.55,.62,.85,.28),"#fffaf0",[0,-.2,0]),q(nc(1.75,.32,.95,.15),"#ff8a5c",[0,.2,0],[0,0,0])];for(let t=0;t<4;t++)i.push(q(nc(.07,.335,.97,.03),"#ffd2b8",[-.55+t*.36,.205,0],[0,.35,0]));return ye(i)},()=>{let i=[q(ti(.74,.74,.86,28),"#1c2a24"),q(ti(.64,.64,.9,28),"#fffaf0"),q(ti(.3,.3,.93,18),"#ff7a59",[.06,0,.04]),q(ti(.14,.14,.94,12),"#7fc96a",[-.2,0,-.16])];return ye(i)},()=>{let i=[q(Tr(.92,28,16).clone().scale(1,1,1),"#e9a04a",[0,.12,0],[0,0,0],[1,.62,1]),q(ti(.98,.98,.16,26),"#7fc95a",[0,-.02,0]),q(nc(1.55,.09,1.55,.04),"#ffd23f",[0,-.14,0],[0,.5,0]),q(ti(.93,.93,.26,26),"#6a3520",[0,-.28,0]),q(ti(.95,.95,.08,26),"#ff5a4a",[0,-.44,0]),q(ti(.92,.8,.26,26),"#e9a04a",[0,-.6,0])],t=Te(2);for(let e=0;e<22;e++){let n=t()*6.28,s=Math.sqrt(t())*.68;i.push(q(Tr(.045,6,5),"#fff2d0",[Math.cos(n)*s,.12+.57*Math.sqrt(1-s*s/.85),Math.sin(n)*s],[0,n,0],[1.4,.7,.8]))}return ye(i)},()=>{let i=new Ze;i.moveTo(0,-1),i.lineTo(.62,.55),i.quadraticCurveTo(0,.82,-.62,.55),i.closePath();let t=new Cn(i,{depth:.12,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),e=[q(t,"#ffcf5a",[0,0,-.06]),q(new ze(.14,1.08,6,12),"#d98a3a",[0,.68,0],[0,0,Math.PI/2])];for(let[n,s]of[[-.2,.3],[.22,.22],[.02,-.18],[0,-.58]])e.push(q(ti(.15,.15,.06,16),"#d6402f",[n,s,.12],[Math.PI/2,0,0]));for(let[n,s]of[[.05,.12],[-.12,-.02],[.12,-.38]])e.push(q(Tr(.06,8,6),"#3f9a4f",[n,s,.12],[0,0,n*9],[1.6,.8,.5]));return ye(e)},()=>{let i=new ze(.44,.72,10,22),t=i.attributes.position,e=Te(9);for(let n=0;n<t.count;n++){let s=1+Math.sin(t.getX(n)*23+t.getY(n)*17)*.025+Math.sin(t.getZ(n)*29+t.getY(n)*31)*.025;t.setXYZ(n,t.getX(n)*s,t.getY(n),t.getZ(n)*s)}return i.computeVertexNormals(),ye([q(i,"#d18a34",[0,0,0],[0,0,Math.PI/2])])},()=>{let i=[q(new dn(.58,.33,16,32),"#e0a05a",[0,0,-.03]),q(new dn(.58,.325,16,32),"#ff7fb0",[0,0,.05],[0,0,0],[1.01,1.01,.95])],t=Te(4),e=["#fff","#ffc857","#6fd8ff","#5a1a6a"];for(let n=0;n<40;n++){let s=t()*6.28,r=(t()-.5)*1.7,a=.58+Math.sin(r)*.3;i.push(q(new ze(.02,.07,2,5),e[n%4],[Math.cos(s)*a,Math.sin(s)*a,.05+Math.cos(r)*.31],[t()*3,0,t()*3]))}return ye(i)},()=>{let i=[q(new Jn(.42,1.15,20),"#e0a05a",[0,-.42,0],[Math.PI,0,0]),q(Tr(.46),"#fff0dc",[0,.28,0]),q(Tr(.38),"#ff8fb8",[0,.72,0],[0,0,0],[1,.9,1]),q(Tr(.1),"#e0263f",[0,1.06,0])];return ye(i)},()=>{let i=[q(ti(.86,.86,.36,36),"#f4b83c"),q(ti(.8,.8,.385,36),"#ffd36a")],t=Te(8);for(let e=0;e<9;e++){let n=t()*6.28,s=Math.sqrt(t())*.62;i.push(q(ti(.13,.13,.4,10),"#c98524",[Math.cos(n)*s,0,Math.sin(n)*s],[0,0,0],[1,1,.7]))}return ye(i)}];var ic=60,ls=78,cs=-7.6,Yd=4.75,Zd=1.5;function zg(i){let t=Math.ceil(17*Se*ic),e=new Float32Array(t*ls*7),n=[];for(let l=0;l<ls;l++){let h=l/ls,u=i()-.5;n.push({t0:(4+Math.pow(h,1.25)*7.2)*Se,x:u*.9,y:cs+1.9,z:(i()-.5)*.8,vx:u*(7+9*i()),vy:17+i()*9.5,vz:(i()-.5)*3,r:.62+i()*.26,q:new He().setFromEuler(new en(i()*6,i()*6,i()*6)),w:new P(i()-.5,i()-.5,i()-.5).multiplyScalar(14),k:l%8})}let s=4,r=1/ic/s,a=new He,o=new P,c=14.1*Se;for(let l=0;l<t;l++){let h=l/ic;for(let u=0;u<s;u++){let f=h+u*r,d=f>c;for(let p of n)f<p.t0||(p.vy+=(d?34+p.r*22:-26)*r,p.vx*=1-.25*r,p.vz*=1-.25*r,p.x+=p.vx*r,p.y+=p.vy*r,p.z+=p.vz*r,p.on=0);for(let p=0;p<ls;p++){let _=n[p];if(!(f<_.t0+.62))for(let m=p+1;m<ls;m++){let g=n[m];if(f<g.t0+.62)continue;let v=g.x-_.x,S=g.y-_.y,M=g.z-_.z,R=(_.r+g.r)*.93,L=v*v+S*S+M*M;if(L<R*R&&L>1e-6){let x=Math.sqrt(L),y=[v/x,S/x,M/x],A=(R-x)*.42;_.x-=y[0]*A,_.y-=y[1]*A,_.z-=y[2]*A,g.x+=y[0]*A,g.y+=y[1]*A,g.z+=y[2]*A;let w=(g.vx-_.vx)*y[0]+(g.vy-_.vy)*y[1]+(g.vz-_.vz)*y[2];if(w<0){let U=-(w<-2?1.28:1)*w*.5;_.vx-=U*y[0],_.vy-=U*y[1],_.vz-=U*y[2],g.vx+=U*y[0],g.vy+=U*y[1],g.vz+=U*y[2]}let I=1-2.2*r;_.vx*=I,_.vz*=I,g.vx*=I,g.vz*=I,_.on=g.on=1}}}for(let p of n){if(f<p.t0)continue;if(!d&&p.y<cs+p.r&&(p.y=cs+p.r,p.vy<0&&(p.vy*=p.vy<-2?-.42:0),p.vx*=1-3*r,p.vz*=1-3*r,p.on=1),Math.abs(p.x)>Yd-p.r&&(p.x=Math.sign(p.x)*(Yd-p.r),p.vx*=-.5),Math.abs(p.z)>Zd&&(p.z=Math.sign(p.z)*Zd,p.vz*=-.4),p.on){let m=Math.min(1,16*r);p.w.x+=(p.vz/p.r-p.w.x)*m,p.w.z+=(-p.vx/p.r-p.w.z)*m,p.w.y*=1-m}let _=p.w.length();_>.02&&(a.setFromAxisAngle(o.copy(p.w).divideScalar(_),_*r),p.q.premultiply(a))}}n.forEach((u,f)=>{let d=(l*ls+f)*7;e[d]=u.x,e[d+1]=u.y,e[d+2]=u.z,e[d+3]=u.q.x,e[d+4]=u.q.y,e[d+5]=u.q.z,e[d+6]=u.q.w})}return{P:e,B:n,T:t}}function Jd(i){let t=new Ce,e=new ge(34,1,.1,200),n={scene:t,cam:e,target:new P},s=rn(t,"#ffcf4a","#ff9a3d","#fff0b0",.5,[.5,.4],.5);sn(t,{hemi:1.4,sky:"#fff8e6",ground:"#ff9a5a",dir:2.6,pos:[-6,14,13],size:11});let r=new Nt(new Pe(60,60),new ki({color:"#8a3a00",opacity:.24}));r.position.z=-3.4,r.receiveShadow=!0,t.add(r);let a=new Nt(new Pe(60,20),Zt("#ff8a3d",{roughness:.8}));a.rotation.x=-Math.PI/2,a.position.set(0,cs,6),a.receiveShadow=!0,t.add(a);let o=new We({color:"#f2ecff",metalness:1,roughness:.16,envMapIntensity:1.5});t.environment=i.env,t.environmentIntensity=.3;let c=new Nt(new Es([[0,0],[2.2,0],[2.5,.1],[3.5,.42],[3.55,.5],[3.4,.5],[2.4,.2],[0,.16]].map(A=>new pt(...A)),64),Zt("#efe4e8",{roughness:.3}));c.position.y=cs,c.castShadow=c.receiveShadow=!0,t.add(c);let l=new ve,h=new Nt(new xe(2.7,48,24,0,6.2832,0,Math.PI/2),o);h.castShadow=!0,h.scale.y=.95,o.side=Ne;let u=new Nt(new dn(2.72,.12,12,64),o);u.rotation.x=Math.PI/2;let f=new Nt(new xe(.34,20,14),Zt("#ffc857",{metalness:1,roughness:.2,envMapIntensity:1.6}));f.position.y=2.85,l.add(h,u,f),t.add(l);let d=zg(Te(31)),p=qd.map((A,w)=>{let I=d.B.map((T,Q)=>T.k===w?Q:-1).filter(T=>T>=0),U=Gn(A(),hn({roughness:w===5||w===0?.3:.6}),I.length);return t.add(U),{m:U,idx:I}}),_=Fe("Top",{width:4.6,depth:.34,mat:Zt("#ff3f7f",{roughness:.35}),side:Zt("#8a1040")}),m=Fe("restaurantes",{width:9.2,depth:.34,mat:Zt("#fff4e6",{roughness:.35}),side:Zt("#c24a12")});_.position.set(0,5.7,-1.2),m.position.set(0,3.6,-1),t.add(_,m);let g=Wn(90,{additive:!1}),v=Te(4),S=Array.from({length:90},()=>[v()*6.28,2+v()*9,v(),v()]);for(let A=0;A<90;A++)g.setC(A,he(A%2?"#fff":"#fff0c0"));t.add(g),n.frame=A=>an(e,24,A,10,17.4);let M=new He,R=new He,L=new de,x=new P,y=new P;return n.update=A=>{let w=Math.max(0,A*Se),I=mt.io(ft(A,0,3.2));e.position.set(Math.sin(A*.3)*1.8,St(-3.2,.6,mt.io(ft(A,3.7,5.2))),St(17,24,mt.io(ft(A,3.6,5)))),n.target.set(0,St(-5.4,-.4,mt.io(ft(A,3.6,5))),0);let U=A<4?Math.exp(-(A%1)*5)*(A>=1?1:0)*Math.min(3,Math.floor(A))/3:0,T=Math.floor(A)%2?1:-1,Q=(A-4)*Se;Q<0?(l.position.set(0,cs+.42+Math.abs(Math.sin(U*3.1))*.55*U,0),l.rotation.set(0,A*.2,T*U*.2*Math.cos(A%1*18))):(l.position.set(Q*4.2,cs+.42+24*Q-12*Q*Q,Q*6),l.rotation.set(Q*4,.8,-Q*5)),l.visible=Q<1.9,l.scale.set(1+U*.05,1-U*.07,1+U*.05);let B=Math.min(d.T-2,w*ic),V=Math.floor(B),z=B-V;for(let H of p)H.idx.forEach((X,st)=>{let ht=d.B[X];if(w<ht.t0)L.makeScale(0,0,0);else{let yt=(V*ls+X)*7,F=yt+ls*7,O=d.P;x.set(St(O[yt],O[F],z),St(O[yt+1],O[F+1],z),St(O[yt+2],O[F+2],z)),M.set(O[yt+3],O[yt+4],O[yt+5],O[yt+6]),R.set(O[F+3],O[F+4],O[F+5],O[F+6]),M.slerp(R,z),y.setScalar(ht.r*1.12*mt.back(se((w-ht.t0)*6))),L.compose(x,M,y)}H.m.setMatrixAt(st,L)}),H.m.instanceMatrix.needsUpdate=!0;let W=mt.in3(ft(A,14.2,16));[[_,4.3],[m,4.8]].forEach(([H,X],st)=>H.letters.forEach((ht,yt)=>{let F=mt.elastic(ft(A,X+yt*.09,X+2.4+yt*.09));ht.visible=A>X+yt*.09,ht.scale.setScalar(Math.max(.001,F)),ht.position.set(ht.home.x,ht.home.y+Math.sin(A*Math.PI*.5+yt*.6)*.06+W*(4+yt%3)*2,0),ht.rotation.z=(1-F)*(yt%2?.8:-.8)+Math.sin(A*1.57+yt)*.05+W*(yt%2?1:-1)}));for(let H=0;H<90;H++){let X=S[H],st=se(Q/1.1),ht=mt.out3(st)*X[1];g.setP(H,Math.cos(X[0])*ht,cs+2+Math.abs(Math.sin(X[0]))*ht*1.2,X[2]*3,Q>0?(1-st)*(.5+X[3]*1.3):0)}g.flush(),s.rays.value=.16*ft(A,4,4.6),s.rt.value=A*.12,s.gp.value.y=.35,n.shake=U*.1+(Q>0?.45*Math.exp(-Q*4.5):0)},n}var Un=(i,t,e,n=.06)=>new os(i,t,e,3,n),Nn=(i,t,e,n=24)=>new gn(i,t,e,n),Hg=i=>new xe(i,20,14),kg=[()=>ye([q(Un(1,1.7,1),"#ffffff",[0,.85,0]),q(Un(1.02,.6,1.02),"#3f8cff",[0,.62,0]),q(new gn(.02,.72,.5,4),"#fff",[0,1.92,0],[0,.785,0]),q(Un(1,.24,.08),"#3f8cff",[0,2.2,0])]),()=>ye([q(new ze(.34,2.3,8,18),"#dc9a4e",[0,.36,0],[0,.3,Math.PI/2]),...[-.8,-.3,.2,.7].map(i=>q(new ze(.05,.36,4,8),"#ffe0a8",[i,.68,-i*.3],[1.2,0,.7]))]),()=>ye([q(Un(2,.26,2),"#ff5f5f",[0,.14,0]),q(Nn(.72,.72,.05,30),"#ffd36a",[0,.29,0]),...[[.2,.2],[-.3,.1],[0,-.35],[.4,-.2]].map(i=>q(Nn(.13,.13,.06,14),"#c23a2a",[i[0],.31,i[1]]))]),()=>ye([q(Nn(.6,.6,1.3,28),"#ffc857",[0,.65,0]),q(Nn(.61,.61,.7,28),"#ff5f97",[0,.65,0]),q(Nn(.56,.62,.06,28),"#e6e0ee",[0,1.32,0])]),()=>ye([q(new dn(.95,.28,12,22,2.2),"#ffd83f",[0,-.3,0],[0,0,.48]),q(new dn(.95,.27,12,22,2.1),"#ffc91f",[.05,-.32,.35],[.1,0,.55]),q(Nn(.08,.1,.25,8),"#6a4a1a",[-.86,.18,0],[0,0,.5])]),()=>ye([q(Nn(.62,.5,1,28),"#8a4ad6",[0,.5,0]),q(Nn(.66,.66,.14,28),"#fff",[0,1.05,0]),q(Hg(.5),"#ffb3cf",[0,1.05,0],[0,0,0],[1,.8,1])]),()=>ye([q(Nn(.42,.42,1.4,24),"#2fae6a",[0,.7,0]),q(Nn(.16,.42,.4,24),"#2fae6a",[0,1.6,0]),q(Nn(.17,.17,.3,16),"#ffc857",[0,1.9,0]),q(Nn(.43,.43,.5,24),"#fff4e6",[0,.7,0])])];function Gg(){let[e,n]=ke(760,1720);n.fillStyle="#fffdf8",n.fillRect(0,0,760,1720),n.fillStyle="#2a1a30",n.textBaseline="middle";let s=(u,f=700)=>n.font=`${f} ${u}px "Space Mono"`,r=110,a=(u,f,d)=>{s(f),n.textAlign="center",n.fillText(u,760/2,r),r+=d};n.font="900 88px Fraunces",n.textAlign="center",n.fillText("S\xFAper Nosotros",760/2,r),r+=92,a("AQU\xCD SOLO VEN\xCDAMOS A POR LECHE",30,60);let o=()=>{s(34),n.textAlign="center",n.fillText("- - - - - - - - - - - - - - -",760/2,r),r+=66};o();let c=(u,f,d)=>{s(40),n.textAlign="left",n.fillText(u+" "+f,46,r),n.textAlign="right",n.fillText(d,714,r),r+=78};c("1","Leche","s\xED"),c("1","Pan (ya mordido)","ups"),c("3","Pizza \xABpor si acaso\xBB","x3"),c("1","Lata misteriosa","???"),c("5","Pl\xE1tanos","bien"),c("1","Helado (urgente)","!!"),c("1","Aceite","oro"),o(),c("","\xAB\xBFFalta algo?\xBB","siempre"),c("","Listas olvidadas","todas"),o(),s(52),n.textAlign="left",n.fillText("TOTAL",46,r+10),n.font="900 78px Fraunces",n.textAlign="right",n.fillText("t\xFA y yo",714,r+8),r+=112,o(),a("CAMBIOS Y DEVOLUCIONES:",34,48),a("NO SE ADMITEN",34,86);let l=Te(6),h=110;for(;h<650;){let u=3+(l()*4|0)*3;n.fillRect(h,r-20,u,150),h+=u+4+(l()*3|0)*3}r+=172,a("0812 2025 \xB7 GRACIAS POR VENIR",30,60),n.globalCompositeOperation="destination-out";for(let u=0;u<=760;u+=38)for(let[f,d]of[[0,1],[1720,-1]])n.beginPath(),n.moveTo(u-19,f),n.lineTo(u,f+22*d),n.lineTo(u+19,f),n.fill();return{t:un(e),r:1720/760}}function $d(i){let t=new Ce,e=new ge(36,1,.1,200),n={scene:t,cam:e,target:new P},s=rn(t,"#bff2d6","#3fc88f","#ffffff",.35,[.5,.62],.45);t.environment=i.env,t.environmentIntensity=.25,sn(t,{hemi:1.65,sky:"#fff",ground:"#7fd0a8",dir:2.5,pos:[5,13,11],size:12});let r=new ve;t.add(r);let a=new Nt(ye([q(Un(26,3.4,4.6,.2),"#fff4e6",[0,-2.05,0]),q(Un(26.1,.5,4.7,.1),"#ff5f97",[0,-1.2,0]),q(Un(26,.24,.3,.08),"#e6dfee",[0,.1,2.2]),q(Un(26,.24,.3,.08),"#e6dfee",[0,.1,-2.2])]),hn({roughness:.45}));a.receiveShadow=a.castShadow=!0,r.add(a);let[o,c]=ke(256,64);c.fillStyle="#35263f",c.fillRect(0,0,256,64),c.fillStyle="#43324e";for(let T=0;T<8;T++)c.fillRect(T*32,0,14,64);let l=un(o,{wrapS:nr});l.repeat.set(10,1);let h=new Nt(new Pe(26,4.1),new We({map:l,roughness:.85}));h.rotation.x=-Math.PI/2,h.position.y=.02,h.receiveShadow=!0,r.add(h);let u=new Nt(ye([q(Un(.9,5.6,.6,.2),"#5a1a6a",[0,2.2,-2.9]),q(Un(2.3,1.15,3.3,.3),"#5a1a6a",[0,4.75,-1.3]),q(Un(1.7,.5,.1,.06),"#2a0f2e",[0,4.8,.36]),q(Un(1.5,.12,1.6,.05),"#ffc857",[0,4.14,-.7])]),hn({roughness:.35}));u.castShadow=!0,r.add(u);let f=new Nt(new Pe(1.45,.3),new nn({color:"#3fe08f"}));f.position.set(0,4.8,.43),r.add(f);let d=new Ze;d.moveTo(-.2,4.1),d.lineTo(.2,4.1),d.lineTo(1.75,.05),d.lineTo(-1.75,.05),d.closePath();let p=new Nt(new pi(d),new Ie({transparent:!0,depthWrite:!1,side:Ne,blending:Ci,uniforms:{o:{value:.5},c:{value:he("#ff1f45")}},vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float o;uniform vec3 c;void main(){float y=u.y/4.1,w=mix(1.75,.2,y),k=abs(u.x)/w;float l=.16+.5*pow(k,8.)+.9*smoothstep(.05,.0,y-.012)+.25*y;gl_FragColor=vec4(c,l*o*.75);
#include <colorspace_fragment>
}`}));p.position.z=.2,r.add(p);let _=Fe("Solo leche",{width:7.2,depth:.34,mat:Zt("#ff3f7f",{roughness:.35}),side:Zt("#8a1040")});_.position.set(0,7.3,-1),r.add(_);let m=Vn("#ff3a5a",5,0);m.position.set(0,.4,0),r.add(m);let g=hn({roughness:.4}),v=kg.map((T,Q)=>{let B=new Nt(T(),g);return B.castShadow=B.receiveShadow=!0,r.add(B),B}),S=new ve;S.position.set(0,-1.2,5.2),t.add(S);let M=new Nt(ye([q(Un(8.8,3,3,.4),"#5a1a6a",[0,-1.6,0]),q(Un(7.9,.24,.7,.1),"#2a0f2e",[0,-.08,0]),q(Nn(.22,.22,.12,18),"#ffc857",[3.5,-1.2,1.52],[Math.PI/2,0,0]),q(Nn(.22,.22,.12,18),"#3fe08f",[2.8,-1.2,1.52],[Math.PI/2,0,0])]),hn({roughness:.35}));M.castShadow=M.receiveShadow=!0,S.add(M);let R=Gg(),L=7.3,x=L*R.r,y=110,A=new Pe(L,x,1,y),w=A.attributes.position,I=new Nt(A,new We({map:R.t,side:Ne,roughness:.9,alphaTest:.5}));I.castShadow=!0,I.receiveShadow=!0,I.frustumCulled=!1,S.add(I),n.frame=T=>{n.h=an(e,24,T,10,17)},n.h=17;let U=T=>{let Q=Math.floor(T),B=T-Q;return Q+mt.io(se(B/.72))};return n.update=T=>{let Q=T*Se,B=U(Math.min(T,9))-1,V=mt.io(ft(T,7.2,9.2));e.position.set(St(St(-3.6,3.6,mt.ios(ft(T,0,8))),.4,V),St(7,4,V)+mt.io(ft(T,9,13.4))*2.3,St(20,29,V)),n.target.set(0,St(2.1,1.5,V)+mt.io(ft(T,9,13.4))*3,St(0,5,V)),l.offset.x=-(B*3.7)/2.6%1,v.forEach((F,O)=>{let nt=O-B,et=-nt*3.7;F.position.set(et,.03+Math.max(0,Math.sin(se(1-Math.abs(nt)*2.2)*Math.PI/2))*.15,0),F.rotation.y=O*1.1+nt*.35,F.visible=Math.abs(et)<13;let tt=T-Math.floor(T)<.4?Math.sin(T%1*2.5*Math.PI)*.05:0;F.scale.set(1.12+tt,1.12-tt,1.12+tt)});let z=T>=1&&T<8?Ue(T,6):0;p.material.uniforms.o.value=.45+z*1.6,m.material.opacity=z,f.material.color.set(z>.25?"#ffffff":"#3fe08f"),_.letters.forEach((F,O)=>{let nt=mt.elastic(ft(T,.3+O*.09,2.4+O*.09)),et=mt.in3(ft(T,7+O*.05,8.2+O*.05)),tt=T>2?Math.sin(T*Math.PI*2+O)*.05*Math.min(1,(T-2)/3):0;F.visible=T>.3+O*.09&&et<1,F.scale.setScalar(Math.max(.001,nt)),F.position.set(F.home.x,F.home.y+et*7+tt,0),F.rotation.z=(1-nt)*.8+tt*1.6+et*(O%2?1:-1)}),m.scale.setScalar(3+z*6),r.position.y=-6*mt.io(ft(T,8,10))*.5,r.position.z=-6*V,S.position.y=St(-13,-5.4,mt.back(ft(T,7.4,9),1.2));let W=ft(T,8.6,13.2)*26,H=Math.floor(W),X=se((H+mt.out3(se((W-H)*1.7)))/26)*x,st=mt.in3(ft(T,14.6,16));for(let F=0;F<=y;F++){let O=F/y*x,nt=X-O,et=0,tt=0;if(nt<=0)et=-.4,tt=0;else{let dt=se(1.25-O/3.2)*St(1,.18,ft(T,11,14)),bt=se(nt/2);et=nt-dt*bt*1.1*se(1-O/3.4)**1.5,tt=dt*bt*2.2*se(1-O/3.6)**2+Math.sin(nt*.55+Q*2.2)*.12*se(nt/4)+nt*nt*.006}for(let dt=0;dt<2;dt++)w.setY(F*2+dt,et),w.setZ(F*2+dt,tt)}w.needsUpdate=!0,A.computeVertexNormals();let ht=T>8.6&&T<13.2?Math.sin(T*80)*.03:0;M.position.x=ht,I.position.set(ht,st*2,st*5),I.rotation.z=Math.sin(T*7)*0+st*.25,I.rotation.x=-st*.5;let yt=mt.back(ft(T,13,13.5),3);n.shake=.05*z+(T>13.2?.22*Math.exp(-(T-13.2)*3.5):0)+(ht?.025:0)},n}function Kd(i){let t=new Ce,e=new ge(36,1,.1,200),n={scene:t,cam:e,target:new P},s=rn(t,"#232a55","#5b4a86","#fff",0,[.5,.72],.6),r=he("#1f2550"),a=he("#5b4a86"),o=he("#5cc8ff"),c=he("#ffe0ec"),l=sn(t,{hemi:1.1,sky:"#c0c8ff",ground:"#6a4a9a",dir:1.4,pos:[-5,13,12],size:12}),h=new Nt(new gn(9,9,1,64),Zt("#7a62b0",{roughness:.8}));h.position.y=-7.6,h.receiveShadow=!0,h.scale.z=.6,t.add(h);let u=he("#6a58a0"),f=he("#8fdc9a"),d=new ve;t.add(d);let p=Te(12),_=new We({color:"#8d92c4",roughness:.95}),m=ye([[0,0,0,1.5],[1.6,-.2,0,1.15],[-1.6,-.25,0,1.2],[2.7,-.55,0,.78],[-2.75,-.55,0,.8],[.75,.95,-.2,1.15],[-.8,.85,-.2,1.2],[0,-.5,.4,1.2],[1.1,-.65,.3,.95],[-1.1,-.65,.3,.95]].map(K=>q(new xe(K[3],28,20),"#fff",K.slice(0,3)))),g=new Nt(m,_);g.castShadow=!0,g.receiveShadow=!0,d.add(g);let v=Zt("#2a0f2e",{roughness:.3}),S=new ve;S.position.set(0,-.25,1.55),d.add(S);let M=[1,-1].map(K=>{let Mt=new Nt(new xe(.17,18,14),v);Mt.position.set(K*.62,.12,.12),S.add(Mt);let G=new Nt(new xe(.055,10,8),new nn({color:"#fff"}));return G.position.set(.05,.06,.14),Mt.add(G),Mt}),R=[1,-1].map(K=>{let Mt=new Nt(new ze(.065,.5,6,10),v);Mt.rotation.z=Math.PI/2;let G=new ve;return G.position.set(K*.62,.48,.15),G.add(Mt),G.k=K,S.add(G),G}),L=new Nt(new dn(.3,.06,10,24,Math.PI),v);L.position.set(0,-.35,.18),S.add(L);let x=[1,-1].map(K=>{let Mt=new Nt(new $i(.2,20),new nn({color:"#ff7fa8",transparent:!0,opacity:0,depthWrite:!1}));return Mt.position.set(K*1.02,-.18,.1),Mt.rotation.y=K*.5,S.add(Mt),Mt}),y=260,A=Gn(new ze(.028,.6,2,5),new nn({color:"#aebcff",transparent:!0,opacity:.6}),y,!1);t.add(A);let w=Array.from({length:y},()=>[(p()-.5)*15,p(),(p()-.5)*9,.8+p()*.6]),I=K=>{let Mt=Te(K),G=[[0,0]];for(let $=1;$<=7;$++)G.push([(Mt()-.5)*1.9,-$*1.25]);let rt=new Ze,at=$=>.34*(1-$/8);G.forEach(($,At)=>At?rt.lineTo($[0]-at(At),$[1]):rt.moveTo($[0]-at(At),$[1]));for(let $=7;$>=0;$--)rt.lineTo(G[$][0]+at($),G[$][1]);let ot=new Nt(new pi(rt),new nn({color:"#fff6c0",transparent:!0,side:Ne}));return t.add(ot),ot},U=[I(3),I(8),I(5)],T=Vn("#d0d8ff",22,0);T.position.set(0,3,-3),t.add(T);let Q=[7,5.2,3.4],B=[-3.15,0,3.15],V=[["\xBFQu\xE9","cenamos?"],["\xAB5 minutos","y salgo\xBB"],["La","manta"]],z=["1.\xBA","2.\xBA","3.\xBA"],W=["#ff4f6f","#ff8a3d","#ffc857"],H=[2,4,6],X=Q.map((K,Mt)=>{let G=new ve,rt=new Nt(new os(2.8,K,2.2,5,.22),Zt(W[Mt],{roughness:.4}));rt.position.y=K/2,rt.castShadow=rt.receiveShadow=!0,G.add(rt);let[at,ot]=ke(512,512);ot.fillStyle="#2a0f2e",ot.textAlign="center",ot.textBaseline="middle",ot.font="900 190px Fraunces",ot.fillText(z[Mt],256,120),ot.font="800 82px Manrope",V[Mt].forEach((At,Rt)=>{let qt=82;ot.font=`800 ${qt}px Manrope`;let Lt=ot.measureText(At).width;Lt>470&&(ot.font=`800 ${qt*470/Lt}px Manrope`),ot.fillText(At,256,290+Rt*96)});let $=new Nt(new Pe(2.5,2.5),new nn({map:un(at),transparent:!0}));return $.position.set(0,K-1.45,1.115),G.add($),G.position.set(B[Mt],-7.1,.4),t.add(G),G.h=K,G}),st=Wn(120,{additive:!1});t.add(st);let ht=Array.from({length:120},(K,Mt)=>[p()*6.28,p(),p(),Mt%3]);for(let K=0;K<120;K++)st.setC(K,he("#cbb8ee"));let yt=new ve,F=new Nt(ye(Array.from({length:12},(K,Mt)=>{let G=Mt/12*6.283;return q(new Jn(.42,1.3,4),"#ffb02e",[Math.cos(G)*2.75,Math.sin(G)*2.75,0],[0,0,G-Math.PI/2],[1,1,.4])})),hn({roughness:.5,emissive:"#ff9a1f",emissiveIntensity:.35})),O=new Nt(new xe(1.95,40,28),Zt("#ffd23f",{roughness:.5,emissive:"#ffb01f",emissiveIntensity:.45}));yt.add(F,O),t.add(yt);let nt=["#ff5f6f","#ff9a3d","#ffd84f","#5fd68a","#4fb8ff","#a07fff"].map((K,Mt)=>{let G=new Nt(new dn(6.1-Mt*.42,.215,12,90,Math.PI),Zt(K,{roughness:.5}));return G.position.set(0,-7,-4.4),G.scale.set(1,1.62,1),t.add(G),G.n=G.geometry.index.count,G}),et=Fe("Enfados",{width:7.4,depth:.32,mat:Zt("#ffffff",{roughness:.4}),side:Zt("#6a5aa8")}),tt=Fe("\xA1Resueltos!",{width:9,depth:.32,mat:Zt("#ff3f7f",{roughness:.35}),side:Zt("#8a1040")});et.position.set(0,7,-.4),tt.position.set(0,7,-.4),t.add(et,tt);let dt=as(14,i.wing,{irid:.5,lum:1.1,detail:5});t.add(dt);let bt=Array.from({length:14},()=>[p()*6.28,2+p()*3.4,p(),.5+p()*.5]);n.frame=K=>an(e,25,K,10.2,17.6);let vt=new Xt;return n.update=K=>{let Mt=K*Se,G=mt.io(ft(K,8.2,10)),rt=0,at=0;U.forEach((Lt,Bt)=>{let D=K-H[Bt];Lt.visible=D>-.02&&D<.7,Lt.position.set(B[Bt]*.9,3.4,-.9),Lt.scale.set(Bt%2?-1:1,1.06,1),Lt.material.opacity=D<.24?1:Math.sin(D*60)>-.2?.95:.25,D>=0&&(at+=Math.exp(-D*4.5)*(.7+.3*Math.sin(D*50)),rt+=.5*Math.exp(-D*3.2))}),K<1&&(at+=Math.exp(-Math.abs(K-.4)*7)*.5),vt.copy(r).lerp(o,G),s.a.value.copy(vt).lerp(new Xt("#aab4ff"),at*.5),vt.copy(a).lerp(c,G),s.b.value.copy(vt).lerp(new Xt("#e0dcff"),at*.5),s.g.value.set("#fff3b0"),s.ga.value=G*.55,s.gp.value.set(.62,.74),s.rays.value=G*.14,s.rt.value=Mt*.25,l.h.intensity=St(1.05,2.1,G)+at*1.3,l.d.intensity=St(1.2,2.5,G)+at*2,h.material.color.copy(u).lerp(f,G),T.material.opacity=at*.7,e.position.set(Math.sin(K*.35)*1.8,St(-1,1.2,mt.io(ft(K,0,3))),25),n.target.set(0,0,0),X.forEach((Lt,Bt)=>{let D=K-H[Bt],ue=D<0?St(22,0,mt.in2(se(1+D/.55))):0;Lt.visible=D>-.6;let re=D>=0?Math.exp(-D*4)*Math.cos(D*13)*.2:-.08;Lt.position.y=-7.1+ue+G*Math.max(0,Math.sin(K*Math.PI-Bt*.5))*.28*(1-ft(K,14.5,15.5)),Lt.scale.set(1+re*.6,1-re,1+re*.6);let be=mt.in3(ft(K,14.3+Bt*.2,15.8+Bt*.2));Lt.position.y-=be*11});for(let Lt=0;Lt<120;Lt++){let Bt=ht[Lt],D=K-H[Bt[3]],ue=se(D/1.5);st.setP(Lt,B[Bt[3]]+Math.cos(Bt[0])*(1.4+mt.out3(ue)*2.2),-6.9+Bt[1]*mt.out3(ue)*1.5,1+Math.sin(Bt[0])*(1+mt.out3(ue)*1.6),D>0?(1-ue)*(.5+Bt[2]*.7):0)}st.flush();let ot=1-G,$=Math.sin(Mt*1.1)*.35;d.position.set($+St(0,-1.4,G),St(9,3.7,mt.back(ft(K,-.5,1),1.2))-0+Math.sin(Mt*2)*.12-at*.25-St(0,.35,G),-.9),d.scale.set(1.12+at*.05,1.12-at*.07+Math.sin(Mt*4)*.012,1.12),d.rotation.z=Math.sin(Mt*1.4)*.04,_.color.set("#7f86bd").lerp(vt.set("#ffffff"),G),R.forEach(Lt=>{Lt.rotation.z=Lt.k*St(.42,-.22,G),Lt.position.y=St(.42,.56,G)+at*.05}),L.rotation.z=St(0,Math.PI,mt.io(ft(K,8.6,9.4))),L.position.y=St(-.52,-.25,G),L.scale.setScalar(St(1,1.15,G)),x.forEach(Lt=>Lt.material.opacity=G*.75);let At=K%3.1<.12?.1:1;M.forEach(Lt=>Lt.scale.y=At*St(.85,1.1,G));let Rt=1-ft(K,8,9.2);if(A.visible=Rt>0,Rt>0){for(let Lt=0;Lt<y;Lt++){let Bt=w[Lt],D=((Bt[1]*17-Mt*19*Bt[3])%17+17)%17-7;Kn(A,Lt,Bt[0]+(D+7)*.12,D+.3,Bt[2]-1,0,0,-.12,D<St(-8,11,Rt)||Rt===1?1:.001)}A.instanceMatrix.needsUpdate=!0}let qt=mt.back(ft(K,8.4,10.2),1.3);yt.position.set(2.7,St(-4,5.1,qt)-.4,-3.2),yt.scale.setScalar(Math.max(.001,qt*1.05)),F.rotation.z=Mt*.9,F.scale.setScalar(1+.1*Ue(K,4)),yt.visible=K>8.3,nt.forEach((Lt,Bt)=>{let D=mt.io(ft(K,9+Bt*.14,11+Bt*.14));Lt.visible=D>0,Lt.geometry.setDrawRange(0,Math.floor(Lt.n*1)),Lt.rotation.z=Math.PI*(1-D)*1.02,Lt.position.y=-7-(1-D)*1.5-mt.in3(ft(K,14.6,16))*12}),et.letters.forEach((Lt,Bt)=>{let D=mt.back(ft(K,.5+Bt*.09,1.4+Bt*.09),2),ue=mt.in2(ft(K,8+Bt*.05,8.9+Bt*.05));Lt.visible=D>0&&ue<1,Lt.scale.setScalar(Math.max(.001,D)),Lt.position.set(Lt.home.x+Math.sin(K*40+Bt*2)*at*.05,Lt.home.y-ue*6,0),Lt.rotation.z=Math.sin(K*33+Bt)*at*.16+ue*(Bt%2?2:-2)}),tt.letters.forEach((Lt,Bt)=>{let D=mt.elastic(ft(K,9.6+Bt*.08,11.8+Bt*.08)),ue=mt.in3(ft(K,14.5+Bt*.03,15.8));Lt.visible=K>9.6+Bt*.08,Lt.scale.setScalar(Math.max(.001,D)),Lt.position.set(Lt.home.x,Lt.home.y+Math.sin(K*Math.PI+Bt*.6)*.05+ue*5,0),Lt.rotation.z=(1-D)*.8}),dt.visible=K>9,dt.u.t.value=Mt,bt.forEach((Lt,Bt)=>{let D=mt.out3(ft(K,9.4+Bt*.12,12+Bt*.12)),ue=Lt[0]+Mt*(.5+Lt[2]*.5);Kn(dt,Bt,Math.cos(ue)*Lt[1]*1.2*D+d.position.x*(1-D),St(3,-2.5+Lt[2]*8+Math.sin(ue*2)*.6,D),2+Math.sin(ue)*2,-.7,0,-Math.sin(ue)*.6,(.55+Lt[3]*.5)*Math.min(1,D*3)+.001)}),dt.touch(),n.shake=rt},n}var Le=720,_n=1080,Vg=54;function jd(i,t){i.save(),i.beginPath(),i.roundRect(0,0,Le,_n,Vg),i.clip(),i.fillStyle=t,i.fillRect(0,0,Le,_n)}function Wg(i){let[t,e]=ke(Le,_n),[n,s]=ke(Le,_n);jd(e,"#2a0f3a");let r=e.createLinearGradient(0,0,Le,_n);r.addColorStop(0,"#5a1f7a"),r.addColorStop(.5,"#c22f7a"),r.addColorStop(1,"#ff8a5a"),e.fillStyle=r,e.fillRect(0,0,Le,_n),e.save(),e.translate(Le/2,440);for(let l=0;l<36;l++)e.rotate(Math.PI/18),e.fillStyle=l%2?"rgba(255,220,150,.22)":"rgba(255,255,255,.05)",e.beginPath(),e.moveTo(0,0),e.lineTo(-48,-900),e.lineTo(48,-900),e.fill();e.restore();let a=i.image;e.save(),e.translate(Le/2,150),e.shadowColor="rgba(30,0,40,.55)",e.shadowBlur=40,e.shadowOffsetY=20,e.drawImage(a,0,0,300,560),e.scale(-1,1),e.drawImage(a,0,0,300,560),e.restore(),e.fillStyle="#2a0f2e",e.beginPath(),e.ellipse(Le/2,470,14,112,0,0,7),e.fill(),e.beginPath(),e.arc(Le/2,352,24,0,7),e.fill(),e.lineWidth=6,e.strokeStyle="#2a0f2e",e.lineCap="round";for(let l of[1,-1])e.beginPath(),e.moveTo(Le/2+l*8,336),e.quadraticCurveTo(Le/2+l*20,250,Le/2+l*92,205),e.stroke(),e.beginPath(),e.arc(Le/2+l*92,205,9,0,7),e.fill();let o=(l,h)=>{l.strokeStyle=h,l.lineWidth=10,l.beginPath(),l.roundRect(30,30,Le-60,_n-60,34),l.stroke(),l.lineWidth=4,l.beginPath(),l.roundRect(50,50,Le-100,_n-100,24),l.stroke();for(let[u,f]of[[50,50],[Le-50,50],[50,_n-50],[Le-50,_n-50]])l.fillStyle=h,l.beginPath(),l.arc(u,f,22,0,7),l.fill()};o(e,"#ffd98a"),e.fillStyle="#fff4e6",e.beginPath(),e.roundRect(86,772,Le-172,206,28),e.fill(),e.fillStyle="#8a1f55",e.textAlign="center",e.font="800 31px Manrope",e.letterSpacing="7px",e.fillText("TU TIPO DE NOVIA",Le/2+3,828),e.letterSpacing="0px",e.fillStyle="#2a0f2e",e.font="900 82px Fraunces",e.fillText("La Mariposa",Le/2,908),e.fillStyle="#8a1f55",e.font="700 28px Manrope",e.fillText("Edici\xF3n \xFAnica \xB7 1 de 1",Le/2,954),e.restore(),s.fillStyle="#8c8c8c",s.fillRect(0,0,Le,_n),o(s,"#fff"),s.fillStyle="#151515",s.beginPath(),s.roundRect(86,772,Le-172,206,28),s.fill();let c=_i(512);return s.save(),s.globalAlpha=1,s.drawImage(c,Le/2-300,150,600,560),s.restore(),[un(t),un(n,{colorSpace:xi})]}function Xg(){let[i,t]=ke(Le,_n);jd(t,"#5a1a6a");let e=_i(256),[n,s]=ke(256,256);s.drawImage(e,0,0),s.globalCompositeOperation="source-in",s.fillStyle="#ff7fae",s.fillRect(0,0,256,256);for(let r=0;r<10;r++)for(let a=0;a<7;a++)t.globalAlpha=(a+r)%2?.9:.45,t.drawImage(n,a*110-20+r%2*55,r*112-20,84,84);return t.globalAlpha=1,t.strokeStyle="#ffd98a",t.lineWidth=12,t.beginPath(),t.roundRect(30,30,Le-60,_n-60,34),t.stroke(),t.fillStyle="#ffd98a",t.beginPath(),t.arc(Le/2,_n/2,150,0,7),t.fill(),t.fillStyle="#5a1a6a",t.beginPath(),t.arc(Le/2,_n/2,134,0,7),t.fill(),t.drawImage(n,Le/2-105,_n/2-105,210,210),t.restore(),un(i)}function tp(i){let t=new Ce,e=new ge(36,1,.1,200),n={scene:t,cam:e,target:new P},s=rn(t,"#3a1470","#12062e","#ff5fa8",.4,[.5,.52],.42),[r,a]=Wg(i.wing),o=Xg(),c=6.2,l=c*_n/Le,h=new Pe(c,l,1,1),u="varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",f=new Ie({uniforms:{map:{value:r},mask:{value:a},t:{value:0},k:{value:1}},vertexShader:u,fragmentShader:`varying vec2 u;varying vec3 n,v;uniform sampler2D map,mask;uniform float t,k;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
    void main(){vec4 c=texture2D(map,u);if(c.a<.5)discard;float m=texture2D(mask,u).r;vec3 N=normalize(n);vec2 tl=vec2(dot(N,normalize(cross(vec3(0,1,0),v))),N.y-v.y)*1.0;
    float w=u.x*1.3+u.y*.9+tl.x*2.6+tl.y*2.;vec3 rb=.5+.5*cos(6.283*(w*1.35+vec3(0.,.33,.67)));
    vec2 gq=u*vec2(26.,39.);vec2 id=floor(gq);float tri=step(fract(gq.x)+fract(gq.y),1.);float r=h(id+tri*17.);float sp=pow(.5+.5*sin(r*6.283+w*13.),10.);
    float gl=exp(-pow((u.x+u.y*.55-.75+tl.x*2.8+tl.y)*3.2,2.));
    vec3 col=c.rgb*(.72+.5*max(0.,dot(N,normalize(vec3(.2,.4,1.)))));col+=rb*m*(.16+.42*gl)*k;col+=(rb*.6+.5)*sp*m*(.25+.75*gl)*k;col+=vec3(1.)*pow(gl,6.)*.3*k;
    gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`}),d=new Ie({uniforms:{map:{value:o}},vertexShader:u,fragmentShader:`varying vec2 u;varying vec3 n,v;uniform sampler2D map;void main(){vec4 c=texture2D(map,u);if(c.a<.5)discard;float f=max(0.,dot(normalize(n),normalize(vec3(.3,.5,1.))));float s=pow(max(0.,dot(reflect(-v,normalize(n)),normalize(vec3(.2,.6,1.)))),30.);gl_FragColor=vec4(c.rgb*(.45+.7*f)+s*.35,1.);
#include <colorspace_fragment>
}`}),p=new Ze,_=c/2-.02,m=l/2-.02,g=.44;p.moveTo(-_+g,-m),p.lineTo(_-g,-m),p.absarc(_-g,-m+g,g,-Math.PI/2,0),p.lineTo(_,m-g),p.absarc(_-g,m-g,g,0,Math.PI/2),p.lineTo(-_+g,m),p.absarc(-_+g,m-g,g,Math.PI/2,Math.PI),p.lineTo(-_,-m+g),p.absarc(-_+g,-m+g,g,Math.PI,Math.PI*1.5);let v=new Cn(p,{depth:.07,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.035),S=new nn({color:"#ffd98a"}),M=9,R=Array.from({length:M},(T,Q)=>{let B=new ve,V=new Nt(h,f),z=new Nt(h,d);return V.position.z=.04,z.position.z=-.04,z.rotation.y=Math.PI,B.add(new Nt(v,S),V,z),t.add(B),B}),L=4;sn(t,{hemi:1.6,dir:2.4,pos:[2,8,14],shadow:!1});let x=Fe("\xBFQui\xE9n eres?",{width:9,depth:.3,mat:Zt("#ffc857",{roughness:.35}),side:Zt("#a04a1a"),shadow:!1});x.position.set(0,6.6,0),t.add(x);let y=Vn("#ff7fc0",20,0);y.position.z=-3,t.add(y);let A=Te(17),w=260,I=Wn(w);t.add(I);let U=Array.from({length:w},(T,Q)=>(I.setC(Q,he(["#ffd98a","#ff9cc4","#fff","#c9a7ff"][Q%4])),[A()*6.283,A(),A(),A()]));return n.frame=T=>an(e,22,T,10,17),n.update=T=>{let Q=T*Se;e.position.set(Math.sin(T*.3)*.8,Math.sin(T*.21)*.5,22);let B=mt.io(ft(T,3.6,4.8)),V=mt.io(ft(T,5,6.2)),z=mt.back(ft(T,6,7.4),1.5);R.forEach((H,X)=>{let st=X-L,ht=mt.back(ft(T,-.4+X*.13,.9+X*.13),1.2),yt=-st*.17,F=Math.sin(-yt)*13,O=Math.cos(yt)*13-14.4,nt=mt.io(ft(T,1.5,2.5)),et=X/M*6.283+(T-1.5)*1.35*nt+Math.PI/2*0,tt=Math.sin(et)*4.4,dt=Math.cos(et)*4.4-3,bt=Math.sin(T*1.57+X*1.4)*.5,vt=St(F,tt,nt),K=St(O,bt,nt)-(1-ht)*16,Mt=St(X*.09,dt,nt),G=Math.PI+St(0,et,nt),rt=St(yt,0,nt),at=.62;vt=St(vt,0,B),K=St(K,0,B),Mt=St(Mt,(X-L)*.1,B);let ot=Math.PI*(1+2*Math.floor(et/(2*Math.PI)))+0;if(G=St(G,Math.PI*3,B),X===L){Mt+=V*4.5;let $=mt.out3(ft(T,5.2,7.6));G=T<5.2?G:St(Math.PI*3,Math.PI*8,$),at=St(.62,1.02,V)*(1+.12*Math.exp(-Math.max(0,T-7)*3)*(T>7?1:0)),K+=V*-.6;let At=ft(T,7.4,8.4);G+=Math.sin((T-7.4)*.95)*.5*At,H.rotation.x=Math.sin((T-7.4)*.7)*.24*At,H.rotation.x-=i.look.y*.55*At,G+=i.look.x*.75*At;let Rt=mt.in3(ft(T,14.6,16.4));Mt+=Rt*13.2,G*=1,Rt>0&&(G=St(G,Math.PI*8,mt.io(ft(T,14.2,15.4))),H.rotation.x*=1-mt.io(ft(T,14.2,15.4)))}else{let $=mt.in2(ft(T,5,6.6)),At=X*2.4;vt+=Math.cos(At)*$*16,K+=Math.sin(At)*$*16,G+=$*3,rt+=$*2}H.position.set(vt,K,Mt),H.rotation.y=G,H.rotation.z=rt,H.scale.setScalar(at),H.visible=Math.abs(vt)<14&&ht>0}),x.letters.forEach((H,X)=>{let st=mt.back(ft(T,.4+X*.08,1.4+X*.08),1.8),ht=mt.in3(ft(T,5+X*.03,6.2+X*.03));H.visible=st>0&&ht<1,H.scale.setScalar(Math.max(.001,st*(1-ht))),H.position.set(H.home.x,H.home.y+Math.sin(Q*3+X*.7)*.06+ht*3,0),H.rotation.y=(1-st)*2});let W=T-7;y.material.opacity=.25*B+(W>0?.8*Math.exp(-W*1.6)+.12:0),y.scale.setScalar(16+(W>0?16*Math.exp(-W*2):0)+Ue(T)*1.5);for(let H=0;H<w;H++){let X=U[H];if(W<0){let st=ft(T,3,6.8),ht=St(11,2.5,mt.in2(st))*(.5+X[1]*.6),yt=X[0]+T*(.5+X[2]);I.setP(H,Math.cos(yt)*ht,Math.sin(yt)*ht*1.3,-1+X[3]*3,(.07+X[3]*.16)*ft(T,3,4.4))}else{let st=mt.out3(se(W/4)),ht=2.6+st*(3+X[1]*7),yt=X[0]+W*.12;I.setP(H,Math.cos(yt)*ht,Math.sin(yt)*ht*1.45,X[3]*5-3,(.1+X[3]*.24)*(.35+.65*Math.abs(Math.sin(Q*3+H)))*(1-.35*st))}}I.flush(),s.rays.value=.1*ft(T,6.9,7.4),s.rt.value=-Q*.22,s.ga.value=.35+(W>0?.5*Math.exp(-W*1.5):0),n.shake=W>0?.35*Math.exp(-W*3.4):0},n}function qg(){let[t,e]=ke(1024,768),n=Te(77),s=[["#ff9a76","#ffd98a","#4a1a5f"],["#58c4ff","#d8f4ff","#2f7fd6"],["#ff5f97","#ffc0d8","#7a1f5a"],["#2a1450","#7a3fb0","#ffd98a"],["#8fe0c0","#f4ffe6","#2f8f6a"],["#ffc857","#fff0c0","#e0662a"]];for(let r=0;r<12;r++){let a=s[r%6];e.save(),e.translate(r%4*256,(r/4|0)*256),e.beginPath(),e.rect(0,0,256,256),e.clip();let o=e.createLinearGradient(0,0,0,256);o.addColorStop(0,a[0]),o.addColorStop(1,a[1]),e.fillStyle=o,e.fillRect(0,0,256,256);let c=r%6;if(c===0||c===5){e.fillStyle="#fff6d8",e.beginPath(),e.arc(170,120,40,0,7),e.fill(),e.fillStyle=a[2],e.fillRect(0,170,256,90),e.fillStyle="rgba(255,246,216,.55)";for(let l=0;l<6;l++)e.fillRect(140+l*4,178+l*13,60-l*8,5)}if(c===1){e.fillStyle="#8fa0cf";for(let[l,h]of[[40,130],[130,170],[215,120]])e.beginPath(),e.moveTo(l-90,256),e.lineTo(l,256-h),e.lineTo(l+90,256),e.fill(),e.fillStyle="#fff",e.beginPath(),e.moveTo(l-24,256-h+46),e.lineTo(l,256-h),e.lineTo(l+24,256-h+46),e.fill(),e.fillStyle="#8fa0cf"}if(c===3){e.fillStyle="#ffe9b0";for(let l=0;l<40;l++)e.globalAlpha=.4+n()*.6,e.fillRect(n()*256,n()*150,3,3);e.globalAlpha=1;for(let l=0;l<7;l++){let h=60+n()*90;e.fillStyle="#1a0b38",e.fillRect(l*38,256-h,34,h),e.fillStyle="#ffd98a";for(let u=0;u<8;u++)n()>.4&&e.fillRect(l*38+6+u%2*14,256-h+10+(u/2|0)*20,7,9)}}if(c===2){e.fillStyle="rgba(255,255,255,.25)";for(let l=0;l<8;l++)e.beginPath(),e.arc(n()*256,n()*256,10+n()*34,0,7),e.fill()}if(c===4){e.fillStyle=a[2];for(let l=0;l<5;l++)e.beginPath(),e.moveTo(l*60-10,236),e.lineTo(l*60+22,90+n()*50),e.lineTo(l*60+54,236),e.fill();e.fillStyle="#6fc28f",e.fillRect(0,216,256,40)}if(c!==1){let l=c===3?250:232;for(let[h,u,f]of[[108,1,c===3?"#ff7fae":"#2a0f2e"],[150,.9,c===3?"#ffc857":"#2a0f2e"]])e.fillStyle=f,e.beginPath(),e.arc(h,l-92*u,19,0,7),e.fill(),e.beginPath(),e.roundRect(h-23,l-70*u,46,120,20),e.fill()}e.restore()}return un(t)}function ep(i){let t=new Ce,e=new ge(46,1,.1,300),n={scene:t,cam:e,target:new P},s=rn(t,"#ff9ac0","#7a3fc0","#fff0d8",.5,[.5,.5],.35);sn(t,{hemi:1.8,dir:2.2,pos:[2,8,14],shadow:!1});let r=_i(256),a=r.getContext("2d").getImageData(0,0,256,256).data,o=.0365,c=[];for(let x=-.4745;x<.5;x+=o)for(let y=-13.5*o;y<.5;y+=o){let A=(y+.5)*256|0,w=(.5-x)*256|0;a[(Math.min(255,Math.max(0,w))*256+Math.min(255,Math.max(0,A)))*4+3]>100&&c.push([y*10.2,x*10.4])}let l=c.length,h=Te(5),u=new Pe(1,1),f=new di(u,new Ie({side:Ne,uniforms:{map:{value:qg()}},vertexShader:"attribute float aT;varying vec2 u;varying float T;varying vec3 P;varying float dz;void main(){u=uv;T=aT;vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);P=p.xyz;dz=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 u;varying float T;varying vec3 P;varying float dz;uniform sampler2D map;void main(){vec3 n=normalize(cross(dFdx(P),dFdy(P)));float l=.72+.38*abs(n.z);vec2 q=(u-vec2(.07,.17))/vec2(.86,.76);vec3 c=vec3(1.,.985,.96);
    if(gl_FrontFacing||true){if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){float k=floor(T+.5);vec2 a=vec2(mod(k,4.),2.-floor(k/4.+.01));c=texture2D(map,(a+clamp(q,.01,.99))/vec2(4.,3.)).rgb;}}
    c*=l;c=mix(c,vec3(.98,.62,.8),smoothstep(26.,86.,dz)*.85);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),l);f.frustumCulled=!1,t.add(f);let d=new Float32Array(l);for(let x=0;x<l;x++)d[x]=h()*12|0;u.setAttribute("aT",new fi(d,1));let p=c.map((x,y)=>y);for(let x=l-1;x>0;x--){let y=h()*(x+1)|0;[p[x],p[y]]=[p[y],p[x]]}let _=c.map(()=>[h(),h(),h()]),m=Fe("Vuestras fotos,",{width:8.3,depth:.3,mat:Zt("#fff4e6",{roughness:.4}),side:Zt("#b03f8a"),shadow:!1}),g=Fe("aqu\xED",{width:4.2,depth:.3,mat:Zt("#ffc857",{roughness:.35}),side:Zt("#a04a1a"),shadow:!1});m.position.set(0,6.7,1),g.position.set(0,-6.4,1),t.add(m,g);let v=new Ye,S=new He,M=new He,R=new en,L=150;return n.frame=x=>an(e,20,x,10.4,17),n.update=x=>{let y=x*Se,A=mt.io(ft(x,7,9.4));e.position.set(Math.sin(x*.5)*1.1*(1-A)+Math.sin(x*.4)*1.6*A,Math.cos(x*.6)*.9*(1-A),20),n.roll=(1-A)*(x*.09-.3);let w=x*7.4+mt.in2(ft(x,2,8))*26,I=mt.io(ft(x,10,11)),U=I*(.18+.62*Math.abs(Math.sin((x-10)*Math.PI/2))),T=mt.in3(ft(x,14.6,16.4));for(let B=0;B<l;B++){let V=p[B],z=c[B],W=_[B],H=V*2.399+x*.12,X=3.9+W[0]*1.5+(V%5===0?2.2:0),st=((V*(L/l)+w)%L+L)%L-L+22,ht=Math.cos(H)*X,yt=Math.sin(H)*X*1.35;R.set(0,0,Math.sin(V)*.25),S.setFromEuler(R),R.set(-Math.sin(H)*.55,Math.cos(H)*-.75,0),M.setFromEuler(R),S.premultiply(M);let F=mt.io(ft(x,7+W[1]*1.3,8.7+W[1]*1.3)),O=Math.abs(z[0]),nt=Math.sign(z[0])||1,et=U*se(O/.6),tt=Math.cos(et)*O*nt,dt=Math.sin(et)*O+(1-I)*Math.sin(x*2+z[0]*.7+z[1])*.12;R.set(0,-nt*et,0),M.setFromEuler(R),S.slerp(M,F);let bt=Math.sin(F*Math.PI);v.position.set(St(ht,tt,F)+bt*(W[2]-.5)*5,St(yt,z[1]+.1+Math.sin(x*Math.PI)*.12*I,F)+bt*(W[0]-.5)*5,St(st,dt,F)+bt*3),v.quaternion.copy(S);let vt=St(1.75,.385,F);if(st>19.2&&F<=0&&(vt=0),T>0){let K=se(T*1.6-W[0]*.6);v.position.x*=1+K*1.8,v.position.y*=1+K*1.8,v.position.z+=K*14,vt*=1-K*.2}v.scale.set(vt,vt*1.1,vt),v.updateMatrix(),f.setMatrixAt(B,v.matrix)}f.instanceMatrix.needsUpdate=!0,[[m,9.4],[g,10.6]].forEach(([B,V])=>B.letters.forEach((z,W)=>{let H=mt.back(ft(x,V+W*.07,V+1+W*.07),2),X=mt.in3(ft(x,14.3,15.6));z.visible=H>0,z.scale.setScalar(Math.max(.001,H)),z.position.set(z.home.x,z.home.y+Math.sin(y*3+W*.6)*.04+X*(B===m?6:-6),(1-H)*6),z.rotation.x=(1-H)*-1.4}));let Q=x<8?Ue(x*2,7)*.18:0;s.ga.value=.45+Q,s.rays.value=.12*ft(x,8.4,9.4),s.rt.value=y*.2,n.shake=0},n}function np(i){let t=new Ce,e=new ge(38,1,.1,300),n={scene:t,cam:e,target:new P},s=rn(t,"#2a0f4a","#ff5f8f","#ffd98a",.5,[.5,.5],.4);sn(t,{hemi:1.7,dir:2.4,pos:[3,9,14],shadow:!1});let r=900,a=Te(41),o=as(r,i.wing,{detail:4,irid:.45,lum:1.05});t.add(o);let c=$l(_i(256),r,a),l=["#ffffff","#ffd0e4","#ffe0a0","#ffb0d0","#e8d0ff"].map(he),h=Array.from({length:600},(y,A)=>{let w=A/600*6.283;return[16*Math.sin(w)**3/16,(13*Math.cos(w)-5*Math.cos(2*w)-2*Math.cos(3*w)-Math.cos(4*w)+2.5)/15]}),u=c.map((y,A)=>{let w,I,U;{let Q=h[a()*h.length|0],B=A<520?1:Math.sqrt(a());w=Q[0]*B,I=(Q[1]-.05)*B+.05;let V=Math.sqrt(Math.max(0,1-B*B*.96));U=A<520?(a()-.5)*.35:(a()<.5?-1:1)*V*.62}o.tint(A,l[A%5]);let T=o.W;return T[A*4+1]=9+a()*7,T[A*4+2]=.75+a()*.3,T[A*4]=a()*6.28,{hx:w*3.9,hy:I*3.9+.5,hz:U*2.4,bx:y[0]*9.6*2.9,by:y[1]*9.6*2.9,a:a()*6.283,R:5+a()*9,h:(a()-.5)*20,k:a(),d:a(),s:.36+a()*.26}});o.geometry.attributes.aT.needsUpdate=!0;let f=Vn("#ff8fb0",18,.4);f.position.z=-4,t.add(f);let d=Fe("Y esto era",{width:7,depth:.32,mat:Zt("#fff4e6",{roughness:.4}),side:Zt("#a02a6a"),shadow:!1}),p=Fe("solo la demo",{width:8,depth:.32,mat:Zt("#ffc857",{roughness:.35}),side:Zt("#a04a1a"),shadow:!1});d.position.set(0,6.5,2),p.position.set(0,-5.2,2),t.add(d,p);let _=320,m=Wn(_);t.add(m);let g=Array.from({length:_},(y,A)=>(m.setC(A,he(["#ffd98a","#ffb0d0","#fff"][A%3])),[(a()-.5)*16,a()*22,(a()-.5)*10,a()]));n.frame=y=>an(e,22,y,10,17.4),n.update=y=>{let A=y*Se;e.position.set(Math.sin(y*.28)*3.4*ft(y,3,6),Math.sin(y*.2)*.8,22);let w=y>6?Ue(y,6)+.55*Ue(y-.32,7)*(y%1>.32?1:0):0,I=1+w*.1;for(let U=0;U<r;U++){let T=u[U],Q=mt.out2(ft(y,-1,2.6)),B=mt.io(ft(y,2.4+T.d*1.8,4.6+T.d*1.8)),V=mt.in2(ft(y,17.5+T.d,20+T.d)),z=T.a+A*(.9+T.k*.7),W=Math.cos(z)*T.R,H=T.h*.62+Math.sin(z*1.7)*1.5,X=Math.sin(z)*T.R*.8-2,st=St(T.bx,W,Q),ht=St(T.by,H,Q),yt=St(12,X,Q),F=Math.sin(A*2+T.a*3)*.13,O=(T.hx+Math.sin(A*1.6+T.a*5)*.1)*I,nt=(T.hy-.4)*I+.4+F,et=T.hz*I+Math.cos(A*1.4+T.a*4)*.12,tt=Math.sin(B*Math.PI);st=St(st,O,B)+Math.cos(T.a*2)*tt*2,ht=St(ht,nt,B)+Math.sin(T.a*2)*tt*2,yt=St(yt,et,B)+tt*2.5;let dt=St(-Math.cos(z)*.9+T.a,Math.sin(T.a*3+A*.8)*.7,B);x(o,U,st,ht,yt,-.55+Math.sin(T.a*7)*.35,Math.sin(T.a*5+A*.6)*.6,dt,T.s*St(1.5,1.12,B)*(1+w*.12))}o.u.t.value=A,o.touch(),[[d,6],[p,8]].forEach(([U,T])=>U.letters.forEach((Q,B)=>{let V=mt.back(ft(y,T+B*.1,T+1.2+B*.1),1.9);Q.visible=V>0,Q.scale.setScalar(Math.max(.001,V)),Q.position.set(Q.home.x,Q.home.y+(1-V)*-1.5+Math.sin(A*2.6+B*.6)*.05,0),Q.rotation.y=(1-V)*-1.8})),f.material.opacity=.22+.35*w+.2*ft(y,4,6),f.scale.setScalar(17+w*5);for(let U=0;U<_;U++){let T=g[U],Q=(T[1]+A*(.6+T[3]))%22-11;m.setP(U,T[0]+Math.sin(A+U)*.4,Q,T[2],(.05+T[3]*.17)*(.4+.6*Math.abs(Math.sin(A*2+U)))*ft(y,1,4))}m.flush(),s.ga.value=.4+.35*w,s.rays.value=.07*ft(y,5,7),s.rt.value=A*.12,n.shake=0};let v=new de,S=new He,M=new en,R=new P,L=new P;function x(y,A,w,I,U,T,Q,B,V){v.compose(R.set(w,I,U),S.setFromEuler(M.set(T,Q,B)),L.setScalar(V)),v.toArray(y.instanceMatrix.array,A*16)}return n}var vi=i=>document.querySelector(i),lc=vi("#stage"),Yg=vi("#gl"),uc=[[Hd,"La mariposa"],[kd,"Los d\xEDas juntos"],[Gd,"M\xFAsica y conciertos"],[Xd,"Viajes, todos en uno"],[Jd,"Restaurantes"],[$d,"La compra"],[Kd,"Los enfados"],[tp,"Tipo de novia"],[ep,"Las fotos"],[np,"Final"]],ni=uc.length,Ds=ni*Pn+5,Zg=matchMedia("(prefers-reduced-motion: reduce)").matches,$e=new Xl({canvas:Yg,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__test});$e.shadowMap.enabled=!0;$e.shadowMap.type=ws;$e.toneMapping=$n;$e.autoClear=!0;var Kh=new Date,Jg=Math.max(1,Math.round((new Date(Kh.getFullYear(),Kh.getMonth(),Kh.getDate())-new Date(2025,11,8))/864e5)),Xn={days:Jg,look:{x:0,y:0},spec:(i,t)=>.4+.3*Math.sin(i*6+t)},Fn=[],hs=0,Is=0,us=Math.min(devicePixelRatio||1,2),ei=0,Vi=!1,fc=!1,Pa=!1,ip=0,fs=[0,1].map(()=>new An(4,4,{samples:4,type:kn})),$g=[null,"fly","iris","iris","swipe","wave","zig","rays","card","fly"],wr=new Ie({depthTest:!1,depthWrite:!1,uniforms:{a:{value:fs[0].texture},b:{value:fs[1].texture},m:{value:null},p:{value:0},mode:{value:0},asp:{value:.5},rim:{value:new Xt("#fff4e6")}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy*2.,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D a,b,m;uniform float p,mode,asp;uniform vec3 rim;
  void main(){vec2 q=u-.5;q.x*=asp;float d=0.;/* >0 = escena nueva */float w=.012;
   if(mode<.5){float s=.02+pow(p,2.6)*9.;float an=(1.-p)*.7;q=mat2(cos(an),-sin(an),sin(an),cos(an))*q;vec2 k=q/s;k.y-=.03;float t=(abs(k.x)<.5&&abs(k.y)<.5)?texture2D(m,k+.5).a:0.;float t2=(abs(k.x*.93)<.5&&abs(k.y*.93)<.5)?texture2D(m,k*.93+.5).a:0.;
     if(p>.93)t=1.;gl_FragColor=mix(texture2D(a,u),vec4(rim,1.),smoothstep(.3,.7,t2));gl_FragColor=mix(gl_FragColor,texture2D(b,u),smoothstep(.3,.7,t));
     #include <colorspace_fragment>
     return;}
   else if(mode<1.5){d=p*p*.95-length(q);}
   else if(mode<2.5){d=p*2.3-.65-(u.x*.75+(1.-u.y)*.75)+.06*sin(u.y*7.+p*5.);w=.03;}
   else if(mode<3.5){d=p*1.35-.12-u.y+.055*sin(u.x*9.+p*9.)+.03*sin(u.x*21.-p*7.);w=.022;}
   else if(mode<4.5){float z=abs(fract(u.x*11.)-.5)*.05;d=p*1.12-(1.-u.y)-z;w=.014;}
   else if(mode<5.5){vec2 c=q-vec2(.05,.2);float an=atan(c.y,c.x)+p*1.4;float r=length(c);float sp=.5+.5*cos(an*12.);d=p*p*1.7*(.55+.45*smoothstep(.2,.8,sp))-r;w=.02;}
   else{float s=p*p*1.25;vec2 k=abs(q)-vec2(.5*s*.62,.5*s*1.02);d=-(length(max(k,0.))+min(max(k.x,k.y),0.)-.03*s);w=.012;if(p>.95)d=1.;}
   float e=fwidth(d)*1.2;vec4 A=texture2D(a,u),B=texture2D(b,u);vec4 c=mix(A,vec4(rim,1.),smoothstep(-w-e,-w+e,d)*step(.001,p));c=mix(c,B,smoothstep(-e,e,d));gl_FragColor=vec4(c.rgb,1.);
   #include <colorspace_fragment>
  }`}),Kg={fly:0,iris:1,swipe:2,wave:3,zig:4,rays:5,card:6},cp=new Ce,jg=new Ts(-1,1,1,-1,0,1),hp=new Nt(new Pe(1,1),wr);hp.frustumCulled=!1;cp.add(hp);var t4=["","#ffd9a0","#ffc857","#ffc857","#ffffff","#fff4e6","#fffdf8","#fff3b0","#ffd98a","#ffffff"];function Ia(){let i=innerWidth,t=innerHeight;Is=t,hs=Math.min(i,Math.round(t*.64)),i<520&&(hs=i),lc.style.width=hs+"px",lc.style.height=Is+"px",$e.setPixelRatio(us),$e.setSize(hs,Is,!1);let e=Math.floor(hs*us),n=Math.floor(Is*us);fs.forEach(s=>s.setSize(e,n)),wr.uniforms.asp.value=hs/Is,Fn.forEach(s=>{s.frame(hs/Is),s.scene.traverse(r=>{r.isPoints&&(r.material.uniforms.px.value=n*.5)})})}var sc=new P;function oc(i,t){i.roll=0,i.shake=0,i.update(t);let e=Zg?0:i.shake||0,n=i.cam,s=n.position.distanceTo(i.target);n.position.x+=Xn.look.x*s*.16+Math.sin(t*91)*e,n.position.y+=Xn.look.y*s*.12+Math.sin(t*77+1)*e,sc.copy(i.target),sc.x+=Math.sin(t*83)*e*.6,sc.y+=Math.cos(t*97)*e*.6,n.up.set(Math.sin(i.roll||0),Math.cos(i.roll||0),0),n.lookAt(sc)}var jh=.75,sp=.55;function eu(i){i=se(i,0,Ds);let t=Math.min(ni-1,Math.floor(i/Pn)),e=i-t*Pn,n=-1,s=-1;if(t<ni-1&&e>Pn-jh?(n=t,s=t+1):t>0&&e<sp&&(n=t-1,s=t),n<0){let r=Fn[t];oc(r,e),$e.setRenderTarget(null),$e.render(r.scene,r.cam)}else{let r=s*Pn,a=se((i-(r-jh))/(jh+sp));oc(Fn[n],i-n*Pn),$e.setRenderTarget(fs[0]),$e.render(Fn[n].scene,Fn[n].cam),oc(Fn[s],i-r),$e.setRenderTarget(fs[1]),$e.render(Fn[s].scene,Fn[s].cam),$e.setRenderTarget(null),wr.uniforms.p.value=mt.io(a)*.35+a*.65,wr.uniforms.mode.value=Kg[$g[s]],wr.uniforms.rim.value.set(t4[s]),$e.render(cp,jg)}return i-t*Pn<0?t-1:t}var up=vi("#bars");up.innerHTML=uc.map(()=>"<i><b></b></i>").join("");var e4=[...up.querySelectorAll("b")],n4=vi("#cap"),rp=-1;function fp(i){for(let e=0;e<ni;e++)e4[e].style.transform=`scaleX(${se((i-e*Pn)/(e===ni-1?Ds-e*Pn:Pn))})`;let t=Math.min(ni-1,Math.floor(i/Pn));t!==rp&&(rp=t,n4.textContent=`${t+1} \xB7 ${uc[t][1]}`),document.body.classList.toggle("end",i>=Ds-.05)}var ii=vi("#au"),dc=!0;ii.addEventListener("error",()=>dc=!1);var cc=()=>ei*Se;function ru(i){ei=se(i,0,Ds-.01);try{ii.currentTime=cc()}catch{}Vi&&dc&&ii.play().catch(()=>{}),fp(ei)}function Ns(){if(Vi=!0,document.body.classList.remove("paused"),dc){try{Math.abs(ii.currentTime-cc())>.08&&(ii.currentTime=cc())}catch{}ii.play().catch(()=>{})}}function au(){Vi=!1,document.body.classList.add("paused"),ii.pause()}var tu=0,rc=0,ac=0,ap=2,op=!1,nu=0,iu=0;function dp(i){requestAnimationFrame(dp);let t=Math.min(.1,(i-ip)/1e3||0);if(ip=i,Xn.look.x+=(nu-Xn.look.x)*Math.min(1,t*7),Xn.look.y+=(iu-Xn.look.y)*Math.min(1,t*7),Je||(nu*=1-Math.min(1,t*2.2),iu*=1-Math.min(1,t*2.2)),!!fc){if(Vi){let e=cc()+t;if(dc&&!ii.paused&&ii.readyState>2&&!ii.ended){let n=ii.currentTime-e;e+=Math.abs(n)>.15?n:n*.08}if(ei=e/Se,ei>=Ds&&(ei=Ds,Vi=!1),t<.09&&(rc++,tu+=t,rc===50)){let n=tu/rc;op||(ac&&n>ac*.92?(us=ap,op=!0,Ia()):n>.0235&&us>1.1?(ac=n,ap=us,us=Math.max(1,us-.35),Ia()):ac=0),rc=0,tu=0}}(Vi||Math.abs(Xn.look.x)+Math.abs(Xn.look.y)>.002||hc)&&(eu(ei),hc=!1),fp(ei)}}var hc=!0,Je=null,su=i=>{let t=Math.min(ni-1,Math.floor(ei/Pn)),e=ei-t*Pn;ru((i>0?t+1:e>2.5?t:t-1)*Pn+(i>0&&t===ni-1?-.5:.6)),hc=!0,Vi||Ns()};lc.addEventListener("pointerdown",i=>{!fc||i.target.closest("button")||(Je={x:i.clientX,y:i.clientY,t:performance.now(),m:!1,hold:setTimeout(()=>{Je&&!Je.m&&(Je.h=!0,au())},260)})});addEventListener("pointermove",i=>{if(!Je)return;let t=i.clientX-Je.x,e=i.clientY-Je.y;!Je.m&&Math.hypot(t,e)>12&&(Je.m=!0,clearTimeout(Je.hold),Je.h&&(Je.h2=!0)),Je.m&&(nu=se(-t/hs*2.2,-1.1,1.1),iu=se(e/Is*2.6,-1,1))});var i4=i=>{if(!Je)return;clearTimeout(Je.hold);let t=Je;if(Je=null,t.h){Ns();return}if(t.m)return;let e=lc.getBoundingClientRect();su(t.x-e.left<e.width*.3?-1:1)};addEventListener("pointerup",i4);addEventListener("pointercancel",()=>{Je&&(clearTimeout(Je.hold),Je.h&&Ns(),Je=null)});addEventListener("keydown",i=>{fc&&(i.key==="ArrowRight"&&su(1),i.key==="ArrowLeft"&&su(-1),i.key===" "&&i.target===document.body&&(i.preventDefault(),Vi?au():Ns()))});addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("visibilitychange",()=>{document.hidden&&Vi?(au(),document.body.dataset.auto=1):!document.hidden&&document.body.dataset.auto&&(delete document.body.dataset.auto,Ns())});vi("#mute").addEventListener("click",()=>{Pa=!Pa,ii.muted=Pa,document.body.classList.toggle("muted",Pa),vi("#mute").setAttribute("aria-label",Pa?"Activar sonido":"Silenciar")});vi("#again").addEventListener("click",()=>{ru(0),Ns()});vi("#go").addEventListener("click",()=>{pp&&(fc=!0,document.body.classList.add("on"),ei=0,Ns())});var lp;addEventListener("resize",()=>{clearTimeout(lp),lp=setTimeout(()=>{Ia(),hc=!0},80)});var pp=!1;async function s4(){await Promise.all(["900 100px Fraunces","700 40px Manrope","800 40px Manrope",'700 40px "Space Mono"'].map(e=>document.fonts.load(e,"A\xE1\xF1\xBF1"))).catch(()=>{});let i=()=>new Promise(e=>setTimeout(e,0));Xn.wing=Bd(),Xn.env=new Mr($e).fromScene(new Zl,.04).texture,wr.uniforms.m.value=new Ms(_i(512));try{let e=await(await fetch("spec.json?v="+VER)).json(),n=Uint8Array.from(atob(e.d),s=>s.charCodeAt(0));Xn.spec=(s,r)=>{let a=se((32+s)*Se*e.fps,0,e.n-2),o=Math.floor(a),c=a-o,l=Math.min(14,Math.floor(r)),h=se(r-l),u=(f,d)=>n[f*16+d]/255;return St(St(u(o,l),u(o,l+1),h),St(u(o+1,l),u(o+1,l+1),h),c)}}catch{}for(let e=0;e<ni;e++)Fn.push(uc[e][0](Xn)),vi("#load").style.transform=`scaleX(${(e+1)/ni*.6})`,await i();Ia();let t=fs.map(e=>[e.width,e.height]);$e.setSize(32,64,!1),fs.forEach(e=>e.setSize(32,64));for(let e=0;e<ni;e++){for(let n of[6,11])oc(Fn[e],n),$e.setRenderTarget(null),$e.render(Fn[e].scene,Fn[e].cam),$e.setRenderTarget(fs[0]),$e.render(Fn[e].scene,Fn[e].cam);$e.setRenderTarget(null),vi("#load").style.transform=`scaleX(${.6+(e+1)/ni*.4})`,await i()}Ia(),pp=!0,document.body.classList.add("ready"),eu(2.6),requestAnimationFrame(dp),window.__film={draw:eu,seek:ru,TOTAL:Ds,BEAT:Se,ctx:Xn,gl:$e,get beat(){return ei}}}s4().catch(i=>{console.error(i),document.body.classList.add("fail")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
