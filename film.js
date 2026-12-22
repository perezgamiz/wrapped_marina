(()=>{var Of=0,Qh=1,Bf=2;var Gs=1,Hf=2,Ir=3,gs=0,Un=1,wt=2,Vs=0,xs=1,_i=2,Ph=3,Ih=4,zf=5;var Ws=100,kf=101,Gf=102,Vf=103,Wf=104,Xf=200,qf=201,Yf=202,Zf=203,Dh=204,Nh=205,Jf=206,$f=207,Kf=208,jf=209,ed=210,td=211,nd=212,id=213,sd=214,Go=0,Vo=1,Wo=2,_r=3,Xo=4,qo=5,Yo=6,Zo=7,Ll=0,rd=1,ad=2,vi=0,Uh=1,Fh=2,Oh=3,Bh=4,Hh=5,zh=6,kh=7;var Gh=300,rs=301,_s=302,Na=303,Ua=304,ns=1e3,zi=1001,Jo=1002,ln=1003,wl=1004;var Vh=1005;var In=1006,od=1007;var Xs=1008;var ei=1009,Wh=1010,Xh=1011,Dr=1012,bl=1013,Ni=1014,$n=1015,li=1016,Al=1017,Rl=1018,qs=1020,qh=35902,Yh=35899,Zh=1021,Jh=1022,Ui=1023,ki=1026,Xi=1027,Cl=1028,Ql=1029,vs=1030,Pl=1031;var Il=1033,Fa=33776,Oa=33777,Ba=33778,Ha=33779,Dl=35840,Nl=35841,Ul=35842,Fl=35843,Ol=36196,Bl=37492,Hl=37496,zl=37488,kl=37489,za=37490,Gl=37491,Vl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,Jl=37814,$l=37815,Kl=37816,jl=37817,ec=37818,tc=37819,nc=37820,ic=37821,sc=36492,rc=36494,ac=36495,oc=36283,lc=36284,ka=36285,cc=36286;var sa=2300,$o=2301,zo=2302,_h=2303,vh=2400,yh=2401,Mh=2402;var ld=3200;var Ga=0,cd=1,Fi="",Tn="srgb",ra="srgb-linear",aa="linear",Ut="srgb";var ko=7680;var hd=519,ud=512,fd=513,dd=514,$h=515,pd=516,md=517,Kh=518,jh=519,eu=35044;var tu="300 es",di=2e3,vr=2001;function x0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var _0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_0.Float16Array=Float16Array);function v0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gd(){let i=oa("canvas");return i.style.display="block",i}var $u={},yr=null;function la(...i){let e="THREE."+i.shift();yr?yr("log",e,...i):console.log(e,...i)}function xd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=xd(i);let e="THREE."+i.shift();if(yr)yr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=xd(i);let e="THREE."+i.shift();if(yr)yr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pi(...i){let e=i.join(" ");e in $u||($u[e]=!0,ot(...i))}function _d(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vd={[Go]:Go,[Wo]:Yo,[Xo]:Xo,[_r]:qo,[Vo]:Vo,[Yo]:Wo,[Zo]:Zo,[qo]:_r},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,ca=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function y0(i,e){return(i%e+e)%e}function Wc(i,e,t){return(1-t)*i+t*e}function hc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Md(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ou=class ou{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ou.prototype.isVector2=!0;var Me=ou,an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*_;m<0&&(u=-u,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,o=Math.sin(o*v)/T,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lu=class lu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ku.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lu.prototype.isVector3=!0;var D=lu,Xc=new D,Ku=new an,cu=class cu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],T=s[4],S=s[7],b=s[2],M=s[5],x=s[8];return r[0]=a*_+o*v+l*b,r[3]=a*m+o*T+l*M,r[6]=a*g+o*S+l*x,r[1]=c*_+h*v+f*b,r[4]=c*m+h*T+f*M,r[7]=c*g+h*S+f*x,r[2]=u*_+d*v+p*b,r[5]=u*m+d*T+p*M,r[8]=u*g+d*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cu.prototype.isMatrix3=!0;var ut=cu,qc=new ut,ju=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){let i={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ra]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:ju,fromXYZ:ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:ju,fromXYZ:ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var At=M0();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=oa("canvas")),js.width=e.width,js.height=e.height;let s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},S0=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yc(s[a].image)):r.push(Yc(s[a]))}else r=Yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var E0=0,Zc=new D,Dn=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zi,s=zi,r=In,a=Xs,o=Ui,l=ei,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=ys(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case Jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case Jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Gh;Dn.DEFAULT_ANISOTROPY=1;var hu=class hu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(d+1)/2,b=(g+1)/2,M=(h+u)/4,x=(f+_)/4,y=(p+m)/4;return T>S&&T>b?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=x/n):S>b?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=y/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=y/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hu.prototype.isVector4=!0;var Zt=hu,jo=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tl=class Tl{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,_,m)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),a=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;t[0]=u+_*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;t[0]=u-_*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,_=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-_*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T0,e,L0)}lookAt(e,t,n){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),os.crossVectors(n,ii),os.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),os.crossVectors(n,ii)),os.normalize(),oo.crossVectors(ii,os),s[0]=os.x,s[4]=oo.x,s[8]=ii.x,s[1]=os.y,s[5]=oo.y,s[9]=ii.y,s[2]=os.z,s[6]=oo.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],T=n[7],S=n[11],b=n[15],M=s[0],x=s[4],y=s[8],A=s[12],L=s[1],P=s[5],Q=s[9],R=s[13],N=s[2],O=s[6],H=s[10],I=s[14],F=s[3],z=s[7],U=s[11],oe=s[15];return r[0]=a*M+o*L+l*N+c*F,r[4]=a*x+o*P+l*O+c*z,r[8]=a*y+o*Q+l*H+c*U,r[12]=a*A+o*R+l*I+c*oe,r[1]=h*M+f*L+u*N+d*F,r[5]=h*x+f*P+u*O+d*z,r[9]=h*y+f*Q+u*H+d*U,r[13]=h*A+f*R+u*I+d*oe,r[2]=p*M+_*L+m*N+g*F,r[6]=p*x+_*P+m*O+g*z,r[10]=p*y+_*Q+m*H+g*U,r[14]=p*A+_*R+m*I+g*oe,r[3]=v*M+T*L+S*N+b*F,r[7]=v*x+T*P+S*O+b*z,r[11]=v*y+T*Q+S*H+b*U,r[15]=v*A+T*R+S*I+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*d-c*u,T=o*d-c*f,S=o*u-l*f,b=a*d-c*h,M=a*u-l*h,x=a*f-o*h;return t*(_*v-m*T+g*S)-n*(p*v-m*b+g*M)+s*(p*T-_*b+g*x)-r*(p*S-_*M+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*o-n*a,T=t*l-s*a,S=t*c-r*a,b=n*l-s*o,M=n*c-r*o,x=s*c-r*l,y=h*_-f*p,A=h*m-u*p,L=h*g-d*p,P=f*m-u*_,Q=f*g-d*_,R=u*g-d*m,N=v*R-T*Q+S*P+b*L-M*A+x*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return e[0]=(o*R-l*Q+c*P)*O,e[1]=(s*Q-n*R-r*P)*O,e[2]=(_*x-m*M+g*b)*O,e[3]=(u*M-f*x-d*b)*O,e[4]=(l*L-a*R-c*A)*O,e[5]=(t*R-s*L+r*A)*O,e[6]=(m*S-p*x-g*T)*O,e[7]=(h*x-u*S+d*T)*O,e[8]=(a*Q-o*L+c*y)*O,e[9]=(n*L-t*Q-r*y)*O,e[10]=(p*M-_*S+g*v)*O,e[11]=(f*S-h*M-d*v)*O,e[12]=(o*A-a*P-l*y)*O,e[13]=(t*P-n*A+s*y)*O,e[14]=(_*T-p*b-m*v)*O,e[15]=(h*b-f*T+u*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,_=a*h,m=a*f,g=o*f,v=l*c,T=l*h,S=l*f,b=n.x,M=n.y,x=n.z;return s[0]=(1-(_+g))*b,s[1]=(d+S)*b,s[2]=(p-T)*b,s[3]=0,s[4]=(d-S)*M,s[5]=(1-(u+g))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(p+T)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),l=er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Li.copy(this);let c=1/a,h=1/o,f=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=f,Li.elements[9]*=f,Li.elements[10]*=f,t.setFromRotationMatrix(Li),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=di,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===di)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===vr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=di,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===di)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===vr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Tl.prototype.isMatrix4=!0;var Tt=Tl,er=new D,Li=new Tt,T0=new D(0,0,0),L0=new D(1,1,1),os=new D,oo=new D,ii=new D,tf=new Tt,nf=new an,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},w0=0,sf=new D,tr=new an,Ji=new Tt,lo=new D,Xr=new D,b0=new D,A0=new an,rf=new D(1,0,0),af=new D(0,1,0),of=new D(0,0,1),lf={type:"added"},R0={type:"removed"},nr={type:"childadded",child:null},Jc={type:"childremoved",child:null},$c=!0,Kc=!0,Wt=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new vn,n=new an,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ut}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Kc,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(rf,e)}rotateY(e){return this.rotateOnAxis(af,e)}rotateZ(e){return this.rotateOnAxis(of,e)}translateOnAxis(e,t){return sf.copy(e).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rf,e)}translateY(e){return this.translateOnAxis(af,e)}translateZ(e){return this.translateOnAxis(of,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lo.copy(e):lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Xr,lo,this.up):Ji.lookAt(lo,Xr,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Ji),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),nr.child=e,this.dispatchEvent(nr),nr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R0),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,b0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,A0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc=e}};Wt.DEFAULT_UP=new D(0,1,0);var at=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},C0={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Is={h:0,s:0,l:0};function jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=y0(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=jc(a,r,e+1/3),this.g=jc(a,r,e),this.b=jc(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=Sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return At.workingToColorSpace(Vn.copy(this),e),Math.round(yt(Vn.r*255,0,255))*65536+Math.round(yt(Vn.g*255,0,255))*256+Math.round(yt(Vn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Tn){At.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,s=Vn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Is),wi.s===0&&(wi.h=Is.h),Is.s===0&&(Is.h=wi.h);let n=Wc(wi.h,Is.h,t),s=Wc(wi.s,Is.s,t),r=Wc(wi.l,Is.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new $e;$e.NAMES=Sd;var Lt=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new D,$i=new D,eh=new D,Ki=new D,ir=new D,sr=new D,cf=new D,th=new D,nh=new D,ih=new D,sh=new Zt,rh=new Zt,ah=new Zt,Er=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bi.subVectors(s,t),$i.subVectors(n,t),eh.subVectors(e,t);let a=bi.dot(bi),o=bi.dot($i),l=bi.dot(eh),c=$i.dot($i),h=$i.dot(eh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return sh.setScalar(0),rh.setScalar(0),ah.setScalar(0),sh.fromBufferAttribute(e,t),rh.fromBufferAttribute(e,n),ah.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sh,r.x),a.addScaledVector(rh,r.y),a.addScaledVector(ah,r.z),a}static isFrontFacing(e,t,n,s){return bi.subVectors(n,t),$i.subVectors(e,t),bi.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),bi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ir.subVectors(s,n),sr.subVectors(r,n),th.subVectors(e,n);let l=ir.dot(th),c=sr.dot(th);if(l<=0&&c<=0)return t.copy(n);nh.subVectors(e,s);let h=ir.dot(nh),f=sr.dot(nh);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ir,a);ih.subVectors(e,r);let d=ir.dot(ih),p=sr.dot(ih);if(p>=0&&d<=p)return t.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sr,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return cf.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(cf,o);let g=1/(m+_+u);return a=_*g,o=u*g,t.copy(n).addScaledVector(ir,a).addScaledVector(sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ai):Ai.fromBufferAttribute(r,a),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qr),ho.subVectors(this.max,qr),rr.subVectors(e.a,qr),ar.subVectors(e.b,qr),or.subVectors(e.c,qr),!oh(Q0,rr,ar,or,ho)))return!1;ls.subVectors(ar,rr),cs.subVectors(or,ar),Ds.subVectors(rr,or);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ds.z,Ds.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ds.z,0,-Ds.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ds.y,Ds.x,0];return oh(t,rr,ar,or,ho)?(uo.crossVectors(ls,cs),t=[uo.x,uo.y,uo.z],oh(t,rr,ar,or,ho)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new D,new D,new D,new D,new D,new D,new D,new D],Ai=new D,co=new Vi,rr=new D,ar=new D,or=new D,ls=new D,cs=new D,Ds=new D,qr=new D,ho=new D,uo=new D,Ns=new D,Q0=[1,0,0,0,1,0,0,0,1];function oh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _n=new D,fo=new Me,P0=0,fn=class extends Gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.array)}};var Tr=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lr=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},I0=new Vi,Yr=new D,lh=new D,is=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):I0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(lh)),this.expandByPoint(Yr.copy(e.center).sub(lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},D0=0,fi=new Tt,ch=new Wt,lr=new D,si=new Vi,Zr=new Vi,Bi=new D,po=new D,mo=new D,Jt=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(x0(e)?Lr:Tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return ch.lookAt(e),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,si.min),mo.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(po.addVectors(si.min,Zr.min),mo.addVectors(si.max,Zr.max),si.expandByPoint(po),si.expandByPoint(mo)):(si.expandByPoint(Zr.min),si.expandByPoint(Zr.max))}si.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bi.fromBufferAttribute(o,c),l&&(lr.fromBufferAttribute(e,c),Bi.add(lr)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new D,l[A]=new D;let h=new D,f=new D,u=new D,d=new Me,p=new Me,_=new Me,m=new D,g=new D;function v(A,L,P){c[A]=c[L]=c[P]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),u.fromBufferAttribute(n,P),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,L),_.fromBufferAttribute(r,P),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let Q=1/(p.x*_.y-_.x*p.y);isFinite(Q)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(Q),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(Q),o[A].add(m),o[L].add(m),o[P].add(m),l[A].add(g),l[L].add(g),l[P].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let A=0,L=T.length;A<L;++A){let P=T[A],Q=P.start,R=P.count;for(let N=Q,O=Math.min(e.count,Q+R);N<O;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new D,b=new D,M=new D,x=new D;function y(A){M.fromBufferAttribute(s,A),x.copy(M);let L=o[A];S.copy(L),S.sub(M.multiplyScalar(M.dot(L))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),b.crossVectors(x,L);let Q=b.dot(l[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,Q)}for(let A=0,L=n.count;A<L;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bi.fromBufferAttribute(e,t),Bi.normalize(),e.setXYZ(t,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new fn(u,h,f)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Yn=new D,wr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.data.array)}},hh=new D,N0=new D,U0=new ut,Ri=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hh.subVectors(n,t).cross(N0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||U0.getNormalMatrix(e),s=this.coplanarPoint(hh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},F0=0,mi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=xs,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Nh,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},br=class extends mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cr,Jr=new D,hr=new D,ur=new D,fr=new Me,$r=new Me,Ed=new Tt,go=new D,Kr=new D,xo=new D,uf=new Me,uh=new Me,ff=new Me,da=class extends Wt{constructor(e=new br){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new Jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fa(t,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new wr(n,3,0,!1)),cr.setAttribute("uv",new wr(n,2,3,!1))}this.geometry=cr,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),Ed.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;_o(go.set(-.5,-.5,0),ur,a,hr,s,r),_o(Kr.set(.5,-.5,0),ur,a,hr,s,r),_o(xo.set(.5,.5,0),ur,a,hr,s,r),uf.set(0,0),uh.set(1,0),ff.set(1,1);let o=e.ray.intersectTriangle(go,Kr,xo,!1,Jr);if(o===null&&(_o(Kr.set(-.5,.5,0),ur,a,hr,s,r),uh.set(0,1),o=e.ray.intersectTriangle(go,xo,Kr,!1,Jr),o===null))return;let l=e.ray.origin.distanceTo(Jr);l<e.near||l>e.far||t.push({distance:l,point:Jr.clone(),uv:Er.getInterpolation(Jr,go,Kr,xo,uf,uh,ff,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function _o(i,e,t,n,s,r){fr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?($r.x=r*fr.x-s*fr.y,$r.y=s*fr.x+r*fr.y):$r.copy(fr),i.copy(e),i.x+=$r.x,i.y+=$r.y,i.applyMatrix4(Ed)}var es=new D,fh=new D,vo=new D,yo=new D,pa=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fh.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),yo.copy(this.origin).sub(fh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vo),o=yo.dot(this.direction),l=-yo.dot(vo),c=yo.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fh).addScaledVector(vo,u),d}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,T=n.z-a.z,S=Math.abs(l),b=Math.abs(c),M=Math.abs(h),x,y,A,L,P,Q,R,N,O,H,I,F;if(S>=b&&S>=M?(A=l,Q=f,O=p,F=g,l>=0?(x=c,y=h,L=u,P=d,R=_,N=m,H=v,I=T):(x=h,y=c,L=d,P=u,R=m,N=_,H=T,I=v)):b>=M?(A=c,Q=u,O=_,F=v,c>=0?(x=h,y=l,L=d,P=f,R=m,N=p,H=T,I=g):(x=l,y=h,L=f,P=d,R=p,N=m,H=g,I=T)):(A=h,Q=d,O=m,F=T,h>=0?(x=l,y=c,L=f,P=u,R=p,N=_,H=g,I=v):(x=c,y=l,L=u,P=f,R=_,N=p,H=v,I=g)),A===0)return null;let z=x/A,U=y/A,oe=1/A,q=L-z*Q,Ee=P-U*Q,B=R-z*O,K=N-U*O,te=H-z*F,ie=I-U*F,ne=te*K-ie*B,pe=q*ie-Ee*te,ee=B*Ee-K*q;if(s){if(ne<0||pe<0||ee<0)return null}else if((ne<0||pe<0||ee<0)&&(ne>0||pe>0||ee>0))return null;let he=ne+pe+ee;if(he===0)return null;let ye=oe*(ne*Q+pe*O+ee*F);return(he>0?ye<0:ye>0)?null:this.at(ye/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},df=new Tt,Us=new pa,Mo=new is,pf=new D,So=new D,Eo=new D,To=new D,mf=new D,gf=new D,xf=new D,Lo=new Me,wo=new Me,bo=new Me,dh=new Zt,Ao=new Zt,_f=new D,Ro=new D,me=class extends Wt{constructor(e=new Jt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ao.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(dh.fromBufferAttribute(a[c],t),o?Ao.addScaledVector(dh,f):Ao.addScaledVector(dh.sub(n),f))}n.add(Ao)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(Mo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Mo,pf)===null||Us.origin.distanceToSquared(pf)>(e.far-e.near)**2))&&(df.copy(r).invert(),Us.copy(e.ray).applyMatrix4(df),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,b=T;S<b;S+=3){let M=o.getX(S),x=o.getX(S+1),y=o.getX(S+2);s=Co(this,g,e,n,c,h,f,M,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);s=Co(this,a,e,n,c,h,f,v,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,b=T;S<b;S+=3){let M=S,x=S+1,y=S+2;s=Co(this,g,e,n,c,h,f,M,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,T=m+1,S=m+2;s=Co(this,a,e,n,c,h,f,v,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function O0(i,e,t,n,s,r,a,o){let l;if(e.side===Un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===gs,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ro);return c<t.near||c>t.far?null:{distance:c,point:Ro.clone(),object:i}}function Co(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,So),i.getVertexAttribute("position",l,Eo),i.getVertexAttribute("position",c,To);let h=O0(i,e,t,n,So,Eo,To,_f);if(h){let f=new D;Er.getBarycoord(_f,So,Eo,To,f),s&&(i.getVertexAttribute("uv",o,Lo),i.getVertexAttribute("uv",l,wo),i.getVertexAttribute("uv",c,bo),h.uv=new Me().addScaledVector(Lo,f.x).addScaledVector(wo,f.y).addScaledVector(bo,f.z)),r&&(i.getVertexAttribute("uv1",o,Lo),i.getVertexAttribute("uv1",l,wo),i.getVertexAttribute("uv1",c,bo),h.uv1=new Me().addScaledVector(Lo,f.x).addScaledVector(wo,f.y).addScaledVector(bo,f.z)),a&&(i.getVertexAttribute("normal",o,mf),i.getVertexAttribute("normal",l,gf),i.getVertexAttribute("normal",c,xf),h.normal=new D().addScaledVector(mf,f.x).addScaledVector(gf,f.y).addScaledVector(xf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Er.getNormal(So,Eo,To,u.normal),h.face=u,h.barycoord=f}return h}var ma=class extends Dn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ln,h=ln,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=class extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new Tt,vf=new Tt,Qo=[],yf=new Vi,B0=new Tt,jr=new me,ea=new is,Jn=class extends me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,B0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),yf.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(yf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),ea.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),vf.multiplyMatrices(n,dr),jr.matrixWorld=vf,jr.raycast(e,Qo);for(let a=0,o=Qo.length;a<o;a++){let l=Qo[a];l.instanceId=r,l.object=this,t.push(l)}Qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(s*this.count),s,this.count,Cl,$n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fs=new is,H0=new Me(.5,.5),Po=new D,us=class{constructor(e=new Ri,t=new Ri,n=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],T=r[13],S=r[14],b=r[15];if(s[0].setComponents(c-a,d-h,g-p,b-v).normalize(),s[1].setComponents(c+a,d+h,g+p,b+v).normalize(),s[2].setComponents(c+o,d+f,g+_,b+T).normalize(),s[3].setComponents(c-o,d-f,g-_,b-T).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,d-u,g-m,b-S).normalize();else if(s[4].setComponents(c-l,d-u,g-m,b-S).normalize(),t===di)s[5].setComponents(c+l,d+u,g+m,b+S).normalize();else if(t===vr)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=H0.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mf=new Tt,tl=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(Mf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var nl=class extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sf=new Tt,Sh=new pa,Io=new is,Do=new D,ga=class extends Wt{constructor(e=new Jt,t=new nl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Sf.copy(s).invert(),Sh.copy(e.ray).applyMatrix4(Sf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,_=d;p<_;p++){let m=c.getX(p);Do.fromBufferAttribute(f,m),Ef(Do,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,_=d;p<_;p++)Do.fromBufferAttribute(f,p),Ef(Do,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ef(i,e,t,n,s,r,a){let o=Sh.distanceSqToPoint(i);if(o<t){let l=new D;Sh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xa=class extends Dn{constructor(e=[],t=rs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Os=class extends Dn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends Dn{constructor(e,t,n=Ni,s,r,a,o=ln,l=ln,c,h=ki,f=1){if(h!==ki&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_a=class extends ss{constructor(e,t=Ni,n=rs,s,r,a=ln,o=ln,l,c=ki){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},va=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ft=class i extends Jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(f,2));function p(_,m,g,v,T,S,b,M,x,y,A){let L=S/x,P=b/y,Q=S/2,R=b/2,N=M/2,O=x+1,H=y+1,I=0,F=0,z=new D;for(let U=0;U<H;U++){let oe=U*P-R;for(let q=0;q<O;q++){let Ee=q*L-Q;z[_]=Ee*v,z[m]=oe*T,z[g]=N,c.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[g]=M>0?1:-1,h.push(z.x,z.y,z.z),f.push(q/x),f.push(1-U/y),I+=1}}for(let U=0;U<y;U++)for(let oe=0;oe<x;oe++){let q=u+oe+O*U,Ee=u+oe+O*(U+1),B=u+(oe+1)+O*(U+1),K=u+(oe+1)+O*U;l.push(q,Ee,K),l.push(Ee,B,K),F+=6}o.addGroup(d,F,A),d+=F,u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Qt=class i extends Jt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=n*2+r,_=s+1,m=new D,g=new D;for(let v=0;v<=p;v++){let T=0,S=0,b=0,M=0;if(v<=n){let A=v/n,L=A*Math.PI/2;S=-h-e*Math.cos(L),b=e*Math.sin(L),M=-e*Math.cos(L),T=A*f}else if(v<=n+r){let A=(v-n)/r;S=-h+A*t,b=e,M=0,T=f+A*u}else{let A=(v-n-r)/n,L=A*Math.PI/2;S=h+e*Math.sin(L),b=e*Math.cos(L),M=e*Math.sin(L),T=f+u+A*f}let x=Math.max(0,Math.min(1,T/d)),y=0;v===0?y=-.5/s:v===p&&(y=.5/s);for(let A=0;A<=s;A++){let L=A/s,P=L*Math.PI*2,Q=Math.sin(P),R=Math.cos(P);g.x=-b*R,g.y=S,g.z=b*Q,o.push(g.x,g.y,g.z),m.set(-b*R,M,b*Q),m.normalize(),l.push(m.x,m.y,m.z),c.push(L+y,x)}if(v>0){let A=(v-1)*_;for(let L=0;L<s;L++){let P=A+L,Q=A+L+1,R=v*_+L,N=v*_+L+1;a.push(P,Q,R),a.push(Q,N,R)}}}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},gi=class i extends Jt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mt=class i extends Jt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(d,2));function v(){let S=new D,b=new D,M=0,x=(t-e)/n;for(let y=0;y<=r;y++){let A=[],L=y/r,P=L*(t-e)+e;for(let Q=0;Q<=s;Q++){let R=Q/s,N=R*l+o,O=Math.sin(N),H=Math.cos(N);b.x=P*O,b.y=-L*n+m,b.z=P*H,f.push(b.x,b.y,b.z),S.set(O,x,H).normalize(),u.push(S.x,S.y,S.z),d.push(R,1-L),A.push(p++)}_.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let L=_[A][y],P=_[A+1][y],Q=_[A+1][y+1],R=_[A][y+1];(e>0||A!==0)&&(h.push(L,P,R),M+=3),(t>0||A!==r-1)&&(h.push(P,Q,R),M+=3)}c.addGroup(g,M,0),g+=M}function T(S){let b=p,M=new Me,x=new D,y=0,A=S===!0?e:t,L=S===!0?1:-1;for(let Q=1;Q<=s;Q++)f.push(0,m*L,0),u.push(0,L,0),d.push(.5,.5),p++;let P=p;for(let Q=0;Q<=s;Q++){let N=Q/s*l+o,O=Math.cos(N),H=Math.sin(N);x.x=A*H,x.y=m*L,x.z=A*O,f.push(x.x,x.y,x.z),u.push(0,L,0),M.x=O*.5+.5,M.y=H*.5*L+.5,d.push(M.x,M.y),p++}for(let Q=0;Q<s;Q++){let R=b+Q,N=P+Q;S===!0?h.push(N,N+1,R):h.push(N+1,N,R),y+=3}c.addGroup(g,y,S===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jn=class i extends mt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},il=class i extends Jt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new D,S=new D,b=new D;for(let M=0;M<t.length;M+=3)d(t[M+0],T),d(t[M+1],S),d(t[M+2],b),l(T,S,b,v)}function l(v,T,S,b){let M=b+1,x=[];for(let y=0;y<=M;y++){x[y]=[];let A=v.clone().lerp(S,y/M),L=T.clone().lerp(S,y/M),P=M-y;for(let Q=0;Q<=P;Q++)Q===0&&y===M?x[y][Q]=A:x[y][Q]=A.clone().lerp(L,Q/P)}for(let y=0;y<M;y++)for(let A=0;A<2*(M-y)-1;A++){let L=Math.floor(A/2);A%2===0?(u(x[y][L+1]),u(x[y+1][L]),u(x[y][L])):(u(x[y][L+1]),u(x[y+1][L+1]),u(x[y+1][L]))}}function c(v){let T=new D;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(v),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){let v=new D;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let S=m(v)/2/Math.PI+.5,b=g(v)/Math.PI+.5;a.push(S,1-b)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let T=a[v+0],S=a[v+2],b=a[v+4],M=Math.max(T,S,b),x=Math.min(T,S,b);M>.9&&x<.1&&(T<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,T){let S=v*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function p(){let v=new D,T=new D,S=new D,b=new D,M=new Me,x=new Me,y=new Me;for(let A=0,L=0;A<r.length;A+=9,L+=6){v.set(r[A+0],r[A+1],r[A+2]),T.set(r[A+3],r[A+4],r[A+5]),S.set(r[A+6],r[A+7],r[A+8]),M.set(a[L+0],a[L+1]),x.set(a[L+2],a[L+3]),y.set(a[L+4],a[L+5]),b.copy(v).add(T).add(S).divideScalar(3);let P=m(b);_(M,L+0,v,P),_(x,L+2,T,P),_(y,L+4,S,P)}}function _(v,T,S,b){b<0&&v.x===1&&(a[T]=v.x-1),S.x===0&&S.z===0&&(a[T]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ar=class extends ri{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sl=class extends Ar{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Tf=new D,Lf=new D,ph=new nu,mh=new nu,gh=new nu,fs=class extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lf.subVectors(s[0],s[1]).add(s[0]),c=Lf);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Tf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ph.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,m),mh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,m),gh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),mh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),gh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(ph.calc(l),mh.calc(l),gh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function z0(i,e){let t=1-i;return t*t*e}function k0(i,e){return 2*(1-i)*i*e}function G0(i,e){return i*i*e}function na(i,e,t,n){return z0(i,e)+k0(i,t)+G0(i,n)}function V0(i,e){let t=1-i;return t*t*t*e}function W0(i,e){let t=1-i;return 3*t*t*i*e}function X0(i,e){return 3*(1-i)*i*i*e}function q0(i,e){return i*i*i*e}function ia(i,e,t,n,s){return V0(i,e)+W0(i,t)+X0(i,n)+q0(i,s)}var ya=class extends ri{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,s.x,r.x,a.x,o.x),ia(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rl=class extends ri{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,s.x,r.x,a.x,o.x),ia(e,s.y,r.y,a.y,o.y),ia(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends ri{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends ri{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends ri{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pi=class extends ri{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y),na(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(wf(o,l.x,c.x,h.x,f.x),wf(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:fs,CubicBezierCurve:ya,CubicBezierCurve3:rl,EllipseCurve:Ar,LineCurve:Ma,LineCurve3:al,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:Pi,SplineCurve:Ea}),ll=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ol[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xi=class extends ll{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ma(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Sa(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ya(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ar(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qt=class extends xi{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new xi().fromJSON(s))}return this}};function Y0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Td(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=j0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Ta(r,a,t,o,l,c,0),a}function Td(i,e,t,n,s){let r;if(s===h1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=bf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=bf(a/n|0,i[a],i[a+1],r);return r&&Rr(r,r.next)&&(wa(r),r=r.next),r}function Bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rr(t,t.next)||on(t.prev,t,t.next)===0)){if(wa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ta(i,e,t,n,s,r,a){if(!i)return;!a&&r&&s1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?J0(i,n,s,r):Z0(i)){e.push(l.i,i.i,c.i),wa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$0(Bs(i),e),Ta(i,e,t,n,s,r,2)):a===2&&K0(i,e,t,n,s,r):Ta(Bs(i),e,t,n,s,r,1);break}}}function Z0(i){let e=i.prev,t=i,n=i.next;if(on(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&ta(s,o,r,l,a,c,p.x,p.y)&&on(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function J0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(on(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),_=Math.max(o,l,c),m=Math.max(h,f,u),g=Eh(d,p,e,t,n),v=Eh(_,m,e,t,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=g&&S&&S.z<=v;){if(T.x>=d&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&ta(o,h,l,f,c,u,T.x,T.y)&&on(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&ta(o,h,l,f,c,u,S.x,S.y)&&on(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&ta(o,h,l,f,c,u,T.x,T.y)&&on(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&ta(o,h,l,f,c,u,S.x,S.y)&&on(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function $0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Rr(n,s)&&wd(n,t,t.next,s)&&La(n,s)&&La(s,n)&&(e.push(n.i,t.i,s.i),wa(t),wa(t.next),t=i=s),t=t.next}while(t!==i);return Bs(t)}function K0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&o1(a,o)){let l=bd(a,o);a=Bs(a,a.next),l=Bs(l,l.next),Ta(a,e,t,n,s,r,0),Ta(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function j0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Td(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(a1(c))}s.sort(e1);for(let r=0;r<s.length;r++)t=t1(s[r],t);return t}function e1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function t1(i,e){let t=n1(i,e);if(!t)return e;let n=bd(t,i);return Bs(n,n.next),Bs(t,t.next)}function n1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Rr(i,t))return t;do{if(Rr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ld(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);La(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&i1(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function i1(i,e){return on(i.prev,i,e.prev)<0&&on(e.next,i,i.next)<0}function s1(i,e,t,n){let s=i;do s.z===0&&(s.z=Eh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r1(s)}function r1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Eh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function a1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ld(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ta(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ld(i,e,t,n,s,r,a,o)}function o1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!l1(i,e)&&(La(i,e)&&La(e,i)&&c1(i,e)&&(on(i.prev,i,e.prev)||on(i,e.prev,e))||Rr(i,e)&&on(i.prev,i,i.next)>0&&on(e.prev,e,e.next)>0)}function on(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rr(i,e){return i.x===e.x&&i.y===e.y}function wd(i,e,t,n){let s=Uo(on(i,e,t)),r=Uo(on(i,e,n)),a=Uo(on(t,n,i)),o=Uo(on(t,n,e));return!!(s!==r&&a!==o||s===0&&No(i,t,e)||r===0&&No(i,n,e)||a===0&&No(t,i,n)||o===0&&No(t,e,n))}function No(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Uo(i){return i>0?1:i<0?-1:0}function l1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function La(i,e){return on(i.prev,i,i.next)<0?on(i,e,i.next)>=0&&on(i,i.prev,e)>=0:on(i,e,i.prev)<0||on(i,i.next,e)<0}function c1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function bd(i,e){let t=Th(i.i,i.x,i.y),n=Th(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bf(i,e,t,n){let s=Th(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Th(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Lh=class{static triangulate(e,t,n=2){return Y0(e,t,n)}},Ci=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Af(e),Rf(n,e);let a=e.length;t.forEach(Af);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Rf(n,t[l]);let o=Lh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Af(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var dn=class i extends Jt{constructor(e=new qt([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:u1,T,S=!1,b,M,x,y;if(g){T=g.getSpacedPoints(h),S=!0,u=!1;let Y=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,Y),M=new D,x=new D,y=new D}u||(m=0,d=0,p=0,_=0);let A=o.extractPoints(c),L=A.shape,P=A.holes;!Ci.isClockWise(L)&&(L=L.reverse());for(let Y=0,re=P.length;Y<re;Y++){let le=P[Y];Ci.isClockWise(le)&&(P[Y]=le.reverse())}function R(Y){let le=10000000000000001e-36,Ae=Y[0];for(let Te=1;Te<=Y.length;Te++){let Ue=Te%Y.length,fe=Y[Ue],Qe=fe.x-Ae.x,be=fe.y-Ae.y,qe=Qe*Qe+be*be,V=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(Ae.x),Math.abs(Ae.y)),st=le*V*V;if(qe<=st){Y.splice(Ue,1),Te--;continue}Ae=fe}}R(L),P.forEach(R);let N=P.length,O=L;for(let Y=0;Y<N;Y++){let re=P[Y];L=L.concat(re)}function H(Y,re,le){return re||rt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(re,le)}let I=L.length;function F(Y,re,le){let Ae,Te,Ue,fe=Y.x-re.x,Qe=Y.y-re.y,be=le.x-Y.x,qe=le.y-Y.y,V=fe*fe+Qe*Qe,st=fe*qe-Qe*be;if(Math.abs(st)>Number.EPSILON){let Z=Math.sqrt(V),Le=Math.sqrt(be*be+qe*qe),de=re.x-Qe/Z,ze=re.y+fe/Z,Fe=le.x-qe/Le,Se=le.y+be/Le,C=((Fe-de)*qe-(Se-ze)*be)/(fe*qe-Qe*be);Ae=de+fe*C-Y.x,Te=ze+Qe*C-Y.y;let E=Ae*Ae+Te*Te;if(E<=2)return new Me(Ae,Te);Ue=Math.sqrt(E/2)}else{let Z=!1;fe>Number.EPSILON?be>Number.EPSILON&&(Z=!0):fe<-Number.EPSILON?be<-Number.EPSILON&&(Z=!0):Math.sign(Qe)===Math.sign(qe)&&(Z=!0),Z?(Ae=-Qe,Te=fe,Ue=Math.sqrt(V)):(Ae=fe,Te=Qe,Ue=Math.sqrt(V/2))}return new Me(Ae/Ue,Te/Ue)}let z=[];for(let Y=0,re=O.length,le=re-1,Ae=Y+1;Y<re;Y++,le++,Ae++)le===re&&(le=0),Ae===re&&(Ae=0),z[Y]=F(O[Y],O[le],O[Ae]);let U=[],oe,q=z.concat();for(let Y=0,re=N;Y<re;Y++){let le=P[Y];oe=[];for(let Ae=0,Te=le.length,Ue=Te-1,fe=Ae+1;Ae<Te;Ae++,Ue++,fe++)Ue===Te&&(Ue=0),fe===Te&&(fe=0),oe[Ae]=F(le[Ae],le[Ue],le[fe]);U.push(oe),q=q.concat(oe)}let Ee;if(m===0)Ee=Ci.triangulateShape(O,P);else{let Y=[],re=[];for(let le=0;le<m;le++){let Ae=le/m,Te=d*Math.cos(Ae*Math.PI/2),Ue=p*Math.sin(Ae*Math.PI/2)+_;for(let fe=0,Qe=O.length;fe<Qe;fe++){let be=H(O[fe],z[fe],Ue);pe(be.x,be.y,-Te),Ae===0&&Y.push(be)}for(let fe=0,Qe=N;fe<Qe;fe++){let be=P[fe];oe=U[fe];let qe=[];for(let V=0,st=be.length;V<st;V++){let Z=H(be[V],oe[V],Ue);pe(Z.x,Z.y,-Te),Ae===0&&qe.push(Z)}Ae===0&&re.push(qe)}}Ee=Ci.triangulateShape(Y,re)}let B=Ee.length,K=p+_;for(let Y=0;Y<I;Y++){let re=u?H(L[Y],q[Y],K):L[Y];S?(x.copy(b.normals[0]).multiplyScalar(re.x),M.copy(b.binormals[0]).multiplyScalar(re.y),y.copy(T[0]).add(x).add(M),pe(y.x,y.y,y.z)):pe(re.x,re.y,0)}for(let Y=1;Y<=h;Y++)for(let re=0;re<I;re++){let le=u?H(L[re],q[re],K):L[re];S?(x.copy(b.normals[Y]).multiplyScalar(le.x),M.copy(b.binormals[Y]).multiplyScalar(le.y),y.copy(T[Y]).add(x).add(M),pe(y.x,y.y,y.z)):pe(le.x,le.y,f/h*Y)}for(let Y=m-1;Y>=0;Y--){let re=Y/m,le=d*Math.cos(re*Math.PI/2),Ae=p*Math.sin(re*Math.PI/2)+_;for(let Te=0,Ue=O.length;Te<Ue;Te++){let fe=H(O[Te],z[Te],Ae);pe(fe.x,fe.y,f+le)}for(let Te=0,Ue=P.length;Te<Ue;Te++){let fe=P[Te];oe=U[Te];for(let Qe=0,be=fe.length;Qe<be;Qe++){let qe=H(fe[Qe],oe[Qe],Ae);S?pe(qe.x,qe.y+T[h-1].y,T[h-1].x+le):pe(qe.x,qe.y,f+le)}}}te(),ie();function te(){let Y=s.length/3;if(u){let re=0,le=I*re;for(let Ae=0;Ae<B;Ae++){let Te=Ee[Ae];ee(Te[2]+le,Te[1]+le,Te[0]+le)}re=h+m*2,le=I*re;for(let Ae=0;Ae<B;Ae++){let Te=Ee[Ae];ee(Te[0]+le,Te[1]+le,Te[2]+le)}}else{for(let re=0;re<B;re++){let le=Ee[re];ee(le[2],le[1],le[0])}for(let re=0;re<B;re++){let le=Ee[re];ee(le[0]+I*h,le[1]+I*h,le[2]+I*h)}}n.addGroup(Y,s.length/3-Y,0)}function ie(){let Y=s.length/3,re=0;ne(O,re),re+=O.length;for(let le=0,Ae=P.length;le<Ae;le++){let Te=P[le];ne(Te,re),re+=Te.length}n.addGroup(Y,s.length/3-Y,1)}function ne(Y,re){let le=Y.length;for(;--le>=0;){let Ae=le,Te=le-1;Te<0&&(Te=Y.length-1);for(let Ue=0,fe=h+m*2;Ue<fe;Ue++){let Qe=I*Ue,be=I*(Ue+1),qe=re+Ae+Qe,V=re+Te+Qe,st=re+Te+be,Z=re+Ae+be;he(qe,V,st,Z)}}}function pe(Y,re,le){l.push(Y),l.push(re),l.push(le)}function ee(Y,re,le){ye(Y),ye(re),ye(le);let Ae=s.length/3,Te=v.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);J(Te[0]),J(Te[1]),J(Te[2])}function he(Y,re,le,Ae){ye(Y),ye(re),ye(Ae),ye(re),ye(le),ye(Ae);let Te=s.length/3,Ue=v.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);J(Ue[0]),J(Ue[1]),J(Ue[3]),J(Ue[1]),J(Ue[2]),J(Ue[3])}function ye(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function J(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return f1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ol[s.type]().fromJSON(s)),new i(n,e.options)}},u1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-f),new Me(u,1-p),new Me(_,1-g)]:[new Me(o,1-l),new Me(h,1-f),new Me(d,1-p),new Me(m,1-g)]}};function f1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Cr=class i extends il{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Nn=class i extends Jt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new D,u=new Me,d=new D,p=new D,_=new D,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=t;v++){let T=n+v*h*s,S=Math.sin(T),b=Math.cos(T);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*S,f.y=e[M].y,f.z=e[M].x*b,a.push(f.x,f.y,f.z),u.x=v/t,u.y=M/(e.length-1),o.push(u.x,u.y);let x=l[3*M+0]*S,y=l[3*M+1],A=l[3*M+0]*b;c.push(x,y,A)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let S=T+v*e.length,b=S,M=S+e.length,x=S+e.length+1,y=S+1;r.push(b,M,y),r.push(x,y,M)}this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Mt=class i extends Jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let T=0;T<c;T++){let S=T*f-r;p.push(S,-v,0),_.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let T=v+c*g,S=v+c*(g+1),b=v+1+c*(g+1),M=v+1+c*g;d.push(T,S,M),d.push(S,b,M)}this.setIndex(d),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ii=class i extends Jt{constructor(e=new qt([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(r,3)),this.setAttribute("uv",new ht(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Ci.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];Ci.isClockWise(v)===!0&&(p[m]=v.reverse())}let _=Ci.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){let v=_[m],T=v[0]+f,S=v[1]+f,b=v[2]+f;n.push(T,S,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return d1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function d1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var dt=class i extends Jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new D,u=new D,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],T=g/n,S=a+T*o,b=e*Math.cos(S),M=Math.sqrt(e*e-b*b),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let A=y/t,L=s+A*r;f.x=-M*Math.cos(L),f.y=b,f.z=M*Math.sin(L),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(A+x,1-T),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let T=h[g][v+1],S=h[g][v],b=h[g+1][v],M=h[g+1][v+1];(g!==0||a>0)&&d.push(T,S,M),(g!==n-1||l<Math.PI)&&d.push(S,b,M)}this.setIndex(d),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zt=class i extends Jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new D,d=new D,p=new D;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(g,v,S),l.push(v,T,S)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ai=class i extends Jt{constructor(e=new Pi(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new Me,h=new D,f=[],u=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(d,2));function _(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),v(),g()}function m(T){h=e.getPointAt(T/t,h);let S=a.normals[T],b=a.binormals[T];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,y=Math.sin(x),A=-Math.cos(x);l.x=A*S.x+y*b.x,l.y=A*S.y+y*b.y,l.z=A*S.z+y*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=t;T++)for(let S=1;S<=s;S++){let b=(s+1)*(T-1)+(S-1),M=(s+1)*T+(S-1),x=(s+1)*T+S,y=(s+1)*(T-1)+S;p.push(b,M,y),p.push(M,x,y)}}function v(){for(let T=0;T<=t;T++)for(let S=0;S<=s;S++)c.x=T/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ol[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Di=class extends mi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Cf(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Cf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=Ys(i[t]);for(let s in n)e[s]=n[s]}return e}function Cf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function p1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function iu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Ad={clone:Ys,merge:Wn},m1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m1,this.fragmentShader=g1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=p1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cl=class extends kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ba=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Aa=class extends mi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Ll,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:r=e,o=2*t-n;break;case Mh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:a=e,l=2*n-t;break;case Mh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,T=(-1-d)*m+(1.5+d)*_+.5*p,S=d*m-d*_;for(let b=0;b!==o;++b)r[b]=g*a[h+b]+v*a[c+b]+T*a[l+b]+S*a[f+b];return r}},dl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},pl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ml=class extends ds{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=d*u+p*2,v=f[g],T=f[g+1],S=e*u+p*2,b=h[S],M=h[S+1],x=_1(n,t,v,b,s);r[p]=Rd(x,_,T,M,m)}return r}};function Rd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function x1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function _1(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Rd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=x1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fo(e.settings)&&(n.settings={inTangents:pr(e.settings.inTangents,Array),outTangents:pr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sa:t=this.InterpolantFactoryMethodDiscrete;break;case $o:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break;case _h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fo(this.settings)&&(Qf(this.settings.inTangents,e),Qf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fo(this.settings)&&(Pf(this.settings.inTangents,e),Pf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&v0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let _=t[f+p];if(_!==t[u+p]||_!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=$o;var ps=class extends oi{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=sa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};gl.prototype.ValueTypeName="color";var xl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};xl.prototype.ValueTypeName="number";var _l=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends oi{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=sa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};vl.prototype.ValueTypeName="vector";var yl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cd=new yl,Ml=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ca=class extends Hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xh=new Tt,If=new D,Df=new D,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;If.setFromMatrixPosition(e.matrixWorld),t.position.copy(If),Df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oo=new D,Bo=new an,Hi=new D,Qa=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oo,Bo,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Oo,Bo,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new D,Nf=new Me,Uf=new Me,ft=class extends Qa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Nf,Uf),t.subVectors(Uf,Nf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wh=class extends Qr{constructor(){super(new ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ca*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},zs=class extends Hs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new wh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bh=class extends Qr{constructor(){super(new ft(90,1,.5,500)),this.isPointLightShadow=!0}},Wi=class extends Hs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ks=class extends Qa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ah=class extends Qr{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pa=class extends Hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ia=class extends Jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var mr=-90,gr=1,Pr=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ft(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new ft(mr,gr,e,t);r.layers=this.layers,this.add(r);let a=new ft(mr,gr,e,t);a.layers=this.layers,this.add(a);let o=new ft(mr,gr,e,t);o.layers=this.layers,this.add(o);let l=new ft(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new ft(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sl=class extends ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var su="\\[\\]\\.:\\/",v1=new RegExp("["+su+"]","g"),ru="[^"+su+"]",y1="[^"+su.replace("\\.","")+"]",M1=/((?:WC+[\/:])*)/.source.replace("WC",ru),S1=/(WCOD+)?/.source.replace("WCOD",y1),E1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),T1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),L1=new RegExp("^"+M1+S1+E1+T1+"$"),w1=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"],Rh=class{constructor(e,t,n){let s=n||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v1,"")}static parseTrackName(e){let t=L1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);w1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(n)||Ho.includes(t.objectIndex)||Ho.includes(s)||Ho.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=Rh;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u5=new Float32Array(1);var uu=class uu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};uu.prototype.isMatrix2=!0;var Ch=uu,Ff=new Me,El=class{constructor(e=new Me(1/0,1/0),t=new Me(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ff.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ff).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Da=class{constructor(){this.type="ShapePath",this.color=new $e,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new xi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],_=c[d];p.y>l.y!=_.y>l.y&&l.x<(_.x-p.x)*(l.y-p.y)/(_.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new Me);if(e(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let _=l[p],m=l[(p+1)%d];if(_.y>f!=m.y>f){let g=_.x+(f-_.y)*(m.x-_.x)/(m.y-_.y);u.push(g)}}return u.length>1&&(u.sort((p,_)=>p-_),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(ot('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Ci.area(c);if(h===0)continue;let f=new El;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new qt;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new xi;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function au(i,e,t,n){let s=b1(n);switch(t){case Zh:return i*e;case Cl:return i*e/s.components*s.byteLength;case Ql:return i*e/s.components*s.byteLength;case vs:return i*e*2/s.components*s.byteLength;case Pl:return i*e*2/s.components*s.byteLength;case Jh:return i*e*3/s.components*s.byteLength;case Ui:return i*e*4/s.components*s.byteLength;case Il:return i*e*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:case Fl:return Math.max(i,16)*Math.max(e,8)/4;case Dl:case Ul:return Math.max(i,8)*Math.max(e,8)/2;case Ol:case Bl:case zl:case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hl:case za:case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sc:case rc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ka:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b1(i){switch(i){case ei:case Wh:return{byteLength:1,components:1};case Dr:case Xh:case li:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case Ni:case bl:case $n:return{byteLength:4,components:1};case qh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function I1(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var D1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N1=`#ifdef USE_ALPHAHASH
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
#endif`,U1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H1=`#ifdef USE_AOMAP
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
#endif`,z1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k1=`#ifdef USE_BATCHING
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
#endif`,G1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q1=`#ifdef USE_IRIDESCENCE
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
#endif`,Y1=`#ifdef USE_BUMPMAP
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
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
#endif`,ym=`#ifdef USE_GRADIENTMAP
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
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lm=`#ifdef USE_ANISOTROPY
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
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Qm=`uniform sampler2D dfgLUT;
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
}`,Pm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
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
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n2=`#ifdef USE_NORMALMAP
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
#endif`,i2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_2=`float getShadowMask() {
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
}`,v2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y2=`#ifdef USE_SKINNING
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
#endif`,M2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S2=`#ifdef USE_SKINNING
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
#endif`,E2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b2=`#ifdef USE_TRANSMISSION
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
#endif`,A2=`#ifdef USE_TRANSMISSION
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D2=`uniform sampler2D t2D;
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
}`,N2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U2=`uniform float backgroundBlurriness;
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
}`,F2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B2=`#include <common>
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
}`,H2=`#if DEPTH_PACKING == 3200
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
}`,z2=`#define DISTANCE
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
}`,k2=`#define DISTANCE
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
}`,G2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W2=`uniform float scale;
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
}`,X2=`uniform vec3 diffuse;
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
}`,q2=`#include <common>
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
}`,Y2=`uniform vec3 diffuse;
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
}`,Z2=`#define LAMBERT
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
}`,J2=`#define LAMBERT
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
}`,$2=`#define MATCAP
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
}`,K2=`#define MATCAP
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
}`,j2=`#define NORMAL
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
}`,e3=`#define NORMAL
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
}`,t3=`#define PHONG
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
}`,n3=`#define PHONG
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
}`,i3=`#define STANDARD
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
}`,s3=`#define STANDARD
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
}`,r3=`#define TOON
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
}`,a3=`#define TOON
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
}`,o3=`uniform float size;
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
}`,l3=`uniform vec3 diffuse;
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
}`,c3=`#include <common>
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
}`,h3=`uniform vec3 color;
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
}`,u3=`uniform float rotation;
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
}`,f3=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:D1,alphahash_pars_fragment:N1,alphamap_fragment:U1,alphamap_pars_fragment:F1,alphatest_fragment:O1,alphatest_pars_fragment:B1,aomap_fragment:H1,aomap_pars_fragment:z1,batching_pars_vertex:k1,batching_vertex:G1,begin_vertex:V1,beginnormal_vertex:W1,bsdfs:X1,iridescence_fragment:q1,bumpmap_pars_fragment:Y1,clipping_planes_fragment:Z1,clipping_planes_pars_fragment:J1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:K1,color_fragment:j1,color_pars_fragment:em,color_pars_vertex:tm,color_vertex:nm,common:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Lm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:vm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:Mm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:Em,lights_pars_begin:Tm,lights_toon_fragment:wm,lights_toon_pars_fragment:bm,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Qm,lights_fragment_begin:Pm,lights_fragment_maps:Im,lights_fragment_end:Dm,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:Hm,map_pars_fragment:zm,map_particle_fragment:km,map_particle_pars_fragment:Gm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:jm,normal_pars_vertex:e2,normal_vertex:t2,normalmap_pars_fragment:n2,clearcoat_normal_fragment_begin:i2,clearcoat_normal_fragment_maps:s2,clearcoat_pars_fragment:r2,iridescence_pars_fragment:a2,opaque_fragment:o2,packing:l2,premultiplied_alpha_fragment:c2,project_vertex:h2,dithering_fragment:u2,dithering_pars_fragment:f2,roughnessmap_fragment:d2,roughnessmap_pars_fragment:p2,shadowmap_pars_fragment:m2,shadowmap_pars_vertex:g2,shadowmap_vertex:x2,shadowmask_pars_fragment:_2,skinbase_vertex:v2,skinning_pars_vertex:y2,skinning_vertex:M2,skinnormal_vertex:S2,specularmap_fragment:E2,specularmap_pars_fragment:T2,tonemapping_fragment:L2,tonemapping_pars_fragment:w2,transmission_fragment:b2,transmission_pars_fragment:A2,uv_pars_fragment:R2,uv_pars_vertex:C2,uv_vertex:Q2,worldpos_vertex:P2,background_vert:I2,background_frag:D2,backgroundCube_vert:N2,backgroundCube_frag:U2,cube_vert:F2,cube_frag:O2,depth_vert:B2,depth_frag:H2,distance_vert:z2,distance_frag:k2,equirect_vert:G2,equirect_frag:V2,linedashed_vert:W2,linedashed_frag:X2,meshbasic_vert:q2,meshbasic_frag:Y2,meshlambert_vert:Z2,meshlambert_frag:J2,meshmatcap_vert:$2,meshmatcap_frag:K2,meshnormal_vert:j2,meshnormal_frag:e3,meshphong_vert:t3,meshphong_frag:n3,meshphysical_vert:i3,meshphysical_frag:s3,meshtoon_vert:r3,meshtoon_frag:a3,points_vert:o3,points_frag:l3,shadow_vert:c3,shadow_frag:h3,sprite_vert:u3,sprite_frag:f3},Xa=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ft(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Vs});r.uniforms.tEquirect.value=t;let a=new me(s,r),o=t.minFilter;return t.minFilter===Xs&&(t.minFilter=In),new Pr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},pc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new me(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===rs||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mc(i,e,t){return new Xa(i,{minFilter:Xs,generateMipmaps:e,type:li,colorSpace:ra,depthBuffer:t})}function Fr(i,e,t){return new kt({name:i,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:Un,blending:Vs,depthTest:!1,depthWrite:!1})}function Qd(i){return Fr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pd(i){return Fr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d3=256,Id=256,p3=512,pu=class{constructor(e){this._cubeMapGenerator=new pc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(hc(6/r),16),d3),o=Math.min(2*a,Id),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mc(a,!1,!1),n.texture.minFilter=In);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=m3());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===rs||e.mapping===_s?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hc(s),Id),p3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function m3(){return Fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Yi={basic:{uniforms:Wn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Wn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Wn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Wn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Wn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new $e(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Wn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Wn([We.points,We.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Wn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Wn([We.common,We.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Wn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Wn([We.sprite,We.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Wn([We.common,We.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Wn([We.lights,We.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Yi.physical={uniforms:Wn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var fc={r:0,b:0,g:0},g3=new Tt,jd=new ut;jd.set(-1,0,0,0,1,0,0,0,1);function x3(i,e,t,n,s,r){let a=new $e(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function _(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let x=M.mapping;(x===rs||x===_s||x===Na||x===Ua)&&b.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(b):M=e.get(M)}return M}function m(b){let M=b.background,x=d.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(b,x));let y=b.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==y){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new pu(i)),x.renderTarget=p.fromTexture(M,y,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(b){let M=!1,x=_(b);x===null?T(a,o):x&&x.isColor&&(T(x,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new me(new Ft(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:Ys(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g3.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jd),c.material.toneMapped=At.getTransfer(x.colorSpace)!==Ut,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new me(new Mt(2,2),new kt({name:"BackgroundMaterial",uniforms:Ys(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=At.getTransfer(x.colorSpace)!==Ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function T(b,M){b.getRGB(fc,iu(i)),t.buffers.color.setClear(fc.r,fc.g,fc.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,T(a,o)},render:g,addToRenderList:v,dispose:S}}function _3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,Q,R,N,O){let H=!1,I=f(P,N,R,Q);r!==I&&(r=I,c(r.object)),H=d(P,N,R,O),H&&p(P,N,R,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,S(P,Q,R,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,Q,R,N){let O=N.wireframe===!0,H=n[Q.id];H===void 0&&(H={},n[Q.id]=H);let I=P.isInstancedMesh===!0?P.id:0,F=H[I];F===void 0&&(F={},H[I]=F);let z=F[R.id];z===void 0&&(z={},F[R.id]=z);let U=z[O];return U===void 0&&(U=u(l()),z[O]=U),U}function u(P){let Q=[],R=[],N=[];for(let O=0;O<t;O++)Q[O]=0,R[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:R,attributeDivisors:N,object:P,attributes:{},index:null}}function d(P,Q,R,N){let O=r.attributes,H=Q.attributes,I=0,F=R.getAttributes();for(let z in F)if(F[z].location>=0){let oe=O[z],q=H[z];if(q===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),oe===void 0||oe.attribute!==q||q&&oe.data!==q.data)return!0;I++}return r.attributesNum!==I||r.index!==N}function p(P,Q,R,N){let O={},H=Q.attributes,I=0,F=R.getAttributes();for(let z in F)if(F[z].location>=0){let oe=H[z];oe===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(oe=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(oe=P.instanceColor));let q={};q.attribute=oe,oe&&oe.data&&(q.data=oe.data),O[z]=q,I++}r.attributes=O,r.attributesNum=I,r.index=N}function _(){let P=r.newAttributes;for(let Q=0,R=P.length;Q<R;Q++)P[Q]=0}function m(P){g(P,0)}function g(P,Q){let R=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;R[P]=1,N[P]===0&&(i.enableVertexAttribArray(P),N[P]=1),O[P]!==Q&&(i.vertexAttribDivisor(P,Q),O[P]=Q)}function v(){let P=r.newAttributes,Q=r.enabledAttributes;for(let R=0,N=Q.length;R<N;R++)Q[R]!==P[R]&&(i.disableVertexAttribArray(R),Q[R]=0)}function T(P,Q,R,N,O,H,I){I===!0?i.vertexAttribIPointer(P,Q,R,O,H):i.vertexAttribPointer(P,Q,R,N,O,H)}function S(P,Q,R,N){_();let O=N.attributes,H=R.getAttributes(),I=Q.defaultAttributeValues;for(let F in H){let z=H[F];if(z.location>=0){let U=O[F];if(U===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(U=P.instanceColor)),U!==void 0){let oe=U.normalized,q=U.itemSize,Ee=e.get(U);if(Ee===void 0)continue;let B=Ee.buffer,K=Ee.type,te=Ee.bytesPerElement,ie=K===i.INT||K===i.UNSIGNED_INT||U.gpuType===bl;if(U.isInterleavedBufferAttribute){let ne=U.data,pe=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,ee=U.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let he=0;he<z.locationSize;he++)g(z.location+he,ne.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let he=0;he<z.locationSize;he++)m(z.location+he);i.bindBuffer(i.ARRAY_BUFFER,B);for(let he=0;he<z.locationSize;he++)T(z.location+he,q/z.locationSize,K,oe,pe*te,(ee+q/z.locationSize*he)*te,ie)}else{if(U.isInstancedBufferAttribute){for(let ne=0;ne<z.locationSize;ne++)g(z.location+ne,U.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ne=0;ne<z.locationSize;ne++)m(z.location+ne);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ne=0;ne<z.locationSize;ne++)T(z.location+ne,q/z.locationSize,K,oe,q*te,q/z.locationSize*ne*te,ie)}}else if(I!==void 0){let oe=I[F];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(z.location,oe);break;case 3:i.vertexAttrib3fv(z.location,oe);break;case 4:i.vertexAttrib4fv(z.location,oe);break;default:i.vertexAttrib1fv(z.location,oe)}}}}v()}function b(){A();for(let P in n){let Q=n[P];for(let R in Q){let N=Q[R];for(let O in N){let H=N[O];for(let I in H)h(H[I].object),delete H[I];delete N[O]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let Q=n[P.id];for(let R in Q){let N=Q[R];for(let O in N){let H=N[O];for(let I in H)h(H[I].object),delete H[I];delete N[O]}}delete n[P.id]}function x(P){for(let Q in n){let R=n[Q];for(let N in R){let O=R[N];if(O[P.id]===void 0)continue;let H=O[P.id];for(let I in H)h(H[I].object),delete H[I];delete O[P.id]}}}function y(P){for(let Q in n){let R=n[Q],N=P.isInstancedMesh===!0?P.id:0,O=R[N];if(O!==void 0){for(let H in O){let I=O[H];for(let F in I)h(I[F].object),delete I[F];delete O[H]}delete R[N],Object.keys(R).length===0&&delete n[Q]}}}function A(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:L,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function v3(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function y3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ui&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ei&&x!==$n&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,maxSamples:b,samples:M}}function M3(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ri,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,T=v*4,S=g.clippingState||null;l.value=S,S=h(p,u,T,d);for(let b=0;b!==T;++b)S[b]=t[b];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=d;T!==_;++T,S+=4)a.copy(f[T]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Dd=256,S3=3,E3=20,ep=256,tp=16,T3=3,L3=new D,w3=new $e,Ur=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=L3}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(w3));let m=new Pr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dd,hc(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===_s?this._setSize(e.image.length===0?Dd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mc(e,!1,!1),n=Math.log2(e)-S3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b3(),this._integrationMaterial=A3());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-T3)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ep*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=R3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function b3(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ep}u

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
	`)}function A3(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tp}},`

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
	`)}function R3(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E3}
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
	`)}function C3(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Na||d===Ua)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Xa(p.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Na||d===Ua,_=d===rs||d===_s;if(p||_){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ur(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Ur(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Na?u.mapping=rs:d===Ua&&(u.mapping=_s),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Q3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function P3(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,T=m.count>=65535?Lr:Tr,S=new T(Math.ceil(v/3)*6,1),b=S.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,A=0;y<v;y+=3){let L=x[y+0],P=x[y+1],Q=x[y+2];b[A++]=L,b[A++]=P,b[A++]=P,b[A++]=Q,b[A++]=Q,b[A++]=L}}else{g=m.version;for(let x=0,y=0;x<v;x+=3){let A=x+0,L=x+1,P=x+2;b[y++]=A,b[y++]=L,b[y++]=L,b[y++]=P,b[y++]=P,b[y++]=A}}S.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,S)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function I3(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function D3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function N3(i,e,t){let n=new WeakMap,s=new Zt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let A=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let S=o.attributes.position.count*T,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*b*4*f),x=new ha(M,S,b,f);x.type=$n,x.needsUpdate=!0;let y=T*4;for(let L=0;L<f;L++){let P=m[L],Q=g[L],R=v[L],N=S*b*4*L;for(let O=0;O<P.count;O++){let H=O*y;d===!0&&(s.fromBufferAttribute(P,O),M[N+H+0]=s.x,M[N+H+1]=s.y,M[N+H+2]=s.z,M[N+H+3]=0),p===!0&&(s.fromBufferAttribute(Q,O),M[N+H+4]=s.x,M[N+H+5]=s.y,M[N+H+6]=s.z,M[N+H+7]=0),_===!0&&(s.fromBufferAttribute(R,O),M[N+H+8]=s.x,M[N+H+9]=s.y,M[N+H+10]=s.z,M[N+H+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Me(S,b)},n.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function U3(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var F3={[Uh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Oh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[kh]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};function O3(i,e,t,n,s,r){let a=new Zn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Jt;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let f=new cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new me(h,f),d=new ks(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,T=[],S=!1,b=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let y=0;y<T.length;y++){let A=T[y];A.setSize&&A.setSize(M,x)}},this.setEffects=function(M){T=M,S=T.length>0&&T[0].isRenderPass===!0;let x=a.width,y=a.height;T.length>0&&o===null&&(o=new Zn(x,y,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(x,y,{type:li,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&T.some(L=>L.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new ss(x,y),r===!0&&(c.format=Xi,c.type=qs)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let L=0;L<T.length;L++){let P=T[L];P.setSize&&P.setSize(x,y),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===vi&&T.length===0)return!1;if(v=x,x!==null){let y=x.width,A=x.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return S===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=vi,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),y=(x-b)/1e3;b=x;let A=a,L=o;for(let P=0;P<T.length;P++){let Q=T[P];Q.enabled!==!1&&(Q.render(M,L,A,y),Q.needsSwap!==!1&&(A=L,L=L===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,f.defines={},At.getTransfer(p)===Ut&&(f.defines.SRGB_TRANSFER="");let P=F3[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(v),M.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var np=new Dn,ip=new ss(1,1),sp=new _a(1),rp=new ha,ap=new el,op=new xa,Nd=[],Ud=[],Fd=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function Or(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nd[s];if(r===void 0&&(r=new Float32Array(s),Nd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xc(i,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function B3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2fv(this.addr,e),wn(t,e)}}function z3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;i.uniform3fv(this.addr,e),wn(t,e)}}function k3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4fv(this.addr,e),wn(t,e)}}function G3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Ln(t,n))return;Bd.set(n),i.uniformMatrix2fv(this.addr,!1,Bd),wn(t,n)}}function V3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Ln(t,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),wn(t,n)}}function W3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Ln(t,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),wn(t,n)}}function X3(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function q3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2iv(this.addr,e),wn(t,e)}}function Y3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;i.uniform3iv(this.addr,e),wn(t,e)}}function Z3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4iv(this.addr,e),wn(t,e)}}function J3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2uiv(this.addr,e),wn(t,e)}}function K3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;i.uniform3uiv(this.addr,e),wn(t,e)}}function j3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4uiv(this.addr,e),wn(t,e)}}function _c(i){return i.version===0&&(i.compareFunction=jh,i.needsUpdate=!0),i}function e4(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_c(ip):r=np,t.setTexture2D(e||r,s)}function t4(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ap,s)}function n4(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_c(sp):r=op,t.setTextureCube(e||r,s)}function i4(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rp,s)}function s4(i){switch(i){case 5126:return B3;case 35664:return H3;case 35665:return z3;case 35666:return k3;case 35674:return G3;case 35675:return V3;case 35676:return W3;case 5124:case 35670:return X3;case 35667:case 35671:return q3;case 35668:case 35672:return Y3;case 35669:case 35673:return Z3;case 5125:return J3;case 36294:return $3;case 36295:return K3;case 36296:return j3;case 35678:case 36198:case 36298:case 36306:case 35682:return e4;case 35679:case 36299:case 36307:return t4;case 35680:case 36300:case 36308:case 36293:return n4;case 36289:case 36303:case 36311:case 36292:return i4}}function r4(i,e){i.uniform1fv(this.addr,e)}function a4(i,e){let t=Or(e,this.size,2);i.uniform2fv(this.addr,t)}function o4(i,e){let t=Or(e,this.size,3);i.uniform3fv(this.addr,t)}function l4(i,e){let t=Or(e,this.size,4);i.uniform4fv(this.addr,t)}function c4(i,e){let t=Or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h4(i,e){let t=Or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function u4(i,e){let t=Or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f4(i,e){i.uniform1iv(this.addr,e)}function d4(i,e){i.uniform2iv(this.addr,e)}function p4(i,e){i.uniform3iv(this.addr,e)}function m4(i,e){i.uniform4iv(this.addr,e)}function g4(i,e){i.uniform1uiv(this.addr,e)}function x4(i,e){i.uniform2uiv(this.addr,e)}function _4(i,e){i.uniform3uiv(this.addr,e)}function v4(i,e){i.uniform4uiv(this.addr,e)}function y4(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_c(ip):a=np;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function M4(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ap,r[a])}function S4(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_c(sp):a=op;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function E4(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rp,r[a])}function T4(i){switch(i){case 5126:return r4;case 35664:return a4;case 35665:return o4;case 35666:return l4;case 35674:return c4;case 35675:return h4;case 35676:return u4;case 5124:case 35670:return f4;case 35667:case 35671:return d4;case 35668:case 35672:return p4;case 35669:case 35673:return m4;case 5125:return g4;case 36294:return x4;case 36295:return _4;case 36296:return v4;case 35678:case 36198:case 36298:case 36306:case 35682:return y4;case 35679:case 36299:case 36307:return M4;case 35680:case 36300:case 36308:case 36293:return S4;case 36289:case 36303:case 36311:case 36292:return E4}}var mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s4(t.type)}},gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T4(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function Hd(i,e){i.seq.push(e),i.map[e.id]=e}function L4(i,e,t){let n=i.name,s=n.length;for(fu.lastIndex=0;;){let r=fu.exec(n),a=fu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hd(t,c===void 0?new mu(o,i,e):new gu(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new xu(o),Hd(t,f)),t=f}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);L4(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function zd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var w4=37297,b4=0;function A4(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var kd=new ut;function R4(i){At._getMatrix(kd,At.workingColorSpace,i);let e=`mat3( ${kd.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+A4(i.getShaderSource(e),o)}else return r}function C4(i,e){let t=R4(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q4={[Uh]:"Linear",[Fh]:"Reinhard",[Oh]:"Cineon",[Bh]:"ACESFilmic",[zh]:"AgX",[kh]:"Neutral",[Hh]:"Custom"};function P4(i,e){let t=Q4[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dc=new D;function I4(){At.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function N4(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U4(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Wa(i){return i!==""}function Vd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F4=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(i){return i.replace(F4,O4)}function O4(i,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _u(t)}var B4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(B4,H4)}function H4(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var z4={[Gs]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function k4(i){return z4[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G4={[_s]:"ENVMAP_MODE_REFRACTION"};function V4(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":G4[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W4={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function X4(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W4[i.combine]||"ENVMAP_BLENDING_NONE"}function q4(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=k4(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V4(t),f=X4(t),u=D4(t),d=N4(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(_=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?St.tonemapping_pars_fragment:"",t.toneMapping!==vi?P4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,C4("linearToOutputTexel",t.outputColorSpace),I4(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),a=_u(a),a=Vd(a,t),a=Wd(a,t),o=_u(o),o=Vd(o,t),o=Wd(o,t),a=Xd(a),o=Xd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,T=g+m+o,S=zd(s,s.VERTEX_SHADER,v),b=zd(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(L){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",Q=s.getShaderInfoLog(S)||"",R=s.getShaderInfoLog(b)||"",N=P.trim(),O=Q.trim(),H=R.trim(),I=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,b);else{let z=Gd(s,S,"vertex"),U=Gd(s,b,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+z+`
`+U)}else N!==""?ot("WebGLProgram: Program Info Log:",N):(O===""||H==="")&&(F=!1);F&&(L.diagnostics={runnable:I,programLog:N,vertexShader:{log:O,prefix:_},fragmentShader:{log:H,prefix:m}})}s.deleteShader(S),s.deleteShader(b),x=new Nr(s,p),y=U4(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,w4)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b4++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=b,this}var Y4=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=Y4++,this.code=e,this.usedTimes=0}};function Z4(i){return i===vs||i===za||i===ka}function J4(i,e,t,n,s,r){let a=new ua,o=new vu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,A,L,P,Q){let R=L.fog,N=P.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=e.get(x.envMap||O,H),F=u[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&ot("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let U=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,oe=U!==void 0?U.length:0,q=0;N.morphAttributes.position!==void 0&&(q=1),N.morphAttributes.normal!==void 0&&(q=2),N.morphAttributes.color!==void 0&&(q=3);let Ee,B,K,te;if(F){let Ve=Yi[F];Ee=Ve.vertexShader,B=Ve.fragmentShader}else{Ee=x.vertexShader,B=x.fragmentShader;let Ve=o.getVertexShaderStage(x),vt=o.getFragmentShaderStage(x);o.update(x,Ve,vt),K=Ve.id,te=vt.id}let ie=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),pe=P.isInstancedMesh===!0,ee=P.isBatchedMesh===!0,he=!!x.map,ye=!!x.matcap,J=!!I,Y=J&&I.isPMREMTexture===!0,re=!!x.aoMap,le=!!x.lightMap,Ae=!!x.bumpMap&&x.wireframe===!1,Te=!!x.normalMap,Ue=!!x.displacementMap,fe=!!x.emissiveMap,Qe=!!x.metalnessMap,be=!!x.roughnessMap,qe=x.anisotropy>0,V=x.clearcoat>0,st=x.diffuseRoughness>0,Z=x.dispersion>0,Le=x.retroreflectivity>0,de=x.iridescence>0,ze=x.sheen>0,Fe=x.transmission>0,Se=qe&&!!x.anisotropyMap,C=V&&!!x.clearcoatMap,E=V&&!!x.clearcoatNormalMap,$=V&&!!x.clearcoatRoughnessMap,we=st&&!!x.diffuseRoughnessMap,_e=de&&!!x.iridescenceMap,De=de&&!!x.iridescenceThicknessMap,Ne=ze&&!!x.sheenColorMap,xe=ze&&!!x.sheenRoughnessMap,ge=!!x.specularMap,Oe=!!x.specularColorMap,Je=!!x.specularIntensityMap,k=Fe&&!!x.transmissionMap,ve=Fe&&!!x.thicknessMap,Re=!!x.gradientMap,Ie=!!x.alphaMap,ke=x.alphaTest>0,Ge=!!x.alphaHash,lt=!!x.extensions,Ce=vi;x.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let xt=Y?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,nt={shaderID:F,shaderType:x.type,shaderName:x.name,vertexShader:Ee,fragmentShader:B,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:ee,batchingColor:ee&&P._colorsTexture!==null,instancing:pe,instancingColor:pe&&P.instanceColor!==null,instancingMorph:pe&&P.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:he,matcap:ye,envMap:J,envMapMode:J&&I.mapping,envMapPMREM:Y,envMapMaxLod:Y?xt.length-1:null,envMapSize:Y?xt[0].width:null,aoMap:re,lightMap:le,bumpMap:Ae,normalMap:Te,displacementMap:Ue,emissiveMap:fe,normalMapObjectSpace:Te&&x.normalMapType===cd,normalMapTangentSpace:Te&&x.normalMapType===Ga,packedNormalMap:Te&&x.normalMapType===Ga&&Z4(x.normalMap.format),metalnessMap:Qe,roughnessMap:be,anisotropy:qe,anisotropyMap:Se,clearcoat:V,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:st,diffuseRoughnessMap:we,dispersion:Z,retroreflection:Le,iridescence:de,iridescenceMap:_e,iridescenceThicknessMap:De,sheen:ze,sheenColorMap:Ne,sheenRoughnessMap:xe,specularMap:ge,specularColorMap:Oe,specularIntensityMap:Je,transmission:Fe,transmissionMap:k,thicknessMap:ve,gradientMap:Re,opaque:x.transparent===!1&&x.blending===xs&&x.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ke,alphaHash:Ge,combine:x.combine,mapUv:he&&d(x.map.channel),aoMapUv:re&&d(x.aoMap.channel),lightMapUv:le&&d(x.lightMap.channel),bumpMapUv:Ae&&d(x.bumpMap.channel),normalMapUv:Te&&d(x.normalMap.channel),displacementMapUv:Ue&&d(x.displacementMap.channel),emissiveMapUv:fe&&d(x.emissiveMap.channel),metalnessMapUv:Qe&&d(x.metalnessMap.channel),roughnessMapUv:be&&d(x.roughnessMap.channel),anisotropyMapUv:Se&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:De&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:xe&&d(x.sheenRoughnessMap.channel),specularMapUv:ge&&d(x.specularMap.channel),specularColorMapUv:Oe&&d(x.specularColorMap.channel),specularIntensityMapUv:Je&&d(x.specularIntensityMap.channel),transmissionMapUv:k&&d(x.transmissionMap.channel),thicknessMapUv:ve&&d(x.thicknessMap.channel),alphaMapUv:Ie&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Te||qe),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(he||Ie),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&Te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ne,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:q,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:Q.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:he&&x.map.isVideoTexture===!0&&At.getTransfer(x.map.colorSpace)===Ut,decodeVideoTextureEmissive:fe&&x.emissiveMap.isVideoTexture===!0&&At.getTransfer(x.emissiveMap.colorSpace)===Ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wt,flipSided:x.side===Un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:lt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&x.extensions.multiDraw===!0||ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)y.push(A),y.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=u[x.type],A;if(y){let L=Yi[y];A=Ad.clone(L.uniforms)}else A=x.uniforms;return A}function T(x,y){let A=h.get(y);return A!==void 0?++A.usedTimes:(A=new q4(i,y,x,s),c.push(A),h.set(y,A)),A}function S(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:M}}function $4(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function K4(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,m,g){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g),e++,v}function l(u,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let T=o(u,d,p,_,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(u,d,p,_,m,g){let v=o(u,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||K4),n.length>1&&n.sort(d||Yd),s.length>1&&s.sort(d||Yd)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function j4(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zd,i.set(n,[a])):s>=r.length?(a=new Zd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function eg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new $e};break;case"SpotLight":t={position:new D,direction:new D,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function tg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ng=0;function ig(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sg(i){let e=new eg,t=tg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Tt,a=new Tt;function o(c){let h=0,f=0,u=0,d=0,p=0,_=0,m=0,g=0,v=0,T=0,S=0,b=0,M=0,x=0,y=0,A=0;c.sort(ig);for(let P=0,Q=c.length;P<Q;P++){let R=c[P],N=R.color,O=R.intensity,H=R.distance,I=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===vs?I=R.shadow.map.texture:I=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=N.r*O,f+=N.g*O,u+=N.b*O;else if(R.isSunLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let z=R.shadow,U=t.get(R);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=U,n.sunShadowMap[p]=I;let oe=z.getViewportCount();for(let q=0;q<oe;q++)n.sunShadowMatrix[_+q]=z.getMatrix(q),n.sunShadowCascade[_+q]=z._cascadeData[q];_+=oe,p++}n.sun[d]=F,d++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let z=R.shadow,U=t.get(R);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=I,n.directionalShadowMatrix[m]=R.shadow.matrix,b++}n.directional[m]=F,m++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(N).multiplyScalar(O),F.distance=H,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[v]=F;let z=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,z.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=z.matrix,R.castShadow){let U=t.get(R);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=I,x++}v++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(N).multiplyScalar(O),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[T]=F,T++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let z=R.shadow,U=t.get(R);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=F,g++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(O),F.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[S]=F,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==T||L.hemiLength!==S||L.numSunShadows!==p||L.numDirectionalShadows!==b||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=T,L.hemiLength=S,L.numSunShadows=p,L.numDirectionalShadows=b,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=y,n.version=ng++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let S=c[v];if(S.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(S.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Jd(i){let e=new sg(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function rg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Jd(i),e.set(s,[o])):r>=a.length?(o=new Jd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,og=`uniform sampler2D shadow_pass;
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
}`,lg=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],cg=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],$d=new Tt,Va=new D,du=new D;function hg(i,e,t){let n=new us,s=new Me,r=new Me,a=new Zt,o=new hl,l=new ul,c={},h=t.maxTextureSize,f={[gs]:Un,[Un]:gs,[wt]:wt},u=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:ag,fragmentShader:og}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Jt;p.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new me(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let g=this.type;this.render=function(M,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Hf&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let A=i.getRenderTarget(),L=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(Vs),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let R=g!==this.type;R&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=M.length;N<O;N++){let H=M[N],I=H.shadow;if(I===void 0){ot("WebGLShadowMap:",H,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let F=I.getFrameExtents();s.multiply(F),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,I.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=z,I.map===null||R===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Ir){if(H.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Zn(s.x,s.y,{format:vs,type:li,minFilter:In,magFilter:In,generateMipmaps:!1}),I.map.texture.name=H.name+".shadowMap",I.map.depthTexture=new ss(s.x,s.y,$n),I.map.depthTexture.name=H.name+".shadowMapDepth",I.map.depthTexture.format=ki,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=ln,I.map.depthTexture.magFilter=ln}else H.isPointLight?(I.map=new Xa(s.x),I.map.depthTexture=new _a(s.x,Ni)):(I.map=new Zn(s.x,s.y),I.map.depthTexture=new ss(s.x,s.y,Ni)),I.map.depthTexture.name=H.name+".shadowMap",I.map.depthTexture.format=ki,this.type===Gs?(I.map.depthTexture.compareFunction=z?Kh:$h,I.map.depthTexture.minFilter=In,I.map.depthTexture.magFilter=In):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=ln,I.map.depthTexture.magFilter=ln);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let U=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();H.isPointLight!==!0&&I.updateMatrices(H,y);let oe=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:y.layers;for(let q=0;q<U;q++){let Ee=I.getCamera(q);if(H.isPointLight){let B=I.camera,K=I.matrix,te=H.distance||B.far;te!==B.far&&(B.far=te,B.updateProjectionMatrix()),Va.setFromMatrixPosition(H.matrixWorld),B.position.copy(Va),du.copy(B.position),du.add(lg[q]),B.up.copy(cg[q]),B.lookAt(du),B.updateMatrixWorld(),K.makeTranslation(-Va.x,-Va.y,-Va.z),$d.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),I._frustum.setFromProjectionMatrix($d,B.coordinateSystem,B.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,q),i.clear();else{q===0&&(i.setRenderTarget(I.map),i.clear());let B=I.getViewport(q);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),Q.viewport(a)}n=I.getFrustum(q),S(x,y,Ee,H,oe,this.type)}I.isPointLightShadow!==!0&&this.type===Ir&&v(I,y),I.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,L,P)};function v(M,x){let y=e.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Zn(s.x,s.y,{format:vs,type:li}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,y,d,_,null)}function T(M,x,y,A){let L=null,P=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)L=P;else if(L=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let Q=L.uuid,R=x.uuid,N=c[Q];N===void 0&&(N={},c[Q]=N);let O=N[R];O===void 0&&(O=L.clone(),N[R]=O,x.addEventListener("dispose",b)),L=O}if(L.visible=x.visible,L.wireframe=x.wireframe,A===Ir?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:f[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let Q=i.properties.get(L);Q.light=y}return L}function S(M,x,y,A,L,P){if(M.visible===!1)return;if(M.layers.test(L)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Ir)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let N=e.update(M),O=M.material;if(Array.isArray(O)){let H=N.groups;for(let I=0,F=H.length;I<F;I++){let z=H[I],U=O[z.materialIndex];if(U&&U.visible){let oe=T(M,U,A,P);M.onBeforeShadow(i,M,x,y,N,oe,z),i.renderBufferDirect(y,null,N,oe,M,z),M.onAfterShadow(i,M,x,y,N,oe,z)}}}else if(O.visible){let H=T(M,O,A,P);M.onBeforeShadow(i,M,x,y,N,H,null),i.renderBufferDirect(y,null,N,H,M,null),M.onAfterShadow(i,M,x,y,N,H,null)}}let R=M.children;for(let N=0,O=R.length;N<O;N++)S(R[N],x,y,A,L,P)}function b(M){M.target.removeEventListener("dispose",b);for(let y in c){let A=c[y],L=M.target.uuid;L in A&&(A[L].dispose(),delete A[L])}}}function ug(i,e){function t(){let k=!1,ve=new Zt,Re=null,Ie=new Zt(0,0,0,0);return{setMask:function(ke){Re!==ke&&!k&&(i.colorMask(ke,ke,ke,ke),Re=ke)},setLocked:function(ke){k=ke},setClear:function(ke,Ge,lt,Ce,xt){xt===!0&&(ke*=Ce,Ge*=Ce,lt*=Ce),ve.set(ke,Ge,lt,Ce),Ie.equals(ve)===!1&&(i.clearColor(ke,Ge,lt,Ce),Ie.copy(ve))},reset:function(){k=!1,Re=null,Ie.set(-1,0,0,0)}}}function n(){let k=!1,ve=!1,Re=null,Ie=null,ke=null;return{setReversed:function(Ge){if(ve!==Ge){let lt=e.get("EXT_clip_control");Ge?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),ve=Ge;let Ce=ke;ke=null,this.setClear(Ce)}},getReversed:function(){return ve},setTest:function(Ge){Ge?ne(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(Ge){Re!==Ge&&!k&&(i.depthMask(Ge),Re=Ge)},setFunc:function(Ge){if(ve&&(Ge=vd[Ge]),Ie!==Ge){switch(Ge){case Go:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=Ge}},setLocked:function(Ge){k=Ge},setClear:function(Ge){ke!==Ge&&(ke=Ge,ve&&(Ge=1-Ge),i.clearDepth(Ge))},reset:function(){k=!1,Re=null,Ie=null,ke=null,ve=!1}}}function s(){let k=!1,ve=null,Re=null,Ie=null,ke=null,Ge=null,lt=null,Ce=null,xt=null;return{setTest:function(nt){k||(nt?ne(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(nt){ve!==nt&&!k&&(i.stencilMask(nt),ve=nt)},setFunc:function(nt,Ve,vt){(Re!==nt||Ie!==Ve||ke!==vt)&&(i.stencilFunc(nt,Ve,vt),Re=nt,Ie=Ve,ke=vt)},setOp:function(nt,Ve,vt){(Ge!==nt||lt!==Ve||Ce!==vt)&&(i.stencilOp(nt,Ve,vt),Ge=nt,lt=Ve,Ce=vt)},setLocked:function(nt){k=nt},setClear:function(nt){xt!==nt&&(i.clearStencil(nt),xt=nt)},reset:function(){k=!1,ve=null,Re=null,Ie=null,ke=null,Ge=null,lt=null,Ce=null,xt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,T=null,S=null,b=null,M=null,x=null,y=new $e(0,0,0),A=0,L=!1,P=null,Q=null,R=null,N=null,O=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,F=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),I=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),I=F>=2);let U=null,oe={},q=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),B=new Zt().fromArray(q),K=new Zt().fromArray(Ee);function te(k,ve,Re,Ie){let ke=new Uint8Array(4),Ge=i.createTexture();i.bindTexture(k,Ge),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let lt=0;lt<Re;lt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(ve+lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return Ge}let ie={};ie[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(_r),Te(!1),Ue(Qh),ne(i.CULL_FACE),le(Vs);function ne(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function pe(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function ee(k,ve){return k===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ve&&u[i.READ_FRAMEBUFFER]===ve?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ve),u[i.DRAW_FRAMEBUFFER]=ve,u[i.READ_FRAMEBUFFER]=ve,!0):u[k]===ve?!1:(i.bindFramebuffer(k,ve),u[k]=ve,!0)}function he(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),u[k]||null}function ye(k,ve){let Re=p,Ie=!1;if(k){Re=d.get(ve),Re===void 0&&(Re=[],d.set(ve,Re));let ke=k.textures;if(Re.length!==ke.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let Ge=0,lt=ke.length;Ge<lt;Ge++)Re[Ge]=i.COLOR_ATTACHMENT0+Ge;Re.length=ke.length,Ie=!0}}else Re[0]!==i.BACK&&(Re[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Re)}function J(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let Y={[Ws]:i.FUNC_ADD,[kf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};Y[Vf]=i.MIN,Y[Wf]=i.MAX;let re={[Xf]:i.ZERO,[qf]:i.ONE,[Yf]:i.SRC_COLOR,[Dh]:i.SRC_ALPHA,[ed]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Zf]:i.ONE_MINUS_SRC_COLOR,[Nh]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[$f]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function le(k,ve,Re,Ie,ke,Ge,lt,Ce,xt,nt){if(k===Vs){m===!0&&(pe(i.BLEND),m=!1);return}if(m===!1&&(ne(i.BLEND),m=!0),k!==zf){if(k!==g||nt!==L){if((v!==Ws||b!==Ws)&&(i.blendEquation(i.FUNC_ADD),v=Ws,b=Ws),nt)switch(k){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",k);break}else switch(k){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",k);break}T=null,S=null,M=null,x=null,y.set(0,0,0),A=0,g=k,L=nt}return}ke=ke||ve,Ge=Ge||Re,lt=lt||Ie,(ve!==v||ke!==b)&&(i.blendEquationSeparate(Y[ve],Y[ke]),v=ve,b=ke),(Re!==T||Ie!==S||Ge!==M||lt!==x)&&(i.blendFuncSeparate(re[Re],re[Ie],re[Ge],re[lt]),T=Re,S=Ie,M=Ge,x=lt),(Ce.equals(y)===!1||xt!==A)&&(i.blendColor(Ce.r,Ce.g,Ce.b,xt),y.copy(Ce),A=xt),g=k,L=!1}function Ae(k,ve){k.side===wt?pe(i.CULL_FACE):ne(i.CULL_FACE);let Re=k.side===Un;ve&&(Re=!Re),Te(Re),k.blending===xs&&k.transparent===!1?le(Vs):le(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ie=k.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Qe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(k){P!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),P=k)}function Ue(k){k!==Of?(ne(i.CULL_FACE),k!==Q&&(k===Qh?i.cullFace(i.BACK):k===Bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),Q=k}function fe(k){k!==R&&(I&&i.lineWidth(k),R=k)}function Qe(k,ve,Re){k?(ne(i.POLYGON_OFFSET_FILL),(N!==ve||O!==Re)&&(N=ve,O=Re,a.getReversed()&&(ve=-ve,Re=-Re),i.polygonOffset(ve,Re))):pe(i.POLYGON_OFFSET_FILL)}function be(k){k?ne(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function qe(k){k===void 0&&(k=i.TEXTURE0+H-1),U!==k&&(i.activeTexture(k),U=k)}function V(k,ve,Re){Re===void 0&&(U===null?Re=i.TEXTURE0+H-1:Re=U);let Ie=oe[Re];Ie===void 0&&(Ie={type:void 0,texture:void 0},oe[Re]=Ie),(Ie.type!==k||Ie.texture!==ve)&&(U!==Re&&(i.activeTexture(Re),U=Re),i.bindTexture(k,ve||ie[k]),Ie.type=k,Ie.texture=ve)}function st(){let k=oe[U];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Z(){try{i.compressedTexImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function de(){try{i.texSubImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function ze(){try{i.texSubImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function C(){try{i.texStorage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function E(){try{i.texStorage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function $(){try{i.texImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function we(){try{i.texImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function _e(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function De(k,ve){f[k]!==ve&&(i.pixelStorei(k,ve),f[k]=ve)}function Ne(k){B.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),B.copy(k))}function xe(k){K.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),K.copy(k))}function ge(k,ve){let Re=c.get(ve);Re===void 0&&(Re=new WeakMap,c.set(ve,Re));let Ie=Re.get(k);Ie===void 0&&(Ie=i.getUniformBlockIndex(ve,k.name),i.uniformBlockBinding(ve,Ie,Ie),Re.set(k,Ie))}function Oe(k,ve,Re){let ke=c.get(ve).get(k);l[ke]!==Re&&(i.bindBufferBase(i.UNIFORM_BUFFER,ke,Re),l[ke]=Re)}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},U=null,oe={},u={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,T=null,S=null,b=null,M=null,x=null,y=new $e(0,0,0),A=0,L=!1,P=null,Q=null,R=null,N=null,O=null,B.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:pe,bindFramebuffer:ee,getBoundFramebuffer:he,drawBuffers:ye,useProgram:J,setBlending:le,setMaterial:Ae,setFlipSided:Te,setCullFace:Ue,setLineWidth:fe,setPolygonOffset:Qe,setScissorTest:be,activeTexture:qe,bindTexture:V,unbindTexture:st,compressedTexImage2D:Z,compressedTexImage3D:Le,texImage2D:$,texImage3D:we,pixelStorei:De,getParameter:_e,updateUBOMapping:ge,uniformBlockBinding:Oe,texStorage2D:C,texStorage3D:E,texSubImage2D:de,texSubImage3D:ze,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Se,scissor:Ne,viewport:xe,reset:Je}}function fg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):oa("canvas")}function v(C,E,$){let we=1,_e=Se(C);if((_e.width>$||_e.height>$)&&(we=$/Math.max(_e.width,_e.height)),we<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let De=Math.floor(we*_e.width),Ne=Math.floor(we*_e.height);u===void 0&&(u=g(De,Ne));let xe=E?g(De,Ne):u;return xe.width=De,xe.height=Ne,xe.getContext("2d").drawImage(C,0,0,De,Ne),ot("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+De+"x"+Ne+")."),xe}else return"data"in C&&ot("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),C;return C}function T(C){return C.type===$n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,E,$,we,_e,De=!1){if(C!==null){if(i[C]!==void 0)return i[C];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ne;we&&(Ne=e.get("EXT_texture_norm16"),Ne||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=E;if(E===i.RED&&($===i.FLOAT&&(xe=i.R32F),$===i.HALF_FLOAT&&(xe=i.R16F),$===i.UNSIGNED_BYTE&&(xe=i.R8),$===i.UNSIGNED_SHORT&&Ne&&(xe=Ne.R16_EXT),$===i.SHORT&&Ne&&(xe=Ne.R16_SNORM_EXT)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(xe=i.R8UI),$===i.UNSIGNED_SHORT&&(xe=i.R16UI),$===i.UNSIGNED_INT&&(xe=i.R32UI),$===i.BYTE&&(xe=i.R8I),$===i.SHORT&&(xe=i.R16I),$===i.INT&&(xe=i.R32I)),E===i.RG&&($===i.FLOAT&&(xe=i.RG32F),$===i.HALF_FLOAT&&(xe=i.RG16F),$===i.UNSIGNED_BYTE&&(xe=i.RG8),$===i.UNSIGNED_SHORT&&Ne&&(xe=Ne.RG16_EXT),$===i.SHORT&&Ne&&(xe=Ne.RG16_SNORM_EXT)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(xe=i.RG8UI),$===i.UNSIGNED_SHORT&&(xe=i.RG16UI),$===i.UNSIGNED_INT&&(xe=i.RG32UI),$===i.BYTE&&(xe=i.RG8I),$===i.SHORT&&(xe=i.RG16I),$===i.INT&&(xe=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(xe=i.RGB8UI),$===i.UNSIGNED_SHORT&&(xe=i.RGB16UI),$===i.UNSIGNED_INT&&(xe=i.RGB32UI),$===i.BYTE&&(xe=i.RGB8I),$===i.SHORT&&(xe=i.RGB16I),$===i.INT&&(xe=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(xe=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(xe=i.RGBA16UI),$===i.UNSIGNED_INT&&(xe=i.RGBA32UI),$===i.BYTE&&(xe=i.RGBA8I),$===i.SHORT&&(xe=i.RGBA16I),$===i.INT&&(xe=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_SHORT&&Ne&&(xe=Ne.RGB16_EXT),$===i.SHORT&&Ne&&(xe=Ne.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(xe=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(xe=i.R11F_G11F_B10F)),E===i.RGBA){let ge=De?aa:At.getTransfer(_e);$===i.FLOAT&&(xe=i.RGBA32F),$===i.HALF_FLOAT&&(xe=i.RGBA16F),$===i.UNSIGNED_BYTE&&(xe=ge===Ut?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Ne&&(xe=Ne.RGBA16_EXT),$===i.SHORT&&Ne&&(xe=Ne.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(xe=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(xe=i.RGB5_A1)}return(xe===i.R16F||xe===i.R32F||xe===i.RG16F||xe===i.RG32F||xe===i.RGBA16F||xe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function x(C,E){let $;return C?E===null||E===Ni||E===qs?$=i.DEPTH24_STENCIL8:E===$n?$=i.DEPTH32F_STENCIL8:E===Dr&&($=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ni||E===qs?$=i.DEPTH_COMPONENT24:E===$n?$=i.DEPTH_COMPONENT32F:E===Dr&&($=i.DEPTH_COMPONENT16),$}function y(C,E){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==In?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function A(C){let E=new WeakRef(C);n.get(C).__ref=E,p.add(E),_.register(C,E,E)}function L(C){let E=n.get(C).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function P(C){R(C.target)}function Q(C){N(C.target)}function R(C){C.removeEventListener("dispose",P),L(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function N(C){C.removeEventListener("dispose",Q),L(C),F(C)}function O(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):R(E))}p.clear(),f.clear()}function H(C){let E=n.get(C);if(E.__webglInit===void 0)return;let $=C.source,we=d.get($);if(we){let _e=we[E.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&I(C),Object.keys(we).length===0&&d.delete($)}n.remove(C)}function I(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let $=C.source,we=d.get($);delete we[E.__cacheKey],a.memory.textures--}function F(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let $=C.depthTexture;if($&&$.renderTarget===C&&R($),C.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(E.__webglFramebuffer[_e]))for(let De=0;De<E.__webglFramebuffer[_e].length;De++)i.deleteFramebuffer(E.__webglFramebuffer[_e][De]);else i.deleteFramebuffer(E.__webglFramebuffer[_e]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[_e])}else{if(Array.isArray(E.__webglFramebuffer))for(let _e=0;_e<E.__webglFramebuffer.length;_e++)i.deleteFramebuffer(E.__webglFramebuffer[_e]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let _e=0;_e<E.__webglColorRenderbuffer.length;_e++)E.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[_e]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let we=C.textures;for(let _e=0,De=we.length;_e<De;_e++){let Ne=n.get(we[_e]);Ne.__webglTexture&&(i.deleteTexture(Ne.__webglTexture),a.memory.textures--),n.remove(we[_e])}n.remove(C)}let z=0;function U(){z=0}function oe(){return z}function q(C){z=C}function Ee(){let C=z;return C>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function B(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function K(C,E){let $=n.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let we=C.image;if(we===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{le($,C,E);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function te(C,E){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){le($,C,E);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function ie(C,E){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){le($,C,E);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function ne(C,E){let $=n.get(C);if(C.version>0&&$.__version!==C.version){Ae($,C,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}let pe={[ns]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},ee={[ln]:i.NEAREST,[wl]:i.NEAREST_MIPMAP_NEAREST,[Vh]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[od]:i.LINEAR_MIPMAP_NEAREST,[Xs]:i.LINEAR_MIPMAP_LINEAR},he={[ud]:i.NEVER,[jh]:i.ALWAYS,[fd]:i.LESS,[$h]:i.LEQUAL,[dd]:i.EQUAL,[Kh]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function ye(C,E){let $=E.magFilter,we=E.minFilter;if(E.type===$n&&E.format!==ki&&E.format!==Xi&&e.has("OES_texture_float_linear")===!1&&(($!==ln||we!==ln&&we!==wl)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=ln,we=we!==ln&&we!==In&&E.mipmaps.length>0?wl:ln),i.texParameteri(C,i.TEXTURE_WRAP_S,pe[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,pe[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,pe[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ee[$]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ee[we]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,he[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ln||E.minFilter!==Vh&&E.minFilter!==Xs||E.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let _e=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function J(C,E){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),A(E));let we=E.source,_e=d.get(we);_e===void 0&&(_e={},d.set(we,_e));let De=B(E);if(De!==C.__cacheKey){_e[De]===void 0&&(_e[De]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),_e[De].usedTimes++;let Ne=_e[C.__cacheKey];Ne!==void 0&&(_e[C.__cacheKey].usedTimes--,Ne.usedTimes===0&&I(E)),C.__cacheKey=De,C.__webglTexture=_e[De].texture}return $}function Y(C,E,$){return Math.floor(Math.floor(C/$)/E)}function re(C,E,$,we){let De=C.updateRanges;if(De.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,we,E.data);else{De.sort((Je,k)=>Je.start-k.start);let Ne=0;for(let Je=1;Je<De.length;Je++){let k=De[Ne],ve=De[Je],Re=k.start+k.count,Ie=Y(ve.start,E.width,4),ke=Y(k.start,E.width,4);ve.start<=Re+1&&Ie===ke&&Y(ve.start+ve.count-1,E.width,4)===Ie?k.count=Math.max(k.count,ve.start+ve.count-k.start):(++Ne,De[Ne]=ve)}De.length=Ne+1;let xe=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Je=0,k=De.length;Je<k;Je++){let ve=De[Je],Re=Math.floor(ve.start/4),Ie=Math.ceil(ve.count/4),ke=Re%E.width,Ge=Math.floor(Re/E.width),lt=Ie,Ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,ke,Ge,lt,Ce,$,we,E.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,xe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function le(C,E,$){let we=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(we=i.TEXTURE_3D);let _e=J(C,E),De=E.source;t.bindTexture(we,C.__webglTexture,i.TEXTURE0+$);let Ne=n.get(De);if(De.version!==Ne.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Ce=At.getPrimaries(At.workingColorSpace),xt=E.colorSpace===Fi?null:At.getPrimaries(E.colorSpace),nt=E.colorSpace===Fi||Ce===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ge=v(E.image,!1,s.maxTextureSize);ge=Fe(E,ge);let Oe=r.convert(E.format,E.colorSpace),Je=r.convert(E.type),k=M(E.internalFormat,Oe,Je,E.normalized,E.colorSpace,E.isVideoTexture);ye(we,E);let ve,Re=E.mipmaps,Ie=E.isVideoTexture!==!0,ke=Ne.__version===void 0||_e===!0,Ge=De.dataReady,lt=y(E,ge);if(E.isDepthTexture)k=x(E.format===Xi,E.type),ke&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,k,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,k,ge.width,ge.height,0,Oe,Je,null));else if(E.isDataTexture)if(Re.length>0){Ie&&ke&&t.texStorage2D(i.TEXTURE_2D,lt,k,Re[0].width,Re[0].height);for(let Ce=0,xt=Re.length;Ce<xt;Ce++)ve=Re[Ce],Ie?Ge&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,ve.width,ve.height,Oe,Je,ve.data):t.texImage2D(i.TEXTURE_2D,Ce,k,ve.width,ve.height,0,Oe,Je,ve.data);E.generateMipmaps=!1}else Ie?(ke&&t.texStorage2D(i.TEXTURE_2D,lt,k,ge.width,ge.height),Ge&&re(E,ge,Oe,Je)):t.texImage2D(i.TEXTURE_2D,0,k,ge.width,ge.height,0,Oe,Je,ge.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ie&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,k,Re[0].width,Re[0].height,ge.depth);for(let Ce=0,xt=Re.length;Ce<xt;Ce++)if(ve=Re[Ce],E.format!==Ui)if(Oe!==null)if(Ie){if(Ge)if(E.layerUpdates.size>0){let nt=au(ve.width,ve.height,E.format,E.type);for(let Ve of E.layerUpdates){let vt=ve.data.subarray(Ve*nt/ve.data.BYTES_PER_ELEMENT,(Ve+1)*nt/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,Ve,ve.width,ve.height,1,Oe,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,ve.width,ve.height,ge.depth,Oe,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,k,ve.width,ve.height,ge.depth,0,ve.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,ve.width,ve.height,ge.depth,Oe,Je,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,k,ve.width,ve.height,ge.depth,0,Oe,Je,ve.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ie&&ke&&t.texStorage2D(i.TEXTURE_2D,lt,k,Re[0].width,Re[0].height);for(let Ce=0,xt=Re.length;Ce<xt;Ce++)ve=Re[Ce],E.format!==Ui?Oe!==null?Ie?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,ve.width,ve.height,Oe,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,k,ve.width,ve.height,0,ve.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Ge&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,ve.width,ve.height,Oe,Je,ve.data):t.texImage2D(i.TEXTURE_2D,Ce,k,ve.width,ve.height,0,Oe,Je,ve.data)}else if(E.isDataArrayTexture)if(Ie){if(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,k,ge.width,ge.height,ge.depth),Ge)if(E.layerUpdates.size>0){let Ce=au(ge.width,ge.height,E.format,E.type);for(let xt of E.layerUpdates){let nt=ge.data.subarray(xt*Ce/ge.data.BYTES_PER_ELEMENT,(xt+1)*Ce/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,ge.width,ge.height,1,Oe,Je,nt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Oe,Je,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,ge.width,ge.height,ge.depth,0,Oe,Je,ge.data);else if(E.isData3DTexture)Ie?(ke&&t.texStorage3D(i.TEXTURE_3D,lt,k,ge.width,ge.height,ge.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Oe,Je,ge.data)):t.texImage3D(i.TEXTURE_3D,0,k,ge.width,ge.height,ge.depth,0,Oe,Je,ge.data);else if(E.isFramebufferTexture){if(ke)if(Ie)t.texStorage2D(i.TEXTURE_2D,lt,k,ge.width,ge.height);else{let Ce=ge.width,xt=ge.height;for(let nt=0;nt<lt;nt++)t.texImage2D(i.TEXTURE_2D,nt,k,Ce,xt,0,Oe,Je,null),Ce>>=1,xt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ce=i.canvas;if(Ce.getAttribute("content")!=="drawable"&&Ce.setAttribute("content","drawable"),ge.hasAttribute("drawable")||ge.setAttribute("drawable",""),ge.parentNode!==Ce){Ce.appendChild(ge),f.add(E),Ce.onpaint=vt=>{let xn=vt.changedElements;for(let Ei of f)xn.includes(Ei.image)&&(Ei.needsUpdate=!0)},Ce.requestPaint();return}let xt;try{xt=Ce.getElementImageDefaultSize(ge)}catch(vt){if(vt.name!=="InvalidStateError")throw vt;Ce.requestPaint();return}let nt=Math.ceil(xt.width),Ve=Math.ceil(xt.height);if(nt===0||Ve===0)return;(ke||C.__width!==nt||C.__height!==Ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,nt,Ve,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=nt,C.__height=Ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ge,{width:nt,height:Ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Ie&&ke){let Ce=Se(Re[0]);t.texStorage2D(i.TEXTURE_2D,lt,k,Ce.width,Ce.height)}for(let Ce=0,xt=Re.length;Ce<xt;Ce++)ve=Re[Ce],Ie?Ge&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Oe,Je,ve):t.texImage2D(i.TEXTURE_2D,Ce,k,Oe,Je,ve);E.generateMipmaps=!1}else if(Ie){if(ke){let Ce=Se(ge);t.texStorage2D(i.TEXTURE_2D,lt,k,Ce.width,Ce.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,Je,ge)}else t.texImage2D(i.TEXTURE_2D,0,k,Oe,Je,ge);T(E)&&E.mipmapsAutoUpdate===!0&&S(we),Ne.__version=De.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ae(C,E,$){if(E.image.length!==6)return;let we=J(C,E),_e=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);let De=n.get(_e);if(_e.version!==De.__version||we===!0){t.activeTexture(i.TEXTURE0+$);let Ne=At.getPrimaries(At.workingColorSpace),xe=E.colorSpace===Fi?null:At.getPrimaries(E.colorSpace),ge=E.colorSpace===Fi||Ne===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Oe=E.isCompressedTexture||E.image[0].isCompressedTexture,Je=E.image[0]&&E.image[0].isDataTexture,k=[];for(let Ve=0;Ve<6;Ve++)!Oe&&!Je?k[Ve]=v(E.image[Ve],!0,s.maxCubemapSize):k[Ve]=Je?E.image[Ve].image:E.image[Ve],k[Ve]=Fe(E,k[Ve]);let ve=k[0],Re=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),ke=M(E.internalFormat,Re,Ie,E.normalized,E.colorSpace),Ge=E.isVideoTexture!==!0,lt=De.__version===void 0||we===!0,Ce=_e.dataReady,xt=y(E,ve);ye(i.TEXTURE_CUBE_MAP,E);let nt;if(E.isDepthTexture){if(ke=x(E.format===Xi,E.type),lt)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ke,ve.width,ve.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,ke,ve.width,ve.height,0,Re,Ie,null)}else if(Oe){Ge&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,ke,ve.width,ve.height);for(let Ve=0;Ve<6;Ve++){nt=k[Ve].mipmaps;for(let vt=0;vt<nt.length;vt++){let xn=nt[vt];E.format!==Ui?Re!==null?Ge?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,vt,0,0,xn.width,xn.height,Re,xn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,vt,ke,xn.width,xn.height,0,xn.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,vt,0,0,xn.width,xn.height,Re,Ie,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,vt,ke,xn.width,xn.height,0,Re,Ie,xn.data)}}}else{if(nt=E.mipmaps,Ge&&lt){nt.length>0&&xt++;let Ve=Se(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,ke,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(Je){Ge?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,k[Ve].width,k[Ve].height,Re,Ie,k[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,ke,k[Ve].width,k[Ve].height,0,Re,Ie,k[Ve].data);for(let vt=0;vt<nt.length;vt++){let Ei=nt[vt].image[Ve].image;Ge?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,vt+1,0,0,Ei.width,Ei.height,Re,Ie,Ei.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,vt+1,ke,Ei.width,Ei.height,0,Re,Ie,Ei.data)}}else{Ge?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Re,Ie,k[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,ke,Re,Ie,k[Ve]);for(let vt=0;vt<nt.length;vt++){let xn=nt[vt];Ge?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,vt+1,0,0,Re,Ie,xn.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,vt+1,ke,Re,Ie,xn.image[Ve])}}}T(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),De.__version=_e.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Te(C,E,$,we,_e,De){let Ne=r.convert($.format,$.colorSpace),xe=r.convert($.type),ge=M($.internalFormat,Ne,xe,$.normalized,$.colorSpace),Oe=n.get(E),Je=n.get($);if(Je.__renderTarget=E,!Oe.__hasExternalTextures){let k=Math.max(1,E.width>>De),ve=Math.max(1,E.height>>De);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,De,ge,k,ve,E.depth,0,Ne,xe,null):t.texImage2D(_e,De,ge,k,ve,0,Ne,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,_e,Je.__webglTexture,0,Le(E)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,_e,Je.__webglTexture,De),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(C,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let we=E.depthTexture,_e=we&&we.isDepthTexture?we.type:null,De=x(E.stencilBuffer,_e),Ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(E),De,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(E),De,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,De,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,C)}else{let we=E.textures;for(let _e=0;_e<we.length;_e++){let De=we[_e],Ne=r.convert(De.format,De.colorSpace),xe=r.convert(De.type),ge=M(De.internalFormat,Ne,xe,De.normalized,De.colorSpace);de(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(E),ge,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(E),ge,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ge,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(C,E,$){let we=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(E.depthTexture);_e.__renderTarget=E;let De=we?E.depthTexture.image[0]:E.depthTexture.image;(!_e.__webglTexture||De.width!==E.width||De.height!==E.height)&&(De.width=E.width,De.height=E.height,E.depthTexture.needsUpdate=!0),we?ne(E.depthTexture,0):K(E.depthTexture,0);let Ne=_e.__webglTexture,xe=Le(E),ge=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Oe=E.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ki)de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Oe,ge,Ne,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,Oe,ge,Ne,0);else if(E.depthTexture.format===Xi)de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Oe,ge,Ne,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,Oe,ge,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(C){let E=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let we=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),we){let _e=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,we.removeEventListener("dispose",_e)};we.addEventListener("dispose",_e),E.__depthDisposeCallback=_e}E.__boundDepthTexture=we}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let we=0;we<6;we++)fe(E.__webglFramebuffer[we],C,we);else C.texture.mipmaps.length>0?fe(E.__webglFramebuffer[0],C,0):fe(E.__webglFramebuffer,C,0);else if($){E.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[we]),E.__webglDepthbuffer[we]===void 0)E.__webglDepthbuffer[we]=i.createRenderbuffer(),Ue(E.__webglDepthbuffer[we],C,!1);else{let _e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=E.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,De)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ue(E.__webglDepthbuffer,C,!1);else{let _e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,De)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(C,E,$){let we=n.get(C);E!==void 0&&Te(we.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Qe(C)}function qe(C){let E=C.texture,$=n.get(C),we=n.get(E);C.addEventListener("dispose",Q),A(C);let _e=C.textures,De=C.isWebGLCubeRenderTarget===!0,Ne=_e.length>1;if(Ne||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=E.version,a.memory.textures++),De){$.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(E.mipmaps.length>0){$.__webglFramebuffer[xe]=[];for(let ge=0;ge<E.mipmaps.length;ge++)$.__webglFramebuffer[xe][ge]=i.createFramebuffer()}else $.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let xe=0;xe<E.mipmaps.length;xe++)$.__webglFramebuffer[xe]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let xe=0,ge=_e.length;xe<ge;xe++){let Oe=n.get(_e[xe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&de(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let xe=0;xe<_e.length;xe++){let ge=_e[xe];$.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[xe]);let Oe=r.convert(ge.format,ge.colorSpace),Je=r.convert(ge.type),k=M(ge.internalFormat,Oe,Je,ge.normalized,ge.colorSpace,C.isXRRenderTarget===!0),ve=Le(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,k,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,$.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue($.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(De){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),ye(i.TEXTURE_CUBE_MAP,E);for(let xe=0;xe<6;xe++)if(E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)Te($.__webglFramebuffer[xe][ge],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ge);else Te($.__webglFramebuffer[xe],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);T(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let xe=0,ge=_e.length;xe<ge;xe++){let Oe=_e[xe],Je=n.get(Oe),k=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(k=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Je.__webglTexture),ye(k,Oe),Te($.__webglFramebuffer,C,Oe,i.COLOR_ATTACHMENT0+xe,k,0),T(Oe)&&S(k)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,we.__webglTexture),ye(xe,E),E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)Te($.__webglFramebuffer[ge],C,E,i.COLOR_ATTACHMENT0,xe,ge);else Te($.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,xe,0);T(E)?S(xe):E.mipmaps.length>0&&i.texParameteri(xe,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Qe(C)}function V(C){let E=C.textures;for(let $=0,we=E.length;$<we;$++){let _e=E[$];if(T(_e)&&_e.mipmapsAutoUpdate===!0){let De=b(C),Ne=n.get(_e).__webglTexture;t.bindTexture(De,Ne),S(De),t.unbindTexture()}}}let st=[];function Z(C){if(C.samples>0){if(de(C)===!1){let E=C.textures,$=C.width,we=C.height,_e=i.COLOR_BUFFER_BIT,De=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(C),xe=E.length>1;if(xe)for(let Oe=0;Oe<E.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Oe=0;Oe<E.length;Oe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Oe]);let Je=n.get(E[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,$,we,0,0,$,we,_e,i.NEAREST),l===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+Oe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&st.push(De),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Oe=0;Oe<E.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Oe]);let Je=n.get(E[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Le(C){return Math.min(s.maxSamples,C.samples)}function de(C){let E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ze(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Fe(C,E){let $=C.colorSpace,we=C.format,_e=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==ra&&$!==Fi&&(At.getTransfer($)===Ut?(we!==Ui||_e!==ei)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",$)),E}function Se(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=U,this.getTextureUnits=oe,this.setTextureUnits=q,this.setTexture2D=K,this.setTexture2DArray=te,this.setTexture3D=ie,this.setTextureCube=ne,this.rebindTextures=be,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=de,this.dispose=O}function dg(i,e){function t(n,s=Fi){let r,a=At.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wh)return i.BYTE;if(n===Xh)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===bl)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===Ui)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Ql)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===Fa||n===Oa||n===Ba||n===Ha)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===Hl||n===zl||n===kl||n===za||n===Gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===rc||n===ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sc)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===lc||n===ka||n===cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new me(new Mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Mu,g={},v=t.getContextAttributes(),T=null,S=null,b=[],M=[],x=new Me,y=null,A=null,L=new ft;L.viewport=new Zt;let P=new ft;P.viewport=new Zt;let Q=[L,P],R=new Sl,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let K=b[B];return K===void 0&&(K=new Sr,b[B]=K),K.getTargetRaySpace()},this.getControllerGrip=function(B){let K=b[B];return K===void 0&&(K=new Sr,b[B]=K),K.getGripSpace()},this.getHand=function(B){let K=b[B];return K===void 0&&(K=new Sr,b[B]=K),K.getHandSpace()};function H(B){let K=M.indexOf(B.inputSource);if(K===-1)return;let te=b[K];te!==void 0&&(te.update(B.inputSource,B.frame,c||a),te.dispatchEvent({type:B.type,data:B.inputSource}))}function I(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",F);for(let B=0;B<b.length;B++){let K=M[B];K!==null&&(M[B]=null,b[B].disconnect(K))}N=null,O=null,m.reset();for(let B in g)delete g[B];if(e.setRenderTarget(T),d=null,u=null,f=null,s=null,S=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),A!==null){let B=A.camera;B.fov=A.fov,B.zoom=A.zoom,B.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",I),s.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ie=null,ne=null;v.depth&&(ne=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=v.stencil?Xi:ki,ie=v.stencil?qs:Ni);let pe={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(pe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Zn(u.textureWidth,u.textureHeight,{format:Ui,type:ei,depthTexture:new ss(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Zn(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(B){for(let K=0;K<B.removed.length;K++){let te=B.removed[K],ie=M.indexOf(te);ie>=0&&(M[ie]=null,b[ie].disconnect(te))}for(let K=0;K<B.added.length;K++){let te=B.added[K],ie=M.indexOf(te);if(ie===-1){for(let pe=0;pe<b.length;pe++)if(pe>=M.length){M.push(te),ie=pe;break}else if(M[pe]===null){M[pe]=te,ie=pe;break}if(ie===-1)break}let ne=b[ie];ne&&ne.connect(te)}}function z(B,K){K===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(K.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let K=B.near,te=B.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(te=m.depthFar)),R.near=P.near=L.near=K,R.far=P.far=L.far=te,(N!==R.near||O!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,O=R.far),R.layers.mask=B.layers.mask|6,L.layers.mask=R.layers.mask&-5,P.layers.mask=R.layers.mask&-3;let ie=B.parent,ne=R.cameras;z(R,ie);for(let pe=0;pe<ne.length;pe++)z(ne[pe],ie);R.projectionMatrix.copy(L.projectionMatrix),R.projectionMatrixInverse.copy(L.projectionMatrixInverse),A===null&&B.isPerspectiveCamera&&(A={camera:B,fov:B.fov,zoom:B.zoom}),U(B,R,ie)};function U(B,K,te){te===null?B.matrix.copy(K.matrixWorld):(B.matrix.copy(te.matrixWorld),B.matrix.invert(),B.matrix.multiply(K.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(K.projectionMatrix),B.projectionMatrixInverse.copy(K.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ca*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(B){return g[B]};let oe=null;function q(B,K){if(h=K.getViewerPose(c||a),p=K,h!==null){let te=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let ie=!1;te.length!==R.cameras.length&&(R.cameras.length=0,ie=!0);for(let he=0;he<te.length;he++){let ye=te[he],J=null;if(d!==null)J=d.getViewport(ye);else{let re=f.getViewSubImage(u,ye);J=re.viewport,he===0&&(e.setRenderTargetTextures(S,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(S))}let Y=Q[he];Y===void 0&&(Y=new ft,Y.layers.enable(he),Y.viewport=new Zt,Q[he]=Y),Y.matrix.fromArray(ye.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ye.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(J.x,J.y,J.width,J.height),he===0&&(R.matrix.copy(Y.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ie===!0&&R.cameras.push(Y)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let he=f.getDepthInformation(te[0]);he&&he.isValid&&he.texture&&m.init(he,s.renderState)}if(ne&&ne.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let he=0;he<te.length;he++){let ye=te[he].camera;if(ye){let J=g[ye];J||(J=new va,g[ye]=J);let Y=f.getCameraImage(ye);J.sourceTexture=Y}}}}for(let te=0;te<b.length;te++){let ie=M[te],ne=b[te];ie!==null&&ne!==void 0&&ne.update(ie,K,c||a)}oe&&oe(B,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}let Ee=new Kd;Ee.setAnimationLoop(q),this.setAnimationLoop=function(B){oe=B},this.dispose=function(){}}},gg=new Tt,lp=new ut;lp.set(-1,0,0,0,1,0,0,0,1);function xg(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,iu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,S=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(gg.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(lp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _g(i,e,t,n){let s={},r={};function a(v,T){let S=T.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,T){let S=s[v.id];S===void 0&&(p(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",m));let b=T.program;n.updateUBOMapping(v,b);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let T=i.createBuffer(),S=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],S=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,x=S.length;M<x;M++){let y=S[M];if(Array.isArray(y))for(let A=0,L=y.length;A<L;A++)h(y[A],M,A,b);else h(y,M,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,S,b){if(u(v,T,S,b)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let A=0;A<x.length;A++){let L=x[A],P=_(L,!0);f(L,v.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function f(v,T,S){typeof v=="number"||typeof v=="boolean"?T[S]=v:v.isMatrix3?(T[S]=v.elements[0],T[S+1]=v.elements[1],T[S+2]=v.elements[2],T[S+3]=0,T[S+4]=v.elements[3],T[S+5]=v.elements[4],T[S+6]=v.elements[5],T[S+7]=0,T[S+8]=v.elements[6],T[S+9]=v.elements[7],T[S+10]=v.elements[8],T[S+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-S),S):v.toArray(T,S)}function u(v,T,S,b){let M=v.value,x=T+"_"+S;if(Array.isArray(M)){b[x]===void 0&&(b[x]=[]);let y=b[x],A=!1;for(let L=0;L<M.length;L++)d(M[L],y,L)===!0&&(A=!0);return A}return d(M,b,x)}function d(v,T,S){if(T[S]===void 0)return typeof v=="number"||typeof v=="boolean"?T[S]=v:ArrayBuffer.isView(v)?T[S]=v.slice():T[S]=v.clone(),!0;{let b=T[S];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return T[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let T=v.uniforms,S=0,b=16;for(let x=0,y=T.length;x<y;x++){let A=Array.isArray(T[x])?T[x]:[T[x]];for(let L=0,P=A.length;L<P;L++){let Q=A[L],R=Array.isArray(Q.value)?Q.value:[Q.value],N=Array.isArray(T[x])||Array.isArray(Q.value),O=S;for(let I=0,F=R.length;I<F;I++){let z=R[I],U=_(z,N),oe=S%b,q=oe%U.boundary,Ee=oe+q;S+=q,Ee!==0&&b-Ee<U.storage&&(S+=b-Ee),I===0&&(O=S),S+=U.storage}let H=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new H((S-O)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=O}}let M=S%b;return M>0&&(S+=b-M),v.__size=S,v.__cache={},this}function _(v,T){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var vg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function yg(){return qi===null&&(qi=new ma(vg,16,16,vs,li),qi.name="DFG_LUT",qi.minFilter=In,qi.magFilter=In,qi.wrapS=zi,qi.wrapT=zi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var gc=class{constructor(e={}){let{canvas:t=gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ei}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([Il,Pl,Ql]),g=new Set([ei,Ni,Dr,qs,Al,Rl]),v=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,M=null,x=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,P=!1,Q=null,R=null,N=null,O=null;this._outputColorSpace=Tn;let H=0,I=0,F=null,z=-1,U=null,oe=new Zt,q=new Zt,Ee=null,B=new $e(0),K=0,te=t.width,ie=t.height,ne=1,pe=null,ee=null,he=new Zt(0,0,te,ie),ye=new Zt(0,0,te,ie),J=!1,Y=new us,re=new tl,le=!1,Ae=!1,Te=new Tt,Ue=new D,fe=new Zt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function qe(){return F===null?ne:1}let V=n;function st(w,X){return t.getContext(w,X)}let Z,Le,de,ze,Fe,Se,C,E,$,we,_e,De,Ne,xe,ge,Oe,Je,k,ve,Re,Ie,ke,Ge;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),V===null){let X="webgl2";if(V=st(X,w),V===null)throw st(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(w){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),rt("WebGLRenderer: "+w.message),w}function lt(){Z=new Q3(V),Z.init(),Ie=new dg(V,Z),Le=new y3(V,Z,e,Ie),de=new ug(V,Z),Le.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),R=V.createFramebuffer(),N=V.createFramebuffer(),O=V.createFramebuffer(),ze=new D3(V),Fe=new $4,Se=new fg(V,Z,de,Fe,Le,Ie,ze),C=new C3(L),E=new I1(V),ke=new _3(V,E),$=new P3(V,E,ze,ke),we=new U3(V,$,E,ke,ze),k=new N3(V,Le,Se),ge=new M3(Fe),_e=new J4(L,C,Z,Le,ke,ge),De=new xg(L,Fe),Ne=new j4,xe=new rg(Z),Je=new x3(L,C,de,we,p,l),Oe=new hg(L,we,Le),Ge=new _g(V,ze,Le,de),ve=new v3(V,Z,ze),Re=new I3(V,Z,ze),ze.programs=_e.programs,L.capabilities=Le,L.extensions=Z,L.properties=Fe,L.renderLists=Ne,L.shadowMap=Oe,L.state=de,L.info=ze}_!==ei&&(A=new O3(_,t.width,t.height,o,s,r));let Ce=new Su(L,V);this.xr=Ce,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=Z.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Z.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(w){w===void 0||w===ne||(ne=w,this.setSize(te,ie,!1))},this.getSize=function(w){return w.set(te,ie)},this.setSize=function(w,X,ue=!0){if(Ce.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}te=w,ie=X,t.width=Math.floor(w*ne),t.height=Math.floor(X*ne),ue===!0&&(t.style.width=w+"px",t.style.height=X+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(te*ne,ie*ne).floor()},this.setDrawingBufferSize=function(w,X,ue){te=w,ie=X,ne=ue,t.width=Math.floor(w*ue),t.height=Math.floor(X*ue),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,w,X)},this.setEffects=function(w){if(_===ei){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let X=0;X<w.length;X++)if(w[X].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(oe)},this.getViewport=function(w){return w.copy(he)},this.setViewport=function(w,X,ue,se){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,X,ue,se),de.viewport(oe.copy(he).multiplyScalar(qe()).round())},this.getScissor=function(w){return w.copy(ye)},this.setScissor=function(w,X,ue,se){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,X,ue,se),de.scissor(q.copy(ye).multiplyScalar(qe()).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(w){de.setScissorTest(J=w)},this.setOpaqueSort=function(w){pe=w},this.setTransparentSort=function(w){ee=w},this.getClearColor=function(w){return w.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(w=!0,X=!0,ue=!0){let se=0;if(w){let ce=!1;if(F!==null){let Be=F.texture.format;ce=m.has(Be)}if(ce){let Be=F.texture.type,Ke=g.has(Be),He=Je.getClearColor(),Xe=Je.getClearAlpha(),it=He.r,ct=He.g,bt=He.b;Ke?(v[0]=it,v[1]=ct,v[2]=bt,v[3]=Xe,V.clearBufferuiv(V.COLOR,0,v)):(T[0]=it,T[1]=ct,T[2]=bt,T[3]=Xe,V.clearBufferiv(V.COLOR,0,T))}else se|=V.COLOR_BUFFER_BIT}X&&(se|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(se|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&V.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),Q=w},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),A!==null&&A.dispose(),Je.dispose(),Ne.dispose(),xe.dispose(),Se.dispose(),Fe.dispose(),C.dispose(),we.dispose(),$.dispose(),ke.dispose(),Ge.dispose(),_e.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",zu),Ce.removeEventListener("sessionend",ku),Cs.stop()};function xt(w){w.preventDefault(),la("WebGLRenderer: Context Lost."),P=!0}function nt(){la("WebGLRenderer: Context Restored."),P=!1;let w=ze.autoReset,X=Oe.enabled,ue=Oe.autoUpdate,se=Oe.needsUpdate,ce=Oe.type;lt(),ze.autoReset=w,Oe.enabled=X,Oe.autoUpdate=ue,Oe.needsUpdate=se,Oe.type=ce}function Ve(w){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function vt(w){let X=w.target;X.removeEventListener("dispose",vt),xn(X)}function xn(w){Ei(w),Fe.remove(w)}function Ei(w){let X=Fe.get(w).programs;X!==void 0&&(X.forEach(function(ue){_e.releaseProgram(ue)}),(w.isShaderMaterial||w.isNodeMaterial)&&_e.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,ue,se,ce,Be){X===null&&(X=Qe);let Ke=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,He=p0(w,X,ue,se,ce);de.setMaterial(se,Ke);let Xe=ue.index,it=1;if(se.wireframe===!0){if(Xe=$.getWireframeAttribute(ue),Xe===void 0)return;it=2}let ct=ue.drawRange,bt=ue.attributes.position,tt=ct.start*it,Et=(ct.start+ct.count)*it;Be!==null&&(tt=Math.max(tt,Be.start*it),Et=Math.min(Et,(Be.start+Be.count)*it)),Xe!==null?(tt=Math.max(tt,0),Et=Math.min(Et,Xe.count)):bt!=null&&(tt=Math.max(tt,0),Et=Math.min(Et,bt.count));let cn=Et-tt;if(cn<0||cn===1/0)return;ke.setup(ce,se,He,ue,Xe);let $t,Yt=ve;if(Xe!==null&&($t=E.get(Xe),Yt=Re,Yt.setIndex($t)),ce.isMesh)se.wireframe===!0?(de.setLineWidth(se.wireframeLinewidth*qe()),Yt.setMode(V.LINES)):Yt.setMode(V.TRIANGLES);else if(ce.isLine){let zn=se.linewidth;zn===void 0&&(zn=1),de.setLineWidth(zn*qe()),ce.isLineSegments?Yt.setMode(V.LINES):ce.isLineLoop?Yt.setMode(V.LINE_LOOP):Yt.setMode(V.LINE_STRIP)}else ce.isPoints?Yt.setMode(V.POINTS):ce.isSprite&&Yt.setMode(V.TRIANGLES);if(ce.isBatchedMesh)if(Z.get("WEBGL_multi_draw"))Yt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let zn=ce._multiDrawStarts,je=ce._multiDrawCounts,qn=ce._multiDrawCount,Dt=Xe?E.get(Xe).bytesPerElement:1,Qs=Fe.get(se).currentProgram.getUniforms();for(let kn=0;kn<qn;kn++)Qs.setValue(V,"_gl_DrawID",kn),Yt.render(zn[kn]/Dt,je[kn])}else if(ce.isInstancedMesh)Yt.renderInstances(tt,cn,ce.count);else if(ue.isInstancedBufferGeometry){let zn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,je=Math.min(ue.instanceCount,zn);Yt.renderInstances(tt,cn,je)}else Yt.render(tt,cn)};function Hu(w,X,ue,se){Q!==null&&w.isNodeMaterial&&Q.setObject(se,w),le===!0&&ge.setState(w,ue,!1),w.transparent===!0&&w.side===wt&&w.forceSinglePass===!1?(w.side=Un,w.needsUpdate=!0,Wr(w,X,se),w.side=gs,w.needsUpdate=!0,Wr(w,X,se),w.side=wt):Wr(w,X,se)}this.compile=function(w,X,ue=null){ue===null&&(ue=w),Q!==null&&Q.renderStart(w,X,ue),M=xe.get(ue),M.init(X),y.push(M),ue.traverseVisible(function(ce){ce.isLight&&ce.layers.test(X.layers)&&(M.pushLight(ce),ce.castShadow&&M.pushShadow(ce))}),w!==ue&&w.traverseVisible(function(ce){ce.isLight&&ce.layers.test(X.layers)&&(M.pushLight(ce),ce.castShadow&&M.pushShadow(ce))}),M.setupLights(),Q!==null&&Q.updateLights(M.state.lightsArray),Ae=this.localClippingEnabled,le=ge.init(this.clippingPlanes,Ae),le===!0&&ge.setGlobalState(this.clippingPlanes,X),Q!==null&&Oe.render(M.state.shadowsArray,ue,X);let se=new Set;return w.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Be=ce.material;if(Be)if(Array.isArray(Be))for(let Ke=0;Ke<Be.length;Ke++){let He=Be[Ke];Hu(He,ue,X,ce),se.add(He)}else Hu(Be,ue,X,ce),se.add(Be)}),M=y.pop(),Q!==null&&Q.renderEnd(),se},this.compileAsync=function(w,X,ue=null){let se=this.compile(w,X,ue);return new Promise(ce=>{function Be(){if(se.forEach(function(Ke){let Xe=Fe.get(Ke).currentProgram;(Xe===void 0||Xe.isReady())&&se.delete(Ke)}),se.size===0){ce(w);return}setTimeout(Be,10)}Z.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let kc=null;function f0(w){kc&&kc(w)}function zu(){Cs.stop()}function ku(){Cs.start()}let Cs=new Kd;Cs.setAnimationLoop(f0),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(w){kc=w,Ce.setAnimationLoop(w),w===null?Cs.stop():Cs.start()},Ce.addEventListener("sessionstart",zu),Ce.addEventListener("sessionend",ku),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;Q!==null&&Q.renderStart(w,X);let ue=Ce.enabled===!0&&Ce.isPresenting===!0,se=A!==null&&(F===null||ue)&&A.begin(L,F);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(X),X=Ce.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,X,F),M=xe.get(w,y.length),M.init(X),M.state.textureUnits=Se.getTextureUnits(),y.push(M),Te.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?re.setFromArrayCamera(X):Y.setFromProjectionMatrix(Te,di,X.reversedDepth),Ae=this.localClippingEnabled,le=ge.init(this.clippingPlanes,Ae),b=Ne.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Ke=L.xr.getDepthSensingMesh();Ke!==null&&Gc(Ke,X,-1/0,L.sortObjects)}Gc(w,X,0,L.sortObjects),b.finish(),Q!==null&&Q.updateLights(M.state.lightsArray),L.sortObjects===!0&&b.sort(pe,ee),be=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,be&&Je.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),le===!0&&ge.beginShadows();let ce=M.state.shadowsArray;if(Oe.render(ce,w,X),le===!0&&ge.endShadows(),(se&&A.hasRenderPass())===!1){let Ke=b.opaque,He=b.transmissive;if(M.setupLights(),X.isArrayCamera){let Xe=X.cameras;if(He.length>0)for(let it=0,ct=Xe.length;it<ct;it++){let bt=Xe[it];Vu(Ke,He,w,bt)}be&&Je.render(w);for(let it=0,ct=Xe.length;it<ct;it++){let bt=Xe[it];Gu(b,w,bt,bt.viewport)}}else He.length>0&&Vu(Ke,He,w,X),be&&Je.render(w),Gu(b,w,X)}F!==null&&I===0&&(Se.updateMultisampleRenderTarget(F),Se.updateRenderTargetMipmap(F)),se&&A.end(L),w.isScene===!0&&w.onAfterRender(L,w,X),ke.resetDefaultState(),z=-1,U=null,y.pop(),y.length>0?(M=y[y.length-1],Se.setTextureUnits(M.state.textureUnits),le===!0&&ge.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,Q!==null&&Q.renderEnd()};function Gc(w,X,ue,se){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)ue=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Ke=X.isArrayCamera?re:Y;if(!w.frustumCulled||w.intersectsFrustum(Ke)){se&&fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Te);let He=we.update(w),Xe=w.material;Xe.visible&&b.push(w,He,Xe,ue,fe.z,null,X)}}else if(w.isMesh||w.isLine||w.isPoints){let Ke=X.isArrayCamera?re:Y;if(!w.frustumCulled||w.intersectsFrustum(Ke)){let He=we.update(w),Xe=w.material;if(se&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),fe.copy(w.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),fe.copy(He.boundingSphere.center)),fe.applyMatrix4(w.matrixWorld).applyMatrix4(Te)),Array.isArray(Xe)){let it=He.groups;for(let ct=0,bt=it.length;ct<bt;ct++){let tt=it[ct],Et=Xe[tt.materialIndex];Et&&Et.visible&&b.push(w,He,Et,ue,fe.z,tt,X)}}else Xe.visible&&b.push(w,He,Xe,ue,fe.z,null,X)}}}let Be=w.children;for(let Ke=0,He=Be.length;Ke<He;Ke++)Gc(Be[Ke],X,ue,se)}function Gu(w,X,ue,se){let{opaque:ce,transmissive:Be,transparent:Ke}=w;M.setupLightsView(ue),le===!0&&ge.setGlobalState(L.clippingPlanes,ue),se&&de.viewport(oe.copy(se)),ce.length>0&&ro(ce,X,ue),Be.length>0&&ro(Be,X,ue),Ke.length>0&&ro(Ke,X,ue),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Vu(w,X,ue,se){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[se.id]===void 0){let tt=Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[se.id]=new Zn(1,1,{generateMipmaps:!0,type:tt?li:ei,minFilter:Xs,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Be=M.state.transmissionRenderTarget[se.id],Ke=se.viewport||oe;Be.setSize(Ke.z*L.transmissionResolutionScale,Ke.w*L.transmissionResolutionScale);let He=L.getRenderTarget(),Xe=L.getActiveCubeFace(),it=L.getActiveMipmapLevel();L.setRenderTarget(Be),L.getClearColor(B),K=L.getClearAlpha(),K<1&&L.setClearColor(16777215,.5),L.clear(),be&&Je.render(ue);let ct=L.toneMapping;L.toneMapping=vi;let bt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),M.setupLightsView(se),le===!0&&ge.setGlobalState(L.clippingPlanes,se),ro(w,ue,se),Se.updateMultisampleRenderTarget(Be),Se.updateRenderTargetMipmap(Be),Z.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Et=0,cn=X.length;Et<cn;Et++){let $t=X[Et],{object:Yt,geometry:zn,material:je,group:qn}=$t;if(je.side===wt&&Yt.layers.test(se.layers)){let Dt=je.side;je.side=Un,je.needsUpdate=!0,Wu(Yt,ue,se,zn,je,qn),je.side=Dt,je.needsUpdate=!0,tt=!0}}tt===!0&&(Se.updateMultisampleRenderTarget(Be),Se.updateRenderTargetMipmap(Be))}L.setRenderTarget(He,Xe,it),L.setClearColor(B,K),bt!==void 0&&(se.viewport=bt),L.toneMapping=ct}function ro(w,X,ue){let se=X.isScene===!0?X.overrideMaterial:null;for(let ce=0,Be=w.length;ce<Be;ce++){let Ke=w[ce],{object:He,geometry:Xe,group:it}=Ke,ct=Ke.material;ct.allowOverride===!0&&se!==null&&(ct=se),He.layers.test(ue.layers)&&Wu(He,X,ue,Xe,ct,it)}}function Wu(w,X,ue,se,ce,Be){Q!==null&&ce.isNodeMaterial&&Q.setObject(w,ce),w.onBeforeRender(L,X,ue,se,ce,Be),w.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ce.onBeforeRender(L,X,ue,se,w,Be),ce.transparent===!0&&ce.side===wt&&ce.forceSinglePass===!1?(ce.side=Un,ce.needsUpdate=!0,L.renderBufferDirect(ue,X,se,ce,w,Be),ce.side=gs,ce.needsUpdate=!0,L.renderBufferDirect(ue,X,se,ce,w,Be),ce.side=wt):L.renderBufferDirect(ue,X,se,ce,w,Be),w.onAfterRender(L,X,ue,se,ce,Be)}function Xu(w){let X=0;for(let ue of w)ue.texture!==null&&X++;return X}function Wr(w,X,ue){X.isScene!==!0&&(X=Qe);let se=Fe.get(w),ce=M.state.lights,Be=M.state.shadowsArray,Ke=ce.state.version,He=_e.getParameters(w,ce.state,Be,X,ue,M.state.lightProbeGridArray),Xe=_e.getProgramCacheKey(He),it=se.programs;se.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?X.environment:null,se.fog=X.fog;let ct=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;se.envMap=C.get(w.envMap||se.environment,ct),se.envMapRotation=se.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,it===void 0&&(w.addEventListener("dispose",vt),it=new Map,se.programs=it,se.programVariants=new Map);let bt=it.get(Xe);if(bt!==void 0){if(se.currentProgram===bt&&se.lightsStateVersion===Ke)return Yu(w,He),bt}else He.uniforms=_e.getUniforms(w),Q!==null&&w.isNodeMaterial&&Q.build(w,ue,He),w.onBeforeCompile(He,L),bt=_e.acquireProgram(He,Xe),it.set(Xe,bt),se.uniforms=He.uniforms;let tt=se.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(tt.clippingPlanes=ge.uniform),Yu(w,He),se.needsLights=g0(w),se.lightsStateVersion=Ke,se.needsLights&&(tt.ambientLightColor.value=ce.state.ambient,tt.sunLights.value=ce.state.sun,tt.sunLightShadows.value=ce.state.sunShadow,tt.directionalLights.value=ce.state.directional,tt.directionalLightShadows.value=ce.state.directionalShadow,tt.spotLights.value=ce.state.spot,tt.spotLightShadows.value=ce.state.spotShadow,tt.rectAreaLights.value=ce.state.rectArea,tt.ltc_1.value=ce.state.rectAreaLTC1,tt.ltc_2.value=ce.state.rectAreaLTC2,tt.pointLights.value=ce.state.point,tt.pointLightShadows.value=ce.state.pointShadow,tt.hemisphereLights.value=ce.state.hemi,tt.sunShadowMatrix.value=ce.state.sunShadowMatrix,tt.sunShadowCascade.value=ce.state.sunShadowCascade,tt.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,tt.spotLightMatrix.value=ce.state.spotLightMatrix,tt.spotLightMap.value=ce.state.spotLightMap,tt.pointShadowMatrix.value=ce.state.pointShadowMatrix),se.numLightProbeGrids=Xu(M.state.lightProbeGridArray),se.currentProgram=bt,se.uniformsList=null,bt}function d0(w,X,ue,se,ce){let Be=Fe.get(w),Ke=Be.currentProgram.id+","+se+","+ce,He=Be.programVariants.get(Ke);return He===void 0?(He=Wr(w,X,ue),Be.programVariants.set(Ke,He)):(Be.currentProgram=He,Be.uniformsList=null,Be.outputColorSpace=se,Be.toneMapping=ce),He}function qu(w){if(w.uniformsList===null){let X=w.currentProgram.getUniforms();w.uniformsList=Nr.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function Yu(w,X){let ue=Fe.get(w);ue.outputColorSpace=X.outputColorSpace,ue.batching=X.batching,ue.batchingColor=X.batchingColor,ue.instancing=X.instancing,ue.instancingColor=X.instancingColor,ue.instancingMorph=X.instancingMorph,ue.skinning=X.skinning,ue.morphTargets=X.morphTargets,ue.morphNormals=X.morphNormals,ue.morphColors=X.morphColors,ue.morphTargetsCount=X.morphTargetsCount,ue.numClippingPlanes=X.numClippingPlanes,ue.numIntersection=X.numClipIntersection,ue.vertexAlphas=X.vertexAlphas,ue.vertexTangents=X.vertexTangents,ue.toneMapping=X.toneMapping}function p0(w,X,ue,se,ce){X.isScene!==!0&&(X=Qe),Se.resetTextureUnits();let Be=X.fog,Ke=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?X.environment:null,He=F===null?L.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:At.workingColorSpace,Xe=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,it=C.get(se.envMap||Ke,Xe),ct=se.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,bt=!!ue.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),tt=!!ue.morphAttributes.position,Et=!!ue.morphAttributes.normal,cn=!!ue.morphAttributes.color,$t=vi;se.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&($t=L.toneMapping);let Yt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,zn=Yt!==void 0?Yt.length:0,je=Fe.get(se),qn=M.state.lights;if(le===!0&&(Ae===!0||w!==U)){let sn=w===U&&se.id===z;ge.setState(se,w,sn)}let Dt=!1,Qs=!1;se.version===je.__version?je.needsLights&&je.lightsStateVersion!==qn.state.version||ce.isBatchedMesh&&je.batching===!1||!ce.isBatchedMesh&&je.batching===!0||ce.isBatchedMesh&&je.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&je.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&je.instancing===!1||!ce.isInstancedMesh&&je.instancing===!0||ce.isSkinnedMesh&&je.skinning===!1||!ce.isSkinnedMesh&&je.skinning===!0||ce.isInstancedMesh&&je.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&je.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&je.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&je.instancingMorph===!1&&ce.morphTexture!==null||je.envMap!==it||se.fog===!0&&je.fog!==Be||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ge.numPlanes||je.numIntersection!==ge.numIntersection)||je.vertexAlphas!==ct||je.vertexTangents!==bt||je.morphTargets!==tt||je.morphNormals!==Et||je.morphColors!==cn||je.morphTargetsCount!==zn||je.numLightProbeGrids!==Xu(M.state.lightProbeGridArray)?Dt=!0:(je.outputColorSpace!==He||je.toneMapping!==$t)&&(Qs=!0):(Dt=!0,je.__version=se.version);let kn=je.currentProgram;(Dt===!0||Qs===!0)&&(kn=Qs===!0?d0(se,X,ce,He,$t):Wr(se,X,ce),Q&&se.isNodeMaterial&&Q.onUpdateProgram(se,kn,je));let ao=!1,as=!1,Ps=!1,Pt=kn.getUniforms(),Qn=je.uniforms;if(de.useProgram(kn.program)&&(ao=!0,as=!0,Ps=!0),se.id!==z&&(z=se.id,as=!0),ao||U!==w){de.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Pt.setValue(V,"projectionMatrix",w.projectionMatrix),Pt.setValue(V,"viewMatrix",w.matrixWorldInverse);let En=Pt.map.cameraPosition;En!==void 0&&En.setValue(V,Ue.setFromMatrixPosition(w.matrixWorld)),Le.logarithmicDepthBuffer&&Pt.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Pt.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),U!==w&&(U=w,as=!0,Ps=!0)}if(je.needsLights&&(qn.state.sunShadowMap.length>0&&Pt.setValue(V,"sunShadowMap",qn.state.sunShadowMap,Se),qn.state.directionalShadowMap.length>0&&Pt.setValue(V,"directionalShadowMap",qn.state.directionalShadowMap,Se),qn.state.spotShadowMap.length>0&&Pt.setValue(V,"spotShadowMap",qn.state.spotShadowMap,Se),qn.state.pointShadowMap.length>0&&Pt.setValue(V,"pointShadowMap",qn.state.pointShadowMap,Se)),ce.isSkinnedMesh){Pt.setOptional(V,ce,"bindMatrix"),Pt.setOptional(V,ce,"bindMatrixInverse");let sn=ce.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Pt.setValue(V,"boneTexture",sn.boneTexture,Se))}ce.isBatchedMesh&&(Pt.setOptional(V,ce,"batchingTexture"),Pt.setValue(V,"batchingTexture",ce._matricesTexture,Se),Pt.setOptional(V,ce,"batchingIdTexture"),Pt.setValue(V,"batchingIdTexture",ce._indirectTexture,Se),Pt.setOptional(V,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Pt.setValue(V,"batchingColorTexture",ce._colorsTexture,Se));let Ti=ue.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&k.update(ce,ue,kn),(as||je.receiveShadow!==ce.receiveShadow)&&(je.receiveShadow=ce.receiveShadow,Pt.setValue(V,"receiveShadow",ce.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&X.environment!==null&&(Qn.envMapIntensity.value=X.environmentIntensity),Qn.dfgLUT!==void 0&&(Qn.dfgLUT.value=yg()),as){if(Pt.setValue(V,"toneMappingExposure",L.toneMappingExposure),je.needsLights&&m0(Qn,Ps),Be&&se.fog===!0&&De.refreshFogUniforms(Qn,Be),De.refreshMaterialUniforms(Qn,se,ne,ie,M.state.transmissionRenderTarget[w.id]),je.needsLights&&je.numLightProbeGrids>0){let sn=S,En=0;for(let Oi of M.state.lightProbeGridArray)Oi.texture!==null&&(sn.textures[En]=Oi.texture,sn.min[En]=Oi.boundingBox.min,sn.max[En]=Oi.boundingBox.max,sn.resolution[En]=Oi.resolution,sn.intensity[En]=Oi.intensity,En++);for(let Oi in sn)sn[Oi].length=En;Qn.probesSH.value=sn.textures,Qn.probesMin.value=sn.min,Qn.probesMax.value=sn.max,Qn.probesResolution.value=sn.resolution,Qn.probesIntensity.value=sn.intensity}Nr.upload(V,qu(je),Qn,Se)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Nr.upload(V,qu(je),Qn,Se),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Pt.setValue(V,"center",ce.center),Pt.setValue(V,"modelViewMatrix",ce.modelViewMatrix),Pt.setValue(V,"normalMatrix",ce.normalMatrix),Pt.setValue(V,"modelMatrix",ce.matrixWorld),se.uniformsGroups!==void 0){let sn=se.uniformsGroups;for(let En=0,Oi=sn.length;En<Oi;En++){let Ju=sn[En];Ge.update(Ju,kn),Ge.bind(Ju,kn)}}return kn}function m0(w,X){w.ambientLightColor.needsUpdate=X,w.sunLights.needsUpdate=X,w.sunLightShadows.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function g0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(w,X,ue){let se=Fe.get(w);se.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Fe.get(w.texture).__webglTexture=X,Fe.get(w.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ue,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,X){let ue=Fe.get(w);ue.__webglFramebuffer=X,ue.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(w,X=0,ue=0){F=w,H=X,I=ue;let se=null,ce=!1,Be=!1;if(w){let He=Fe.get(w);if(He.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(V.FRAMEBUFFER,He.__webglFramebuffer),oe.copy(w.viewport),q.copy(w.scissor),Ee=w.scissorTest,de.viewport(oe),de.scissor(q),de.setScissorTest(Ee),z=-1;return}else if(He.__webglFramebuffer===void 0)Se.setupRenderTarget(w);else if(He.__hasExternalTextures)Se.rebindTextures(w,Fe.get(w.texture).__webglTexture,Fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ct=w.depthTexture;if(He.__boundDepthTexture!==ct){if(ct!==null&&Fe.has(ct)&&(w.width!==ct.image.width||w.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(w)}}let Xe=w.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Be=!0);let it=Fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(it[X])?se=it[X][ue]:se=it[X],ce=!0):w.samples>0&&Se.useMultisampledRTT(w)===!1?se=Fe.get(w).__webglMultisampledFramebuffer:Array.isArray(it)?se=it[ue]:se=it,oe.copy(w.viewport),q.copy(w.scissor),Ee=w.scissorTest}else oe.copy(he).multiplyScalar(ne).round(),q.copy(ye).multiplyScalar(ne).round(),Ee=J;if(ue!==0&&(se=R),de.bindFramebuffer(V.FRAMEBUFFER,se)&&de.drawBuffers(w,se),de.viewport(oe),de.scissor(q),de.setScissorTest(Ee),ce){let He=Fe.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+X,He.__webglTexture,ue)}else if(Be){let He=X;for(let Xe=0;Xe<w.textures.length;Xe++){let it=Fe.get(w.textures[Xe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Xe,it.__webglTexture,ue,He)}}else if(w!==null&&ue!==0){let He=Fe.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,He.__webglTexture,ue)}z=-1};function Zu(w){let X=Fe.get(w);return(X.__readFormat!==w.format||X.__readType!==w.type)&&(X.__readFormat=w.format,X.__readType=w.type,X.__formatReadable=Le.textureFormatReadable(w.format),X.__typeReadable=Le.textureTypeReadable(w.type)),X}this.readRenderTargetPixels=function(w,X,ue,se,ce,Be,Ke,He=0){if(!(w&&w.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(Xe=Xe[Ke]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let it=de.getBoundFramebuffer(V.READ_FRAMEBUFFER);de.bindFramebuffer(V.READ_FRAMEBUFFER,Xe);try{let ct=w.textures[He],bt=ct.format,tt=ct.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+He);let Et=Zu(ct);if(Et.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-se&&ue>=0&&ue<=w.height-ce&&V.readPixels(X,ue,se,ce,Ie.convert(bt),Ie.convert(tt),Be)}finally{de.bindFramebuffer(V.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(w,X,ue,se,ce,Be,Ke,He=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(Xe=Xe[Ke]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(X>=0&&X<=w.width-se&&ue>=0&&ue<=w.height-ce){let it=de.getBoundFramebuffer(V.READ_FRAMEBUFFER);de.bindFramebuffer(V.READ_FRAMEBUFFER,Xe);let ct=w.textures[He],bt=ct.format,tt=ct.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+He);let Et=Zu(ct);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,cn),V.bufferData(V.PIXEL_PACK_BUFFER,Be.byteLength,V.STREAM_READ),V.readPixels(X,ue,se,ce,Ie.convert(bt),Ie.convert(tt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(V.READ_FRAMEBUFFER,it);let $t=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await _d(V,$t,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,cn),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Be),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(cn),V.deleteSync($t),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,X=null,ue=0){let se=Math.pow(2,-ue),ce=Math.floor(w.image.width*se),Be=Math.floor(w.image.height*se),Ke=X!==null?X.x:0,He=X!==null?X.y:0;Se.setTexture2D(w,0),de.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ue,0,0,Ke,He,ce,Be),de.unbindTexture()},this.copyTextureToTexture=function(w,X,ue=null,se=null,ce=0,Be=0){let Ke,He,Xe,it,ct,bt,tt,Et,cn,$t=w.isCompressedTexture?w.mipmaps[Be]:w.image;if(ue!==null)Ke=ue.max.x-ue.min.x,He=ue.max.y-ue.min.y,Xe=ue.isBox3?ue.max.z-ue.min.z:1,it=ue.min.x,ct=ue.min.y,bt=ue.isBox3?ue.min.z:0;else{let Pt=Math.pow(2,-ce);Ke=Math.floor(w.width*Pt),He=Math.floor(w.height*Pt),w.isDataArrayTexture?Xe=$t.depth:w.isData3DTexture?Xe=Math.floor($t.depth*Pt):Xe=1,it=0,ct=0,bt=0}se!==null?(tt=se.x,Et=se.y,cn=se.z):(tt=0,Et=0,cn=0);let Yt=Ie.convert(X.format),zn=Ie.convert(X.type),je;X.isData3DTexture?(Se.setTexture3D(X,0),je=V.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Se.setTexture2DArray(X,0),je=V.TEXTURE_2D_ARRAY):(Se.setTexture2D(X,0),je=V.TEXTURE_2D),de.activeTexture(V.TEXTURE0),de.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,X.flipY),de.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),de.pixelStorei(V.UNPACK_ALIGNMENT,X.unpackAlignment);let qn=de.getParameter(V.UNPACK_ROW_LENGTH),Dt=de.getParameter(V.UNPACK_IMAGE_HEIGHT),Qs=de.getParameter(V.UNPACK_SKIP_PIXELS),kn=de.getParameter(V.UNPACK_SKIP_ROWS),ao=de.getParameter(V.UNPACK_SKIP_IMAGES);de.pixelStorei(V.UNPACK_ROW_LENGTH,$t.width),de.pixelStorei(V.UNPACK_IMAGE_HEIGHT,$t.height),de.pixelStorei(V.UNPACK_SKIP_PIXELS,it),de.pixelStorei(V.UNPACK_SKIP_ROWS,ct),de.pixelStorei(V.UNPACK_SKIP_IMAGES,bt);let as=w.isDataArrayTexture||w.isData3DTexture,Ps=X.isDataArrayTexture||X.isData3DTexture;if(w.isDepthTexture){let Pt=Fe.get(w),Qn=Fe.get(X),Ti=Fe.get(Pt.__renderTarget),sn=Fe.get(Qn.__renderTarget);de.bindFramebuffer(V.READ_FRAMEBUFFER,Ti.__webglFramebuffer),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let En=0;En<Xe;En++)as&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(w).__webglTexture,ce,bt+En),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(X).__webglTexture,Be,cn+En)),V.blitFramebuffer(it,ct,it+Ke,ct+He,tt,Et,tt+Ke,Et+He,V.DEPTH_BUFFER_BIT,V.NEAREST);de.bindFramebuffer(V.READ_FRAMEBUFFER,null),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ce!==0||w.isRenderTargetTexture||Fe.has(w)){let Pt=Fe.get(w),Qn=Fe.get(X);de.bindFramebuffer(V.READ_FRAMEBUFFER,N),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,O);for(let Ti=0;Ti<Xe;Ti++)as?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.__webglTexture,ce,bt+Ti):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pt.__webglTexture,ce),Ps?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Qn.__webglTexture,Be,cn+Ti):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Qn.__webglTexture,Be),ce!==0?V.blitFramebuffer(it,ct,it+Ke,ct+He,tt,Et,tt+Ke,Et+He,V.COLOR_BUFFER_BIT,V.NEAREST):Ps?V.copyTexSubImage3D(je,Be,tt,Et,cn+Ti,it,ct,Ke,He):V.copyTexSubImage2D(je,Be,tt,Et,it,ct,Ke,He);de.bindFramebuffer(V.READ_FRAMEBUFFER,null),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ps?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(je,Be,tt,Et,cn,Ke,He,Xe,Yt,zn,$t.data):X.isCompressedArrayTexture?V.compressedTexSubImage3D(je,Be,tt,Et,cn,$t.width,$t.height,Xe,Yt,$t.data):V.texSubImage3D(je,Be,tt,Et,cn,Ke,He,Xe,Yt,zn,$t):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Be,tt,Et,Ke,He,Yt,zn,$t.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Be,tt,Et,$t.width,$t.height,Yt,$t.data):V.texSubImage2D(V.TEXTURE_2D,Be,tt,Et,Ke,He,Yt,zn,$t);de.pixelStorei(V.UNPACK_ROW_LENGTH,qn),de.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Dt),de.pixelStorei(V.UNPACK_SKIP_PIXELS,Qs),de.pixelStorei(V.UNPACK_SKIP_ROWS,kn),de.pixelStorei(V.UNPACK_SKIP_IMAGES,ao),Be===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&V.generateMipmap(je),de.unbindTexture()},this.initRenderTarget=function(w){Fe.get(w).__webglFramebuffer===void 0&&Se.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Se.setTextureCube(w,0):w.isData3DTexture?Se.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Se.setTexture2DArray(w,0):Se.setTexture2D(w,0),de.unbindTexture()},this.resetState=function(){H=0,I=0,F=null,de.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var vc=class extends Lt{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ft;e.deleteAttribute("uv");let t=new Rt({side:Un}),n=new Rt,s=new Wi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new me(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Jn(e,n,6),o=new Wt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new me(e,Br(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new me(e,Br(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new me(e,Br(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new me(e,Br(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new me(e,Br(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new me(e,Br(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Br(i){return new Aa({color:0,emissive:16777215,emissiveIntensity:i})}function hp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Jt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=cp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][u]);let p=cp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function cp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?$n:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new fn(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let _=h.getComponent(u,p);o.setComponent(u+f,p,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Mg=new Float64Array(1),r_=new Int32Array(Mg.buffer);var Sg=112,gt=60/Sg;var Ye=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ae=(i,e,t)=>i+(e-i)*t,W=(i,e,t)=>Ye((i-e)/(t-e));var j={in2:i=>i*i,in3:i=>i*i*i,out2:i=>1-(1-i)**2,out3:i=>1-(1-i)**3,out5:i=>1-(1-i)**5,io:i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,ios:i=>.5-.5*Math.cos(Math.PI*i),back:(i,e=1.9)=>1+(e+1)*(i-1)**3+e*(i-1)**2,elastic:i=>i<=0?0:i>=1?1:2**(-9*i)*Math.sin((i*9-.75)*2*Math.PI/3)+1,bounce:i=>i<1/2.75?7.5625*i*i:i<2/2.75?7.5625*(i-=1.5/2.75)*i+.75:i<2.5/2.75?7.5625*(i-=2.25/2.75)*i+.9375:7.5625*(i-=2.625/2.75)*i+.984375},pt=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Kt=(i,e=5)=>i<0?0:Math.exp(-(i-Math.floor(i))*e);var Ze=i=>new $e(i),Eg=i=>{i=i.index?i.toNonIndexed():i;for(let e of Object.keys(i.attributes))["position","normal"].includes(e)||i.deleteAttribute(e);return i};function Tg(i,e){i=Eg(i);let t=new $e(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return i.setAttribute("color",new fn(s,3)),i}var yc=new Tt,up=new an,fp=new vn,dp=new D,pp=new D;function G(i,e,t=[0,0,0],n=[0,0,0],s=1){i=Tg(i,e);let r=Array.isArray(s)?s:[s,s,s];return yc.compose(dp.set(...t),up.setFromEuler(fp.set(...n)),pp.set(...r)),i.applyMatrix4(yc),i}var et=i=>hp(i,!1),_t=(i={})=>new Rt({vertexColors:!0,roughness:.55,metalness:0,...i}),Pe=(i,e={})=>new Rt({color:i,roughness:.5,metalness:0,...e});function yi(i,e,t,n,s,r=0,a=0,o=0,l=1,c=l,h=l){yc.compose(dp.set(t,n,s),up.setFromEuler(fp.set(r,a,o)),pp.set(l,c,h)),yc.toArray(i.instanceMatrix.array,e*16)}function ci(i,e,t,n=!0){let s=new Jn(i,e,t);return s.frustumCulled=!1,s.castShadow=n,s.receiveShadow=n,s}function Ot(i,{hemi:e=1.7,sky:t="#ffffff",ground:n="#b090c0",dir:s=2.4,color:r="#fff3e0",pos:a=[6,12,10],size:o=12,shadow:l=!0,map:c=1024}={}){let h=new Ca(t,n,e);i.add(h);let f=new Pa(r,s);if(f.position.set(...a),i.add(f,f.target),l){f.castShadow=!0,f.shadow.mapSize.set(c,c);let u=f.shadow.camera;u.left=u.bottom=-o,u.right=u.top=o,u.near=.5,u.far=60,f.shadow.bias=-6e-4,f.shadow.normalBias=.04,f.shadow.radius=4}return{h,d:f}}function Bt(i,e,t,n="#ffffff",s=0,r=[.5,.5],a=.5){let o=new kt({depthTest:!1,depthWrite:!1,uniforms:{a:{value:Ze(e)},b:{value:Ze(t)},g:{value:Ze(n)},ga:{value:s},gp:{value:new Me(...r)},gr:{value:a},rays:{value:0},rt:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy*2.,1.,1.);}",fragmentShader:`varying vec2 v;uniform vec3 a,b,g;uniform float ga,gr,rays,rt;uniform vec2 gp;
    float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
    void main(){vec3 c=mix(b,a,smoothstep(0.,1.,v.y));vec2 d=(v-gp)*vec2(1.,1.9);float r=length(d);c=mix(c,g,ga*exp(-r*r/(gr*gr)));
    if(rays>0.){float an=atan(d.y,d.x)+rt;float k=smoothstep(-.04,.04,sin(an*9.));c=mix(c,g,k*rays);}
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(h(mod(gl_FragCoord.xy,311.))-.5)*.009;
    }`}),l=new me(new Mt(1,1),o);return l.frustumCulled=!1,l.renderOrder=-1e3,i.add(l),o.uniforms}function Gt(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function jt(i,e={}){let t=new Os(i);return t.colorSpace=Tn,t.anisotropy=8,Object.assign(t,e),t}var Eu;function mp(){if(Eu)return Eu;let[i,e]=Gt(128,128),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.45)"),t.addColorStop(.6,"rgba(255,255,255,.1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Eu=jt(i)}function Fn(i,e,t=1){let n=new da(new br({map:mp(),color:i,transparent:!0,opacity:t,blending:_i,depthWrite:!1}));return n.scale.setScalar(e),n}function bn(i,{additive:e=!0}={}){let t=new Jt;t.setAttribute("position",new fn(new Float32Array(i*3),3)),t.setAttribute("aC",new fn(new Float32Array(i*3),3)),t.setAttribute("aS",new fn(new Float32Array(i),1));let n=new kt({transparent:!0,depthWrite:!1,blending:e?_i:xs,uniforms:{t:{value:mp()},px:{value:1e3},op:{value:1}},vertexShader:"attribute vec3 aC;attribute float aS;varying vec3 vC;uniform float px;void main(){vC=aC;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(160.,aS*px*projectionMatrix[1][1]/-p.z);if(aS<.004)gl_Position=vec4(9.,9.,9.,1.);}",fragmentShader:`uniform sampler2D t;uniform float op;varying vec3 vC;void main(){float a=min(1.,texture2D(t,gl_PointCoord).a*1.9);gl_FragColor=vec4(vC,a*op);
#include <colorspace_fragment>
}`}),s=new ga(t,n);return s.frustumCulled=!1,s.setP=(r,a,o,l,c)=>{let h=t.attributes.position.array;h[r*3]=a,h[r*3+1]=o,h[r*3+2]=l,t.attributes.aS.array[r]=c},s.setC=(r,a,o=1)=>{let l=t.attributes.aC.array;l[r*3]=a.r*o,l[r*3+1]=a.g*o,l[r*3+2]=a.b*o},s.flush=()=>{t.attributes.position.needsUpdate=t.attributes.aS.needsUpdate=t.attributes.aC.needsUpdate=!0},s}function Ht(i,e,t,n=10,s=16.5){i.aspect=t;let r=Math.max(n/t,s*1.075),a=Ye((t-.48)/.1)*.028;return i.setViewOffset(1e3*t,1e3,0,-1e3*a,1e3*t,1e3),i.fov=2*Math.atan(r/2/e)*180/Math.PI,i.updateProjectionMatrix(),r}function qa(i){let e=i[0].length-1,t=i.map((n,s)=>{let r=i[Math.max(0,s-1)],a=i[Math.min(i.length-1,s+1)],o=a[0]-r[0]||1;return n.slice(1).map((l,c)=>s===0||s===i.length-1?0:(a[c+1]-r[c+1])/o)});return n=>{if(n<=i[0][0])return i[0].slice(1);if(n>=i[i.length-1][0])return i[i.length-1].slice(1);let s=0;for(;n>i[s+1][0];)s++;let r=i[s],a=i[s+1],o=a[0]-r[0],l=(n-r[0])/o,c=l*l,h=c*l,f=[];for(let u=0;u<e;u++)f.push((2*h-3*c+1)*r[u+1]+(h-2*c+l)*o*t[s][u]+(-2*h+3*c)*a[u+1]+(h-c)*o*t[s+1][u]);return f}}function gp(i){i.beginPath(),i.moveTo(0,.5),i.bezierCurveTo(.1,.3,.42,.02,.8,.03),i.bezierCurveTo(.98,.04,1,.18,.93,.32),i.bezierCurveTo(.86,.46,.62,.6,.34,.6),i.bezierCurveTo(.18,.6,.06,.57,0,.53),i.closePath()}function xp(i){i.beginPath(),i.moveTo(0,.52),i.bezierCurveTo(.2,.52,.52,.52,.68,.64),i.bezierCurveTo(.8,.75,.7,.93,.52,.965),i.bezierCurveTo(.4,.99,.33,.9,.25,.8),i.bezierCurveTo(.14,.68,.03,.62,0,.56),i.closePath()}function hi(i=256){let[e,t]=Gt(i,i);t.fillStyle="#fff";for(let n of[1,-1])t.save(),t.translate(i/2,0),t.scale(n*i*.5,i),gp(t),t.fill(),xp(t),t.fill(),t.restore();return t.beginPath(),t.ellipse(i/2,i*.56,i*.022,i*.19,0,0,7),t.fill(),e}function _p(i={},e=512){let{a:t="#ff9cc4",b:n="#ff3f86",c:s="#ffd98a",d:r="#ff9a3c",edge:a="#35103a",dot:o="#fff4e6"}=i,[l,c]=Gt(e,e);c.scale(e,e);let h=(d,p,_,m)=>{c.save(),d(c),c.fillStyle=a,c.fill(),c.clip(),c.save(),c.translate(.035,.018),c.scale(.905,.945),d(c),c.fillStyle=p,c.fill(),c.clip(),c.strokeStyle=a,c.lineCap="round";for(let g of _)c.lineWidth=g[6]||.01,c.globalAlpha=.75,c.beginPath(),c.moveTo(g[0],g[1]),c.quadraticCurveTo(g[2],g[3],g[4],g[5]),c.stroke();c.globalAlpha=1,c.restore(),c.fillStyle=o;for(let g of m)c.beginPath(),c.arc(g[0],g[1],g[2],0,7),c.fill();c.restore()},f=c.createRadialGradient(.05,.5,.02,.35,.32,.75);f.addColorStop(0,"#fff0d8"),f.addColorStop(.25,t),f.addColorStop(.75,n),f.addColorStop(1,a);let u=[[0,.52,.35,.3,.82,.05],[0,.52,.4,.36,.95,.16],[0,.52,.42,.42,.92,.3],[0,.52,.4,.48,.78,.44],[0,.52,.34,.53,.58,.56]];return h(xp,(()=>{let d=c.createRadialGradient(.05,.55,.02,.3,.7,.55);return d.addColorStop(0,"#fff0d8"),d.addColorStop(.3,s),d.addColorStop(.8,r),d.addColorStop(1,n),d})(),[[0,.55,.35,.58,.7,.66],[0,.55,.32,.66,.71,.8],[0,.55,.28,.72,.6,.92],[0,.55,.2,.7,.42,.94]],[[.66,.7,.013],[.685,.77,.015],[.665,.845,.015],[.61,.905,.013],[.53,.94,.011]]),h(gp,f,u,[[.8,.062,.013],[.875,.085,.016],[.925,.14,.018],[.925,.21,.016],[.9,.28,.014],[.85,.35,.012],[.78,.41,.01]]),jt(l,{})}var Lg=`attribute vec4 aW;/*fase,velocidad,amplitud,base*/ attribute vec3 aT; attribute float aSide;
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
 vP=m.xyz;gl_Position=projectionMatrix*m;}`,wg=`uniform sampler2D map;uniform float irid,lum,op;uniform vec3 bodyC;varying vec2 vU;varying vec3 vP;varying vec3 vT;varying float vB;
void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));vec3 v=normalize(-vP);float f=abs(dot(n,v));vec3 c;float a=1.;
 if(vB>.5){c=bodyC*(.6+.7*f);}else{vec4 x=texture2D(map,vU);if(x.a<.5)discard;c=x.rgb*vT;
  float l=.62+.55*abs(dot(n,normalize(vec3(.3,.5,.8))));c*=l;
  vec3 r=.5+.5*cos(6.283*(f*1.4+vU.x*.6+vec3(0.,.33,.67)));c+=r*irid*pow(1.-f*.75,1.5)*(.35+dot(x.rgb,vec3(.33)));}
 gl_FragColor=vec4(c*lum,op);
 #include <colorspace_fragment>
}`;function bg(i){let e=[],t=[],n=[],s=[];for(let h of[1,-1]){let f=e.length/3;for(let u=0;u<=i;u++)for(let d=0;d<=i;d++){let p=d/i,_=u/i;e.push(p,.5-_,0),t.push(p,1-_),n.push(h)}for(let u=0;u<i;u++)for(let d=0;d<i;d++){let p=f+u*(i+1)+d;s.push(p,p+i+1,p+1,p+1,p+i+1,p+i+2)}}let r=h=>{h=h.toNonIndexed();let f=e.length/3,u=h.attributes.position;for(let d=0;d<u.count;d++)e.push(u.getX(d),u.getY(d),u.getZ(d)),t.push(0,0),n.push(0),s.push(f+d)},a=i<6,o=new dt(1,a?6:16,a?5:12);o.scale(.032,.19,.035),o.translate(0,-.06,0),r(o);let l=new dt(.042,a?6:14,a?5:10);if(l.translate(0,.13,0),r(l),!a)for(let h of[1,-1]){let f=new Pi(new D(h*.012,.15,0),new D(h*.04,.33,.02),new D(h*.17,.42,.05));r(new ai(f,14,.006,5));let u=new dt(.014,8,6);u.translate(h*.17,.42,.05),r(u)}let c=new Ia;return c.setAttribute("position",new ht(e,3)),c.setAttribute("uv",new ht(t,2)),c.setAttribute("aSide",new ht(n,1)),c.setIndex(s),c}function Ms(i,e,{detail:t=i<4?14:4,irid:n=.35,lum:s=1,body:r="#2a0f2e"}={}){let a=bg(t),o=new Float32Array(i*4),l=new Float32Array(i*3).fill(1);a.setAttribute("aW",new Qi(o,4)),a.setAttribute("aT",new Qi(l,3));let c=new kt({side:wt,uniforms:{t:{value:0},map:{value:e},irid:{value:n},lum:{value:s},op:{value:1},bodyC:{value:new $e(r)}},vertexShader:Lg,fragmentShader:wg}),h=new Jn(a,c,i);h.frustumCulled=!1;for(let f=0;f<i;f++)o[f*4]=f*2.399,o[f*4+1]=12,o[f*4+2]=.95,o[f*4+3]=.25;return h.W=o,h.T=l,h.touch=()=>{h.instanceMatrix.needsUpdate=!0,a.attributes.aW.needsUpdate=!0},h.tint=(f,u)=>{l[f*3]=u.r,l[f*3+1]=u.g,l[f*3+2]=u.b},h.u=c.uniforms,h}function Mc(i,e,t){let n=i.width,s=i.getContext("2d").getImageData(0,0,n,n).data,r=[];for(;r.length<e;){let a=t()*n|0,o=t()*n|0;s[(o*n+a)*4+3]>128&&r.push([a/n-.5,.5-o/n])}return r}var Sc={g:{"0":[729,[["M",368,720],["L",368,720],["Q",473,720,547,677],["Q",621,634,660,551],["Q",699,468,699,349],["L",699,349],["Q",699,236,657,153],["Q",615,71,540,26],["Q",464,-19,361,-19],["L",361,-19],["Q",256,-19,182,24],["Q",108,67,69,149],["Q",30,232,30,352],["L",30,352],["Q",30,464,72,547],["Q",114,630,189,675],["Q",265,720,368,720],["Z"],["M",463,325],["L",463,325],["Q",463,448,452,522],["Q",441,596,418,628],["Q",395,661,360,661],["L",360,661],["Q",328,661,307,633],["Q",286,605,276,542],["Q",266,479,266,376],["L",266,376],["Q",266,252,277,178],["Q",288,105,311,72],["Q",334,39,369,39],["L",369,39],["Q",401,39,422,67],["Q",443,96,453,158],["Q",463,221,463,325],["Z"]]],"1":[509,[["M",85,585],["L",85,585],["L",116,585],["Q",134,585,141,576],["Q",149,568,149,543],["L",149,543],["L",149,124],["Q",149,104,141,94],["Q",133,84,119,80],["L",119,80],["L",69,69],["Q",36,61,36,34],["L",36,34],["Q",36,18,47,9],["Q",57,0,79,0],["L",79,0],["L",443,0],["Q",462,0,471,9],["Q",481,18,481,34],["L",481,34],["Q",481,62,453,69],["L",453,69],["L",409,80],["Q",395,84,388,94],["Q",380,104,380,124],["L",380,124],["L",380,677],["Q",380,716,341,716],["L",341,716],["Q",329,716,318,713],["Q",307,710,293,703],["L",293,703],["Q",252,683,218,673],["Q",184,662,133,662],["L",133,662],["L",88,662],["Q",67,662,55,651],["Q",43,640,43,624],["L",43,624],["Q",43,607,53,596],["Q",63,585,85,585],["Z"]]],"2":[666,[["M",30,90],["L",30,90],["Q",30,149,76,185],["L",76,185],["Q",95,199,121,208],["L",121,208],["L",189,242],["Q",243,270,281,306],["Q",319,343,339,392],["Q",359,441,359,506],["L",359,506],["Q",359,567,352,603],["Q",345,639,332,655],["Q",320,671,302,671],["L",302,671],["Q",276,671,266,648],["Q",256,625,256,584],["L",256,584],["L",256,514],["Q",256,468,227,440],["Q",199,413,149,413],["L",149,413],["Q",102,413,73,442],["Q",45,472,45,525],["L",45,525],["Q",45,576,75,620],["Q",105,665,167,692],["Q",229,720,326,720],["L",326,720],["Q",421,720,481,693],["Q",542,667,571,621],["Q",601,574,601,514],["L",601,514],["Q",601,461,571,416],["Q",541,371,477,330],["Q",414,289,315,247],["L",315,247],["L",247,219],["Q",266,217,285,215],["L",285,215],["Q",320,210,353,204],["Q",386,198,421,193],["Q",456,189,495,189],["L",495,189],["Q",529,189,549,201],["Q",570,214,587,242],["L",587,242],["Q",595,255,604,260],["Q",613,265,624,264],["L",624,264],["Q",636,263,643,252],["Q",649,241,648,217],["L",648,217],["Q",641,131,618,79],["Q",594,28,555,4],["Q",517,-19,464,-19],["L",464,-19],["Q",422,-19,391,-8],["Q",360,4,337,31],["Q",315,59,299,106],["L",299,106],["Q",291,130,284,138],["Q",277,145,267,145],["L",267,145],["Q",255,145,247,134],["Q",239,123,236,97],["L",236,97],["Q",233,54,218,28],["Q",204,3,180,-8],["Q",156,-19,122,-19],["L",122,-19],["Q",82,-19,56,10],["Q",30,40,30,90],["Z"]]],"3":[617,[["M",556,607],["L",319,387],["Q",320,387,322,388],["L",322,388],["Q",335,389,349,389],["L",349,389],["Q",421,389,475,367],["Q",529,345,559,304],["Q",590,264,590,207],["L",590,207],["Q",590,138,555,87],["Q",520,36,454,8],["Q",389,-19,299,-19],["L",299,-19],["Q",212,-19,154,2],["Q",96,23,67,60],["Q",38,97,38,144],["L",38,144],["Q",38,192,70,222],["Q",101,253,147,253],["L",147,253],["Q",197,253,222,227],["Q",248,201,248,158],["L",248,158],["L",248,104],["Q",248,74,261,53],["Q",274,33,298,33],["L",298,33],["Q",321,33,338,47],["Q",354,61,363,93],["Q",372,124,372,176],["L",372,176],["Q",372,252,348,285],["Q",324,318,283,318],["L",283,318],["L",247,318],["Q",227,318,217,327],["Q",207,336,207,353],["L",207,353],["Q",207,365,213,375],["Q",219,385,233,398],["L",233,398],["L",385,530],["L",195,530],["Q",174,530,163,522],["Q",152,515,148,499],["L",148,499],["L",137,459],["Q",134,445,124,436],["Q",115,428,97,428],["L",97,428],["Q",79,428,68,437],["Q",57,447,59,466],["L",59,466],["L",77,654],["Q",79,676,94,688],["Q",109,700,135,700],["L",135,700],["L",543,700],["Q",572,700,585,693],["Q",598,686,598,669],["L",598,669],["Q",598,659,590,645],["Q",582,631,556,607],["L",556,607],["Z"]]],"4":[697,[["M",327,239],["L",327,303],["Q",327,317,331,327],["Q",336,337,345,345],["L",345,345],["L",484,470],["Q",497,482,506,485],["Q",515,489,523,489],["L",523,489],["Q",534,489,541,482],["Q",547,476,547,461],["L",547,461],["L",548,239],["L",614,239],["Q",632,239,643,232],["Q",654,225,654,209],["L",654,209],["Q",654,175,613,175],["L",613,175],["L",548,175],["L",548,115],["Q",548,99,555,92],["Q",561,84,573,80],["L",573,80],["L",607,68],["Q",623,63,631,55],["Q",639,47,639,34],["L",639,34],["Q",639,18,629,9],["Q",619,0,597,0],["L",597,0],["L",270,0],["Q",228,0,228,33],["L",228,33],["Q",228,59,259,68],["L",259,68],["L",303,80],["Q",315,84,321,91],["Q",327,98,327,114],["L",327,114],["L",327,175],["L",57,175],["Q",37,175,26,185],["Q",15,196,15,214],["L",15,214],["Q",15,223,21,234],["Q",28,245,45,261],["L",45,261],["L",201,403],["Q",227,426,240,446],["Q",253,467,253,487],["L",253,487],["Q",253,504,247,520],["Q",241,536,232,551],["Q",224,567,217,585],["Q",211,604,211,628],["L",211,628],["Q",211,659,227,684],["Q",243,709,274,723],["Q",306,737,354,737],["L",354,737],["Q",411,737,445,710],["Q",480,682,480,632],["L",480,632],["Q",480,611,473,589],["Q",466,567,443,537],["Q",421,508,376,468],["L",376,468],["L",121,239],["L",327,239],["Z"]]],"5":[632,[["M",40,141],["L",40,141],["Q",40,190,71,221],["Q",103,253,150,253],["L",150,253],["Q",199,253,224,226],["Q",249,199,249,157],["L",249,157],["L",249,86],["Q",249,63,262,46],["Q",276,29,301,29],["L",301,29],["Q",332,29,352,66],["Q",372,103,372,183],["L",372,183],["Q",372,273,342,312],["Q",312,352,262,352],["L",262,352],["Q",246,352,232,348],["Q",218,344,203,336],["Q",188,327,171,314],["L",171,314],["Q",156,302,145,297],["Q",134,292,121,292],["L",121,292],["Q",107,292,96,300],["Q",85,309,85,326],["L",85,326],["L",85,660],["Q",85,684,99,697],["Q",113,711,142,711],["L",142,711],["Q",154,711,167,709],["Q",180,707,201,701],["L",201,701],["Q",227,694,259,688],["Q",290,683,325,680],["Q",359,677,393,677],["L",393,677],["Q",451,677,484,685],["Q",516,694,534,707],["Q",552,720,563,722],["Q",574,724,581,721],["Q",588,719,592,710],["Q",597,702,594,685],["L",594,685],["Q",585,614,556,571],["Q",527,528,475,509],["Q",423,490,347,490],["L",347,490],["Q",305,490,261,495],["Q",218,500,179,510],["L",179,510],["Q",169,512,160,515],["L",160,515],["L",160,376],["Q",174,386,189,394],["L",189,394],["Q",217,410,251,417],["Q",285,424,330,424],["L",330,424],["Q",408,424,467,398],["Q",526,372,558,324],["Q",591,277,591,212],["L",591,212],["Q",591,137,554,86],["Q",517,34,449,7],["Q",382,-19,292,-19],["L",292,-19],["Q",208,-19,152,2],["Q",96,23,68,59],["Q",40,95,40,141],["Z"]]],"6":[673,[["M",383,720],["L",383,720],["Q",461,720,514,698],["Q",568,677,596,641],["Q",624,606,624,565],["L",624,565],["Q",624,515,593,487],["Q",563,459,512,459],["L",512,459],["Q",461,459,432,485],["Q",404,511,404,559],["L",404,559],["L",404,609],["Q",404,636,393,649],["Q",381,662,358,662],["L",358,662],["Q",337,662,318,644],["Q",300,626,287,585],["Q",274,545,267,478],["L",267,478],["Q",262,435,260,379],["L",260,379],["Q",282,395,310,407],["L",310,407],["Q",358,427,417,427],["L",417,427],["Q",487,427,537,403],["Q",588,380,615,334],["Q",643,288,643,221],["L",643,221],["Q",643,150,606,95],["Q",570,41,503,11],["Q",437,-19,346,-19],["L",346,-19],["Q",245,-19,174,23],["Q",104,66,67,144],["Q",30,222,30,327],["L",30,327],["Q",30,450,72,538],["Q",115,626,194,673],["Q",273,720,383,720],["Z"],["M",259,315],["L",259,315],["Q",259,314,259,313],["L",259,313],["Q",259,204,271,144],["Q",282,84,301,61],["Q",320,38,343,38],["L",343,38],["Q",380,38,401,75],["Q",423,113,423,195],["L",423,195],["Q",423,270,396,308],["Q",370,346,329,346],["L",329,346],["Q",308,346,288,336],["L",288,336],["Q",272,328,259,315],["Z"]]],"7":[572,[["M",282,385],["L",398,508],["L",173,508],["Q",152,508,142,502],["Q",133,495,129,478],["L",129,478],["L",115,425],["Q",112,410,102,402],["Q",91,393,74,393],["L",74,393],["Q",55,393,45,403],["Q",35,413,36,433],["L",36,433],["L",50,655],["Q",51,675,64,688],["Q",77,700,100,700],["L",100,700],["L",529,700],["Q",558,700,573,687],["Q",588,675,588,655],["L",588,655],["Q",588,642,579,628],["Q",571,614,550,589],["L",550,589],["L",451,475],["Q",412,429,389,400],["Q",366,370,354,351],["Q",343,332,340,319],["Q",337,305,337,292],["L",337,292],["Q",337,264,349,244],["Q",361,225,376,206],["Q",392,187,404,163],["Q",416,139,416,104],["L",416,104],["Q",416,55,380,17],["Q",345,-20,274,-20],["L",274,-20],["Q",206,-20,165,17],["Q",123,54,123,122],["L",123,122],["Q",123,157,137,192],["Q",150,228,185,273],["Q",219,319,282,385],["L",282,385],["Z"]]],"8":[690,[["M",321,-19],["L",321,-19],["Q",222,-19,161,4],["Q",100,27,72,67],["Q",44,107,44,157],["L",44,157],["Q",44,197,69,229],["Q",95,261,150,281],["L",150,281],["Q",176,291,211,297],["L",211,297],["Q",138,324,100,364],["L",100,364],["Q",48,419,48,487],["L",48,487],["Q",48,547,82,600],["Q",116,653,187,686],["Q",259,720,371,720],["L",371,720],["Q",457,720,519,695],["Q",582,670,616,626],["Q",650,582,650,525],["L",650,525],["Q",650,483,624,445],["Q",599,407,542,383],["L",542,383],["Q",521,373,494,367],["L",494,367],["Q",562,340,601,304],["L",601,304],["Q",653,254,653,190],["L",653,190],["Q",653,130,615,82],["Q",576,35,502,8],["Q",428,-19,321,-19],["Z"],["M",400,399],["L",400,399],["Q",402,404,405,408],["L",405,408],["Q",417,432,424,462],["Q",431,491,431,525],["L",431,525],["Q",431,572,421,604],["Q",412,636,392,653],["Q",372,670,342,670],["L",342,670],["Q",317,670,300,657],["Q",284,644,276,622],["Q",268,600,268,571],["L",268,571],["Q",268,525,284,490],["Q",300,456,337,431],["L",337,431],["Q",362,413,400,399],["Z"],["M",281,275],["L",281,275],["Q",275,260,273,241],["L",273,241],["Q",268,206,268,173],["L",268,173],["Q",268,106,287,67],["Q",306,28,348,28],["L",348,28],["Q",385,28,402,55],["Q",419,81,419,126],["L",419,126],["Q",419,160,406,189],["Q",393,218,361,240],["L",361,240],["Q",332,261,281,275],["Z"]]],"9":[673,[["M",290,-19],["L",290,-19],["Q",212,-19,158,2],["Q",105,24,77,59],["Q",49,95,49,135],["L",49,135],["Q",49,186,80,213],["Q",110,241,161,241],["L",161,241],["Q",212,241,240,215],["Q",269,189,269,141],["L",269,141],["L",269,91],["Q",269,65,280,52],["Q",292,39,315,39],["L",315,39],["Q",344,39,366,71],["Q",388,104,401,181],["L",401,181],["Q",411,239,414,329],["L",414,329],["Q",392,313,363,301],["L",363,301],["Q",315,281,256,281],["L",256,281],["Q",186,281,135,304],["Q",85,327,57,372],["Q",30,417,30,482],["L",30,482],["Q",30,553,66,606],["Q",103,660,169,690],["Q",236,720,327,720],["L",327,720],["Q",429,720,499,677],["Q",570,634,606,556],["Q",643,479,643,373],["L",643,373],["Q",643,251,601,163],["Q",558,75,479,28],["Q",400,-19,290,-19],["Z"],["M",414,390],["L",414,390],["Q",414,498,403,557],["L",403,557],["Q",391,616,372,639],["Q",353,663,331,663],["L",331,663],["Q",293,663,272,626],["Q",250,589,250,508],["L",250,508],["Q",250,437,276,399],["Q",303,362,344,362],["L",344,362],["Q",366,362,386,371],["L",386,371],["Q",402,378,414,390],["Z"]]],A:[785,[["M",257,33],["L",257,33],["Q",257,18,247,9],["Q",237,0,216,0],["L",216,0],["L",55,0],["Q",34,0,24,9],["Q",14,18,14,33],["L",14,33],["Q",14,44,19,52],["Q",24,59,36,67],["L",36,67],["L",46,73],["Q",63,83,72,98],["Q",82,113,93,150],["L",93,150],["L",221,565],["Q",230,595,228,608],["Q",225,622,207,630],["L",207,630],["Q",193,637,187,646],["Q",182,655,182,667],["L",182,667],["Q",182,683,192,691],["Q",203,700,224,700],["L",224,700],["L",544,700],["Q",566,700,576,691],["Q",586,683,586,667],["L",586,667],["Q",586,654,580,645],["Q",574,637,562,631],["L",562,631],["Q",550,625,547,615],["Q",545,605,552,583],["L",552,583],["L",691,143],["Q",702,110,710,94],["Q",719,79,732,72],["L",732,72],["Q",750,63,755,55],["Q",761,47,761,33],["L",761,33],["Q",761,18,751,9],["Q",741,0,719,0],["L",719,0],["L",455,0],["Q",433,0,423,9],["Q",413,18,413,33],["L",413,33],["Q",413,46,419,53],["Q",425,61,438,67],["L",438,67],["L",454,74],["Q",467,80,465,90],["Q",464,100,457,123],["L",457,123],["L",426,225],["L",205,225],["L",186,162],["Q",178,137,178,121],["Q",178,105,187,94],["Q",197,84,219,73],["L",219,73],["L",232,66],["Q",244,60,250,53],["Q",257,46,257,33],["Z"],["M",227,297],["L",404,297],["L",317,586],["L",227,297],["Z"]]],B:[773,[["M",755,168],["L",755,168],["Q",755,93,690,46],["Q",626,0,490,0],["L",490,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,82,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",402,700],["Q",500,700,570,674],["Q",640,648,677,602],["Q",715,555,715,493],["L",715,493],["Q",715,442,685,403],["Q",655,365,597,343],["L",597,343],["Q",584,338,569,334],["L",569,334],["Q",598,329,624,320],["L",624,320],["Q",686,298,720,258],["Q",755,219,755,168],["Z"],["M",346,637],["L",346,347],["L",387,347],["Q",424,347,449,361],["Q",474,375,486,405],["Q",498,434,498,479],["L",498,479],["Q",498,528,482,563],["Q",465,598,434,617],["Q",403,637,360,637],["L",360,637],["L",346,637],["Z"],["M",411,293],["L",411,293],["L",346,293],["L",346,122],["Q",346,92,363,78],["Q",380,64,411,64],["L",411,64],["L",437,64],["Q",465,64,485,77],["Q",505,90,516,115],["Q",528,140,528,175],["L",528,175],["Q",528,231,497,262],["Q",466,293,411,293],["Z"]]],C:[721,[["M",692,202],["L",692,202],["Q",692,162,671,122],["Q",650,83,611,51],["Q",572,19,517,-1],["Q",462,-20,394,-20],["L",394,-20],["Q",282,-20,200,27],["Q",119,74,74,156],["Q",30,239,30,347],["L",30,347],["Q",30,427,56,495],["Q",83,563,130,614],["Q",178,664,242,692],["Q",306,720,380,720],["L",380,720],["Q",426,720,455,712],["Q",484,704,501,696],["Q",519,687,531,687],["L",531,687],["Q",546,687,555,695],["Q",565,703,574,711],["Q",584,718,599,718],["L",599,718],["Q",611,718,619,710],["Q",627,702,633,684],["L",633,684],["L",684,505],["Q",689,490,680,478],["Q",672,466,657,462],["L",657,462],["Q",641,459,627,465],["Q",613,471,606,488],["L",606,488],["Q",580,549,549,582],["Q",519,616,485,629],["Q",452,643,418,643],["L",418,643],["Q",381,643,352,625],["Q",324,608,304,574],["Q",284,541,273,494],["Q",262,448,262,389],["L",262,389],["Q",262,293,288,229],["Q",313,165,359,133],["Q",404,101,464,101],["L",464,101],["Q",516,101,559,128],["Q",603,155,631,208],["L",631,208],["Q",640,224,649,228],["Q",659,233,671,231],["L",671,231],["Q",682,229,687,221],["Q",692,214,692,202],["Z"]]],D:[835,[["M",44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,82,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",396,700],["Q",488,700,563,673],["Q",639,645,693,595],["Q",747,545,776,476],["Q",806,407,806,324],["L",806,324],["Q",806,230,761,157],["Q",717,84,636,42],["Q",555,0,444,0],["L",444,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["Z"],["M",402,70],["L",416,70],["Q",458,70,493,96],["Q",527,122,547,179],["Q",568,235,568,327],["L",568,327],["Q",568,399,554,455],["Q",541,511,515,550],["Q",490,590,453,610],["Q",417,630,370,630],["L",370,630],["L",346,630],["L",346,125],["Q",346,96,361,83],["Q",375,70,402,70],["L",402,70],["Z"]]],E:[691,[["M",44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",466,700],["Q",489,700,503,705],["Q",518,709,531,714],["Q",544,718,562,718],["L",562,718],["Q",584,718,595,706],["Q",606,693,614,665],["L",614,665],["L",657,523],["Q",662,505,657,493],["Q",652,482,636,476],["L",636,476],["Q",619,470,605,476],["Q",591,483,582,499],["L",582,499],["Q",560,540,541,565],["Q",521,591,501,605],["Q",482,619,461,625],["Q",439,630,413,630],["L",413,630],["L",346,630],["L",346,390],["L",390,390],["Q",421,390,435,403],["Q",448,415,459,451],["L",459,451],["Q",464,468,473,475],["Q",482,482,495,482],["L",495,482],["Q",521,482,527,453],["L",527,453],["L",567,295],["Q",571,277,567,266],["Q",562,256,548,251],["L",548,251],["Q",534,246,522,249],["Q",510,253,501,265],["L",501,265],["Q",486,288,472,300],["Q",459,313,442,317],["Q",426,322,400,322],["L",400,322],["L",346,322],["L",346,130],["Q",346,100,361,85],["Q",376,70,404,70],["L",404,70],["L",428,70],["Q",465,70,494,82],["Q",523,94,549,127],["Q",576,160,606,222],["L",606,222],["Q",613,238,626,243],["Q",638,249,654,246],["L",654,246],["Q",671,242,678,230],["Q",686,218,681,199],["L",681,199],["L",634,35],["Q",626,8,615,-5],["Q",603,-18,580,-18],["L",580,-18],["Q",564,-18,552,-13],["Q",539,-9,524,-4],["Q",508,0,486,0],["L",486,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["Z"]]],F:[650,[["M",86,700],["L",451,700],["Q",473,700,489,704],["Q",505,708,518,712],["Q",531,716,544,716],["L",544,716],["Q",567,716,579,704],["Q",591,693,599,665],["L",599,665],["L",643,511],["Q",647,496,638,486],["Q",629,475,613,473],["L",613,473],["Q",600,471,587,476],["Q",575,480,567,497],["L",567,497],["Q",539,552,513,580],["Q",487,609,460,619],["Q",432,630,399,630],["L",399,630],["L",346,630],["L",346,370],["L",397,370],["Q",430,370,443,382],["Q",457,395,470,433],["L",470,433],["Q",475,448,483,454],["Q",492,460,503,460],["L",503,460],["Q",532,460,539,433],["L",539,433],["L",578,273],["Q",582,255,577,245],["Q",571,235,559,230],["L",559,230],["Q",545,226,533,230],["Q",521,234,510,248],["L",510,248],["Q",495,269,482,280],["Q",469,292,453,296],["Q",436,301,410,301],["L",410,301],["L",346,301],["L",346,109],["Q",346,97,352,88],["Q",358,80,372,77],["L",372,77],["L",402,70],["Q",418,67,425,58],["Q",432,50,432,33],["L",432,33],["Q",432,18,421,9],["Q",411,0,390,0],["L",390,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["Z"]]],G:[783,[["M",701,249],["L",701,19],["Q",701,0,691,-10],["Q",682,-20,662,-20],["L",662,-20],["Q",646,-20,632,-11],["Q",618,-2,605,9],["Q",592,21,580,29],["Q",569,38,558,38],["L",558,38],["Q",546,38,532,29],["Q",517,21,497,9],["Q",477,-2,448,-11],["Q",419,-19,378,-19],["L",378,-19],["Q",296,-19,231,7],["Q",167,33,122,81],["Q",77,130,53,197],["Q",30,265,30,350],["L",30,350],["Q",30,429,57,497],["Q",85,564,135,614],["Q",185,664,251,692],["Q",318,720,396,720],["L",396,720],["Q",446,720,477,712],["Q",507,704,527,695],["Q",546,687,559,687],["L",559,687],["Q",574,687,583,695],["Q",593,703,603,710],["Q",613,718,628,718],["L",628,718],["Q",640,718,648,710],["Q",656,702,661,684],["L",661,684],["L",713,504],["Q",717,490,709,478],["Q",701,466,686,462],["L",686,462],["Q",669,458,655,464],["Q",642,470,634,487],["L",634,487],["Q",608,549,575,582],["Q",543,616,506,629],["Q",469,643,432,643],["L",432,643],["Q",379,643,341,612],["Q",303,581,282,523],["Q",262,466,262,387],["L",262,387],["Q",262,287,286,219],["Q",310,152,352,118],["Q",394,84,448,84],["L",448,84],["Q",461,84,470,88],["Q",479,92,485,99],["Q",491,105,493,114],["Q",496,124,496,135],["L",496,135],["L",496,249],["Q",496,259,491,265],["Q",486,270,471,275],["L",471,275],["L",448,281],["Q",433,286,424,294],["Q",416,302,416,315],["L",416,315],["Q",416,330,426,338],["Q",436,347,458,347],["L",458,347],["L",717,347],["Q",739,347,749,338],["Q",760,330,760,315],["L",760,315],["Q",760,303,753,296],["Q",747,288,734,283],["L",734,283],["L",723,278],["Q",713,274,707,268],["Q",701,261,701,249],["L",701,249],["Z"]]],H:[900,[["M",346,295],["L",346,109],["Q",346,97,353,89],["Q",359,81,372,77],["L",372,77],["L",391,70],["Q",416,60,416,33],["L",416,33],["Q",416,18,406,9],["Q",396,0,374,0],["L",374,0],["L",87,0],["Q",65,0,55,9],["Q",45,18,45,33],["L",45,33],["Q",45,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",45,641,45,667],["L",45,667],["Q",45,683,55,691],["Q",65,700,87,700],["L",87,700],["L",374,700],["Q",396,700,406,691],["Q",416,683,416,667],["L",416,667],["Q",416,641,391,631],["L",391,631],["L",372,624],["Q",359,619,353,611],["Q",346,604,346,591],["L",346,591],["L",346,368],["L",554,368],["L",554,591],["Q",554,604,548,611],["Q",542,619,529,624],["L",529,624],["L",509,631],["Q",484,641,484,667],["L",484,667],["Q",484,683,494,691],["Q",504,700,526,700],["L",526,700],["L",814,700],["Q",835,700,845,691],["Q",856,683,856,667],["L",856,667],["Q",856,641,830,631],["L",830,631],["L",811,624],["Q",799,619,792,611],["Q",786,604,786,591],["L",786,591],["L",786,109],["Q",786,97,792,89],["Q",799,81,811,77],["L",811,77],["L",830,70],["Q",856,60,856,33],["L",856,33],["Q",856,18,845,9],["Q",835,0,814,0],["L",814,0],["L",526,0],["Q",504,0,494,9],["Q",484,18,484,33],["L",484,33],["Q",484,60,509,70],["L",509,70],["L",529,77],["Q",542,81,548,89],["Q",554,97,554,109],["L",554,109],["L",554,295],["L",346,295],["Z"]]],I:[460,[["M",346,591],["L",346,109],["Q",346,97,353,89],["Q",359,81,372,77],["L",372,77],["L",391,70],["Q",416,60,416,33],["L",416,33],["Q",416,18,406,9],["Q",396,0,374,0],["L",374,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",374,700],["Q",396,700,406,691],["Q",416,683,416,667],["L",416,667],["Q",416,641,391,631],["L",391,631],["L",372,624],["Q",359,619,353,611],["Q",346,604,346,591],["L",346,591],["Z"]]],J:[598,[["M",527,141],["L",527,141],["Q",527,70,458,26],["Q",390,-18,270,-18],["L",270,-18],["Q",155,-18,90,24],["Q",25,66,25,140],["L",25,140],["Q",25,191,53,222],["Q",82,253,129,253],["L",129,253],["Q",171,253,198,224],["Q",226,195,226,142],["L",226,142],["L",226,97],["Q",226,71,238,56],["Q",251,42,277,42],["L",277,42],["Q",303,42,317,56],["Q",332,70,332,96],["L",332,96],["Q",332,121,320,144],["Q",308,167,292,194],["Q",276,221,264,256],["Q",252,292,252,341],["L",252,341],["L",252,591],["Q",252,604,246,612],["Q",241,621,227,624],["L",227,624],["L",197,630],["Q",182,634,175,642],["Q",168,651,168,667],["L",168,667],["Q",168,683,178,691],["Q",188,700,210,700],["L",210,700],["L",511,700],["Q",533,700,543,691],["Q",554,683,554,667],["L",554,667],["Q",554,641,528,631],["L",528,631],["L",509,624],["Q",497,619,490,611],["Q",484,604,484,591],["L",484,591],["L",484,356],["Q",484,316,490,288],["Q",497,260,505,237],["Q",514,215,520,192],["Q",527,170,527,141],["Z"]]],K:[863,[["M",346,254],["L",346,109],["Q",346,97,351,89],["Q",356,82,367,77],["L",367,77],["L",381,70],["Q",396,62,401,54],["Q",407,46,407,33],["L",407,33],["Q",407,18,396,9],["Q",386,0,365,0],["L",365,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",374,700],["Q",396,700,406,691],["Q",416,683,416,667],["L",416,667],["Q",416,641,391,631],["L",391,631],["L",372,624],["Q",359,619,353,611],["Q",346,604,346,591],["L",346,591],["L",346,349],["L",532,524],["Q",560,550,569,569],["Q",578,589,572,603],["Q",566,617,547,625],["L",547,625],["L",533,632],["Q",520,638,514,646],["Q",507,654,507,667],["L",507,667],["Q",507,683,518,691],["Q",528,700,550,700],["L",550,700],["L",771,700],["Q",793,700,803,691],["Q",813,683,813,667],["L",813,667],["Q",813,654,805,646],["Q",798,639,776,630],["L",776,630],["Q",769,627,761,622],["Q",753,617,739,606],["Q",726,595,702,574],["Q",678,553,639,517],["L",639,517],["L",577,462],["L",786,112],["Q",798,92,807,84],["Q",816,76,826,73],["L",826,73],["Q",839,66,845,56],["Q",850,46,850,33],["L",850,33],["Q",850,18,840,9],["Q",830,0,808,0],["L",808,0],["L",525,0],["Q",503,0,493,9],["Q",483,18,483,34],["L",483,34],["Q",483,47,489,55],["Q",495,64,504,68],["L",504,68],["L",518,73],["Q",527,76,526,85],["Q",526,95,514,115],["L",514,115],["L",404,305],["L",346,254],["Z"]]],L:[665,[["M",391,631],["L",391,631],["L",372,624],["Q",359,619,353,611],["Q",346,604,346,591],["L",346,591],["L",346,107],["Q",346,87,356,78],["Q",366,70,384,70],["L",384,70],["L",423,70],["Q",449,70,469,78],["Q",489,85,506,106],["Q",524,126,543,166],["L",543,166],["L",578,237],["Q",586,254,598,260],["Q",611,265,627,260],["L",627,260],["Q",644,256,651,244],["Q",658,233,652,214],["L",652,214],["L",602,35],["Q",594,8,583,-5],["Q",571,-18,548,-18],["L",548,-18],["Q",535,-18,522,-13],["Q",509,-9,493,-4],["Q",477,0,454,0],["L",454,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",374,700],["Q",396,700,406,691],["Q",416,683,416,667],["L",416,667],["Q",416,641,391,631],["Z"]]],M:[983,[["M",379,636],["L",498,331],["L",610,634],["Q",624,672,642,686],["Q",661,700,693,700],["L",693,700],["L",888,700],["Q",910,700,920,691],["Q",930,683,930,667],["L",930,667],["Q",930,653,924,644],["Q",917,635,905,631],["L",905,631],["L",886,624],["Q",871,619,865,610],["Q",860,602,861,584],["L",861,584],["L",893,114],["Q",894,96,899,88],["Q",904,81,917,77],["L",917,77],["L",936,70],["Q",947,66,953,57],["Q",959,48,959,35],["L",959,35],["Q",959,20,949,10],["Q",939,0,917,0],["L",917,0],["L",637,0],["Q",615,0,605,9],["Q",595,18,595,33],["L",595,33],["Q",595,46,600,55],["Q",606,65,620,70],["L",620,70],["L",640,77],["Q",655,82,660,90],["Q",665,98,664,115],["L",664,115],["L",638,472],["L",491,73],["Q",477,35,462,25],["Q",448,15,428,15],["L",428,15],["Q",413,15,401,18],["Q",389,22,379,35],["Q",368,48,357,76],["L",357,76],["L",202,469],["L",175,133],["Q",173,109,185,96],["Q",198,84,217,73],["L",217,73],["L",231,65],["Q",239,61,244,53],["Q",248,46,248,35],["L",248,35],["Q",248,19,238,10],["Q",228,0,207,0],["L",207,0],["L",58,0],["Q",37,0,27,9],["Q",17,18,17,33],["L",17,33],["Q",17,49,25,57],["Q",33,65,45,71],["L",45,71],["L",56,76],["Q",72,84,83,97],["Q",95,110,97,134],["L",97,134],["L",131,561],["Q",133,590,128,604],["Q",122,618,106,624],["L",106,624],["L",87,631],["Q",74,636,68,644],["Q",62,653,62,667],["L",62,667],["Q",62,700,104,700],["L",104,700],["L",297,700],["Q",327,700,345,687],["Q",364,675,379,636],["L",379,636],["Z"]]],N:[770,[["M",273,33],["L",273,33],["Q",273,18,263,9],["Q",253,1,232,0],["L",232,0],["L",75,0],["Q",54,1,44,9],["Q",33,18,33,33],["L",33,33],["Q",33,59,62,71],["L",62,71],["L",73,76],["Q",96,87,105,100],["Q",115,114,115,143],["L",115,143],["L",115,519],["Q",115,537,111,547],["Q",108,558,95,574],["L",95,574],["L",57,627],["Q",46,642,41,650],["Q",37,659,37,669],["L",37,669],["Q",37,684,47,692],["Q",58,700,74,700],["L",74,700],["L",245,700],["Q",264,700,277,694],["Q",289,687,302,669],["L",302,669],["L",595,253],["L",595,557],["Q",595,585,587,599],["Q",578,613,553,624],["L",553,624],["L",543,629],["Q",514,643,514,667],["L",514,667],["Q",514,683,524,691],["Q",535,700,556,700],["L",556,700],["L",712,700],["Q",734,700,744,691],["Q",754,683,754,667],["L",754,667],["Q",754,642,726,629],["L",726,629],["L",715,624],["Q",692,614,682,600],["Q",673,587,673,557],["L",673,557],["L",673,182],["Q",673,163,676,147],["Q",679,132,688,120],["L",688,120],["L",719,77],["Q",732,60,735,51],["Q",737,43,737,33],["L",737,33],["Q",737,18,727,9],["Q",717,0,700,0],["L",700,0],["L",503,0],["Q",472,0,472,26],["L",472,26],["Q",472,35,468,44],["Q",464,52,448,75],["L",448,75],["L",193,436],["L",193,143],["Q",193,116,201,102],["Q",210,88,235,76],["L",235,76],["L",245,71],["Q",273,58,273,33],["Z"]]],O:[803,[["M",399,720],["L",399,720],["Q",486,720,555,693],["Q",625,667,673,617],["Q",722,568,747,499],["Q",773,430,773,346],["L",773,346],["Q",773,269,747,203],["Q",722,136,674,86],["Q",626,36,558,8],["Q",490,-19,405,-19],["L",405,-19],["Q",318,-19,248,7],["Q",179,34,130,83],["Q",82,133,56,201],["Q",30,270,30,355],["L",30,355],["Q",30,431,56,498],["Q",81,564,129,614],["Q",177,664,245,692],["Q",314,720,399,720],["Z"],["M",535,208],["L",535,208],["Q",535,275,524,340],["Q",514,404,495,460],["Q",477,517,453,559],["Q",430,602,404,626],["Q",378,651,352,651],["L",352,651],["Q",325,651,307,633],["Q",289,615,279,580],["Q",270,545,270,493],["L",270,493],["Q",270,425,281,361],["Q",292,296,310,240],["Q",329,184,352,141],["Q",376,98,401,74],["Q",427,50,453,50],["L",453,50],["Q",481,50,499,68],["Q",517,86,526,121],["Q",535,156,535,208],["Z"]]],P:[765,[["M",738,437],["L",738,437],["Q",738,371,703,323],["Q",669,275,603,248],["Q",537,222,446,222],["L",446,222],["Q",390,222,346,233],["L",346,233],["L",346,109],["Q",346,97,352,88],["Q",358,80,372,77],["L",372,77],["L",402,70],["Q",417,67,424,58],["Q",431,50,431,33],["L",431,33],["Q",431,18,420,9],["Q",410,0,389,0],["L",389,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,82,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",365,700],["Q",485,700,568,666],["Q",651,633,695,573],["Q",738,514,738,437],["Z"],["M",346,631],["L",346,295],["Q",362,293,381,293],["L",381,293],["Q",418,293,448,309],["Q",478,326,496,359],["Q",515,393,515,443],["L",515,443],["Q",515,501,494,543],["Q",474,585,439,608],["Q",404,631,358,631],["L",358,631],["L",346,631],["Z"]]],Q:[804,[["M",398,720],["L",398,720],["Q",485,720,554,693],["Q",623,667,672,617],["Q",721,568,746,499],["Q",772,430,772,346],["L",772,346],["Q",772,269,747,203],["Q",721,136,673,86],["L",673,86],["Q",632,43,576,17],["L",576,17],["Q",595,4,617,-3],["L",617,-3],["Q",648,-12,686,-12],["L",686,-12],["Q",714,-12,728,-6],["Q",743,0,752,6],["Q",762,12,775,13],["L",775,13],["Q",785,13,789,7],["Q",794,2,794,-8],["L",794,-8],["Q",794,-16,792,-24],["Q",789,-33,784,-44],["L",784,-44],["L",759,-105],["Q",751,-125,734,-134],["Q",717,-142,683,-142],["L",683,-142],["Q",639,-142,599,-125],["Q",560,-108,525,-70],["L",525,-70],["Q",502,-46,482,-13],["L",482,-13],["Q",445,-19,404,-19],["L",404,-19],["Q",317,-19,247,7],["Q",178,34,129,83],["Q",81,133,55,201],["Q",29,270,29,355],["L",29,355],["Q",29,431,55,498],["Q",80,564,128,614],["Q",176,664,244,692],["Q",313,720,398,720],["Z"],["M",535,208],["L",535,208],["Q",535,275,524,340],["Q",514,404,495,460],["Q",477,517,453,559],["Q",430,602,404,627],["Q",378,651,352,651],["L",352,651],["Q",325,651,307,633],["Q",289,615,279,580],["Q",270,545,270,493],["L",270,493],["Q",270,426,281,361],["Q",292,297,310,240],["Q",329,184,352,141],["Q",376,98,402,74],["L",402,74],["Q",426,51,449,49],["L",449,49],["Q",426,101,408,169],["L",408,169],["Q",403,188,407,202],["Q",411,217,428,222],["L",428,222],["Q",446,227,457,217],["Q",468,208,474,190],["L",474,190],["Q",492,129,514,90],["L",514,90],["Q",514,90,514,89],["L",514,89],["Q",521,103,526,121],["L",526,121],["Q",535,156,535,208],["Z"]]],R:[829,[["M",757,455],["L",757,455],["Q",757,409,735,370],["Q",714,332,674,306],["L",674,306],["Q",659,296,641,288],["L",641,288],["L",748,105],["Q",757,90,764,82],["Q",772,74,783,69],["L",783,69],["Q",795,63,801,54],["Q",807,46,807,33],["L",807,33],["Q",807,18,796,9],["Q",786,0,765,0],["L",765,0],["L",516,0],["Q",476,0,476,33],["L",476,33],["Q",476,41,479,47],["Q",482,54,490,59],["L",490,59],["L",496,63],["Q",505,70,506,77],["Q",507,83,501,96],["L",501,96],["L",426,244],["Q",401,245,380,249],["L",380,249],["Q",362,251,346,256],["L",346,256],["L",346,109],["Q",346,97,351,89],["Q",356,82,367,77],["L",367,77],["L",381,70],["Q",396,62,401,54],["Q",407,46,407,33],["L",407,33],["Q",407,0,365,0],["L",365,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,82,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",375,700],["Q",498,700,583,669],["Q",669,638,713,583],["Q",757,528,757,455],["Z"],["M",346,637],["L",346,318],["Q",351,317,355,316],["L",355,316],["Q",373,313,395,313],["L",395,313],["Q",454,313,487,346],["Q",520,379,520,449],["L",520,449],["Q",520,503,500,546],["Q",480,588,445,612],["Q",410,637,366,637],["L",366,637],["L",346,637],["Z"]]],S:[647,[["M",342,-15],["L",342,-15],["Q",307,-15,282,-8],["Q",257,0,240,7],["Q",223,14,212,14],["L",212,14],["Q",200,14,190,9],["Q",180,4,171,-2],["Q",162,-8,152,-13],["Q",142,-18,132,-18],["L",132,-18],["Q",116,-18,106,-9],["Q",97,0,93,21],["L",93,21],["L",65,193],["Q",63,207,69,217],["Q",76,228,91,233],["L",91,233],["Q",108,239,120,233],["Q",133,227,142,209],["L",142,209],["Q",174,149,204,116],["Q",234,83,263,70],["Q",293,57,325,57],["L",325,57],["Q",366,57,391,76],["Q",417,96,417,131],["L",417,131],["Q",417,156,405,174],["Q",393,192,357,209],["Q",322,226,251,247],["L",251,247],["Q",173,270,126,302],["Q",79,334,58,381],["Q",37,427,37,491],["L",37,491],["Q",37,556,68,606],["Q",100,656,158,685],["Q",217,713,296,713],["L",296,713],["Q",336,713,365,706],["Q",394,699,414,692],["Q",434,685,449,685],["L",449,685],["Q",462,685,472,692],["Q",482,700,493,708],["Q",504,716,521,716],["L",521,716],["Q",537,716,548,706],["Q",559,696,566,668],["L",566,668],["L",611,502],["Q",616,484,610,470],["Q",603,456,587,451],["L",587,451],["Q",571,446,558,452],["Q",546,458,537,474],["L",537,474],["Q",504,538,468,574],["Q",432,611,395,626],["Q",358,642,324,642],["L",324,642],["Q",284,642,262,620],["Q",240,598,240,563],["L",240,563],["Q",240,541,251,522],["Q",263,503,297,485],["Q",332,466,401,441],["L",401,441],["Q",478,415,524,382],["Q",570,350,591,307],["Q",612,265,612,207],["L",612,207],["Q",612,145,579,95],["Q",547,45,486,15],["Q",426,-15,342,-15],["Z"]]],T:[744,[["M",203,700],["L",203,700],["L",542,700],["Q",564,700,580,704],["Q",597,708,609,712],["Q",622,716,635,716],["L",635,716],["Q",659,716,670,704],["Q",682,693,690,665],["L",690,665],["L",722,497],["Q",726,478,718,465],["Q",711,453,694,450],["L",694,450],["Q",679,447,667,452],["Q",655,458,647,474],["L",647,474],["Q",617,534,595,567],["Q",574,600,555,613],["Q",536,626,513,626],["L",513,626],["L",488,626],["L",488,109],["Q",488,97,495,89],["Q",501,81,514,77],["L",514,77],["L",533,70],["Q",558,60,558,33],["L",558,33],["Q",558,0,516,0],["L",516,0],["L",228,0],["Q",207,0,196,9],["Q",186,18,186,33],["L",186,33],["Q",186,60,212,70],["L",212,70],["L",231,77],["Q",244,81,250,89],["Q",257,97,257,109],["L",257,109],["L",257,626],["L",231,626],["Q",209,626,190,613],["Q",171,600,149,567],["Q",128,534,98,474],["L",98,474],["Q",90,458,78,452],["Q",66,447,50,450],["L",50,450],["Q",34,453,26,465],["Q",19,478,23,497],["L",23,497],["L",55,665],["Q",62,693,74,704],["Q",86,716,110,716],["L",110,716],["Q",122,716,135,712],["Q",148,708,164,704],["Q",180,700,203,700],["Z"]]],U:[766,[["M",601,310],["L",601,310],["L",583,559],["Q",581,588,571,603],["Q",561,619,540,624],["L",540,624],["L",526,628],["Q",506,634,498,642],["Q",490,651,490,667],["L",490,667],["Q",490,682,500,691],["Q",510,700,529,700],["L",529,700],["L",715,700],["Q",734,700,744,691],["Q",755,682,755,667],["L",755,667],["Q",755,651,746,643],["Q",737,635,719,629],["L",719,629],["L",705,624],["Q",676,615,667,598],["Q",658,582,660,554],["L",660,554],["L",680,313],["Q",683,286,684,261],["Q",685,235,685,208],["L",685,208],["Q",685,143,654,92],["Q",623,40,559,10],["Q",495,-19,394,-19],["L",394,-19],["Q",293,-19,226,8],["Q",159,36,126,87],["Q",92,138,92,207],["L",92,207],["Q",92,216,93,229],["Q",93,242,94,264],["Q",96,287,98,323],["L",98,323],["L",116,591],["Q",117,605,111,612],["Q",105,620,88,624],["L",88,624],["L",68,628],["Q",32,637,32,667],["L",32,667],["Q",32,682,42,691],["Q",53,700,72,700],["L",72,700],["L",390,700],["Q",409,700,419,691],["Q",429,682,429,667],["L",429,667],["Q",429,651,421,642],["Q",412,633,394,629],["L",394,629],["L",373,624],["Q",360,621,354,613],["Q",349,606,348,591],["L",348,591],["L",331,320],["Q",329,289,328,263],["Q",328,237,328,220],["L",328,220],["Q",328,135,361,97],["Q",394,60,453,60],["L",453,60],["Q",500,60,534,78],["Q",568,97,587,130],["Q",605,164,605,210],["L",605,210],["Q",605,246,604,268],["Q",603,290,601,310],["Z"]]],V:[756,[["M",507,667],["L",507,667],["Q",507,683,518,691],["Q",528,700,549,700],["L",549,700],["L",708,700],["Q",729,700,739,691],["Q",750,683,750,667],["L",750,667],["Q",750,656,743,648],["Q",737,641,725,635],["L",725,635],["L",710,628],["Q",692,619,679,602],["Q",667,585,655,548],["L",655,548],["L",519,126],["Q",511,101,508,87],["Q",504,73,504,59],["L",504,59],["L",504,31],["Q",504,16,495,8],["Q",486,0,472,0],["L",472,0],["L",288,0],["Q",275,0,266,8],["Q",257,16,257,33],["L",257,33],["L",257,60],["Q",257,68,253,80],["Q",250,92,246,106],["L",246,106],["L",85,583],["Q",78,602,71,611],["Q",65,619,52,626],["L",52,626],["L",37,633],["Q",16,644,16,667],["L",16,667],["Q",16,683,26,691],["Q",37,700,58,700],["L",58,700],["L",346,700],["Q",368,700,378,691],["Q",388,683,388,667],["L",388,667],["Q",388,655,382,647],["Q",376,640,362,634],["L",362,634],["L",346,627],["Q",333,621,329,608],["Q",326,596,334,572],["L",334,572],["L",457,196],["L",576,556],["Q",584,582,578,598],["Q",572,615,547,628],["L",547,628],["L",533,635],["Q",521,641,514,647],["Q",507,654,507,667],["Z"]]],W:[1118,[["M",885,667],["L",885,667],["Q",885,683,895,691],["Q",906,700,927,700],["L",927,700],["L",1075,700],["Q",1096,700,1106,691],["Q",1116,683,1116,667],["L",1116,667],["Q",1116,656,1111,649],["Q",1105,642,1091,635],["L",1091,635],["L",1077,628],["Q",1058,618,1045,601],["Q",1033,585,1024,551],["L",1024,551],["L",906,111],["Q",900,89,898,78],["Q",896,67,896,53],["L",896,53],["L",896,32],["Q",896,16,887,8],["Q",878,0,865,0],["L",865,0],["L",686,0],["Q",673,0,664,8],["Q",655,16,655,32],["L",655,32],["L",655,53],["Q",655,61,654,69],["Q",652,77,647,95],["L",647,95],["L",563,391],["L",477,111],["Q",472,97,469,84],["Q",467,71,467,53],["L",467,53],["L",467,32],["Q",467,16,458,8],["Q",449,0,436,0],["L",436,0],["L",261,0],["Q",248,0,239,8],["Q",230,16,230,32],["L",230,32],["L",230,53],["Q",230,63,228,70],["Q",227,78,222,95],["L",222,95],["L",76,588],["Q",71,605,64,613],["Q",57,621,44,627],["L",44,627],["L",25,634],["Q",15,639,10,648],["Q",5,657,5,668],["L",5,668],["Q",5,683,15,691],["Q",25,700,46,700],["L",46,700],["L",326,700],["Q",347,700,357,691],["Q",367,683,367,668],["L",367,668],["Q",367,645,346,637],["L",346,637],["L",329,631],["Q",317,627,314,614],["Q",311,601,317,579],["L",317,579],["L",425,207],["L",525,526],["L",507,588],["Q",500,612,495,619],["Q",491,626,482,630],["L",482,630],["L",465,637],["Q",454,642,449,649],["Q",444,656,444,667],["L",444,667],["Q",444,683,454,691],["Q",464,700,485,700],["L",485,700],["L",755,700],["Q",776,700,786,691],["Q",796,683,796,667],["L",796,667],["Q",796,655,790,647],["Q",785,640,772,635],["L",772,635],["L",758,630],["Q",746,626,743,615],["Q",740,604,747,578],["L",747,578],["L",849,208],["L",946,561],["Q",953,586,947,603],["Q",941,621,917,631],["L",917,631],["L",905,637],["Q",895,642,890,649],["Q",885,656,885,667],["Z"]]],X:[752,[["M",486,392],["L",664,116],["Q",674,101,681,92],["Q",689,84,697,79],["Q",706,75,718,70],["L",718,70],["Q",731,64,738,55],["Q",746,46,746,33],["L",746,33],["Q",746,18,735,9],["Q",725,0,704,0],["L",704,0],["L",391,0],["Q",369,0,359,9],["Q",349,18,349,33],["L",349,33],["Q",349,48,356,56],["Q",363,65,377,71],["L",377,71],["Q",388,76,392,84],["Q",397,92,394,104],["Q",391,117,382,132],["L",382,132],["L",307,247],["L",215,129],["Q",197,105,199,90],["Q",202,76,217,69],["L",217,69],["L",224,66],["Q",235,60,241,53],["Q",246,46,246,33],["L",246,33],["Q",246,18,236,9],["Q",226,0,206,0],["L",206,0],["L",55,0],["Q",34,0,24,9],["Q",14,18,14,33],["L",14,33],["Q",14,45,20,53],["Q",26,61,43,70],["L",43,70],["Q",64,81,80,94],["Q",96,107,110,123],["Q",123,139,138,158],["L",138,158],["L",262,317],["L",84,592],["Q",77,603,71,610],["Q",66,617,59,621],["Q",52,626,41,631],["L",41,631],["Q",27,638,21,646],["Q",15,654,15,667],["L",15,667],["Q",15,683,25,691],["Q",36,700,57,700],["L",57,700],["L",355,700],["Q",377,700,386,691],["Q",395,682,395,667],["L",395,667],["Q",395,654,391,645],["Q",387,637,375,633],["L",375,633],["L",362,629],["Q",350,625,349,616],["Q",348,607,360,588],["L",360,588],["L",441,462],["L",519,567],["Q",536,589,534,604],["Q",533,619,516,627],["L",516,627],["L",505,632],["Q",496,637,489,645],["Q",483,654,483,667],["L",483,667],["Q",483,683,493,691],["Q",502,700,523,700],["L",523,700],["L",673,700],["Q",715,700,715,668],["L",715,668],["Q",715,655,706,646],["Q",697,637,680,627],["L",680,627],["Q",661,618,645,599],["Q",630,581,601,543],["L",601,543],["L",486,392],["Z"]]],Y:[709,[["M",616,548],["L",481,256],["L",481,109],["Q",481,97,487,89],["Q",493,81,505,77],["L",505,77],["L",525,70],["Q",551,60,551,33],["L",551,33],["Q",551,18,540,9],["Q",530,0,508,0],["L",508,0],["L",221,0],["Q",199,0,189,9],["Q",179,18,179,33],["L",179,33],["Q",179,60,204,70],["L",204,70],["L",224,77],["Q",237,81,243,89],["Q",249,97,249,109],["L",249,109],["L",249,246],["L",80,587],["Q",70,607,63,615],["Q",56,623,44,627],["L",44,627],["L",31,633],["Q",20,638,15,647],["Q",9,656,9,667],["L",9,667],["Q",9,683,19,691],["Q",30,700,51,700],["L",51,700],["L",335,700],["Q",357,700,367,691],["Q",377,683,377,667],["L",377,667],["Q",377,640,352,631],["L",352,631],["L",338,627],["Q",323,621,321,611],["Q",318,602,327,580],["L",327,580],["L",431,338],["L",533,557],["Q",543,580,538,599],["Q",533,618,508,628],["L",508,628],["L",497,633],["Q",488,637,482,646],["Q",476,654,476,667],["L",476,667],["Q",476,683,486,691],["Q",497,700,518,700],["L",518,700],["L",663,700],["Q",684,700,694,691],["Q",704,683,704,667],["L",704,667],["Q",704,655,699,648],["Q",694,640,684,634],["L",684,634],["L",676,630],["Q",666,625,657,616],["Q",649,608,639,592],["Q",629,577,616,548],["L",616,548],["Z"]]],Z:[660,[["M",613,623],["L",613,623],["L",278,70],["L",398,70],["Q",421,70,441,75],["Q",462,80,480,93],["Q",499,106,515,130],["Q",531,154,547,190],["L",547,190],["L",561,225],["Q",568,243,581,248],["Q",594,253,609,250],["L",609,250],["Q",627,247,633,234],["Q",640,222,636,204],["L",636,204],["L",599,35],["Q",593,9,581,-3],["Q",568,-15,544,-15],["L",544,-15],["Q",532,-15,519,-12],["Q",505,-8,490,-4],["Q",474,0,451,0],["L",451,0],["L",44,0],["Q",26,0,17,9],["Q",8,18,8,33],["L",8,33],["Q",8,42,12,53],["Q",16,64,25,78],["L",25,78],["L",360,630],["L",254,630],["Q",223,630,200,622],["Q",178,613,160,592],["Q",143,570,125,531],["L",125,531],["L",112,504],["Q",103,488,90,483],["Q",77,479,64,481],["L",64,481],["Q",48,483,40,494],["Q",32,505,35,525],["L",35,525],["L",59,665],["Q",64,692,77,704],["Q",90,716,114,716],["L",114,716],["Q",126,716,139,712],["Q",152,708,168,704],["Q",185,700,207,700],["L",207,700],["L",594,700],["Q",612,700,622,692],["Q",631,684,631,669],["L",631,669],["Q",631,660,627,649],["Q",622,637,613,623],["Z"]]],a:[599,[["M",27,107],["L",27,107],["Q",27,175,89,214],["Q",151,254,263,254],["L",263,254],["Q",292,254,314,250],["L",314,250],["Q",315,250,316,250],["L",316,250],["L",316,404],["Q",316,423,305,434],["Q",295,446,278,446],["L",278,446],["Q",265,446,255,439],["Q",245,433,245,422],["L",245,422],["L",245,368],["Q",245,326,217,303],["Q",188,280,135,280],["L",135,280],["Q",90,280,68,299],["Q",46,318,46,353],["L",46,353],["Q",46,386,75,418],["Q",105,451,165,473],["Q",225,495,316,495],["L",316,495],["Q",422,495,473,456],["Q",525,418,525,351],["L",525,351],["L",525,112],["Q",525,102,529,96],["Q",534,90,544,90],["L",544,90],["Q",553,90,558,94],["Q",563,99,568,103],["L",568,103],["Q",571,107,575,109],["Q",578,112,583,112],["L",583,112],["Q",592,112,595,106],["Q",599,100,599,90],["L",599,90],["Q",599,68,583,44],["Q",567,20,535,3],["Q",503,-14,457,-14],["L",457,-14],["Q",401,-14,367,10],["L",367,10],["Q",344,25,336,44],["L",336,44],["Q",314,21,280,6],["L",280,6],["Q",234,-14,182,-14],["L",182,-14],["Q",113,-14,70,21],["Q",27,55,27,107],["Z"],["M",316,83],["L",316,204],["Q",314,204,313,205],["L",313,205],["Q",304,207,293,207],["L",293,207],["Q",268,207,254,191],["Q",240,174,240,143],["L",240,143],["Q",240,111,254,94],["Q",268,77,291,77],["L",291,77],["Q",304,77,316,83],["L",316,83],["Z"]]],b:[648,[["M",271,711],["L",271,711],["L",271,437],["Q",282,448,295,457],["L",295,457],["Q",348,496,416,496],["L",416,496],["Q",476,496,522,466],["Q",569,435,596,382],["Q",624,328,624,258],["L",624,258],["Q",624,176,590,115],["Q",557,54,499,20],["Q",442,-14,369,-14],["L",369,-14],["Q",309,-14,264,12],["L",264,12],["Q",252,18,241,27],["L",241,27],["L",186,9],["Q",144,-5,128,-9],["Q",111,-13,97,-13],["L",97,-13],["Q",80,-13,70,-4],["Q",60,6,60,24],["L",60,24],["L",60,600],["Q",60,616,55,623],["Q",51,629,43,632],["L",43,632],["L",32,635],["Q",21,639,17,645],["Q",12,651,12,661],["L",12,661],["Q",12,673,18,680],["Q",25,687,42,693],["L",42,693],["L",155,737],["Q",182,747,197,751],["Q",212,755,224,755],["L",224,755],["Q",247,755,259,743],["Q",271,730,271,711],["Z"],["M",271,369],["L",271,89],["Q",277,83,283,79],["L",283,79],["Q",303,65,327,65],["L",327,65],["Q",351,65,368,82],["Q",386,99,396,137],["Q",406,175,406,236],["L",406,236],["Q",406,293,395,327],["Q",385,362,368,378],["Q",350,394,328,394],["L",328,394],["Q",300,394,277,375],["L",277,375],["Q",274,372,271,369],["L",271,369],["Z"]]],c:[555,[["M",524,342],["L",524,342],["Q",524,304,496,278],["Q",467,252,420,252],["L",420,252],["Q",373,252,350,276],["Q",327,301,327,340],["L",327,340],["L",327,357],["Q",327,389,313,407],["Q",300,426,278,426],["L",278,426],["Q",261,426,245,413],["Q",230,400,221,373],["Q",211,346,211,305],["L",211,305],["Q",211,247,231,208],["Q",251,169,285,149],["Q",320,129,363,129],["L",363,129],["Q",396,129,422,137],["Q",448,145,473,168],["L",473,168],["Q",487,180,494,185],["Q",501,189,508,189],["L",508,189],["Q",518,189,522,179],["Q",527,170,527,156],["L",527,156],["Q",527,111,497,72],["Q",468,33,415,10],["Q",362,-14,292,-14],["L",292,-14],["Q",216,-14,156,16],["Q",95,47,60,101],["Q",25,155,25,227],["L",25,227],["Q",25,305,59,365],["Q",93,426,156,461],["Q",218,496,303,496],["L",303,496],["Q",372,496,421,475],["Q",471,455,497,420],["Q",524,385,524,342],["Z"]]],d:[658,[["M",25,225],["L",25,225],["Q",25,306,58,367],["Q",91,428,149,462],["Q",207,496,280,496],["L",280,496],["Q",335,496,377,475],["L",377,475],["L",377,600],["Q",377,616,373,623],["Q",369,629,361,632],["L",361,632],["L",349,635],["Q",339,639,334,645],["Q",330,651,330,661],["L",330,661],["Q",330,673,336,680],["Q",342,687,360,693],["L",360,693],["L",473,737],["Q",498,746,513,751],["Q",529,755,544,755],["L",544,755],["Q",566,755,577,743],["Q",589,730,589,711],["L",589,711],["L",589,103],["Q",589,84,592,75],["Q",595,67,602,64],["L",602,64],["L",613,59],["Q",625,54,629,47],["Q",634,39,634,30],["L",634,30],["Q",634,16,625,8],["Q",617,0,597,0],["L",597,0],["L",468,0],["Q",435,0,410,24],["L",410,24],["Q",395,39,389,57],["L",389,57],["Q",372,40,354,26],["L",354,26],["Q",300,-14,232,-14],["L",232,-14],["Q",173,-14,126,17],["Q",79,47,52,101],["Q",25,154,25,225],["Z"],["M",377,113],["L",377,394],["Q",371,400,366,404],["L",366,404],["Q",345,417,321,417],["L",321,417],["Q",298,417,280,400],["Q",262,383,252,346],["Q",243,308,243,246],["L",243,246],["Q",243,190,253,155],["Q",263,121,281,105],["Q",298,89,321,89],["L",321,89],["Q",349,89,371,108],["L",371,108],["Q",374,110,377,113],["L",377,113],["Z"]]],e:[558,[["M",534,303],["L",534,303],["Q",534,269,515,250],["Q",497,231,462,231],["L",462,231],["L",219,231],["Q",230,194,252,171],["L",252,171],["Q",293,129,364,129],["L",364,129],["Q",397,129,424,137],["Q",452,145,477,168],["L",477,168],["Q",491,181,498,185],["Q",505,190,513,190],["L",513,190],["Q",523,190,527,180],["Q",532,170,532,156],["L",532,156],["Q",532,111,501,72],["Q",471,33,418,10],["Q",364,-14,293,-14],["L",293,-14],["Q",217,-14,156,16],["Q",95,47,60,101],["Q",24,155,24,228],["L",24,228],["Q",24,309,57,369],["Q",89,429,151,463],["Q",213,496,301,496],["L",301,496],["Q",378,496,430,471],["Q",482,446,507,402],["Q",534,359,534,303],["Z"],["M",211,282],["L",299,282],["Q",326,282,326,307],["L",326,307],["Q",326,371,311,399],["Q",296,426,273,426],["L",273,426],["Q",255,426,241,413],["Q",227,400,219,373],["Q",211,346,211,305],["L",211,305],["Q",211,293,211,282],["L",211,282],["Z"]]],f:[454,[["M",315,387],["L",315,104],["Q",315,86,320,77],["Q",326,67,339,66],["L",339,66],["L",390,59],["Q",405,58,411,49],["Q",417,41,417,30],["L",417,30],["Q",417,0,382,0],["L",382,0],["L",71,0],["Q",55,0,46,8],["Q",36,15,36,29],["L",36,29],["Q",36,41,42,48],["Q",49,56,63,60],["L",63,60],["L",77,64],["Q",92,69,98,78],["Q",104,87,104,103],["L",104,103],["L",104,356],["Q",104,366,99,372],["Q",94,379,80,386],["L",80,386],["L",61,394],["Q",42,403,35,411],["Q",28,419,28,430],["L",28,430],["Q",28,441,37,449],["Q",45,457,63,457],["L",63,457],["L",105,457],["Q",105,466,96,476],["L",96,476],["Q",87,487,75,500],["Q",63,514,54,533],["Q",46,552,46,579],["L",46,579],["Q",46,648,100,689],["Q",154,731,253,731],["L",253,731],["Q",316,731,359,712],["Q",402,693,424,661],["Q",446,629,446,592],["L",446,592],["Q",446,551,423,530],["Q",399,508,363,508],["L",363,508],["Q",321,508,296,532],["Q",271,557,271,598],["L",271,598],["L",271,640],["Q",271,660,259,670],["Q",247,679,228,679],["L",228,679],["Q",207,679,196,666],["Q",185,654,185,630],["L",185,630],["Q",185,605,197,585],["Q",208,565,225,548],["Q",242,531,259,516],["Q",276,501,287,486],["L",287,486],["Q",297,472,298,457],["L",298,457],["L",393,457],["Q",408,457,417,450],["Q",426,443,426,431],["L",426,431],["Q",426,412,408,400],["Q",390,387,348,387],["L",348,387],["L",315,387],["Z"]]],g:[616,[["M",388,74],["L",388,74],["Q",320,81,290,86],["Q",260,91,253,96],["Q",246,100,246,105],["L",246,105],["Q",246,110,250,114],["L",250,114],["Q",252,115,255,117],["L",255,117],["Q",273,116,293,116],["L",293,116],["Q",380,116,443,140],["Q",505,165,539,210],["Q",572,255,572,315],["L",572,315],["Q",572,365,542,406],["Q",513,446,456,470],["L",456,470],["Q",447,473,437,477],["L",437,477],["Q",443,489,449,496],["L",449,496],["Q",460,510,479,510],["L",479,510],["Q",498,510,507,501],["Q",518,493,525,481],["Q",533,470,544,461],["Q",556,453,577,453],["L",577,453],["Q",608,453,627,476],["Q",646,499,646,537],["L",646,537],["Q",646,578,622,600],["Q",597,622,559,622],["L",559,622],["Q",509,622,466,589],["Q",422,556,395,488],["L",395,488],["L",394,487],["Q",358,493,315,493],["L",315,493],["Q",228,493,165,468],["Q",102,443,69,398],["Q",35,354,35,294],["L",35,294],["Q",35,244,65,203],["Q",95,163,153,139],["L",153,139],["Q",174,131,198,125],["L",198,125],["Q",170,121,151,114],["L",151,114],["Q",112,99,95,75],["Q",79,52,79,24],["Q",79,-4,95,-23],["L",95,-23],["Q",108,-40,141,-51],["L",141,-51],["Q",82,-62,56,-81],["L",56,-81],["Q",21,-107,21,-142],["L",21,-142],["Q",21,-173,44,-196],["Q",67,-219,123,-232],["Q",180,-245,280,-245],["L",280,-245],["Q",444,-245,530,-195],["Q",615,-146,615,-69],["L",615,-69],["Q",615,-25,592,3],["Q",570,32,520,49],["Q",470,66,388,74],["Z"],["M",185,-64],["L",185,-64],["Q",220,-71,269,-77],["L",269,-77],["Q",331,-84,366,-91],["Q",401,-98,416,-108],["Q",431,-117,431,-132],["Q",431,-148,421,-159],["Q",411,-169,387,-175],["Q",362,-180,317,-180],["L",317,-180],["Q",239,-180,209,-157],["Q",179,-133,179,-93],["L",179,-93],["Q",179,-83,181,-74],["L",181,-74],["Q",183,-68,185,-64],["Z"],["M",278,436],["L",278,436],["Q",302,441,320,411],["Q",338,382,351,316],["L",351,316],["Q",364,249,358,215],["Q",353,181,329,176],["L",329,176],["Q",313,173,299,185],["Q",286,197,276,225],["Q",265,253,256,297],["L",256,297],["Q",248,341,247,371],["Q",247,401,254,417],["Q",262,433,278,436],["Z"]]],h:[684,[["M",286,711],["L",286,711],["L",286,404],["Q",336,447,374,469],["L",374,469],["Q",423,496,465,496],["L",465,496],["Q",530,496,566,452],["Q",603,408,609,338],["L",609,338],["L",632,103],["Q",634,84,636,75],["Q",638,67,645,64],["L",645,64],["L",657,59],["Q",668,54,673,47],["Q",678,39,678,30],["L",678,30],["Q",678,16,669,8],["Q",660,0,641,0],["L",641,0],["L",416,0],["Q",378,0,378,32],["L",378,32],["Q",378,49,395,58],["L",395,58],["L",405,64],["Q",412,68,416,76],["Q",420,84,418,103],["L",418,103],["L",399,308],["Q",396,340,384,355],["Q",372,371,347,371],["L",347,371],["Q",331,371,315,365],["L",315,365],["Q",299,358,286,347],["L",286,347],["L",286,103],["Q",286,84,289,76],["Q",292,68,299,64],["L",299,64],["L",309,58],["Q",326,49,326,32],["L",326,32],["Q",326,0,288,0],["L",288,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,600],["Q",75,616,70,623],["Q",66,629,58,632],["L",58,632],["L",47,635],["Q",36,639,31,645],["Q",27,651,27,661],["L",27,661],["Q",27,673,33,680],["Q",40,687,57,693],["L",57,693],["L",170,737],["Q",195,746,211,751],["Q",226,755,241,755],["L",241,755],["Q",263,755,274,743],["Q",286,730,286,711],["Z"]]],i:[350,[["M",286,452],["L",286,452],["L",286,103],["Q",286,84,289,75],["Q",292,67,299,64],["L",299,64],["L",310,59],["Q",322,54,327,47],["Q",332,39,332,30],["L",332,30],["Q",332,16,323,8],["Q",314,0,294,0],["L",294,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,342],["Q",75,357,70,364],["Q",66,370,58,373],["L",58,373],["L",47,376],["Q",36,380,31,386],["Q",27,392,27,402],["L",27,402],["Q",27,414,33,421],["Q",40,428,57,434],["L",57,434],["L",170,478],["Q",197,488,212,492],["Q",227,496,239,496],["L",239,496],["Q",262,496,274,484],["Q",286,471,286,452],["Z"],["M",169,540],["L",169,540],["Q",114,540,81,566],["Q",49,592,49,637],["L",49,637],["Q",49,681,81,707],["Q",114,733,169,733],["L",169,733],["Q",225,733,257,707],["Q",290,681,290,637],["L",290,637],["Q",290,592,257,566],["Q",225,540,169,540],["Z"]]],j:[350,[["M",286,452],["L",286,137],["Q",286,107,295,80],["Q",304,54,316,28],["Q",328,2,337,-24],["Q",346,-50,346,-78],["L",346,-78],["Q",346,-149,293,-191],["Q",241,-233,150,-233],["L",150,-233],["Q",84,-233,40,-215],["Q",-4,-196,-26,-167],["Q",-48,-137,-48,-102],["L",-48,-102],["Q",-48,-56,-23,-33],["Q",3,-10,45,-10],["L",45,-10],["Q",86,-10,110,-37],["Q",134,-63,134,-106],["L",134,-106],["L",134,-144],["Q",134,-163,144,-172],["Q",154,-181,172,-181],["L",172,-181],["Q",191,-181,202,-170],["Q",212,-159,212,-136],["L",212,-136],["Q",212,-112,198,-89],["Q",184,-66,164,-43],["Q",143,-19,123,3],["Q",103,26,89,50],["Q",75,74,75,99],["L",75,99],["L",75,342],["Q",75,357,70,364],["Q",66,370,58,373],["L",58,373],["L",47,376],["Q",36,380,31,386],["Q",27,392,27,402],["L",27,402],["Q",27,414,33,421],["Q",40,428,57,434],["L",57,434],["L",170,478],["Q",197,488,212,492],["Q",228,496,240,496],["L",240,496],["Q",263,496,274,484],["Q",286,471,286,452],["L",286,452],["Z"],["M",169,540],["L",169,540],["Q",114,540,81,566],["Q",49,592,49,637],["L",49,637],["Q",49,681,81,707],["Q",114,733,169,733],["L",169,733],["Q",225,733,257,707],["Q",290,681,290,637],["L",290,637],["Q",290,592,257,566],["Q",225,540,169,540],["Z"]]],k:[660,[["M",288,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,600],["Q",75,616,70,623],["Q",66,629,58,632],["L",58,632],["L",47,635],["Q",36,639,31,645],["Q",27,651,27,661],["L",27,661],["Q",27,673,33,680],["Q",40,687,57,693],["L",57,693],["L",170,737],["Q",195,746,211,751],["Q",226,755,241,755],["L",241,755],["Q",263,755,274,743],["Q",286,730,286,711],["L",286,711],["L",286,266],["L",413,369],["Q",430,383,428,397],["Q",427,412,408,420],["L",408,420],["L",395,426],["Q",386,430,382,436],["Q",378,442,378,452],["L",378,452],["Q",378,466,388,473],["Q",397,481,413,481],["L",413,481],["L",609,481],["Q",626,481,635,474],["Q",645,466,645,454],["L",645,454],["Q",645,441,637,432],["Q",629,424,604,417],["L",604,417],["Q",577,409,553,396],["Q",529,383,496,356],["L",496,356],["L",458,326],["L",614,93],["Q",622,81,628,75],["Q",635,68,644,62],["L",644,62],["Q",655,54,662,45],["Q",668,37,668,27],["L",668,27],["Q",668,15,659,7],["Q",649,0,633,0],["L",633,0],["L",397,0],["Q",383,0,374,8],["Q",366,16,366,29],["L",366,29],["Q",366,37,369,43],["Q",373,49,381,54],["L",381,54],["L",390,59],["Q",398,63,399,71],["Q",400,80,389,97],["L",389,97],["L",313,213],["L",286,192],["L",286,103],["Q",286,84,289,76],["Q",292,68,299,64],["L",299,64],["L",309,58],["Q",326,49,326,32],["L",326,32],["Q",326,0,288,0],["L",288,0],["Z"]]],l:[351,[["M",286,711],["L",286,711],["L",286,103],["Q",286,84,289,75],["Q",292,67,299,64],["L",299,64],["L",311,59],["Q",322,54,327,47],["Q",332,39,332,30],["L",332,30],["Q",332,16,323,8],["Q",314,0,295,0],["L",295,0],["L",66,0],["Q",47,0,38,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,600],["Q",75,616,70,623],["Q",66,629,58,632],["L",58,632],["L",47,635],["Q",36,639,32,645],["Q",27,651,27,661],["L",27,661],["Q",27,673,33,680],["Q",40,687,57,693],["L",57,693],["L",170,737],["Q",197,747,212,751],["Q",227,755,239,755],["L",239,755],["Q",262,755,274,743],["Q",286,730,286,711],["Z"]]],m:[1006,[["M",286,452],["L",286,452],["L",286,405],["Q",336,449,375,470],["L",375,470],["Q",425,496,468,496],["L",468,496],["Q",535,496,574,453],["L",574,453],["Q",595,429,605,398],["L",605,398],["Q",659,445,699,468],["L",699,468],["Q",747,496,788,496],["L",788,496],["Q",853,496,889,452],["Q",926,408,932,337],["L",932,337],["L",955,103],["Q",957,84,959,75],["Q",961,67,969,64],["L",969,64],["L",980,59],["Q",991,54,996,47],["Q",1001,39,1001,30],["L",1001,30],["Q",1001,16,992,8],["Q",983,0,963,0],["L",963,0],["L",739,0],["Q",702,0,702,32],["L",702,32],["Q",702,49,718,58],["L",718,58],["L",728,64],["Q",735,68,739,76],["Q",743,84,741,103],["L",741,103],["L",722,308],["Q",719,339,707,355],["Q",695,371,669,371],["L",669,371],["Q",655,371,641,365],["L",641,365],["Q",626,358,614,347],["L",614,347],["Q",614,342,614,337],["L",614,337],["L",614,103],["Q",614,84,617,76],["Q",620,68,627,64],["L",627,64],["L",637,58],["Q",653,49,653,32],["L",653,32],["Q",653,0,616,0],["L",616,0],["L",400,0],["Q",363,0,363,32],["L",363,32],["Q",363,49,379,58],["L",379,58],["L",389,64],["Q",397,68,400,76],["Q",403,84,403,103],["L",403,103],["L",403,308],["Q",403,339,389,355],["Q",376,371,349,371],["L",349,371],["Q",333,371,316,365],["L",316,365],["Q",300,358,286,347],["L",286,347],["L",286,103],["Q",286,84,289,76],["Q",292,68,299,64],["L",299,64],["L",310,58],["Q",326,49,326,32],["L",326,32],["Q",326,0,288,0],["L",288,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,341],["Q",75,357,70,364],["Q",66,370,58,373],["L",58,373],["L",47,376],["Q",36,380,31,386],["Q",27,392,27,402],["L",27,402],["Q",27,414,33,421],["Q",40,428,57,434],["L",57,434],["L",170,478],["Q",195,488,211,492],["Q",226,496,241,496],["L",241,496],["Q",263,496,274,484],["Q",286,471,286,452],["Z"]]],n:[683,[["M",286,452],["L",286,452],["L",286,404],["Q",336,447,374,469],["L",374,469],["Q",423,496,465,496],["L",465,496],["Q",530,496,566,452],["Q",603,408,609,338],["L",609,338],["L",632,103],["Q",634,84,636,75],["Q",638,67,645,64],["L",645,64],["L",657,59],["Q",668,54,673,47],["Q",678,39,678,30],["L",678,30],["Q",678,16,669,8],["Q",660,0,641,0],["L",641,0],["L",416,0],["Q",378,0,378,32],["L",378,32],["Q",378,49,395,58],["L",395,58],["L",405,64],["Q",412,68,416,76],["Q",420,84,418,103],["L",418,103],["L",399,308],["Q",396,340,384,355],["Q",372,371,347,371],["L",347,371],["Q",331,371,315,365],["L",315,365],["Q",299,358,286,347],["L",286,347],["L",286,103],["Q",286,84,289,76],["Q",292,68,299,64],["L",299,64],["L",309,58],["Q",326,49,326,32],["L",326,32],["Q",326,0,288,0],["L",288,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,342],["Q",75,357,70,364],["Q",66,370,58,373],["L",58,373],["L",47,376],["Q",36,380,31,386],["Q",27,392,27,402],["L",27,402],["Q",27,414,33,421],["Q",40,428,57,434],["L",57,434],["L",170,478],["Q",195,487,211,492],["Q",226,496,241,496],["L",241,496],["Q",263,496,274,484],["Q",286,471,286,452],["Z"]]],o:[621,[["M",314,496],["L",314,496],["Q",399,496,462,464],["Q",526,432,561,374],["Q",596,316,596,239],["L",596,239],["Q",596,168,559,111],["Q",522,54,457,20],["Q",392,-14,306,-14],["L",306,-14],["Q",222,-14,158,19],["Q",95,52,60,109],["Q",25,167,25,243],["L",25,243],["Q",25,316,62,373],["Q",99,430,164,463],["Q",229,496,314,496],["Z"],["M",351,57],["L",351,57],["Q",370,62,380,84],["Q",390,106,389,148],["Q",388,190,374,255],["L",374,255],["Q",361,317,344,356],["Q",328,396,309,413],["Q",291,430,270,425],["L",270,425],["Q",251,421,241,399],["Q",231,377,232,335],["Q",234,293,247,227],["L",247,227],["Q",260,166,276,126],["Q",293,87,311,70],["Q",330,53,351,57],["Z"]]],p:[662,[["M",276,452],["L",276,452],["L",276,427],["Q",292,444,310,457],["L",310,457],["Q",363,496,431,496],["L",431,496],["Q",490,496,537,466],["Q",584,435,611,382],["Q",638,328,638,258],["L",638,258],["Q",638,176,605,115],["Q",572,54,514,20],["Q",456,-14,383,-14],["L",383,-14],["Q",328,-14,286,8],["L",286,8],["L",286,-130],["Q",286,-149,289,-158],["Q",292,-166,299,-169],["L",299,-169],["L",310,-174],["Q",322,-179,326,-186],["Q",331,-194,331,-203],["L",331,-203],["Q",331,-217,322,-225],["Q",314,-233,294,-233],["L",294,-233],["L",66,-233],["Q",46,-233,37,-225],["Q",29,-217,29,-203],["L",29,-203],["Q",29,-194,34,-186],["Q",39,-179,50,-174],["L",50,-174],["L",61,-169],["Q",68,-166,71,-158],["Q",74,-149,74,-130],["L",74,-130],["L",74,342],["Q",74,357,70,364],["Q",66,370,58,373],["L",58,373],["L",46,376],["Q",36,380,31,386],["Q",27,392,27,402],["L",27,402],["Q",27,414,33,420],["Q",40,426,57,434],["L",57,434],["L",160,478],["Q",184,488,200,492],["Q",216,496,229,496],["L",229,496],["Q",252,496,264,484],["Q",276,471,276,452],["Z"],["M",286,369],["L",286,369],["L",286,88],["Q",292,83,298,79],["L",298,79],["Q",318,65,342,65],["L",342,65],["Q",365,65,383,82],["Q",401,99,410,137],["Q",420,175,420,236],["L",420,236],["Q",420,293,410,327],["Q",400,362,383,378],["Q",365,394,342,394],["L",342,394],["Q",315,394,292,375],["L",292,375],["Q",289,372,286,369],["Z"]]],q:[649,[["M",598,-233],["L",369,-233],["Q",350,-233,341,-225],["Q",332,-217,332,-203],["L",332,-203],["Q",332,-194,337,-186],["Q",342,-179,353,-174],["L",353,-174],["L",364,-169],["Q",372,-166,375,-158],["Q",378,-149,378,-130],["L",378,-130],["L",378,46],["Q",366,35,354,26],["L",354,26],["Q",301,-14,233,-14],["L",233,-14],["Q",173,-14,126,17],["Q",79,47,52,101],["Q",25,154,25,225],["L",25,225],["Q",25,306,58,367],["Q",92,428,149,462],["Q",207,496,280,496],["L",280,496],["Q",341,496,385,471],["L",385,471],["Q",397,464,408,456],["L",408,456],["L",463,474],["Q",500,486,519,491],["Q",537,495,549,495],["L",549,495],["Q",568,495,579,486],["Q",589,477,589,459],["L",589,459],["L",589,-130],["Q",589,-149,592,-158],["Q",595,-166,603,-169],["L",603,-169],["L",614,-174],["Q",625,-179,630,-186],["Q",635,-194,635,-203],["L",635,-203],["Q",635,-217,626,-225],["Q",617,-233,598,-233],["L",598,-233],["Z"],["M",378,113],["L",378,113],["L",378,394],["Q",372,400,366,404],["L",366,404],["Q",346,417,322,417],["L",322,417],["Q",298,417,280,400],["Q",263,383,253,346],["Q",243,308,243,246],["L",243,246],["Q",243,190,253,155],["Q",264,121,281,105],["Q",299,89,321,89],["L",321,89],["Q",349,89,372,108],["L",372,108],["Q",375,110,378,113],["Z"]]],r:[533,[["M",272,452],["L",272,452],["L",281,383],["Q",284,391,287,399],["L",287,399],["Q",307,448,340,472],["Q",373,496,412,496],["L",412,496],["Q",465,496,493,464],["Q",521,433,521,369],["L",521,369],["Q",521,304,495,273],["Q",469,242,427,242],["L",427,242],["Q",384,242,363,264],["Q",342,286,342,324],["L",342,324],["L",342,345],["Q",342,358,336,365],["Q",331,372,320,372],["L",320,372],["Q",310,372,302,363],["Q",295,354,290,334],["Q",286,314,286,281],["L",286,281],["L",286,103],["Q",286,86,291,79],["Q",296,72,313,68],["L",313,68],["L",352,61],["Q",366,58,373,50],["Q",380,43,380,30],["L",380,30],["Q",380,16,371,8],["Q",361,0,342,0],["L",342,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,340],["Q",75,355,70,362],["Q",66,369,58,371],["L",58,371],["L",47,374],["Q",36,378,31,384],["Q",27,391,27,400],["L",27,400],["Q",27,412,33,419],["Q",40,426,57,433],["L",57,433],["L",167,475],["Q",202,488,217,492],["Q",232,496,240,496],["L",240,496],["Q",254,496,261,486],["Q",269,476,272,452],["Z"]]],s:[532,[["M",267,49],["L",267,49],["Q",295,49,309,61],["Q",323,74,323,91],["L",323,91],["Q",323,102,319,111],["Q",315,121,300,128],["Q",285,136,254,142],["L",254,142],["Q",162,157,113,183],["Q",65,209,47,244],["Q",30,279,30,323],["L",30,323],["Q",30,404,86,450],["Q",143,496,253,496],["L",253,496],["Q",291,496,313,490],["Q",336,484,350,478],["Q",364,472,374,472],["L",374,472],["Q",387,472,394,478],["Q",401,484,408,490],["Q",416,496,429,496],["L",429,496],["Q",439,496,448,489],["Q",456,483,461,464],["L",461,464],["L",487,374],["Q",495,348,492,333],["Q",489,318,473,312],["L",473,312],["Q",457,306,446,311],["Q",434,317,423,333],["L",423,333],["Q",400,367,375,389],["Q",350,412,323,423],["Q",296,434,266,434],["L",266,434],["Q",233,434,216,421],["Q",200,409,200,388],["L",200,388],["Q",200,375,206,365],["Q",213,355,234,347],["Q",255,340,297,332],["L",297,332],["Q",370,319,412,294],["Q",454,270,472,235],["Q",491,200,491,152],["L",491,152],["Q",491,102,464,65],["Q",437,27,390,7],["Q",344,-14,284,-14],["L",284,-14],["Q",248,-14,226,-8],["Q",205,-1,192,5],["Q",178,11,165,11],["L",165,11],["Q",153,11,143,5],["Q",133,-1,124,-8],["Q",115,-14,103,-14],["L",103,-14],["Q",92,-14,85,-6],["Q",78,2,74,21],["L",74,21],["L",59,108],["Q",54,133,58,146],["Q",62,158,76,164],["L",76,164],["Q",91,170,102,164],["Q",114,157,127,140],["L",127,140],["Q",161,90,197,69],["Q",233,49,267,49],["Z"]]],t:[440,[["M",48,418],["L",48,418],["L",31,424],["Q",21,429,15,435],["Q",10,442,10,452],["L",10,452],["Q",10,466,19,474],["Q",29,481,44,481],["L",44,481],["L",72,481],["Q",81,481,89,486],["Q",97,491,110,503],["L",110,503],["L",193,587],["Q",209,603,223,611],["Q",237,619,250,619],["L",250,619],["Q",264,619,272,609],["Q",281,600,281,582],["L",281,582],["L",281,481],["L",390,481],["Q",405,481,414,475],["Q",424,468,424,456],["L",424,456],["Q",424,437,405,424],["Q",387,412,346,412],["L",346,412],["L",281,412],["L",281,181],["Q",281,145,293,125],["Q",306,106,329,106],["L",329,106],["Q",348,106,358,116],["Q",369,125,375,137],["Q",381,149,388,159],["Q",395,168,407,169],["L",407,169],["Q",417,169,422,162],["Q",428,155,428,139],["L",428,139],["Q",428,96,404,62],["Q",380,27,337,7],["Q",294,-14,240,-14],["L",240,-14],["Q",158,-14,114,25],["Q",70,65,70,144],["L",70,144],["L",70,386],["Q",70,400,64,406],["Q",59,413,48,418],["Z"]]],u:[672,[["M",65,145],["L",65,145],["L",65,341],["Q",65,357,60,364],["Q",56,370,48,373],["L",48,373],["L",37,376],["Q",26,380,22,386],["Q",17,392,17,402],["L",17,402],["Q",17,414,23,421],["Q",30,428,47,434],["L",47,434],["L",160,478],["Q",187,488,202,492],["Q",217,496,229,496],["L",229,496],["Q",252,496,264,484],["Q",276,471,276,452],["L",276,452],["L",276,175],["Q",276,143,290,127],["Q",305,111,332,111],["L",332,111],["Q",348,111,366,118],["L",366,118],["Q",377,122,387,128],["L",387,128],["L",387,341],["Q",387,357,382,364],["Q",378,370,370,373],["L",370,373],["L",359,376],["Q",348,380,344,386],["Q",339,392,339,402],["L",339,402],["Q",339,414,345,421],["Q",352,428,369,434],["L",369,434],["L",483,478],["Q",507,487,523,492],["Q",538,496,553,496],["L",553,496],["Q",575,496,586,484],["Q",598,471,598,452],["L",598,452],["L",598,103],["Q",598,84,601,75],["Q",604,67,611,64],["L",611,64],["L",623,59],["Q",634,54,639,47],["Q",644,39,644,30],["L",644,30],["Q",644,16,635,8],["Q",626,0,607,0],["L",607,0],["L",482,0],["Q",447,0,421,30],["L",421,30],["Q",402,51,397,77],["L",397,77],["Q",347,33,308,13],["L",308,13],["Q",256,-14,213,-14],["L",213,-14],["Q",147,-14,106,30],["Q",65,74,65,145],["Z"]]],v:[581,[["M",332,0],["L",332,0],["L",251,0],["Q",230,0,215,11],["Q",200,21,191,44],["L",191,44],["L",51,386],["Q",44,403,39,409],["Q",35,416,29,418],["L",29,418],["L",18,423],["Q",9,428,4,435],["Q",0,441,0,452],["L",0,452],["Q",0,466,9,473],["Q",19,481,35,481],["L",35,481],["L",305,481],["Q",340,481,340,452],["L",340,452],["Q",340,441,334,435],["Q",328,428,316,424],["L",316,424],["L",302,420],["Q",282,414,277,401],["Q",273,388,285,356],["L",285,356],["L",364,149],["L",438,355],["Q",450,388,446,401],["Q",441,415,422,420],["L",422,420],["L",408,424],["Q",396,428,390,435],["Q",384,441,384,452],["L",384,452],["Q",384,466,393,473],["Q",403,481,419,481],["L",419,481],["L",548,481],["Q",565,481,574,473],["Q",584,466,584,452],["L",584,452],["Q",584,443,580,436],["Q",575,429,562,424],["L",562,424],["L",553,421],["Q",544,417,535,402],["Q",527,387,514,353],["L",514,353],["L",393,39],["Q",384,16,367,8],["Q",351,0,332,0],["Z"]]],w:[886,[["M",313,0],["L",313,0],["L",237,0],["Q",216,0,201,10],["Q",186,20,177,44],["L",177,44],["L",51,386],["Q",44,404,39,410],["Q",35,416,29,418],["L",29,418],["L",18,423],["Q",9,428,4,435],["Q",0,441,0,452],["L",0,452],["Q",0,466,9,473],["Q",19,481,35,481],["L",35,481],["L",289,481],["Q",305,481,314,473],["Q",324,466,324,452],["L",324,452],["Q",324,441,318,435],["Q",313,428,300,424],["L",300,424],["L",286,420],["Q",275,417,273,405],["Q",271,394,282,361],["L",282,361],["L",351,159],["L",417,338],["L",400,386],["Q",394,404,389,410],["Q",384,416,378,418],["L",378,418],["L",368,423],["Q",358,428,354,435],["Q",349,441,349,452],["L",349,452],["Q",349,481,385,481],["L",385,481],["L",632,481],["Q",668,481,668,452],["L",668,452],["Q",668,441,662,434],["Q",657,427,647,425],["L",647,425],["L",625,421],["Q",614,419,612,406],["Q",611,393,621,361],["L",621,361],["L",685,162],["L",743,347],["Q",756,386,754,401],["Q",753,417,740,420],["L",740,420],["L",726,424],["Q",714,428,708,435],["Q",702,441,702,452],["L",702,452],["Q",702,466,712,473],["Q",721,481,737,481],["L",737,481],["L",853,481],["Q",870,481,879,473],["Q",889,466,889,452],["L",889,452],["Q",889,443,884,436],["Q",880,429,867,424],["L",867,424],["L",858,421],["Q",849,417,841,402],["Q",833,387,821,353],["L",821,353],["L",714,39],["Q",706,16,689,8],["Q",672,0,653,0],["L",653,0],["L",580,0],["Q",560,0,544,10],["Q",528,20,520,44],["L",520,44],["L",452,239],["L",374,39],["Q",365,16,348,8],["Q",332,0,313,0],["Z"]]],x:[598,[["M",322,386],["L",322,386],["L",375,310],["L",408,354],["Q",425,378,422,395],["Q",420,412,403,420],["L",403,420],["L",394,424],["Q",384,429,379,436],["Q",374,442,374,452],["L",374,452],["Q",374,466,384,473],["Q",394,481,410,481],["L",410,481],["L",548,481],["Q",566,481,575,473],["Q",584,466,584,452],["L",584,452],["Q",584,442,579,435],["Q",573,428,560,420],["L",560,420],["Q",534,408,515,388],["Q",495,367,463,327],["L",463,327],["L",412,260],["L",527,105],["Q",543,85,552,75],["Q",561,65,570,60],["L",570,60],["Q",580,54,585,47],["Q",590,40,590,30],["L",590,30],["Q",590,16,580,8],["Q",571,0,554,0],["L",554,0],["L",290,0],["Q",273,0,263,8],["Q",253,16,253,31],["L",253,31],["Q",253,40,257,46],["Q",262,53,270,56],["L",270,56],["L",281,60],["Q",291,64,291,72],["Q",291,81,281,96],["L",281,96],["L",224,177],["L",187,127],["Q",170,104,173,87],["Q",176,70,192,63],["L",192,63],["L",201,58],["Q",211,53,216,47],["Q",221,40,221,31],["L",221,31],["Q",221,17,211,9],["Q",201,1,185,1],["L",185,1],["L",47,1],["Q",30,1,20,9],["Q",11,17,11,31],["L",11,31],["Q",11,40,16,47],["Q",22,55,35,62],["L",35,62],["Q",53,70,66,81],["Q",80,93,95,110],["Q",111,128,132,155],["L",132,155],["L",188,227],["L",82,381],["Q",71,398,59,406],["Q",48,414,37,419],["L",37,419],["Q",24,424,19,432],["Q",15,439,15,451],["L",15,451],["Q",15,465,25,473],["Q",35,481,52,481],["L",52,481],["L",308,481],["Q",325,481,334,473],["Q",344,466,344,452],["L",344,452],["Q",344,442,341,436],["Q",337,430,330,425],["L",330,425],["L",320,418],["Q",312,413,312,406],["Q",313,399,322,386],["Z"]]],y:[604,[["M",278,-70],["L",278,-70],["L",58,383],["Q",49,401,41,409],["Q",32,417,19,423],["L",19,423],["Q",9,428,4,435],["Q",0,441,0,452],["L",0,452],["Q",0,466,9,473],["Q",19,481,35,481],["L",35,481],["L",305,481],["Q",321,481,330,473],["Q",340,466,340,452],["L",340,452],["Q",340,441,334,435],["Q",329,428,316,424],["L",316,424],["L",302,420],["Q",282,414,279,401],["Q",275,387,289,355],["L",289,355],["L",377,156],["L",452,345],["Q",465,377,462,394],["Q",458,410,438,417],["L",438,417],["L",421,422],["Q",409,426,403,434],["Q",397,441,397,452],["L",397,452],["Q",397,466,406,473],["Q",416,481,432,481],["L",432,481],["L",572,481],["Q",588,481,598,473],["Q",607,466,607,452],["L",607,452],["Q",607,443,602,436],["Q",597,429,585,423],["L",585,423],["Q",567,413,554,399],["Q",541,384,528,352],["L",528,352],["L",375,-19],["Q",340,-105,311,-151],["Q",283,-198,250,-216],["Q",217,-233,167,-233],["L",167,-233],["Q",95,-233,52,-195],["Q",10,-156,10,-97],["L",10,-97],["Q",10,-56,31,-32],["Q",52,-7,88,-7],["L",88,-7],["Q",123,-7,142,-27],["Q",160,-47,175,-80],["L",175,-80],["L",185,-104],["Q",192,-121,201,-131],["Q",210,-140,221,-140],["L",221,-140],["Q",230,-140,238,-134],["Q",247,-128,259,-107],["L",259,-107],["Q",267,-93,278,-70],["Z"]]],z:[528,[["M",488,397],["L",488,397],["L",262,60],["L",278,60],["Q",314,60,339,68],["Q",363,77,384,98],["Q",404,120,429,161],["L",429,161],["L",446,189],["Q",454,203,466,207],["Q",477,212,490,209],["L",490,209],["Q",504,206,509,197],["Q",515,187,513,171],["L",513,171],["L",483,15],["Q",480,0,472,-7],["Q",463,-14,450,-14],["L",450,-14],["Q",435,-14,420,-7],["Q",405,0,374,0],["L",374,0],["L",75,0],["Q",47,0,35,8],["Q",23,16,23,32],["L",23,32],["Q",23,42,27,54],["Q",32,67,45,85],["L",45,85],["L",271,421],["L",245,421],["Q",216,421,195,415],["Q",175,409,157,392],["Q",140,376,122,344],["L",122,344],["L",98,304],["Q",91,293,81,288],["Q",70,284,56,288],["L",56,288],["Q",44,292,37,302],["Q",31,313,35,329],["L",35,329],["L",61,466],["Q",64,481,72,489],["Q",81,496,95,496],["L",95,496],["Q",109,496,124,489],["Q",139,481,169,481],["L",169,481],["L",458,481],["Q",486,481,498,473],["Q",510,466,510,450],["L",510,450],["Q",510,440,505,427],["Q",500,415,488,397],["Z"]]],\u00E1:[599,[["M",27,107],["L",27,107],["Q",27,175,89,214],["Q",151,254,263,254],["L",263,254],["Q",292,254,314,250],["L",314,250],["Q",315,250,316,250],["L",316,250],["L",316,404],["Q",316,423,305,434],["Q",295,446,278,446],["L",278,446],["Q",265,446,255,439],["Q",245,433,245,422],["L",245,422],["L",245,368],["Q",245,326,217,303],["Q",188,280,135,280],["L",135,280],["Q",90,280,68,299],["Q",46,318,46,353],["L",46,353],["Q",46,386,75,418],["Q",105,451,165,473],["Q",225,495,316,495],["L",316,495],["Q",422,495,473,456],["Q",525,418,525,351],["L",525,351],["L",525,112],["Q",525,102,529,96],["Q",534,90,544,90],["L",544,90],["Q",553,90,558,94],["Q",563,99,568,103],["L",568,103],["Q",571,107,575,109],["Q",578,112,583,112],["L",583,112],["Q",592,112,595,106],["Q",599,100,599,90],["L",599,90],["Q",599,68,583,44],["Q",567,20,535,3],["Q",503,-14,457,-14],["L",457,-14],["Q",401,-14,367,10],["L",367,10],["Q",344,25,336,44],["L",336,44],["Q",314,21,280,6],["L",280,6],["Q",234,-14,182,-14],["L",182,-14],["Q",113,-14,70,21],["Q",27,55,27,107],["Z"],["M",316,83],["L",316,204],["Q",314,204,313,205],["L",313,205],["Q",304,207,293,207],["L",293,207],["Q",268,207,254,191],["Q",240,174,240,143],["L",240,143],["Q",240,111,254,94],["Q",268,77,291,77],["L",291,77],["Q",304,77,316,83],["L",316,83],["Z"],["M",265,567],["L",301,668],["Q",318,710,343,734],["Q",368,758,407,753],["L",407,753],["Q",442,749,460,724],["Q",478,699,474,672],["L",474,672],["Q",470,641,451,620],["Q",432,600,395,581],["L",395,581],["L",306,529],["Q",295,524,283,525],["Q",272,525,265,532],["L",265,532],["Q",257,539,259,548],["Q",260,558,265,567],["L",265,567],["Z"]]],\u00E9:[558,[["M",534,303],["L",534,303],["Q",534,269,515,250],["Q",497,231,462,231],["L",462,231],["L",219,231],["Q",230,194,252,171],["L",252,171],["Q",293,129,364,129],["L",364,129],["Q",397,129,424,137],["Q",452,145,477,168],["L",477,168],["Q",491,181,498,185],["Q",505,190,513,190],["L",513,190],["Q",523,190,527,180],["Q",532,170,532,156],["L",532,156],["Q",532,111,501,72],["Q",471,33,418,10],["Q",364,-14,293,-14],["L",293,-14],["Q",217,-14,156,16],["Q",95,47,60,101],["Q",24,155,24,228],["L",24,228],["Q",24,309,57,369],["Q",89,429,151,463],["Q",213,496,301,496],["L",301,496],["Q",378,496,430,471],["Q",482,446,507,402],["Q",534,359,534,303],["Z"],["M",211,282],["L",299,282],["Q",326,282,326,307],["L",326,307],["Q",326,371,311,399],["Q",296,426,273,426],["L",273,426],["Q",255,426,241,413],["Q",227,400,219,373],["Q",211,346,211,305],["L",211,305],["Q",211,293,211,282],["L",211,282],["Z"],["M",252,567],["L",288,668],["Q",305,710,329,734],["Q",354,758,394,753],["L",394,753],["Q",429,749,446,724],["Q",464,699,460,672],["L",460,672],["Q",457,641,437,620],["Q",418,600,381,581],["L",381,581],["L",292,529],["Q",281,524,270,525],["Q",258,525,252,532],["L",252,532],["Q",244,539,245,548],["Q",247,558,252,567],["L",252,567],["Z"]]],\u00ED:[343,[["M",283,464],["L",283,464],["L",283,103],["Q",283,84,286,76],["Q",290,68,297,64],["L",297,64],["L",307,59],["Q",317,54,322,47],["Q",327,39,327,29],["L",327,29],["Q",327,15,318,8],["Q",308,0,291,0],["L",291,0],["L",66,0],["Q",49,0,40,8],["Q",30,15,30,29],["L",30,29],["Q",30,39,35,47],["Q",41,54,50,59],["L",50,59],["L",61,64],["Q",68,68,71,76],["Q",75,84,75,103],["L",75,103],["L",75,345],["Q",75,361,70,367],["Q",66,373,58,376],["L",58,376],["L",47,379],["Q",37,383,32,388],["Q",27,394,27,405],["L",27,405],["Q",27,416,34,423],["Q",42,430,57,436],["L",57,436],["L",191,482],["Q",212,489,224,492],["Q",236,495,251,495],["L",251,495],["Q",265,495,274,486],["Q",283,478,283,464],["Z"],["M",139,567],["L",175,668],["Q",192,710,216,734],["Q",241,758,281,753],["L",281,753],["Q",316,749,333,724],["Q",351,699,347,672],["L",347,672],["Q",344,641,324,620],["Q",305,600,268,581],["L",268,581],["L",179,529],["Q",168,524,157,525],["Q",145,525,139,532],["L",139,532],["Q",131,539,132,548],["Q",134,558,139,567],["L",139,567],["Z"]]],\u00F3:[621,[["M",314,496],["L",314,496],["Q",399,496,462,464],["Q",526,432,561,374],["Q",596,316,596,239],["L",596,239],["Q",596,168,559,111],["Q",522,54,457,20],["Q",392,-14,306,-14],["L",306,-14],["Q",222,-14,158,19],["Q",95,52,60,109],["Q",25,167,25,243],["L",25,243],["Q",25,316,62,373],["Q",99,430,164,463],["Q",229,496,314,496],["Z"],["M",351,57],["L",351,57],["Q",370,62,380,84],["Q",390,106,389,148],["Q",388,190,374,255],["L",374,255],["Q",361,317,344,356],["Q",328,396,309,413],["Q",291,430,270,425],["L",270,425],["Q",251,421,241,399],["Q",231,377,232,335],["Q",234,293,247,227],["L",247,227],["Q",260,166,276,126],["Q",293,87,311,70],["Q",330,53,351,57],["Z"],["M",275,567],["L",311,668],["Q",328,710,352,734],["Q",377,758,417,753],["L",417,753],["Q",452,749,469,724],["Q",487,699,483,672],["L",483,672],["Q",480,641,460,620],["Q",441,600,404,581],["L",404,581],["L",315,529],["Q",304,524,293,525],["Q",281,525,275,532],["L",275,532],["Q",267,539,268,548],["Q",270,558,275,567],["L",275,567],["Z"]]],\u00FA:[672,[["M",65,145],["L",65,145],["L",65,341],["Q",65,357,60,364],["Q",56,370,48,373],["L",48,373],["L",37,376],["Q",26,380,22,386],["Q",17,392,17,402],["L",17,402],["Q",17,414,23,421],["Q",30,428,47,434],["L",47,434],["L",160,478],["Q",187,488,202,492],["Q",217,496,229,496],["L",229,496],["Q",252,496,264,484],["Q",276,471,276,452],["L",276,452],["L",276,175],["Q",276,143,290,127],["Q",305,111,332,111],["L",332,111],["Q",348,111,366,118],["L",366,118],["Q",377,122,387,128],["L",387,128],["L",387,341],["Q",387,357,382,364],["Q",378,370,370,373],["L",370,373],["L",359,376],["Q",348,380,344,386],["Q",339,392,339,402],["L",339,402],["Q",339,414,345,421],["Q",352,428,369,434],["L",369,434],["L",483,478],["Q",507,487,523,492],["Q",538,496,553,496],["L",553,496],["Q",575,496,586,484],["Q",598,471,598,452],["L",598,452],["L",598,103],["Q",598,84,601,75],["Q",604,67,611,64],["L",611,64],["L",623,59],["Q",634,54,639,47],["Q",644,39,644,30],["L",644,30],["Q",644,16,635,8],["Q",626,0,607,0],["L",607,0],["L",482,0],["Q",447,0,421,30],["L",421,30],["Q",402,51,397,77],["L",397,77],["Q",347,33,308,13],["L",308,13],["Q",256,-14,213,-14],["L",213,-14],["Q",147,-14,106,30],["Q",65,74,65,145],["Z"],["M",296,567],["L",332,668],["Q",349,710,374,734],["Q",399,758,438,753],["L",438,753],["Q",473,749,491,724],["Q",508,699,504,672],["L",504,672],["Q",501,641,482,620],["Q",463,600,426,581],["L",426,581],["L",337,529],["Q",326,524,314,525],["Q",303,525,296,532],["L",296,532],["Q",288,539,290,548],["Q",291,558,296,567],["L",296,567],["Z"]]],\u00F1:[683,[["M",286,452],["L",286,452],["L",286,404],["Q",336,447,374,469],["L",374,469],["Q",423,496,465,496],["L",465,496],["Q",530,496,566,452],["Q",603,408,609,338],["L",609,338],["L",632,103],["Q",634,84,636,75],["Q",638,67,645,64],["L",645,64],["L",657,59],["Q",668,54,673,47],["Q",678,39,678,30],["L",678,30],["Q",678,16,669,8],["Q",660,0,641,0],["L",641,0],["L",416,0],["Q",378,0,378,32],["L",378,32],["Q",378,49,395,58],["L",395,58],["L",405,64],["Q",412,68,416,76],["Q",420,84,418,103],["L",418,103],["L",399,308],["Q",396,340,384,355],["Q",372,371,347,371],["L",347,371],["Q",331,371,315,365],["L",315,365],["Q",299,358,286,347],["L",286,347],["L",286,103],["Q",286,84,289,76],["Q",292,68,299,64],["L",299,64],["L",309,58],["Q",326,49,326,32],["L",326,32],["Q",326,0,288,0],["L",288,0],["L",66,0],["Q",46,0,37,8],["Q",29,16,29,30],["L",29,30],["Q",29,39,34,47],["Q",39,54,50,59],["L",50,59],["L",61,64],["Q",69,67,72,75],["Q",75,84,75,103],["L",75,103],["L",75,342],["Q",75,357,70,364],["Q",66,370,58,373],["L",58,373],["L",47,376],["Q",36,380,31,386],["Q",27,392,27,402],["L",27,402],["Q",27,414,33,421],["Q",40,428,57,434],["L",57,434],["L",170,478],["Q",195,487,211,492],["Q",226,496,241,496],["L",241,496],["Q",263,496,274,484],["Q",286,471,286,452],["Z"],["M",420,528],["L",420,528],["Q",397,528,377,537],["Q",358,547,341,560],["Q",324,573,309,583],["Q",295,593,281,593],["L",281,593],["Q",265,593,257,581],["Q",248,569,243,544],["L",243,544],["Q",236,526,216,526],["L",216,526],["Q",189,526,189,562],["L",189,562],["Q",189,632,214,669],["Q",240,706,283,706],["L",283,706],["Q",307,706,326,696],["Q",346,686,362,673],["Q",379,661,393,651],["Q",408,641,422,641],["L",422,641],["Q",439,641,447,653],["Q",456,665,460,690],["L",460,690],["Q",468,708,488,708],["L",488,708],["Q",515,708,515,673],["L",515,673],["Q",515,602,489,565],["Q",464,528,420,528],["Z"]]],\u00C1:[785,[["M",257,33],["L",257,33],["Q",257,18,247,9],["Q",237,0,216,0],["L",216,0],["L",55,0],["Q",34,0,24,9],["Q",14,18,14,33],["L",14,33],["Q",14,44,19,52],["Q",24,59,36,67],["L",36,67],["L",46,73],["Q",63,83,72,98],["Q",82,113,93,150],["L",93,150],["L",221,565],["Q",230,595,228,608],["Q",225,622,207,630],["L",207,630],["Q",193,637,187,646],["Q",182,655,182,667],["L",182,667],["Q",182,683,192,691],["Q",203,700,224,700],["L",224,700],["L",544,700],["Q",566,700,576,691],["Q",586,683,586,667],["L",586,667],["Q",586,654,580,645],["Q",574,637,562,631],["L",562,631],["Q",550,625,547,615],["Q",545,605,552,583],["L",552,583],["L",691,143],["Q",702,110,710,94],["Q",719,79,732,72],["L",732,72],["Q",750,63,755,55],["Q",761,47,761,33],["L",761,33],["Q",761,18,751,9],["Q",741,0,719,0],["L",719,0],["L",455,0],["Q",433,0,423,9],["Q",413,18,413,33],["L",413,33],["Q",413,46,419,53],["Q",425,61,438,67],["L",438,67],["L",454,74],["Q",467,80,465,90],["Q",464,100,457,123],["L",457,123],["L",426,225],["L",205,225],["L",186,162],["Q",178,137,178,121],["Q",178,105,187,94],["Q",197,84,219,73],["L",219,73],["L",232,66],["Q",244,60,250,53],["Q",257,46,257,33],["Z"],["M",227,297],["L",404,297],["L",317,586],["L",227,297],["Z"],["M",365,782],["L",414,871],["Q",434,908,460,927],["Q",486,946,521,939],["L",521,939],["Q",553,934,569,908],["Q",585,883,579,857],["L",579,857],["Q",574,826,552,807],["Q",530,789,492,776],["L",492,776],["L",400,742],["Q",389,738,378,739],["Q",367,740,361,747],["L",361,747],["Q",355,755,357,763],["Q",359,772,365,782],["L",365,782],["Z"]]],\u00C9:[691,[["M",44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",466,700],["Q",489,700,503,705],["Q",518,709,531,714],["Q",544,718,562,718],["L",562,718],["Q",584,718,595,706],["Q",606,693,614,665],["L",614,665],["L",657,523],["Q",662,505,657,493],["Q",652,482,636,476],["L",636,476],["Q",619,470,605,476],["Q",591,483,582,499],["L",582,499],["Q",560,540,541,565],["Q",521,591,501,605],["Q",482,619,461,625],["Q",439,630,413,630],["L",413,630],["L",346,630],["L",346,390],["L",390,390],["Q",421,390,435,403],["Q",448,415,459,451],["L",459,451],["Q",464,468,473,475],["Q",482,482,495,482],["L",495,482],["Q",521,482,527,453],["L",527,453],["L",567,295],["Q",571,277,567,266],["Q",562,256,548,251],["L",548,251],["Q",534,246,522,249],["Q",510,253,501,265],["L",501,265],["Q",486,288,472,300],["Q",459,313,442,317],["Q",426,322,400,322],["L",400,322],["L",346,322],["L",346,130],["Q",346,100,361,85],["Q",376,70,404,70],["L",404,70],["L",428,70],["Q",465,70,494,82],["Q",523,94,549,127],["Q",576,160,606,222],["L",606,222],["Q",613,238,626,243],["Q",638,249,654,246],["L",654,246],["Q",671,242,678,230],["Q",686,218,681,199],["L",681,199],["L",634,35],["Q",626,8,615,-5],["Q",603,-18,580,-18],["L",580,-18],["Q",564,-18,552,-13],["Q",539,-9,524,-4],["Q",508,0,486,0],["L",486,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["Z"],["M",311,782],["L",360,871],["Q",380,908,406,927],["Q",432,946,467,939],["L",467,939],["Q",499,934,515,908],["Q",531,883,525,857],["L",525,857],["Q",520,826,498,807],["Q",476,789,438,776],["L",438,776],["L",346,742],["Q",335,738,324,739],["Q",313,740,307,747],["L",307,747],["Q",301,755,303,763],["Q",305,772,311,782],["L",311,782],["Z"]]],\u00CD:[460,[["M",346,591],["L",346,109],["Q",346,97,353,89],["Q",359,81,372,77],["L",372,77],["L",391,70],["Q",416,60,416,33],["L",416,33],["Q",416,18,406,9],["Q",396,0,374,0],["L",374,0],["L",86,0],["Q",65,0,54,9],["Q",44,18,44,33],["L",44,33],["Q",44,60,70,70],["L",70,70],["L",89,77],["Q",102,81,108,89],["Q",115,97,115,109],["L",115,109],["L",115,591],["Q",115,604,108,611],["Q",102,619,89,624],["L",89,624],["L",70,631],["Q",44,641,44,667],["L",44,667],["Q",44,683,54,691],["Q",65,700,86,700],["L",86,700],["L",374,700],["Q",396,700,406,691],["Q",416,683,416,667],["L",416,667],["Q",416,641,391,631],["L",391,631],["L",372,624],["Q",359,619,353,611],["Q",346,604,346,591],["L",346,591],["Z"],["M",195,782],["L",244,871],["Q",264,908,290,927],["Q",316,946,351,939],["L",351,939],["Q",383,934,399,908],["Q",415,883,409,857],["L",409,857],["Q",404,826,382,807],["Q",360,789,322,776],["L",322,776],["L",230,742],["Q",219,738,208,739],["Q",197,740,191,747],["L",191,747],["Q",185,755,187,763],["Q",189,772,195,782],["L",195,782],["Z"]]],\u00D3:[803,[["M",399,720],["L",399,720],["Q",486,720,555,693],["Q",625,667,673,617],["Q",722,568,747,499],["Q",773,430,773,346],["L",773,346],["Q",773,269,747,203],["Q",722,136,674,86],["Q",626,36,558,8],["Q",490,-19,405,-19],["L",405,-19],["Q",318,-19,248,7],["Q",179,34,130,83],["Q",82,133,56,201],["Q",30,270,30,355],["L",30,355],["Q",30,431,56,498],["Q",81,564,129,614],["Q",177,664,245,692],["Q",314,720,399,720],["Z"],["M",535,208],["L",535,208],["Q",535,275,524,340],["Q",514,404,495,460],["Q",477,517,453,559],["Q",430,602,404,626],["Q",378,651,352,651],["L",352,651],["Q",325,651,307,633],["Q",289,615,279,580],["Q",270,545,270,493],["L",270,493],["Q",270,425,281,361],["Q",292,296,310,240],["Q",329,184,352,141],["Q",376,98,401,74],["Q",427,50,453,50],["L",453,50],["Q",481,50,499,68],["Q",517,86,526,121],["Q",535,156,535,208],["Z"],["M",367,782],["L",416,871],["Q",436,908,462,927],["Q",488,946,523,939],["L",523,939],["Q",555,934,571,908],["Q",587,883,581,857],["L",581,857],["Q",576,826,554,807],["Q",532,789,494,776],["L",494,776],["L",402,742],["Q",391,738,380,739],["Q",369,740,363,747],["L",363,747],["Q",357,755,359,763],["Q",361,772,367,782],["L",367,782],["Z"]]],\u00DA:[766,[["M",601,310],["L",601,310],["L",583,559],["Q",581,588,571,603],["Q",561,619,540,624],["L",540,624],["L",526,628],["Q",506,634,498,642],["Q",490,651,490,667],["L",490,667],["Q",490,682,500,691],["Q",510,700,529,700],["L",529,700],["L",715,700],["Q",734,700,744,691],["Q",755,682,755,667],["L",755,667],["Q",755,651,746,643],["Q",737,635,719,629],["L",719,629],["L",705,624],["Q",676,615,667,598],["Q",658,582,660,554],["L",660,554],["L",680,313],["Q",683,286,684,261],["Q",685,235,685,208],["L",685,208],["Q",685,143,654,92],["Q",623,40,559,10],["Q",495,-19,394,-19],["L",394,-19],["Q",293,-19,226,8],["Q",159,36,126,87],["Q",92,138,92,207],["L",92,207],["Q",92,216,93,229],["Q",93,242,94,264],["Q",96,287,98,323],["L",98,323],["L",116,591],["Q",117,605,111,612],["Q",105,620,88,624],["L",88,624],["L",68,628],["Q",32,637,32,667],["L",32,667],["Q",32,682,42,691],["Q",53,700,72,700],["L",72,700],["L",390,700],["Q",409,700,419,691],["Q",429,682,429,667],["L",429,667],["Q",429,651,421,642],["Q",412,633,394,629],["L",394,629],["L",373,624],["Q",360,621,354,613],["Q",349,606,348,591],["L",348,591],["L",331,320],["Q",329,289,328,263],["Q",328,237,328,220],["L",328,220],["Q",328,135,361,97],["Q",394,60,453,60],["L",453,60],["Q",500,60,534,78],["Q",568,97,587,130],["Q",605,164,605,210],["L",605,210],["Q",605,246,604,268],["Q",603,290,601,310],["Z"],["M",413,782],["L",463,871],["Q",483,908,508,927],["Q",535,946,570,939],["L",570,939],["Q",602,934,617,908],["Q",633,883,628,857],["L",628,857],["Q",622,826,600,807],["Q",579,789,540,776],["L",540,776],["L",448,742],["Q",438,738,427,739],["Q",416,740,410,747],["L",410,747],["Q",403,755,405,763],["Q",408,772,413,782],["L",413,782],["Z"]]],\u00D1:[770,[["M",273,33],["L",273,33],["Q",273,18,263,9],["Q",253,1,232,0],["L",232,0],["L",75,0],["Q",54,1,44,9],["Q",33,18,33,33],["L",33,33],["Q",33,59,62,71],["L",62,71],["L",73,76],["Q",96,87,105,100],["Q",115,114,115,143],["L",115,143],["L",115,519],["Q",115,537,111,547],["Q",108,558,95,574],["L",95,574],["L",57,627],["Q",46,642,41,650],["Q",37,659,37,669],["L",37,669],["Q",37,684,47,692],["Q",58,700,74,700],["L",74,700],["L",245,700],["Q",264,700,277,694],["Q",289,687,302,669],["L",302,669],["L",595,253],["L",595,557],["Q",595,585,587,599],["Q",578,613,553,624],["L",553,624],["L",543,629],["Q",514,643,514,667],["L",514,667],["Q",514,683,524,691],["Q",535,700,556,700],["L",556,700],["L",712,700],["Q",734,700,744,691],["Q",754,683,754,667],["L",754,667],["Q",754,642,726,629],["L",726,629],["L",715,624],["Q",692,614,682,600],["Q",673,587,673,557],["L",673,557],["L",673,182],["Q",673,163,676,147],["Q",679,132,688,120],["L",688,120],["L",719,77],["Q",732,60,735,51],["Q",737,43,737,33],["L",737,33],["Q",737,18,727,9],["Q",717,0,700,0],["L",700,0],["L",503,0],["Q",472,0,472,26],["L",472,26],["Q",472,35,468,44],["Q",464,52,448,75],["L",448,75],["L",193,436],["L",193,143],["Q",193,116,201,102],["Q",210,88,235,76],["L",235,76],["L",245,71],["Q",273,58,273,33],["Z"],["M",478,743],["L",478,743],["Q",455,743,436,751],["Q",417,759,401,769],["Q",384,780,370,787],["Q",355,795,342,795],["L",342,795],["Q",314,795,305,756],["L",305,756],["Q",298,738,279,738],["L",279,738],["Q",252,738,252,773],["L",252,773],["Q",252,838,277,871],["Q",302,905,344,905],["L",344,905],["Q",367,905,386,897],["Q",405,890,421,879],["Q",438,869,452,861],["Q",467,854,480,854],["L",480,854],["Q",509,854,517,893],["L",517,893],["Q",524,911,544,911],["L",544,911],["Q",570,911,570,876],["L",570,876],["Q",570,811,545,777],["Q",520,743,478,743],["Z"]]],".":[326,[["M",163,-15],["L",163,-15],["Q",130,-15,103,2],["Q",76,19,60,47],["Q",45,75,45,107],["L",45,107],["Q",45,140,60,167],["Q",76,195,103,211],["Q",130,227,163,227],["L",163,227],["Q",197,227,223,211],["Q",250,195,266,167],["Q",282,140,282,107],["L",282,107],["Q",282,75,266,47],["Q",250,19,223,2],["Q",197,-15,163,-15],["Z"]]],",":[339,[["M",188,-10],["L",158,-10],["Q",104,-10,78,18],["Q",53,47,53,91],["L",53,91],["Q",53,140,86,173],["Q",120,206,170,206],["L",170,206],["Q",225,206,262,167],["Q",299,129,299,50],["L",299,50],["Q",299,-1,286,-42],["Q",273,-83,248,-115],["Q",223,-146,186,-167],["Q",149,-188,101,-199],["L",101,-199],["Q",75,-205,60,-201],["Q",46,-196,43,-185],["L",43,-185],["Q",40,-172,49,-161],["Q",57,-151,82,-143],["L",82,-143],["Q",128,-130,156,-112],["Q",184,-95,196,-74],["Q",209,-53,209,-28],["L",209,-28],["Q",209,-20,204,-15],["Q",200,-10,188,-10],["L",188,-10],["Z"]]],":":[326,[["M",163,-15],["L",163,-15],["Q",130,-15,103,2],["Q",76,19,60,47],["Q",45,75,45,107],["L",45,107],["Q",45,140,60,167],["Q",76,195,103,211],["Q",130,227,163,227],["L",163,227],["Q",197,227,223,211],["Q",250,195,266,167],["Q",282,140,282,107],["L",282,107],["Q",282,75,266,47],["Q",250,19,223,2],["Q",197,-15,163,-15],["Z"],["M",163,269],["L",163,269],["Q",130,269,103,286],["Q",76,303,60,331],["Q",45,359,45,391],["L",45,391],["Q",45,424,60,451],["Q",76,479,103,495],["Q",130,511,163,511],["L",163,511],["Q",197,511,223,495],["Q",250,479,266,451],["Q",282,424,282,391],["L",282,391],["Q",282,359,266,331],["Q",250,303,223,286],["Q",197,269,163,269],["Z"]]],"!":[344,[["M",172,753],["L",172,753],["Q",238,753,268,723],["Q",299,694,299,645],["L",299,645],["Q",299,630,296,612],["Q",294,595,288,574],["L",288,574],["L",215,303],["Q",208,279,199,268],["Q",189,256,172,256],["L",172,256],["Q",155,256,146,268],["Q",137,279,130,303],["L",130,303],["L",56,574],["Q",50,595,47,613],["Q",45,630,45,645],["L",45,645],["Q",45,694,76,723],["Q",107,753,172,753],["Z"],["M",172,-15],["L",172,-15],["Q",139,-15,112,2],["Q",85,19,69,47],["Q",54,75,54,107],["L",54,107],["Q",54,140,69,167],["Q",85,195,112,211],["Q",139,227,172,227],["L",172,227],["Q",205,227,232,211],["Q",259,195,275,167],["Q",291,140,291,107],["L",291,107],["Q",291,75,275,47],["Q",259,19,232,2],["Q",205,-15,172,-15],["Z"]]],"\xA1":[325,[["M",166,-178],["L",166,-178],["Q",100,-178,69,-149],["Q",39,-120,39,-70],["L",39,-70],["Q",39,-56,41,-38],["Q",44,-20,50,1],["L",50,1],["L",123,271],["Q",130,295,139,307],["Q",149,318,166,318],["L",166,318],["Q",183,318,192,307],["Q",201,295,208,271],["L",208,271],["L",282,0],["Q",288,-21,290,-38],["Q",293,-56,293,-70],["L",293,-70],["Q",293,-120,262,-149],["Q",231,-178,166,-178],["Z"],["M",166,589],["L",166,589],["Q",199,589,226,572],["Q",253,556,269,528],["Q",284,500,284,468],["L",284,468],["Q",284,434,269,407],["Q",253,380,226,363],["Q",199,347,166,347],["L",166,347],["Q",133,347,106,363],["Q",79,380,63,407],["Q",47,434,47,468],["L",47,468],["Q",47,500,63,528],["Q",79,556,106,572],["Q",133,589,166,589],["Z"]]],"?":[607,[["M",215,334],["L",215,334],["L",227,292],["Q",232,273,242,265],["Q",253,257,271,257],["L",271,257],["Q",288,257,297,264],["Q",306,272,314,294],["L",314,294],["L",325,327],["Q",330,344,337,351],["Q",345,359,362,362],["L",362,362],["L",398,368],["Q",494,386,536,430],["Q",579,474,579,547],["L",579,547],["Q",579,640,511,689],["Q",443,738,298,738],["L",298,738],["Q",218,738,155,712],["Q",93,687,58,644],["Q",23,602,23,551],["L",23,551],["Q",23,500,51,473],["Q",80,446,126,446],["L",126,446],["Q",181,446,210,478],["Q",240,510,240,570],["L",240,570],["L",240,617],["Q",240,647,254,662],["Q",268,677,291,677],["L",291,677],["Q",319,677,331,651],["Q",344,625,344,577],["L",344,577],["Q",344,508,334,471],["Q",324,434,293,420],["L",293,420],["L",257,406],["Q",228,393,218,376],["Q",208,359,215,334],["Z"],["M",267,-15],["L",267,-15],["Q",301,-15,327,2],["Q",354,19,370,47],["Q",386,75,386,107],["L",386,107],["Q",386,140,370,167],["Q",354,195,327,211],["Q",301,227,267,227],["L",267,227],["Q",234,227,207,211],["Q",180,195,164,167],["Q",149,140,149,107],["L",149,107],["Q",149,75,164,47],["Q",180,19,207,2],["Q",234,-15,267,-15],["Z"]]],"\xBF":[577,[["M",389,240],["L",389,240],["L",378,283],["Q",373,301,362,309],["Q",352,318,333,318],["L",333,318],["Q",317,318,307,310],["Q",298,302,291,281],["L",291,281],["L",280,247],["Q",275,231,267,223],["Q",260,216,243,213],["L",243,213],["L",206,206],["Q",111,189,68,145],["Q",25,101,25,28],["L",25,28],["Q",25,-65,93,-114],["Q",162,-163,307,-163],["L",307,-163],["Q",387,-163,449,-138],["Q",511,-112,546,-70],["Q",582,-28,582,24],["L",582,24],["Q",582,74,553,101],["Q",525,129,478,129],["L",478,129],["Q",423,129,394,96],["Q",365,64,365,4],["L",365,4],["L",365,-43],["Q",365,-72,350,-88],["Q",336,-103,314,-103],["L",314,-103],["Q",286,-103,273,-77],["Q",261,-51,261,-2],["L",261,-2],["Q",261,66,271,103],["Q",281,141,312,154],["L",312,154],["L",347,169],["Q",377,181,386,198],["Q",396,215,389,240],["Z"],["M",338,589],["L",338,589],["Q",304,589,277,572],["Q",250,556,234,528],["Q",219,500,219,468],["L",219,468],["Q",219,434,234,407],["Q",250,380,277,363],["Q",304,347,338,347],["L",338,347],["Q",371,347,398,363],["Q",425,380,440,407],["Q",456,434,456,468],["L",456,468],["Q",456,500,440,528],["Q",425,556,398,572],["Q",371,589,338,589],["Z"]]],"\xD7":[555,[["M",94,150],["L",94,150],["Q",80,163,79,176],["L",79,176],["Q",79,191,95,206],["L",95,206],["L",223,342],["L",95,478],["Q",81,491,81,505],["Q",81,520,96,532],["L",96,532],["Q",124,558,154,532],["L",154,532],["L",278,400],["L",403,533],["Q",416,545,431,545],["Q",447,546,462,532],["L",462,532],["Q",478,518,478,505],["Q",478,493,463,479],["L",463,479],["L",334,341],["L",465,202],["Q",477,190,477,176],["Q",477,163,463,150],["L",463,150],["Q",449,137,432,138],["Q",414,139,403,150],["L",403,150],["L",279,283],["L",156,152],["Q",141,139,125,137],["Q",110,136,94,150],["Z"]]],"+":[571,[["M",53,341],["L",53,341],["Q",53,359,63,370],["Q",74,380,88,380],["L",88,380],["L",244,380],["L",244,547],["Q",244,561,254,571],["Q",265,582,283,582],["Q",301,582,311,571],["Q",321,561,321,547],["L",321,547],["L",321,380],["L",484,380],["Q",498,380,508,370],["Q",518,359,518,341],["Q",518,323,508,313],["Q",498,303,484,303],["L",484,303],["L",321,303],["L",321,151],["Q",321,138,311,127],["Q",301,116,283,116],["Q",265,116,254,127],["Q",244,138,244,152],["L",244,152],["L",244,303],["L",88,303],["Q",74,303,63,313],["Q",53,323,53,341],["Z"]]],"-":[398,[["M",95,343],["L",339,343],["Q",361,343,369,332],["L",369,332],["Q",379,320,369,292],["L",369,292],["L",353,248],["Q",345,224,334,215],["Q",322,207,304,207],["L",304,207],["L",59,207],["Q",37,207,29,217],["L",29,217],["Q",20,230,30,258],["L",30,258],["L",45,302],["Q",54,326,65,334],["Q",76,343,95,343],["L",95,343],["Z"]]],"%":[868,[["M",231,717],["L",231,717],["Q",317,717,371,667],["Q",426,617,426,529],["L",426,529],["Q",426,462,399,417],["Q",373,371,328,348],["Q",283,324,226,324],["L",226,324],["Q",130,324,77,375],["Q",25,426,25,521],["L",25,521],["Q",25,610,80,663],["Q",136,717,231,717],["Z"],["M",270,518],["L",270,518],["Q",270,605,258,639],["Q",247,673,226,673],["L",226,673],["Q",202,673,191,639],["Q",180,604,180,529],["L",180,529],["Q",180,437,192,402],["Q",204,368,227,368],["L",227,368],["Q",240,368,249,380],["Q",259,393,264,426],["Q",270,458,270,518],["Z"],["M",487,388],["L",487,388],["Q",477,375,469,372],["Q",462,369,449,375],["L",449,375],["Q",440,381,438,389],["Q",437,397,443,411],["L",443,411],["Q",450,426,461,449],["Q",472,473,485,500],["Q",499,528,512,556],["Q",525,585,538,610],["Q",551,636,561,655],["Q",571,675,577,684],["L",577,684],["Q",592,707,613,713],["Q",633,720,658,706],["L",658,706],["Q",682,693,686,673],["Q",690,654,675,631],["L",675,631],["Q",669,621,656,604],["Q",643,586,626,563],["Q",609,540,589,515],["Q",570,490,551,465],["Q",532,441,515,421],["Q",499,401,487,388],["Z"],["M",381,316],["L",381,316],["Q",392,328,400,331],["Q",409,335,421,329],["L",421,329],["Q",431,323,431,315],["Q",432,306,425,292],["L",425,292],["Q",419,277,408,254],["Q",397,231,384,203],["Q",371,175,357,146],["Q",344,118,331,92],["Q",318,66,308,47],["Q",298,28,292,18],["L",292,18],["Q",277,-4,256,-11],["Q",236,-17,211,-3],["L",211,-3],["Q",188,9,184,29],["Q",180,49,195,72],["L",195,72],["Q",201,81,213,99],["Q",226,117,244,140],["Q",261,163,281,188],["Q",300,214,319,238],["Q",338,262,354,283],["Q",371,303,381,316],["Z"],["M",649,375],["L",649,375],["Q",735,375,789,325],["Q",844,275,844,187],["L",844,187],["Q",844,120,817,75],["Q",791,29,746,6],["Q",701,-18,644,-18],["L",644,-18],["Q",548,-18,495,33],["Q",443,84,443,179],["L",443,179],["Q",443,268,498,321],["Q",554,375,649,375],["Z"],["M",688,176],["L",688,176],["Q",688,263,676,297],["Q",665,331,644,331],["L",644,331],["Q",620,331,609,297],["Q",598,262,598,187],["L",598,187],["Q",598,95,610,60],["Q",622,26,645,26],["L",645,26],["Q",658,26,667,38],["Q",677,51,682,84],["Q",688,116,688,176],["Z"]]],"\u2026":[1042,[["M",183,-15],["L",183,-15],["Q",150,-15,123,2],["Q",96,19,80,47],["Q",65,75,65,107],["L",65,107],["Q",65,140,80,167],["Q",96,195,123,211],["Q",150,227,183,227],["L",183,227],["Q",217,227,243,211],["Q",270,195,286,167],["Q",302,140,302,107],["L",302,107],["Q",302,75,286,47],["Q",270,19,243,2],["Q",217,-15,183,-15],["Z"],["M",521,-15],["L",521,-15],["Q",488,-15,461,2],["Q",435,19,419,47],["Q",403,75,403,107],["L",403,107],["Q",403,140,419,167],["Q",435,195,461,211],["Q",488,227,521,227],["L",521,227],["Q",555,227,582,211],["Q",609,195,624,167],["Q",640,140,640,107],["L",640,107],["Q",640,75,624,47],["Q",609,19,582,2],["Q",555,-15,521,-15],["Z"],["M",858,-15],["L",858,-15],["Q",825,-15,798,2],["Q",772,19,756,47],["Q",740,75,740,107],["L",740,107],["Q",740,140,756,167],["Q",772,195,798,211],["Q",825,227,858,227],["L",858,227],["Q",892,227,919,211],["Q",946,195,961,167],["Q",977,140,977,107],["L",977,107],["Q",977,75,961,47],["Q",946,19,919,2],["Q",892,-15,858,-15],["Z"]]],"\u2019":[288,[["M",157,580],["L",139,580],["Q",84,580,56,605],["Q",28,630,28,673],["L",28,673],["Q",28,720,62,749],["Q",97,779,145,779],["L",145,779],["Q",202,779,238,743],["Q",274,706,274,636],["L",274,636],["Q",274,575,252,526],["Q",231,477,191,443],["Q",151,409,95,395],["L",95,395],["Q",72,389,59,393],["Q",47,398,43,410],["L",43,410],["Q",39,421,46,432],["Q",54,442,75,450],["L",75,450],["Q",112,463,135,482],["Q",159,501,171,522],["Q",182,543,182,560],["L",182,560],["Q",182,569,177,575],["Q",171,580,157,580],["L",157,580],["Z"]]],"\xAB":[669,[["M",41,247],["L",41,247],["Q",41,262,50,278],["Q",60,295,78,310],["L",78,310],["Q",107,332,136,355],["Q",165,378,192,400],["Q",220,421,243,439],["Q",267,457,284,469],["L",284,469],["Q",296,479,305,480],["Q",314,481,321,475],["L",321,475],["Q",328,470,327,460],["Q",326,451,319,438],["L",319,438],["Q",306,413,289,382],["Q",271,352,249,312],["L",249,312],["Q",233,283,212,247],["L",212,247],["Q",232,212,249,183],["L",249,183],["Q",271,143,289,112],["Q",306,81,319,55],["L",319,55],["Q",326,43,327,34],["Q",328,24,321,19],["L",321,19],["Q",314,13,305,14],["Q",296,15,284,25],["L",284,25],["Q",267,37,243,55],["Q",220,73,192,94],["Q",165,115,136,138],["Q",107,161,78,184],["L",78,184],["Q",60,199,50,215],["Q",41,232,41,247],["Z"],["M",340,247],["L",340,247],["Q",340,262,349,278],["Q",359,295,377,310],["L",377,310],["Q",406,332,435,355],["Q",464,378,491,400],["Q",519,421,542,439],["Q",566,457,583,469],["L",583,469],["Q",595,479,604,480],["Q",613,481,620,475],["L",620,475],["Q",627,470,626,460],["Q",625,451,618,438],["L",618,438],["Q",605,413,588,382],["Q",570,352,548,312],["L",548,312],["Q",532,283,510,247],["L",510,247],["Q",531,212,548,183],["L",548,183],["Q",570,143,588,112],["Q",605,81,618,55],["L",618,55],["Q",625,43,626,34],["Q",627,24,620,19],["L",620,19],["Q",613,13,604,14],["Q",595,15,583,25],["L",583,25],["Q",566,37,542,55],["Q",519,73,491,94],["Q",464,115,435,138],["Q",406,161,377,184],["L",377,184],["Q",359,199,349,215],["Q",340,232,340,247],["Z"]]],"\xBB":[669,[["M",629,248],["L",629,248],["Q",629,233,619,216],["Q",609,200,591,185],["L",591,185],["Q",563,162,534,139],["Q",504,116,477,95],["Q",450,73,426,55],["Q",403,38,386,25],["L",386,25],["Q",373,16,364,15],["Q",355,14,349,19],["L",349,19],["Q",342,25,343,34],["Q",344,44,350,56],["L",350,56],["Q",363,81,381,112],["Q",398,143,421,183],["L",421,183],["Q",437,212,458,247],["L",458,247],["Q",437,283,421,311],["L",421,311],["Q",398,352,381,382],["Q",363,413,350,439],["L",350,439],["Q",344,451,343,461],["Q",342,470,349,476],["L",349,476],["Q",355,481,364,480],["Q",373,479,386,470],["L",386,470],["Q",403,458,426,440],["Q",450,422,477,400],["Q",504,379,534,356],["Q",563,333,591,310],["L",591,310],["Q",609,296,619,279],["Q",629,262,629,248],["Z"],["M",330,248],["L",330,248],["Q",330,233,320,216],["Q",310,200,292,185],["L",292,185],["Q",264,162,235,139],["Q",206,116,178,95],["Q",151,73,127,55],["Q",104,38,87,25],["L",87,25],["Q",74,16,65,15],["Q",56,14,50,19],["L",50,19],["Q",43,25,44,34],["Q",45,44,51,56],["L",51,56],["Q",64,81,82,112],["Q",99,143,122,183],["L",122,183],["Q",138,212,159,247],["L",159,247],["Q",138,283,122,311],["L",122,311],["Q",99,352,82,382],["Q",64,413,51,439],["L",51,439],["Q",45,451,44,461],["Q",43,470,50,476],["L",50,476],["Q",56,481,65,480],["Q",74,479,87,470],["L",87,470],["Q",104,458,127,440],["Q",151,422,178,400],["Q",206,379,235,356],["Q",264,333,292,310],["L",292,310],["Q",310,296,320,279],["Q",330,262,330,248],["Z"]]],\u00BA:[538,[["M",273,715],["L",273,715],["Q",344,715,397,688],["Q",450,660,479,611],["Q",509,562,509,498],["L",509,498],["Q",509,437,478,388],["Q",447,340,392,312],["Q",338,285,265,285],["L",265,285],["Q",195,285,141,312],["Q",88,339,58,388],["Q",29,437,29,501],["L",29,501],["Q",29,562,60,610],["Q",91,659,145,687],["Q",200,715,273,715],["Z"],["M",303,345],["L",303,345],["Q",317,348,324,368],["Q",331,388,331,424],["Q",330,460,319,511],["L",319,511],["Q",308,565,294,597],["Q",281,630,266,645],["Q",251,659,237,656],["L",237,656],["Q",224,653,216,633],["Q",208,614,209,578],["Q",210,542,220,489],["L",220,489],["Q",232,437,245,403],["Q",259,370,273,356],["Q",288,342,303,345],["Z"]]]},k:{"47":-37,"70":-13,"74":-74,"78":-12,AT:-37,AV:-37,AW:-37,AY:-25,Ag:-24,Av:-49,Aw:-49,Ay:-49,"A\u2019":-74,BV:-24,BW:-24,FA:-37,FJ:-37,Fa:-25,Fc:-25,Fd:-25,Fe:-25,Fg:-37,Fo:-25,Fq:-25,Fs:-24,F\u00E1:-25,F\u00E9:-25,F\u00F3:-25,F\u00C1:-37,"F.":-48,"F,":-48,"F:":-48,"F\u2026":-48,Kv:-25,Kw:-25,Ky:-25,LT:-37,LV:-37,LW:-37,LY:-37,Lv:-15,Lw:-15,Ly:-15,"L\u2019":-75,PA:-49,Pc:-24,Pd:-24,Pe:-24,Po:-24,Pq:-24,Ps:-14,P\u00E9:-24,P\u00F3:-24,P\u00C1:-49,"P.":-73,"P,":-73,"P:":-73,"P\u2026":-73,RV:-24,RW:-24,RY:-25,TA:-37,TJ:-36,Ta:-50,Tc:-50,Td:-50,Te:-50,Tg:-50,Ti:-25,Tm:-25,Tn:-25,To:-50,Tp:-13,Tq:-50,Tr:-25,Ts:-50,Tu:-13,Tz:-25,T\u00E1:-50,T\u00E9:-50,T\u00ED:-25,T\u00F3:-50,T\u00FA:-13,T\u00F1:-25,T\u00C1:-37,"T.":-73,"T,":-73,"T:":-73,"T\u2026":-73,VA:-38,VJ:-37,Va:-62,Vc:-62,Vd:-62,Ve:-62,Vg:-59,Vi:-50,Vm:-50,Vn:-50,Vo:-62,Vp:-38,Vq:-62,Vr:-50,Vs:-59,Vt:-37,Vu:-38,Vv:-38,Vw:-38,Vx:-38,Vy:-38,Vz:-59,V\u00E1:-62,V\u00E9:-62,V\u00ED:-50,V\u00F3:-62,V\u00FA:-38,V\u00F1:-50,V\u00C1:-38,"V.":-73,"V,":-73,"V:":-73,"V\u2026":-73,WA:-38,WJ:-37,Wa:-62,Wc:-62,Wd:-62,We:-62,Wg:-59,Wi:-50,Wm:-50,Wn:-50,Wo:-62,Wp:-38,Wq:-62,Wr:-50,Ws:-59,Wt:-37,Wu:-38,Wv:-38,Ww:-38,Wx:-38,Wy:-38,Wz:-59,W\u00E1:-62,W\u00E9:-62,W\u00ED:-50,W\u00F3:-62,W\u00FA:-38,W\u00F1:-50,W\u00C1:-38,"W.":-73,"W,":-73,"W:":-73,"W\u2026":-73,Xc:-24,Xd:-24,Xe:-24,Xo:-24,Xq:-24,Xv:-25,Xw:-25,Xy:-25,X\u00E9:-24,X\u00F3:-24,YA:-25,YJ:-36,Ya:-50,Yc:-59,Yd:-59,Ye:-59,Yg:-59,Yi:-38,Ym:-38,Yn:-38,Yo:-59,Yp:-50,Yq:-59,Yr:-38,Ys:-59,Yt:-38,Yu:-38,Yv:-38,Yw:-38,Yx:-38,Yy:-38,Yz:-50,Y\u00E1:-50,Y\u00E9:-59,Y\u00ED:-38,Y\u00F3:-59,Y\u00FA:-38,Y\u00F1:-38,Y\u00C1:-25,"Y.":-73,"Y,":-73,"Y:":-73,"Y\u2026":-73,Zv:-24,Zw:-24,Zy:-24,aT:-25,aV:-37,aW:-37,aY:-38,bT:-49,bV:-59,bW:-59,bX:-25,bY:-59,cT:-25,cV:-36,cW:-36,cY:-50,eT:-25,eV:-36,eW:-36,eY:-50,gT:25,hT:-25,hV:-37,hW:-37,hY:-38,mT:-25,mV:-37,mW:-37,mY:-38,nT:-25,nV:-37,nW:-37,nY:-38,oT:-49,oV:-59,oW:-59,oX:-25,oY:-59,pT:-49,pV:-59,pW:-59,pX:-25,pY:-59,qV:-37,qW:-37,qY:-49,rA:-25,rV:-36,rW:-36,rX:-25,rY:-49,r\u00C1:-25,"r.":-36,"r,":-36,"r:":-36,"r\u2026":-36,sV:-49,sW:-49,sY:-49,tV:-36,tW:-36,tY:-37,vA:-49,vV:-36,vW:-36,vX:-24,vY:-37,v\u00C1:-49,"v.":-36,"v,":-36,"v:":-36,"v\u2026":-36,wA:-49,wV:-36,wW:-36,wX:-24,wY:-37,w\u00C1:-49,"w.":-36,"w,":-36,"w:":-36,"w\u2026":-36,xV:-37,xW:-37,xY:-37,yA:-49,yV:-36,yW:-36,yX:-24,yY:-37,y\u00C1:-49,"y.":-36,"y,":-36,"y:":-36,"y\u2026":-36,zV:-36,zW:-36,zY:-36,\u00E1T:-25,\u00E1V:-37,\u00E1W:-37,\u00E1Y:-38,\u00E9T:-25,\u00E9V:-36,\u00E9W:-36,\u00E9Y:-50,\u00F3T:-49,\u00F3V:-59,\u00F3W:-59,\u00F3X:-25,\u00F3Y:-59,\u00F1T:-25,\u00F1V:-37,\u00F1W:-37,\u00F1Y:-38,\u00C1T:-37,\u00C1V:-37,\u00C1W:-37,\u00C1Y:-25,\u00C1g:-24,\u00C1v:-49,\u00C1w:-49,\u00C1y:-49,"\xC1\u2019":-74,".T":-73,".V":-73,".W":-73,".Y":-73,".v":-36,".w":-36,".y":-36,".\u2019":-73,",T":-73,",V":-73,",W":-73,",Y":-73,",v":-36,",w":-36,",y":-36,",\u2019":-73,":T":-73,":V":-73,":W":-73,":Y":-73,":v":-36,":w":-36,":y":-36,":\u2019":-73,"\u2026T":-73,"\u2026V":-73,"\u2026W":-73,"\u2026Y":-73,"\u2026v":-36,"\u2026w":-36,"\u2026y":-36,"\u2026\u2019":-73,"\u2019A":-51,"\u2019\xC1":-51,"\u2019.":-73,"\u2019,":-73,"\u2019:":-73,"\u2019\u2026":-73}};var Tu=new Map;function Rg(i,e,t){let n=i+e+"|"+t;if(Tu.has(n))return Tu.get(n);let s=new Da,r=.001;for(let h of Sc.g[i][1]){let f=h.slice(1).map(u=>u*r);h[0]==="M"?s.moveTo(f[0],f[1]):h[0]==="L"?s.lineTo(f[0],f[1]):h[0]==="Q"?s.quadraticCurveTo(...f):h[0]==="C"&&s.bezierCurveTo(...f)}let a=new dn(s.toShapes(),{depth:e,bevelEnabled:t>0,bevelThickness:t,bevelSize:t*.7,bevelOffset:-t*.35,bevelSegments:3,curveSegments:7});a.computeBoundingBox();let o=a.boundingBox,l=(o.min.x+o.max.x)/2,c=.35;return a.translate(-l,-c,-e/2),a.userData={cx:l,cy:c},Tu.set(n,a),a}function en(i,{size:e=2,depth:t=.28,bevel:n=.022,mat:s,side:r,width:a,track:o=-.012,shadow:l=!0}={}){let c=new at,h=[],f=0,u="",d=r?[s,r]:s;for(let _ of i){if(_===" "){f+=.24,u="";continue}f+=(Sc.k[u+_]||0)*.001;let m=Rg(_,t,n),g=new me(m,d);g.castShadow=g.receiveShadow=l,g.home=new D(f+m.userData.cx,0,0),f+=Sc.g[_][0]*.001+o,u=_,h.push(g),c.add(g)}h.forEach(_=>{_.home.x-=f/2,_.position.copy(_.home)});let p=a?a/f:e;return c.scale.setScalar(p),c.letters=h,c.w=f*p,c.sc=p,c}function Nt(i,{color:e="#fff",width:t=6,weight:n=800,font:s="Manrope",align:r="center",px:a=96,lh:o=1.25,bg:l,pad:c=0,ls:h=0}={}){i=[].concat(i);let[f,u]=Gt(4,4),d=`${n} ${a}px ${s}`;u.font=d,u.letterSpacing=h+"px";let p=Math.max(...i.map(b=>u.measureText(b).width))+a*.3+c*2,_=i.length*a*o+c*1.2,m=Math.min(1,2048/p),[g,v]=Gt(Math.ceil(p*m),Math.ceil(_*m));v.scale(m,m),v.font=d,v.letterSpacing=h+"px",l&&(v.fillStyle=l,v.beginPath(),v.roundRect(0,0,p,_,_/2),v.fill()),v.fillStyle=e,v.textBaseline="middle",v.textAlign=r;let T=r==="center"?p/2:a*.15+c;i.forEach((b,M)=>v.fillText(b,T,(M+.53)*a*o+c*.6));let S=new me(new Mt(t,t*_/p),new Xt({map:jt(g),transparent:!0,depthWrite:!1}));return S.h=t*_/p,S}function vp(i,{color:e="#fff",px:t=150,weight:n=900,font:s="Fraunces",w:r=1024,h:a=200}={}){let[o,l]=Gt(r,a),c=jt(o,{generateMipmaps:!1,minFilter:In}),h=new me(new Mt(i,i*a/r),new Xt({map:c,transparent:!0,depthWrite:!1})),f;return h.set=u=>{if(u===f)return;f=u,l.clearRect(0,0,r,a);let d=t;l.font=`${n} ${d}px ${s}`;let p=l.measureText(u).width;p>r*.96&&(d*=r*.96/p,l.font=`${n} ${d}px ${s}`),l.fillStyle=e,l.textAlign="center",l.textBaseline="middle",l.fillText(u,r/2,a*.53),c.needsUpdate=!0},h}function yp(i){let e=new Lt,t=new ft(40,1,.1,200),n={scene:e,cam:t,target:new D(0,0,0)},s=Bt(e,"#4a1658","#12041c","#ff5f97",0,[.5,.58],.42),r=Ot(e,{hemi:.55,sky:"#c9a7ff",ground:"#3a0f3e",dir:.5,shadow:!1}),a=new Wi("#ffd9a0",0,40,1.5);e.add(a);let o=Ms(1,i.wing,{irid:.55});e.add(o);let l=Fn("#ff7fae",9,.5),c=Fn("#ffd98a",4,.5);e.add(l,c);let h=Pe("#ff6fa3",{roughness:.35}),f=Pe("#ffc857",{roughness:.3}),u=Pe("#7a1f5a",{roughness:.5}),d=en("Nuestro",{width:8.6,depth:.34,mat:h,side:u,shadow:!1}),p=en("2026",{width:8.6,depth:.34,mat:f,side:Pe("#9a4a1c"),shadow:!1});d.position.y=-1.5,p.position.y=-4.7,e.add(d,p);let _=6500,m=pt(7),g=bn(_);e.add(g);let v=Mc(hi(256),_,m),T=7.4,S=i.wing.image.getContext("2d").getImageData(0,0,512,512).data,b=v.map(N=>{let O=Math.min(511,Math.abs(N[0])*2*512|0),H=Math.min(511,(.5-N[1])*512|0),I=(H*512+O)*4,F=new $e().setRGB(S[I]/255,S[I+1]/255,S[I+2]/255,Tn);return(S[I+3]<99||F.r+F.g+F.b<.12)&&F.set("#ff8fbf"),{x:N[0]*T,y:N[1]*T,d:m()*.55+Math.abs(N[0])*.9,a:m()*6.283,R:4+m()*11,h:(m()-.5)*16,z:(m()-.5)*12,s:.035+m()*.06,w:.5+m()*.9,c:F,k:m()}}),M=Ze("#c9a7ff"),x=Ze("#ffb3cf"),y=new $e,A=420,L=bn(A);e.add(L);let P=Array.from({length:A},()=>[m()-.5,m()-.5,m()-.5,m()]),Q=[Ze("#ffd98a"),Ze("#ff9cc4"),Ze("#ffffff")];P.forEach((N,O)=>L.setC(O,Q[O%3]));let R=qa([[4,0,1.4,0,3.7],[5.4,0,2.4,.5,3.5],[6.6,-2.6,4.6,-1,2.4],[7.8,-4.6,-.6,1.5,1.7],[9,-.5,-2.9,4,1.6],[10.2,4.4,-1.2,1,1.6],[11.2,2.2,2.2,-3.2,1.7],[12.4,-3.4,3.6,-2,1.8],[13.6,-1.2,2.8,1,2.2],[14.6,.3,1.2,6,2.8],[15.5,.05,.2,13,3.2],[16.3,0,-.1,18.5,3.6]]);return n.frame=N=>Ht(t,20,N),n.update=N=>{let O=N*gt,H=O;t.position.set(Math.sin(N*.12)*1.1,Math.sin(N*.2)*.4,ae(24,20,j.io(W(N,0,6))));let I=W(N,0,4);for(let ne=0;ne<_;ne++){let pe=b[ne],ee=j.io(W(N,pe.d*1.5,pe.d*1.5+1.75)),he=pe.a+H*pe.w*(1.2+1.6*I),ye=pe.R*(1-.35*I),J=Math.cos(he)*ye,Y=pe.h*(1-.3*I)+Math.sin(he*1.3)*1.2,re=Math.sin(he)*ye*.8,le=j.out3(W(N,3.95,5.6)),Ae=1+le*(1.2+pe.k*3),Te=pe.x*Ae,Ue=1.4+pe.y*Ae,fe=le*(pe.k-.3)*9,Qe=Math.sin(ee*Math.PI)*1.3;J=ae(J,Te,ee)+Math.sin(pe.a*3+ee*5)*Qe,Y=ae(Y,Ue,ee)+Math.cos(pe.a*2+ee*4)*Qe,re=ae(re,fe,ee);let be=(1-le)*W(N,-.2,.5);g.setP(ne,J,Y,re,pe.s*(.6+.4*Math.sin(H*5+pe.a*9))*be*(1+ee*.35)),y.copy(pe.k>.5?M:x).lerp(pe.c,ee),g.setC(ne,y,ae(.55,.8,ee))}g.visible=N<5.7,g.visible&&g.flush();let F=R(N),z=R(N+.12),U=(z[0]-F[0])*8,oe=(z[1]-F[1])*8,q=W(N,3.8,4.05);o.visible=N>3.8;let Ee=N<5?j.io(W(N,4,5)):1;o.W.set([0,N<14?11.7:9,ae(.05,.8,Ee),ae(0,.3,Ee)],0);let B=ae(0,-.55,W(N,4.3,6))*(1-W(N,14,15.6)*.7),K=o;{let ne=new vn(B,Ye(U*.05,-.7,.7),Ye(-U*.07,-.7,.7)),pe=new Tt().compose(new D(F[0],F[1]+Math.sin(H*11.7)*.12*Ee,F[2]),new an().setFromEuler(ne),new D(1,1,1).multiplyScalar(F[3]*(q?1:.001)));K.setMatrixAt(0,pe)}o.touch(),o.u.t.value=H-4*gt+i.idle*(N>5?1:0),o.u.lum.value=1+3.2*Math.exp(-Math.max(0,N-3.95)*2.6);let te=Math.exp(-Math.max(0,N-4)*1.6)*(N>3.9?1:0);l.position.set(F[0],F[1],F[2]-.6),c.position.copy(l.position),l.material.opacity=(N>3.7?.42:.25*I)+te*.6,l.scale.setScalar((N>3.7?F[3]*3:6*I)*(1+te*1.4)),c.material.opacity=N>3.7?.35:0,c.scale.setScalar(F[3]*1.5),a.position.set(F[0],F[1],F[2]+1.8),a.intensity=N>3.7?55+te*160:0,r.h.intensity=.5+1.05*j.io(W(N,8,11.5)),r.d.intensity=.4+1.1*j.io(W(N,8,11.5)),s.ga.value=.16+.5*te+.12*W(N,6,9)+.05*Kt(i.mb);let ie=2.6;for(let ne=0;ne<A;ne++){let pe=P[ne],ee=((N*1-ne/A*ie)%ie+ie)%ie,he=N-ee,ye=1-ee/ie;if(he<4.1){L.setP(ne,0,-99,0,0);continue}let J=R(he);L.setP(ne,J[0]+pe[0]*(.8+ee*1.4),J[1]+pe[1]*(.8+ee*1.2)-ee*ee*.35,J[2]+pe[2]*(.6+ee),(.06+pe[3]*.13)*ye*(.5+.5*Math.abs(Math.sin(H*9+ne))))}L.flush(),[[d,5.8],[p,7]].forEach(([ne,pe],ee)=>ne.letters.forEach((he,ye)=>{let J=pe+ye*.17,Y=W(N,J,J+1.6),re=j.back(Y,1.6),le=j.in3(W(N,14.2+ye*.05,16));he.position.set(he.home.x,he.home.y-(1-re)*2.6-le*.4,(1-j.out3(Y))*-6+Math.sin(H*1.3+ye*.7+ee)*.06-le*5),he.rotation.set((1-re)*-1.7,(1-re)*.9*(ye%2?1:-1)+Math.sin(H*.9+ye*.5)*.07,0),he.scale.setScalar(Y<=0?.001:1),he.visible=Y>0}))},n}function Cg(i,e,t,n){let[s,r]=Gt(700,420),a=360;r.font=`900 ${a}px Fraunces`;let o=r.measureText(i).width,l=Math.min(660/o,1);a*=l,r.font=`900 ${a}px Fraunces`,r.textAlign="center",r.textBaseline="alphabetic",r.fillText(i,350,210+a*.35);let c=r.getImageData(0,0,700,420).data,h=Math.min(t/660,n/(a*.72)),f=(g,v)=>{let T=Math.round(g/h+350),S=Math.round(210-v/h);return T>=0&&S>=0&&T<700&&S<420&&c[(S*700+T)*4+3]>120},u=g=>{let v=[],T=0;for(let S=-4;S<=4;S+=g*.866,T++)for(let b=-5.4+T%2*g/2;b<=5.4;b+=g)f(b,S)&&v.push([b,S]);return v},d=.12,p=.7;for(let g=0;g<14;g++){let v=(d+p)/2;u(v).length*3>e?d=v:p=v}let _=u(p),m=[];for(let g of[-1,0,1])for(let v of _)m.push([v[0],v[1],g*p*.82]);return{P:m,r:p*.53}}function Mp(i){let e=new Lt,t=new ft(36,1,.1,200),n={scene:e,cam:t,target:new D},s=Bt(e,"#ff7fae","#ff3f7f","#ffd0e0",.35,[.5,.6],.5);Ot(e,{hemi:1.75,sky:"#fff",ground:"#ff7fae",dir:2.6,pos:[-5,9,14],size:11});let r=new me(new Mt(60,60),new Di({color:"#7a0038",opacity:.28}));r.position.z=-2.2,r.receiveShadow=!0,e.add(r);let a=1290,o=pt(3),l=ci(new dt(1,14,10),new Rt({roughness:.28}),a);e.add(l);let c=["#fff4e6","#ffffff","#ffe9b8","#fff4e6","#ffd77a","#ffc857","#4a1560"].map(Ze),h=[[2,"7"],[4,"100"],[6,"365"],[8,String(i.days)]].map(([m,g])=>{let v=Cg(g,a,8.3,5.4),T=v.P.map(S=>[...S,v.r]);for(let S=T.length-1;S>0;S--){let b=o()*(S+1)|0;[T[S],T[b]]=[T[b],T[S]]}return{t:m,o:T}}),f=Array.from({length:a},(m,g)=>{l.setColorAt(g,c[o()*c.length|0]);let v=o()*6.283,T=o()*2-1,S=Math.sqrt(1-T*T),b=3+o()*3.2;return{a:v,R:b,x:Math.cos(v)*S,y:T,z:Math.sin(v)*S,k:o(),vx:(o()-.5)*17,vy:4+o()*13,vz:o()*13-2}}),u=Nt("Llevamos juntos",{width:5.4,color:"#fff"});u.position.set(0,5.4,.5),e.add(u);let d=en("d\xEDas",{width:5.6,depth:.3,mat:Pe("#fff4e6",{roughness:.35}),side:Pe("#c21f5e")});d.position.y=-3.6,e.add(d);let p=vp(7.4,{px:120});p.position.set(0,-6,.3),e.add(p),n.frame=m=>Ht(t,22,m);let _=[0,0,0,0];return n.update=m=>{let g=m*gt;t.position.set(Math.sin(m*.35)*3.2,Math.sin(m*.22)*1.2,22-W(m,8,8.6)*0-j.out3(W(m,7.9,8.5))*1.4+j.io(W(m,9,13))*1.4);let v=h.length,T=0;for(;T<v&&m>=h[T].t-1.05;)T++;for(let x=0;x<a;x++){let y=f[x],A=g*2.2*(1+y.k*.5)+y.a,L=Math.cos(A)*y.R*Math.sqrt(1-y.y*y.y*.8),P=Math.sin(A)*y.R*.9,Q=1+y.y*y.R*1.15,R=j.out3(W(m,-.6,1)),N=[L*R,ae(1,Q,R),ae(9,P,R),.12+y.k*.1],O=K=>K<0?N:h[K].o[x]?[h[K].o[x][0],h[K].o[x][1]+1,h[K].o[x][2],h[K].o[x][3]]:[L*1.12,Q,P-1.5,.1+y.k*.08],H=O(T-1),I=O(T-2),F=1;if(T>0){let K=h[T-1].t;F=j.back(W(m,K-1+y.k*.42,K-.1+y.k*.18),1.3)}let z=Math.sin(Ye(F)*Math.PI),U=ae(I[0],H[0],F)+y.x*z*1.9,oe=ae(I[1],H[1],F)+y.y*z*1.7,q=ae(I[2],H[2],F)+y.z*z*2.6,Ee=Math.max(.02,ae(I[3],H[3],F));if(m>8){let K=Math.hypot(U,oe-1),te=(m-Math.floor(m))*9,ie=Math.exp(-((K-te)**2)*.7)*(1-W(m,14,14.4));q+=ie*1.1,Ee*=1+ie*.12}let B=(m-14.1)*gt;B>0&&(U+=y.vx*B+U*B*2,oe+=y.vy*B-22*B*B,q+=y.vz*B*1.5),yi(l,x,U,oe,q,0,0,0,Ee)}l.instanceMatrix.needsUpdate=!0;let S=j.back(W(m,.8,1.8)),b=j.in3(W(m,14,15));u.scale.setScalar(Math.max(.001,S*(1-b))),d.letters.forEach((x,y)=>{let A=j.elastic(W(m,8.6+y*.22,11+y*.22)),L=j.in3(W(m,14+y*.08,15.2));x.position.set(x.home.x,x.home.y+(1-A)*-1.2-L*5,L*3),x.rotation.set(0,(1-A)*2.4,L*(y-1.5)*.6),x.scale.setScalar(Math.max(.001,A)),x.visible=m>8.5});let M=j.out3(W(m,10,13));p.set(Math.round(ae(0,i.days*24,M)).toLocaleString("de-DE")+" horas"),p.material.opacity=W(m,9.8,10.4)*(1-W(m,14,14.6)),p.scale.setScalar(1+.06*Kt(i.mb)*(m>13?1:0)),s.ga.value=.3+.35*Kt(i.mb,4),n.shake=.16*Math.exp(-Math.max(0,m-8)*3)*(m>=8?1:0)+.2*Math.exp(-Math.max(0,m-14.1)*3)*(m>=14.1?1:0)},n}function Ya({body:i="#ff5f97",hair:e="#4a2418",skin:t="#f2c19b",long:n=!1,curly:s=!1,glasses:r=!1,shades:a=!1}={}){let o=new at,l=[],c=(u,d=20,p=14)=>new dt(u,d,p);if(l.push(G(new Nn([[0,0],[.42,0],[.46,.06],[.44,.3],[.3,.85],[.2,1.02],[0,1.05]].map(u=>new Me(...u)),24),i)),l.push(G(c(.34,24,18),t,[0,1.3,0])),l.push(G(new dt(.365,24,14,0,6.3,0,1.55),e,[0,1.33,-.03],[-.28,0,0])),n){l.push(G(new Qt(.24,.5,6,14),e,[0,1.05,-.2],[.12,0,0],[1.25,1,.6]));for(let u of[1,-1])l.push(G(new Qt(.1,.55,5,10),e,[u*.31,1.1,-.02],[0,0,u*.1]))}if(s){let u=pt(5);for(let d=0;d<26;d++){let p=d*2.399,_=1-d/26*.95,m=Math.sqrt(1-_*_);l.push(G(c(.1+u()*.03,8,6),e,[Math.cos(p)*m*.33,1.36+_*.33,Math.sin(p)*m*.33-.05]))}for(let d=-2;d<=2;d++)l.push(G(c(.085,8,6),e,[d*.115,1.545-Math.abs(d)*.03,.25]))}!n&&!s&&!a&&l.push(G(c(.16,12,10),e,[.12,1.6,.1],[0,0,0],[1.4,.8,1]));for(let u of[1,-1])a||l.push(G(c(.035,8,8),"#2a0f2e",[u*.12,1.32,.315])),l.push(G(c(.05,8,6),"#ff8fa8",[u*.2,1.22,.265],[0,0,0],[1,.7,.4])),r&&l.push(G(new zt(.085,.013,6,18),"#2a1a20",[u*.115,1.325,.335],[0,u*.25,0])),a&&l.push(G(new Ft(.2,.11,.05),"#050308",[u*.115,1.34,.32],[0,u*.2,0]));r&&l.push(G(new Ft(.07,.014,.014),"#2a1a20",[0,1.335,.355]));let h=new me(et(l),_t({roughness:.6}));h.castShadow=h.receiveShadow=!0,o.add(h);let f=new me(new zt(.06,.014,6,12,Math.PI),new Rt({color:"#7a2436"}));return f.position.set(0,1.2,.322),f.rotation.z=Math.PI,o.add(f),o.mood=u=>{f.rotation.z=u>0?Math.PI:0,f.position.y=u>0?1.2:1.15,f.scale.set(.7+.5*Math.abs(u),.3+.9*Math.abs(u),1)},o.arms=[1,-1].map(u=>{let d=new at,p=new me(et([G(new Qt(.075,.36,4,10),i,[0,-.2,0]),G(c(.085,10,8),t,[0,-.45,0])]),h.material);return p.castShadow=!0,d.add(p),d.position.set(u*.27,.86,.02),d.s=u,o.add(d),d}),o.pose=(u,d)=>{o.arms[0].rotation.z=u,o.arms[1].rotation.z=-d},o}function tn(i,e,t,n=999,{st:s=.1,d:r=1.3,out:a=1,fx:o="pop",y:l=0}={}){let c=e>t&&e<n+1.6;i.visible=c,c&&i.letters.forEach((h,f)=>{let u=W(e,t+f*s,t+r+f*s),d=j.in3(W(e,n+f*s*.4,n+1+f*s*.4)),p=1,_=0,m=0,g=0,v=0,T=0;if(o==="pop")p=j.elastic(u),v=(1-p)*(f%2?.7:-.7);else if(o==="flip")p=j.back(u,1.8),m=(1-p)*1.7,_=(1-p)*-1.2;else if(o==="slam"){p=u>0?1:0;let S=j.in3(Ye(u*2.6));T=(1-S)*9,p=u>0?1:.001,v=(1-S)*.4*(f%2?1:-1)}else o==="drop"&&(p=u>0?1:.001,_=(1-j.bounce(u))*9);h.visible=u>0&&d<1,h.scale.setScalar(Math.max(.001,p)),h.position.set(h.home.x,h.home.y+_+l+d*a*7+(1-d)*Math.sin(e*1.6+f*.6)*.02,T),h.rotation.set(m,g,v+d*(f%2?.9:-.9))})}function pn(i,e,t,n=999,s=1){let r=j.back(W(e,t,t+.8),1.6)*(1-j.in2(W(e,n,n+.6)));i.visible=r>.001,i.scale.setScalar(Math.max(.001,r*s))}var Sp={cream:()=>[Pe("#fff4e6",{roughness:.4}),Pe("#b8456f")],gold:()=>[Pe("#ffc857",{roughness:.33}),Pe("#a04a1a")],rose:()=>[Pe("#ff3f7f",{roughness:.35}),Pe("#8a1040")],white:()=>[Pe("#ffffff",{roughness:.4}),Pe("#8a7ab8")],plum:()=>[Pe("#5a1a6a",{roughness:.4}),Pe("#2a0f3a")],teal:()=>[Pe("#1fc7b0",{roughness:.4}),Pe("#0b6a66")],orange:()=>[Pe("#ff7a2a",{roughness:.35}),Pe("#9a3208")],blue:()=>[Pe("#3f7bff",{roughness:.35}),Pe("#1a3490")],red:()=>[Pe("#f0283c",{roughness:.35}),Pe("#7a0c1c")]};function nn(i,e,t="cream",n={}){let[s,r]=Sp[t]();return en(i,{width:e,depth:.3,mat:s,side:r,...n})}function Kn(i,e,t="cream"){let n=new at,[s,r]=Sp[t](),a=[];for(let l=0;l<i;l++)a.push(Array.from({length:10},(c,h)=>{let f=en(String(h),{size:e,depth:.3,mat:s,side:r});return f.visible=!1,n.add(f),f}));let o=null;return n.set=l=>{if(l===o)return;o=l;let c=String(l);a.flat().forEach(d=>d.visible=!1);let h=[...c].map((d,p)=>a[p][+d]),u=-(h.reduce((d,p)=>d+p.w,0)*.98)/2;h.forEach(d=>{d.visible=!0,d.position.x=u+d.w/2,u+=d.w*.98})},n}function An(i,e=4,t=""){if(!i)return null;let n=i.height/i.width,s=e*n,r=e*.06,a=t?e*.2:e*.14,o=new at,l=new qt,c=e/2+r,h=-s/2-a,f=s/2+r,u=.12;l.moveTo(-c+u,h),l.lineTo(c-u,h),l.quadraticCurveTo(c,h,c,h+u),l.lineTo(c,f-u),l.quadraticCurveTo(c,f,c-u,f),l.lineTo(-c+u,f),l.quadraticCurveTo(-c,f,-c,f-u),l.lineTo(-c,h+u),l.quadraticCurveTo(-c,h,-c+u,h);let d=new me(new dn(l,{depth:.06,bevelEnabled:!1}),Pe("#fffaf2",{roughness:.7}));d.castShadow=!0,o.add(d);let p=new Dn(i);p.colorSpace=Tn,p.anisotropy=8,p.needsUpdate=!0;let _=new me(new Mt(e,s),new Xt({map:p}));if(_.position.z=.075,o.add(_),t){let m=Nt(t,{width:Math.min(e*.95,t.length*e*.062),color:"#3a1440",weight:900,font:"Fraunces"});m.position.set(0,-s/2-a*.5,.08),o.add(m)}return o.h=s+r+a,o}function ui(i,e,t,n,s,r,a,o=0,l=1,c=1){if(!i)return;let h=j.back(W(e,t,t+1.2),1.3),f=j.in3(W(e,n,n+1));i.visible=e>t&&f<1,i.position.set(ae(c*12,s,h)+f*-c*13,ae(r-5,r,h)+f*4,a),i.rotation.set(0,(1-h)*c*1.4-f*c,o+(1-h)*c*.8),i.scale.setScalar(l)}function Za(i,e,t="#fff4e6",n="#2a0f2e",s=1){i=[].concat(i);let r=e*(.2+.21*i.length*Math.min(1,11/Math.max(...i.map(p=>p.length)))*1.25),a=Math.min(r*.45,.9),o=e/2,l=r/2,c=new qt;c.moveTo(-o+a,-l),s>0?(c.lineTo(o-a-1.5,-l),c.lineTo(o-a*.4,-l-1.05),c.lineTo(o-a-.2,-l)):(c.lineTo(-o+a+.2,-l),c.lineTo(-o+a*.4,-l-1.05),c.lineTo(-o+a+1.5,-l)),c.lineTo(o-a,-l),c.quadraticCurveTo(o,-l,o,-l+a),c.lineTo(o,l-a),c.quadraticCurveTo(o,l,o-a,l),c.lineTo(-o+a,l),c.quadraticCurveTo(-o,l,-o,l-a),c.lineTo(-o,-l+a),c.quadraticCurveTo(-o,-l,-o+a,-l);let h=new at,f=new me(new dn(c,{depth:.35,bevelEnabled:!0,bevelSize:.09,bevelThickness:.09,bevelSegments:4,curveSegments:10}),Pe(t,{roughness:.5}));f.castShadow=f.receiveShadow=!0,h.add(f);let u=Nt(i,{width:e*.86,color:n,weight:900,font:"Fraunces",lh:1.12}),d=Math.min(1,r*.86/u.h);return u.scale.setScalar(d),u.position.z=.47,h.add(u),h.tip=new Me(s*(o-a*.4),-l-1.05),h}function Ja(i,e,t,n,s,r,a=0){let o=j.elastic(W(e,t,t+1.6))*(1-j.in3(W(e,n,n+.6)));i.visible=o>.001;let l=Math.max(.001,o);i.scale.setScalar(l),i.position.set(s-i.tip.x*l,r-i.tip.y*l,a),i.rotation.z=(1-o)*.4}var Ss=()=>Ya({body:"#2f4fb8",hair:"#2a1a14",curly:!0}),Es=()=>Ya({body:"#ff5f97",hair:"#4a2a1c",long:!0,glasses:!0}),Ep=()=>Ya({body:"#2fae7a",hair:"#8a5a2a"}),Tp=()=>Ya({body:"#1a1424",hair:"#1a1424",shades:!0,skin:"#d9a070"});function Lp(i,e,t=.25,n="#30063a"){let s=new me(new Mt(70,70),new Di({color:n,opacity:t}));return s.position.z=e,s.receiveShadow=!0,i.add(s),s}function wp(i,e=3){let t=pt(e),n=new Mt(.24,.14),s=new Jn(n,new Xt({side:wt}),i);s.frustumCulled=!1;let r=["#ff5f97","#ffc857","#6fd8ff","#c9a7ff","#fff4e6","#5fe0a0"].map(l=>new $e(l)),a=Array.from({length:i},(l,c)=>(s.setColorAt(c,r[c%6]),[(t()-.5)*13,(t()-.5)*7,t(),t()*6.28,t()*.35])),o=new Wt;return s.run=(l,c=0,h=-3,f=2)=>{if(s.visible=l>0&&l<7,!!s.visible){for(let u=0;u<i;u++){let d=a[u],p=Math.max(0,l-d[4]),_=1-Math.exp(-p*2.2);o.position.set(c+d[0]*_*1.05+Math.sin(p*3+d[3])*.35,h+(9+d[2]*9)*_-p*p*.55-p*1.1,f+d[1]*_*.7),o.rotation.set(p*5+d[3],p*4*d[2],d[3]),o.scale.setScalar(p>0?1:0),o.updateMatrix(),s.setMatrixAt(u,o.matrix)}s.instanceMatrix.needsUpdate=!0}},s}function bp(i){let e=new Lt,t=new ft(40,1,.1,200),n={scene:e,cam:t,target:new D},s=Bt(e,"#1a0b3a","#5a1470","#ff4f9a",.25,[.5,.42],.5),r=Ot(e,{hemi:.7,sky:"#c9a7ff",ground:"#ff5f97",dir:1.5,color:"#ffe6c8",pos:[4,14,9],size:11}),a=new Wi("#ff5f97",0,40,1.2),o=new Wi("#4fd8ff",0,40,1.2);a.position.set(-7,5,3),o.position.set(7,5,3),e.add(a,o);let l=new at;e.add(l);let c=new me(new mt(4.6,4.6,.22,96),Pe("#140a18",{roughness:.35}));c.position.y=-.11,c.receiveShadow=!0,l.add(c);let h=new me(new gi(4.6,96),new kt({uniforms:{an:{value:0},e:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float an,e;void main(){float r=length(p),a=atan(p.y,p.x);float g=.5+.5*sin(r*95.);g*=smoothstep(4.6,4.5,r);float band=smoothstep(.02,.05,abs(fract(r*.83)-.5));
    vec3 c=mix(vec3(.018,.008,.026),vec3(.04,.022,.055),g*band);float w=a+an;float h=pow(abs(cos(w+.5)),26.)+.6*pow(abs(cos(w-.75)),40.);
    vec3 rb=.5+.5*cos(6.283*(r*.35+vec3(0.,.33,.67)+w*.5));c+=h*(.35+.65*g)*band*mix(vec3(.75,.7,.9),rb,.55)*.55*smoothstep(1.4,1.7,r);
    c+=vec3(1.,.25,.55)*e*.35*exp(-pow((r-1.6-e*3.)*1.6,2.));
    gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));h.rotation.x=-Math.PI/2,h.position.y=.012,l.add(h);let f=new me(new gi(4.6,64),new Di({opacity:.5}));f.rotation.x=-Math.PI/2,f.position.y=.02,f.receiveShadow=!0,l.add(f);let[u,d]=Gt(512,512);d.fillStyle="#ff5f97",d.beginPath(),d.arc(256,256,256,0,7),d.fill(),d.fillStyle="#ffc857",d.beginPath(),d.arc(256,256,190,0,7),d.fill(),d.fillStyle="#ff5f97",d.beginPath(),d.arc(256,256,178,0,7),d.fill(),d.fillStyle="#fff4e6",d.font="900 40px Fraunces",d.textAlign="center";let p="CARA A \xB7 NUESTRO A\xD1O \xB7 CARA A \xB7 NUESTRO A\xD1O \xB7 ";for(let ee=0;ee<p.length;ee++)d.save(),d.translate(256,256),d.rotate(ee/p.length*6.283),d.font="800 27px Manrope",d.fillText(p[ee],0,-206),d.restore();d.fillStyle="#2a0f2e",d.beginPath(),d.arc(256,256,12,0,7),d.fill();let _=new me(new mt(1.5,1.5,.1,64),[Pe("#d13d74"),new Rt({map:jt(u),roughness:.6}),Pe("#d13d74")]);_.position.y=.05,_.receiveShadow=!0,l.add(_);let m=72,g=ci(new Ft(.26,1,.26).translate(0,.5,0),new Rt({roughness:.4,emissiveIntensity:.5}),m);e.add(g);let v=Ze("#ff5f97"),T=Ze("#ffc857"),S=Ze("#8f6bff");for(let ee=0;ee<m;ee++){let he=Math.abs(ee/m*2-1);g.setColorAt(ee,he<.5?v.clone().lerp(T,he*2):T.clone().lerp(S,he*2-1))}let b=new at;b.position.set(5.6,.6,-3.4);let M=Pe("#f3e6d8",{roughness:.25,metalness:.35}),x=new me(et([G(new mt(.5,.6,.7,24),"#ffc857",[0,-.2,0]),G(new Qt(.09,4.6,6,12),"#fff4e6",[-2.3,.25,0],[0,0,Math.PI/2]),G(new Ft(.7,.22,.36),"#ff5f97",[-4.8,.1,.05]),G(new jn(.05,.24,8),"#fff",[-5,-.1,.05],[Math.PI,0,0])]),_t({roughness:.3}));x.castShadow=!0,b.add(x),e.add(b);let y=Ss(),A=Es(),L=new at;L.add(y,A),e.add(L);let P=et([G(new Qt(.36,.8,4,10),"#fff",[0,.4,0]),G(new dt(.3,12,10),"#fff",[0,1.45,0]),G(new Qt(.09,.7,4,8),"#fff",[.42,1.35,0],[0,0,-.35]),G(new Qt(.09,.7,4,8),"#fff",[-.42,1.35,0],[0,0,.35])]),Q=150,R=pt(11),N=ci(P,_t({roughness:.8}),Q,!1);e.add(N);let O=["#2b1048","#3a1458","#24104a","#4a1560","#1d0d3c"].map(Ze),H=Array.from({length:Q},(ee,he)=>{let ye=ae(.02,Math.PI-.02,R()),J=6.6+R()*8;return N.setColorAt(he,O[R()*5|0]),{x:Math.cos(ye)*J*1.05,z:Math.sin(ye)*J*.86+.4,p:R(),h:.8+R()*.35,ry:R()}}),I=bn(60);e.add(I);for(let ee=0;ee<60;ee++)I.setC(ee,Ze(ee%3?"#fff4e6":"#ffd0e8"));let F=new jn(1.7,17,24,1,!0).translate(0,-8.5,0),z=["#ff5f97","#ffc857","#6fd8ff","#c9a7ff","#ff5f97","#ffc857"].map(ee=>{let he=new kt({transparent:!0,depthWrite:!1,side:wt,blending:_i,uniforms:{c:{value:Ze(ee)},o:{value:.3}},vertexShader:"varying float h;varying vec3 n,v;void main(){h=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:`varying float h;varying vec3 n,v;uniform vec3 c;uniform float o;void main(){float f=pow(abs(dot(n,v)),1.5);gl_FragColor=vec4(c,f*o*pow(h,1.4));
#include <colorspace_fragment>
}`}),ye=new me(F,he);return e.add(ye),ye});z.forEach((ee,he)=>ee.position.set((he-2.5)*2.5,12.2,-5));let U=en("Nuestra banda",{width:11.2,depth:.3,mat:Pe("#fff4e6",{roughness:.4}),side:Pe("#ff5f97")}),oe=en("sonora",{width:8.8,depth:.3,mat:Pe("#ffc857",{roughness:.35}),side:Pe("#c2571a")});U.position.set(0,10.2,-6),oe.position.set(0,7.3,-5.8),e.add(U,oe);let q=[["Mora",8.4,"blue","All\xED estuvimos",11.6,14.6],["Bad Bunny",11.2,"rose",["Tras mil vueltas para encontrar","entradas\u2026 y un d\xEDa libre"],15.2,19],["Melendi",11,"gold","El que me regalaste por mi cumple",19.6,23.2]].map(([ee,he,ye,J,Y,re])=>{let le=new at;le.position.set(0,8.9,-5.6);let Ae=nn(ee,he,ye,{depth:.36});le.add(Ae);let Te=Nt(J,{width:Array.isArray(J)?10.4:Math.min(9.8,J.length*.42),color:"#fff4e6",weight:800});return Te.position.set(0,Array.isArray(J)?-2.7:-2.25,.4),Te.renderOrder=9,le.add(Te),e.add(le),{q:Ae,L:Te,a:Y,z:re}}),Ee=[[An(i.foto.mora,4.6),12.2,14.6,-1],[An(i.foto.badbunny,4.9),15.9,19,1],[An(i.foto.badbunny2,3.9),16.6,19.1,-1],[An(i.foto.melendi,4.6),20.3,23.2,1]];Ee.forEach(ee=>ee[0]&&e.add(ee[0]));let B=[["#4f7bff","#8f6bff"],["#ff3f8f","#ffc857"],["#ff9a3d","#5fe0a0"]].map(ee=>ee.map(Ze)),K=[Ze("#ff5f97"),Ze("#4fd8ff")],te=["#ff5f97","#ffc857","#6fd8ff","#c9a7ff","#ff5f97","#ffc857"].map(Ze),ie=Ms(9,i.wing,{irid:.6,lum:1.2,detail:5});e.add(ie);let ne=qa([[-1,0,17,.01],[0,0,16,.01],[2.5,0,15,.6],[6,-3,8.5,13],[8,.6,5,17],[13,3.4,5.2,16.4],[17.5,-3,5.6,16.6],[22,2.6,5,17],[24.6,1.6,8,15],[26.6,.3,17.5,2]]),pe=qa([[-1,0,0,0],[3,0,0,0],[6,0,1.5,0],[8,0,3.4,0],[23.5,0,3.3,0],[26.6,0,.5,0]]);return n.frame=ee=>Ht(t,17,ee,11.5,16),n.update=ee=>{let he=ee*gt,ye=i.mb,J=ee>=2?1:0,Y=ne(ee),re=pe(ee);t.position.set(...Y),n.target.set(...re);let le=j.io(W(ee,-1,2))*0+Math.max(0,ee)*.42;l.rotation.y=-le,h.material.uniforms.an.value=-le,h.material.uniforms.e.value=J*Kt(i.mb,3.5);let Ae=ae(-.95,-.42,j.io(W(ee,.4,1.7)))-.12*W(ee,2,16);b.rotation.set(0,Ae,ae(.12,0,j.bounce(W(ee,1.5,2))));for(let Z=0;Z<m;Z++){let Le=Z/m*6.283+he*.12,de=Math.abs(Z/m*2-1),ze=J*i.spec(de*15.9),Fe=.08+ze*3.1*(.55+.45*W(ee,2,4))*(1-.62*Ye(Math.sin(Le)*1.6)*W(ee,5,7));yi(g,Z,Math.cos(Le)*5.35,-.1,Math.sin(Le)*5.35,0,-Le,0,1,Math.max(.05,Fe),1)}g.instanceMatrix.needsUpdate=!0;let Te=Math.abs(Math.sin(ye*Math.PI)),Ue=j.back(W(ee,2.6,3.6)),fe=he*1.5;L.rotation.y=fe*.8,L.position.y=.1,[y,A].forEach((Z,Le)=>{let de=Le?1:-1;Z.position.set(de*.62,J*Te*.42*(Le?1:.8),0),Z.rotation.set(0,de*-.9+(ee>8?Math.sin(ye*Math.PI)*.5:0),Math.sin(ye*Math.PI+Le)*.16);let ze=1-(1-Te)*.12*J;Z.scale.set(Ue*(2-ze)*1.12||.001,Ue*ze*1.12||.001,Ue*(2-ze)*1.12||.001);let Fe=ee>7.5?2.7+Math.sin(ye*Math.PI*2+Le)*.35:.7+Te*.8;Z.pose(Fe,ee>7.5?2.7-Math.sin(ye*Math.PI*2+Le)*.35:.5+Te)});let Qe=j.back(W(ee,5.5,7.6),1.2);for(let Z=0;Z<Q;Z++){let Le=H[Z],de=Math.abs(Math.sin((ye+Le.p*.22)*Math.PI))*(.45+Le.p*.75);yi(N,Z,Le.x,-3.2+ae(-6,0,Qe)+de,Le.z,0,Le.ry-.5,Math.sin(ye*Math.PI+Le.p*6)*.13,ee<5?.001:Le.h)}N.instanceMatrix.needsUpdate=!0;for(let Z=0;Z<60;Z++){let Le=H[Z*2],de=Math.abs(Math.sin((ye+Le.p*.22)*Math.PI))*(.45+Le.p*.75);I.setP(Z,Le.x+.55*Le.h,-3.2+ae(-6,0,Qe)+de+1.95*Le.h,Le.z,W(ee,8,9)*(.75+.35*Math.sin(he*7+Z*2)))}I.flush();let be=W(ee,7.6,8.1);z.forEach((Z,Le)=>{Z.rotation.set(-.12+Math.sin(ye*.785+Le)*.18,0,Math.sin(ye*Math.PI/4+Le*1.05)*.55),Z.material.uniforms.o.value=be*(.42+.55*Kt(ye+Le*.5,3))}),a.intensity=(be*45+18*J)*(.35+Kt(i.mb,3)),o.intensity=(be*45+10*J)*(.35+Kt(ye+.5,3)),r.d.intensity=ae(1.9,1.1,be),[[U,8],[oe,9]].forEach(([Z,Le])=>Z.letters.forEach((de,ze)=>{let Fe=j.back(W(ee,Le+ze*.07,Le+.9+ze*.07),2.2)*(1-j.in3(W(ee,10.4+ze*.02,11.2+ze*.02)));de.position.set(de.home.x,de.home.y+(1-Fe)*4+.1*Kt(ye+ze*.08,4),de.home.z),de.rotation.x=(1-Fe)*1.6,de.scale.setScalar(Math.max(.001,Fe)),de.visible=ee>Le-.05})),ie.u.t.value=he+i.idle;for(let Z=0;Z<9;Z++){let Le=he*(.7+Z*.05)+Z*.7,de=2.6+Z%3*1.3,ze=j.back(W(ee,3+Z*.2,4.4+Z*.2));yi(ie,Z,Math.cos(Le)*de,2+Math.sin(he*1.8+Z)*.8+Z%4*.55,Math.sin(Le)*de,-1,0,-Le,.62*Math.max(.001,ze))}ie.touch(),s.ga.value=.22+.4*Kt(i.mb,3)*(J*.5+be*.5),n.shake=be*.03*Kt(ye,6);let qe=-1;q.forEach((Z,Le)=>{tn(Z.q,ee,Z.a,Z.z,{st:.08,fx:"slam",d:1}),pn(Z.L,ee,Z.a+.9,Z.z-.1),ee>Z.a-.2&&(qe=Le)});let V=qe<0?0:W(ee,q[qe].a-.2,q[qe].a+.5)*(1-W(ee,23.4,24.4)),st=qe<0?K:B[qe];a.color.copy(K[0]).lerp(st[0],V),o.color.copy(K[1]).lerp(st[1],V),z.forEach((Z,Le)=>Z.material.uniforms.c.value.copy(te[Le]).lerp(st[Le%2],V)),Ee.forEach(([Z,Le,de,ze],Fe)=>ui(Z,ee,Le,de,ze*(Fe===2?2.7:2.6),Fe===2?.4:4.2-(Fe===1?1.4:0),Fe===2?6.2:2.5,ze*-.13,1,ze))},n}var Vt=(i,e,t)=>new Ft(i,e,t),ti=(i,e,t,n=12)=>new mt(i,e,t,n),$a=(i,e,t=8)=>new jn(i,e,t),Hr=(i,e=12,t=9)=>new dt(i,e,t),Lu=(i,e=1)=>new Cr(i,e),Tc=(i,e,t)=>{let n=new qt;return n.moveTo(-i/2,0),n.lineTo(i/2,0),n.lineTo(0,e),n.closePath(),new dn(n,{depth:t,bevelEnabled:!1}).translate(0,0,-t/2)},Ap=(i,e)=>{let t=new qt;return t.moveTo(-i/2,0),t.lineTo(i/2,0),t.lineTo(i/2,e-i/2),t.absarc(0,e-i/2,i/2,0,Math.PI),t.closePath(),t},Ec=(i,e,t=.06)=>new dn(Ap(i,e),{depth:t,bevelEnabled:!1,curveSegments:10}),Rp=(i,e,t,n,s="#2f8f5b",r=0)=>{i.push(G(ti(.08,.1,.5),"#7a4a2a",[e,r+.2*n,t],[0,0,0],n));for(let a=0;a<3;a++)i.push(G($a(.55-a*.13,.7,7),s,[e,r+(.65+a*.38)*n,t],[0,a,0],n))};function Qg(){let i=[],e=pt(5),t=[[-2.5,1.1,0,1.1],[-1.5,1.6,-.6,1.2],[-.5,1.3,.2,1.1],[.6,1.9,-.7,1.2],[1.5,1.2,.1,1.1],[2.4,1.5,-.5,1],[-2,2.3,-1.4,1.1],[.1,2.8,-1.6,1.2],[1.7,2.4,-1.5,1.1]];for(let[r,a,o,l]of t){i.push(G(Vt(l,a,1),"#fffaf2",[r,a/2-.1,o])),i.push(G(Tc(l+.16,.34,1.16),"#e07a4a",[r,a-.1,o])),i.push(G(Ec(.26,.52),"#2a78d6",[r-.2,-.05,o+.5]));for(let c=0;c<2;c++)a>1.2+c*.6&&i.push(G(Vt(.2,.26,.05),"#2a78d6",[r+(c?-.2:.24),.75+c*.62,o+.51]))}i.push(G(Vt(.8,3.6,.8),"#fffaf2",[-.8,1.8,-1.9]),G($a(.62,.6,4),"#e07a4a",[-.8,3.9,-1.9],[0,.785,0]),G(Ec(.3,.6),"#3a2a4a",[-.8,2.7,-1.48]));let n=new dt(.7,16,8,0,6.3,1.57,1.57);i.push(G(n,"#ff5f5f",[1.2,.02,2.3],[0,.3,0],[1.1,.6,.45]),G(ti(.03,.03,1.5),"#7a4a2a",[1.2,.75,2.3]));let s=new qt;return s.moveTo(0,0),s.lineTo(.85,.05),s.lineTo(0,1.2),s.closePath(),i.push(G(new Ii(s),"#fff",[1.25,.22,2.3]),G(new Ii(s),"#fff",[1.25,.22,2.29],[0,Math.PI,0],[.6,.8,1])),i}function Pg(){let i=[];for(let[e,t,n,s]of[[-1.5,-1,2,4],[.9,-1.4,2.4,5],[2.7,-.6,1.4,2.8]])i.push(G($a(n,s,6),"#8391b5",[e,s/2-.3,t],[0,e,0])),i.push(G($a(n*.47,s*.46,6),"#ffffff",[e,s-.3-s*.215,t],[0,e,0]));i.push(G(Vt(1.3,.75,1),"#9a5a34",[-1.1,.3,1.3]),G(Tc(1.75,.75,1.35),"#ffffff",[-1.1,.62,1.3]),G(Vt(.28,.45,.05),"#ffd98a",[-1.1,.25,1.82]),G(Vt(.22,.22,.05),"#ffd98a",[-.72,.4,1.82]),G(Vt(.2,.5,.2),"#7a4a3a",[-.75,1.2,1.1]));for(let[e,t,n]of[[.4,1.2,.8],[1.3,1.5,1],[2.2,1.1,.75],[-2.5,1,.9],[-2,.4,.7]])Rp(i,e,t,n,"#e9f4ff");i.push(G(ti(.04,.04,2.4),"#4a4a6a",[-3,1.1,.8]),G(ti(.04,.04,3),"#4a4a6a",[3,1.4,.4]),G(ti(.018,.018,6.1),"#4a4a6a",[0,2.5,.6],[0,.065,Math.PI/2-.1]));for(let e of[-1.7,0,1.7])i.push(G(new Qt(.2,.16,4,10),e?"#ff5f97":"#ffc857",[e,2.08+e*.1,.6]),G(Vt(.03,.3,.03),"#4a4a6a",[e,2.38+e*.1,.6]));return i}function Ig(){let i=[],e=[["#ff9a76",-2.7,2.2],["#ffd08a",-1.75,2.8],["#ff7f8f",-.75,2.3],["#ffe3b0",1.2,2.6],["#ff9a76",2.2,2.1]];for(let[s,r,a]of e){i.push(G(Vt(.95,a,.9),s,[r,a/2,-1]),G(Vt(1.05,.12,1),"#fff4e6",[r,a,-1]));for(let o=0;o<Math.floor(a/.75);o++)for(let l of[-.22,.22])i.push(G(Ec(.22,.42),o?"#4a2a5a":"#2f7f8f",[r+l,.2+o*.75,-.54]))}i.push(G(Vt(.8,4.3,.8),"#d9694a",[.25,2.15,-1.9]),G(Vt(.95,.7,.95),"#fff4e6",[.25,4.5,-1.9]),G($a(.72,1.1,4),"#4fae8f",[.25,5.4,-1.9],[0,.785,0]),G(Hr(.09),"#ffc857",[.25,6,-1.9]));let t=new qt;t.moveTo(-1.7,0),t.quadraticCurveTo(0,1.75,1.7,0),t.lineTo(1.15,0),t.quadraticCurveTo(0,1.05,-1.15,0),t.closePath(),i.push(G(new dn(t,{depth:.6,bevelEnabled:!1,curveSegments:16}),"#fff4e6",[1.1,0,.1]));let n=new qt;return n.moveTo(-1.5,.75),n.quadraticCurveTo(-1.2,0,-.6,0),n.lineTo(.7,0),n.quadraticCurveTo(1.3,.05,1.55,.95),n.quadraticCurveTo(1.15,.32,.7,.28),n.lineTo(-.7,.28),n.quadraticCurveTo(-1.2,.32,-1.5,.75),i.push(G(new dn(n,{depth:.34,bevelEnabled:!1}),"#2a1230",[-.9,.02,1.7])),i.push(G(Vt(.5,.25,.3),"#ff5f97",[-.8,.38,1.87]),G(new Qt(.12,.4,4,8),"#fff",[.05,.6,1.87]),G(Hr(.13),"#f2c19b",[.05,1.02,1.87]),G(ti(.2,.2,.04),"#ffc857",[.05,1.13,1.87]),G(ti(.02,.02,2),"#7a4a2a",[.3,.75,1.95],[0,0,-.35])),i}function Dg(){let i=[];for(let[n,s,r]of[[-2.9,4.6,"#7f8fd6"],[-2.1,3.7,"#a6b2ee"],[2.2,4.2,"#8f9be0"],[3,3.4,"#b9c2f4"]]){i.push(G(Vt(.7,s,.7),r,[n,s/2,-1.7]));for(let a=0;a<s/.36-1;a++)i.push(G(Vt(.56,.09,.02),"#ffe9b0",[n,.3+a*.36,-1.34]))}let e="#f3dcc0",t=new qt;t.moveTo(-2.4,0),t.lineTo(2.4,0),t.lineTo(2.4,1.9),t.lineTo(-2.4,1.9),t.closePath();for(let[n,s,r]of[[0,.72,1.5],[-1.02,.62,1.35],[1.02,.62,1.35]]){let a=new xi,o=Ap(s,r).getPoints(10).map(l=>new Me(l.x+n,l.y+.01));a.setFromPoints(o),t.holes.push(a)}for(let n of[-1.92,1.92]){let s=new xi;s.setFromPoints([[-.22,.02],[.22,.02],[.22,1],[-.22,1]].map(r=>new Me(r[0]+n,r[1]))),t.holes.push(s)}i.push(G(new dn(t,{depth:.8,bevelEnabled:!1,curveSegments:10}),e,[0,0,-.2]),G(Vt(5,.16,1),"#fff0dc",[0,1.98,.2]),G(Vt(1.7,.6,.8),e,[0,2.35,.2]),G(Tc(1.95,.5,.9),"#fff0dc",[0,2.65,.2]));for(let n of[-2.3,-1.52,-.52,.52,1.52,2.3])i.push(G(ti(.08,.09,1.75,10),"#fff0dc",[n,.9,.66]));for(let n of[-2,-1.3,1.3,2])i.push(G(Hr(.13),"#fff0dc",[n,2.2,.4]));for(let n of[-1.6,-.9,.9,1.6])i.push(G(Lu(.3),["#ff5f97","#ffc857"][Math.abs(n)>1?0:1],[n,.12,1.5],[0,n,0],[1,.7,1]));return i}function Ng(){let i=[],e="#efc98a";i.push(G(Vt(3,1.5,1.2),e,[-.6,.75,-1]));for(let[n,s,r]of[[-2.1,.6,2.7],[.95,.65,3.2]]){i.push(G(ti(s,s*1.05,r,16),e,[n,r/2,-.9]));for(let a=0;a<8;a++)i.push(G(Vt(.2,.26,.2),e,[n+Math.cos(a*.785)*s*.88,r+.1,-.9+Math.sin(a*.785)*s*.88]))}for(let n=0;n<6;n++)i.push(G(Vt(.24,.26,.24),e,[-1.45+n*.36,1.62,-.5]));i.push(G(Ec(.5,.9),"#6a3a2a",[-.6,0,-.38]),G(ti(.025,.025,1.1),"#6a3a2a",[.95,3.8,-.9]),G(Vt(.6,.34,.03),"#ff5f97",[1.27,4.12,-.9]));let t=Tc(1.5,1.15,1.5);i.push(G(t,"#ff8a3d",[2.35,0,.7],[0,.35,0]),G(new Ii(new qt([[-.3,0],[.3,0],[0,.75]].map(n=>new Me(...n)))),"#4a1a2f",[2.61,.01,1.43],[0,.35,0])),i.push(G(new Qt(.52,1.05,6,14),"#fff4e6",[-1.9,.72,1.3],[0,0,Math.PI/2]),G(Vt(1.7,.14,1.07),"#1fb5a3",[-1.9,.6,1.3]),G(Vt(.42,.32,.05),"#7fd0ff",[-2.2,.88,1.8]),G(Vt(.3,.32,.05),"#7fd0ff",[-1.55,.88,1.8]),G(ti(.2,.2,.12,14),"#2a0f2e",[-1.9,.2,1.8],[Math.PI/2,0,0]));for(let[n,s,r]of[[-3,-.2,1.2],[3.1,-.5,1.35],[.5,.9,.8]])i.push(G(ti(.07,.11,1.4),"#8a5a34",[n,.65*r,s],[0,0,.08],r),G(Lu(.72,1),"#3fa66a",[n-.05,1.55*r,s],[0,n,0],[r,r*.6,r]));return i}function Ug(){let i=[],e="#c9a7ff";for(let[n,s]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let r=new fs([[1.35,0],[.85,1.2],[.5,2.4],[.24,3.8],[.07,5.4]].map(([a,o])=>new D(n*a,o,s*a)));i.push(G(new ai(r,20,.13,6),e))}i.push(G(Vt(2.1,.2,2.1),"#fff4e6",[0,1.15,0]),G(Vt(1.25,.17,1.25),"#fff4e6",[0,2.35,0]),G(Vt(.45,.2,.45),"#fff4e6",[0,4.6,0]),G(ti(.03,.07,1.1),e,[0,5.7,0]),G(Hr(.1),"#ffc857",[0,6.3,0]));for(let n=0;n<9;n++){let s=1.5+n*.36,r=ae(.75,.2,n/8);i.push(G(Vt(r*2,.05,.05),e,[0,s,r]),G(Vt(r*2,.05,.05),e,[0,s,-r]))}let t=new zt(.95,.07,6,16,Math.PI);i.push(G(t,"#fff4e6",[0,.1,1.2]),G(t,"#fff4e6",[0,.1,-1.2]));for(let[n,s]of[[-2.3,.4],[2.3,.6],[-2.8,-.6],[2.9,-.3]])i.push(G(ti(.06,.08,.6),"#7a4a2a",[n,.25,s]),G(Hr(.45),"#5fc98a",[n,.85,s]));return i}function Cp(i){let e=new Lt,t=new ft(34,1,.1,300),n={scene:e,cam:t,target:new D},s=Bt(e,"#58c4ff","#ffd3e2","#fff6c9",.6,[.72,.74],.3);Ot(e,{hemi:1.75,sky:"#ffffff",ground:"#e0a0c8",dir:2.7,pos:[7,12,12],size:10});let r=9,a=-12.2,o=new at;o.position.y=a,e.add(o);let l=6,c=Math.PI*2/l,h=pt(21),f=["#7fd18a","#d8e8fb","#8fd6a0","#f0d79a","#b9dc8a","#a6e0b0"].map(Ze),u=Ze("#2fa3e6"),d=Ze("#ffe3a8"),p=new Cr(r,18),_=p.attributes.position,m=new Float32Array(_.count*3),g=new D;for(let B=0;B<_.count;B+=3){let K=0,te=0,ie=0;for(let re=0;re<3;re++)K+=_.getX(B+re)/3,te+=_.getY(B+re)/3,ie+=_.getZ(B+re)/3;let ne=(Math.atan2(K,te)/c+l)%l,pe=Math.round(ne)%l,ee=ne-Math.round(ne),he=Math.sin(K*1.3+ie)*.35+Math.sin(te*1.7-ie*1.4)*.35,ye,J=pe===0?1.25:pe===2?1.15:pe===4?2.6:99;ie>J+he*.6?ye=ie<J+he*.6+.35?d:u:ye=f[pe].clone().lerp(f[(pe+(ee>0?1:l-1))%l],Ye((Math.abs(ee)-.36)*6)*.5),ye=ye.clone().multiplyScalar(.95+h()*.09);let Y=ye.b>ye.r*1.6?.985:1;for(let re=0;re<3;re++)m[(B+re)*3]=ye.r,m[(B+re)*3+1]=ye.g,m[(B+re)*3+2]=ye.b}p.setAttribute("color",new fn(m,3));let v=new me(p,_t({flatShading:!0,roughness:.8}));v.receiveShadow=!0,o.add(v);let T=["Cadaqu\xE9s","Andorra","Venezia","Madrid","Tamarit","Par\xEDs"],S=[Qg,Pg,Ig,Dg,Ng,Ug],b=_t({roughness:.7,side:wt}),M=["#ff5f97","#ffffff","#ffc857","#ff5f97","#ff8a3d","#c9a7ff"],x=["#8a1f55","#7f9fd0","#b0641c","#8a1f55","#9a3a12","#6a3fb0"],y=S.map((B,K)=>{let te=new at;te.rotation.z=-K*c,o.add(te);let ie=new at;ie.position.y=r-.22,te.add(ie);let ne=new me(et(B()),b);ne.castShadow=ne.receiveShadow=!0,ie.add(ne);let pe=en(T[K],{width:Math.min(6.5,T[K].length*1.02),depth:.3,mat:Pe(M[K],{roughness:.35}),side:Pe(x[K])});if(pe.position.set(0,7.6,.6),ie.add(pe),K===5){let ee=Nt("PR\xD3XIMO DESTINO",{width:4.4,color:"#fff",bg:"#6a3fb0",pad:50,ls:6});ee.position.set(0,9.1,.8),ie.add(ee),ie.l=ee}return{o:ie,m:ne,w:pe}}),A=et((()=>{let B=[];return Rp(B,0,0,1),B})()),L=ci(A,_t({roughness:.8}),46);o.add(L);let P=new Wt;for(let B=0;B<46;B++){let K=B%6,te=(K+.5+(h()-.5)*.42)*c,ie=-3+h()*4.2,ne=Math.sqrt(r*r-ie*ie);P.position.set(Math.sin(te)*ne,Math.cos(te)*ne,ie),P.quaternion.setFromUnitVectors(new D(0,1,0),P.position.clone().normalize()),P.scale.setScalar(.6+h()*.7),P.updateMatrix(),L.setMatrixAt(B,P.matrix)}let Q=et([[0,0,0,1],[.9,-.1,.1,.75],[-.9,-.12,0,.7],[.4,.45,0,.72],[-.35,.35,.1,.6]].map(B=>G(Lu(B[3],3),"#fff",B.slice(0,3)))),R=ci(Q,_t({roughness:1,emissive:"#ffffff",emissiveIntensity:.12}),12);R.castShadow=!1,e.add(R);let N=Array.from({length:12},(B,K)=>({x:h()*26,y:1.5+h()*8,z:K<3?4+h()*2:-7-h()*6,s:.55+h()*.7,v:.5+h()*.7})),O=new me(Hr(1.5,32,24),new Xt({color:"#fff2b0"}));O.position.set(4.6,8.4,-14),e.add(O);let H=Fn("#ffe08a",11,.55);H.position.copy(O.position),e.add(H);let I=new Jt,F=B=>B.flat();I.setAttribute("position",new ht(F([[1.2,0,0],[-1,.18,-.95],[-.75,0,-.08],[1.2,0,0],[-.75,0,.08],[-1,.18,.95],[1.2,0,0],[-.75,0,-.08],[-.9,-.42,0],[1.2,0,0],[-.9,-.42,0],[-.75,0,.08]]),3)),I.computeVertexNormals();let z=new me(I,new Rt({color:"#fff",side:wt,roughness:.7,flatShading:!0}));z.castShadow=!0,e.add(z);let U=46,oe=ci(new dt(.07,8,6),new Xt({color:"#fff"}),U,!1);e.add(oe);let q=B=>{let K=B*.62;return[Math.sin(K)*4.1+Math.sin(K*2.3)*.6,3.7+Math.sin(K*1.7+1)*1.5+Math.cos(K*.9)*.6,3.4+Math.cos(K)*2.6]};n.frame=B=>Ht(t,26,B,10,17);let Ee=B=>{let K=Ye((B-1)/2.3,-1,5),te=Math.floor(K),ie=K-te;return te+ae(ie,j.io(ie),.72)};return n.update=B=>{let K=B*gt,te=Ee(B);o.rotation.z=te*c+.03*Math.sin(K),o.rotation.x=.05,t.position.set(Math.sin(B*.3)*2.6,1.6+Math.sin(B*.23)*.8,26-j.io(W(B,12.2,14))*2),n.target.set(0,-.2,0),y.forEach((ee,he)=>{let ye=he-te,J=j.elastic(Ye(1.25-Math.max(0,ye)*2.1)*.999);ee.m.scale.set(1.02,Math.max(.02,ae(.12,1,J))*1.02,1.02);let Y=j.back(Ye((.55-Math.abs(ye))*3.4),1.8);ee.w.visible=Y>.01,ee.w.letters.forEach((re,le)=>{let Ae=j.back(Ye((.62-Math.abs(ye))*3.6-le*.12),2);re.scale.setScalar(Math.max(.001,Ae)),re.position.y=re.home.y+(1-Ae)*-.8+.05*Math.sin(K*4+le),re.rotation.y=(1-Ae)*1.5}),ee.o.l&&ee.o.l.scale.setScalar(Math.max(.001,j.back(W(B,12.6,13.4))))});for(let ee=0;ee<12;ee++){let he=N[ee],ye=((he.x-K*he.v*1.6)%26+26)%26-13;yi(R,ee,ye,he.z>0?he.y*.35-6.5:he.y,he.z,0,ee,0,he.s*(he.z>0?.6:1))}R.instanceMatrix.needsUpdate=!0;let ie=q(B),ne=q(B+.08),pe=j.in3(W(B,14.4,16.4));ie[0]=ae(ie[0],9,pe),ie[1]=ae(ie[1],-7,pe),ie[2]=ae(ie[2],15,pe),z.position.set(...ie),z.lookAt(ie[0]+(ne[0]-ie[0])*9,ie[1]+(ne[1]-ie[1])*9,ie[2]+(ne[2]-ie[2])*9),z.rotateY(-Math.PI/2),z.rotateX(Math.sin(K*2)*.35+(ne[0]-ie[0])*2.2),z.scale.setScalar(.95+pe*2.6);for(let ee=0;ee<U;ee++){let he=Math.floor(B*7)/7-ee/7-.12,ye=q(he);yi(oe,ee,ye[0],ye[1],ye[2],0,0,0,pe>.05?.001:Math.max(.001,(1-ee/U)*1.1))}oe.instanceMatrix.needsUpdate=!0,s.gp.value.set(.72,.74),H.scale.setScalar(11+Kt(i.mb)*1.2),n.shake=0},n}var Ka=new D;function Mi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ka.copy(e),Ka[n]=0,Ka.normalize();let c=.5*a/(a+o),h=1-Ka.angleTo(i)/l;return Math.sign(Ka[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Pn=class i extends Ft{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,_=new D,m=.5/a;for(let g=0,v=0;g<f.length;g+=3,v+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:_.set(1,0,0),d[v+0]=Mi(_,c,"z","y",r,n),d[v+1]=1-Mi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[v+0]=1-Mi(_,c,"z","y",r,n),d[v+1]=1-Mi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[v+0]=1-Mi(_,c,"x","z",r,e),d[v+1]=Mi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-Mi(_,c,"x","z",r,e),d[v+1]=1-Mi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-Mi(_,c,"x","y",r,e),d[v+1]=1-Mi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[v+0]=Mi(_,c,"x","y",r,e),d[v+1]=1-Mi(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Xn=(i,e,t,n=24)=>new mt(i,e,t,n),zr=(i,e=20,t=14)=>new dt(i,e,t),ja=(i,e,t,n=.12)=>new Pn(i,e,t,3,n),eo=[()=>{let i=[G(ja(1.55,.62,.85,.28),"#fffaf0",[0,-.2,0]),G(ja(1.75,.32,.95,.15),"#ff8a5c",[0,.2,0],[0,0,0])];for(let e=0;e<4;e++)i.push(G(ja(.07,.335,.97,.03),"#ffd2b8",[-.55+e*.36,.205,0],[0,.35,0]));return et(i)},()=>{let i=[G(Xn(.74,.74,.86,28),"#1c2a24"),G(Xn(.64,.64,.9,28),"#fffaf0"),G(Xn(.3,.3,.93,18),"#ff7a59",[.06,0,.04]),G(Xn(.14,.14,.94,12),"#7fc96a",[-.2,0,-.16])];return et(i)},()=>{let i=[G(zr(.92,28,16).clone().scale(1,1,1),"#e9a04a",[0,.12,0],[0,0,0],[1,.62,1]),G(Xn(.98,.98,.16,26),"#7fc95a",[0,-.02,0]),G(ja(1.55,.09,1.55,.04),"#ffd23f",[0,-.14,0],[0,.5,0]),G(Xn(.93,.93,.26,26),"#6a3520",[0,-.28,0]),G(Xn(.95,.95,.08,26),"#ff5a4a",[0,-.44,0]),G(Xn(.92,.8,.26,26),"#e9a04a",[0,-.6,0])],e=pt(2);for(let t=0;t<22;t++){let n=e()*6.28,s=Math.sqrt(e())*.68;i.push(G(zr(.045,6,5),"#fff2d0",[Math.cos(n)*s,.12+.57*Math.sqrt(1-s*s/.85),Math.sin(n)*s],[0,n,0],[1.4,.7,.8]))}return et(i)},()=>{let i=new qt;i.moveTo(0,-1),i.lineTo(.62,.55),i.quadraticCurveTo(0,.82,-.62,.55),i.closePath();let e=new dn(i,{depth:.12,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),t=[G(e,"#ffcf5a",[0,0,-.06]),G(new Qt(.14,1.08,6,12),"#d98a3a",[0,.68,0],[0,0,Math.PI/2])];for(let[n,s]of[[-.2,.3],[.22,.22],[.02,-.18],[0,-.58]])t.push(G(Xn(.15,.15,.06,16),"#d6402f",[n,s,.12],[Math.PI/2,0,0]));for(let[n,s]of[[.05,.12],[-.12,-.02],[.12,-.38]])t.push(G(zr(.06,8,6),"#3f9a4f",[n,s,.12],[0,0,n*9],[1.6,.8,.5]));return et(t)},()=>{let i=new Qt(.44,.72,10,22),e=i.attributes.position,t=pt(9);for(let n=0;n<e.count;n++){let s=1+Math.sin(e.getX(n)*23+e.getY(n)*17)*.025+Math.sin(e.getZ(n)*29+e.getY(n)*31)*.025;e.setXYZ(n,e.getX(n)*s,e.getY(n),e.getZ(n)*s)}return i.computeVertexNormals(),et([G(i,"#d18a34",[0,0,0],[0,0,Math.PI/2])])},()=>{let i=[G(new zt(.58,.33,16,32),"#e0a05a",[0,0,-.03]),G(new zt(.58,.325,16,32),"#ff7fb0",[0,0,.05],[0,0,0],[1.01,1.01,.95])],e=pt(4),t=["#fff","#ffc857","#6fd8ff","#5a1a6a"];for(let n=0;n<40;n++){let s=e()*6.28,r=(e()-.5)*1.7,a=.58+Math.sin(r)*.3;i.push(G(new Qt(.02,.07,2,5),t[n%4],[Math.cos(s)*a,Math.sin(s)*a,.05+Math.cos(r)*.31],[e()*3,0,e()*3]))}return et(i)},()=>{let i=[G(new jn(.42,1.15,20),"#e0a05a",[0,-.42,0],[Math.PI,0,0]),G(zr(.46),"#fff0dc",[0,.28,0]),G(zr(.38),"#ff8fb8",[0,.72,0],[0,0,0],[1,.9,1]),G(zr(.1),"#e0263f",[0,1.06,0])];return et(i)},()=>{let i=[G(Xn(.86,.86,.36,36),"#f4b83c"),G(Xn(.8,.8,.385,36),"#ffd36a")],e=pt(8);for(let t=0;t<9;t++){let n=e()*6.28,s=Math.sqrt(e())*.62;i.push(G(Xn(.13,.13,.4,10),"#c98524",[Math.cos(n)*s,0,Math.sin(n)*s],[0,0,0],[1,1,.7]))}return et(i)},()=>{let i=[],e=pt(6),t=new qt;t.moveTo(-.45,-.85),t.lineTo(.45,-.85),t.lineTo(.62,.3),t.quadraticCurveTo(0,.02,-.62,.3),t.closePath();let n=new dn(t,{depth:.5,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});i.push(G(n,"#e8232f",[0,0,-.25]));for(let s=0;s<20;s++)i.push(G(ja(.12,.95+e()*.35,.12,.02),s%3?"#ffd24a":"#ffc02e",[-.45+s%7*.15,.32+e()*.12,-.17+s%3*.17],[(e()-.5)*.25,0,(e()-.5)*.3]));return et(i)},()=>{let i=new dt(.7,18,14),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=1+Math.sin(e.getX(t)*11+e.getY(t)*9)*.05+Math.sin(e.getZ(t)*17)*.04;e.setXYZ(t,e.getX(t)*n*1.15,e.getY(t)*n*.8,e.getZ(t)*n*.5)}return i.computeVertexNormals(),et([G(i,"#d9962e")])},()=>et([G(Xn(.5,.38,1.35,26),"#e8232f",[0,-.1,0]),G(Xn(.505,.46,.35,26),"#ffffff",[0,.05,0]),G(Xn(.55,.55,.1,26),"#f4f0f6",[0,.62,0]),G(Xn(.05,.05,.9,10),"#ffc857",[.1,1,0],[0,0,-.18])])];var wc=18,wu=i=>4+i*.31,Lc=60,Ts=62,Ls=-7.6,Qp=4.75,Pp=1.5;function Fg(i){let e=Math.ceil(19.4*gt*Lc),t=new Float32Array(e*Ts*7),n=[];for(let c=0;c<Ts;c++){let h=c/Ts,f=i()-.5,u=c<wc;n.push({t0:(u?wu(c):11.2+(c-wc)*.085)*gt,x:f*.9,y:Ls+1.9,z:(i()-.5)*.8,vx:f*(7+9*i()),vy:17+i()*9.5,vz:(i()-.5)*3,r:u?.84:.6+i()*.16,q:new an().setFromEuler(new vn(i()*6,i()*6,i()*6)),w:new D(i()-.5,i()-.5,i()-.5).multiplyScalar(14),k:u?2:8+c%3})}let s=4,r=1/Lc/s,a=new an,o=new D,l=16.5*gt;for(let c=0;c<e;c++){let h=c/Lc;for(let f=0;f<s;f++){let u=h+f*r,d=u>l;for(let p of n)u<p.t0||(p.vy+=(d?34+p.r*22:-26)*r,p.vx*=1-.25*r,p.vz*=1-.25*r,p.x+=p.vx*r,p.y+=p.vy*r,p.z+=p.vz*r,p.on=0);for(let p=0;p<Ts;p++){let _=n[p];if(!(u<_.t0+.62))for(let m=p+1;m<Ts;m++){let g=n[m];if(u<g.t0+.62)continue;let v=g.x-_.x,T=g.y-_.y,S=g.z-_.z,b=(_.r+g.r)*.93,M=v*v+T*T+S*S;if(M<b*b&&M>1e-6){let x=Math.sqrt(M),y=[v/x,T/x,S/x],A=(b-x)*.42;_.x-=y[0]*A,_.y-=y[1]*A,_.z-=y[2]*A,g.x+=y[0]*A,g.y+=y[1]*A,g.z+=y[2]*A;let L=(g.vx-_.vx)*y[0]+(g.vy-_.vy)*y[1]+(g.vz-_.vz)*y[2];if(L<0){let Q=-(L<-2?1.28:1)*L*.5;_.vx-=Q*y[0],_.vy-=Q*y[1],_.vz-=Q*y[2],g.vx+=Q*y[0],g.vy+=Q*y[1],g.vz+=Q*y[2]}let P=1-2.2*r;_.vx*=P,_.vz*=P,g.vx*=P,g.vz*=P,_.on=g.on=1}}}for(let p of n){if(u<p.t0)continue;if(!d&&p.y<Ls+p.r&&(p.y=Ls+p.r,p.vy<0&&(p.vy*=p.vy<-2?-.42:0),p.vx*=1-3*r,p.vz*=1-3*r,p.on=1),Math.abs(p.x)>Qp-p.r&&(p.x=Math.sign(p.x)*(Qp-p.r),p.vx*=-.5),Math.abs(p.z)>Pp&&(p.z=Math.sign(p.z)*Pp,p.vz*=-.4),p.on){let m=Math.min(1,16*r);p.w.x+=(p.vz/p.r-p.w.x)*m,p.w.z+=(-p.vx/p.r-p.w.z)*m,p.w.y*=1-m}let _=p.w.length();_>.02&&(a.setFromAxisAngle(o.copy(p.w).divideScalar(_),_*r),p.q.premultiply(a))}}n.forEach((f,u)=>{let d=(c*Ts+u)*7;t[d]=f.x,t[d+1]=f.y,t[d+2]=f.z,t[d+3]=f.q.x,t[d+4]=f.q.y,t[d+5]=f.q.z,t[d+6]=f.q.w})}return{P:t,B:n,T:e}}function Ip(i){let e=new Lt,t=new ft(34,1,.1,200),n={scene:e,cam:t,target:new D},s=Bt(e,"#ffcf4a","#ff9a3d","#fff0b0",.5,[.5,.4],.5);Ot(e,{hemi:1.4,sky:"#fff8e6",ground:"#ff9a5a",dir:2.6,pos:[-6,14,13],size:11});let r=new me(new Mt(60,60),new Di({color:"#8a3a00",opacity:.24}));r.position.z=-3.4,r.receiveShadow=!0,e.add(r);let a=new me(new Mt(60,20),Pe("#ff8a3d",{roughness:.8}));a.rotation.x=-Math.PI/2,a.position.set(0,Ls,6),a.receiveShadow=!0,e.add(a);let o=new Rt({color:"#f2ecff",metalness:1,roughness:.16,envMapIntensity:1.5});e.environment=i.env,e.environmentIntensity=.3;let l=new me(new Nn([[0,0],[2.2,0],[2.5,.1],[3.5,.42],[3.55,.5],[3.4,.5],[2.4,.2],[0,.16]].map(I=>new Me(...I)),64),Pe("#efe4e8",{roughness:.3}));l.position.y=Ls,l.castShadow=l.receiveShadow=!0,e.add(l);let c=new at,h=new me(new dt(2.7,48,24,0,6.2832,0,Math.PI/2),o);h.castShadow=!0,h.scale.y=.95,o.side=wt;let f=new me(new zt(2.72,.12,12,64),o);f.rotation.x=Math.PI/2;let u=new me(new dt(.34,20,14),Pe("#ffc857",{metalness:1,roughness:.2,envMapIntensity:1.6}));u.position.y=2.85,c.add(h,f,u),e.add(c);let d=Fg(pt(31)),p=eo.map((I,F)=>{let z=d.B.map((oe,q)=>oe.k===F?q:-1).filter(oe=>oe>=0),U=ci(I(),_t({roughness:F===5||F===0||F===10?.3:.6}),z.length);return e.add(U),{m:U,idx:z}}),_=Kn(2,3.6,"rose"),m=nn("hamburguesitas",7.6,"plum"),g=nn("Hoy",2.9,"rose"),v=nn("cenamos\u2026",6,"plum");g.position.set(0,.1,0),v.position.set(0,-1.65,0),e.add(g,v),_.position.set(0,4.9,4.6),m.position.set(0,2.75,5);let T=nn("McDonald\u2019s",7.4,"red"),S=Nt(["despu\xE9s del curro,","m\xE1s veces de las que confesamos"],{width:7.3,color:"#5a120a"});T.position.set(0,4.9,5),S.position.set(0,3.2,5.2),e.add(_,m,T,S);let b=An(i.foto.hamburguesa,5),M=An(i.foto.mcdonalds,4.6);[b,M].forEach(I=>I&&e.add(I));let x=bn(90,{additive:!1}),y=pt(4),A=Array.from({length:90},()=>[y()*6.28,2+y()*9,y(),y()]);for(let I=0;I<90;I++)x.setC(I,Ze(I%2?"#fff":"#fff0c0"));e.add(x),n.frame=I=>Ht(t,24,I,10,17.4);let L=Ze("#ffd84a"),P=Ze("#ffb21f"),Q=new an,R=new an,N=new Tt,O=new D,H=new D;return n.update=I=>{let F=Math.max(0,I*gt),z=j.io(W(I,0,3.2));t.position.set(Math.sin(I*.3)*1.8,ae(-3.2,.6,j.io(W(I,3.7,5.2))),ae(17,24,j.io(W(I,3.6,5)))),n.target.set(0,ae(-5.4,-.4,j.io(W(I,3.6,5))),0);let U=I<4?Math.exp(-(I%1)*5)*(I>=1?1:0)*Math.min(3,Math.floor(I))/3:0,oe=Math.floor(I)%2?1:-1,q=(I-4)*gt;q<0?(c.position.set(0,Ls+.42+Math.abs(Math.sin(U*3.1))*.55*U,0),c.rotation.set(0,I*.2,oe*U*.2*Math.cos(I%1*18))):(c.position.set(q*4.2,Ls+.42+24*q-12*q*q,q*6),c.rotation.set(q*4,.8,-q*5)),c.visible=q<1.9,c.scale.set(1+U*.05,1-U*.07,1+U*.05);let Ee=Math.min(d.T-2,F*Lc),B=Math.floor(Ee),K=Ee-B;for(let ee of p)ee.idx.forEach((he,ye)=>{let J=d.B[he];if(F<J.t0)N.makeScale(0,0,0);else{let Y=(B*Ts+he)*7,re=Y+Ts*7,le=d.P;O.set(ae(le[Y],le[re],K),ae(le[Y+1],le[re+1],K),ae(le[Y+2],le[re+2],K)),Q.set(le[Y+3],le[Y+4],le[Y+5],le[Y+6]),R.set(le[re+3],le[re+4],le[re+5],le[re+6]),Q.slerp(R,K),H.setScalar(J.r*1.12*j.back(Ye((F-J.t0)*6))),N.compose(O,Q,H)}ee.m.setMatrixAt(ye,N)}),ee.m.instanceMatrix.needsUpdate=!0;let te=0;for(let ee=0;ee<wc;ee++)I>=wu(ee)&&te++;let ie=I-wu(Math.max(0,te-1)),ne=j.in3(W(I,10.4,11.3));_.visible=te>0&&ne<1,_.set(te),_.scale.setScalar((.92+.2*Math.exp(-ie*7)+(te===wc?.12:0))*j.back(W(I,4,4.8))||.001),_.position.y=4.9+ne*8,tn(g,I,.5,3.6,{fx:"pop"}),tn(v,I,1,3.7,{fx:"pop",st:.07}),tn(m,I,8.6,10.4,{st:.05}),tn(T,I,11.4,16.8,{fx:"slam",st:.06}),pn(S,I,12.3,16.8),ui(b,I,6,10.4,1.6,-.6,5,-.1),ui(M,I,13,16.4,-1.8,-1,5,.1,1,-1);for(let ee=0;ee<90;ee++){let he=A[ee],ye=Ye(q/1.1),J=j.out3(ye)*he[1];x.setP(ee,Math.cos(he[0])*J,Ls+2+Math.abs(Math.sin(he[0]))*J*1.2,he[2]*3,q>0?(1-ye)*(.5+he[3]*1.3):0)}x.flush(),s.rays.value=.16*W(I,4,4.6),s.rt.value=I*.12,s.gp.value.y=.35;let pe=j.io(W(I,10.8,11.8));s.a.value.set("#ffcf4a").lerp(L,pe),s.b.value.set("#ff9a3d").lerp(P,pe),n.shake=U*.1+(q>0?.45*Math.exp(-q*4.5):0)},n}function Dp(i){let e=new Lt,t=new ft(36,1,.1,200),n={scene:e,cam:t,target:new D},s=Bt(e,"#120a26","#2a1244","#ffd98a",0,[.5,.45],.3),r=Ot(e,{hemi:.75,sky:"#b9a8ff",ground:"#5a2a5a",dir:1.1,color:"#ffe6c8",pos:[-4,12,14],size:11}),a=new zs("#ffe9c0",0,40,.3,.5,1.1);a.position.set(0,10,3),a.target.position.set(0,-3,-2),e.add(a,a.target);let o=new Mt(17,14,120,1),l=o.attributes.position;for(let q=0;q<l.count;q++)l.setZ(q,Math.sin(l.getX(q)*3.4)*.28+Math.sin(l.getX(q)*1.1)*.2);o.computeVertexNormals();let c=new me(o,Pe("#8a1238",{roughness:.75}));c.position.set(0,2,-5.2),c.receiveShadow=!0,e.add(c);let h=new me(et([G(new Ft(17,1.1,5.4),"#4a2a3a",[0,-3.85,-2.6]),G(new Ft(17,.16,.14),"#ffc857",[0,-3.36,.12])]),_t({roughness:.7}));h.receiveShadow=!0,e.add(h);let f=new me(new Mt(40,16),Pe("#3a1c4a",{roughness:.9}));f.rotation.x=-Math.PI/2,f.position.set(0,-7.9,5),f.receiveShadow=!0,e.add(f);let u=new me(et([G(new mt(.55,.62,.12,28),"#1c1424",[0,.06,0]),G(new mt(.05,.05,2.7,10),"#d8cfe6",[0,1.4,0]),G(new Qt(.12,.4,6,12),"#1c1424",[0,2.86,.12],[1.1,0,0]),G(new dt(.21,18,12),"#b9b2c8",[0,3,.38])]),_t({roughness:.35}));u.position.set(0,-3.3,-2.2),u.castShadow=!0,e.add(u);let d=new me(new jn(2.5,11,32,1,!0).translate(0,-5.5,0),new kt({transparent:!0,depthWrite:!1,side:wt,blending:_i,uniforms:{o:{value:0}},vertexShader:"varying float h;varying vec3 n,v;void main(){h=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:`varying float h;varying vec3 n,v;uniform float o;void main(){float f=pow(abs(dot(n,v)),1.6);gl_FragColor=vec4(vec3(1.,.86,.6),f*o*(.25+h*.75));
#include <colorspace_fragment>
}`}));d.position.set(0,7.6,-2.2),e.add(d);let p=new at;p.position.set(0,2.7,-1),e.add(p);let _=new me(et([G(new Ft(9.2,3.1,.5),"#c21f4e"),G(new Ft(8.5,2.4,.56),"#fff4e6")]),_t({roughness:.5}));_.castShadow=!0,p.add(_);let[m,g]=Gt(1024,290);g.textAlign="center",g.textBaseline="middle",g.fillStyle="#2a0f2e",g.font="900 134px Fraunces",g.fillText("Bryant Myers",512,120),g.font="800 50px Manrope",g.fillStyle="#c21f4e",g.fillText("EL (NO) CONCIERTO DEL A\xD1O",512,240);let v=new me(new Mt(8.3,2.35),new Xt({map:jt(m),transparent:!0}));v.position.z=.3,p.add(v);let T=34,S=new Jn(new dt(.13,12,9),new Xt,T),b=new Wt;for(let q=0;q<T;q++){let Ee=q/T*2*11.61,B,K;Ee<8.86?(B=-4.43+Ee,K=1.375):Ee<11.61?(B=4.43,K=1.375-(Ee-8.86)):Ee<20.47?(B=4.43-(Ee-11.61),K=-1.375):(B=-4.43,K=-1.375+(Ee-20.47)),b.position.set(B,K,.32),b.updateMatrix(),S.setMatrixAt(q,b.matrix),S.setColorAt(q,Ze("#5a4030"))}p.add(S);let M=Ze("#fff0b0"),x=Ze("#5a3a40"),y=new $e,A=[];for(let q of[-4.6,-1.4,1.4,4.6])A.push(G(new mt(.09,.09,1.9,14),"#ffc857",[q,.95,0]),G(new dt(.17,16,12),"#ffc857",[q,1.95,0]),G(new mt(.4,.46,.12,20),"#ffc857",[q,.06,0]));for(let q of[-3,0,3])A.push(G(new ai(new Pi(new D(q-1.6,1.75,0),new D(q,.75,0),new D(q+1.6,1.75,0)),20,.09,10),"#e02a4a"));let L=new me(et(A),_t({roughness:.35}));L.castShadow=!0,L.position.set(0,-7.9,1.7),e.add(L);let P=[Ss(),Es(),Ep()],Q=[-3.5,-1.75,0];P.forEach(q=>e.add(q));let R=Tp();e.add(R);let N=[],O=pt(6);for(let q=0;q<15;q++){let Ee=new zt(.5+O()*.16,.028,5,26);N.push(G(Ee,q%2?"#c99a5a":"#a87a40",[0,0,0],[O()*6,O()*6,O()*6]))}let H=new me(et(N),_t({roughness:.9}));H.castShadow=!0,e.add(H);let I=nn("Menci\xF3n",8,"gold"),F=nn("honor\xEDfica",9,"gold");I.position.set(0,7.6,.6),F.position.set(0,5.7,.6),e.add(I,F);let z=Nt("El concierto al que no fuimos",{width:9,color:"#fff4e6"});z.position.set(0,6.9,1),e.add(z);let U=Nt("Invitaciones recibidas",{width:7.6,color:"#fff4e6"}),oe=Kn(1,4.4,"rose");return U.position.set(0,8.3,1),oe.position.set(0,6.1,1),oe.set(0),e.add(U,oe),n.frame=q=>Ht(t,24,q,10.2,17.4),n.update=q=>{let Ee=q*gt,B=j.io(W(q,3,6));t.position.set(Math.sin(q*.25)*1.4,ae(1.5,.4,B),ae(27,24,B)),n.target.set(0,ae(1.6,.2,B),0),tn(I,q,.6,6.2,{fx:"drop"}),tn(F,q,1.4,6.4,{fx:"drop"});let K=W(q,3.4,3.7);a.intensity=K*520,d.material.uniforms.o.value=K*.5,s.ga.value=.25*K;let te=q<5?0:q<6?Math.sin(q*43)>.1?1:.1:1,ie=Math.floor(i.mb*2);for(let ee=0;ee<T;ee++)S.setColorAt(ee,y.copy(x).lerp(M,te*((ee+ie)%3?1:.35)));S.instanceColor.needsUpdate=!0,v.material.opacity=ae(.25,1,te),p.position.y=ae(13,2.7,j.back(W(q,3.6,5),1.1)),p.rotation.z=Math.sin(q*2.4)*.05*Math.exp(-Math.max(0,q-5)*.8)*(q<9?1:0),pn(z,q,7,10.4);let ne=W(q,7,13);H.position.set(ae(8,-8,ne),-3.3+.62+Math.abs(Math.sin(ne*19))*.55,-.7),H.rotation.z=ne*22,P.forEach((ee,he)=>{let ye=j.back(W(q,5.4+he*.35,6.6+he*.35),1.2),J=q<8.8?Math.abs(Math.sin(q*3.1+he))*.25:0,Y=W(q,9.4,10.4);ee.position.set(Q[he]-(1-ye)*9,-7.9+J*(1-Y),3.4),ee.scale.setScalar(1.42),ee.rotation.set(0,ae(.5,.1,Y)+Math.sin(q+he)*.1,Math.sin(q*1.3+he*2)*.05),ee.mood(ae(1,-1,Y)),ee.pose(ae(2.7,.25,Y)+Math.sin(i.mb*3+he)*.15*(1-Y),ae(2.7,.25,Y))}),R.position.set(ae(9,3.2,j.back(W(q,7.6,8.8),1)),-7.9,3.2),R.scale.setScalar(2.05),R.mood(-1),R.rotation.y=-.25+Math.sin(q*5)*.4*W(q,8.8,9.2),R.pose(.95+Math.sin(q*2)*.05,.95),pn(U,q,10.8),oe.visible=q>12;let pe=j.elastic(W(q,12,14));oe.scale.setScalar(Math.max(.001,pe)),oe.rotation.y=(1-pe)*3,p.position.z=-1,n.shake=.3*Math.exp(-Math.max(0,q-12)*3)*(q>12?1:0)},n}function bu(){let i=(n,s,r,a)=>new Pn(n,s,r,4,a),e=[G(i(2,1.05,.62,.2),"#e9b872")],t=pt(3);for(let n=0;n<6;n++)e.push(G(i(.07,.86,.64,.02),"#9a5a24",[-.75+n*.3,0,0],[0,0,.35]));e.push(G(i(.2,.84,.46,.08),"#ffcf5a",[.98,0,0]));for(let n=0;n<9;n++)e.push(G(i(.42,.1,.1,.02),n%3===2?"#9a4a2a":"#ffd95a",[1.05+t()*.12,-.3+n%3*.28+t()*.06,-.16+Math.floor(n/3)*.15],[0,(t()-.5)*.5,(t()-.5)*.5]));return e.push(G(new dt(.13,10,8),"#ffc23a",[1.08,-.38,.12],[0,0,0],[.9,1.6,.7])),et(e)}function Np(i){let e=new Lt,t=new ft(34,1,.1,200),n={scene:e,cam:t,target:new D},s=Bt(e,"#8a6bff","#ff9ac8","#fff0ff",.35,[.5,.5],.5);Ot(e,{hemi:1.7,sky:"#fff",ground:"#ff9ac8",dir:2.5,pos:[-5,11,14],size:11}),Lp(e,-3,.22,"#3a0f6a");let r=new me(new mt(9,9,.8,64),Pe("#6a4ae0",{roughness:.7}));r.position.set(0,-8.3,0),r.scale.z=.55,r.receiveShadow=!0,e.add(r);let a=Ss(),o=Es();e.add(a,o);let l=nn("La frase",7.4,"cream"),c=nn("del a\xF1o",6.2,"gold");l.position.set(0,6.9,0),c.position.set(0,4.9,0),e.add(l,c);let h=Za(["\xBFQu\xE9 te","apetece?"],5.6,"#dfe8ff","#1a2a6a",-1),f=Za(["Lo que","t\xFA quieras"],6.2,"#fff4e6","#8a1040",1),u=Za(["\xA1Pues","Tacos Galos!"],6.4,"#dfe8ff","#1a2a6a",-1),d=Za("No.",5.4,"#ff3f5f","#ffffff",1);e.add(h,f,u,d);let p=bu(),_=_t({roughness:.6}),m=24,g=Array.from({length:m},()=>{let Q=new me(p,_);return Q.castShadow=!0,e.add(Q),Q}),v=pt(8),T=g.map(()=>[v(),v(),v()]),S=new me(p,_);S.castShadow=!0,e.add(S);let b=Fn("#fff0a0",7,0);e.add(b);let M=new me(et([G(new Pn(3.6,.62,.4,4,.12),"#ff2f4f",[0,0,0],[0,0,.785]),G(new Pn(3.6,.62,.4,4,.12),"#ff2f4f",[0,0,.02],[0,0,-.785])]),_t({roughness:.35}));M.castShadow=!0,e.add(M);let x=Kn(2,5.6,"cream");x.position.set(0,5.9,.5),e.add(x);let y=Nt(["veces has dejado a Dani","sin sus Tacos Galos"],{width:9,color:"#fff"});y.position.set(0,2.35,.5),e.add(y);let A=bn(26,{additive:!1});e.add(A);for(let Q=0;Q<26;Q++)A.setC(Q,Ze("#9fe0ff"));n.frame=Q=>Ht(t,24,Q,10,17.2);let L=Q=>14.6+Q*.29,P=.75;return n.update=Q=>{let R=Q*gt;t.position.set(Math.sin(Q*.3)*1.5,Math.sin(Q*.2)*.4,24-j.io(W(Q,4.8,6))*1.6+j.io(W(Q,8.4,9.6))*1.6),n.target.set(0,0,0);let N=j.back(W(Q,-.2,1.2)),O=j.back(W(Q,.2,1.6)),H=W(Q,15,20),I=W(Q,9.4,10)*(1-W(Q,12,12.6));a.position.set(-2.9,-7.9-(1-N)*5+I*Math.abs(Math.sin(Q*6))*.8,1.8),o.position.set(2.9,-7.9-(1-O)*5,1.8),a.scale.setScalar(1.75*(1-.06*H)),o.scale.setScalar(1.75),a.rotation.set(H*.12,.45-H*.35,Math.sin(Q*2)*.04);let F=Q>12&&Q<23?Math.sin(Q*7)*.32:0;o.rotation.set(0,-.45+F,Math.sin(Q*1.7+1)*.04),a.mood(Q<12?1:ae(.4,-1,H)),o.mood(1),a.pose(ae(.4,2.7,I),ae(.4,2.7,I));let z=W(Q,5,5.6)*(1-W(Q,8.4,9));o.pose(Q>12?1.75+Math.sin(Q*7)*.3:.4+z*1.5,.4+z*1.5),tn(l,Q,.5,4.2,{fx:"flip"}),tn(c,Q,1.3,4.3,{fx:"pop"}),Ja(h,Q,2.4,8.6,-2.2,-3.4,1),Ja(f,Q,5,8.8,2.2,-3.2,2.4),Q>5&&Q<8.8&&(f.position.y+=1.5*0),h.visible&&(h.position.y+=j.io(W(Q,4.8,5.6))*5.7,h.position.x-=.2),Ja(u,Q,9.6,13.7,-2.2,-3.4,1),Ja(d,Q,12,14.4,2.2,-3.2,3),u.visible&&(u.position.y+=j.io(W(Q,11.7,12.3))*4.6);let U=j.elastic(W(Q,10,11.8))*(1-j.in3(W(Q,12.2,13.2)));S.visible=U>.01,S.scale.setScalar(Math.max(.001,U*2.1)),S.position.set(j.in3(W(Q,12.2,13.2))*-9,5.6-j.io(W(Q,11.7,12.3))*0+(Q>11.7?j.io(W(Q,11.7,12.3))*1.2:0),0),S.rotation.set(.25,Math.sin(Q*2)*.5-.3,-.12+j.in3(W(Q,12.2,13.2))*4),b.position.copy(S.position),b.position.z=-1,b.material.opacity=U*.7;let oe=0,q=-9;g.forEach((K,te)=>{let ie=T[te],ne=Q-L(te),pe=ne>-1.2&&ne<P+1.4;if(K.visible=pe,ne>=P&&(oe++,q=L(te)+P),!pe)return;let ee=Ye((ne+1.2)/(1.2+P)),he=j.out2(ee),ye=ae(-2.6,.1+(ie[0]-.5)*.6,he),J=ae(-4.4,-.9,he)+Math.sin(ee*Math.PI)*1.3,Y=ae(2,3,he),re=(1-he)*2,le=Ye((ne-P)/1.4);if(le>0){let Ae=(te%2?1:-1)*(6+ie[1]*5);ye+=Ae*j.out2(le)*1.2,J+=le*8-le*le*15,Y+=le*9*ie[2],re+=le*(te%2?-9:9)}K.position.set(ye,J,Y),K.rotation.set(.3+le*5,Math.sin(te)*.5,re),K.scale.setScalar(.35+.95*he)});let Ee=Q-q;M.visible=Ee<.32&&Q<22.2,M.position.set(0,-.9,4.4),M.scale.setScalar(.72+.5*Math.exp(-Ee*13)),M.rotation.z=(oe%3-1)*.16,x.visible=oe>0||Q>14.4,x.set(oe);let B=j.back(W(Q,21.9,22.9),2.4);x.scale.setScalar(j.back(W(Q,14.4,15.2))*.92+.12*Math.exp(-Ee*9)*(Q<22?1:0)+.2*B||.001),x.position.y=ae(4.6,5.6,B),pn(y,Q,22.4),y.visible&&(y.position.y=1.9);for(let K=0;K<26;K++){let te=(Q*1.1+K/26*2)%2/2,ie=K%2?1:-1;A.setP(K,-2.9+ie*(.24+te*1.5),-7.9+2.35+Math.sin(te*Math.PI)*.7-te*1.6,2.5,H*(1-te)*.5*(Q>18?1:0))}A.flush(),s.rays.value=.1*W(Q,21.8,22.4),s.rt.value=R*.2,n.shake=.3*Math.exp(-Math.max(0,Q-12)*4)*(Q>12?1:0)+(Q<22.2?.1*Math.exp(-Ee*9):0)+.4*Math.exp(-Math.max(0,Q-21.95)*3)*(Q>21.95?1:0)},n}function Og(i){let e=pt(i),t=new qt,n=26;for(let r=0;r<=n;r++){let a=r/n*6.283,o=1.25+Math.sin(a*3+i)*.12+Math.sin(a*7+i*2)*.08;r?t.lineTo(Math.cos(a)*o,Math.sin(a)*o):t.moveTo(Math.cos(a)*o,Math.sin(a)*o)}for(let r=0;r<9;r++){let a=e()*6.28,o=.35+e()*.6,l=new xi;l.absarc(Math.cos(a)*o,Math.sin(a)*o,.05+e()*.07,0,6.283),t.holes.push(l)}let s=[G(new dn(t,{depth:.08,bevelEnabled:!0,bevelSize:.05,bevelThickness:.04,bevelSegments:2}),"#e8a53c",[0,0,0],[-Math.PI/2,0,0])];for(let r=0;r<16;r++){let a=e()*6.28,o=Math.sqrt(e())*1.05;s.push(G(new zt(.09,.03,6,10,3.6),"#ff9a7a",[Math.cos(a)*o,.14,Math.sin(a)*o],[-Math.PI/2+e()*.4,0,e()*6]))}for(let r=0;r<22;r++){let a=e()*6.28,o=Math.sqrt(e())*1.1;s.push(G(new dt(.035,6,5),"#5fae4a",[Math.cos(a)*o,.13,Math.sin(a)*o]))}return et(s)}function Bg(){let i=[];for(let e=0;e<8;e++){let t=-.5+e*.42,n=.75;i.push(G(new dt(.33-e*.028,14,10),e%2?"#ff8a6a":"#ffa386",[Math.cos(t)*n,Math.sin(t)*n,0],[0,0,t],[1,.8,.8]))}for(let e of[1,-1])i.push(G(new dt(.07,10,8),"#2a0f2e",[.86,-.42,e*.2]),G(new ai(new Pi(new D(.85,-.5,e*.08),new D(1.5,-.7,e*.3),new D(1.75,.25,e*.45)),12,.02,5),"#ff8a6a"));for(let e of[1,0,-1])i.push(G(new dt(.18,10,8),"#ff6f55",[-.72,-.05,e*.14],[0,e*.5,0],[.5,1.4,.4]));return et(i)}function Up(i){let e=new Lt,t=new ft(34,1,.1,200),n={scene:e,cam:t,target:new D},s=Bt(e,"#2f9be0","#ffe3b0","#fff3c8",.5,[.5,.55],.4);Ot(e,{hemi:1.65,sky:"#fff",ground:"#ffc890",dir:2.6,pos:[-6,13,12],size:11});let[r,a]=Gt(512,512);a.fillStyle="#fff",a.fillRect(0,0,512,512);for(let F=0;F<4;F++)for(let z=0;z<4;z++){a.save(),a.translate(z*128+64,F*128+64),a.fillStyle=(z+F)%2?"#eaf4ff":"#ffffff",a.fillRect(-64,-64,128,128),a.strokeStyle="#2a62c8",a.lineWidth=3,a.strokeRect(-62,-62,124,124),a.fillStyle="#2a62c8";for(let U=0;U<4;U++)a.rotate(Math.PI/2),a.beginPath(),a.ellipse(0,-30,11,24,0,0,7),a.fill(),a.fillStyle="#ffc23a",a.beginPath(),a.arc(46,-46,11,0,7),a.fill(),a.fillStyle="#2a62c8";a.fillStyle="#ffc23a",a.beginPath(),a.arc(0,0,11,0,7),a.fill(),a.restore()}let o=jt(r,{wrapS:ns,wrapT:ns});o.repeat.set(4,1);let l=new me(new Ft(18,9,.6),Pe("#fffaf0",{roughness:.9}));l.position.set(0,-3.8,-3.6),l.receiveShadow=!0,e.add(l);let c=new me(new Mt(18,4.5),new Rt({map:o,roughness:.4}));c.position.set(0,-5.6,-3.27),c.receiveShadow=!0,e.add(c);let h=[];for(let F=0;F<20;F++)h.push(G(new mt(.42,.46,1.5,12,1,!1,-1.57,3.14),F%2?"#d9693a":"#e27a48",[-8.6+F*.9,.85,-3.1],[-1.05,0,0]));let f=new me(et(h),_t({roughness:.8,side:wt}));f.castShadow=!0,e.add(f);let u=new me(et([G(new mt(4.7,4.7,.3,60),"#2f7fd6",[0,-5.1,1.4]),G(new mt(4.5,4.5,.04,60),"#fffaf0",[0,-4.93,1.4]),G(new mt(.35,.6,4,20),"#1f5aa8",[0,-7.2,1.4])]),_t({roughness:.5}));u.castShadow=u.receiveShadow=!0,e.add(u);let d=new me(new Nn([[0,0],[1.4,0],[2,.2],[2.05,.26],[1.95,.27],[1.35,.1],[0,.09]].map(F=>new Me(...F)),48),Pe("#ffffff",{roughness:.25}));d.position.set(0,-4.9,1.4),d.castShadow=d.receiveShadow=!0,e.add(d);let p=_t({roughness:.7}),_=Array.from({length:9},(F,z)=>{let U=new me(Og(z+1),p);return U.castShadow=U.receiveShadow=!0,e.add(U),U}),m=new ba({color:"#ffffff",transparent:!0,opacity:.32,roughness:.05,metalness:0,side:wt,depthWrite:!1}),g=Pe("#ffd76a",{roughness:.15,emissive:"#c98a1a",emissiveIntensity:.25}),v=[-1,1].map(F=>{let z=new at;z.add(new me(new Nn([[.5,0],[.5,.05],[.06,.1],[.06,.9],[.3,1.1],[.5,1.6],[.46,2.3],[.38,2.7]].map(oe=>new Me(...oe)),28),m));let U=new me(new Nn([[0,1.12],[.27,1.14],[.45,1.6],[.42,2],[0,2]].map(oe=>new Me(...oe)),28),g);return z.add(U),z.k=F,e.add(z),z}),T=Bg(),S=_t({roughness:.45}),b=[-1,1].map(F=>{let z=new me(T,S);return z.castShadow=!0,z.k=F,e.add(z),z}),M=["#ff5f6f","#ffc857","#3fb8a8","#ff8ab0","#4f8fff"],x=Array.from({length:9},(F,z)=>{let U=new at;U.add(new me(et([G(new dt(.5,14,12),M[z%5],[0,-.62,0],[0,0,0],[1,1.05,1]),G(new mt(.2,.2,.12,14),"#fff4e6",[0,-.08,0]),G(new mt(.2,.2,.12,14),"#fff4e6",[0,-1.16,0])]),_t({roughness:.7,emissive:"#ff9a5a",emissiveIntensity:.12})));let oe=-6.4+z*1.6;return U.position.set(oe,9.9-1.1*(1-(oe/6.4)**2),-1.5),e.add(U),U}),y=nn("Casa",5,"blue"),A=nn("Balbino",8,"blue");y.position.set(0,5.9,-1),A.position.set(0,3.7,-1),e.add(y,A);let L=Nt("Sanl\xFAcar de Barrameda",{width:6.4,color:"#1a3a7a"});L.position.set(0,2.05,-.6),e.add(L);let P=Kn(1,3.4,"orange"),Q=nn("veces",5.6,"orange");P.position.set(-2.9,5.3,1),Q.position.set(1.3,5.1,1),e.add(P,Q);let R=Nt("porque con una no bastaba",{width:8,color:"#1a3a7a"});R.position.set(0,3,0),e.add(R);let N=An(i.foto.balbino,4.6);N&&e.add(N);let O=bn(40);e.add(O);for(let F=0;F<40;F++)O.setC(F,Ze(F%2?"#ffd98a":"#fff"));let H=pt(9),I=Array.from({length:40},()=>[H()*6.28,H(),H()]);return n.frame=F=>Ht(t,24,F,10,17.2),n.update=F=>{let z=F*gt;t.position.set(Math.sin(F*.35)*2.2,ae(3.4,1.4,j.io(W(F,0,4))),24),n.target.set(0,0,0),tn(y,F,.4,7.6,{fx:"drop"}),tn(A,F,.9,7.7,{fx:"drop"}),pn(L,F,2.4,7.6),_.forEach((te,ie)=>{let ne=1.6+ie*.62,pe=j.bounce(W(F,ne,ne+1.1));te.visible=F>ne,te.position.set(Math.sin(ie*2.1)*.22,ae(9,-4.72+ie*.2,pe),1.4+Math.cos(ie*1.7)*.2),te.rotation.set((1-pe)*2,ie*1.3,(1-pe)*1.4)}),x.forEach((te,ie)=>{te.rotation.z=Math.sin((z+i.idle)*1.6+ie)*.14,te.scale.setScalar(j.back(W(F,.1+ie*.08,1+ie*.08)))}),b.forEach((te,ie)=>{let ne=F*1.2+ie*1.6,pe=Math.abs(Math.sin(ne*Math.PI/2)),ee=j.back(W(F,3+ie*.4,4.2+ie*.4));te.position.set(te.k*3.4,-4.2+pe*2.6,1.9),te.rotation.set(0,te.k>0?Math.PI:0,Math.sin(ne*Math.PI/2)*.5),te.scale.setScalar(Math.max(.001,ee*.85))});let U=Math.sin(Ye((F-7.6)/1.6)*Math.PI),oe=Math.sin(Ye((F-9.6)/1.6)*Math.PI),q=Math.max(U,oe),Ee=j.back(W(F,6.4,7.4),1.2)*1;v.forEach(te=>{te.visible=F>6.3,te.position.set(te.k*ae(ae(7,2.15,Ee),.86,j.io(q)),ae(-4.9,-2.6+q*.9,Ee),4),te.rotation.z=te.k*(-.05+q*.3)*1,te.scale.setScalar(1.25)}),P.visible=F>8.4,P.set(F<10.4?1:2);let B=F<10.4?F-8.4:F-10.4,K=j.elastic(Ye(B/1.8));P.scale.setScalar(Math.max(.001,F<10.4?K:1+.35*Math.exp(-B*4))),tn(Q,F,10.5,99,{fx:"slam"}),F<10.4?P.position.x=ae(0,-2.9,0):P.position.x=ae(0,-2.9,j.back(W(F,10.4,11))),pn(R,F,12);for(let te=0;te<40;te++){let ie=I[te],ne=(F>10.4?F-10.4:F-8.4)*gt,pe=Ye(ne/.9);O.setP(te,Math.cos(ie[0])*pe*3.4,1.4+Math.sin(ie[0])*pe*2.6,4.4,ne>0?(1-pe)*(.2+ie[1]*.5):0)}O.flush(),ui(N,F,3.4,7.4,2.2,.4,4.5,-.1,1,1),n.shake=F>10.4?.2*Math.exp(-(F-10.4)*4):F>8.4?.12*Math.exp(-(F-8.4)*4):0},n}var Au=i=>i.map(e=>new Me(...e));function Fp(i){let e=new Lt,t=new ft(36,1,.1,200),n={scene:e,cam:t,target:new D};e.environment=i.env,e.environmentIntensity=.3;let s=Bt(e,"#9fe3ea","#e6f8f4","#ffffff",.4,[.5,.6],.5),r=[Ze("#9fe3ea"),Ze("#e6f8f4")],a=[Ze("#ff8a2a"),Ze("#ffb45a")];Ot(e,{hemi:1.45,sky:"#fff",ground:"#c0a890",dir:2.4,pos:[-5,13,12],size:13});let o=Ze("#ff6a1a"),l=new at;e.add(l);let c=new me(et([G(new Pn(22,1,9,3,.12),"#f3e6da",[-6.4,-5.5,0]),G(new Ft(22,6,8.6),"#3fae9a",[-6.4,-9,0])]),_t({roughness:.6}));c.receiveShadow=!0,l.add(c);let h=new me(new Pn(6.8,.12,5.6,3,.05),Pe("#1c1622",{roughness:.2}));h.position.set(0,-4.95,0),h.receiveShadow=!0,l.add(h);let f=new me(new zt(2.1,.09,8,50),new Xt({color:"#ff4a1a"}));f.rotation.x=Math.PI/2,f.position.set(0,-4.86,0),l.add(f);let u=new at;u.position.set(0,-4.8,0),l.add(u);let d=new me(et([G(new Nn(Au([[0,0],[2.2,0],[2.7,.75],[2.8,.78],[2.3,.1],[0,.09]]),48),"#3a3140"),G(new Qt(.2,2.6,6,14),"#ff5f6f",[3.4,1.3,2.4],[1.25,0,-.95])]),_t({roughness:.35,side:wt}));d.castShadow=d.receiveShadow=!0,u.add(d);let p=new me(new gi(2.25,48),Pe("#ff7a1a",{roughness:.12,transparent:!0,opacity:.9}));p.rotation.x=-Math.PI/2,p.position.y=.14,u.add(p);let _=et([G(new mt(.56,.56,.24,26),"#c22a14"),G(new mt(.5,.5,.26,26),"#d9401c"),...[[.2,.1],[-.22,.18],[.05,-.25],[-.15,-.12],[.28,-.18]].map(J=>G(new mt(.08,.08,.28,9),"#ffd9b8",[J[0],0,J[1]],[0,0,0],[1,1,.7]))]),m=_t({roughness:.35}),g=8,v=Array.from({length:g},()=>{let J=new me(_,m);return J.castShadow=!0,e.add(J),J}),T=pt(3),S=v.map((J,Y)=>{let re=Y/g*6.28;return[Math.cos(re)*(Y%2?1.45:.75),Math.sin(re)*(Y%2?1.45:.75),T(),T()]}),b=()=>new Nn(Au([[0,0],[.95,0],[1.6,.26],[1.68,.34],[1.6,.34],[.9,.1],[0,.09]]),44),M=new me(b(),Pe("#ffffff",{roughness:.22}));M.castShadow=M.receiveShadow=!0,e.add(M);let x=new me(new gi(1.25,36),Pe("#ff6a14",{roughness:.1}));x.rotation.x=-Math.PI/2,x.position.y=.16,M.add(x);let y=14,A=new at;A.position.set(y,0,0),e.add(A);let L=new Rt({color:"#dfe6ee",metalness:.75,roughness:.3}),P=[[0,-8.9,0,11.4,.4,8],[-5.6,-6.7,0,.4,4.6,8],[5.6,-6.7,0,.4,4.6,8],[0,-6.7,-4,11.4,4.6,.4]].map(J=>G(new Ft(J[3],J[4],J[5]),"#fff",[J[0],J[1],J[2]])),Q=new me(et(P),L);Q.receiveShadow=!0,A.add(Q);let R=new me(et([G(new mt(.3,.36,3.4,20),"#fff",[3.7,-2.8,-4]),G(new zt(1.5,.24,14,30,Math.PI),"#fff",[2.2,-1.2,-4]),G(new mt(.24,.24,.9,16),"#fff",[.7,-1.6,-4])]),L);R.castShadow=!0,R.rotation.y=-.35,A.add(R);let N=new me(new Pn(24,3.4,.5,3,.15),Pe("#3fae9a",{roughness:.6}));N.position.set(0,-9.6,4.2),A.add(N);let O=[],H=J=>Pe(J,{roughness:.25});for(let J=6;J>=0;J--){let Y=new me(b(),H(J%2?"#ffffff":"#eaf6ff"));Y.position.set(-1.7+Math.sin(J*2.3)*.14,-8.65+J*.42,.6),Y.rotation.set(Math.sin(J*1.9)*.05,J,Math.cos(J*2.7)*.05),Y.scale.setScalar(1.32),O.push(Y)}let I=J=>{let Y=et([G(new Nn(Au([[0,0],[.62,0],[.78,.2],[.8,1.5],[.72,1.5],[.68,.2],[0,.12]]),30),"#fff"),G(new zt(.42,.12,10,20,Math.PI),"#fff",[.76,.78,0],[0,0,-Math.PI/2])]);return new me(Y,Pe(J,{roughness:.3,vertexColors:!0}))};[["#ffd0e0",2,-8.65,-.7,.5],["#c9e8ff",3.7,-8.65,.4,-.4]].forEach(J=>{let Y=I(J[0]);Y.position.set(J[1],J[2],J[3]),Y.rotation.y=J[4],Y.scale.setScalar(1.12),O.push(Y)});let F=()=>et([G(new Qt(.09,1.9,4,10),"#fff",[0,-.4,0]),G(new Pn(.5,.4,.1,2,.04),"#fff",[0,.75,0]),...[-.19,-.063,.063,.19].map(J=>G(new Qt(.04,.6,3,6),"#fff",[J,1.2,0]))]),z=()=>et([G(new Qt(.09,1.9,4,10),"#fff",[0,-.4,0]),G(new dt(.34,18,12),"#fff",[0,1.05,0],[0,0,0],[1,1.45,.35])]),U=()=>et([G(new Qt(.11,1.5,4,10),"#fff",[0,-.6,0]),G(new Pn(.32,1.7,.07,2,.03),"#fff",[.02,.85,0])]);[F,z,U,F,z,U].forEach((J,Y)=>{let re=new me(J(),new Rt({color:"#e8edf4",metalness:.5,roughness:.3}));re.position.set(1.25+Y*.62,-8.3,2.4+Y%2*.4),re.rotation.set(-1.25,0,(Y-2.5)*.13),O.push(re)}),O.forEach(J=>{J.castShadow=J.receiveShadow=!0,J.c0=J.material.color.clone(),J.s0=J.scale.x,J.y0=J.position.y,A.add(J)});let oe=new me(new mt(.16,.3,1,18).translate(0,-.5,0),Pe("#ff6a14",{roughness:.1}));A.add(oe);let q=new me(new gi(1,60),Pe("#ff6a14",{roughness:.12}));q.rotation.x=-Math.PI/2,q.position.set(0,-8.67,.3),A.add(q);let Ee=bn(90,{additive:!1});e.add(Ee);for(let J=0;J<90;J++)Ee.setC(J,Ze(J<40?"#ffffff":J%2?"#ff7a1a":"#ffa040"));let B=Array.from({length:90},()=>[T()*6.28,T(),T()]),K=nn("El choricillo",8.7,"red");K.position.set(0,6.4,0),e.add(K);let te=Nt("Platos usados",{width:5.4,color:"#5a1a1a"}),ie=Kn(1,3.4,"red");te.position.set(0,4.1,0),ie.position.set(0,2,.4),ie.set(1),e.add(te,ie);let ne=Nt(["Lavados por culpa","del choricillo"],{width:7.4,color:"#5a1a1a"});ne.position.set(y,7.2,0),e.add(ne);let pe=[["7","platos",10.6,5],["2","tazas",13.2,2.75],["6","cubiertos",14.8,.5]].map(([J,Y,re,le])=>{let Ae=nn(J,1.5,"red",{size:2.5,width:void 0}),Te=nn(Y,Y==="cubiertos"?5.4:Y==="platos"?4.6:4.2,"plum",{}),Ue=Ae.w+.6+Te.w;return Ae.position.set(y-Ue/2+Ae.w/2,le,2.2),Te.position.set(y+Ue/2-Te.w/2,le,2),e.add(Ae,Te),{a:Ae,q:Te,t:re}}),ee=nn("Y todo C\xE1diz",8.6,"plum"),he=nn("supo a chorizo",9,"plum");ee.position.set(y,5.9,.5),he.position.set(y,3.5,.5),e.add(ee,he);let ye=An(i.foto.choricillo,4.4);return ye&&e.add(ye),n.frame=J=>Ht(t,24,J,10.2,17.4),n.update=J=>{let Y=J*gt,re=j.io(W(J,6.4,8.4));t.position.set(ae(0,y,re)+Math.sin(J*.3)*1.2,ae(6.5,3.6,re),ae(22,24,re)),n.target.set(ae(0,y,re),ae(.3,-.3,re),0),tn(K,J,.4,6.3,{fx:"pop"}),pn(te,J,4,6.4),pn(ie,J,4.5,6.4),f.material.color.set(Math.sin(i.idle*6)>0?"#ff4a1a":"#ff5f2a"),u.rotation.z=Math.sin(J*5)*.05*(1-W(J,3.6,4));let le=j.io(W(J,6.2,8.6)),Ae=j.bounce(W(J,8.8,9.8)),Te=j.io(W(J,9.8,10.6)),Ue=ae(0,y-1.6,le),fe=ae(ae(-14,-3.2,j.back(W(J,2.8,3.8),1)),ae(3.4,-5.05,Ae),W(J,6.2,8.6)),Qe=ae(4.4,.6,le);M.position.set(Ue,fe+Math.sin(le*Math.PI)*2.4,Qe),M.rotation.order="ZYX",M.rotation.set(0,J*.2,-Te*.34),M.scale.setScalar(1.4),x.scale.setScalar(Math.max(.001,W(J,4,6))),v.forEach((Z,Le)=>{let de=S[Le],ze=3.8+Le*.24,Fe=W(J,ze,ze+.9),Se=Math.abs(Math.sin(J*2.6+de[2]*6))*(.25+de[3]*.9)*(1-Fe)*W(J,.3,1),C=de[0],E=-4.5+Se,$=de[1],we=Le/g*6.28,_e=M.position.x+Math.cos(we)*.85*1.2,De=M.position.y+.42,Ne=M.position.z+Math.sin(we)*.8*1.2,xe=j.io(Fe),ge=W(J,9.8,10.8);Z.position.set(ae(C,_e,xe)+ge*(Le%2?3:-3)*de[2],ae(E,De,xe)+Math.sin(Fe*Math.PI)*4+Math.sin(ge*Math.PI)*3-ge*ge*3.2,ae($,Ne,xe)+ge*2*de[3]),Z.rotation.set(Se*2.4+Fe*6.28+ge*5,de[2]*6,Se*1.4),Z.scale.setScalar(1.1*(J<9.8?1:1-W(J,10.5,10.9)))}),M.position.y+=0;let be=[...Array(7)].map((Z,Le)=>10.5+Le*.3).concat([13.2,13.7],[...Array(6)].map((Z,Le)=>14.8+Le*.22));O.forEach((Z,Le)=>{let de=J-be[Le],ze=Ye(de/.35);Z.material.color.copy(Z.c0).lerp(o,ze*.92);let Fe=de>0?Math.exp(-de*4)*Math.sin(de*15)*.14:0;Z.scale.setScalar(Z.s0*(1+Fe)),Z.position.y=Z.y0+(de>0?Math.exp(-de*4)*.22*Math.abs(Math.sin(de*8)):0)});let qe=W(J,10,10.6),V=j.in2(qe)*3.6;oe.visible=J>10&&J<16.6,oe.position.set(.45,-4.4,1.5),oe.scale.set(1+Math.sin(i.idle*9)*.08,Math.max(.01,V)*(1-W(J,16,16.6)*.99),1),q.scale.setScalar(Math.max(.001,j.out2(W(J,11,16))*4.7)),q.scale.y*=.72;for(let Z=0;Z<90;Z++){let Le=B[Z];if(Z<40){let de=(J*.6+Le[1])%1;Ee.setP(Z,Math.cos(Le[0])*1.7*Le[2],-4.3+de*6,Math.sin(Le[0])*1.6*Le[2],Math.sin(de*Math.PI)*.8*(1-W(J,5.6,6.4))*W(J,.2,1)*.45)}else{let de=be[(Z-40)%15],ze=Ye((J-de)/1.1),Fe=O[(Z-40)%15];Ee.setP(Z,y+Fe.position.x+Math.cos(Le[0])*ze*(1.2+Le[1]*1.6),Fe.position.y+.5+ze*3*Le[2]-ze*ze*3,Fe.position.z+.8+Math.sin(Le[0])*ze,J>de?(1-ze)*(.18+Le[1]*.3):0)}}Ee.flush(),pn(ne,J,8.6,16.6),pe.forEach(Z=>{tn(Z.a,J,Z.t,16.5,{fx:"slam"}),tn(Z.q,J,Z.t+.25,16.6,{fx:"pop",st:.06})}),tn(ee,J,17.4,99,{fx:"flip",st:.07}),tn(he,J,18.3,99,{fx:"flip",st:.07});let st=j.io(W(J,11,17.5));s.a.value.copy(r[0]).lerp(a[0],st*.85),s.b.value.copy(r[1]).lerp(a[1],st*.85),s.rays.value=.13*W(J,17,17.6),s.rt.value=Y*.2,ui(ye,J,5,7,2.4,-1,6,-.1),n.shake=(J>9.4&&J<11?.25*Math.exp(-(J-9.4)*4):0)+pe.reduce((Z,Le)=>Z+(J>Le.t+.4?.16*Math.exp(-(J-Le.t-.4)*5):0),0)},n}var Zs=360,Js=540;function Hg(i,e){let[t,n]=Gt(Zs,Js);n.fillStyle="#fffaf2",n.beginPath(),n.roundRect(0,0,Zs,Js,34),n.fill();let s=e==="\u2665"||e==="\u2666";n.fillStyle=s?"#e8254a":"#2a0f2e";let r=(a,o,l)=>{if(n.save(),n.translate(a,o),n.scale(l,l),n.beginPath(),e==="\u2665")n.moveTo(0,40),n.bezierCurveTo(-70,-10,-40,-60,0,-26),n.bezierCurveTo(40,-60,70,-10,0,40);else if(e==="\u2666")n.moveTo(0,-52),n.lineTo(38,0),n.lineTo(0,52),n.lineTo(-38,0);else if(e==="\u2660")n.moveTo(0,-50),n.bezierCurveTo(70,0,40,46,8,22),n.lineTo(16,52),n.lineTo(-16,52),n.lineTo(-8,22),n.bezierCurveTo(-40,46,-70,0,0,-50);else{for(let[c,h]of[[0,-24],[-26,12],[26,12]])n.moveTo(c+24,h),n.arc(c,h,24,0,7);n.moveTo(-6,0),n.lineTo(-15,52),n.lineTo(15,52),n.lineTo(6,0)}n.fill(),n.restore()};r(Zs/2,Js/2,2.6),n.font="900 92px Fraunces",n.textAlign="center",n.textBaseline="middle";for(let a of[0,1])n.save(),a&&(n.translate(Zs,Js),n.rotate(Math.PI)),n.fillText(i,58,66),r(58,150,.62),n.restore();return jt(t)}function zg(){let[i,e]=Gt(Zs,Js);e.fillStyle="#c2185b",e.beginPath(),e.roundRect(0,0,Zs,Js,34),e.fill(),e.strokeStyle="#fff4e6",e.lineWidth=12,e.beginPath(),e.roundRect(20,20,Zs-40,Js-40,22),e.stroke();let t=hi(128);for(let n=0;n<6;n++)for(let s=0;s<4;s++)e.globalAlpha=(s+n)%2?.95:.4,e.drawImage(t,40+s*70,46+n*76,66,66);return jt(i)}function kg(){let i="#ffc23a",e=[G(new Nn([[0,0],[.35,0],[.3,.5],[.42,.7],[1,1.1],[1.35,1.9],[1.42,2.9],[1.5,3],[1.36,3.02],[1.26,1.95],[.9,1.25],[0,.95]].map(t=>new Me(...t)),48),i,[0,1.3,0]),G(new mt(.62,.8,.35,40),i,[0,1.2,0])];for(let t of[1,-1])e.push(G(new ai(new fs([[1.3,3.9],[2.05,3.95],[2.2,3.2],[1.7,2.6],[1.05,2.45]].map(n=>new D(n[0]*t,n[1],0))),30,.13,12),i));return et(e)}function Op(i){let e=new Lt,t=new ft(36,1,.1,200),n={scene:e,cam:t,target:new D};e.environment=i.env,e.environmentIntensity=.35;let s=Bt(e,"#0f3a34","#06201f","#ffe9b0",.2,[.5,.5],.4),r=[Ze("#12473f"),Ze("#06201f")],a=[Ze("#ff5f97"),Ze("#8a2a8f")],o=Ot(e,{hemi:1.1,sky:"#fff4e0",ground:"#2a5a50",dir:2,pos:[-4,13,13],size:12}),l=new me(et([G(new mt(8.6,8.6,.7,72),"#1f8a6a",[0,-8.2,0]),G(new zt(8.6,.38,16,90),"#7a3a1f",[0,-7.95,0],[Math.PI/2,0,0])]),_t({roughness:.8}));l.scale.z=.6,l.receiveShadow=!0,e.add(l);let c=[["A","\u2665"],["A","\u2660"],["A","\u2666"],["A","\u2663"],["K","\u2665"],["7","\u2660"]].map(U=>new Rt({map:Hg(...U),roughness:.5,alphaTest:.5})),h=new Rt({map:zg(),roughness:.45,alphaTest:.5}),f=new Mt(2,3),u=U=>{let oe=new at,q=new me(f,c[U%6]),Ee=new me(f,h);return q.position.z=.012,Ee.position.z=-.012,Ee.rotation.y=Math.PI,q.castShadow=Ee.castShadow=!0,oe.add(q,Ee),e.add(oe),oe},d=26,p=Array.from({length:d},(U,oe)=>u(oe)),_=pt(12),m=p.map(()=>[_(),_(),_(),_()]),g=Ss(),v=Es();e.add(g,v);let T=Nt(["Victorias de Dani","a las cartas"],{width:8,color:"#fff4e6",weight:900,font:"Fraunces",lh:1.1});T.position.set(0,6.3,0),e.add(T);let S=Kn(1,11,"gold");S.set(0),e.add(S);let b=new zs("#fff0c8",0,60,.34,.6,1);b.position.set(0,12,14),e.add(b,b.target);let M=Nt(["Y eso que no para","de hacer trampas"],{width:8,color:"#fff4e6"});M.position.set(0,6.9,1),e.add(M);let x=new at,y=new me(kg(),new Rt({vertexColors:!0,metalness:1,roughness:.18,envMapIntensity:2.2,side:wt}));y.castShadow=!0,x.add(y);let A=new me(new Ft(2.1,1.05,1.6),Pe("#3a1c2a",{roughness:.4}));A.position.y=.5,A.castShadow=!0,x.add(A);let L=Nt(["CAMPEONA","DE CARTAS"],{width:1.75,color:"#3a1c08",bg:void 0,weight:800,lh:1.1}),P=new me(new Mt(1.85,.86),Pe("#ffd76a",{roughness:.4}));P.position.set(0,.5,.81),L.position.set(0,.5,.83),x.add(P,L),e.add(x);let Q=new me(et([G(new mt(2.6,2.8,1.8,48),"#fff4e6",[0,.9,0]),G(new mt(2.62,2.62,.2,48),"#ffc857",[0,1.75,0])]),_t({roughness:.5}));Q.castShadow=Q.receiveShadow=!0,e.add(Q);let R=Kn(1,1.15,"rose");R.set(1),R.position.set(0,1.02,2.78),Q.add(R);let N=nn("Marina",7.6,"cream"),O=nn("las gana todas",9.2,"gold");N.position.set(0,7.4,.5),O.position.set(0,5.4,.5),e.add(N,O);let H=wp(190,4),I=Fn("#ffe08a",14,0);e.add(H,I);let F=An(i.foto.cartas,4.4);F&&e.add(F),n.frame=U=>Ht(t,24,U,10,17.4),n.update=U=>{let oe=U*gt,q=W(U,4,9.4)*(U<9.5?1:0),Ee=j.io(W(U,16.4,18));t.position.set(Math.sin(U*.3)*1.4*(1-q),ae(3,1.2,W(U,0,4))+Ee*.6,24-j.in2(q)*3+(U>9.5,0)-j.out3(W(U,9.5,10))*0),n.target.set(0,ae(-.4,0,Ee),0),pn(T,U,.6,12.4),p.forEach((Y,re)=>{let le=m[re],Ae=re/d*6.283+U*.55,Te=j.back(W(U,-.3+re*.05,1+re*.05),1.1),Ue=j.io(W(U,3+re*.03,4.4+re*.03)),fe=Math.cos(Ae)*4.1,Qe=-1.2+Math.sin(Ae*2+le[0])*1.9,be=Math.sin(Ae)*3.6-1,qe=U>9.5?j.out3(W(U,9.5,11)):0,V=W(U,10,12.6),st=ae(fe,0,Ue),Z=ae(Qe,-7.5+re*.05,Ue),Le=ae(be,1.5,Ue),de=ae(le[1]*.6,-Math.PI/2,Ue),ze=ae(Ae*1.5+U,Math.PI,Ue),Fe=ae(le[2]*3,le[3]*.12,Ue);if(qe>0){let Se=le[0]*6.28;st+=Math.cos(Se)*qe*(4+le[1]*5),Z+=qe*(5+le[2]*9)-V*V*22,Le+=Math.sin(Se)*qe*4,de+=qe*le[1]*9,Fe+=qe*7*le[2]}Y.visible=Z>-13&&Te>0,Y.position.set(st,Z-(1-Te)*12,Le),Y.rotation.set(de,ze,Fe),Y.scale.setScalar(.92)}),b.intensity=W(U,3.8,4.6)*(1-Ee)*430,b.target.position.set(U<9.4?Math.sin(U*3.3)*5.5:0,U<9.4?Math.cos(U*2.6)*2.5:0,0),b.position.x=U<9.4?Math.sin(U*2.1)*4:0,o.h.intensity=ae(1.1,.45,q)+Ee*.75,o.d.intensity=ae(2,.5,q)+Ee*.5;let B=U-9.5,K=j.in3(W(U,12.2,13.4));S.visible=B>-.32&&K<1;let te=j.in2(Ye((B+.32)/.32));S.position.set(0,-.5+K*-3,ae(13,.5,te)-K*8),S.scale.setScalar(B<0?1:(1+Math.exp(-B*3.4)*Math.cos(B*12)*.16)*(1-K)),S.rotation.y=B>0?Math.sin(B*1.1)*.28:0;let ie=j.back(W(U,12.4,13.6),1.2),ne=Ee;g.position.set(ae(0,-3.3,ne),-7.85-(1-ie)*6-0,2.6),g.scale.setScalar(ae(3.1,1.8,ne)),g.rotation.set(0,Math.sin(U*2.4)*.16+ne*.6,Math.sin(U*3)*.05*(1-ne)),g.mood(ae(.8,-.9,ne));let pe=U>13.4&&U<16.4?Math.sin(U*9)*.18:0;g.pose(ae(1.75,.4,ne)+pe,ae(1.75,.4,ne)-pe),g.visible=ie>0,pn(M,U,13,16.6),z.forEach((Y,re)=>{let le=U-(13.7+re*.3),Ae=le>0&&le<4;if(Y.visible=Ae,!Ae)return;let Te=re%2?1:-1,Ue=le*.8,fe=-3.9-Ue*Ue*3.4+Ue*2.2,Qe=fe<-7.6;Qe&&(fe=-7.6+re*.03),Y.position.set(Te*(1.75+Math.min(Ue,1.6)*(1+re*.22)),fe,3.4+Ue*.9+re*.14),Y.rotation.set(Qe?-1.5:-.2-Ue*.7,Qe?0:Ue*3*Te,Te*(Ue*1.4+re*.2)),Y.scale.setScalar(.58*j.back(Ye(le*3))*(1-W(U,16.8,17.4)))});let ee=j.back(W(U,16.8,18.2),1.1),he=j.back(W(U,17.4,18.8),1.3),ye=j.back(W(U,18.8,20.4),1.5),J=U>20?Math.abs(Math.sin(i.mb*Math.PI))*.28:0;Q.visible=U>16.7,Q.position.set(.7,-8.4-(1-ee)*5,1),v.visible=he>0,v.position.set(.7,-6.6+(1-he)*-7+J,1.2),v.scale.setScalar(2.35),v.mood(1),v.rotation.set(0,Math.sin(U*1.4)*.14,Math.sin(i.mb*Math.PI)*.04),v.pose(2.75,2.75),x.visible=ye>.001,x.position.set(.7,ae(10,-2.1,ye)+J,1.4),x.scale.setScalar(1.28),x.rotation.y=Math.sin(U*.9+i.idle*.7)*.5+(1-ye)*5,I.position.set(.7,1.2,-1.5),I.material.opacity=.75*W(U,19,20.4),H.run((U-20)*gt*1,.7,-2,2),tn(N,U,17.6,99,{fx:"drop"}),tn(O,U,19.4,99,{fx:"pop",st:.07}),ui(F,U,20.6,24.6,-2.6,1,4.5,.12,.8,-1),s.a.value.copy(r[0]).lerp(a[0],Ee),s.b.value.copy(r[1]).lerp(a[1],Ee),s.ga.value=.2+.35*(B>0?Math.exp(-B*1.5):0)+Ee*.25,s.rays.value=.12*Math.max(B>0&&U<13?1-W(U,12.2,13):0,W(U,18.6,19.4)),s.rt.value=(oe+i.idle*.4)*.25,n.shake=.1*q*q+(B>0?.55*Math.exp(-B*3.2):0)};let z=Array.from({length:7},(U,oe)=>u(oe%4));return n}var ni=(i,e,t,n=.06)=>new Pn(i,e,t,3,n),to=(i,e,t,n=24)=>new mt(i,e,t,n);var Gg=[()=>et([G(ni(1,1.7,1),"#ffffff",[0,.85,0]),G(ni(1.02,.6,1.02),"#3f8cff",[0,.62,0]),G(new mt(.02,.72,.5,4),"#fff",[0,1.92,0],[0,.785,0]),G(ni(1,.24,.08),"#3f8cff",[0,2.2,0])]),()=>et([G(new Qt(.34,2.3,8,18),"#dc9a4e",[0,.36,0],[0,.3,Math.PI/2]),...[-.8,-.3,.2,.7].map(i=>G(new Qt(.05,.36,4,8),"#ffe0a8",[i,.68,-i*.3],[1.2,0,.7]))]),()=>et([G(ni(2,.26,2),"#ff5f5f",[0,.14,0]),G(to(.72,.72,.05,30),"#ffd36a",[0,.29,0]),...[[.2,.2],[-.3,.1],[0,-.35],[.4,-.2]].map(i=>G(to(.13,.13,.06,14),"#c23a2a",[i[0],.31,i[1]]))]),()=>eo[2]().translate(0,.75,0),()=>et([G(new zt(.95,.28,12,22,2.2),"#ffd83f",[0,-.3,0],[0,0,.48]),G(new zt(.95,.27,12,22,2.1),"#ffc91f",[.05,-.32,.35],[.1,0,.55]),G(to(.08,.1,.25,8),"#6a4a1a",[-.86,.18,0],[0,0,.5])]),()=>bu().translate(0,.55,0),()=>eo[8]().translate(0,.9,0)];function Vg(){let[t,n]=Gt(760,1720);n.fillStyle="#fffdf8",n.fillRect(0,0,760,1720),n.fillStyle="#2a1a30",n.textBaseline="middle";let s=(f,u=700)=>n.font=`${u} ${f}px "Space Mono"`,r=110,a=(f,u,d)=>{s(u),n.textAlign="center",n.fillText(f,760/2,r),r+=d};n.font="900 88px Fraunces",n.textAlign="center",n.fillText("S\xFAper Nosotros",760/2,r),r+=92,a("PLEGAMOS Y A CENAR",32,60);let o=()=>{s(34),n.textAlign="center",n.fillText("- - - - - - - - - - - - - - -",760/2,r),r+=66};o();let l=(f,u,d)=>{s(40),n.textAlign="left",n.fillText(f+" "+u,46,r),n.textAlign="right",n.fillText(d,714,r),r+=78};l("18","Hamburguesitas","\xF1am"),l("24","Tacos Galos","ANULADO"),l("?","McDonald\u2019s","muchos"),l("2","Casa Balbino","repetimos"),l("15","Cacharros sucios","ejem"),l("26","Caras raras","gratis"),l("4","Peleas por celos","\xBFpor?"),l("0","Victorias de Dani","ni una"),o(),l("","\xABLo que t\xFA quieras\xBB","siempre"),l("","Y luego: \xABno\xBB","tambi\xE9n"),o(),s(52),n.textAlign="left",n.fillText("TOTAL",46,r+10),n.font="900 78px Fraunces",n.textAlign="right",n.fillText("t\xFA y yo",714,r+8),r+=112,o(),a("CAMBIOS Y DEVOLUCIONES:",34,48),a("NO SE ADMITEN",34,86);let c=pt(6),h=110;for(;h<650;){let f=3+(c()*4|0)*3;n.fillRect(h,r-20,f,150),h+=f+4+(c()*3|0)*3}r+=172,a("0812 2025 \xB7 GRACIAS POR VENIR",30,60),n.globalCompositeOperation="destination-out";for(let f=0;f<=760;f+=38)for(let[u,d]of[[0,1],[1720,-1]])n.beginPath(),n.moveTo(f-19,u),n.lineTo(f,u+22*d),n.lineTo(f+19,u),n.fill();return{t:jt(t),r:1720/760}}function Bp(i){let e=new Lt,t=new ft(36,1,.1,200),n={scene:e,cam:t,target:new D},s=Bt(e,"#bff2d6","#3fc88f","#ffffff",.35,[.5,.62],.45);e.environment=i.env,e.environmentIntensity=.25,Ot(e,{hemi:1.65,sky:"#fff",ground:"#7fd0a8",dir:2.5,pos:[5,13,11],size:12});let r=new at;e.add(r);let a=new me(et([G(ni(26,3.4,4.6,.2),"#fff4e6",[0,-2.05,0]),G(ni(26.1,.5,4.7,.1),"#ff5f97",[0,-1.2,0]),G(ni(26,.24,.3,.08),"#e6dfee",[0,.1,2.2]),G(ni(26,.24,.3,.08),"#e6dfee",[0,.1,-2.2])]),_t({roughness:.45}));a.receiveShadow=a.castShadow=!0,r.add(a);let[o,l]=Gt(256,64);l.fillStyle="#35263f",l.fillRect(0,0,256,64),l.fillStyle="#43324e";for(let R=0;R<8;R++)l.fillRect(R*32,0,14,64);let c=jt(o,{wrapS:ns});c.repeat.set(10,1);let h=new me(new Mt(26,4.1),new Rt({map:c,roughness:.85}));h.rotation.x=-Math.PI/2,h.position.y=.02,h.receiveShadow=!0,r.add(h);let f=new me(et([G(ni(.9,5.6,.6,.2),"#5a1a6a",[0,2.2,-2.9]),G(ni(2.3,1.15,3.3,.3),"#5a1a6a",[0,4.75,-1.3]),G(ni(1.7,.5,.1,.06),"#2a0f2e",[0,4.8,.36]),G(ni(1.5,.12,1.6,.05),"#ffc857",[0,4.14,-.7])]),_t({roughness:.35}));f.castShadow=!0,r.add(f);let u=new me(new Mt(1.45,.3),new Xt({color:"#3fe08f"}));u.position.set(0,4.8,.43),r.add(u);let d=new qt;d.moveTo(-.2,4.1),d.lineTo(.2,4.1),d.lineTo(1.75,.05),d.lineTo(-1.75,.05),d.closePath();let p=new me(new Ii(d),new kt({transparent:!0,depthWrite:!1,side:wt,blending:_i,uniforms:{o:{value:.5},c:{value:Ze("#ff1f45")}},vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float o;uniform vec3 c;void main(){float y=u.y/4.1,w=mix(1.75,.2,y),k=abs(u.x)/w;float l=.16+.5*pow(k,8.)+.9*smoothstep(.05,.0,y-.012)+.25*y;gl_FragColor=vec4(c,l*o*.75);
#include <colorspace_fragment>
}`}));p.position.z=.2,r.add(p);let _=en("Paso por caja",{width:7,depth:.34,mat:Pe("#ff3f7f",{roughness:.35}),side:Pe("#8a1040")});_.position.set(0,7.3,-1),r.add(_);let m=Fn("#ff3a5a",5,0);m.position.set(0,.4,0),r.add(m);let g=_t({roughness:.4}),v=Gg.map((R,N)=>{let O=new me(R(),g);return O.castShadow=O.receiveShadow=!0,r.add(O),O}),T=new at;T.position.set(0,-1.2,5.2),e.add(T);let S=new me(et([G(ni(8.8,3,3,.4),"#5a1a6a",[0,-1.6,0]),G(ni(7.9,.24,.7,.1),"#2a0f2e",[0,-.08,0]),G(to(.22,.22,.12,18),"#ffc857",[3.5,-1.2,1.52],[Math.PI/2,0,0]),G(to(.22,.22,.12,18),"#3fe08f",[2.8,-1.2,1.52],[Math.PI/2,0,0])]),_t({roughness:.35}));S.castShadow=S.receiveShadow=!0,T.add(S);let b=Vg(),M=7.3,x=M*b.r,y=110,A=new Mt(M,x,1,y),L=A.attributes.position,P=new me(A,new Rt({map:b.t,side:wt,roughness:.9,alphaTest:.5}));P.castShadow=!0,P.receiveShadow=!0,P.frustumCulled=!1,T.add(P),n.frame=R=>{n.h=Ht(t,24,R,10,17)},n.h=17;let Q=R=>{let N=Math.floor(R),O=R-N;return N+j.io(Ye(O/.72))};return n.update=R=>{let N=R*gt,O=Q(Math.min(R,9))-1,H=j.io(W(R,7.2,9.2));t.position.set(ae(ae(-3.6,3.6,j.ios(W(R,0,8))),.4,H),ae(7,4,H)+j.io(W(R,9,13.4))*2.3,ae(20,29,H)),n.target.set(0,ae(2.1,1.5,H)+j.io(W(R,9,13.4))*3,ae(0,5,H)),c.offset.x=-(O*3.7)/2.6%1,v.forEach((B,K)=>{let te=K-O,ie=-te*3.7;B.position.set(ie,.03+Math.max(0,Math.sin(Ye(1-Math.abs(te)*2.2)*Math.PI/2))*.15,0),B.rotation.y=K*1.1+te*.35,B.visible=Math.abs(ie)<13;let ne=R-Math.floor(R)<.4?Math.sin(R%1*2.5*Math.PI)*.05:0;B.scale.set(1.12+ne,1.12-ne,1.12+ne)});let I=R>=1&&R<8?Kt(i.mb,6):0;p.material.uniforms.o.value=.45+I*1.6,m.material.opacity=I,u.material.color.set(I>.25?"#ffffff":"#3fe08f"),_.letters.forEach((B,K)=>{let te=j.elastic(W(R,.3+K*.09,2.4+K*.09)),ie=j.in3(W(R,7+K*.05,8.2+K*.05)),ne=R>2?Math.sin(R*Math.PI*2+K)*.05*Math.min(1,(R-2)/3):0;B.visible=R>.3+K*.09&&ie<1,B.scale.setScalar(Math.max(.001,te)),B.position.set(B.home.x,B.home.y+ie*7+ne,0),B.rotation.z=(1-te)*.8+ne*1.6+ie*(K%2?1:-1)}),m.scale.setScalar(3+I*6),r.position.y=-6*j.io(W(R,8,10))*.5,r.position.z=-6*H,T.position.y=ae(-13,-5.4,j.back(W(R,7.4,9),1.2));let F=W(R,8.6,13.2)*26,z=Math.floor(F),U=Ye((z+j.out3(Ye((F-z)*1.7)))/26)*x,oe=j.in3(W(R,14.6,16));for(let B=0;B<=y;B++){let K=B/y*x,te=U-K,ie=0,ne=0;if(te<=0)ie=-.4,ne=0;else{let pe=Ye(1.25-K/3.2)*ae(1,.18,W(R,11,14)),ee=Ye(te/2);ie=te-pe*ee*1.1*Ye(1-K/3.4)**1.5,ne=pe*ee*2.2*Ye(1-K/3.6)**2+Math.sin(te*.55+N*2.2)*.12*Ye(te/4)+te*te*.006}for(let pe=0;pe<2;pe++)L.setY(B*2+pe,ie),L.setZ(B*2+pe,ne)}L.needsUpdate=!0,A.computeVertexNormals();let q=R>8.6&&R<13.2?Math.sin(R*80)*.03:0;S.position.x=q,P.position.set(q,oe*2,oe*5),P.rotation.z=Math.sin(R*7)*0+oe*.25,P.rotation.x=-oe*.5;let Ee=j.back(W(R,13,13.5),3);n.shake=.05*I+(R>13.2?.22*Math.exp(-(R-13.2)*3.5):0)+(q?.025:0)},n}function Hp(i){let e=new Lt,t=new ft(36,1,.1,200),n={scene:e,cam:t,target:new D},s=Bt(e,"#232a55","#5b4a86","#fff",0,[.5,.72],.6),r=Ze("#1f2550"),a=Ze("#5b4a86"),o=Ze("#5cc8ff"),l=Ze("#ffe0ec"),c=Ot(e,{hemi:1.1,sky:"#c0c8ff",ground:"#6a4a9a",dir:1.4,pos:[-5,13,12],size:12}),h=new me(new mt(9,9,1,64),Pe("#7a62b0",{roughness:.8}));h.position.y=-7.6,h.receiveShadow=!0,h.scale.z=.6,e.add(h);let f=Ze("#6a58a0"),u=Ze("#8fdc9a"),d=new at;e.add(d);let p=pt(12),_=new Rt({color:"#8d92c4",roughness:.95}),m=et([[0,0,0,1.5],[1.6,-.2,0,1.15],[-1.6,-.25,0,1.2],[2.7,-.55,0,.78],[-2.75,-.55,0,.8],[.75,.95,-.2,1.15],[-.8,.85,-.2,1.2],[0,-.5,.4,1.2],[1.1,-.65,.3,.95],[-1.1,-.65,.3,.95]].map(fe=>G(new dt(fe[3],28,20),"#fff",fe.slice(0,3)))),g=new me(m,_);g.castShadow=!0,g.receiveShadow=!0,d.add(g);let v=Pe("#2a0f2e",{roughness:.3}),T=new at;T.position.set(0,-.25,1.55),d.add(T);let S=[1,-1].map(fe=>{let Qe=new me(new dt(.17,18,14),v);Qe.position.set(fe*.62,.12,.12),T.add(Qe);let be=new me(new dt(.055,10,8),new Xt({color:"#fff"}));return be.position.set(.05,.06,.14),Qe.add(be),Qe}),b=[1,-1].map(fe=>{let Qe=new me(new Qt(.065,.5,6,10),v);Qe.rotation.z=Math.PI/2;let be=new at;return be.position.set(fe*.62,.48,.15),be.add(Qe),be.k=fe,T.add(be),be}),M=new me(new zt(.3,.06,10,24,Math.PI),v);M.position.set(0,-.35,.18),T.add(M);let x=[1,-1].map(fe=>{let Qe=new me(new gi(.2,20),new Xt({color:"#ff7fa8",transparent:!0,opacity:0,depthWrite:!1}));return Qe.position.set(fe*1.02,-.18,.1),Qe.rotation.y=fe*.5,T.add(Qe),Qe}),y=260,A=ci(new Qt(.028,.6,2,5),new Xt({color:"#aebcff",transparent:!0,opacity:.6}),y,!1);e.add(A);let L=Array.from({length:y},()=>[(p()-.5)*15,p(),(p()-.5)*9,.8+p()*.6]),P=fe=>{let Qe=pt(fe),be=[[0,0]];for(let Z=1;Z<=7;Z++)be.push([(Qe()-.5)*1.9,-Z*1.25]);let qe=new qt,V=Z=>.34*(1-Z/8);be.forEach((Z,Le)=>Le?qe.lineTo(Z[0]-V(Le),Z[1]):qe.moveTo(Z[0]-V(Le),Z[1]));for(let Z=7;Z>=0;Z--)qe.lineTo(be[Z][0]+V(Z),be[Z][1]);let st=new me(new Ii(qe),new Xt({color:"#fff6c0",transparent:!0,side:wt}));return e.add(st),st},Q=[P(3),P(8),P(5)],R=Fn("#d0d8ff",22,0);R.position.set(0,3,-3),e.add(R);let N=[8.6,5.2],O=[-2.45,2.45],H=[["caras","raras"],["peleas","por celos"]],I=["26","4"],F=["#ff4f6f","#ffc857"],z=[2,7.4,-99],U=N.map((fe,Qe)=>{let be=new at,qe=new me(new Pn(4.3,fe,2.4,5,.25),Pe(F[Qe],{roughness:.4}));qe.position.y=fe/2,qe.castShadow=qe.receiveShadow=!0,be.add(qe);let V=Kn(2,Qe?2.7:2.35,Qe?"plum":"cream");V.set(+I[Qe]),V.position.set(0,fe-1.45,1.3),be.add(V),V.traverse(Z=>{if(Z.isMesh)for(let Le of[].concat(Z.material))Le.emissive&&(Le.emissive.copy(Le.color),Le.emissiveIntensity=.3)});let st=Nt(H[Qe],{width:Qe?3.6:2.8,color:Qe?"#2a0f2e":"#fff4e6",weight:900,font:"Fraunces",lh:1.05});return st.position.set(0,fe-3.65,1.23),be.add(st),be.position.set(O[Qe],-7.1,.4),e.add(be),be.n=V,be}),oe=26,q=[[">","<","u"],["o","O","s"],["-","o","l"],["x","x","o"],["^","-","p"],["o","o","z"]].map(([Qe,be,qe],V)=>{let[st,Z]=Gt(256,256);Z.translate(128,128),Z.strokeStyle=Z.fillStyle="#2a0f2e",Z.lineWidth=13,Z.lineCap=Z.lineJoin="round";let Le=(de,ze)=>{if(Z.beginPath(),de===">")Z.moveTo(ze-20,-52),Z.lineTo(ze+16,-32),Z.lineTo(ze-20,-12),Z.stroke();else if(de==="<")Z.moveTo(ze+20,-52),Z.lineTo(ze-16,-32),Z.lineTo(ze+20,-12),Z.stroke();else if(de==="-")Z.moveTo(ze-22,-30),Z.lineTo(ze+22,-30),Z.stroke();else if(de==="^")Z.moveTo(ze-22,-20),Z.lineTo(ze,-46),Z.lineTo(ze+22,-20),Z.stroke();else if(de==="x")Z.moveTo(ze-18,-48),Z.lineTo(ze+18,-14),Z.moveTo(ze+18,-48),Z.lineTo(ze-18,-14),Z.stroke();else{let Fe=de==="O"?32:18;Z.fillStyle="#fff",Z.arc(ze,-32,Fe+7,0,7),Z.fill(),Z.fillStyle="#2a0f2e",Z.beginPath(),Z.arc(ze+(de==="O"?6:-3),-32,Fe*.55,0,7),Z.fill()}};return Le(Qe,-44),Le(be,44),Z.beginPath(),qe==="u"?(Z.arc(0,60,30,3.4,6),Z.stroke()):qe==="s"?(Z.moveTo(-40,46),Z.bezierCurveTo(-18,18,16,76,42,42),Z.stroke()):qe==="l"?(Z.moveTo(-34,54),Z.lineTo(38,38),Z.stroke()):qe==="o"?(Z.ellipse(0,50,20,26,0,0,7),Z.fill()):qe==="p"?(Z.arc(0,30,38,.1,3.04),Z.stroke(),Z.fillStyle="#ff5f7f",Z.beginPath(),Z.roundRect(4,52,32,44,16),Z.fill()):(Z.moveTo(-44,46),[-22,0,22,44].forEach((de,ze)=>Z.lineTo(de,ze%2?46:62)),Z.stroke()),new Xt({map:jt(st),transparent:!0,depthWrite:!1})}),Ee=new dt(.62,24,18),B=["#ffd23f","#ff9ac0","#8fe0c0","#c9a7ff","#ffb06a"].map(fe=>Pe(fe,{roughness:.45})),K=new Mt(1.12,1.12),te=Array.from({length:oe},(fe,Qe)=>{let be=new at,qe=new me(Ee,B[Qe%5]);qe.castShadow=!0;let V=new me(K,q[Qe%6]);return V.position.z=.6,be.add(qe,V),e.add(be),be.q=[(p()-.5)*8.6,p(),p(),p()],be}),ie=[An(i.foto.cara1,3.3,"Prueba n.\xBA 1"),An(i.foto.cara2,3.3,"Prueba n.\xBA 2"),An(i.foto.cara3,3.3,"Prueba n.\xBA 3"),An(i.foto.cara4,3.3,"Prueba n.\xBA 4")];ie.forEach(fe=>fe&&e.add(fe));let ne=Nt(["Dani todav\xEDa","no sabe qu\xE9","ha hecho"],{width:4.9,color:"#fff4e6",lh:1.15});ne.position.set(2.3,.15,2),e.add(ne);let pe=bn(120,{additive:!1});e.add(pe);let ee=Array.from({length:120},(fe,Qe)=>[p()*6.28,p(),p(),Qe%2]);for(let fe=0;fe<120;fe++)pe.setC(fe,Ze("#cbb8ee"));let he=new at,ye=new me(et(Array.from({length:12},(fe,Qe)=>{let be=Qe/12*6.283;return G(new jn(.42,1.3,4),"#ffb02e",[Math.cos(be)*2.75,Math.sin(be)*2.75,0],[0,0,be-Math.PI/2],[1,1,.4])})),_t({roughness:.5,emissive:"#ff9a1f",emissiveIntensity:.35})),J=new me(new dt(1.95,40,28),Pe("#ffd23f",{roughness:.5,emissive:"#ffb01f",emissiveIntensity:.45}));he.add(ye,J),e.add(he);let Y=["#ff5f6f","#ff9a3d","#ffd84f","#5fd68a","#4fb8ff","#a07fff"].map((fe,Qe)=>{let be=new me(new zt(6.1-Qe*.42,.215,12,90,Math.PI),Pe(fe,{roughness:.5}));return be.position.set(0,-7,-4.4),be.scale.set(1,1.62,1),e.add(be),be.n=be.geometry.index.count,be}),re=en("Enfados",{width:7.4,depth:.32,mat:Pe("#ffffff",{roughness:.4}),side:Pe("#6a5aa8")}),le=en("\xA1Resueltos!",{width:9,depth:.32,mat:Pe("#ff3f7f",{roughness:.35}),side:Pe("#8a1040")});re.position.set(0,7,-.4),le.position.set(0,7,-.4),e.add(re,le);let Ae=Ms(14,i.wing,{irid:.5,lum:1.1,detail:5});e.add(Ae);let Te=Array.from({length:14},()=>[p()*6.28,2+p()*3.4,p(),.5+p()*.5]);n.frame=fe=>Ht(t,25,fe,10.2,17.6);let Ue=new $e;return n.update=fe=>{let Qe=fe*gt,be=j.io(W(fe,12.4,14.2)),qe=fe-4.2,V=0,st=0;Q.forEach((Se,C)=>{if(C>1){Se.visible=!1;return}let E=fe-z[C];Se.visible=E>-.02&&E<.7,Se.position.set(O[C]*.9,3.4,-.9),Se.scale.set(C%2?-1:1,1.06,1),Se.material.opacity=E<.24?1:Math.sin(E*60)>-.2?.95:.25,E>=0&&(st+=Math.exp(-E*4.5)*(.7+.3*Math.sin(E*50)),V+=.5*Math.exp(-E*3.2))}),fe<1&&(st+=Math.exp(-Math.abs(fe-.4)*7)*.5),Ue.copy(r).lerp(o,be),s.a.value.copy(Ue).lerp(new $e("#aab4ff"),st*.5),Ue.copy(a).lerp(l,be),s.b.value.copy(Ue).lerp(new $e("#e0dcff"),st*.5),s.g.value.set("#fff3b0"),s.ga.value=be*.55,s.gp.value.set(.62,.74),s.rays.value=be*.14,s.rt.value=Qe*.25,c.h.intensity=ae(1.05,2.1,be)+st*1.3,c.d.intensity=ae(1.2,2.5,be)+st*2,h.material.color.copy(f).lerp(u,be),R.material.opacity=st*.7,t.position.set(Math.sin(fe*.35)*1.8,ae(-1,1.2,j.io(W(fe,0,3))),25),n.target.set(0,0,0),U.forEach((Se,C)=>{let E=fe-z[C],$=E<0?ae(22,0,j.in2(Ye(1+E/.55))):0;Se.visible=E>-.6;let we=E>=0?Math.exp(-E*4)*Math.cos(E*13)*.2:-.08;Se.position.y=-7.1+$+be*Math.max(0,Math.sin(i.mb*Math.PI-C*.5))*.28*(1-W(fe,18.5,19.5)),Se.scale.set(1+we*.6,1-we,1+we*.6);let _e=j.in3(W(fe,18.3+C*.2,19.8+C*.2));Se.position.y-=_e*11});for(let Se=0;Se<120;Se++){let C=ee[Se],E=fe-z[C[3]],$=Ye(E/1.5);pe.setP(Se,O[C[3]]+Math.cos(C[0])*(1.4+j.out3($)*2.2),-6.9+C[1]*j.out3($)*1.5,1+Math.sin(C[0])*(1+j.out3($)*1.6),E>0?(1-$)*(.5+C[2]*.7):0)}pe.flush();let Z=1-be,Le=Math.sin(Qe*1.1)*.35;d.position.set(Le+ae(0,-1.4,be),ae(9,3.7,j.back(W(fe,-.5,1),1.2))-0+Math.sin(Qe*2)*.12-st*.25-ae(0,.35,be),-.9),d.scale.set(1.12+st*.05,1.12-st*.07+Math.sin(Qe*4)*.012,1.12),d.rotation.z=Math.sin(Qe*1.4)*.04,_.color.set("#7f86bd").lerp(Ue.set("#ffffff"),be),b.forEach(Se=>{Se.rotation.z=Se.k*ae(.42,-.22,be),Se.position.y=ae(.42,.56,be)+st*.05}),M.rotation.z=ae(0,Math.PI,j.io(W(fe,12.8,13.6))),M.position.y=ae(-.52,-.25,be),M.scale.setScalar(ae(1,1.15,be)),x.forEach(Se=>Se.material.opacity=be*.75);let de=i.idle%3.1<.12?.1:1;S.forEach(Se=>Se.scale.y=de*ae(.85,1.1,be));let ze=1-W(fe,12.2,13.4);if(A.visible=ze>0,ze>0){for(let Se=0;Se<y;Se++){let C=L[Se],E=((C[1]*17-(Qe+i.idle*.35)*19*C[3])%17+17)%17-7;yi(A,Se,C[0]+(E+7)*.12,E+.3,C[2]-1,0,0,-.12,E<ae(-8,11,ze)||ze===1?1:.001)}A.instanceMatrix.needsUpdate=!0}let Fe=j.back(W(fe,12.6,14.4),1.3);he.position.set(2.7,ae(-4,5.1,Fe)-.4,-3.2),he.scale.setScalar(Math.max(.001,Fe*1.05)),ye.rotation.z=(Qe+i.idle*.5)*.9,ye.scale.setScalar(1+.1*Kt(i.mb,4)),he.visible=fe>12.5,Y.forEach((Se,C)=>{let E=j.io(W(fe,13.2+C*.14,15.2+C*.14));Se.visible=E>0,Se.geometry.setDrawRange(0,Math.floor(Se.n*1)),Se.rotation.z=Math.PI*(1-E)*1.02,Se.position.y=-7-(1-E)*1.5-j.in3(W(fe,18.6,20))*12}),re.letters.forEach((Se,C)=>{let E=j.back(W(fe,.5+C*.09,1.4+C*.09),2),$=j.in2(W(fe,3.2+C*.05,4.1+C*.05));Se.visible=E>0&&$<1,Se.scale.setScalar(Math.max(.001,E)),Se.position.set(Se.home.x+Math.sin(fe*40+C*2)*st*.05,Se.home.y-$*6,0),Se.rotation.z=Math.sin(fe*33+C)*st*.16+$*(C%2?2:-2)}),le.letters.forEach((Se,C)=>{let E=j.elastic(W(fe,13.8+C*.08,16+C*.08)),$=j.in3(W(fe,18.5+C*.03,19.8));Se.visible=fe>13.8+C*.08,Se.scale.setScalar(Math.max(.001,E)),Se.position.set(Se.home.x,Se.home.y+Math.sin(fe*Math.PI+C*.6)*.05+$*5,0),Se.rotation.z=(1-E)*.8}),Ae.visible=fe>13.2,Ae.u.t.value=Qe+i.idle,Te.forEach((Se,C)=>{let E=j.out3(W(fe,13.6+C*.12,16.2+C*.12)),$=Se[0]+Qe*(.5+Se[2]*.5);yi(Ae,C,Math.cos($)*Se[1]*1.2*E+d.position.x*(1-E),ae(3,-2.5+Se[2]*8+Math.sin($*2)*.6,E),2+Math.sin($)*2,-.7,0,-Math.sin($)*.6,(.55+Se[3]*.5)*Math.min(1,E*3)+.001)}),Ae.touch(),te.forEach((Se,C)=>{let E=Se.q,$=fe-(2.4+C*.17),we=$>0&&$<4.4;if(Se.visible=we,!we)return;let _e=$*.9,De=8.5,Ne=-6.4,xe=De-_e*_e*22;if(xe<Ne){let ge=_e-.823;xe=Ne+Math.abs(Math.sin(ge*3.1))*3.4*Math.exp(-ge*1.1)}Se.position.set(E[0]+Math.max(0,_e-.8)*(E[1]-.5)*5,xe,3.4+E[2]*2.4+Math.max(0,_e-.8)*1.2),Se.rotation.set(0,Math.sin($*2+C)*.4,Math.sin($*3+C)*.7),Se.scale.setScalar((.8+E[3]*.45)*(1-W($,3.8,4.4)))}),U[0].n.set(Math.max(0,Math.min(26,Math.floor((fe-2.2)/.17)))||0),fe>7&&U[0].n.set(26),U[0].visible=fe>1.4,[[0,-1.85,2.3,.07,-1,3.4],[1,1.85,2.6,-.06,1,3.8],[2,-1.8,-2.75,-.05,-1,4.2],[3,1.9,-2.5,.07,1,4.6]].forEach(([Se,C,E,$,we,_e])=>ui(ie[Se],fe,_e,6.6+Se*.12,C,E,5+Se*.12,$,1,we)),pn(ne,fe,8.6,12),n.shake=V},n}var It=720,On=1080,Wg=54;function zp(i,e){i.save(),i.beginPath(),i.roundRect(0,0,It,On,Wg),i.clip(),i.fillStyle=e,i.fillRect(0,0,It,On)}function Xg(i){let[e,t]=Gt(It,On),[n,s]=Gt(It,On);zp(t,"#2a0f3a");let r=t.createLinearGradient(0,0,It,On);r.addColorStop(0,"#5a1f7a"),r.addColorStop(.5,"#c22f7a"),r.addColorStop(1,"#ff8a5a"),t.fillStyle=r,t.fillRect(0,0,It,On),t.save(),t.translate(It/2,440);for(let c=0;c<36;c++)t.rotate(Math.PI/18),t.fillStyle=c%2?"rgba(255,220,150,.22)":"rgba(255,255,255,.05)",t.beginPath(),t.moveTo(0,0),t.lineTo(-48,-900),t.lineTo(48,-900),t.fill();t.restore();let a=i.image;t.save(),t.translate(It/2,150),t.shadowColor="rgba(30,0,40,.55)",t.shadowBlur=40,t.shadowOffsetY=20,t.drawImage(a,0,0,300,560),t.scale(-1,1),t.drawImage(a,0,0,300,560),t.restore(),t.fillStyle="#2a0f2e",t.beginPath(),t.ellipse(It/2,470,14,112,0,0,7),t.fill(),t.beginPath(),t.arc(It/2,352,24,0,7),t.fill(),t.lineWidth=6,t.strokeStyle="#2a0f2e",t.lineCap="round";for(let c of[1,-1])t.beginPath(),t.moveTo(It/2+c*8,336),t.quadraticCurveTo(It/2+c*20,250,It/2+c*92,205),t.stroke(),t.beginPath(),t.arc(It/2+c*92,205,9,0,7),t.fill();let o=(c,h)=>{c.strokeStyle=h,c.lineWidth=10,c.beginPath(),c.roundRect(30,30,It-60,On-60,34),c.stroke(),c.lineWidth=4,c.beginPath(),c.roundRect(50,50,It-100,On-100,24),c.stroke();for(let[f,u]of[[50,50],[It-50,50],[50,On-50],[It-50,On-50]])c.fillStyle=h,c.beginPath(),c.arc(f,u,22,0,7),c.fill()};o(t,"#ffd98a"),t.fillStyle="#fff4e6",t.beginPath(),t.roundRect(86,772,It-172,206,28),t.fill(),t.fillStyle="#8a1f55",t.textAlign="center",t.font="800 31px Manrope",t.letterSpacing="7px",t.fillText("TU TIPO DE NOVIA",It/2+3,820),t.letterSpacing="0px",t.fillStyle="#2a0f2e",t.font="900 76px Fraunces",t.fillText("La Mariposa",It/2,886),t.fillStyle="#8a1f55",t.font="800 30px Manrope",t.fillText("Campeona de cartas",It/2,929),t.fillText("Enemiga del Taco Galo",It/2,964),t.restore(),s.fillStyle="#8c8c8c",s.fillRect(0,0,It,On),o(s,"#fff"),s.fillStyle="#151515",s.beginPath(),s.roundRect(86,772,It-172,206,28),s.fill();let l=hi(512);return s.save(),s.globalAlpha=1,s.drawImage(l,It/2-300,150,600,560),s.restore(),[jt(e),jt(n,{colorSpace:Fi})]}function qg(){let[i,e]=Gt(It,On);zp(e,"#5a1a6a");let t=hi(256),[n,s]=Gt(256,256);s.drawImage(t,0,0),s.globalCompositeOperation="source-in",s.fillStyle="#ff7fae",s.fillRect(0,0,256,256);for(let r=0;r<10;r++)for(let a=0;a<7;a++)e.globalAlpha=(a+r)%2?.9:.45,e.drawImage(n,a*110-20+r%2*55,r*112-20,84,84);return e.globalAlpha=1,e.strokeStyle="#ffd98a",e.lineWidth=12,e.beginPath(),e.roundRect(30,30,It-60,On-60,34),e.stroke(),e.fillStyle="#ffd98a",e.beginPath(),e.arc(It/2,On/2,150,0,7),e.fill(),e.fillStyle="#5a1a6a",e.beginPath(),e.arc(It/2,On/2,134,0,7),e.fill(),e.drawImage(n,It/2-105,On/2-105,210,210),e.restore(),jt(i)}function kp(i){let e=new Lt,t=new ft(36,1,.1,200),n={scene:e,cam:t,target:new D},s=Bt(e,"#3a1470","#12062e","#ff5fa8",.4,[.5,.52],.42),[r,a]=Xg(i.wing),o=qg(),l=6.2,c=l*On/It,h=new Mt(l,c,1,1),f="varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",u=new kt({uniforms:{map:{value:r},mask:{value:a},t:{value:0},k:{value:1}},vertexShader:f,fragmentShader:`varying vec2 u;varying vec3 n,v;uniform sampler2D map,mask;uniform float t,k;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
    void main(){vec4 c=texture2D(map,u);if(c.a<.5)discard;float m=texture2D(mask,u).r;vec3 N=normalize(n);vec2 tl=vec2(dot(N,normalize(cross(vec3(0,1,0),v))),N.y-v.y)*1.0;
    float w=u.x*1.3+u.y*.9+tl.x*2.6+tl.y*2.;vec3 rb=.5+.5*cos(6.283*(w*1.35+vec3(0.,.33,.67)));
    vec2 gq=u*vec2(26.,39.);vec2 id=floor(gq);float tri=step(fract(gq.x)+fract(gq.y),1.);float r=h(id+tri*17.);float sp=pow(.5+.5*sin(r*6.283+w*13.),10.);
    float gl=exp(-pow((u.x+u.y*.55-.75+tl.x*2.8+tl.y)*3.2,2.));
    vec3 col=c.rgb*(.72+.5*max(0.,dot(N,normalize(vec3(.2,.4,1.)))));col+=rb*m*(.16+.42*gl)*k;col+=(rb*.6+.5)*sp*m*(.25+.75*gl)*k;col+=vec3(1.)*pow(gl,6.)*.3*k;
    gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`}),d=new kt({uniforms:{map:{value:o}},vertexShader:f,fragmentShader:`varying vec2 u;varying vec3 n,v;uniform sampler2D map;void main(){vec4 c=texture2D(map,u);if(c.a<.5)discard;float f=max(0.,dot(normalize(n),normalize(vec3(.3,.5,1.))));float s=pow(max(0.,dot(reflect(-v,normalize(n)),normalize(vec3(.2,.6,1.)))),30.);gl_FragColor=vec4(c.rgb*(.45+.7*f)+s*.35,1.);
#include <colorspace_fragment>
}`}),p=new qt,_=l/2-.02,m=c/2-.02,g=.44;p.moveTo(-_+g,-m),p.lineTo(_-g,-m),p.absarc(_-g,-m+g,g,-Math.PI/2,0),p.lineTo(_,m-g),p.absarc(_-g,m-g,g,0,Math.PI/2),p.lineTo(-_+g,m),p.absarc(-_+g,m-g,g,Math.PI/2,Math.PI),p.lineTo(-_,-m+g),p.absarc(-_+g,-m+g,g,Math.PI,Math.PI*1.5);let v=new dn(p,{depth:.07,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.035),T=new Xt({color:"#ffd98a"}),S=9,b=Array.from({length:S},(R,N)=>{let O=new at,H=new me(h,u),I=new me(h,d);return H.position.z=.04,I.position.z=-.04,I.rotation.y=Math.PI,O.add(new me(v,T),H,I),e.add(O),O}),M=4;Ot(e,{hemi:1.6,dir:2.4,pos:[2,8,14],shadow:!1});let x=en("\xBFQui\xE9n eres?",{width:9,depth:.3,mat:Pe("#ffc857",{roughness:.35}),side:Pe("#a04a1a"),shadow:!1});x.position.set(0,6.6,0),e.add(x);let y=Fn("#ff7fc0",20,0);y.position.z=-3,e.add(y);let A=pt(17),L=260,P=bn(L);e.add(P);let Q=Array.from({length:L},(R,N)=>(P.setC(N,Ze(["#ffd98a","#ff9cc4","#fff","#c9a7ff"][N%4])),[A()*6.283,A(),A(),A()]));return n.frame=R=>Ht(t,22,R,10,17),n.update=R=>{let N=R*gt;t.position.set(Math.sin(R*.3)*.8,Math.sin(R*.21)*.5,22);let O=j.io(W(R,3.6,4.8)),H=j.io(W(R,5,6.2)),I=j.back(W(R,6,7.4),1.5);b.forEach((z,U)=>{let oe=U-M,q=j.back(W(R,-.4+U*.13,.9+U*.13),1.2),Ee=-oe*.17,B=Math.sin(-Ee)*13,K=Math.cos(Ee)*13-14.4,te=j.io(W(R,1.5,2.5)),ie=U/S*6.283+(R-1.5)*1.35*te+Math.PI/2*0,ne=Math.sin(ie)*4.4,pe=Math.cos(ie)*4.4-3,ee=Math.sin(R*1.57+U*1.4)*.5,he=ae(B,ne,te),ye=ae(K,ee,te)-(1-q)*16,J=ae(U*.09,pe,te),Y=Math.PI+ae(0,ie,te),re=ae(Ee,0,te),le=.62;he=ae(he,0,O),ye=ae(ye,0,O),J=ae(J,(U-M)*.1,O);let Ae=Math.PI*(1+2*Math.floor(ie/(2*Math.PI)))+0;if(Y=ae(Y,Math.PI*3,O),U===M){J+=H*4.5;let Te=j.out3(W(R,5.2,7.6));Y=R<5.2?Y:ae(Math.PI*3,Math.PI*8,Te),le=ae(.62,1.02,H)*(1+.12*Math.exp(-Math.max(0,R-7)*3)*(R>7?1:0)),ye+=H*-.6;let Ue=W(R,7.4,8.4),fe=(R-7.4)*.95+i.idle*.9;Y+=Math.sin(fe)*.42*Ue,z.rotation.x=Math.sin(fe*.74)*.2*Ue,z.rotation.x-=i.look.y*.55*Ue,Y+=i.look.x*.75*Ue;let Qe=j.in3(W(R,14.6,16.4));J+=Qe*13.2,Y*=1,Qe>0&&(Y=ae(Y,Math.PI*8,j.io(W(R,14.2,15.4))),z.rotation.x*=1-j.io(W(R,14.2,15.4)))}else{let Te=j.in2(W(R,5,6.6)),Ue=U*2.4;he+=Math.cos(Ue)*Te*16,ye+=Math.sin(Ue)*Te*16,Y+=Te*3,re+=Te*2}z.position.set(he,ye,J),z.rotation.y=Y,z.rotation.z=re,z.scale.setScalar(le),z.visible=Math.abs(he)<14&&q>0}),x.letters.forEach((z,U)=>{let oe=j.back(W(R,.4+U*.08,1.4+U*.08),1.8),q=j.in3(W(R,5+U*.03,6.2+U*.03));z.visible=oe>0&&q<1,z.scale.setScalar(Math.max(.001,oe*(1-q))),z.position.set(z.home.x,z.home.y+Math.sin(N*3+U*.7)*.06+q*3,0),z.rotation.y=(1-oe)*2});let F=R-7;y.material.opacity=.25*O+(F>0?.8*Math.exp(-F*1.6)+.12:0),y.scale.setScalar(16+(F>0?16*Math.exp(-F*2):0)+Kt(i.mb)*1.5);for(let z=0;z<L;z++){let U=Q[z];if(F<0){let oe=W(R,3,6.8),q=ae(11,2.5,j.in2(oe))*(.5+U[1]*.6),Ee=U[0]+R*(.5+U[2]);P.setP(z,Math.cos(Ee)*q,Math.sin(Ee)*q*1.3,-1+U[3]*3,(.07+U[3]*.16)*W(R,3,4.4))}else{let oe=j.out3(Ye(F/4)),q=2.6+oe*(3+U[1]*7),Ee=U[0]+F*.12;P.setP(z,Math.cos(Ee)*q,Math.sin(Ee)*q*1.45,U[3]*5-3,(.1+U[3]*.24)*(.35+.65*Math.abs(Math.sin(N*3+z)))*(1-.35*oe))}}P.flush(),s.rays.value=.1*W(R,6.9,7.4),s.rt.value=-N*.22,s.ga.value=.35+(F>0?.5*Math.exp(-F*1.5):0),n.shake=F>0?.35*Math.exp(-F*3.4):0},n}function Gp(i){let e=new Lt,t=new ft(46,1,.1,300),n={scene:e,cam:t,target:new D},s=Bt(e,"#ff9ac0","#7a3fc0","#fff0d8",.5,[.5,.5],.35);Ot(e,{hemi:1.8,dir:2.2,pos:[2,8,14],shadow:!1});let r=hi(256),a=r.getContext("2d").getImageData(0,0,256,256).data,o=.0365,l=[];for(let x=-.4745;x<.5;x+=o)for(let y=-13.5*o;y<.5;y+=o){let A=(y+.5)*256|0,L=(.5-x)*256|0;a[(Math.min(255,Math.max(0,L))*256+Math.min(255,Math.max(0,A)))*4+3]>100&&l.push([y*10.2,x*10.4])}let c=l.length,h=pt(5),f=new Mt(1,1),u=new Jn(f,new kt({side:wt,uniforms:{map:{value:jt(i.foto.mosaico,{generateMipmaps:!0})}},vertexShader:"attribute float aT;varying vec2 u;varying float T;varying vec3 P;varying float dz;void main(){u=uv;T=aT;vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);P=p.xyz;dz=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 u;varying float T;varying vec3 P;varying float dz;uniform sampler2D map;void main(){vec3 n=normalize(cross(dFdx(P),dFdy(P)));float l=.72+.38*abs(n.z);vec2 q=(u-vec2(.07,.17))/vec2(.86,.76);vec3 c=vec3(1.,.985,.96);
    if(gl_FrontFacing||true){if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){float k=floor(T+.5);vec2 a=vec2(mod(k,6.),3.-floor(k/6.+.01));c=texture2D(map,(a+clamp(q,.01,.99))/vec2(6.,4.)).rgb;}}
    c*=l;c=mix(c,vec3(.98,.62,.8),smoothstep(26.,86.,dz)*.85);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),c);u.frustumCulled=!1,e.add(u);let d=new Float32Array(c);for(let x=0;x<c;x++)d[x]=x%24;f.setAttribute("aT",new Qi(d,1));let p=l.map((x,y)=>y);for(let x=c-1;x>0;x--){let y=h()*(x+1)|0;[p[x],p[y]]=[p[y],p[x]]}let _=l.map(()=>[h(),h(),h()]),m=en("Nuestro a\xF1o",{width:8.3,depth:.3,mat:Pe("#fff4e6",{roughness:.4}),side:Pe("#b03f8a"),shadow:!1}),g=en("en fotos",{width:6.4,depth:.3,mat:Pe("#ffc857",{roughness:.35}),side:Pe("#a04a1a"),shadow:!1});m.position.set(0,6.7,1),g.position.set(0,-6.4,1),e.add(m,g);let v=new Wt,T=new an,S=new an,b=new vn,M=150;return n.frame=x=>Ht(t,20,x,10.4,17),n.update=x=>{let y=x*gt,A=j.io(W(x,7,9.4));t.position.set(Math.sin(x*.5)*1.1*(1-A)+Math.sin(x*.4)*1.6*A,Math.cos(x*.6)*.9*(1-A),20),n.roll=(1-A)*(x*.09-.3);let L=x*7.4+j.in2(W(x,2,8))*26,P=j.io(W(x,10,11)),Q=P*(.18+.62*Math.abs(Math.sin((x-10)*Math.PI/2))),R=j.in3(W(x,14.6,16.4));for(let O=0;O<c;O++){let H=p[O],I=l[O],F=_[O],z=H*2.399+x*.12,U=3.9+F[0]*1.5+(H%5===0?2.2:0),oe=((H*(M/c)+L)%M+M)%M-M+22,q=Math.cos(z)*U,Ee=Math.sin(z)*U*1.35;b.set(0,0,Math.sin(H)*.25),T.setFromEuler(b),b.set(-Math.sin(z)*.55,Math.cos(z)*-.75,0),S.setFromEuler(b),T.premultiply(S);let B=j.io(W(x,7+F[1]*1.3,8.7+F[1]*1.3)),K=Math.abs(I[0]),te=Math.sign(I[0])||1,ie=Q*Ye(K/.6),ne=Math.cos(ie)*K*te,pe=Math.sin(ie)*K+(1-P)*Math.sin(x*2+I[0]*.7+I[1])*.12;b.set(0,-te*ie,0),S.setFromEuler(b),T.slerp(S,B);let ee=Math.sin(B*Math.PI);v.position.set(ae(q,ne,B)+ee*(F[2]-.5)*5,ae(Ee,I[1]+.1+Math.sin(x*Math.PI)*.12*P,B)+ee*(F[0]-.5)*5,ae(oe,pe,B)+ee*3),v.quaternion.copy(T);let he=ae(1.75,.385,B);if(oe>19.2&&B<=0&&(he=0),R>0){let ye=Ye(R*1.6-F[0]*.6);v.position.x*=1+ye*1.8,v.position.y*=1+ye*1.8,v.position.z+=ye*14,he*=1-ye*.2}v.scale.set(he,he*1.1,he),v.updateMatrix(),u.setMatrixAt(O,v.matrix)}u.instanceMatrix.needsUpdate=!0,[[m,9.4],[g,10.6]].forEach(([O,H])=>O.letters.forEach((I,F)=>{let z=j.back(W(x,H+F*.07,H+1+F*.07),2),U=j.in3(W(x,14.3,15.6));I.visible=z>0,I.scale.setScalar(Math.max(.001,z)),I.position.set(I.home.x,I.home.y+Math.sin(y*3+F*.6)*.04+U*(O===m?6:-6),(1-z)*6),I.rotation.x=(1-z)*-1.4}));let N=x<8?Kt(x*2,7)*.18:0;s.ga.value=.45+N,s.rays.value=.12*W(x,8.4,9.4),s.rt.value=y*.2,n.shake=0},n}function Vp(i){let e=new Lt,t=new ft(38,1,.1,300),n={scene:e,cam:t,target:new D},s=Bt(e,"#2a0f4a","#ff5f8f","#ffd98a",.5,[.5,.5],.4);Ot(e,{hemi:1.7,dir:2.4,pos:[3,9,14],shadow:!1});let r=900,a=pt(41),o=Ms(r,i.wing,{detail:4,irid:.45,lum:1.05});e.add(o);let l=Mc(hi(256),r,a),c=["#ffffff","#ffd0e4","#ffe0a0","#ffb0d0","#e8d0ff"].map(Ze),h=Array.from({length:600},(A,L)=>{let P=L/600*6.283;return[16*Math.sin(P)**3/16,(13*Math.cos(P)-5*Math.cos(2*P)-2*Math.cos(3*P)-Math.cos(4*P)+2.5)/15]}),f=l.map((A,L)=>{let P,Q,R;{let O=h[a()*h.length|0],H=L<520?1:Math.sqrt(a());P=O[0]*H,Q=(O[1]-.05)*H+.05;let I=Math.sqrt(Math.max(0,1-H*H*.96));R=L<520?(a()-.5)*.35:(a()<.5?-1:1)*I*.62}o.tint(L,c[L%5]);let N=o.W;return N[L*4+1]=9+a()*7,N[L*4+2]=.75+a()*.3,N[L*4]=a()*6.28,{hx:P*3.9,hy:Q*3.9+.5,hz:R*2.4,bx:A[0]*9.6*2.9,by:A[1]*9.6*2.9,a:a()*6.283,R:5+a()*9,h:(a()-.5)*20,k:a(),d:a(),s:.36+a()*.26}});o.geometry.attributes.aT.needsUpdate=!0;let u=Fn("#ff8fb0",18,.4);u.position.z=-4,e.add(u);let d=en("Y esto solo ha sido",{width:8.6,depth:.32,mat:Pe("#fff4e6",{roughness:.4}),side:Pe("#a02a6a"),shadow:!1}),p=en("el primer a\xF1o",{width:8,depth:.32,mat:Pe("#ffc857",{roughness:.35}),side:Pe("#a04a1a"),shadow:!1});d.position.set(0,6.7,2),p.position.set(0,-4.6,2);let _=Nt("Te quiero. Dani",{width:5.6,color:"#fff4e6",weight:900,font:"Fraunces"});_.position.set(0,-6.25,2),e.add(_),e.add(d,p);let m=320,g=bn(m);e.add(g);let v=Array.from({length:m},(A,L)=>(g.setC(L,Ze(["#ffd98a","#ffb0d0","#fff"][L%3])),[(a()-.5)*16,a()*22,(a()-.5)*10,a()]));n.frame=A=>Ht(t,22,A,10,17.4),n.update=A=>{let L=A*gt;t.position.set(Math.sin(A*.28)*3.4*W(A,3,6),Math.sin(A*.2)*.8,22);let P=i.mb,Q=A>6?(Kt(P,6)+.55*Kt(P-.32,7)*(P%1>.32?1:0))*W(A,6,7):0,R=1+Q*.1;for(let O=0;O<r;O++){let H=f[O],I=j.out2(W(A,-1,2.6)),F=j.io(W(A,2.4+H.d*1.8,4.6+H.d*1.8)),z=j.in2(W(A,17.5+H.d,20+H.d)),U=H.a+L*(.9+H.k*.7),oe=Math.cos(U)*H.R,q=H.h*.62+Math.sin(U*1.7)*1.5,Ee=Math.sin(U)*H.R*.8-2,B=ae(H.bx,oe,I),K=ae(H.by,q,I),te=ae(12,Ee,I),ie=Math.sin(L*2+H.a*3)*.13,ne=(H.hx+Math.sin(L*1.6+H.a*5)*.1)*R,pe=(H.hy-.4)*R+.4+ie,ee=H.hz*R+Math.cos(L*1.4+H.a*4)*.12,he=Math.sin(F*Math.PI);B=ae(B,ne,F)+Math.cos(H.a*2)*he*2,K=ae(K,pe,F)+Math.sin(H.a*2)*he*2,te=ae(te,ee,F)+he*2.5;let ye=ae(-Math.cos(U)*.9+H.a,Math.sin(H.a*3+L*.8)*.7,F);y(o,O,B,K,te,-.55+Math.sin(H.a*7)*.35,Math.sin(H.a*5+L*.6)*.6,ye,H.s*ae(1.5,1.12,F)*(1+Q*.12))}o.u.t.value=L+i.idle,o.touch(),[[d,6],[p,8]].forEach(([O,H])=>O.letters.forEach((I,F)=>{let z=j.back(W(A,H+F*.1,H+1.2+F*.1),1.9);I.visible=z>0,I.scale.setScalar(Math.max(.001,z)),I.position.set(I.home.x,I.home.y+(1-z)*-1.5+Math.sin(L*2.6+F*.6)*.05,0),I.rotation.y=(1-z)*-1.8}));let N=j.back(W(A,12.5,13.6),1.6);_.visible=N>.001,_.scale.setScalar(Math.max(.001,N)),u.material.opacity=.22+.35*Q+.2*W(A,4,6),u.scale.setScalar(17+Q*5);for(let O=0;O<m;O++){let H=v[O],I=(H[1]+L*(.6+H[3]))%22-11;g.setP(O,H[0]+Math.sin(L+O)*.4,I,H[2],(.05+H[3]*.17)*(.4+.6*Math.abs(Math.sin(L*2+O)))*W(A,1,4))}g.flush(),s.ga.value=.4+.35*Q,s.rays.value=.07*W(A,5,7),s.rt.value=L*.12,n.shake=0};let T=new Tt,S=new an,b=new vn,M=new D,x=new D;function y(A,L,P,Q,R,N,O,H,I){T.compose(M.set(P,Q,R),S.setFromEuler(b.set(N,O,H)),x.setScalar(I)),T.toArray(A.instanceMatrix.array,L*16)}return n}var yn=(i,e)=>Array.from({length:i},(t,n)=>e(n)),Ru=[{id:"intro",f:yp,n:16,name:"Marina y Dani",mus:[[-9,"intro"]],salto:2,fx:[[2.2,"aire2",.6],[4,"bum",.6],[4.05,"brillo",.7],...yn(7,i=>[5.9+i*.17,"pop",.5,.8+i*.08]),...yn(4,i=>[7.1+i*.17,"pop",.5,1.2+i*.12]),[14.4,"aire2",.9]]},{id:"dias",f:Mp,n:16,name:"D\xEDas juntos",trans:"fly",rim:"#ffd9a0",mus:[[-9,"dias"]],salto:3,fx:[[0,"bum",.7],...[2,4,6].flatMap(i=>[[i-.7,"aire",.5],[i,"golpe",.8]]),[8,"bum",.9],[8.02,"platillo",.6],...yn(4,i=>[8.7+i*.22,"pop",.8,1+i*.15]),...yn(12,i=>[10+i*.25,"clic",.35]),[13,"ding",.8],[14.5,"aire2",.7]]},{id:"viajes",f:Cp,n:16,name:"Viajes",trans:"iris",rim:"#ffc857",mus:[[-9,"viajes"]],salto:2.2,fx:[...yn(6,i=>[1+2.3*i-1.1,"aire",.4]),...yn(6,i=>[1+2.3*i-.55,"escala",.7,[1,1.12,1.33,1.5,1.68,1.8][i]]),[14.2,"aire2",.8]]},{id:"conciertos",f:bp,n:26.6,name:"Conciertos",trans:"iris",rim:"#ffc857",mus:[[-9,"concierto",420],[7.4,"concierto"]],salto:3,fx:[[1.95,"golpe",.8],[5,"publico",.5],[7.9,"bum",.9],[8,"platillo",.6],[10.6,"aire2",.6],...[11.6,15.2,19.6].flatMap(i=>[[i+.35,"bum",.8],[i+.5,"publico",.9],[i+.62,"petardo",.35]]),[12.4,"foto",.8],[16,"foto",.8],[16.8,"foto",.7],[20.4,"foto",.8],[24.4,"aire2",.8]]},{id:"noconcierto",f:Dp,n:16.4,name:"El no concierto",trans:"wave",rim:"#ffffff",mus:[[-9,"grillos"]],salto:4.4,fx:[[.9,"pop",.5],[1.7,"pop",.5,1.2],[3.4,"clic",1],[4.2,"golpe",.7],[5,"bip",.35,.6],[5.4,"pop",.4,.9],[5.75,"pop",.4,1.1],[6.1,"pop",.4,1.3],[7,"aire2",.5],[8.2,"golpe",1,.8],[12,"bum",.9],[12.4,"trombon",.8]]},{id:"frase",f:Np,n:27,name:"Lo que t\xFA quieras",trans:"swipe",rim:"#fff4e6",mus:[[-9,"acordeon"]],salto:3.2,despacio:[[10.8,13.4,1.35]],fx:[[.5,"pop",.6],[1.3,"pop",.6,1.2],[2.4,"boing",.8],[5,"boing",.8,1.25],[9.6,"boing",.8,.95],[10,"brillo",.6],[12,"scratch",.9],[12.1,"bum",.6],...yn(24,i=>[14.6+i*.29+.75,"sello",.75,.9+i%4*.05]),[21.95,"bum",1],[22,"trombon",.6]]},{id:"hamburguesas",f:Ip,n:19.4,name:"Hamburguesitas",trans:"zig",rim:"#fffdf8",mus:[[-9,"comida"]],salto:7,fx:[...yn(18,i=>[4+i*.31+.35,"pop",.7,.75+i*.035]),[1.2,"pop",.5],[2.2,"pop",.5,1.15],[3.1,"pop",.5,1.3],[8.7,"ding",.7],[9.6,"bum",.7],[10.7,"aire2",.7],...yn(12,i=>[11.5+i*.36,"pop",.4,.7+i*7%5*.16]),[11.6,"golpe",.9],[16.5,"silbato",.8]]},{id:"balbino",f:Up,n:14.4,name:"Casa Balbino",trans:"wave",rim:"#ffffff",mus:[[-9,"palmas"]],salto:3,fx:[[.6,"pop",.5],[1.1,"pop",.5,1.2],...yn(8,i=>[2.4+i*.62,"plato",.28,.8+i*.03]),...yn(5,i=>[3.4+i*.8,"chof",.35,1.2]),[8.4,"brindis",1],[8.5,"publico",.5],[10.4,"brindis",1,1.05],[10.5,"publico",.8],[10.6,"bum",.5]]},{id:"choricillo",f:Fp,n:21,name:"El choricillo",trans:"iris",rim:"#ffc857",mus:[[-9,"pillo"]],salto:2.5,fx:[[.2,"fritura",.9],[1.8,"fritura",.8],[3.2,"fritura",.6],[3.2,"aire",.5],...yn(7,i=>[4.4+i*.28,"plato",.25,1.3+i*.05]),[4.5,"ding",.4],[6.8,"aire2",.6],[9.35,"plato",1,.8],[9.42,"golpe",.8],[10.1,"fritura",.5],...yn(7,i=>[10.5+i*.3,"chof",.7,.8+i*.06]),[13.2,"chof",.8,1.2],[13.7,"chof",.8,1.3],...yn(6,i=>[14.8+i*.22,"plato",.35,1.6+i*.06]),[11,"golpe",.8],[13.6,"golpe",.8],[15.2,"golpe",.8],[17.4,"bum",.8],[17.6,"trombon",.7]]},{id:"enfados",f:Hp,n:20,name:"Top enfados",trans:"zig",rim:"#fffdf8",mus:[[-9,"tormenta"],[12.6,"sol"]],salto:4.2,fx:[[2,"trueno",.9],[2.05,"bum",.7],[7.4,"trueno",1],[7.45,"bum",.8],...yn(26,i=>[3.3+i*.17,"boing",.42,.8+i*5%7*.13,(i*3%5-2)*.3]),...yn(4,i=>[3.6+i*.4,"foto",.7]),[8.8,"aire",.4],[12.6,"brillo",.9],[13.8,"bum",.6],[18.6,"aire2",.6]]},{id:"cartas",f:Op,n:26,name:"Las cartas",trans:"card",rim:"#ffd98a",mus:[[-9,"casino"],[3.9,""],[12.3,"casino"],[17.2,"campeona"]],roll:[4.1,9.4],salto:2.2,despacio:[[4,9.4,1.25],[9.4,11.4,1.5]],fx:[[.1,"baraja",1],[1,"baraja",.7,1.15],[3.1,"baraja",.9,.9],[9.5,"bum",1],[9.52,"platillo",.7],[10.1,"trombon",1],[12.5,"aire",.5],...yn(7,i=>[13.75+i*.3,"carta",1,.9+i*.05]),[16.5,"aire2",.6],[18,"golpe",.9],[20,"petardo",1],[20.02,"fanfarria",1],[20.3,"publico",1],[20.6,"brillo",.6]]},{id:"caja",f:Bp,n:16,name:"El ticket",trans:"swipe",rim:"#ffffff",mus:[[-9,"super"]],salto:2.4,fx:[...yn(8,i=>[1+i,"bip",.8]),...yn(9,i=>[8.7+i*.52,"impresora",.7]),[13.2,"caja",1],[14.6,"aire2",.6]]},{id:"novia",f:kp,n:16,name:"Tipo de novia",trans:"rays",rim:"#fff3b0",mus:[[-9,"carta"]],salto:7.6,fx:[[-.2,"baraja",.8],[5,"aire2",.8],[7,"bum",.9],[7.05,"brillo",1],[14.4,"aire2",.7]]},{id:"fotos",f:Gp,n:16,name:"Nuestro a\xF1o",trans:"card",rim:"#ffd98a",mus:[[-9,"fotos"]],salto:3,fx:[...yn(16,i=>[i*.5,"foto",i%2?.35:.55,1+i%3*.06,.7*Math.sin(i*1.5)]),[8.6,"aire2",.7],[9,"bum",.9],[9.02,"platillo",.6],[10.6,"aire",.4],[12.6,"aire",.4],[14.4,"aire2",.7]]},{id:"final",f:Vp,n:21,name:"Y esto solo empieza",trans:"fly",rim:"#ffffff",mus:[[-9,"final"]],salto:3,despacio:[[11,16,1.2]],fx:[[.1,"bum",.5],[.5,"aire2",.4],[2.4,"aire2",.4],[4,"brillo",.6],[6,"golpe",.7],[12.5,"brillo",.9],[16,"bum",.6],[16.05,"brillo",.8]]}];var bc={len:8.571428571428571,loops:{intro:.12,dias:8.93143,viajes:17.74286,concierto:26.55429,grillos:35.36571,acordeon:44.17714,comida:52.98857,palmas:61.8,pillo:70.61143,super:79.42286,tormenta:88.23429,sol:97.04571,casino:105.85714,redoble:114.66857,campeona:123.48,carta:132.29143,fotos:141.10286,final:149.91429},fx:{aire:[.056,1.03],aire2:[1.176,1.73],bum:[2.996,1.93],golpe:[5.016,.53],pop:[5.636,.33],ding:[6.056,1.73],clic:[7.876,.15],trueno:[8.116,2.93],platillo:[11.136,2.03],brillo:[13.256,2.23],escala:[15.576,1.03],foto:[16.696,.33],bip:[17.116,.19],impresora:[17.396,.58],caja:[18.066,1.63],trombon:[19.786,3.13],fanfarria:[23.006,2.43],publico:[25.526,2.63],scratch:[28.246,.63],sello:[28.966,.43],brindis:[29.486,1.33],plato:[30.906,.73],fritura:[31.726,1.83],chof:[33.646,.63],silbato:[34.366,1.13],baraja:[35.586,.88],carta:[36.556,.23],boing:[36.876,.39],petardo:[37.356,.63]}};var Zg=32e3,Ac=bc.len;function Wp(i){let e=null,t,n,s,r,a,o,l=null,c=null,h=null,f="",u=0,d=null,p=0,_=!1,m=!1,g=new Float32Array(16).fill(.3),v=["bucles","efectos"].map(M=>fetch(`audio/${M}.mp3?v=${i}`).then(x=>{if(!x.ok)throw 0;return x.arrayBuffer()}).catch(()=>null)),T=async M=>{let x=await M;if(!x)return null;let y=A=>new Promise((L,P)=>{let Q=A.decodeAudioData(x.slice(0),L,P);Q&&Q.catch&&Q.catch(P)});try{return await y(new OfflineAudioContext(2,1,Zg))}catch{try{return await y(e)}catch{return null}}},b={ready:(async()=>{try{l=await T(v[0]),c=await T(v[1])}catch{}})(),get on(){return m&&e&&e.state==="running"&&!!l},get muted(){return _},get state(){return e?e.state:"-"},get loop(){return f},get mb(){return e?(e.currentTime-p)/gt:0},start(){if(e){e.resume();return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}try{e=new(window.AudioContext||window.webkitAudioContext)}catch{return}t=e.createGain(),t.gain.value=_?0:.9,t.connect(e.destination);let M=e.createDynamicsCompressor();M.threshold.value=-8,M.ratio.value=6,M.attack.value=.004,M.release.value=.16,M.connect(t),a=e.createAnalyser(),a.fftSize=1024,a.smoothingTimeConstant=.72,o=new Uint8Array(a.frequencyBinCount),n=e.createBiquadFilter(),n.type="lowpass",n.frequency.value=16e3,n.Q.value=.4,s=e.createGain(),s.gain.value=.9,n.connect(s),s.connect(a),s.connect(M),r=e.createGain(),r.gain.value=.85,r.connect(M),e.resume(),m=!0,p=e.currentTime+.05;try{let y=new ArrayBuffer(8044),A=new DataView(y),L=(Q,R)=>[...R].forEach((N,O)=>A.setUint8(Q+O,N.charCodeAt(0)));L(0,"RIFF"),A.setUint32(4,8036,!0),L(8,"WAVEfmt "),A.setUint32(16,16,!0),A.setUint16(20,1,!0),A.setUint16(22,1,!0),A.setUint32(24,8e3,!0),A.setUint32(28,8e3,!0),A.setUint16(32,1,!0),A.setUint16(34,8,!0),L(36,"data"),A.setUint32(40,8e3,!0),new Uint8Array(y,44).fill(128);let P=new Audio(URL.createObjectURL(new Blob([y],{type:"audio/wav"})));P.loop=!0,P.setAttribute("playsinline",""),P.play().catch(()=>{}),b.sil=P}catch{}},src(M,x,y){if(!l)return null;let A=e.createBufferSource(),L=e.createGain(),P=bc.loops[M];A.buffer=l,A.loop=!0,A.loopStart=P,A.loopEnd=P+Ac;let Q=e.currentTime+.02;return L.gain.setValueAtTime(0,Q),L.gain.linearRampToValueAtTime(x,Q+y),A.connect(L),L.connect(n),A.start(Q,P+((Q-p)%Ac+Ac)%Ac),{s:A,k:L}},end(M,x){if(!M)return;let y=e.currentTime;try{M.k.gain.cancelScheduledValues(y),M.k.gain.setTargetAtTime(0,y,x/3),M.s.stop(y+x*1.6)}catch{}},set(M,x=16e3,y=1){!e||!l||(M!==f&&(b.end(h,.5),h=M?b.src(M,y,.28):null,f=M),u=x)},roll(M){!e||!l||(M&&!d?d=b.src("redoble",1.15,.12):!M&&d&&(b.end(d,.09),d=null))},move(M){if(!e)return;let x=e.currentTime;n.frequency.setTargetAtTime(M?u:Math.min(u,1500),x,M?.12:.7),s.gain.setTargetAtTime(M?.9:.62,x,M?.12:.7)},fx(M,x=1,y=1,A=0){if(!e||!c||e.state!=="running")return;let L=bc.fx[M],P=e.createBufferSource(),Q=e.createGain();if(P.buffer=c,P.playbackRate.value=y,Q.gain.value=x,P.connect(Q),A&&e.createStereoPanner){let R=e.createStereoPanner();R.pan.value=A,Q.connect(R),R.connect(r)}else Q.connect(r);P.start(0,L[0],L[1])},mute(M){_=M,e&&t.gain.setTargetAtTime(M?0:.9,e.currentTime,.03),b.sil&&(b.sil.muted=M)},sleep(M){e&&(M?e.suspend():e.resume(),b.sil&&(M?b.sil.pause():b.sil.play().catch(()=>{})))},listen(M,x){let y=b.on&&a;y&&a.getByteFrequencyData(o);let A=y?e.sampleRate/1024:1;for(let L=0;L<16;L++){let P;if(y){let Q=45*Math.pow(244,L/16)/A,R=45*Math.pow(244,(L+1)/16)/A,N=0,O=0;for(let H=Math.max(1,Math.floor(Q));H<=Math.max(Q,R);H++)N+=o[H],O++;P=Ye((N/O/255-.3+L*.012)*1.7)**1.35}else P=.28+.3*Math.sin(M*3.1416*2+L)*Math.sin(M*2+L*1.7)+.35*Math.exp(-(M%1)*4)*(L<5?1:.4);g[L]+=(P-g[L])*Math.min(1,x*(P>g[L]?30:9))}},spec(M){let x=Ye(M,0,14.999),y=Math.floor(x);return ae(g[y],g[y+1],x-y)}};return b}var Hn=i=>document.querySelector(i),Dc=Hn("#stage"),t0=Hn("#gl"),Jg=Hn("#track"),$g=document.documentElement,As=document.body,Xp=window.__test&&new URLSearchParams(location.search).get("solo"),Cn=Xp?Ru.filter(i=>Xp.split(",").includes(i.id)):Ru,Si=Cn.length,Sn=[],Gr=0;Cn.forEach(i=>{Sn.push(Gr),Gr+=i.n});var Kg=matchMedia("(prefers-reduced-motion: reduce)").matches,mn=new gc({canvas:t0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__test});mn.shadowMap.enabled=!0;mn.shadowMap.type=Gs;mn.toneMapping=vi;var Cu=new Date,jg=Math.max(1,Math.round((new Date(Cu.getFullYear(),Cu.getMonth(),Cu.getDate())-new Date(2025,11,8))/864e5)),Rn=Wp(VER),Mn={days:jg,look:{x:0,y:0},idle:0,mb:0,foto:{},spec:i=>Rn.spec(i)},gn=[],$s=0,Zi=0,qp=0,Nc=110,bs=Math.min(devicePixelRatio||1,2),un=0,Rs=!1,Pu=0,e5=!0,Ks=[0,1].map(()=>new Zn(4,4,{samples:4,type:li})),kr=new kt({depthTest:!1,depthWrite:!1,uniforms:{a:{value:Ks[0].texture},b:{value:Ks[1].texture},m:{value:null},p:{value:0},mode:{value:0},asp:{value:.5},rim:{value:new $e("#fff4e6")}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy*2.,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D a,b,m;uniform float p,mode,asp;uniform vec3 rim;
  void main(){vec2 q=u-.5;q.x*=asp;float d=0.;float w=.012;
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
  }`}),t5={fly:0,iris:1,swipe:2,wave:3,zig:4,rays:5,card:6},Pc=.75,Yp=.55,n0=new Lt,n5=new ks(-1,1,1,-1,0,1),i0=new me(new Mt(1,1),kr);i0.frustumCulled=!1;n0.add(i0);var Rc=new D;function Uc(i,e){i.roll=0,i.shake=0,i.update(e);let t=Kg?0:i.shake||0,n=i.cam,s=n.position.distanceTo(i.target);n.position.x+=Mn.look.x*s*.16+Math.sin(e*91)*t,n.position.y+=Mn.look.y*s*.12+Math.sin(e*77+1)*t,Rc.copy(i.target),Rc.x+=Math.sin(e*83)*t*.6,Rc.y+=Math.cos(e*97)*t*.6,n.up.set(Math.sin(i.roll||0),Math.cos(i.roll||0),0),n.lookAt(Rc)}function s0(i,e,t,n,s){Uc(gn[i],e),mn.setRenderTarget(Ks[0]),mn.render(gn[i].scene,gn[i].cam),Uc(gn[t],n),mn.setRenderTarget(Ks[1]),mn.render(gn[t].scene,gn[t].cam),mn.setRenderTarget(null);let r=Cn[t].trans||"iris";kr.uniforms.p.value=j.io(s)*.35+s*.65,kr.uniforms.mode.value=t5[r],kr.uniforms.rim.value.set(Cn[t].rim||"#fff4e6"),mn.render(n0,n5),Fu(i,t)}var so=i=>{let e=0;for(;e<Si-1&&i>=Sn[e+1];)e++;return e};function Fu(i,e=i){for(let t=0;t<Si;t++)(t<Math.min(i,e)-1||t>Math.max(i,e)+1)&&gn[t]&&gn[t].lit&&(gn[t].lit=!1,gn[t].scene.traverse(n=>{n.isLight&&n.shadow&&n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null)}));for(let t of[i,e])gn[t].lit=!0}function Fc(i){i=Ye(i,0,Gr);let e=so(i),t=i-Sn[e],n=-1,s=-1;e<Si-1&&t>Cn[e].n-Pc?(n=e,s=e+1):e>0&&t<Yp&&(n=e-1,s=e),n<0?(Uc(gn[e],t),mn.setRenderTarget(null),mn.render(gn[e].scene,gn[e].cam),Fu(e)):s0(n,i-Sn[n],s,i-Sn[s],Ye((i-(Sn[s]-Pc))/(Pc+Yp)))}var Bn=[[0,0]];Cn.forEach((i,e)=>{let t=0;for(let[n,s,r]of i.despacio||[])n>t&&Bn.push([Sn[e]+n,Bn[Bn.length-1][1]+n-t]),Bn.push([Sn[e]+s,Bn[Bn.length-1][1]+(s-n)*r]),t=s;i.n>t&&Bn.push([Sn[e]+i.n,Bn[Bn.length-1][1]+i.n-t])});var i5=Bn[Bn.length-1][1],r0=(i,e,t)=>{i=Ye(i,0,Bn[Bn.length-1][e]);let n=1;for(;n<Bn.length-1&&i>Bn[n][e];)n++;let s=Bn[n-1],r=Bn[n];return s[t]+(r[t]-s[t])*Ye((i-s[e])/(r[e]-s[e]||1))},Iu=i=>r0(i/Nc,1,0),zc=i=>r0(i,0,1)*Nc,s5=Hn("#big"),r5=Hn("#small");function Vr(i){let e=innerWidth,t=Math.max(s5.offsetHeight||0,Math.min(innerHeight,screen.height||1e4));if(!i&&e===Zp&&Math.abs(t-Zi)<2)return;let n=un;Zp=e,Zi=t,qp=r5.offsetHeight||innerHeight,$s=e<520?e:Math.min(e,Math.round(Zi*.64)),Dc.style.width=$s+"px",Dc.style.height=Zi+"px",Nc=Ye(qp*.165,86,150),Jg.style.height=Math.ceil(i5*Nc+innerHeight)+"px",Rs&&!Ct&&scrollTo(0,zc(n)),mn.setPixelRatio(bs),mn.setSize($s,Zi,!1);let s=Math.floor($s*bs),r=Math.floor(Zi*bs);Ks.forEach(a=>a.setSize(s,r)),kr.uniforms.asp.value=$s/Zi,gn.forEach(a=>{a.frame($s/Zi),a.scene.traverse(o=>{o.isPoints&&(o.material.uniforms.px.value=r*.5)})}),e5=!0}var Zp=0,Ou=Hn("#bars");Ou.innerHTML=Cn.map((i,e)=>`<button data-i="${e}" aria-label="Ir a: ${i.name}"><i><b></b></i></button>`).join("");var a0=[...Ou.querySelectorAll("b")],a5=Hn("#cap"),Jp=-1;Cn.forEach((i,e)=>a0[e].closest("button").style.flexGrow=(i.n+14)/30);function o5(i){for(let t=0;t<Si;t++)a0[t].style.transform=`scaleX(${Ye((i-Sn[t])/(Cn[t].n-(t===Si-1?1.5:0)))})`;let e=so(i);e!==Jp&&(Jp=e,a5.textContent=Cn[e].name,Hn("#prev").disabled=e===0,Hn("#next").disabled=e===Si-1),As.classList.toggle("end",i>=Gr-1.6)}var Ct=null,Oc=-1,o0=0;function no(i,e){i=Ye(i,0,Si-1);let t=so(un);e===void 0&&(e=Cn[i].salto||1),t===i&&Ct===null?Ct={A:t,a:un-Sn[t],B:i,z:e,t:0,same:!0}:Ct={A:Ct?Ct.B:t,a:Ct?Ct.b||0:un-Sn[t],B:i,z:e,t:0},Ct.A===Ct.B&&(Ct.same=!0),Oc=zc(Sn[i]+e),o0=performance.now(),scrollTo(0,Oc),Rn.fx("aire",.55),ws=performance.now()}var Bc=i=>{let e=Ct?Ct.B:so(un),t=un-Sn[e];i<0&&!Ct&&t>(Cn[e].salto||1)+2.5?no(e):e+i>=0&&e+i<Si&&no(e+i)};Ou.addEventListener("click",i=>{let e=i.target.closest("button");e&&Rs&&no(+e.dataset.i)});Hn("#prev").addEventListener("click",()=>Bc(-1));Hn("#next").addEventListener("click",()=>Bc(1));var Bu=[];Cn.forEach((i,e)=>(i.fx||[]).forEach(t=>Bu.push([Sn[e]+t[0],...t.slice(1)])));Bu.sort((i,e)=>i[0]-e[0]);function l5(i,e){let t=so(e),n=e-Sn[t],s=null;for(let c of Cn[t].mus)n>=c[0]&&(s=c);Rn.set(s?s[1]:"",s&&s[2]||16e3);let r=Cn[t].roll;if(Rn.roll(!!r&&n>r[0]&&n<r[1]&&!Ct),i===e||Ct||Math.abs(e-i)>3)return;let a=Math.min(i,e),o=Math.max(i,e),l=0;for(let c of Bu)if(!(c[0]<=a)){if(c[0]>o)break;l++<4&&Rn.fx(c[1],c[2],c[3]||1,c[4]||0)}}var Qu=0,Cc=0,Qc=0,$p=2,Kp=!1,Hc=0,Du=0,ws=0,Ic=0,jp=null,c5=0;function l0(i){requestAnimationFrame(l0);let e=Math.min(.1,(i-Pu)/1e3||0);if(Pu=i,!Rs||As.classList.contains("lost")||i-ws>25e3&&(c5^=1))return;if(Mn.idle+=e,Mn.mb+=e/gt,Rn.on){let a=Rn.mb-Mn.mb;Mn.mb+=Math.abs(a)>.5?a:a*.12}Rn.listen(Mn.mb,e),Mn.look.x+=(Hc-Mn.look.x)*Math.min(1,e*7),Mn.look.y+=(Du-Mn.look.y)*Math.min(1,e*7),!io&&!Nu&&(Hc*=1-Math.min(1,e*2.2),Du*=1-Math.min(1,e*2.2));let n=scrollY,s=un;if(Ct){i-o0<450&&Math.abs(n-Oc)>2&&scrollTo(0,Oc),Ct.t+=e/(Ct.same?.75:1.15);let a=Ye(Ct.t);Ct.same?(un=Sn[Ct.B]+ae(Ct.a,Ct.z,j.ios(a)),Fc(un)):(Ct.b=ae(-Pc,Ct.z,j.out2(a)),un=Sn[Ct.B]+Math.max(0,Ct.b),s0(Ct.A,Ct.a,Ct.B,Ct.b,Ye(a/.62))),a>=1&&(Ct=null,un=Iu(scrollY)),ws=i,Ic=scrollY}else{let a=Iu(n);Math.abs(n-Ic)>.5&&(ws=i,Ic=n);let o=a-un;if(un=Math.abs(o)<.0015?a:un+o*(1-Math.exp(-e*8.5)),Fc(un),e<.09&&(Cc++,Qu+=e,Cc===50)){let l=Qu/Cc;Kp||(Qc&&l>Qc*.92?(bs=$p,Kp=!0,Vr(!0)):l>.0235&&bs>1.1?(Qc=l,$p=bs,bs=Math.max(1,bs-.35),Vr(!0)):Qc=0),Cc=0,Qu=0}}l5(s,un);let r=i-ws<900;r!==jp?(jp=r,Rn.move(r)):r&&Rn.move(!0),As.classList.toggle("hint",!Ct&&un<Gr-2&&(un<1.2?i-ws>700:i-ws>5200)),o5(un)}var io=null,Nu=!1;Dc.addEventListener("pointerdown",i=>{!Rs||i.target.closest("button")||i.pointerType==="mouse"||(io={x:i.clientX})});addEventListener("pointermove",i=>{if(i.pointerType==="mouse"){Nu=!0;let e=Dc.getBoundingClientRect();Hc=Ye((i.clientX-e.left-e.width/2)/e.width*-1.1,-.8,.8),Du=Ye((i.clientY-Zi/2)/Zi*.7,-.4,.4);return}io&&(Nu=!1,Hc=Ye(-(i.clientX-io.x)/$s*2.2,-1.1,1.1))});var c0=()=>{io=null};addEventListener("pointerup",c0);addEventListener("pointercancel",c0);addEventListener("keydown",i=>{Rs&&(i.key==="ArrowRight"&&Bc(1),i.key==="ArrowLeft"&&Bc(-1))});addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("visibilitychange",()=>{Rs&&Rn.sleep(document.hidden)});addEventListener("touchend",()=>{Rs&&Rn.state!=="running"&&Rn.start()},{passive:!0});Hn("#mute").addEventListener("click",()=>{let i=!Rn.muted;Rn.mute(i),As.classList.toggle("muted",i),Hn("#mute").setAttribute("aria-label",i?"Activar sonido":"Silenciar")});Hn("#again").addEventListener("click",()=>no(0,0));var Uu=0;try{Uu=+sessionStorage.getItem("punto")||0,sessionStorage.removeItem("punto")}catch{}Hn("#go").addEventListener("click",()=>{h0&&(Rn.start(),Rs=!0,$g.classList.add("on"),As.classList.add("on"),un=Uu,scrollTo(0,zc(Uu)),Ic=scrollY,ws=Pu=performance.now(),Vr())});t0.addEventListener("webglcontextlost",i=>{i.preventDefault();try{sessionStorage.setItem("punto",un)}catch{}As.classList.add("lost"),Rn.sleep(!0)});Hn("#re").addEventListener("click",()=>location.reload());var e0;addEventListener("resize",()=>{clearTimeout(e0),e0=setTimeout(()=>Vr(),120)});"scrollRestoration"in history&&(history.scrollRestoration="manual");var h0=!1,u0=(i,e=0)=>new Promise(t=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e<2?setTimeout(()=>u0(i,e+1).then(t),400):t(null),n.src=`fotos/${i}.jpg?v=${VER}`});async function h5(){if(scrollTo(0,0),await Promise.all([Promise.all(["900 100px Fraunces","700 40px Manrope","800 40px Manrope",'700 40px "Space Mono"'].map(t=>document.fonts.load(t,"A\xE1\xF1\xBF1"))).catch(()=>{}),...FOTOS.map(async t=>{let n=await u0(t);n&&(Mn.foto[t]=n)})]),!Mn.foto.mosaico){let t=document.createElement("canvas");t.width=1800,t.height=1200;let n=t.getContext("2d");for(let s=0;s<24;s++)n.fillStyle=`hsl(${330+s*13},75%,68%)`,n.fillRect(s%6*300,(s/6|0)*300,300,300);Mn.foto.mosaico=t}let i=()=>new Promise(t=>setTimeout(t,0)),e=t=>Hn("#load").style.transform=`scaleX(${t})`;Mn.wing=_p(),Mn.env=new Ur(mn).fromScene(new vc,.04).texture,kr.uniforms.m.value=new Os(hi(512));for(let t=0;t<Si;t++)gn.push(Cn[t].f(Mn)),e((t+1)/Si*.55),await i();Vr(!0),mn.setSize(32,64,!1),Ks.forEach(t=>t.setSize(32,64));for(let t=0;t<Si;t++){for(let n of[.45,.85])Uc(gn[t],Cn[t].n*n),mn.setRenderTarget(null),mn.render(gn[t].scene,gn[t].cam),mn.setRenderTarget(Ks[0]),mn.render(gn[t].scene,gn[t].cam);mn.setRenderTarget(null),Fu(t),e(.55+(t+1)/Si*.4),await i()}await Promise.race([Rn.ready,new Promise(t=>setTimeout(t,6e3))]),e(1),Vr(!0),h0=!0,As.classList.add("ready"),Fc(2.6),requestAnimationFrame(l0),window.__film={draw:t=>{Mn.mb=t,Mn.idle=t*gt,Fc(t)},at:(t,n)=>Sn[Cn.findIndex(s=>s.id===t)]+n,go:no,T0:Sn,LIST:Cn,TOTAL:Gr,b2y:zc,y2b:Iu,snd:Rn,ctx:Mn,gl:mn,get beat(){return un},get jump(){return Ct}}}h5().catch(i=>{console.error(i),As.classList.add("fail")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
