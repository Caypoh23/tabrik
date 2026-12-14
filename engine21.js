var THREE=(()=>{var Mo=Object.defineProperty;var _u=Object.getOwnPropertyDescriptor;var xu=Object.getOwnPropertyNames;var vu=Object.prototype.hasOwnProperty;var yu=(i,t)=>{for(var e in t)Mo(i,e,{get:t[e],enumerable:!0})},Su=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of xu(t))!vu.call(i,s)&&s!==e&&Mo(i,s,{get:()=>t[s],enumerable:!(n=_u(t,s))||n.enumerable});return i};var Mu=i=>Su(Mo({},"__esModule",{value:!0}),i);var x_={};yu(x_,{AdditiveBlending:()=>js,BoxGeometry:()=>Hn,BufferGeometry:()=>Ue,CanvasTexture:()=>Is,Color:()=>Ht,CylinderGeometry:()=>Ds,DirectionalLight:()=>Qs,DoubleSide:()=>Qe,ExtrudeGeometry:()=>Vs,Float32BufferAttribute:()=>fe,FogExp2:()=>xs,Group:()=>En,HemisphereLight:()=>Ys,InstancedMesh:()=>ws,Mesh:()=>Ve,MeshBasicMaterial:()=>Bi,MeshPhongMaterial:()=>Xs,Object3D:()=>Se,PCFShadowMap:()=>ai,PerspectiveCamera:()=>Ne,PlaneGeometry:()=>ri,PointLight:()=>$s,Points:()=>Rs,PointsMaterial:()=>zi,RepeatWrapping:()=>Li,SRGBColorSpace:()=>ze,Scene:()=>vs,Shape:()=>Gi,SphereGeometry:()=>Hs,Sprite:()=>bs,SpriteMaterial:()=>Oi,Texture:()=>Ce,TorusGeometry:()=>Ws,Vector3:()=>N,WebGLRenderer:()=>_o});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var kc=0,ll=1,Gc=2;var ai=1,Vc=2,Xi=3,Yn=0,Ge=1,Qe=2,oi=0,qi=1,js=2,cl=3,hl=4,Hc=5;var li=100,Wc=101,Xc=102,qc=103,Yc=104,Zc=200,Jc=201,$c=202,Kc=203,ul=204,dl=205,Qc=206,jc=207,th=208,eh=209,nh=210,ih=211,sh=212,rh=213,ah=214,Hr=0,Wr=1,Xr=2,Pi=3,qr=4,Yr=5,Zr=6,Jr=7,Ta=0,oh=1,lh=2,gn=0,fl=1,pl=2,ml=3,gl=4,_l=5,xl=6,vl=7;var yl=300,ci=301,Yi=302,Aa=303,Ea=304,Li=1e3,hn=1001,$r=1002,we=1003,ch=1004;var tr=1005;var ke=1006,wa=1007;var Ln=1008;var He=1009,Sl=1010,Ml=1011,Zi=1012,Ra=1013,an=1014,je=1015,on=1016,Ca=1017,Ia=1018,hi=1020,bl=35902,Tl=35899,Al=1021,El=1022,ln=1023,Rn=1026,Dn=1027,Pa=1028,La=1029,Zn=1030,Da=1031;var Na=1033,er=33776,nr=33777,ir=33778,sr=33779,Ua=35840,Fa=35841,Oa=35842,Ba=35843,za=36196,ka=37492,Ga=37496,Va=37488,Ha=37489,rr=37490,Wa=37491,Xa=37808,qa=37809,Ya=37810,Za=37811,Ja=37812,$a=37813,Ka=37814,Qa=37815,ja=37816,to=37817,eo=37818,no=37819,io=37820,so=37821,ro=36492,ao=36494,oo=36495,lo=36283,co=36284,ar=36285,ho=36286;var us=2300,Kr=2301,Gr=2302,Jo=2303,$o=2400,Ko=2401,Qo=2402;var hh=3200;var uo=0,uh=1,Nn="",ze="srgb",ds="srgb-linear",fs="linear",re="srgb";var Vr=7680;var dh=519,fh=512,ph=513,mh=514,wl=515,gh=516,_h=517,Rl=518,Cl=519,Il=35044;var Pl="300 es",$e=2e3,Di=2001;function bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Tu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xh(){let i=ps("canvas");return i.style.display="block",i}var sc={},Ni=null;function ms(...i){let t="THREE."+i.shift();Ni?Ni("log",t,...i):console.log(t,...i)}function vh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=vh(i);let t="THREE."+i.shift();if(Ni)Ni("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Bt(...i){i=vh(i);let t="THREE."+i.shift();if(Ni)Ni("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ls(...i){let t=i.join(" ");t in sc||(sc[t]=!0,Ot(...i))}function yh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sh={[Hr]:Hr,[Xr]:Zr,[qr]:qr,[Pi]:Yr,[Wr]:Wr,[Zr]:Xr,[Jr]:Jr,[Yr]:Pi},un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bo=Math.PI/180,Qr=180/Math.PI;function Jn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Au(i,t){return(i%t+t)%t}function To(i,t,e){return(1-e)*i+e*t}function Mh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bh(i,t){if(t.constructor===Float32Array)return i;let e=fo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Th(i,t){if(t.constructor===Float32Array)return i;let e=fo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*y;m<0&&(u=-u,d=-d,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),A=Math.sin(b);p=Math.sin(p*b)/A,o=Math.sin(o*b)/A,l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+y*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ao.copy(this).projectOnVector(t),this.sub(Ao)}reflect(t){return this.sub(Ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ao=new N,rc=new dn,kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],b=s[1],A=s[4],S=s[7],w=s[2],E=s[5],_=s[8];return r[0]=a*y+o*b+l*w,r[3]=a*m+o*A+l*E,r[6]=a*p+o*S+l*_,r[1]=c*y+h*b+f*w,r[4]=c*m+h*A+f*E,r[7]=c*p+h*S+f*_,r[2]=u*y+d*b+g*w,r[5]=u*m+d*A+g*E,r[8]=u*p+d*S+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eo.makeScale(t,e)),this}rotate(t){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eo.makeRotation(-t)),this}translate(t,e){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Eo=new kt,ac=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eu(){let i={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(s.r=wn(s.r),s.g=wn(s.g),s.b=wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:t,whitePoint:n,transfer:fs,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:re,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var ee=Eu();function wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ii(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var di,jr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{di===void 0&&(di=ps("canvas")),di.width=t.width,di.height=t.height;let s=di.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=di}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ps("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wn(e[n]/255)*255):e[n]=wn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wu=0,Ui=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wo(s[a].image)):r.push(wo(s[a]))}else r=wo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Ru=0,Ro=new N,Ce=class i extends un{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hn,s=hn,r=ke,a=Ln,o=ln,l=He,c=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Jn(),this.name="",this.source=new Ui(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Li:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case $r:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Li:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case $r:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=yl;Ce.DEFAULT_ANISOTROPY=1;var pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(d+1)/2,w=(p+1)/2,E=(h+u)/4,_=(f+y)/4,M=(g+m)/4;return A>S&&A>w?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=_/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=M/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ta=class extends un{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ce({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ui(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gs=class extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ae=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,y,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fi.setFromMatrixColumn(t,0).length(),r=1/fi.setFromMatrixColumn(t,1).length(),a=1/fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,y=c*f;e[0]=u+y*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,y=c*f;e[0]=u-y*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,y=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cu,t,Iu)}lookAt(t,e,n){let s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),On.crossVectors(n,We),On.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),On.crossVectors(n,We)),On.normalize(),fr.crossVectors(We,On),s[0]=On.x,s[4]=fr.x,s[8]=We.x,s[1]=On.y,s[5]=fr.y,s[9]=We.y,s[2]=On.z,s[6]=fr.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],b=n[3],A=n[7],S=n[11],w=n[15],E=s[0],_=s[4],M=s[8],U=s[12],I=s[1],D=s[5],O=s[9],H=s[13],C=s[2],k=s[6],X=s[10],G=s[14],et=s[3],W=s[7],Q=s[11],tt=s[15];return r[0]=a*E+o*I+l*C+c*et,r[4]=a*_+o*D+l*k+c*W,r[8]=a*M+o*O+l*X+c*Q,r[12]=a*U+o*H+l*G+c*tt,r[1]=h*E+f*I+u*C+d*et,r[5]=h*_+f*D+u*k+d*W,r[9]=h*M+f*O+u*X+d*Q,r[13]=h*U+f*H+u*G+d*tt,r[2]=g*E+y*I+m*C+p*et,r[6]=g*_+y*D+m*k+p*W,r[10]=g*M+y*O+m*X+p*Q,r[14]=g*U+y*H+m*G+p*tt,r[3]=b*E+A*I+S*C+w*et,r[7]=b*_+A*D+S*k+w*W,r[11]=b*M+A*O+S*X+w*Q,r[15]=b*U+A*H+S*G+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15],b=l*d-c*u,A=o*d-c*f,S=o*u-l*f,w=a*d-c*h,E=a*u-l*h,_=a*f-o*h;return e*(y*b-m*A+p*S)-n*(g*b-m*w+p*E)+s*(g*A-y*w+p*_)-r*(g*S-y*E+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],b=e*o-n*a,A=e*l-s*a,S=e*c-r*a,w=n*l-s*o,E=n*c-r*o,_=s*c-r*l,M=h*y-f*g,U=h*m-u*g,I=h*p-d*g,D=f*m-u*y,O=f*p-d*y,H=u*p-d*m,C=b*H-A*O+S*D+w*I-E*U+_*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/C;return t[0]=(o*H-l*O+c*D)*k,t[1]=(s*O-n*H-r*D)*k,t[2]=(y*_-m*E+p*w)*k,t[3]=(u*E-f*_-d*w)*k,t[4]=(l*I-a*H-c*U)*k,t[5]=(e*H-s*I+r*U)*k,t[6]=(m*S-g*_-p*A)*k,t[7]=(h*_-u*S+d*A)*k,t[8]=(a*O-o*I+c*M)*k,t[9]=(n*I-e*O-r*M)*k,t[10]=(g*E-y*S+p*b)*k,t[11]=(f*S-h*E-d*b)*k,t[12]=(o*U-a*D-l*M)*k,t[13]=(e*D-n*U+s*M)*k,t[14]=(y*A-g*w-m*b)*k,t[15]=(h*w-f*A+u*b)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,y=a*h,m=a*f,p=o*f,b=l*c,A=l*h,S=l*f,w=n.x,E=n.y,_=n.z;return s[0]=(1-(y+p))*w,s[1]=(d+S)*w,s[2]=(g-A)*w,s[3]=0,s[4]=(d-S)*E,s[5]=(1-(u+p))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+A)*_,s[9]=(m-b)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fi.set(s[0],s[1],s[2]).length(),o=fi.set(s[4],s[5],s[6]).length(),l=fi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),en.copy(this);let c=1/a,h=1/o,f=1/l;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=f,en.elements[9]*=f,en.elements[10]*=f,e.setFromRotationMatrix(en),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=$e,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===$e)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Di)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$e,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===$e)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Di)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fi=new N,en=new ae,Cu=new N(0,0,0),Iu=new N(1,1,1),On=new N,fr=new N,We=new N,lc=new ae,cc=new dn,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cc.setFromEuler(this),this.setFromQuaternion(cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pu=0,hc=new N,pi=new dn,yn=new ae,pr=new N,Qi=new N,Lu=new N,Du=new dn,uc=new N(1,0,0),dc=new N(0,1,0),fc=new N(0,0,1),pc={type:"added"},Nu={type:"removed"},mi={type:"childadded",child:null},Co={type:"childremoved",child:null},Se=class i extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Cn,n=new dn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new kt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.multiply(pi),this}rotateOnWorldAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.premultiply(pi),this}rotateX(t){return this.rotateOnAxis(uc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(fc,t)}translateOnAxis(t,e){return hc.copy(t).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(fc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pr.copy(t):pr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(Qi,pr,this.up):yn.lookAt(pr,Qi,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),pi.setFromRotationMatrix(yn),this.quaternion.premultiply(pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pc),mi.child=t,this.dispatchEvent(mi),mi.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nu),Co.child=t,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pc),mi.child=t,this.dispatchEvent(mi),mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,t,Lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,Du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Se.DEFAULT_UP=new N(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uu={type:"move"},Fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},mr={h:0,s:0,l:0};function Io(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Au(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Io(a,r,t+1/3),this.g=Io(a,r,t),this.b=Io(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=Ah[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ee.workingToColorSpace(De.copy(this),t),Math.round(Kt(De.r*255,0,255))*65536+Math.round(Kt(De.g*255,0,255))*256+Math.round(Kt(De.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=ze){ee.workingToColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(mr);let n=To(Bn.h,mr.h,e),s=To(Bn.s,mr.s,e),r=To(Bn.l,mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Ht;Ht.NAMES=Ah;var xs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vs=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},nn=new N,Sn=new N,Po=new N,Mn=new N,gi=new N,_i=new N,mc=new N,Lo=new N,Do=new N,No=new N,Uo=new pe,Fo=new pe,Oo=new pe,An=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),Sn.subVectors(n,e),Po.subVectors(t,e);let a=nn.dot(nn),o=nn.dot(Sn),l=nn.dot(Po),c=Sn.dot(Sn),h=Sn.dot(Po),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mn.x),l.addScaledVector(a,Mn.y),l.addScaledVector(o,Mn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Uo.setScalar(0),Fo.setScalar(0),Oo.setScalar(0),Uo.fromBufferAttribute(t,e),Fo.fromBufferAttribute(t,n),Oo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Uo,r.x),a.addScaledVector(Fo,r.y),a.addScaledVector(Oo,r.z),a}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),Sn.subVectors(t,e),nn.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),nn.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;gi.subVectors(s,n),_i.subVectors(r,n),Lo.subVectors(t,n);let l=gi.dot(Lo),c=_i.dot(Lo);if(l<=0&&c<=0)return e.copy(n);Do.subVectors(t,s);let h=gi.dot(Do),f=_i.dot(Do);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(gi,a);No.subVectors(t,r);let d=gi.dot(No),g=_i.dot(No);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(_i,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return mc.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(mc,o);let p=1/(m+y+u);return a=y*p,o=u*p,e.copy(n).addScaledVector(gi,a).addScaledVector(_i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ji),_r.subVectors(this.max,ji),xi.subVectors(t.a,ji),vi.subVectors(t.b,ji),yi.subVectors(t.c,ji),zn.subVectors(vi,xi),kn.subVectors(yi,vi),jn.subVectors(xi,yi);let e=[0,-zn.z,zn.y,0,-kn.z,kn.y,0,-jn.z,jn.y,zn.z,0,-zn.x,kn.z,0,-kn.x,jn.z,0,-jn.x,-zn.y,zn.x,0,-kn.y,kn.x,0,-jn.y,jn.x,0];return!Bo(e,xi,vi,yi,_r)||(e=[1,0,0,0,1,0,0,0,1],!Bo(e,xi,vi,yi,_r))?!1:(xr.crossVectors(zn,kn),e=[xr.x,xr.y,xr.z],Bo(e,xi,vi,yi,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bn=[new N,new N,new N,new N,new N,new N,new N,new N],sn=new N,gr=new fn,xi=new N,vi=new N,yi=new N,zn=new N,kn=new N,jn=new N,ji=new N,_r=new N,xr=new N,ti=new N;function Bo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ti.fromArray(i,r);let o=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),l=t.dot(ti),c=e.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ye=new N,vr=new lt,Fu=0,Ke=class extends un{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=je,this.version=0,this._normalizationScale=t!==void 0?fo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Th(t,this.array)}};var ys=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ss=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ou=new fn,ts=new N,zo=new N,In=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ou.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);let e=ts.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(zo)),this.expandByPoint(ts.copy(t.center).sub(zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bu=0,Je=new ae,ko=new Se,Si=new N,Xe=new fn,es=new fn,Ee=new N,Ue=class i extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?Ss:ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Xe.min,es.min),Xe.expandByPoint(Ee),Ee.addVectors(Xe.max,es.max),Xe.expandByPoint(Ee)):(Xe.expandByPoint(es.min),Xe.expandByPoint(es.max))}Xe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ee.fromBufferAttribute(o,c),l&&(Si.fromBufferAttribute(t,c),Ee.add(Si)),s=Math.max(s,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new N,l[U]=new N;let h=new N,f=new N,u=new N,d=new lt,g=new lt,y=new lt,m=new N,p=new N;function b(U,I,D){c[U]=c[I]=c[D]=1,h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,D),d.fromBufferAttribute(r,U),g.fromBufferAttribute(r,I),y.fromBufferAttribute(r,D),f.sub(h),u.sub(h),g.sub(d),y.sub(d);let O=1/(g.x*y.y-y.x*g.y);isFinite(O)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(O),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(O),o[U].add(m),o[I].add(m),o[D].add(m),l[U].add(p),l[I].add(p),l[D].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let U=0,I=A.length;U<I;++U){let D=A[U],O=D.start,H=D.count;for(let C=O,k=O+H;C<k;C+=3)b(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let S=new N,w=new N,E=new N,_=new N;function M(U){E.fromBufferAttribute(s,U),_.copy(E);let I=o[U];S.copy(I),S.sub(E.multiplyScalar(E.dot(I))).normalize(),w.crossVectors(_,I);let O=w.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,O)}for(let U=0,I=n.count;U<I;++U)c[U]&&M(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Ke(u,h,f)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Il,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Jn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Be=new N,Ms=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?fo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ms("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ms("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Th(t,this.data.array)}},Go=new N,zu=new N,ku=new kt,rn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Go.subVectors(n,e).cross(zu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Go),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ku.getNormalMatrix(t),s=this.coplanarPoint(Go).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gu=0,pn=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=qi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=dl,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oi=class extends pn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mi,ns=new N,bi=new N,Ti=new N,Ai=new lt,is=new lt,Eh=new ae,yr=new N,ss=new N,Sr=new N,_c=new lt,Vo=new lt,xc=new lt,bs=class extends Se{constructor(t=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",Mi===void 0){Mi=new Ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new na(e,5);Mi.setIndex([0,1,2,0,2,3]),Mi.setAttribute("position",new Ms(n,3,0,!1)),Mi.setAttribute("uv",new Ms(n,2,3,!1))}this.geometry=Mi,this.material=t,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bi.setFromMatrixScale(this.matrixWorld),Eh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ti.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bi.multiplyScalar(-Ti.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Mr(yr.set(-.5,-.5,0),Ti,a,bi,s,r),Mr(ss.set(.5,-.5,0),Ti,a,bi,s,r),Mr(Sr.set(.5,.5,0),Ti,a,bi,s,r),_c.set(0,0),Vo.set(1,0),xc.set(1,1);let o=t.ray.intersectTriangle(yr,ss,Sr,!1,ns);if(o===null&&(Mr(ss.set(-.5,.5,0),Ti,a,bi,s,r),Vo.set(0,1),o=t.ray.intersectTriangle(yr,Sr,ss,!1,ns),o===null))return;let l=t.ray.origin.distanceTo(ns);l<t.near||l>t.far||e.push({distance:l,point:ns.clone(),uv:An.getInterpolation(ns,yr,ss,Sr,_c,Vo,xc,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Mr(i,t,e,n,s,r){Ai.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(is.x=r*Ai.x-s*Ai.y,is.y=s*Ai.x+r*Ai.y):is.copy(Ai),i.copy(t),i.x+=is.x,i.y+=is.y,i.applyMatrix4(Eh)}var Tn=new N,Ho=new N,br=new N,Tr=new N,Ts=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ho.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),Tr.copy(this.origin).sub(Ho);let r=t.distanceTo(e)*.5,a=-this.direction.dot(br),o=Tr.dot(this.direction),l=-Tr.dot(br),c=Tr.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ho).addScaledVector(br,u),d}intersectSphere(t,e){if(t.radius<0)return null;Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,b=n.y-a.y,A=n.z-a.z,S=Math.abs(l),w=Math.abs(c),E=Math.abs(h),_,M,U,I,D,O,H,C,k,X,G,et;if(S>=w&&S>=E?(U=l,O=f,k=g,et=p,l>=0?(_=c,M=h,I=u,D=d,H=y,C=m,X=b,G=A):(_=h,M=c,I=d,D=u,H=m,C=y,X=A,G=b)):w>=E?(U=c,O=u,k=y,et=b,c>=0?(_=h,M=l,I=d,D=f,H=m,C=g,X=A,G=p):(_=l,M=h,I=f,D=d,H=g,C=m,X=p,G=A)):(U=h,O=d,k=m,et=A,h>=0?(_=l,M=c,I=f,D=u,H=g,C=y,X=p,G=b):(_=c,M=l,I=u,D=f,H=y,C=g,X=b,G=p)),U===0)return null;let W=_/U,Q=M/U,tt=1/U,bt=I-W*O,Ut=D-Q*O,Y=H-W*k,_t=C-Q*k,Tt=X-W*et,Lt=G-Q*et,xt=Tt*_t-Lt*Y,Dt=bt*Lt-Ut*Tt,ue=Y*Ut-_t*bt;if(s){if(xt<0||Dt<0||ue<0)return null}else if((xt<0||Dt<0||ue<0)&&(xt>0||Dt>0||ue>0))return null;let Ft=xt+Dt+ue;if(Ft===0)return null;let Yt=tt*(xt*O+Dt*k+ue*et);return(Ft>0?Yt<0:Yt>0)?null:this.at(Yt/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bi=class extends pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vc=new ae,ei=new Ts,Ar=new In,yc=new N,Er=new N,wr=new N,Rr=new N,Wo=new N,Cr=new N,Sc=new N,Ir=new N,Ve=class extends Se{constructor(t=new Ue,e=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Wo.fromBufferAttribute(f,t),a?Cr.addScaledVector(Wo,h):Cr.addScaledVector(Wo.sub(e),h))}e.add(Cr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(Ar.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Ar,yc)===null||ei.origin.distanceToSquared(yc)>(t.far-t.near)**2))&&(vc.copy(r).invert(),ei.copy(t.ray).applyMatrix4(vc),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),A=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=b,w=A;S<w;S+=3){let E=o.getX(S),_=o.getX(S+1),M=o.getX(S+2);s=Pr(this,p,t,n,c,h,f,E,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let b=o.getX(m),A=o.getX(m+1),S=o.getX(m+2);s=Pr(this,a,t,n,c,h,f,b,A,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=b,w=A;S<w;S+=3){let E=S,_=S+1,M=S+2;s=Pr(this,p,t,n,c,h,f,E,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let b=m,A=m+1,S=m+2;s=Pr(this,a,t,n,c,h,f,b,A,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Vu(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Yn,o),l===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ir);return c<e.near||c>e.far?null:{distance:c,point:Ir.clone(),object:i}}function Pr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Er),i.getVertexPosition(l,wr),i.getVertexPosition(c,Rr);let h=Vu(i,t,e,n,Er,wr,Rr,Sc);if(h){let f=new N;An.getBarycoord(Sc,Er,wr,Rr,f),s&&(h.uv=An.getInterpolatedAttribute(s,o,l,c,f,new lt)),r&&(h.uv1=An.getInterpolatedAttribute(r,o,l,c,f,new lt)),a&&(h.normal=An.getInterpolatedAttribute(a,o,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};An.getNormal(Er,wr,Rr,u.normal),h.face=u,h.barycoord=f}return h}var As=class extends Ce{constructor(t=null,e=1,n=1,s,r,a,o,l,c=we,h=we,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ei=new ae,Mc=new ae,Lr=[],bc=new fn,Hu=new ae,rs=new Ve,as=new In,ws=class extends Ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ei),bc.copy(t.boundingBox).applyMatrix4(Ei),this.boundingBox.union(bc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ei),as.copy(t.boundingSphere).applyMatrix4(Ei),this.boundingSphere.union(as)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(n),t.ray.intersectsSphere(as)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ei),Mc.multiplyMatrices(n,Ei),rs.matrixWorld=Mc,rs.raycast(t,Lr);for(let a=0,o=Lr.length;a<o;a++){let l=Lr[a];l.instanceId=r,l.object=this,e.push(l)}Lr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(s*this.count),s,this.count,Pa,je));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ni=new In,Wu=new lt(.5,.5),Dr=new N,Vn=class{constructor(t=new rn,e=new rn,n=new rn,s=new rn,r=new rn,a=new rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$e,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],b=r[12],A=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,p-g,w-b).normalize(),s[1].setComponents(c+a,d+h,p+g,w+b).normalize(),s[2].setComponents(c+o,d+f,p+y,w+A).normalize(),s[3].setComponents(c-o,d-f,p-y,w-A).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,d-u,p-m,w-S).normalize();else if(s[4].setComponents(c-l,d-u,p-m,w-S).normalize(),e===$e)s[5].setComponents(c+l,d+u,p+m,w+S).normalize();else if(e===Di)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){ni.center.set(0,0,0);let e=Wu.distanceTo(t.center);return ni.radius=.7071067811865476+e,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tc=new ae,ia=class i{constructor(){this.coordinateSystem=$e,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vn),n[s].setFromProjectionMatrix(Tc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zi=class extends pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ac=new ae,jo=new Ts,Nr=new In,Ur=new N,Rs=class extends Se{constructor(t=new Ue,e=new zi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(s),Nr.radius+=r,t.ray.intersectsSphere(Nr)===!1)return;Ac.copy(s).invert(),jo.copy(t.ray).applyMatrix4(Ac);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,y=d;g<y;g++){let m=c.getX(g);Ur.fromBufferAttribute(f,m),Ec(Ur,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,y=d;g<y;g++)Ur.fromBufferAttribute(f,g),Ec(Ur,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ec(i,t,e,n,s,r,a){let o=jo.distanceSqToPoint(i);if(o<e){let l=new N;jo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Cs=class extends Ce{constructor(t=[],e=ci,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Is=class extends Ce{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends Ce{constructor(t,e,n=an,s,r,a,o=we,l=we,c,h=Rn,f=1){if(h!==Rn&&h!==Dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ui(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ps=class extends Pn{constructor(t,e=an,n=ci,s,r,a=we,o=we,l,c=Rn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ls=class extends Ce{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hn=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function g(y,m,p,b,A,S,w,E,_,M,U){let I=S/_,D=w/M,O=S/2,H=w/2,C=E/2,k=_+1,X=M+1,G=0,et=0,W=new N;for(let Q=0;Q<X;Q++){let tt=Q*D-H;for(let bt=0;bt<k;bt++){let Ut=bt*I-O;W[y]=Ut*b,W[m]=tt*A,W[p]=C,c.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[p]=E>0?1:-1,h.push(W.x,W.y,W.z),f.push(bt/_),f.push(1-Q/M),G+=1}}for(let Q=0;Q<M;Q++)for(let tt=0;tt<_;tt++){let bt=u+tt+k*Q,Ut=u+tt+k*(Q+1),Y=u+(tt+1)+k*(Q+1),_t=u+(tt+1)+k*Q;l.push(bt,Ut,_t),l.push(Ut,Y,_t),et+=6}o.addGroup(d,et,U),d+=et,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ds=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,y=[],m=n/2,p=0;b(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(d,2));function b(){let S=new N,w=new N,E=0,_=(e-t)/n;for(let M=0;M<=r;M++){let U=[],I=M/r,D=I*(e-t)+t;for(let O=0;O<=s;O++){let H=O/s,C=H*l+o,k=Math.sin(C),X=Math.cos(C);w.x=D*k,w.y=-I*n+m,w.z=D*X,f.push(w.x,w.y,w.z),S.set(k,_,X).normalize(),u.push(S.x,S.y,S.z),d.push(H,1-I),U.push(g++)}y.push(U)}for(let M=0;M<s;M++)for(let U=0;U<r;U++){let I=y[U][M],D=y[U+1][M],O=y[U+1][M+1],H=y[U][M+1];(t>0||U!==0)&&(h.push(I,D,H),E+=3),(e>0||U!==r-1)&&(h.push(D,O,H),E+=3)}c.addGroup(p,E,0),p+=E}function A(S){let w=g,E=new lt,_=new N,M=0,U=S===!0?t:e,I=S===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*I,0),u.push(0,I,0),d.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let C=O/s*l+o,k=Math.cos(C),X=Math.sin(C);_.x=U*X,_.y=m*I,_.z=U*k,f.push(_.x,_.y,_.z),u.push(0,I,0),E.x=k*.5+.5,E.y=X*.5*I+.5,d.push(E.x,E.y),g++}for(let O=0;O<s;O++){let H=w+O,C=D+O;S===!0?h.push(C,C+1,H):h.push(C+1,C,H),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ye=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new lt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ae;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ki=class extends Ye{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sa=class extends ki{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ll(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var wc=new N,Rc=new N,Xo=new Ll,qo=new Ll,Yo=new Ll,ra=class extends Ye{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Rc.subVectors(s[0],s[1]).add(s[0]),c=Rc);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(wc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Xo.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,y,m),qo.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,y,m),Yo.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Xo.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),qo.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Yo.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Xo.calc(l),qo.calc(l),Yo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Xu(i,t){let e=1-i;return e*e*t}function qu(i,t){return 2*(1-i)*i*t}function Yu(i,t){return i*i*t}function cs(i,t,e,n){return Xu(i,t)+qu(i,e)+Yu(i,n)}function Zu(i,t){let e=1-i;return e*e*e*t}function Ju(i,t){let e=1-i;return 3*e*e*i*t}function $u(i,t){return 3*(1-i)*i*i*t}function Ku(i,t){return i*i*i*t}function hs(i,t,e,n,s){return Zu(i,t)+Ju(i,e)+$u(i,n)+Ku(i,s)}var Ns=class extends Ye{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hs(t,s.x,r.x,a.x,o.x),hs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends Ye{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hs(t,s.x,r.x,a.x,o.x),hs(t,s.y,r.y,a.y,o.y),hs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Us=class extends Ye{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Ye{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fs=class extends Ye{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(cs(t,s.x,r.x,a.x),cs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Ye{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(cs(t,s.x,r.x,a.x),cs(t,s.y,r.y,a.y),cs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Os=class extends Ye{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Cc(o,l.x,c.x,h.x,f.x),Cc(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},tl=Object.freeze({__proto__:null,ArcCurve:sa,CatmullRomCurve3:ra,CubicBezierCurve:Ns,CubicBezierCurve3:aa,EllipseCurve:ki,LineCurve:Us,LineCurve3:oa,QuadraticBezierCurve:Fs,QuadraticBezierCurve3:la,SplineCurve:Os}),ca=class extends Ye{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new tl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bs=class extends ca{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Us(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Fs(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ns(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Os(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ki(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gi=class extends Bs{constructor(t){super(t),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Bs().fromJSON(s))}return this}};function Qu(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=id(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return zs(r,a,e,o,l,c,0),a}function wh(i,t,e,n,s){let r;if(s===pd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ic(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ic(a/n|0,i[a],i[a+1],r);return r&&Vi(r,r.next)&&(Gs(r),r=r.next),r}function si(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vi(e,e.next)||ge(e.prev,e,e.next)===0)){if(Gs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ld(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?td(i,n,s,r):ju(i)){t.push(l.i,i.i,c.i),Gs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ed(si(i),t),zs(i,t,e,n,s,r,2)):a===2&&nd(i,t,e,n,s,r):zs(si(i),t,e,n,s,r,1);break}}}function ju(i){let t=i.prev,e=i,n=i.next;if(ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&os(s,o,r,l,a,c,g.x,g.y)&&ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function td(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ge(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),y=Math.max(o,l,c),m=Math.max(h,f,u),p=el(d,g,t,e,n),b=el(y,m,t,e,n),A=i.prevZ,S=i.nextZ;for(;A&&A.z>=p&&S&&S.z<=b;){if(A.x>=d&&A.x<=y&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&os(o,h,l,f,c,u,A.x,A.y)&&ge(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=d&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&os(o,h,l,f,c,u,S.x,S.y)&&ge(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=p;){if(A.x>=d&&A.x<=y&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&os(o,h,l,f,c,u,A.x,A.y)&&ge(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=b;){if(S.x>=d&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&os(o,h,l,f,c,u,S.x,S.y)&&ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ed(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Vi(n,s)&&Ch(n,e,e.next,s)&&ks(n,s)&&ks(s,n)&&(t.push(n.i,e.i,s.i),Gs(e),Gs(e.next),e=i=s),e=e.next}while(e!==i);return si(e)}function nd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ud(a,o)){let l=Ih(a,o);a=si(a,a.next),l=si(l,l.next),zs(a,t,e,n,s,r,0),zs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function id(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=wh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hd(c))}s.sort(sd);for(let r=0;r<s.length;r++)e=rd(s[r],e);return e}function sd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rd(i,t){let e=ad(i,t);if(!e)return t;let n=Ih(e,i);return si(n,n.next),si(e,e.next)}function ad(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Vi(i,e))return e;do{if(Vi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Rh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ks(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&od(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function od(i,t){return ge(i.prev,i,t.prev)<0&&ge(t.next,i,i.next)<0}function ld(i,t,e,n){let s=i;do s.z===0&&(s.z=el(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cd(s)}function cd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function el(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function os(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Rh(i,t,e,n,s,r,a,o)}function ud(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dd(i,t)&&(ks(i,t)&&ks(t,i)&&fd(i,t)&&(ge(i.prev,i,t.prev)||ge(i,t.prev,t))||Vi(i,t)&&ge(i.prev,i,i.next)>0&&ge(t.prev,t,t.next)>0)}function ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vi(i,t){return i.x===t.x&&i.y===t.y}function Ch(i,t,e,n){let s=Or(ge(i,t,e)),r=Or(ge(i,t,n)),a=Or(ge(e,n,i)),o=Or(ge(e,n,t));return!!(s!==r&&a!==o||s===0&&Fr(i,e,t)||r===0&&Fr(i,n,t)||a===0&&Fr(e,i,n)||o===0&&Fr(e,t,n))}function Fr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Or(i){return i>0?1:i<0?-1:0}function dd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ch(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ks(i,t){return ge(i.prev,i,i.next)<0?ge(i,t,i.next)>=0&&ge(i,i.prev,t)>=0:ge(i,t,i.prev)<0||ge(i,i.next,t)<0}function fd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ih(i,t){let e=nl(i.i,i.x,i.y),n=nl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ic(i,t,e,n){let s=nl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var il=class{static triangulate(t,e,n=2){return Qu(t,e,n)}},ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pc(t),Lc(n,t);let a=t.length;e.forEach(Pc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Lc(n,e[l]);let o=il.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Vs=class i extends Ue{constructor(t=new Gi([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:md,A,S=!1,w,E,_,M;if(p){A=p.getSpacedPoints(h),S=!0,u=!1;let j=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,j),E=new N,_=new N,M=new N}u||(m=0,d=0,g=0,y=0);let U=o.extractPoints(c),I=U.shape,D=U.holes;if(!ii.isClockWise(I)){I=I.reverse();for(let j=0,ct=D.length;j<ct;j++){let rt=D[j];ii.isClockWise(rt)&&(D[j]=rt.reverse())}}function H(j){let rt=10000000000000001e-36,Mt=j[0];for(let gt=1;gt<=j.length;gt++){let Vt=gt%j.length,Ct=j[Vt],$t=Ct.x-Mt.x,Qt=Ct.y-Mt.y,ie=$t*$t+Qt*Qt,L=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(Mt.x),Math.abs(Mt.y)),xe=rt*L*L;if(ie<=xe){j.splice(Vt,1),gt--;continue}Mt=Ct}}H(I),D.forEach(H);let C=D.length,k=I;for(let j=0;j<C;j++){let ct=D[j];I=I.concat(ct)}function X(j,ct,rt){return ct||Bt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ct,rt)}let G=I.length;function et(j,ct,rt){let Mt,gt,Vt,Ct=j.x-ct.x,$t=j.y-ct.y,Qt=rt.x-j.x,ie=rt.y-j.y,L=Ct*Ct+$t*$t,xe=Ct*ie-$t*Qt;if(Math.abs(xe)>Number.EPSILON){let Zt=Math.sqrt(L),le=Math.sqrt(Qt*Qt+ie*ie),ft=ct.x-$t/Zt,_e=ct.y+Ct/Zt,Nt=rt.x-ie/le,zt=rt.y+Qt/le,T=((Nt-ft)*ie-(zt-_e)*Qt)/(Ct*ie-$t*Qt);Mt=ft+Ct*T-j.x,gt=_e+$t*T-j.y;let x=Mt*Mt+gt*gt;if(x<=2)return new lt(Mt,gt);Vt=Math.sqrt(x/2)}else{let Zt=!1;Ct>Number.EPSILON?Qt>Number.EPSILON&&(Zt=!0):Ct<-Number.EPSILON?Qt<-Number.EPSILON&&(Zt=!0):Math.sign($t)===Math.sign(ie)&&(Zt=!0),Zt?(Mt=-$t,gt=Ct,Vt=Math.sqrt(L)):(Mt=Ct,gt=$t,Vt=Math.sqrt(L/2))}return new lt(Mt/Vt,gt/Vt)}let W=[];for(let j=0,ct=k.length,rt=ct-1,Mt=j+1;j<ct;j++,rt++,Mt++)rt===ct&&(rt=0),Mt===ct&&(Mt=0),W[j]=et(k[j],k[rt],k[Mt]);let Q=[],tt,bt=W.concat();for(let j=0,ct=C;j<ct;j++){let rt=D[j];tt=[];for(let Mt=0,gt=rt.length,Vt=gt-1,Ct=Mt+1;Mt<gt;Mt++,Vt++,Ct++)Vt===gt&&(Vt=0),Ct===gt&&(Ct=0),tt[Mt]=et(rt[Mt],rt[Vt],rt[Ct]);Q.push(tt),bt=bt.concat(tt)}let Ut;if(m===0)Ut=ii.triangulateShape(k,D);else{let j=[],ct=[];for(let rt=0;rt<m;rt++){let Mt=rt/m,gt=d*Math.cos(Mt*Math.PI/2),Vt=g*Math.sin(Mt*Math.PI/2)+y;for(let Ct=0,$t=k.length;Ct<$t;Ct++){let Qt=X(k[Ct],W[Ct],Vt);Dt(Qt.x,Qt.y,-gt),Mt===0&&j.push(Qt)}for(let Ct=0,$t=C;Ct<$t;Ct++){let Qt=D[Ct];tt=Q[Ct];let ie=[];for(let L=0,xe=Qt.length;L<xe;L++){let Zt=X(Qt[L],tt[L],Vt);Dt(Zt.x,Zt.y,-gt),Mt===0&&ie.push(Zt)}Mt===0&&ct.push(ie)}}Ut=ii.triangulateShape(j,ct)}let Y=Ut.length,_t=g+y;for(let j=0;j<G;j++){let ct=u?X(I[j],bt[j],_t):I[j];S?(_.copy(w.normals[0]).multiplyScalar(ct.x),E.copy(w.binormals[0]).multiplyScalar(ct.y),M.copy(A[0]).add(_).add(E),Dt(M.x,M.y,M.z)):Dt(ct.x,ct.y,0)}for(let j=1;j<=h;j++)for(let ct=0;ct<G;ct++){let rt=u?X(I[ct],bt[ct],_t):I[ct];S?(_.copy(w.normals[j]).multiplyScalar(rt.x),E.copy(w.binormals[j]).multiplyScalar(rt.y),M.copy(A[j]).add(_).add(E),Dt(M.x,M.y,M.z)):Dt(rt.x,rt.y,f/h*j)}for(let j=m-1;j>=0;j--){let ct=j/m,rt=d*Math.cos(ct*Math.PI/2),Mt=g*Math.sin(ct*Math.PI/2)+y;for(let gt=0,Vt=k.length;gt<Vt;gt++){let Ct=X(k[gt],W[gt],Mt);Dt(Ct.x,Ct.y,f+rt)}for(let gt=0,Vt=D.length;gt<Vt;gt++){let Ct=D[gt];tt=Q[gt];for(let $t=0,Qt=Ct.length;$t<Qt;$t++){let ie=X(Ct[$t],tt[$t],Mt);S?Dt(ie.x,ie.y+A[h-1].y,A[h-1].x+rt):Dt(ie.x,ie.y,f+rt)}}}Tt(),Lt();function Tt(){let j=s.length/3;if(u){let ct=0,rt=G*ct;for(let Mt=0;Mt<Y;Mt++){let gt=Ut[Mt];ue(gt[2]+rt,gt[1]+rt,gt[0]+rt)}ct=h+m*2,rt=G*ct;for(let Mt=0;Mt<Y;Mt++){let gt=Ut[Mt];ue(gt[0]+rt,gt[1]+rt,gt[2]+rt)}}else{for(let ct=0;ct<Y;ct++){let rt=Ut[ct];ue(rt[2],rt[1],rt[0])}for(let ct=0;ct<Y;ct++){let rt=Ut[ct];ue(rt[0]+G*h,rt[1]+G*h,rt[2]+G*h)}}n.addGroup(j,s.length/3-j,0)}function Lt(){let j=s.length/3,ct=0;xt(k,ct),ct+=k.length;for(let rt=0,Mt=D.length;rt<Mt;rt++){let gt=D[rt];xt(gt,ct),ct+=gt.length}n.addGroup(j,s.length/3-j,1)}function xt(j,ct){let rt=j.length;for(;--rt>=0;){let Mt=rt,gt=rt-1;gt<0&&(gt=j.length-1);for(let Vt=0,Ct=h+m*2;Vt<Ct;Vt++){let $t=G*Vt,Qt=G*(Vt+1),ie=ct+Mt+$t,L=ct+gt+$t,xe=ct+gt+Qt,Zt=ct+Mt+Qt;Ft(ie,L,xe,Zt)}}}function Dt(j,ct,rt){l.push(j),l.push(ct),l.push(rt)}function ue(j,ct,rt){Yt(j),Yt(ct),Yt(rt);let Mt=s.length/3,gt=b.generateTopUV(n,s,Mt-3,Mt-2,Mt-1);Jt(gt[0]),Jt(gt[1]),Jt(gt[2])}function Ft(j,ct,rt,Mt){Yt(j),Yt(ct),Yt(Mt),Yt(ct),Yt(rt),Yt(Mt);let gt=s.length/3,Vt=b.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);Jt(Vt[0]),Jt(Vt[1]),Jt(Vt[3]),Jt(Vt[1]),Jt(Vt[2]),Jt(Vt[3])}function Yt(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function Jt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tl[s.type]().fromJSON(s)),new i(n,t.options)}},md={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new lt(r,a),new lt(o,l),new lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new lt(a,1-l),new lt(c,1-f),new lt(u,1-g),new lt(y,1-p)]:[new lt(o,1-l),new lt(h,1-f),new lt(d,1-g),new lt(m,1-p)]}};function gd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ri=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let b=p*u-a;for(let A=0;A<c;A++){let S=A*f-r;g.push(S,-b,0),y.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let A=b+c*p,S=b+c*(p+1),w=b+1+c*(p+1),E=b+1+c*p;d.push(A,S,E),d.push(S,w,E)}this.setIndex(d),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Hs=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new N,u=new N,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let b=[],A=p/n,S=a+A*o,w=t*Math.cos(S),E=Math.sqrt(t*t-w*w),_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let U=M/e,I=s+U*r;f.x=-E*Math.cos(I),f.y=w,f.z=E*Math.sin(I),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(U+_,1-A),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let A=h[p][b+1],S=h[p][b],w=h[p+1][b],E=h[p+1][b+1];(p!==0||a>0)&&d.push(A,S,E),(p!==n-1||l<Math.PI)&&d.push(S,w,E)}this.setIndex(d),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ws=class i extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new N,d=new N,g=new N;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let p=0;p<=s;p++){let b=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(b),d.y=(t+e*Math.cos(m))*Math.sin(b),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,A=(s+1)*(y-1)+m,S=(s+1)*y+m;l.push(p,b,S),l.push(b,A,S)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ui(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Dc(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Dc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Fe(i){let t={};for(let e=0;e<i.length;e++){let n=ui(i[e]);for(let s in n)t[s]=n[s]}return t}function Dc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _d(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Ph={clone:ui,merge:Fe},xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ui(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ha=class extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xs=class extends pn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ht(16777215),this.specular=new Ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ta,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ua=class extends pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},da=class extends pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Br(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Wn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fa=class extends Wn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$o,endingEnd:$o}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ko:r=t,o=2*e-n;break;case Qo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ko:a=t,l=2*n-e;break;case Qo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,b=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,A=(-1-d)*m+(1.5+d)*y+.5*g,S=d*m-d*y;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+b*a[c+w]+A*a[l+w]+S*a[f+w];return r}},pa=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},ma=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ga=class extends Wn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],p=d*u+g*2,b=f[p],A=f[p+1],S=t*u+g*2,w=h[S],E=h[S+1],_=Sd(n,e,b,w,s);r[g]=Lh(_,y,A,E,m)}return r}};function Lh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function yd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Lh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=yd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ze=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wi(e,this.TimeBufferType),this.values=wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wi(t.times,Array),values:wi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Br(t.settings)&&(n.settings={inTangents:wi(t.settings.inTangents,Array),outTangents:wi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ga(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case us:e=this.InterpolantFactoryMethodDiscrete;break;case Kr:e=this.InterpolantFactoryMethodLinear;break;case Gr:e=this.InterpolantFactoryMethodSmooth;break;case Jo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return us;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return Gr;case this.InterpolantFactoryMethodBezier:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Br(this.settings)&&(Nc(this.settings.inTangents,t),Nc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Br(this.settings)&&(Uc(this.settings.inTangents,t),Uc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Tu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[u+g]||y!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Br(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ze.prototype.ValueTypeName="";Ze.prototype.TimeBufferType=Float32Array;Ze.prototype.ValueBufferType=Float32Array;Ze.prototype.DefaultInterpolation=Kr;var Xn=class extends Ze{constructor(t,e,n){super(t,e,n)}};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=us;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};_a.prototype.ValueTypeName="color";var xa=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};xa.prototype.ValueTypeName="number";var va=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},qs=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}};qs.prototype.ValueTypeName="quaternion";qs.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends Ze{constructor(t,e,n){super(t,e,n)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=us;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};ya.prototype.ValueTypeName="vector";var Sa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dh=new Sa,Ma=class{constructor(t){this.manager=t!==void 0?t:Dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi=class extends Se{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ys=class extends Hi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zo=new ae,Fc=new N,Oc=new N,Zs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=He,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vn,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fc),Oc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Di||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zr=new N,kr=new dn,cn=new N,Js=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=$e,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zr,kr,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,kr,cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(zr,kr,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,kr,cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gn=new N,Bc=new lt,zc=new lt,Ne=class extends Js{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,Bc,zc),e.subVectors(zc,Bc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var sl=class extends Zs{constructor(){super(new Ne(90,1,.5,500)),this.isPointLightShadow=!0}},$s=class extends Hi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ks=class extends Js{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rl=class extends Zs{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends Hi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new rl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ri=-90,Ci=1,Wi=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(Ri,Ci,t,e);s.layers=this.layers,this.add(s);let r=new Ne(Ri,Ci,t,e);r.layers=this.layers,this.add(r);let a=new Ne(Ri,Ci,t,e);a.layers=this.layers,this.add(a);let o=new Ne(Ri,Ci,t,e);o.layers=this.layers,this.add(o);let l=new Ne(Ri,Ci,t,e);l.layers=this.layers,this.add(l);let c=new Ne(Ri,Ci,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===$e)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Di)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ba=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nl="\\[\\]\\.:\\/",Md=new RegExp("["+Nl+"]","g"),Ul="[^"+Nl+"]",bd="[^"+Nl.replace("\\.","")+"]",Td=/((?:WC+[\/:])*)/.source.replace("WC",Ul),Ad=/(WCOD+)?/.source.replace("WCOD",bd),Ed=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),wd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),Rd=new RegExp("^"+Td+Ad+Ed+wd+"$"),Cd=["material","materials","bones","map"],al=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Md,"")}static parseTrackName(t){let e=Rd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=al;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y_=new Float32Array(1);var ol=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Fl(i,t,e,n){let s=Id(n);switch(e){case Al:return i*t;case Pa:return i*t/s.components*s.byteLength;case La:return i*t/s.components*s.byteLength;case Zn:return i*t*2/s.components*s.byteLength;case Da:return i*t*2/s.components*s.byteLength;case El:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case Na:return i*t*4/s.components*s.byteLength;case er:case nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:case Ba:return Math.max(i,16)*Math.max(t,8)/4;case Ua:case Oa:return Math.max(i,8)*Math.max(t,8)/2;case za:case ka:case Va:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:case rr:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case io:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ro:case ao:case oo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lo:case co:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ar:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Id(i){switch(i){case He:case Sl:return{byteLength:1,components:1};case Zi:case Ml:case on:return{byteLength:2,components:1};case Ca:case Ia:return{byteLength:2,components:4};case an:case Ra:case je:return{byteLength:4,components:1};case bl:case Tl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function eu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ld(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nd=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gd=`#ifdef USE_BATCHING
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nf=`#define PI 3.141592653589793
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
} // validated`,sf=`vec3 transformedNormal = objectNormal;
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
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yf=`#ifdef USE_GRADIENTMAP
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
}`,Sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#include <lightprobes_pars_fragment>`,Af=`#ifdef USE_ENVMAP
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
#endif`,Ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,If=`PhysicalMaterial material;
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
#endif`,Pf=`uniform sampler2D dfgLUT;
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
}`,Lf=`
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hf=`#if defined( USE_POINTS_UV )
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
#endif`,Wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jf=`#ifndef FLAT_SHADED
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
#endif`,ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,np=`#ifdef USE_NORMALMAP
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
#endif`,ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xp=`float getShadowMask() {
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
}`,vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Np=`uniform sampler2D t2D;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform float backgroundBlurriness;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,kp=`#if DEPTH_PACKING == 3200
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
}`,Vp=`#define DISTANCE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`uniform float scale;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,Jp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,jp=`#define NORMAL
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
}`,em=`#define PHONG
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
}`,nm=`#define PHONG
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
}`,im=`#define STANDARD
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
}`,sm=`#define STANDARD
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
}`,rm=`#define TOON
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
}`,am=`#define TOON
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
}`,om=`uniform float size;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,um=`uniform float rotation;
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
}`,dm=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Dd,alphahash_pars_fragment:Nd,alphamap_fragment:Ud,alphamap_pars_fragment:Fd,alphatest_fragment:Od,alphatest_pars_fragment:Bd,aomap_fragment:zd,aomap_pars_fragment:kd,batching_pars_vertex:Gd,batching_vertex:Vd,begin_vertex:Hd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:qd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Jd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Kd,color_fragment:Qd,color_pars_fragment:jd,color_pars_vertex:tf,color_vertex:ef,common:nf,defaultnormal_vertex:sf,displacementmap_pars_vertex:rf,displacementmap_vertex:af,emissivemap_fragment:of,emissivemap_pars_fragment:lf,colorspace_fragment:cf,colorspace_pars_fragment:hf,envmap_fragment:uf,envmap_common_pars_fragment:df,envmap_pars_fragment:ff,envmap_pars_vertex:pf,envmap_physical_pars_fragment:Af,envmap_vertex:mf,fog_vertex:gf,fog_pars_vertex:_f,fog_fragment:xf,fog_pars_fragment:vf,gradientmap_pars_fragment:yf,lightmap_pars_fragment:Sf,lights_lambert_fragment:Mf,lights_lambert_pars_fragment:bf,lights_pars_begin:Tf,lights_toon_fragment:Ef,lights_toon_pars_fragment:wf,lights_phong_fragment:Rf,lights_phong_pars_fragment:Cf,lights_physical_fragment:If,lights_physical_pars_fragment:Pf,lights_fragment_begin:Lf,lights_fragment_maps:Df,lights_fragment_end:Nf,lightprobes_pars_fragment:Uf,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:Of,logdepthbuf_pars_vertex:Bf,logdepthbuf_vertex:zf,map_fragment:kf,map_pars_fragment:Gf,map_particle_fragment:Vf,map_particle_pars_fragment:Hf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:Xf,morphinstance_vertex:qf,morphcolor_vertex:Yf,morphnormal_vertex:Zf,morphtarget_pars_vertex:Jf,morphtarget_vertex:$f,normal_fragment_begin:Kf,normal_fragment_maps:Qf,normal_pars_fragment:jf,normal_pars_vertex:tp,normal_vertex:ep,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:ip,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:rp,iridescence_pars_fragment:ap,opaque_fragment:op,packing:lp,premultiplied_alpha_fragment:cp,project_vertex:hp,dithering_fragment:up,dithering_pars_fragment:dp,roughnessmap_fragment:fp,roughnessmap_pars_fragment:pp,shadowmap_pars_fragment:mp,shadowmap_pars_vertex:gp,shadowmap_vertex:_p,shadowmask_pars_fragment:xp,skinbase_vertex:vp,skinning_pars_vertex:yp,skinning_vertex:Sp,skinnormal_vertex:Mp,specularmap_fragment:bp,specularmap_pars_fragment:Tp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Ep,transmission_fragment:wp,transmission_pars_fragment:Rp,uv_pars_fragment:Cp,uv_pars_vertex:Ip,uv_vertex:Pp,worldpos_vertex:Lp,background_vert:Dp,background_frag:Np,backgroundCube_vert:Up,backgroundCube_frag:Fp,cube_vert:Op,cube_frag:Bp,depth_vert:zp,depth_frag:kp,distance_vert:Gp,distance_frag:Vp,equirect_vert:Hp,equirect_frag:Wp,linedashed_vert:Xp,linedashed_frag:qp,meshbasic_vert:Yp,meshbasic_frag:Zp,meshlambert_vert:Jp,meshlambert_frag:$p,meshmatcap_vert:Kp,meshmatcap_frag:Qp,meshnormal_vert:jp,meshnormal_frag:tm,meshphong_vert:em,meshphong_frag:nm,meshphysical_vert:im,meshphysical_frag:sm,meshtoon_vert:rm,meshtoon_frag:am,points_vert:om,points_frag:lm,shadow_vert:cm,shadow_frag:hm,sprite_vert:um,sprite_frag:dm},yt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},xn={basic:{uniforms:Fe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Fe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Fe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Fe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Fe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Fe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Fe([yt.points,yt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Fe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Fe([yt.common,yt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Fe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Fe([yt.sprite,yt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Fe([yt.common,yt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Fe([yt.lights,yt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};xn.physical={uniforms:Fe([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var po={r:0,b:0,g:0},fm=new ae,nu=new kt;nu.set(-1,0,0,0,1,0,0,0,1);function pm(i,t,e,n,s,r){let a=new Ht(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(b){let A=b.isScene===!0?b.background:null;if(A&&A.isTexture){let S=b.backgroundBlurriness>0;A=t.get(A,S)}return A}function g(b){let A=!1,S=d(b);S===null?m(a,o):S&&S.isColor&&(m(S,1),A=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,A){let S=d(A);S&&S.isCubeTexture?(c===void 0&&(c=new Ve(new Hn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:ui(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nu),c.material.toneMapped=ee.getTransfer(S.colorSpace)!==re,(h!==S||f!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ve(new ri(2,2),new mn({name:"BackgroundMaterial",uniforms:ui(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ee.getTransfer(S.colorSpace)!==re,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,A){b.getRGB(po,Dl(i)),e.buffers.color.setClear(po.r,po.g,po.b,A,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,A=1){a.set(b),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:y,dispose:p}}function mm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,O,H,C,k){let X=!1,G=f(D,C,H,O);r!==G&&(r=G,c(r.object)),X=d(D,C,H,k),X&&g(D,C,H,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(D,O,H,C),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,O,H,C){let k=C.wireframe===!0,X=n[O.id];X===void 0&&(X={},n[O.id]=X);let G=D.isInstancedMesh===!0?D.id:0,et=X[G];et===void 0&&(et={},X[G]=et);let W=et[H.id];W===void 0&&(W={},et[H.id]=W);let Q=W[k];return Q===void 0&&(Q=u(l()),W[k]=Q),Q}function u(D){let O=[],H=[],C=[];for(let k=0;k<e;k++)O[k]=0,H[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:C,object:D,attributes:{},index:null}}function d(D,O,H,C){let k=r.attributes,X=O.attributes,G=0,et=H.getAttributes();for(let W in et)if(et[W].location>=0){let tt=k[W],bt=X[W];if(bt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(bt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(bt=D.instanceColor)),tt===void 0||tt.attribute!==bt||bt&&tt.data!==bt.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function g(D,O,H,C){let k={},X=O.attributes,G=0,et=H.getAttributes();for(let W in et)if(et[W].location>=0){let tt=X[W];tt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor));let bt={};bt.attribute=tt,tt&&tt.data&&(bt.data=tt.data),k[W]=bt,G++}r.attributes=k,r.attributesNum=G,r.index=C}function y(){let D=r.newAttributes;for(let O=0,H=D.length;O<H;O++)D[O]=0}function m(D){p(D,0)}function p(D,O){let H=r.newAttributes,C=r.enabledAttributes,k=r.attributeDivisors;H[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),k[D]!==O&&(i.vertexAttribDivisor(D,O),k[D]=O)}function b(){let D=r.newAttributes,O=r.enabledAttributes;for(let H=0,C=O.length;H<C;H++)O[H]!==D[H]&&(i.disableVertexAttribArray(H),O[H]=0)}function A(D,O,H,C,k,X,G){G===!0?i.vertexAttribIPointer(D,O,H,k,X):i.vertexAttribPointer(D,O,H,C,k,X)}function S(D,O,H,C){y();let k=C.attributes,X=H.getAttributes(),G=O.defaultAttributeValues;for(let et in X){let W=X[et];if(W.location>=0){let Q=k[et];if(Q===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let tt=Q.normalized,bt=Q.itemSize,Ut=t.get(Q);if(Ut===void 0)continue;let Y=Ut.buffer,_t=Ut.type,Tt=Ut.bytesPerElement,Lt=_t===i.INT||_t===i.UNSIGNED_INT||Q.gpuType===Ra;if(Q.isInterleavedBufferAttribute){let xt=Q.data,Dt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ue=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ft=0;Ft<W.locationSize;Ft++)p(W.location+Ft,xt.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ft=0;Ft<W.locationSize;Ft++)m(W.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ft=0;Ft<W.locationSize;Ft++)A(W.location+Ft,bt/W.locationSize,_t,tt,Dt*Tt,(ue+bt/W.locationSize*Ft)*Tt,Lt)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)p(W.location+xt,Q.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let xt=0;xt<W.locationSize;xt++)A(W.location+xt,bt/W.locationSize,_t,tt,bt*Tt,bt/W.locationSize*xt*Tt,Lt)}}else if(G!==void 0){let tt=G[et];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(W.location,tt);break;case 3:i.vertexAttrib3fv(W.location,tt);break;case 4:i.vertexAttrib4fv(W.location,tt);break;default:i.vertexAttrib1fv(W.location,tt)}}}}b()}function w(){U();for(let D in n){let O=n[D];for(let H in O){let C=O[H];for(let k in C){let X=C[k];for(let G in X)h(X[G].object),delete X[G];delete C[k]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let H in O){let C=O[H];for(let k in C){let X=C[k];for(let G in X)h(X[G].object),delete X[G];delete C[k]}}delete n[D.id]}function _(D){for(let O in n){let H=n[O];for(let C in H){let k=H[C];if(k[D.id]===void 0)continue;let X=k[D.id];for(let G in X)h(X[G].object),delete X[G];delete k[D.id]}}}function M(D){for(let O in n){let H=n[O],C=D.isInstancedMesh===!0?D.id:0,k=H[C];if(k!==void 0){for(let X in k){let G=k[X];for(let et in G)h(G[et].object),delete G[et];delete k[X]}delete H[C],Object.keys(H).length===0&&delete n[O]}}}function U(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function gm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _m(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ln&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==He&&_!==je&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:S,maxSamples:w,samples:E}}function xm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new rn,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,A=b*4,S=p.clippingState||null;l.value=S,S=h(g,u,A,d);for(let w=0;w!==A;++w)S[w]=e[w];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,S=d;A!==y;++A,S+=4)a.copy(f[A]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var cr=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Cs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:oi});r.uniforms.tEquirect.value=e;let a=new Ve(s,r),o=e.minFilter;return e.minFilter===Ln&&(e.minFilter=ke),new Wi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Nh=256,vm=3,ym=20,iu=256,su=16,Sm=3,Mm=new N,bm=new Ht,go=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wi(1,10,null),this._boxMesh=new Ve(new Hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Mm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(bm));let m=new Wi(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nh,Mh(t))}_fromTexture(t,e){t.mapping===ci||t.mapping===Yi?this._setSize(t.image.length===0?Nh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Uh(t,!1,!1),n=Math.log2(t)-vm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ci||t.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tm(),this._integrationMaterial=Am());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/su);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Sm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(iu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Em());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Uh(i,t,e){return new cr(i,{minFilter:Ln,generateMipmaps:t,type:on,colorSpace:ds,depthBuffer:e})}function hr(i,t,e){return new mn({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Ge,blending:oi,depthTest:!1,depthWrite:!1})}function Tm(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${iu}u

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
	`)}function Am(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:su}},`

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
	`)}function Em(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ym}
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
	`)}function Fh(){return hr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Oh(){return hr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Aa||d===Ea)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new cr(g.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Aa||d===Ea,y=d===ci||d===Yi;if(g||y){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new go(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return g&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new go(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Aa?u.mapping=ci:d===Ea&&(u.mapping=Yi),u}function l(u){let d=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Rm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ls("WebGLRenderer: "+n+" extension not supported."),s}}}function Cm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let b=y!==null?y.array.length:m.array.length/3-1,A=m.count>=65535?Ss:ys,S=new A(Math.ceil(b/3)*6,1),w=S.array;if(y!==null){let _=y.array;p=y.version;for(let M=0,U=0;M<b;M+=3){let I=_[M+0],D=_[M+1],O=_[M+2];w[U++]=I,w[U++]=D,w[U++]=D,w[U++]=O,w[U++]=O,w[U++]=I}}else{p=m.version;for(let _=0,M=0;_<b;_+=3){let U=_+0,I=_+1,D=_+2;w[M++]=U,w[M++]=I,w[M++]=I,w[M++]=D,w[M++]=D,w[M++]=U}}S.version=p;let E=r.get(g);E&&t.remove(E),r.set(g,S)}function u(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Im(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=u[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Pm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Lm(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let U=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],A=0;d===!0&&(A=1),g===!0&&(A=2),y===!0&&(A=3);let S=o.attributes.position.count*A,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*w*4*f),_=new gs(E,S,w,f);_.type=je,_.needsUpdate=!0;let M=A*4;for(let I=0;I<f;I++){let D=m[I],O=p[I],H=b[I],C=S*w*4*I;for(let k=0;k<D.count;k++){let X=k*M;d===!0&&(s.fromBufferAttribute(D,k),E[C+X+0]=s.x,E[C+X+1]=s.y,E[C+X+2]=s.z,E[C+X+3]=0),g===!0&&(s.fromBufferAttribute(O,k),E[C+X+4]=s.x,E[C+X+5]=s.y,E[C+X+6]=s.z,E[C+X+7]=0),y===!0&&(s.fromBufferAttribute(H,k),E[C+X+8]=s.x,E[C+X+9]=s.y,E[C+X+10]=s.z,E[C+X+11]=H.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new lt(S,w)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Dm(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Nm={[fl]:"LINEAR_TONE_MAPPING",[pl]:"REINHARD_TONE_MAPPING",[ml]:"CINEON_TONE_MAPPING",[gl]:"ACES_FILMIC_TONE_MAPPING",[xl]:"AGX_TONE_MAPPING",[vl]:"NEUTRAL_TONE_MAPPING",[_l]:"CUSTOM_TONE_MAPPING"};function Um(i,t,e,n,s,r){let a=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ue;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));let f=new ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ve(h,f),d=new Ks(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,b=null,A=[],S=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let _=0;_<A.length;_++){let M=A[_];M.setSize&&M.setSize(w,E)}},this.setEffects=function(w){A=w,S=A.length>0&&A[0].isRenderPass===!0;let E=a.width,_=a.height;A.length>0&&o===null&&(o=new qe(E,_,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new qe(E,_,{type:on,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&A.some(U=>U.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Pn(E,_),r===!0&&(c.format=Dn,c.type=hi)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let U=0;U<A.length;U++){let I=A[U];I.setSize&&I.setSize(E,_),M&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,E){if(m||w.toneMapping===gn&&A.length===0)return!1;if(b=E,E!==null){let _=E.width,M=E.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return S===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=gn,!0},this.hasRenderPass=function(){return S},this.end=function(w,E){w.toneMapping=p,m=!0;let _=a,M=o;for(let U=0;U<A.length;U++){let I=A[U];I.enabled!==!1&&(I.render(w,M,_,E),I.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,f.defines={},ee.getTransfer(g)===re&&(f.defines.SRGB_TRANSFER="");let U=Nm[y];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(b),w.render(u,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var ru=new Ce,au=new Pn(1,1),ou=new Ps(1),lu=new gs,cu=new ea,hu=new Cs,Bh=[],zh=[],kh=new Float32Array(16),Gh=new Float32Array(9),Vh=new Float32Array(4);function $i(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bh[s];if(r===void 0&&(r=new Float32Array(s),Bh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xo(i,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;Vh.set(n),i.uniformMatrix2fv(this.addr,!1,Vh),be(e,n)}}function Gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;Gh.set(n),i.uniformMatrix3fv(this.addr,!1,Gh),be(e,n)}}function Vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),be(e,n)}}function Hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function Ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function vo(i){return i.version===0&&(i.compareFunction=Cl,i.needsUpdate=!0),i}function Km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vo(au):r=ru,e.setTexture2D(t||r,s)}function Qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cu,s)}function jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vo(ou):r=hu,e.setTextureCube(t||r,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lu,s)}function eg(i){switch(i){case 5126:return Fm;case 35664:return Om;case 35665:return Bm;case 35666:return zm;case 35674:return km;case 35675:return Gm;case 35676:return Vm;case 5124:case 35670:return Hm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return Zm;case 36295:return Jm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return tg}}function ng(i,t){i.uniform1fv(this.addr,t)}function ig(i,t){let e=$i(t,this.size,2);i.uniform2fv(this.addr,e)}function sg(i,t){let e=$i(t,this.size,3);i.uniform3fv(this.addr,e)}function rg(i,t){let e=$i(t,this.size,4);i.uniform4fv(this.addr,e)}function ag(i,t){let e=$i(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function og(i,t){let e=$i(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lg(i,t){let e=$i(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cg(i,t){i.uniform1iv(this.addr,t)}function hg(i,t){i.uniform2iv(this.addr,t)}function ug(i,t){i.uniform3iv(this.addr,t)}function dg(i,t){i.uniform4iv(this.addr,t)}function fg(i,t){i.uniform1uiv(this.addr,t)}function pg(i,t){i.uniform2uiv(this.addr,t)}function mg(i,t){i.uniform3uiv(this.addr,t)}function gg(i,t){i.uniform4uiv(this.addr,t)}function _g(i,t,e){let n=this.cache,s=t.length,r=xo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vo(au):a=ru;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function xg(i,t,e){let n=this.cache,s=t.length,r=xo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cu,r[a])}function vg(i,t,e){let n=this.cache,s=t.length,r=xo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vo(ou):a=hu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function yg(i,t,e){let n=this.cache,s=t.length,r=xo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||lu,r[a])}function Sg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}}var zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eg(e.type)}},kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sg(e.type)}},Gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function Hh(i,t){i.seq.push(t),i.map[t.id]=t}function Mg(i,t,e){let n=i.name,s=n.length;for(Ol.lastIndex=0;;){let r=Ol.exec(n),a=Ol.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hh(e,c===void 0?new zl(o,i,t):new kl(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Gl(o),Hh(e,f)),e=f}}}var Ji=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Mg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var bg=37297,Tg=0;function Ag(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xh=new kt;function Eg(i){ee._getMatrix(Xh,ee.workingColorSpace,i);let t=`mat3( ${Xh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case fs:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ag(i.getShaderSource(t),o)}else return r}function wg(i,t){let e=Eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rg={[fl]:"Linear",[pl]:"Reinhard",[ml]:"Cineon",[gl]:"ACESFilmic",[xl]:"AgX",[vl]:"Neutral",[_l]:"Custom"};function Cg(i,t){let e=Rg[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mo=new N;function Ig(){ee.getLuminanceCoefficients(mo);let i=mo.x.toFixed(4),t=mo.y.toFixed(4),e=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function Lg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function lr(i){return i!==""}function Yh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(Ng,Ug)}function Ug(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vl(e)}var Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(i){return i.replace(Fg,Og)}function Og(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $h(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Bg={[ai]:"SHADOWMAP_TYPE_PCF",[Xi]:"SHADOWMAP_TYPE_VSM"};function zg(i){return Bg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kg={[Yi]:"ENVMAP_MODE_REFRACTION"};function Gg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vg={[Ta]:"ENVMAP_BLENDING_MULTIPLY",[oh]:"ENVMAP_BLENDING_MIX",[lh]:"ENVMAP_BLENDING_ADD"};function Hg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vg[i.combine]||"ENVMAP_BLENDING_NONE"}function Wg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=zg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gg(e),f=Hg(e),u=Pg(e),d=Lg(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(lr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(lr).join(`
`),m.length>0&&(m+=`
`)):(y=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),m=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gn?"#define TONE_MAPPING":"",e.toneMapping!==gn?qt.tonemapping_pars_fragment:"",e.toneMapping!==gn?Cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,wg("linearToOutputTexel",e.outputColorSpace),Ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),a=Vl(a),a=Yh(a,e),a=Zh(a,e),o=Vl(o),o=Yh(o,e),o=Zh(o,e),a=Jh(a),o=Jh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+y+a,A=p+m+o,S=Wh(s,s.VERTEX_SHADER,b),w=Wh(s,s.FRAGMENT_SHADER,A);s.attachShader(g,S),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(w)||"",C=D.trim(),k=O.trim(),X=H.trim(),G=!0,et=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,w);else{let W=qh(s,S,"vertex"),Q=qh(s,w,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+W+`
`+Q)}else C!==""?Ot("WebGLProgram: Program Info Log:",C):(k===""||X==="")&&(et=!1);et&&(I.diagnostics={runnable:G,programLog:C,vertexShader:{log:k,prefix:y},fragmentShader:{log:X,prefix:m}})}s.deleteShader(S),s.deleteShader(w),_=new Ji(s,g),M=Dg(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,bg)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=w,this}var Xg=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wl(t),e.set(t,n)),n}},Wl=class{constructor(t){this.id=Xg++,this.code=t,this.usedTimes=0}};function qg(i){return i===Zn||i===rr||i===ar}function Yg(i,t,e,n,s,r){let a=new _s,o=new Hl,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,U,I,D,O){let H=I.fog,C=D.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||k,X),et=u[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Ot("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,tt=Q!==void 0?Q.length:0,bt=0;C.morphAttributes.position!==void 0&&(bt=1),C.morphAttributes.normal!==void 0&&(bt=2),C.morphAttributes.color!==void 0&&(bt=3);let Ut,Y,_t,Tt;if(et){let vt=xn[et];Ut=vt.vertexShader,Y=vt.fragmentShader}else{Ut=_.vertexShader,Y=_.fragmentShader;let vt=o.getVertexShaderStage(_),oe=o.getFragmentShaderStage(_);o.update(_,vt,oe),_t=vt.id,Tt=oe.id}let Lt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Dt=D.isInstancedMesh===!0,ue=D.isBatchedMesh===!0,Ft=!!_.map,Yt=!!_.matcap,Jt=!!G,j=Jt&&G.isPMREMTexture===!0,ct=!!_.aoMap,rt=!!_.lightMap,Mt=!!_.bumpMap&&_.wireframe===!1,gt=!!_.normalMap,Vt=!!_.displacementMap,Ct=!!_.emissiveMap,$t=!!_.metalnessMap,Qt=!!_.roughnessMap,ie=_.anisotropy>0,L=_.clearcoat>0,xe=_.diffuseRoughness>0,Zt=_.dispersion>0,le=_.retroreflectivity>0,ft=_.iridescence>0,_e=_.sheen>0,Nt=_.transmission>0,zt=ie&&!!_.anisotropyMap,T=L&&!!_.clearcoatMap,x=L&&!!_.clearcoatNormalMap,B=L&&!!_.clearcoatRoughnessMap,nt=xe&&!!_.diffuseRoughnessMap,K=ft&&!!_.iridescenceMap,at=ft&&!!_.iridescenceThicknessMap,pt=_e&&!!_.sheenColorMap,Z=_e&&!!_.sheenRoughnessMap,J=!!_.specularMap,ht=!!_.specularColorMap,R=!!_.specularIntensityMap,$=Nt&&!!_.transmissionMap,q=Nt&&!!_.thicknessMap,ut=!!_.gradientMap,st=!!_.alphaMap,ot=_.alphaTest>0,It=!!_.alphaHash,Xt=!!_.extensions,it=gn;_.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Pt=j?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Wt={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:Ut,fragmentShader:Y,defines:_.defines,customVertexShaderID:_t,customFragmentShaderID:Tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:ue,batchingColor:ue&&D._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&D.instanceColor!==null,instancingMorph:Dt&&D.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ft,matcap:Yt,envMap:Jt,envMapMode:Jt&&G.mapping,envMapPMREM:j,envMapMaxLod:j?Pt.length-1:null,envMapSize:j?Pt[0].width:null,aoMap:ct,lightMap:rt,bumpMap:Mt,normalMap:gt,displacementMap:Vt,emissiveMap:Ct,normalMapObjectSpace:gt&&_.normalMapType===uh,normalMapTangentSpace:gt&&_.normalMapType===uo,packedNormalMap:gt&&_.normalMapType===uo&&qg(_.normalMap.format),metalnessMap:$t,roughnessMap:Qt,anisotropy:ie,anisotropyMap:zt,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:xe,diffuseRoughnessMap:nt,dispersion:Zt,retroreflection:le,iridescence:ft,iridescenceMap:K,iridescenceThicknessMap:at,sheen:_e,sheenColorMap:pt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ht,specularIntensityMap:R,transmission:Nt,transmissionMap:$,thicknessMap:q,gradientMap:ut,opaque:_.transparent===!1&&_.blending===qi&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:ot,alphaHash:It,combine:_.combine,mapUv:Ft&&d(_.map.channel),aoMapUv:ct&&d(_.aoMap.channel),lightMapUv:rt&&d(_.lightMap.channel),bumpMapUv:Mt&&d(_.bumpMap.channel),normalMapUv:gt&&d(_.normalMap.channel),displacementMapUv:Vt&&d(_.displacementMap.channel),emissiveMapUv:Ct&&d(_.emissiveMap.channel),metalnessMapUv:$t&&d(_.metalnessMap.channel),roughnessMapUv:Qt&&d(_.roughnessMap.channel),anisotropyMapUv:zt&&d(_.anisotropyMap.channel),clearcoatMapUv:T&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(_.sheenRoughnessMap.channel),specularMapUv:J&&d(_.specularMap.channel),specularColorMapUv:ht&&d(_.specularColorMap.channel),specularIntensityMapUv:R&&d(_.specularIntensityMap.channel),transmissionMapUv:$&&d(_.transmissionMap.channel),thicknessMapUv:q&&d(_.thicknessMap.channel),alphaMapUv:st&&d(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(gt||ie),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Ft||st),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:bt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ft&&_.map.isVideoTexture===!0&&ee.getTransfer(_.map.colorSpace)===re,decodeVideoTextureEmissive:Ct&&_.emissiveMap.isVideoTexture===!0&&ee.getTransfer(_.emissiveMap.colorSpace)===re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qe,flipSided:_.side===Ge,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&_.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)M.push(U),M.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(m(M,_),p(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let M=u[_.type],U;if(M){let I=xn[M];U=Ph.clone(I.uniforms)}else U=_.uniforms;return U}function A(_,M){let U=h.get(M);return U!==void 0?++U.usedTimes:(U=new Wg(i,M,_,s),c.push(U),h.set(M,U)),U}function S(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:b,acquireProgram:A,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:E}}function Zg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,y,m,p){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[t]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=g,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=m,b.group=p),t++,b}function l(u,d,g,y,m,p,b){b.reversedDepth===!0&&(m=-m);let A=o(u,d,g,y,m,p);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):e.push(A)}function c(u,d,g,y,m,p){let b=o(u,d,g,y,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,d){e.length>1&&e.sort(u||Jg),n.length>1&&n.sort(d||Kh),s.length>1&&s.sort(d||Kh)}function f(){for(let u=t,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function $g(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Qh,i.set(n,[a])):s>=r.length?(a=new Qh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Ht};break;case"SpotLight":e={position:new N,direction:new N,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jg=0;function t_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function e_(i){let t=new Kg,e=Qg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ae,a=new ae;function o(c){let h=0,f=0,u=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,b=0,A=0,S=0,w=0,E=0,_=0,M=0,U=0,I=0;c.sort(t_);for(let O=0,H=c.length;O<H;O++){let C=c[O],k=C.color,X=C.intensity,G=C.distance,et=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Zn?et=C.shadow.map.texture:et=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=k.r*X,f+=k.g*X,u+=k.b*X;else if(C.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(C.sh.coefficients[W],X);I++}else if(C.isSunLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,tt=e.get(C);tt.shadowIntensity=Q.intensity,tt.shadowBias=Q.bias,tt.shadowNormalBias=Q.normalBias,tt.shadowRadius=Q.radius,tt.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=tt,n.sunShadowMap[g]=et;let bt=Q.getViewportCount();for(let Ut=0;Ut<bt;Ut++)n.sunShadowMatrix[y+Ut]=Q.getMatrix(Ut),n.sunShadowCascade[y+Ut]=Q._cascadeData[Ut];y+=bt,g++}n.sun[d]=W,d++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,tt=e.get(C);tt.shadowIntensity=Q.intensity,tt.shadowBias=Q.bias,tt.shadowNormalBias=Q.normalBias,tt.shadowRadius=Q.radius,tt.shadowMapSize=Q.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=et,n.directionalShadowMatrix[m]=C.shadow.matrix,w++}n.directional[m]=W,m++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(k).multiplyScalar(X),W.distance=G,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[b]=W;let Q=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,Q.updateMatrices(C),C.castShadow&&U++),n.spotLightMatrix[b]=Q.matrix,C.castShadow){let tt=e.get(C);tt.shadowIntensity=Q.intensity,tt.shadowBias=Q.bias,tt.shadowNormalBias=Q.normalBias,tt.shadowRadius=Q.radius,tt.shadowMapSize=Q.mapSize,n.spotShadow[b]=tt,n.spotShadowMap[b]=et,_++}b++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(k).multiplyScalar(X),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[A]=W,A++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let Q=C.shadow,tt=e.get(C);tt.shadowIntensity=Q.intensity,tt.shadowBias=Q.bias,tt.shadowNormalBias=Q.normalBias,tt.shadowRadius=Q.radius,tt.shadowMapSize=Q.mapSize,tt.shadowCameraNear=Q.camera.near,tt.shadowCameraFar=Q.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=et,n.pointShadowMatrix[p]=C.shadow.matrix,E++}n.point[p]=W,p++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(X),W.groundColor.copy(C.groundColor).multiplyScalar(X),n.hemi[S]=W,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==b||D.rectAreaLength!==A||D.hemiLength!==S||D.numSunShadows!==g||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==_||D.numSpotMaps!==M||D.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=A,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-U,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=I,D.sunLength=d,D.directionalLength=m,D.pointLength=p,D.spotLength=b,D.rectAreaLength=A,D.hemiLength=S,D.numSunShadows=g,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=_,D.numSpotMaps=M,D.numLightProbes=I,n.version=jg++)}function l(c,h){let f=0,u=0,d=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let S=c[b];if(S.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),f++}else if(S.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(S.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function jh(i){let t=new e_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function n_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new jh(i),t.set(s,[o])):r>=a.length?(o=new jh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
}`,r_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],a_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],tu=new ae,or=new N,Bl=new N;function o_(i,t,e){let n=new Vn,s=new lt,r=new lt,a=new pe,o=new ua,l=new da,c={},h=e.maxTextureSize,f={[Yn]:Ge,[Ge]:Yn,[Qe]:Qe},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:i_,fragmentShader:s_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ue;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ve(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ai;let p=this.type;this.render=function(E,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Vc&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ai);let U=i.getRenderTarget(),I=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(oi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=p!==this.type;H&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(k=>k.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,k=E.length;C<k;C++){let X=E[C],G=X.shadow;if(G===void 0){Ot("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let et=G.getFrameExtents();s.multiply(et),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Xi){if(X.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new qe(s.x,s.y,{format:Zn,type:on,minFilter:ke,magFilter:ke,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new Pn(s.x,s.y,je),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=Rn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=we,G.map.depthTexture.magFilter=we}else X.isPointLight?(G.map=new cr(s.x),G.map.depthTexture=new Ps(s.x,an)):(G.map=new qe(s.x,s.y),G.map.depthTexture=new Pn(s.x,s.y,an)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=Rn,this.type===ai?(G.map.depthTexture.compareFunction=W?Rl:wl,G.map.depthTexture.minFilter=ke,G.map.depthTexture.magFilter=ke):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=we,G.map.depthTexture.magFilter=we);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,M);let tt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let bt=0;bt<Q;bt++){let Ut=G.getCamera(bt);if(X.isPointLight){let Y=G.camera,_t=G.matrix,Tt=X.distance||Y.far;Tt!==Y.far&&(Y.far=Tt,Y.updateProjectionMatrix()),or.setFromMatrixPosition(X.matrixWorld),Y.position.copy(or),Bl.copy(Y.position),Bl.add(r_[bt]),Y.up.copy(a_[bt]),Y.lookAt(Bl),Y.updateMatrixWorld(),_t.makeTranslation(-or.x,-or.y,-or.z),tu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(tu,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(G.map),i.clear());let Y=G.getViewport(bt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=G.getFrustum(bt),S(_,M,Ut,X,tt,this.type)}G.isPointLightShadow!==!0&&this.type===Xi&&b(G,M),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(U,I,D)};function b(E,_){let M=t.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new qe(s.x,s.y,{format:Zn,type:on}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,M,u,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,M,d,y,null)}function A(E,_,M,U){let I=null,D=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)I=D;else if(I=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=I.uuid,H=_.uuid,C=c[O];C===void 0&&(C={},c[O]=C);let k=C[H];k===void 0&&(k=I.clone(),C[H]=k,_.addEventListener("dispose",w)),I=k}if(I.visible=_.visible,I.wireframe=_.wireframe,U===Xi?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:f[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let O=i.properties.get(I);O.light=M}return I}function S(E,_,M,U,I,D){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Xi)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let C=t.update(E),k=E.material;if(Array.isArray(k)){let X=C.groups;for(let G=0,et=X.length;G<et;G++){let W=X[G],Q=k[W.materialIndex];if(Q&&Q.visible){let tt=A(E,Q,U,D);E.onBeforeShadow(i,E,_,M,C,tt,W),i.renderBufferDirect(M,null,C,tt,E,W),E.onAfterShadow(i,E,_,M,C,tt,W)}}}else if(k.visible){let X=A(E,k,U,D);E.onBeforeShadow(i,E,_,M,C,X,null),i.renderBufferDirect(M,null,C,X,E,null),E.onAfterShadow(i,E,_,M,C,X,null)}}let H=E.children;for(let C=0,k=H.length;C<k;C++)S(H[C],_,M,U,I,D)}function w(E){E.target.removeEventListener("dispose",w);for(let M in c){let U=c[M],I=E.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function l_(i,t){function e(){let R=!1,$=new pe,q=null,ut=new pe(0,0,0,0);return{setMask:function(st){q!==st&&!R&&(i.colorMask(st,st,st,st),q=st)},setLocked:function(st){R=st},setClear:function(st,ot,It,Xt,it){it===!0&&(st*=Xt,ot*=Xt,It*=Xt),$.set(st,ot,It,Xt),ut.equals($)===!1&&(i.clearColor(st,ot,It,Xt),ut.copy($))},reset:function(){R=!1,q=null,ut.set(-1,0,0,0)}}}function n(){let R=!1,$=!1,q=null,ut=null,st=null;return{setReversed:function(ot){if($!==ot){let It=t.get("EXT_clip_control");ot?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),$=ot;let Xt=st;st=null,this.setClear(Xt)}},getReversed:function(){return $},setTest:function(ot){ot?xt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(ot){q!==ot&&!R&&(i.depthMask(ot),q=ot)},setFunc:function(ot){if($&&(ot=Sh[ot]),ut!==ot){switch(ot){case Hr:i.depthFunc(i.NEVER);break;case Wr:i.depthFunc(i.ALWAYS);break;case Xr:i.depthFunc(i.LESS);break;case Pi:i.depthFunc(i.LEQUAL);break;case qr:i.depthFunc(i.EQUAL);break;case Yr:i.depthFunc(i.GEQUAL);break;case Zr:i.depthFunc(i.GREATER);break;case Jr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=ot}},setLocked:function(ot){R=ot},setClear:function(ot){st!==ot&&(st=ot,$&&(ot=1-ot),i.clearDepth(ot))},reset:function(){R=!1,q=null,ut=null,st=null,$=!1}}}function s(){let R=!1,$=null,q=null,ut=null,st=null,ot=null,It=null,Xt=null,it=null;return{setTest:function(Pt){R||(Pt?xt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Pt){$!==Pt&&!R&&(i.stencilMask(Pt),$=Pt)},setFunc:function(Pt,Wt,vt){(q!==Pt||ut!==Wt||st!==vt)&&(i.stencilFunc(Pt,Wt,vt),q=Pt,ut=Wt,st=vt)},setOp:function(Pt,Wt,vt){(ot!==Pt||It!==Wt||Xt!==vt)&&(i.stencilOp(Pt,Wt,vt),ot=Pt,It=Wt,Xt=vt)},setLocked:function(Pt){R=Pt},setClear:function(Pt){it!==Pt&&(i.clearStencil(Pt),it=Pt)},reset:function(){R=!1,$=null,q=null,ut=null,st=null,ot=null,It=null,Xt=null,it=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],y=null,m=!1,p=null,b=null,A=null,S=null,w=null,E=null,_=null,M=new Ht(0,0,0),U=0,I=!1,D=null,O=null,H=null,C=null,k=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,et=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=et>=2);let Q=null,tt={},bt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Y=new pe().fromArray(bt),_t=new pe().fromArray(Ut);function Tt(R,$,q,ut){let st=new Uint8Array(4),ot=i.createTexture();i.bindTexture(R,ot),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<q;It++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D($+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return ot}let Lt={};Lt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Pi),Mt(!1),gt(ll),xt(i.CULL_FACE),ct(oi);function xt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Dt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function ue(R,$){return u[R]!==$?(i.bindFramebuffer(R,$),u[R]=$,R===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=$),R===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Ft(R,$){let q=g,ut=!1;if(R){q=d.get($),q===void 0&&(q=[],d.set($,q));let st=R.textures;if(q.length!==st.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,It=st.length;ot<It;ot++)q[ot]=i.COLOR_ATTACHMENT0+ot;q.length=st.length,ut=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ut=!0);ut&&i.drawBuffers(q)}function Yt(R){return y!==R?(i.useProgram(R),y=R,!0):!1}let Jt={[li]:i.FUNC_ADD,[Wc]:i.FUNC_SUBTRACT,[Xc]:i.FUNC_REVERSE_SUBTRACT};Jt[qc]=i.MIN,Jt[Yc]=i.MAX;let j={[Zc]:i.ZERO,[Jc]:i.ONE,[$c]:i.SRC_COLOR,[ul]:i.SRC_ALPHA,[nh]:i.SRC_ALPHA_SATURATE,[th]:i.DST_COLOR,[Qc]:i.DST_ALPHA,[Kc]:i.ONE_MINUS_SRC_COLOR,[dl]:i.ONE_MINUS_SRC_ALPHA,[eh]:i.ONE_MINUS_DST_COLOR,[jc]:i.ONE_MINUS_DST_ALPHA,[ih]:i.CONSTANT_COLOR,[sh]:i.ONE_MINUS_CONSTANT_COLOR,[rh]:i.CONSTANT_ALPHA,[ah]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(R,$,q,ut,st,ot,It,Xt,it,Pt){if(R===oi){m===!0&&(Dt(i.BLEND),m=!1);return}if(m===!1&&(xt(i.BLEND),m=!0),R!==Hc){if(R!==p||Pt!==I){if((b!==li||w!==li)&&(i.blendEquation(i.FUNC_ADD),b=li,w=li),Pt)switch(R){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFunc(i.ONE,i.ONE);break;case cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Bt("WebGLState: Invalid blending: ",R);break}else switch(R){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cl:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hl:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",R);break}A=null,S=null,E=null,_=null,M.set(0,0,0),U=0,p=R,I=Pt}return}st=st||$,ot=ot||q,It=It||ut,($!==b||st!==w)&&(i.blendEquationSeparate(Jt[$],Jt[st]),b=$,w=st),(q!==A||ut!==S||ot!==E||It!==_)&&(i.blendFuncSeparate(j[q],j[ut],j[ot],j[It]),A=q,S=ut,E=ot,_=It),(Xt.equals(M)===!1||it!==U)&&(i.blendColor(Xt.r,Xt.g,Xt.b,it),M.copy(Xt),U=it),p=R,I=!1}function rt(R,$){R.side===Qe?Dt(i.CULL_FACE):xt(i.CULL_FACE);let q=R.side===Ge;$&&(q=!q),Mt(q),R.blending===qi&&R.transparent===!1?ct(oi):ct(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ut=R.stencilWrite;o.setTest(ut),ut&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ct(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(R){D!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),D=R)}function gt(R){R!==kc?(xt(i.CULL_FACE),R!==O&&(R===ll?i.cullFace(i.BACK):R===Gc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),O=R}function Vt(R){R!==H&&(G&&i.lineWidth(R),H=R)}function Ct(R,$,q){R?(xt(i.POLYGON_OFFSET_FILL),(C!==$||k!==q)&&(C=$,k=q,a.getReversed()&&($=-$,q=-q),i.polygonOffset($,q))):Dt(i.POLYGON_OFFSET_FILL)}function $t(R){R?xt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function Qt(R){R===void 0&&(R=i.TEXTURE0+X-1),Q!==R&&(i.activeTexture(R),Q=R)}function ie(R,$,q){q===void 0&&(Q===null?q=i.TEXTURE0+X-1:q=Q);let ut=tt[q];ut===void 0&&(ut={type:void 0,texture:void 0},tt[q]=ut),(ut.type!==R||ut.texture!==$)&&(Q!==q&&(i.activeTexture(q),Q=q),i.bindTexture(R,$||Lt[R]),ut.type=R,ut.texture=$)}function L(){let R=tt[Q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(R){Bt("WebGLState:",R)}}function Zt(){try{i.compressedTexImage3D(...arguments)}catch(R){Bt("WebGLState:",R)}}function le(){try{i.texSubImage2D(...arguments)}catch(R){Bt("WebGLState:",R)}}function ft(){try{i.texSubImage3D(...arguments)}catch(R){Bt("WebGLState:",R)}}function _e(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Bt("WebGLState:",R)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Bt("WebGLState:",R)}}function zt(){try{i.texStorage2D(...arguments)}catch(R){Bt("WebGLState:",R)}}function T(){try{i.texStorage3D(...arguments)}catch(R){Bt("WebGLState:",R)}}function x(){try{i.texImage2D(...arguments)}catch(R){Bt("WebGLState:",R)}}function B(){try{i.texImage3D(...arguments)}catch(R){Bt("WebGLState:",R)}}function nt(R){return f[R]!==void 0?f[R]:i.getParameter(R)}function K(R,$){f[R]!==$&&(i.pixelStorei(R,$),f[R]=$)}function at(R){Y.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Y.copy(R))}function pt(R){_t.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),_t.copy(R))}function Z(R,$){let q=c.get($);q===void 0&&(q=new WeakMap,c.set($,q));let ut=q.get(R);ut===void 0&&(ut=i.getUniformBlockIndex($,R.name),i.uniformBlockBinding($,ut,ut),q.set(R,ut))}function J(R,$,q){let st=c.get($).get(R);l[st]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,st,q),l[st]=q)}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,tt={},u={},l={},d=new WeakMap,g=[],y=null,m=!1,p=null,b=null,A=null,S=null,w=null,E=null,_=null,M=new Ht(0,0,0),U=0,I=!1,D=null,O=null,H=null,C=null,k=null,Y.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Dt,bindFramebuffer:ue,drawBuffers:Ft,useProgram:Yt,setBlending:ct,setMaterial:rt,setFlipSided:Mt,setCullFace:gt,setLineWidth:Vt,setPolygonOffset:Ct,setScissorTest:$t,activeTexture:Qt,bindTexture:ie,unbindTexture:L,compressedTexImage2D:xe,compressedTexImage3D:Zt,texImage2D:x,texImage3D:B,pixelStorei:K,getParameter:nt,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:zt,texStorage3D:T,texSubImage2D:le,texSubImage3D:ft,compressedTexSubImage2D:_e,compressedTexSubImage3D:Nt,scissor:at,viewport:pt,reset:ht}}function c_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,y=new FinalizationRegistry(T=>g.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,x){return m?new OffscreenCanvas(T,x):ps("canvas")}function b(T,x,B){let nt=1,K=zt(T);if((K.width>B||K.height>B)&&(nt=B/Math.max(K.width,K.height)),nt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let at=Math.floor(nt*K.width),pt=Math.floor(nt*K.height);u===void 0&&(u=p(at,pt));let Z=x?p(at,pt):u;return Z.width=at,Z.height=pt,Z.getContext("2d").drawImage(T,0,0,at,pt),Ot("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+at+"x"+pt+")."),Z}else return"data"in T&&Ot("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function A(T){return T.generateMipmaps}function S(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,x,B,nt,K,at=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pt;nt&&(pt=t.get("EXT_texture_norm16"),pt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&pt&&(Z=pt.R16_EXT),B===i.SHORT&&pt&&(Z=pt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),x===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&pt&&(Z=pt.RG16_EXT),B===i.SHORT&&pt&&(Z=pt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_SHORT&&pt&&(Z=pt.RGB16_EXT),B===i.SHORT&&pt&&(Z=pt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let J=at?fs:ee.getTransfer(K);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=J===re?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&pt&&(Z=pt.RGBA16_EXT),B===i.SHORT&&pt&&(Z=pt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(T,x){let B;return T?x===null||x===an||x===hi?B=i.DEPTH24_STENCIL8:x===je?B=i.DEPTH32F_STENCIL8:x===Zi&&(B=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===an||x===hi?B=i.DEPTH_COMPONENT24:x===je?B=i.DEPTH_COMPONENT32F:x===Zi&&(B=i.DEPTH_COMPONENT16),B}function M(T,x){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==we&&T.minFilter!==ke?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function U(T){let x=new WeakRef(T);n.get(T).__ref=x,g.add(x),y.register(T,x,x)}function I(T){let x=n.get(T).__ref;x!==void 0&&(g.delete(x),y.unregister(x))}function D(T){H(T.target)}function O(T){C(T.target)}function H(T){T.removeEventListener("dispose",D),I(T),X(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function C(T){T.removeEventListener("dispose",O),I(T),et(T)}function k(){for(let T of g){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):H(x))}g.clear(),f.clear()}function X(T){let x=n.get(T);if(x.__webglInit===void 0)return;let B=T.source,nt=d.get(B);if(nt){let K=nt[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&G(T),Object.keys(nt).length===0&&d.delete(B)}n.remove(T)}function G(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let B=T.source,nt=d.get(B);delete nt[x.__cacheKey],a.memory.textures--}function et(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let B=T.depthTexture;if(B&&B.renderTarget===T&&H(B),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let at=0;at<x.__webglFramebuffer[K].length;at++)i.deleteFramebuffer(x.__webglFramebuffer[K][at]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let nt=T.textures;for(let K=0,at=nt.length;K<at;K++){let pt=n.get(nt[K]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(nt[K])}n.remove(T)}let W=0;function Q(){W=0}function tt(){return W}function bt(T){W=T}function Ut(){let T=W;return T>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function Y(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function _t(T,x){let B=n.get(T);if(T.isVideoTexture&&_e(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let nt=T.image;if(nt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(B,T,x);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function Tt(T,x){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){rt(B,T,x);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Lt(T,x){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){rt(B,T,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function xt(T,x){let B=n.get(T);if(T.version>0&&B.__version!==T.version){Mt(B,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let Dt={[Li]:i.REPEAT,[hn]:i.CLAMP_TO_EDGE,[$r]:i.MIRRORED_REPEAT},ue={[we]:i.NEAREST,[ch]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},Ft={[fh]:i.NEVER,[Cl]:i.ALWAYS,[ph]:i.LESS,[wl]:i.LEQUAL,[mh]:i.EQUAL,[Rl]:i.GEQUAL,[gh]:i.GREATER,[_h]:i.NOTEQUAL};function Yt(T,x){if(x.type===je&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===ke||x.magFilter===wa||x.magFilter===tr||x.magFilter===Ln||x.minFilter===ke||x.minFilter===wa||x.minFilter===tr||x.minFilter===Ln)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Dt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Dt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Dt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ue[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ue[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ft[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===we||x.minFilter!==tr&&x.minFilter!==Ln||x.type===je&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Jt(T,x){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",D),U(x));let nt=x.source,K=d.get(nt);K===void 0&&(K={},d.set(nt,K));let at=Y(x);if(at!==T.__cacheKey){K[at]===void 0&&(K[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[at].usedTimes++;let pt=K[T.__cacheKey];pt!==void 0&&(K[T.__cacheKey].usedTimes--,pt.usedTimes===0&&G(x)),T.__cacheKey=at,T.__webglTexture=K[at].texture}return B}function j(T,x,B){return Math.floor(Math.floor(T/B)/x)}function ct(T,x,B,nt){let at=T.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,nt,x.data);else{at.sort((R,$)=>R.start-$.start);let pt=0;for(let R=1;R<at.length;R++){let $=at[pt],q=at[R],ut=$.start+$.count,st=j(q.start,x.width,4),ot=j($.start,x.width,4);q.start<=ut+1&&st===ot&&j(q.start+q.count-1,x.width,4)===st?$.count=Math.max($.count,q.start+q.count-$.start):(++pt,at[pt]=q)}at.length=pt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let R=0,$=at.length;R<$;R++){let q=at[R],ut=Math.floor(q.start/4),st=Math.ceil(q.count/4),ot=ut%x.width,It=Math.floor(ut/x.width),Xt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,ot,It,Xt,it,B,nt,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function rt(T,x,B){let nt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=i.TEXTURE_3D);let K=Jt(T,x),at=x.source;e.bindTexture(nt,T.__webglTexture,i.TEXTURE0+B);let pt=n.get(at);if(at.version!==pt.__version||K===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let it=ee.getPrimaries(ee.workingColorSpace),Pt=x.colorSpace===Nn?null:ee.getPrimaries(x.colorSpace),Wt=x.colorSpace===Nn||it===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=b(x.image,!1,s.maxTextureSize);J=Nt(x,J);let ht=r.convert(x.format,x.colorSpace),R=r.convert(x.type),$=E(x.internalFormat,ht,R,x.normalized,x.colorSpace,x.isVideoTexture);Yt(nt,x);let q,ut=x.mipmaps,st=x.isVideoTexture!==!0,ot=pt.__version===void 0||K===!0,It=at.dataReady,Xt=M(x,J);if(x.isDepthTexture)$=_(x.format===Dn,x.type),ot&&(st?e.texStorage2D(i.TEXTURE_2D,1,$,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,$,J.width,J.height,0,ht,R,null));else if(x.isDataTexture)if(ut.length>0){st&&ot&&e.texStorage2D(i.TEXTURE_2D,Xt,$,ut[0].width,ut[0].height);for(let it=0,Pt=ut.length;it<Pt;it++)q=ut[it],st?It&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ht,R,q.data):e.texImage2D(i.TEXTURE_2D,it,$,q.width,q.height,0,ht,R,q.data);x.generateMipmaps=!1}else st?(ot&&e.texStorage2D(i.TEXTURE_2D,Xt,$,J.width,J.height),It&&ct(x,J,ht,R)):e.texImage2D(i.TEXTURE_2D,0,$,J.width,J.height,0,ht,R,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){st&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,$,ut[0].width,ut[0].height,J.depth);for(let it=0,Pt=ut.length;it<Pt;it++)if(q=ut[it],x.format!==ln)if(ht!==null)if(st){if(It)if(x.layerUpdates.size>0){let Wt=Fl(q.width,q.height,x.format,x.type);for(let vt of x.layerUpdates){let oe=q.data.subarray(vt*Wt/q.data.BYTES_PER_ELEMENT,(vt+1)*Wt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,vt,q.width,q.height,1,ht,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,J.depth,ht,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,$,q.width,q.height,J.depth,0,q.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,J.depth,ht,R,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,$,q.width,q.height,J.depth,0,ht,R,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{st&&ot&&e.texStorage2D(i.TEXTURE_2D,Xt,$,ut[0].width,ut[0].height);for(let it=0,Pt=ut.length;it<Pt;it++)q=ut[it],x.format!==ln?ht!==null?st?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ht,q.data):e.compressedTexImage2D(i.TEXTURE_2D,it,$,q.width,q.height,0,q.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?It&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ht,R,q.data):e.texImage2D(i.TEXTURE_2D,it,$,q.width,q.height,0,ht,R,q.data)}else if(x.isDataArrayTexture)if(st){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,$,J.width,J.height,J.depth),It)if(x.layerUpdates.size>0){let it=Fl(J.width,J.height,x.format,x.type);for(let Pt of x.layerUpdates){let Wt=J.data.subarray(Pt*it/J.data.BYTES_PER_ELEMENT,(Pt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,J.width,J.height,1,ht,R,Wt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,R,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,ht,R,J.data);else if(x.isData3DTexture)st?(ot&&e.texStorage3D(i.TEXTURE_3D,Xt,$,J.width,J.height,J.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,R,J.data)):e.texImage3D(i.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,ht,R,J.data);else if(x.isFramebufferTexture){if(ot)if(st)e.texStorage2D(i.TEXTURE_2D,Xt,$,J.width,J.height);else{let it=J.width,Pt=J.height;for(let Wt=0;Wt<Xt;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,$,it,Pt,0,ht,R,null),it>>=1,Pt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),J.parentNode!==it){it.appendChild(J),f.add(x),it.onpaint=Pt=>{let Wt=Pt.changedElements;for(let vt of f)Wt.includes(vt.image)&&(vt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Wt=i.RGBA,vt=i.RGBA,oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Wt,vt,oe,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(st&&ot){let it=zt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Xt,$,it.width,it.height)}for(let it=0,Pt=ut.length;it<Pt;it++)q=ut[it],st?It&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ht,R,q):e.texImage2D(i.TEXTURE_2D,it,$,ht,R,q);x.generateMipmaps=!1}else if(st){if(ot){let it=zt(J);e.texStorage2D(i.TEXTURE_2D,Xt,$,it.width,it.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,R,J)}else e.texImage2D(i.TEXTURE_2D,0,$,ht,R,J);A(x)&&x.mipmapsAutoUpdate===!0&&S(nt),pt.__version=at.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Mt(T,x,B){if(x.image.length!==6)return;let nt=Jt(T,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);let at=n.get(K);if(K.version!==at.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);let pt=ee.getPrimaries(ee.workingColorSpace),Z=x.colorSpace===Nn?null:ee.getPrimaries(x.colorSpace),J=x.colorSpace===Nn||pt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,$=[];for(let vt=0;vt<6;vt++)!ht&&!R?$[vt]=b(x.image[vt],!0,s.maxCubemapSize):$[vt]=R?x.image[vt].image:x.image[vt],$[vt]=Nt(x,$[vt]);let q=$[0],ut=r.convert(x.format,x.colorSpace),st=r.convert(x.type),ot=E(x.internalFormat,ut,st,x.normalized,x.colorSpace),It=x.isVideoTexture!==!0,Xt=at.__version===void 0||nt===!0,it=K.dataReady,Pt=M(x,q);Yt(i.TEXTURE_CUBE_MAP,x);let Wt;if(x.isDepthTexture){if(ot=_(x.format===Dn,x.type),Xt)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ot,q.width,q.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ot,q.width,q.height,0,ut,st,null)}else if(ht){It&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,ot,q.width,q.height);for(let vt=0;vt<6;vt++){Wt=$[vt].mipmaps;for(let oe=0;oe<Wt.length;oe++){let Te=Wt[oe];x.format!==ln?ut!==null?It?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe,0,0,Te.width,Te.height,ut,Te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe,ot,Te.width,Te.height,0,Te.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe,0,0,Te.width,Te.height,ut,st,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe,ot,Te.width,Te.height,0,ut,st,Te.data)}}}else{if(Wt=x.mipmaps,It&&Xt){Wt.length>0&&Pt++;let vt=zt($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,ot,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(R){It?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,$[vt].width,$[vt].height,ut,st,$[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ot,$[vt].width,$[vt].height,0,ut,st,$[vt].data);for(let oe=0;oe<Wt.length;oe++){let Un=Wt[oe].image[vt].image;It?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe+1,0,0,Un.width,Un.height,ut,st,Un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe+1,ot,Un.width,Un.height,0,ut,st,Un.data)}}else{It?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ut,st,$[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ot,ut,st,$[vt]);for(let oe=0;oe<Wt.length;oe++){let Te=Wt[oe];It?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe+1,0,0,ut,st,Te.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe+1,ot,ut,st,Te.image[vt])}}}A(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),at.__version=K.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function gt(T,x,B,nt,K,at){let pt=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=E(B.internalFormat,pt,Z,B.normalized,B.colorSpace),ht=n.get(x),R=n.get(B);if(R.__renderTarget=x,!ht.__hasExternalTextures){let $=Math.max(1,x.width>>at),q=Math.max(1,x.height>>at);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,at,J,$,q,x.depth,0,pt,Z,null):e.texImage2D(K,at,J,$,q,0,pt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,K,R.__webglTexture,0,le(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,K,R.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(T,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let nt=x.depthTexture,K=nt&&nt.isDepthTexture?nt.type:null,at=_(x.stencilBuffer,K),pt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(x),at,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(x),at,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,at,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,T)}else{let nt=x.textures;for(let K=0;K<nt.length;K++){let at=nt[K],pt=r.convert(at.format,at.colorSpace),Z=r.convert(at.type),J=E(at.internalFormat,pt,Z,at.normalized,at.colorSpace);ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(x),J,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(T,x,B){let nt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let at=nt?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||at.width!==x.width||at.height!==x.height)&&(at.width=x.width,at.height=x.height,x.depthTexture.needsUpdate=!0),nt?xt(x.depthTexture,0):_t(x.depthTexture,0);let pt=K.__webglTexture,Z=le(x),J=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ht=x.depthTexture.format===Dn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Rn)ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,J,pt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ht,J,pt,0);else if(x.depthTexture.format===Dn)ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,J,pt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ht,J,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(T){let x=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let nt=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",K)};nt.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=nt}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let nt=0;nt<6;nt++)Ct(x.__webglFramebuffer[nt],T,nt);else T.texture.mipmaps.length>0?Ct(x.__webglFramebuffer[0],T,0):Ct(x.__webglFramebuffer,T,0);else if(B){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=i.createRenderbuffer(),Vt(x.__webglDepthbuffer[nt],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,at)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Vt(x.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(T,x,B){let nt=n.get(T);x!==void 0&&gt(nt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&$t(T)}function ie(T){let x=T.texture,B=n.get(T),nt=n.get(x);T.addEventListener("dispose",O),U(T);let K=T.textures,at=T.isWebGLCubeRenderTarget===!0,pt=K.length>1;if(pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=x.version,a.memory.textures++),at){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<x.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(pt)for(let Z=0,J=K.length;Z<J;Z++){let ht=n.get(K[Z]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ft(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let J=K[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let ht=r.convert(J.format,J.colorSpace),R=r.convert(J.type),$=E(J.internalFormat,ht,R,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),q=le(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,$,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)gt(B.__webglFramebuffer[Z][J],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else gt(B.__webglFramebuffer[Z],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);A(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let Z=0,J=K.length;Z<J;Z++){let ht=K[Z],R=n.get(ht),$=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,R.__webglTexture),Yt($,ht),gt(B.__webglFramebuffer,T,ht,i.COLOR_ATTACHMENT0+Z,$,0),A(ht)&&S($)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),Yt(Z,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)gt(B.__webglFramebuffer[J],T,x,i.COLOR_ATTACHMENT0,Z,J);else gt(B.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,Z,0);A(x)?S(Z):x.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&$t(T)}function L(T){let x=T.textures;for(let B=0,nt=x.length;B<nt;B++){let K=x[B];if(A(K)&&K.mipmapsAutoUpdate===!0){let at=w(T),pt=n.get(K).__webglTexture;e.bindTexture(at,pt),S(at),e.unbindTexture()}}}let xe=[];function Zt(T){if(T.samples>0){if(ft(T)===!1){let x=T.textures,B=T.width,nt=T.height,K=i.COLOR_BUFFER_BIT,at=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(T),Z=x.length>1;if(Z)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ht]);let R=n.get(x[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,B,nt,0,0,B,nt,K,i.NEAREST),l===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+ht),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&xe.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ht]);let R=n.get(x[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function le(T){return Math.min(s.maxSamples,T.samples)}function ft(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function _e(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Nt(T,x){let B=T.colorSpace,nt=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==ds&&B!==Nn&&(ee.getTransfer(B)===re?(nt!==ln||K!==He)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",B)),x}function zt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=Q,this.getTextureUnits=tt,this.setTextureUnits=bt,this.setTexture2D=_t,this.setTexture2DArray=Tt,this.setTexture3D=Lt,this.setTextureCube=xt,this.rebindTextures=Qt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ft,this.dispose=k}function h_(i,t){function e(n,s=Nn){let r,a=ee.getTransfer(s);if(n===He)return i.UNSIGNED_BYTE;if(n===Ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sl)return i.BYTE;if(n===Ml)return i.SHORT;if(n===Zi)return i.UNSIGNED_SHORT;if(n===Ra)return i.INT;if(n===an)return i.UNSIGNED_INT;if(n===je)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===Al)return i.ALPHA;if(n===El)return i.RGB;if(n===ln)return i.RGBA;if(n===Rn)return i.DEPTH_COMPONENT;if(n===Dn)return i.DEPTH_STENCIL;if(n===Pa)return i.RED;if(n===La)return i.RED_INTEGER;if(n===Zn)return i.RG;if(n===Da)return i.RG_INTEGER;if(n===Na)return i.RGBA_INTEGER;if(n===er||n===nr||n===ir||n===sr)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Fa||n===Oa||n===Ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===ka||n===Ga||n===Va||n===Ha||n===rr||n===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===za||n===ka)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ga)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Va)return r.COMPRESSED_R11_EAC;if(n===Ha)return r.COMPRESSED_SIGNED_R11_EAC;if(n===rr)return r.COMPRESSED_RG11_EAC;if(n===Wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===to)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===no)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===io)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===so)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===ao||n===oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ro)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lo||n===co||n===ar||n===ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,Xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ls(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:u_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ql=class extends un{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new Xl,p={},b=e.getContextAttributes(),A=null,S=null,w=[],E=[],_=new lt,M=null,U=null,I=new Ne;I.viewport=new pe;let D=new Ne;D.viewport=new pe;let O=[I,D],H=new ba,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let _t=w[Y];return _t===void 0&&(_t=new Fi,w[Y]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Y){let _t=w[Y];return _t===void 0&&(_t=new Fi,w[Y]=_t),_t.getGripSpace()},this.getHand=function(Y){let _t=w[Y];return _t===void 0&&(_t=new Fi,w[Y]=_t),_t.getHandSpace()};function X(Y){let _t=E.indexOf(Y.inputSource);if(_t===-1)return;let Tt=w[_t];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,c||a),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",et);for(let Y=0;Y<w.length;Y++){let _t=E[Y];_t!==null&&(E[Y]=null,w[Y].disconnect(_t))}C=null,k=null,m.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(A),d=null,u=null,f=null,s=null,S=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),U!==null){let Y=U.camera;Y.fov=U.fov,Y.zoom=U.zoom,Y.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",et),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Lt=null,xt=null;b.depth&&(xt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=b.stencil?Dn:Rn,Lt=b.stencil?hi:an);let Dt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new qe(u.textureWidth,u.textureHeight,{format:ln,type:He,depthTexture:new Pn(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Tt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new qe(d.framebufferWidth,d.framebufferHeight,{format:ln,type:He,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Y){for(let _t=0;_t<Y.removed.length;_t++){let Tt=Y.removed[_t],Lt=E.indexOf(Tt);Lt>=0&&(E[Lt]=null,w[Lt].disconnect(Tt))}for(let _t=0;_t<Y.added.length;_t++){let Tt=Y.added[_t],Lt=E.indexOf(Tt);if(Lt===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=E.length){E.push(Tt),Lt=Dt;break}else if(E[Dt]===null){E[Dt]=Tt,Lt=Dt;break}if(Lt===-1)break}let xt=w[Lt];xt&&xt.connect(Tt)}}function W(Y,_t){_t===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(_t.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let _t=Y.near,Tt=Y.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),H.near=D.near=I.near=_t,H.far=D.far=I.far=Tt,(C!==H.near||k!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),C=H.near,k=H.far),H.layers.mask=Y.layers.mask|6,I.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let Lt=Y.parent,xt=H.cameras;W(H,Lt);for(let Dt=0;Dt<xt.length;Dt++)W(xt[Dt],Lt);H.projectionMatrix.copy(I.projectionMatrix),H.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&Y.isPerspectiveCamera&&(U={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,H,Lt)};function Q(Y,_t,Tt){Tt===null?Y.matrix.copy(_t.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(_t.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(_t.projectionMatrix),Y.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(Y){return p[Y]};let tt=null;function bt(Y,_t){if(h=_t.getViewerPose(c||a),g=_t,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Lt=!1;Tt.length!==H.cameras.length&&(H.cameras.length=0,Lt=!0);for(let Ft=0;Ft<Tt.length;Ft++){let Yt=Tt[Ft],Jt=null;if(d!==null)Jt=d.getViewport(Yt);else{let ct=f.getViewSubImage(u,Yt);Jt=ct.viewport,Ft===0&&(t.setRenderTargetTextures(S,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(S))}let j=O[Ft];j===void 0&&(j=new Ne,j.layers.enable(Ft),j.viewport=new pe,O[Ft]=j),j.matrix.fromArray(Yt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Yt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Ft===0&&(H.matrix.copy(j.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Lt===!0&&H.cameras.push(j)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ft=f.getDepthInformation(Tt[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,s.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Ft=0;Ft<Tt.length;Ft++){let Yt=Tt[Ft].camera;if(Yt){let Jt=p[Yt];Jt||(Jt=new Ls,p[Yt]=Jt);let j=f.getCameraImage(Yt);Jt.sourceTexture=j}}}}for(let Tt=0;Tt<w.length;Tt++){let Lt=E[Tt],xt=w[Tt];Lt!==null&&xt!==void 0&&xt.update(Lt,_t,c||a)}tt&&tt(Y,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),g=null}let Ut=new eu;Ut.setAnimationLoop(bt),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}},f_=new ae,uu=new kt;uu.set(-1,0,0,0,1,0,0,0,1);function p_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Dl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,A,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),A=b.envMap,S=b.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(uu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=A*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m_(i,t,e,n){let s={},r={};function a(b,A){let S=A.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,A){let S=s[b.id];S===void 0&&(g(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",m));let w=A.program;n.updateUBOMapping(b,w);let E=t.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function l(b){let A=i.createBuffer(),S=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(b){let A=s[b.id],S=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,_=S.length;E<_;E++){let M=S[E];if(Array.isArray(M))for(let U=0,I=M.length;U<I;U++)h(M[U],E,U,w);else h(M,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,A,S,w){if(u(b,A,S,w)===!0){let E=b.__offset,_=b.value;if(Array.isArray(_)){let M=0;for(let U=0;U<_.length;U++){let I=_[U],D=y(I,!0);f(I,b.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function f(b,A,S){typeof b=="number"||typeof b=="boolean"?A[S]=b:b.isMatrix3?(A[S]=b.elements[0],A[S+1]=b.elements[1],A[S+2]=b.elements[2],A[S+3]=0,A[S+4]=b.elements[3],A[S+5]=b.elements[4],A[S+6]=b.elements[5],A[S+7]=0,A[S+8]=b.elements[6],A[S+9]=b.elements[7],A[S+10]=b.elements[8],A[S+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-S),S):b.toArray(A,S)}function u(b,A,S,w){let E=b.value,_=A+"_"+S;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);let M=w[_],U=!1;for(let I=0;I<E.length;I++)d(E[I],M,I)===!0&&(U=!0);return U}return d(E,w,_)}function d(b,A,S){if(A[S]===void 0)return typeof b=="number"||typeof b=="boolean"?A[S]=b:ArrayBuffer.isView(b)?A[S]=b.slice():A[S]=b.clone(),!0;{let w=A[S];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return A[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function g(b){let A=b.uniforms,S=0,w=16;for(let _=0,M=A.length;_<M;_++){let U=Array.isArray(A[_])?A[_]:[A[_]];for(let I=0,D=U.length;I<D;I++){let O=U[I],H=Array.isArray(O.value)?O.value:[O.value],C=Array.isArray(A[_])||Array.isArray(O.value),k=S;for(let G=0,et=H.length;G<et;G++){let W=H[G],Q=y(W,C),tt=S%w,bt=tt%Q.boundary,Ut=tt+bt;S+=bt,Ut!==0&&w-Ut<Q.storage&&(S+=w-Ut),G===0&&(k=S),S+=Q.storage}let X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((S-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let E=S%w;return E>0&&(S+=w-E),b.__size=S,b.__cache={},this}function y(b,A){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(b){let A=b.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var g_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_n=null;function __(){return _n===null&&(_n=new As(g_,16,16,Zn,on),_n.name="DFG_LUT",_n.minFilter=ke,_n.magFilter=ke,_n.wrapS=hn,_n.wrapT=hn,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}var _o=class{constructor(t={}){let{canvas:e=xh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=He}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=d,m=new Set([Na,Da,La]),p=new Set([He,an,Zi,hi,Ca,Ia]),b=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,E=null,_=[],M=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,O=null,H=null,C=null,k=null;this._outputColorSpace=ze;let X=0,G=0,et=null,W=-1,Q=null,tt=new pe,bt=new pe,Ut=null,Y=new Ht(0),_t=0,Tt=e.width,Lt=e.height,xt=1,Dt=null,ue=null,Ft=new pe(0,0,Tt,Lt),Yt=new pe(0,0,Tt,Lt),Jt=!1,j=new Vn,ct=new ia,rt=!1,Mt=!1,gt=new ae,Vt=new N,Ct=new pe,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function ie(){return et===null?xt:1}let L=n;function xe(v,P){return e.getContext(v,P)}let Zt,le,ft,_e,Nt,zt,T,x,B,nt,K,at,pt,Z,J,ht,R,$,q,ut,st,ot,It;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),L===null){let P="webgl2";if(L=xe(P,v),L===null)throw xe(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(v){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Bt("WebGLRenderer: "+v.message),v}function Xt(){Zt=new Rm(L),Zt.init(),st=new h_(L,Zt),le=new _m(L,Zt,t,st),ft=new l_(L,Zt),le.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),H=L.createFramebuffer(),C=L.createFramebuffer(),k=L.createFramebuffer(),_e=new Pm(L),Nt=new Zg,zt=new c_(L,Zt,ft,Nt,le,st,_e),T=new wm(I),x=new Ld(L),ot=new mm(L,x),B=new Cm(L,x,_e,ot),nt=new Dm(L,B,x,ot,_e),$=new Lm(L,le,zt),J=new xm(Nt),K=new Yg(I,T,Zt,le,ot,J),at=new p_(I,Nt),pt=new $g,Z=new n_(Zt),R=new pm(I,T,ft,nt,g,l),ht=new o_(I,nt,le),It=new m_(L,_e,le,ft),q=new gm(L,Zt,_e),ut=new Im(L,Zt,_e),_e.programs=K.programs,I.capabilities=le,I.extensions=Zt,I.properties=Nt,I.renderLists=pt,I.shadowMap=ht,I.state=ft,I.info=_e}y!==He&&(U=new Um(y,e.width,e.height,o,s,r));let it=new ql(I,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=Zt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Zt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(v){v!==void 0&&(xt=v,this.setSize(Tt,Lt,!1))},this.getSize=function(v){return v.set(Tt,Lt)},this.setSize=function(v,P,V=!0){if(it.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=v,Lt=P,e.width=Math.floor(v*xt),e.height=Math.floor(P*xt),V===!0&&(e.style.width=v+"px",e.style.height=P+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(Tt*xt,Lt*xt).floor()},this.setDrawingBufferSize=function(v,P,V){Tt=v,Lt=P,xt=V,e.width=Math.floor(v*V),e.height=Math.floor(P*V),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(y===He){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(tt)},this.getViewport=function(v){return v.copy(Ft)},this.setViewport=function(v,P,V,F){v.isVector4?Ft.set(v.x,v.y,v.z,v.w):Ft.set(v,P,V,F),ft.viewport(tt.copy(Ft).multiplyScalar(ie()).round())},this.getScissor=function(v){return v.copy(Yt)},this.setScissor=function(v,P,V,F){v.isVector4?Yt.set(v.x,v.y,v.z,v.w):Yt.set(v,P,V,F),ft.scissor(bt.copy(Yt).multiplyScalar(ie()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(v){ft.setScissorTest(Jt=v)},this.setOpaqueSort=function(v){Dt=v},this.setTransparentSort=function(v){ue=v},this.getClearColor=function(v){return v.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,V=!0){let F=0;if(v){let z=!1;if(et!==null){let mt=et.texture.format;z=m.has(mt)}if(z){let mt=et.texture.type,At=p.has(mt),dt=R.getClearColor(),St=R.getClearAlpha(),Rt=dt.r,Gt=dt.g,jt=dt.b;At?(b[0]=Rt,b[1]=Gt,b[2]=jt,b[3]=St,L.clearBufferuiv(L.COLOR,0,b)):(A[0]=Rt,A[1]=Gt,A[2]=jt,A[3]=St,L.clearBufferiv(L.COLOR,0,A))}else F|=L.COLOR_BUFFER_BIT}P&&(F|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(F|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&L.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),O=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),R.dispose(),pt.dispose(),Z.dispose(),zt.dispose(),Nt.dispose(),T.dispose(),nt.dispose(),B.dispose(),ot.dispose(),It.dispose(),K.dispose(),it.dispose(),it.removeEventListener("sessionstart",Zl),it.removeEventListener("sessionend",Jl),$n.stop()};function Pt(v){v.preventDefault(),ms("WebGLRenderer: Context Lost."),D=!0}function Wt(){ms("WebGLRenderer: Context Restored."),D=!1;let v=_e.autoReset,P=ht.enabled,V=ht.autoUpdate,F=ht.needsUpdate,z=ht.type;Xt(),_e.autoReset=v,ht.enabled=P,ht.autoUpdate=V,ht.needsUpdate=F,ht.type=z}function vt(v){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function oe(v){let P=v.target;P.removeEventListener("dispose",oe),Te(P)}function Te(v){Un(v),Nt.remove(v)}function Un(v){let P=Nt.get(v).programs;P!==void 0&&(P.forEach(function(V){K.releaseProgram(V)}),v.isShaderMaterial&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,V,F,z,mt){P===null&&(P=$t);let At=z.isMesh&&z.matrixWorld.determinantAffine()<0,dt=pu(v,P,V,F,z);ft.setMaterial(F,At);let St=V.index,Rt=1;if(F.wireframe===!0){if(St=B.getWireframeAttribute(V),St===void 0)return;Rt=2}let Gt=V.drawRange,jt=V.attributes.position,Et=Gt.start*Rt,te=(Gt.start+Gt.count)*Rt;mt!==null&&(Et=Math.max(Et,mt.start*Rt),te=Math.min(te,(mt.start+mt.count)*Rt)),St!==null?(Et=Math.max(Et,0),te=Math.min(te,St.count)):jt!=null&&(Et=Math.max(Et,0),te=Math.min(te,jt.count));let ve=te-Et;if(ve<0||ve===1/0)return;ot.setup(z,F,dt,V,St);let he,ce=q;if(St!==null&&(he=x.get(St),ce=ut,ce.setIndex(he)),z.isMesh)F.wireframe===!0?(ft.setLineWidth(F.wireframeLinewidth*ie()),ce.setMode(L.LINES)):ce.setMode(L.TRIANGLES);else if(z.isLine){let Ie=F.linewidth;Ie===void 0&&(Ie=1),ft.setLineWidth(Ie*ie()),z.isLineSegments?ce.setMode(L.LINES):z.isLineLoop?ce.setMode(L.LINE_LOOP):ce.setMode(L.LINE_STRIP)}else z.isPoints?ce.setMode(L.POINTS):z.isSprite&&ce.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))ce.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ie=z._multiDrawStarts,wt=z._multiDrawCounts,Oe=z._multiDrawCount,se=St?x.get(St).bytesPerElement:1,Kn=Nt.get(F).currentProgram.getUniforms();for(let Pe=0;Pe<Oe;Pe++)Kn.setValue(L,"_gl_DrawID",Pe),ce.render(Ie[Pe]/se,wt[Pe])}else if(z.isInstancedMesh)ce.renderInstances(Et,ve,z.count);else if(V.isInstancedBufferGeometry){let Ie=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,wt=Math.min(V.instanceCount,Ie);ce.renderInstances(Et,ve,wt)}else ce.render(Et,ve)};function Yl(v,P,V,F){O!==null&&v.isNodeMaterial&&O.setObject(F,v),rt===!0&&J.setState(v,V,!1),v.transparent===!0&&v.side===Qe&&v.forceSinglePass===!1?(v.side=Ge,v.needsUpdate=!0,Ki(v,P,F),v.side=Yn,v.needsUpdate=!0,Ki(v,P,F),v.side=Qe):Ki(v,P,F)}this.compile=function(v,P,V=null){V===null&&(V=v),O!==null&&O.renderStart(v,P,V),E=Z.get(V),E.init(P),M.push(E),V.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),v!==V&&v.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),Mt=this.localClippingEnabled,rt=J.init(this.clippingPlanes,Mt),rt===!0&&J.setGlobalState(this.clippingPlanes,P),O!==null&&ht.render(E.state.shadowsArray,V,P);let F=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let mt=z.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let dt=mt[At];Yl(dt,V,P,z),F.add(dt)}else Yl(mt,V,P,z),F.add(mt)}),E=M.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(v,P,V=null){let F=this.compile(v,P,V);return new Promise(z=>{function mt(){if(F.forEach(function(At){let St=Nt.get(At).currentProgram;(St===void 0||St.isReady())&&F.delete(At)}),F.size===0){z(v);return}setTimeout(mt,10)}Zt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let yo=null;function du(v){yo&&yo(v)}function Zl(){$n.stop()}function Jl(){$n.start()}let $n=new eu;$n.setAnimationLoop(du),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(v){yo=v,it.setAnimationLoop(v),v===null?$n.stop():$n.start()},it.addEventListener("sessionstart",Zl),it.addEventListener("sessionend",Jl),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(v,P);let V=it.enabled===!0&&it.isPresenting===!0,F=U!==null&&(et===null||V)&&U.begin(I,et);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(P),P=it.getCamera()),v.isScene===!0&&v.onBeforeRender(I,v,P,et),E=Z.get(v,M.length),E.init(P),E.state.textureUnits=zt.getTextureUnits(),M.push(E),gt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ct.setFromArrayCamera(P):j.setFromProjectionMatrix(gt,$e,P.reversedDepth),Mt=this.localClippingEnabled,rt=J.init(this.clippingPlanes,Mt),w=pt.get(v,_.length),w.init(),_.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let At=I.xr.getDepthSensingMesh();At!==null&&So(At,P,-1/0,I.sortObjects)}So(v,P,0,I.sortObjects),w.finish(),O!==null&&O.updateLights(E.state.lightsArray),I.sortObjects===!0&&w.sort(Dt,ue),Qt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Qt&&R.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),rt===!0&&J.beginShadows();let z=E.state.shadowsArray;if(ht.render(z,v,P),rt===!0&&J.endShadows(),(F&&U.hasRenderPass())===!1){let At=w.opaque,dt=w.transmissive;if(E.setupLights(),P.isArrayCamera){let St=P.cameras;if(dt.length>0)for(let Rt=0,Gt=St.length;Rt<Gt;Rt++){let jt=St[Rt];Kl(At,dt,v,jt)}Qt&&R.render(v);for(let Rt=0,Gt=St.length;Rt<Gt;Rt++){let jt=St[Rt];$l(w,v,jt,jt.viewport)}}else dt.length>0&&Kl(At,dt,v,P),Qt&&R.render(v),$l(w,v,P)}et!==null&&G===0&&(zt.updateMultisampleRenderTarget(et),zt.updateRenderTargetMipmap(et)),F&&U.end(I),v.isScene===!0&&v.onAfterRender(I,v,P),ot.resetDefaultState(),W=-1,Q=null,M.pop(),M.length>0?(E=M[M.length-1],zt.setTextureUnits(E.state.textureUnits),rt===!0&&J.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,O!==null&&O.renderEnd()};function So(v,P,V,F){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let At=P.isArrayCamera?ct:j;if(!v.frustumCulled||v.intersectsFrustum(At)){F&&Ct.setFromMatrixPosition(v.matrixWorld).applyMatrix4(gt);let dt=nt.update(v),St=v.material;St.visible&&w.push(v,dt,St,V,Ct.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let At=P.isArrayCamera?ct:j;if(!v.frustumCulled||v.intersectsFrustum(At)){let dt=nt.update(v),St=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ct.copy(v.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ct.copy(dt.boundingSphere.center)),Ct.applyMatrix4(v.matrixWorld).applyMatrix4(gt)),Array.isArray(St)){let Rt=dt.groups;for(let Gt=0,jt=Rt.length;Gt<jt;Gt++){let Et=Rt[Gt],te=St[Et.materialIndex];te&&te.visible&&w.push(v,dt,te,V,Ct.z,Et,P)}}else St.visible&&w.push(v,dt,St,V,Ct.z,null,P)}}}let mt=v.children;for(let At=0,dt=mt.length;At<dt;At++)So(mt[At],P,V,F)}function $l(v,P,V,F){let{opaque:z,transmissive:mt,transparent:At}=v;E.setupLightsView(V),rt===!0&&J.setGlobalState(I.clippingPlanes,V),F&&ft.viewport(tt.copy(F)),z.length>0&&ur(z,P,V),mt.length>0&&ur(mt,P,V),At.length>0&&ur(At,P,V),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Kl(v,P,V,F){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[F.id]===void 0){let Et=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[F.id]=new qe(1,1,{generateMipmaps:!0,type:Et?on:He,minFilter:Ln,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let mt=E.state.transmissionRenderTarget[F.id],At=F.viewport||tt;mt.setSize(At.z*I.transmissionResolutionScale,At.w*I.transmissionResolutionScale);let dt=I.getRenderTarget(),St=I.getActiveCubeFace(),Rt=I.getActiveMipmapLevel();I.setRenderTarget(mt),I.getClearColor(Y),_t=I.getClearAlpha(),_t<1&&I.setClearColor(16777215,.5),I.clear(),Qt&&R.render(V);let Gt=I.toneMapping;I.toneMapping=gn;let jt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),E.setupLightsView(F),rt===!0&&J.setGlobalState(I.clippingPlanes,F),ur(v,V,F),zt.updateMultisampleRenderTarget(mt),zt.updateRenderTargetMipmap(mt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let te=0,ve=P.length;te<ve;te++){let he=P[te],{object:ce,geometry:Ie,material:wt,group:Oe}=he;if(wt.side===Qe&&ce.layers.test(F.layers)){let se=wt.side;wt.side=Ge,wt.needsUpdate=!0,Ql(ce,V,F,Ie,wt,Oe),wt.side=se,wt.needsUpdate=!0,Et=!0}}Et===!0&&(zt.updateMultisampleRenderTarget(mt),zt.updateRenderTargetMipmap(mt))}I.setRenderTarget(dt,St,Rt),I.setClearColor(Y,_t),jt!==void 0&&(F.viewport=jt),I.toneMapping=Gt}function ur(v,P,V){let F=P.isScene===!0?P.overrideMaterial:null;for(let z=0,mt=v.length;z<mt;z++){let At=v[z],{object:dt,geometry:St,group:Rt}=At,Gt=At.material;Gt.allowOverride===!0&&F!==null&&(Gt=F),dt.layers.test(V.layers)&&Ql(dt,P,V,St,Gt,Rt)}}function Ql(v,P,V,F,z,mt){O!==null&&z.isNodeMaterial&&O.setObject(v,z),v.onBeforeRender(I,P,V,F,z,mt),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(I,P,V,F,v,mt),z.transparent===!0&&z.side===Qe&&z.forceSinglePass===!1?(z.side=Ge,z.needsUpdate=!0,I.renderBufferDirect(V,P,F,z,v,mt),z.side=Yn,z.needsUpdate=!0,I.renderBufferDirect(V,P,F,z,v,mt),z.side=Qe):I.renderBufferDirect(V,P,F,z,v,mt),v.onAfterRender(I,P,V,F,z,mt)}function jl(v){let P=0;for(let V of v)V.texture!==null&&P++;return P}function Ki(v,P,V){P.isScene!==!0&&(P=$t);let F=Nt.get(v),z=E.state.lights,mt=E.state.shadowsArray,At=z.state.version,dt=K.getParameters(v,z.state,mt,P,V,E.state.lightProbeGridArray),St=K.getProgramCacheKey(dt),Rt=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,F.fog=P.fog;let Gt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=T.get(v.envMap||F.environment,Gt),F.envMapRotation=F.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Rt===void 0&&(v.addEventListener("dispose",oe),Rt=new Map,F.programs=Rt,F.programVariants=new Map);let jt=Rt.get(St);if(jt!==void 0){if(F.currentProgram===jt&&F.lightsStateVersion===At)return ec(v,dt),jt}else dt.uniforms=K.getUniforms(v),O!==null&&v.isNodeMaterial&&O.build(v,V,dt),v.onBeforeCompile(dt,I),jt=K.acquireProgram(dt,St),Rt.set(St,jt),F.uniforms=dt.uniforms;let Et=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Et.clippingPlanes=J.uniform),ec(v,dt),F.needsLights=gu(v),F.lightsStateVersion=At,F.needsLights&&(Et.ambientLightColor.value=z.state.ambient,Et.lightProbe.value=z.state.probe,Et.sunLights.value=z.state.sun,Et.sunLightShadows.value=z.state.sunShadow,Et.directionalLights.value=z.state.directional,Et.directionalLightShadows.value=z.state.directionalShadow,Et.spotLights.value=z.state.spot,Et.spotLightShadows.value=z.state.spotShadow,Et.rectAreaLights.value=z.state.rectArea,Et.ltc_1.value=z.state.rectAreaLTC1,Et.ltc_2.value=z.state.rectAreaLTC2,Et.pointLights.value=z.state.point,Et.pointLightShadows.value=z.state.pointShadow,Et.hemisphereLights.value=z.state.hemi,Et.sunShadowMatrix.value=z.state.sunShadowMatrix,Et.sunShadowCascade.value=z.state.sunShadowCascade,Et.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Et.spotLightMatrix.value=z.state.spotLightMatrix,Et.spotLightMap.value=z.state.spotLightMap,Et.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=jl(E.state.lightProbeGridArray),F.currentProgram=jt,F.uniformsList=null,jt}function fu(v,P,V,F,z){let mt=Nt.get(v),At=mt.currentProgram.id+","+F+","+z,dt=mt.programVariants.get(At);return dt===void 0?(dt=Ki(v,P,V),mt.programVariants.set(At,dt)):(mt.currentProgram=dt,mt.uniformsList=null,mt.outputColorSpace=F,mt.toneMapping=z),dt}function tc(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Ji.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function ec(v,P){let V=Nt.get(v);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function pu(v,P,V,F,z){P.isScene!==!0&&(P=$t),zt.resetTextureUnits();let mt=P.fog,At=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?P.environment:null,dt=et===null?I.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ee.workingColorSpace,St=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Rt=T.get(F.envMap||At,St),Gt=F.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,jt=!!V.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Et=!!V.morphAttributes.position,te=!!V.morphAttributes.normal,ve=!!V.morphAttributes.color,he=gn;F.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(he=I.toneMapping);let ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ie=ce!==void 0?ce.length:0,wt=Nt.get(F),Oe=E.state.lights;if(rt===!0&&(Mt===!0||v!==Q)){let me=v===Q&&F.id===W;J.setState(F,v,me)}let se=!1,Kn=!1;F.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Oe.state.version||z.isBatchedMesh&&wt.batching===!1||!z.isBatchedMesh&&wt.batching===!0||z.isBatchedMesh&&wt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&wt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&wt.instancing===!1||!z.isInstancedMesh&&wt.instancing===!0||z.isSkinnedMesh&&wt.skinning===!1||!z.isSkinnedMesh&&wt.skinning===!0||z.isInstancedMesh&&wt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&wt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&wt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&wt.instancingMorph===!1&&z.morphTexture!==null||wt.envMap!==Rt||F.fog===!0&&wt.fog!==mt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==Gt||wt.vertexTangents!==jt||wt.morphTargets!==Et||wt.morphNormals!==te||wt.morphColors!==ve||wt.morphTargetsCount!==Ie||wt.numLightProbeGrids!==jl(E.state.lightProbeGridArray)?se=!0:(wt.outputColorSpace!==dt||wt.toneMapping!==he)&&(Kn=!0):(se=!0,wt.__version=F.version);let Pe=wt.currentProgram;(se===!0||Kn===!0)&&(Pe=Kn===!0?fu(F,P,z,dt,he):Ki(F,P,z),O&&F.isNodeMaterial&&O.onUpdateProgram(F,Pe,wt));let dr=!1,Fn=!1,Qn=!1,ne=Pe.getUniforms(),Re=wt.uniforms;if(ft.useProgram(Pe.program)&&(dr=!0,Fn=!0,Qn=!0),F.id!==W&&(W=F.id,Fn=!0),dr||Q!==v){ft.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ne.setValue(L,"projectionMatrix",v.projectionMatrix),ne.setValue(L,"viewMatrix",v.matrixWorldInverse);let Ae=ne.map.cameraPosition;Ae!==void 0&&Ae.setValue(L,Vt.setFromMatrixPosition(v.matrixWorld)),le.logarithmicDepthBuffer&&ne.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ne.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Fn=!0,Qn=!0)}if(wt.needsLights&&(Oe.state.sunShadowMap.length>0&&ne.setValue(L,"sunShadowMap",Oe.state.sunShadowMap,zt),Oe.state.directionalShadowMap.length>0&&ne.setValue(L,"directionalShadowMap",Oe.state.directionalShadowMap,zt),Oe.state.spotShadowMap.length>0&&ne.setValue(L,"spotShadowMap",Oe.state.spotShadowMap,zt),Oe.state.pointShadowMap.length>0&&ne.setValue(L,"pointShadowMap",Oe.state.pointShadowMap,zt)),z.isSkinnedMesh){ne.setOptional(L,z,"bindMatrix"),ne.setOptional(L,z,"bindMatrixInverse");let me=z.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),ne.setValue(L,"boneTexture",me.boneTexture,zt))}z.isBatchedMesh&&(ne.setOptional(L,z,"batchingTexture"),ne.setValue(L,"batchingTexture",z._matricesTexture,zt),ne.setOptional(L,z,"batchingIdTexture"),ne.setValue(L,"batchingIdTexture",z._indirectTexture,zt),ne.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&ne.setValue(L,"batchingColorTexture",z._colorsTexture,zt));let tn=V.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&$.update(z,V,Pe),(Fn||wt.receiveShadow!==z.receiveShadow)&&(wt.receiveShadow=z.receiveShadow,ne.setValue(L,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&P.environment!==null&&(Re.envMapIntensity.value=P.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=__()),Fn){if(ne.setValue(L,"toneMappingExposure",I.toneMappingExposure),wt.needsLights&&mu(Re,Qn),mt&&F.fog===!0&&at.refreshFogUniforms(Re,mt),at.refreshMaterialUniforms(Re,F,xt,Lt,E.state.transmissionRenderTarget[v.id]),wt.needsLights&&wt.numLightProbeGrids>0){let me=S,Ae=0;for(let vn of E.state.lightProbeGridArray)vn.texture!==null&&(me.textures[Ae]=vn.texture,me.min[Ae]=vn.boundingBox.min,me.max[Ae]=vn.boundingBox.max,me.resolution[Ae]=vn.resolution,Ae++);for(let vn in me)me[vn].length=Ae;Re.probesSH.value=me.textures,Re.probesMin.value=me.min,Re.probesMax.value=me.max,Re.probesResolution.value=me.resolution}Ji.upload(L,tc(wt),Re,zt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ji.upload(L,tc(wt),Re,zt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ne.setValue(L,"center",z.center),ne.setValue(L,"modelViewMatrix",z.modelViewMatrix),ne.setValue(L,"normalMatrix",z.normalMatrix),ne.setValue(L,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let me=F.uniformsGroups;for(let Ae=0,vn=me.length;Ae<vn;Ae++){let ic=me[Ae];It.update(ic,Pe),It.bind(ic,Pe)}}return Pe}function mu(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function gu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(v,P,V){let F=Nt.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Nt.get(v.texture).__webglTexture=P,Nt.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:V,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let V=Nt.get(v);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,V=0){et=v,X=P,G=V;let F=null,z=!1,mt=!1;if(v){let dt=Nt.get(v);if(dt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(L.FRAMEBUFFER,dt.__webglFramebuffer),tt.copy(v.viewport),bt.copy(v.scissor),Ut=v.scissorTest,ft.viewport(tt),ft.scissor(bt),ft.setScissorTest(Ut),W=-1;return}else if(dt.__webglFramebuffer===void 0)zt.setupRenderTarget(v);else if(dt.__hasExternalTextures)zt.rebindTextures(v,Nt.get(v.texture).__webglTexture,Nt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Gt=v.depthTexture;if(dt.__boundDepthTexture!==Gt){if(Gt!==null&&Nt.has(Gt)&&(v.width!==Gt.image.width||v.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(v)}}let St=v.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(mt=!0);let Rt=Nt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Rt[P])?F=Rt[P][V]:F=Rt[P],z=!0):v.samples>0&&zt.useMultisampledRTT(v)===!1?F=Nt.get(v).__webglMultisampledFramebuffer:Array.isArray(Rt)?F=Rt[V]:F=Rt,tt.copy(v.viewport),bt.copy(v.scissor),Ut=v.scissorTest}else tt.copy(Ft).multiplyScalar(xt).floor(),bt.copy(Yt).multiplyScalar(xt).floor(),Ut=Jt;if(V!==0&&(F=H),ft.bindFramebuffer(L.FRAMEBUFFER,F)&&ft.drawBuffers(v,F),ft.viewport(tt),ft.scissor(bt),ft.setScissorTest(Ut),z){let dt=Nt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,dt.__webglTexture,V)}else if(mt){let dt=P;for(let St=0;St<v.textures.length;St++){let Rt=Nt.get(v.textures[St]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+St,Rt.__webglTexture,V,dt)}}else if(v!==null&&V!==0){let dt=Nt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dt.__webglTexture,V)}W=-1};function nc(v){let P=Nt.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=le.textureFormatReadable(v.format),P.__typeReadable=le.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,V,F,z,mt,At,dt=0){if(!(v&&v.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At],Array.isArray(St)&&(St=St[0])),St){ft.bindFramebuffer(L.FRAMEBUFFER,St);try{let Rt=v.textures[dt],Gt=Rt.format,jt=Rt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt);let Et=nc(Rt);if(Et.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-F&&V>=0&&V<=v.height-z&&L.readPixels(P,V,F,z,st.convert(Gt),st.convert(jt),mt)}finally{let Rt=et!==null?Nt.get(et).__webglFramebuffer:null;ft.bindFramebuffer(L.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(v,P,V,F,z,mt,At,dt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At],Array.isArray(St)&&(St=St[0])),St)if(P>=0&&P<=v.width-F&&V>=0&&V<=v.height-z){ft.bindFramebuffer(L.FRAMEBUFFER,St);let Rt=v.textures[dt],Gt=Rt.format,jt=Rt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt);let Et=nc(Rt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,te),L.bufferData(L.PIXEL_PACK_BUFFER,mt.byteLength,L.STREAM_READ),L.readPixels(P,V,F,z,st.convert(Gt),st.convert(jt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let ve=et!==null?Nt.get(et).__webglFramebuffer:null;ft.bindFramebuffer(L.FRAMEBUFFER,ve);let he=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await yh(L,he,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,te),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,mt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(te),L.deleteSync(he),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,V=0){let F=Math.pow(2,-V),z=Math.floor(v.image.width*F),mt=Math.floor(v.image.height*F),At=P!==null?P.x:0,dt=P!==null?P.y:0;zt.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,At,dt,z,mt),ft.unbindTexture()},this.copyTextureToTexture=function(v,P,V=null,F=null,z=0,mt=0){let At,dt,St,Rt,Gt,jt,Et,te,ve,he=v.isCompressedTexture?v.mipmaps[mt]:v.image;if(V!==null)At=V.max.x-V.min.x,dt=V.max.y-V.min.y,St=V.isBox3?V.max.z-V.min.z:1,Rt=V.min.x,Gt=V.min.y,jt=V.isBox3?V.min.z:0;else{let ne=Math.pow(2,-z);At=Math.floor(he.width*ne),dt=Math.floor(he.height*ne),v.isDataArrayTexture?St=he.depth:v.isData3DTexture?St=Math.floor(he.depth*ne):St=1,Rt=0,Gt=0,jt=0}F!==null?(Et=F.x,te=F.y,ve=F.z):(Et=0,te=0,ve=0);let ce=st.convert(P.format),Ie=st.convert(P.type),wt;P.isData3DTexture?(zt.setTexture3D(P,0),wt=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(zt.setTexture2DArray(P,0),wt=L.TEXTURE_2D_ARRAY):(zt.setTexture2D(P,0),wt=L.TEXTURE_2D),ft.activeTexture(L.TEXTURE0),ft.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),ft.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ft.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let Oe=ft.getParameter(L.UNPACK_ROW_LENGTH),se=ft.getParameter(L.UNPACK_IMAGE_HEIGHT),Kn=ft.getParameter(L.UNPACK_SKIP_PIXELS),Pe=ft.getParameter(L.UNPACK_SKIP_ROWS),dr=ft.getParameter(L.UNPACK_SKIP_IMAGES);ft.pixelStorei(L.UNPACK_ROW_LENGTH,he.width),ft.pixelStorei(L.UNPACK_IMAGE_HEIGHT,he.height),ft.pixelStorei(L.UNPACK_SKIP_PIXELS,Rt),ft.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),ft.pixelStorei(L.UNPACK_SKIP_IMAGES,jt);let Fn=v.isDataArrayTexture||v.isData3DTexture,Qn=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let ne=Nt.get(v),Re=Nt.get(P),tn=Nt.get(ne.__renderTarget),me=Nt.get(Re.__renderTarget);ft.bindFramebuffer(L.READ_FRAMEBUFFER,tn.__webglFramebuffer),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ae=0;Ae<St;Ae++)Fn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.get(v).__webglTexture,z,jt+Ae),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.get(P).__webglTexture,mt,ve+Ae)),L.blitFramebuffer(Rt,Gt,Rt+At,Gt+dt,Et,te,Et+At,te+dt,L.DEPTH_BUFFER_BIT,L.NEAREST);ft.bindFramebuffer(L.READ_FRAMEBUFFER,null),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Nt.has(v)){let ne=Nt.get(v),Re=Nt.get(P);ft.bindFramebuffer(L.READ_FRAMEBUFFER,C),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,k);for(let tn=0;tn<St;tn++)Fn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ne.__webglTexture,z,jt+tn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ne.__webglTexture,z),Qn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.__webglTexture,mt,ve+tn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Re.__webglTexture,mt),z!==0?L.blitFramebuffer(Rt,Gt,Rt+At,Gt+dt,Et,te,Et+At,te+dt,L.COLOR_BUFFER_BIT,L.NEAREST):Qn?L.copyTexSubImage3D(wt,mt,Et,te,ve+tn,Rt,Gt,At,dt):L.copyTexSubImage2D(wt,mt,Et,te,Rt,Gt,At,dt);ft.bindFramebuffer(L.READ_FRAMEBUFFER,null),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Qn?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(wt,mt,Et,te,ve,At,dt,St,ce,Ie,he.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(wt,mt,Et,te,ve,At,dt,St,ce,he.data):L.texSubImage3D(wt,mt,Et,te,ve,At,dt,St,ce,Ie,he):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,mt,Et,te,At,dt,ce,Ie,he.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,mt,Et,te,he.width,he.height,ce,he.data):L.texSubImage2D(L.TEXTURE_2D,mt,Et,te,At,dt,ce,Ie,he);ft.pixelStorei(L.UNPACK_ROW_LENGTH,Oe),ft.pixelStorei(L.UNPACK_IMAGE_HEIGHT,se),ft.pixelStorei(L.UNPACK_SKIP_PIXELS,Kn),ft.pixelStorei(L.UNPACK_SKIP_ROWS,Pe),ft.pixelStorei(L.UNPACK_SKIP_IMAGES,dr),mt===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(wt),ft.unbindTexture()},this.initRenderTarget=function(v){Nt.get(v).__webglFramebuffer===void 0&&zt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?zt.setTextureCube(v,0):v.isData3DTexture?zt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?zt.setTexture2DArray(v,0):zt.setTexture2D(v,0),ft.unbindTexture()},this.resetState=function(){X=0,G=0,et=null,ft.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $e}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};return Mu(x_);})();

'use strict';
const navy='#17152d',foil='#ffda91',brass='#b88139',ivory='#fff1d2';
function surface(w,h,draw){
 const el=document.createElement('canvas');el.width=w;el.height=h;draw(el.getContext('2d'),w,h);return el
}
let printNoise;
function varnish(c,w,h,amount=.08){
 const rng=random(609);
 const noise=printNoise??=surface(155,155,(n,a,b)=>{
  const d=n.createImageData(a,b);
  for(let i=0;i<d.data.length;i+=4){
   d.data[i]=d.data[i+1]=d.data[i+2]=rng()<.48?30:255;d.data[i+3]=Math.floor(rng()*255)
  }
  n.putImageData(d,0,0)
 });
 c.save();c.globalCompositeOperation='source-atop';c.globalAlpha=amount;c.fillStyle=c.createPattern(noise,'repeat');c.fillRect(0,0,w,h);c.restore()
}
function ray(c,x,y,r,k=1){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fffde0');g.addColorStop(.07,'#ffe5a9');g.addColorStop(.23,'rgba(255,191,88,.55)');g.addColorStop(1,'rgba(255,170,55,0)');
 c.save();c.globalAlpha=k;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
}
function borders(c,w,h,d,dark=false){
 const col=dark?'#ddb361':'#a15638';
 for(const s of [d,d+9,d+15])panel(c,s,s,w-2*s,h-2*s,5,null,col,s===d?3:1.5);
 for(let sx of [-1,1])for(let sy of [-1,1]){
  c.save();c.translate(sx===-1?w:0,sy===-1?h:0);c.scale(sx,sy);c.translate(d+16,d+16);
  for(let rad of [91,97,112]){
   c.beginPath();c.arc(0,0,rad,0,PI/2);c.lineWidth=2;c.strokeStyle=col;c.stroke()
  }
  for(let i=0;i<11;i++){c.rotate(-PI/24);c.fillStyle=col;c.fillRect(0,5,1.8,85)}
  star(c,0,140,7,col,4);c.restore()
 }
}
function titleText(c,str,x,y,size,width,color=foil){
 c.save();c.translate(x,y);c.font='bold '+size+'px Georgia,serif';c.textAlign='center';
 if('letterSpacing'in c)c.letterSpacing=(size*.057)+'px';
 c.shadowBlur=4;c.shadowColor='#140512';c.shadowOffsetY=3;c.fillStyle=color;
 c.fillText(str.toLocaleUpperCase(),0,0,width);c.restore()
}
// Use the same spelling and typeface on the cover, stage and inner paper.
function printHeading(c,card,x,y,size,width,ink=foil){
 const {face,adjust}=headingStyle(card);
 c.save();c.translate(x,0);
 c.shadowColor='#14051244';c.shadowBlur=2;c.shadowOffsetY=2;
 textFit(c,headingFor(card),width,y,Math.round(size*adjust),face,ink);
 const span=Math.min(width,c.measureText(headingFor(card)).width);
 c.restore();return span
}
function littleLabel(l){return ['ТОЛЬКО СЕГОДНЯ','FAQAT BUGUN','ONE NIGHT ONLY'][l]}
function ticketWord(l){return ['БИЛЕТ НА ШОУ','TOMOSHA CHIPTASI','ADMIT ONE'][l]}
function curtain(c,x,y,w,h){
 c.save();c.translate(x,y);
 c.beginPath();c.roundRect(0,0,w,h,[153,153,0,0]);c.clip();
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#101027');g.addColorStop(.7,'#272246');g.addColorStop(1,'#784347');c.fillStyle=g;c.fillRect(0,0,w,h);
 const rng=random(924);
 for(let i=0;i<100;i++)star(c,rng()*w,rng()*h,1+rng()*7,foil,4);
 for(let s of [-1,1]){
  c.save();c.translate(s<0?w:0,0);c.scale(s,1);
  c.beginPath();c.moveTo(0,0);c.lineTo(w*.29,0);c.bezierCurveTo(w*.24,h*.31,155,h*.58,99,h*.63);c.lineTo(185,h);c.lineTo(0,h);c.closePath();
  const gr=c.createLinearGradient(0,0,230,0);
  for(let i=0;i<=12;i++)gr.addColorStop(i/12,['#5e1220','#a71f28','#73101b','#db4336'][i%4]);
  c.fillStyle=gr;c.fill();c.strokeStyle='#e3b659';c.lineWidth=9;c.stroke();
  c.beginPath();c.moveTo(0,h*.55);c.lineTo(105,h*.63);c.lineTo(97,h*.76);c.stroke();
  c.restore()
 }
 for(let i=-1;i<5;i++){
  c.beginPath();c.arc((i+.5)*w/5,-26,w/8,0,PI);c.fillStyle=i%2?'#971821':'#bd2530';c.fill();c.lineWidth=5;c.strokeStyle='#e6b053';c.stroke()
 }
 c.restore()
}
function coverPrint(s,a){
 if(s.id>=20)return keepsakeJacket(a);
 if(s.id===18||s.id===19)return souvenirCover(a);
 return surface(1512,980,(c,w,h)=>{
  let g=c.createLinearGradient(0,0,w,h);[editions[s.id].sky,editions[s.id].leather,editions[s.id].leather,editions[s.id].shadow].forEach((v,i)=>g.addColorStop(i/3,v));
  c.fillStyle=g;c.fillRect(0,0,w,h);borders(c,w,h,26,true);
  const x=244,y=96,ww=1024,hh=645;
  for(let d of [61,51,21,10,0]){c.beginPath();c.roundRect(x-d,y-d*.48,ww+d*2,hh+d*.65,[170+d,170+d,0,0]);c.lineWidth=d===10?11:3;c.strokeStyle=d===10?foil:brass;c.stroke()}
  curtain(c,x,y,ww,hh);
  c.save();c.beginPath();c.rect(x,y,ww,hh);c.clip();
  c.fillStyle='#ffdc8e';c.beginPath();c.arc(943,296,64,0,PI*2);c.fill();
  c.fillStyle='#211b3b';c.beginPath();c.arc(967,277,59,0,PI*2);c.fill();
  c.shadowBlur=28;c.shadowOffsetX=12;c.shadowOffsetY=10;c.shadowColor='#050211cc';
  if(s.id>=9)medallion(c,s.id,w/2,y+hh+4,472);else paperArt(c,s.id,w/2,y+hh+4,s.id===2?438:472);

  c.restore();
  for(const side of [-1,1]){
   for(let i=0;i<6;i++){
    const xx=w/2+side*627,yy=241+i*98;star(c,xx,yy,i%2?20:30,foil)
   }
   for(let i=0;i<13;i++)ray(c,w/2+side*548,256+i*39,38);
   for(let i=0;i<8;i++){let a=i/7*PI/2;ray(c,w/2+side*(361+187*Math.cos(a)),257-179*Math.sin(a),36)}
  }
  for(let i=0;i<17;i++)ray(c,396+i*45,78,37);
  c.save();c.translate(w/2,0);
  panel(c,-207,39,414,73,31,'#bf903a',navy,3);panel(c,-198,47,396,56,24,ivory);
  titleText(c,littleLabel(a.l),0,84,26,345,'#791820');
  titleText(c,foilMark,0,810,30,600);
  printHeading(c,a,0,910,100,995,'#ffe8a9');
  c.restore();varnish(c,w,h,.097)
 })
}
function ticketPrint(a){
 return surface(490,208,(c,w,h)=>{
  c.fillStyle='#ffecc4';c.fillRect(0,0,w,h);
  panel(c,10,10,w-20,h-20,4,null,'#a34734',3);panel(c,18,18,w-36,h-36,4,null,'#ae6132',1.4);
  c.save();c.translate(43,h/2);c.rotate(-PI/2);textFit(c,foilMark,130,5,17,'Georgia','#a4442a');c.restore();
  c.setLineDash([6,4]);c.strokeStyle='#7d352c';c.beginPath();c.moveTo(72,0);c.lineTo(72,h);c.stroke();
  titleText(c,ticketWord(a.l),269,70,39,365,'#8d2026');c.fillStyle='#b06f41';c.fillRect(99,87,337,2);
  c.translate(268,0);textFit(c,a.to||'✦   ✦   ✦',354,153,51,'Marck, Georgia','#392033');c.translate(-268,0);varnish(c,w,h,.14)
 })
}
function sheetPrint(a,wide=false){
 return surface(wide?2460:1620,1050,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);
  for(const [p,v] of [[0,'#b9a080'],[.06,'#efd4a5'],[.24,'#fff2d3'],[1,'#f8e8c7']])g.addColorStop(p,v);
  c.fillStyle=g;c.fillRect(0,0,w,h);borders(c,w,h,22);
  c.fillStyle='#97593920';c.fillRect(w/2,0,2,h);c.fillRect(0,h/2,w,1);
  c.save();c.translate(w/2,0);
  if(!a.to&&!a.msg){printHeading(c,a,0,590,wide?210:173,wide?1730:1300,"#8f2824"); for(const side of [-1,1]){c.fillStyle=brass;c.fillRect(side>0?60:-320,735,260,4)}star(c,0,735,37,brass,4); c.restore();varnish(c,w,h,.032); return}
  const {face,tone,scale,adjust}=letterStyle(a);
  const sub=!!separateName(a);
  const span=printHeading(c,a,0,sub?149:184,wide?128:100,wide?1610:1110,'#702424');
  if(sub)textFit(c,a.to,wide?1560:1120,257,Math.round(81*adjust),face,tone);
  const gap=Math.min(wide?912:630,span/2+104);
  for(const side of [1,-1])star(c,side*gap,sub?122:156,25,'#ba8640',4);
  c.textAlign='center';c.fillStyle=tone;
  let size=Math.round((wide?126:92)*scale*adjust),rows;
  do{c.font=size+'px '+face;rows=lines(c,a.msg,wide?1980:1370);if(size*rows.length*1.13<(sub?382:460))break;size-=3}while(size>27);
  rows.forEach((line,i)=>c.fillText(line,0,(a.ink?.length?474:a.from?.trim()?497:565)+(sub?42:0)+(i-(rows.length-1)/2)*size*1.13,wide?2010:1380));
  if(a.ink?.length){c.save();c.translate(-289,689);c.scale(1.45,1.45);drawInk(c,a.ink);c.restore()}
  if(a.from?.trim())textFit(c,a.from,970,a.ink?.length?957:884,Math.round((wide?104:79)*adjust*scale),face,tone);
  c.restore();varnish(c,w,h,.028)
 })
}
function printedArt(a,tile=false){
 const s=scene(a.id),greeting=headingFor(a);
 const theme=themes[s.id];
 const frame=theme>=18?null:theme===4?surface(2048,384,seaPrint):surface(1536,1024,c=>{
  if(theme>=15)return specialFrame(c,a.id);
  if(theme>=12){atelierBackdrop(c,a.id);return}
  if(theme>=5){drawVenue(c,a.id,1536,1024);return}
  c.drawImage($('#portal'+(1+theme)),0,0,1536,1024);
  if(theme>=0)return;
  printHeading(c,a,768,278,greeting.length>19?63:81,628,'#ffedb4')
 });
 const back=surface(1140,850,(c,w,h)=>{
  printedSky(c,w,h,a,theme);
 });
 const cloud=theme===4?null:surface(1200,240,(c,w,h)=>{
  if(theme>=12||theme===9||theme===10)return;
  for(let i=0;i<3;i++){
   c.beginPath();c.moveTo(0,h);
   for(let x=0;x<=w;x+=120){const y=i*47+65+26*Math.sin(x*.019+i);c.bezierCurveTo(x-86,y-73,x-38,y-71,x,y)}
   c.lineTo(w,h);c.closePath();c.fillStyle=(theme===0?['#276285','#91c4dd','#fffaff']:theme===1?['#963556','#ce6d89','#f8c7ae']:theme===3?['#215038','#558547','#93ae67']:theme>=5?[editions[a.id].shadow,editions[a.id].sky,editions[a.id].liner]:['#235571','#4785a1','#9fc9d6'])[i];c.fill();c.strokeStyle=foil;c.lineWidth=3;c.stroke()
  }varnish(c,w,h)
 });
 const floor=surface(1080,188,(c,w,h)=>{
  if(theme>=20)return keepsakeFloor(c,w,h,a.id);
  if(theme===18)return cityFloor(c,w,h);
  if(theme===19)return oshFloor(c,w,h);
  if(theme===4)return seaFloor(c,w,h);
  if(theme===14){c.fillStyle='#083c49';c.fillRect(0,0,w,h);return}
  c.fillStyle='#8b3926';c.fillRect(0,0,w,h);
  for(let i=0;i<28;i++){c.fillStyle=i%2?'#be7047':'#cb8251';c.fillRect(i*39+2,0,37,h)}
  c.fillStyle='#681c1f';c.fillRect(0,h-44,w,44);
  for(let i=0;i<24;i++)ray(c,i*45+22,h-22,36);varnish(c,w,h)
 });
 const actors=theatreActors[a.id].map(([n,x,h,flip])=>{
  if(n===-1)return {n,x,h,w:h,im:surface(4,4,()=>{})};
  if(n===18||n===19)return {n,x,h,w:1.76,im:surface(320,426,c=>partyPrint(c,n===19,7))};
  if(n===17)return {n,x,h:.875,w:1.25,im:surface(320,224,c=>gullPrint(c,0))};
  const r=cutouts[n];
  if(a.id>=9&&x===0)return {n:a.id===11||a.id>=14?-2:-1,x,h,w:h,im:surface(460,460,c=>medallion(c,a.id,230,456,434))};
  return {n,x,h,w:h*r[2]/r[3],im:surface(r[2],r[3],c=>paperArt(c,n,r[2]/2,r[3],r[3],flip))}
 });
 return {theme,frame,cloud,floor,back,actors,pond:theme===14?gardenPrints():null,harbour:theme===4?harbourPrints():null,cover:tile?null:coverPrint(s,a),ticket:tile||theme>=18?null:ticketPrint(a),sheet:sheetPrint(a,true),card:a}
}

'use strict';
// Coordinates in book space, +Z towards the reader. Each panel is a rigid
// quad hinged on its lower edge. The camera moves to the page to sign it.
function pose(p){
 const f=Math.PI*p;
 const lift=start=>{const u=Math.min(1,Math.max(0,(p-start)/(1-start)));return Math.PI*.5*u*u*(3-2*u)};
 return {flapY:6.85*Math.sin(f),flapZ:-6.85*Math.cos(f),back:lift(.20),arch:lift(.28),actor:lift(.43)}
}
if(typeof module!=='undefined')module.exports={pose};
function mix(a,b,t){return a+(b-a)*t}
function projectCamera(width,height,p,zoom,turn,tiny){
 const u=ease(clamp(p)),bump=Math.sin(u*Math.PI);
 const mobile=width/height<.92;
 const pitch=mix(mix(.86,mobile?.56:.34,u),1.03,zoom);
 const sin=Math.sin(pitch),cos=Math.cos(pitch),D=25;
 const F=Math.min(width/(mobile?15.3:15.8),height/(mobile?12.9:10.35));
 const S=mix(mix(Math.min(width/13.6,height/8.5),F,u)*(1-bump*.21),Math.min(width/12.3,height/9.5),zoom);
 const origin=mix(-3.35,0,u)+zoom*3.4;
 const cy=mix(height*(mobile?.46:.457)+S*mix(.12,mobile?-.04:.98,u)+S*1.65*bump,height*.514,zoom);
 const angle=mix(-.145,0,clamp(u*1.3))*(1-zoom);
 const beta=turn*(1-zoom);
 function project(x,y,z){
  const dz=z-origin,d=dz*cos-y*sin,k=S*D/(D-d);
  return [width*.5+(x+beta*dz)*k,cy+(dz*sin-y*cos)*k,k]
 }
 return {angle,project,S,sin,cos,cy,beta,mobile}
}
// The hinge is horizontal. Camera-space Y is monotonic along a panel,
// so adjacent horizontal scan strips interpolate exact perspective endpoints.
function warp(c,im,pr,x,w,y0,z0,y1,z1,rough=1){
 const a=pr(x,y0,z0),b=pr(x,y1,z1),h=b[1]-a[1];
 if(h<.36)return;
 const steps=Math.ceil(Math.min(h/rough,Math.abs(a[2]-b[2])*w*1.45+4));
 const dh=im.height/steps;
 let at=a;
 for(let i=0;i<steps;i++){
  const f=(i+1)/steps;
  const bt=pr(x,mix(y0,y1,f),mix(z0,z1,f)),W=(at[2]+bt[2])*w*.5;
  const y=Math.round(at[1]),d=Math.round(bt[1])-y;
  if(d>0)c.drawImage(im,0,i*dh,im.width,dh,(at[0]+bt[0]-W)*.5,y,W,d);
  at=bt
 }
}
function quad(c,points,col){
 c.beginPath();points.forEach(v=>c.lineTo(v[0],v[1]));c.closePath();c.fillStyle=col;c.fill()
}
function atmosphere(c,w,h,p,t,small,theme){
 const timber=$('#walnut'),k=Math.max(w/1536,h/1024);
 c.save();c.fillStyle='#281b14';c.fillRect(0,0,w,h);c.globalAlpha=.68;
 
 const tw=Math.max(w,k*1536),th=Math.max(k*1024,h);
 c.drawImage(timber,(w-tw)/2,(h-th)/2,tw,th);
 c.globalAlpha=1;
 if(theme>=0&&theme<=4){
  c.fillStyle=['#06274875','#7e26373d','#2b185969','#1a402d55','#12577466'][theme];
  c.fillRect(0,0,w,h)
 }
 let g=c.createLinearGradient(0,0,0,h);
 g.addColorStop(0,'rgba(9,5,7,'+(.43+p*.52)+')');g.addColorStop(.32,'rgba(20,11,10,.31)');g.addColorStop(.72,'rgba(16,8,9,.13)');g.addColorStop(1,'rgba(15,6,12,.46)');c.fillStyle=g;c.fillRect(0,0,w,h);
 const glow=c.createRadialGradient(w*.25,h*.67,0,w*.25,h*.67,w*.51);
 glow.addColorStop(0,'rgba(255,234,187,.215)');glow.addColorStop(1,'rgba(251,227,174,0)');c.fillStyle=glow;c.fillRect(0,0,w,h);
 const vignette=c.createRadialGradient(w*.49,h*.47,0,w*.49,h*.47,Math.hypot(w,h)*.57);
 vignette.addColorStop(.4,'#1d112200');vignette.addColorStop(1,'#0c071485');c.fillStyle=vignette;c.fillRect(0,0,w,h);
 c.restore()
}
function fullTheatre(c,art,p,t,turn=0,zoom=0,small=false){
 const w=c.canvas.width,h=c.canvas.height,P=pose(p);
 const cam=projectCamera(w,h,p,zoom,turn,small),{S,project:pr}=cam;
 const rough=small?1.8:1;
 c.save();atmosphere(c,w,h,p,t,small,art.theme);
 c.translate(w/2,h/2);c.rotate(cam.angle);c.translate(-w/2,-h/2);
 function solid(x,half,y0,z0,y1,z1,color){
  quad(c,[pr(x-half,y0,z0),pr(x+half,y0,z0),pr(x+half,y1,z1),pr(x-half,y1,z1)],color)
 }
 function cast(x,z,w,d,alpha){
  c.save();c.shadowColor='rgba(12,3,0,.76)';c.shadowBlur=S*.38;c.shadowOffsetX=S*.45;c.shadowOffsetY=S*.25;
  solid(x,w/2,-.035,z,-.035,z+d,'rgba(27,7,1,'+alpha*.31+')');c.restore()
 }
 const tail=5.35-1.55*ease(clamp(p*1.55));
 cast(0,-6.79,tail*2,6.82,.94);
 if(P.flapZ>0)cast(0,0,10.66,P.flapZ,clamp((p-.62)*3));
 if(p>.43)cast(.42,-5,8.7,4.9,clamp((p-.43)*1.9));
 const stack=['#1a1527','#965427','#efcd91','#662d22','#d9ad71','#6e432f','#efe0b2','#711d23','#f7e4ba'];
 for(let i=0;i<stack.length;i++)solid(0,tail,.032*i,-6.85,.032*i,0,stack[i]);
 if(p>.025){
  solid(0,tail,.27,-6.85,.27,0,navy);
  solid(0,tail-.03,.29,-6.79,.29,-.07,brass);
  solid(0,tail-.08,.3,-6.75,.3,-.12,'#622324')
 }
 function stand(im,x,W,H,z,a,y=.31){
  const up=H*Math.sin(a),back=-H*Math.cos(a);
  warp(c,im,pr,x,W,y+up,z+back,y,z,rough)
 }
 if(p>.15){
  if(art.theme===4){
   const b=art.harbour,beat=portPhase(t);
   const sky=art.seaCanvas??=surface(1140,850,()=>{}),ctx=sky.getContext('2d');
   ctx.drawImage(art.back,0,0);
   ctx.save();ctx.translate(152,239);ctx.rotate(-beat.angle);ctx.globalAlpha=beat.beam;
   ctx.drawImage(b.beam,0,-145,809,290);ctx.restore();
   ctx.save();ctx.globalAlpha=beat.light;ctx.drawImage(b.lens,0,87,304,304);
   ctx.globalAlpha=beat.gleam;ctx.drawImage(b.reflection,60,513,184,180);ctx.restore();
   stand(sky,0,6.55,4.35,-3.05,P.back);
   const spread=cue(p,.32,.55);
   if(spread>.001){
    for(const [j,side] of [-1,1].entries())stand(b.coast[j],side*(3.02+spread*1.065),2.13*spread,3.11,-2.83,P.back);
    stand(b.windows,3.02+spread*1.065,2.13*spread,3.11,-2.82,P.back)
   }
   warp(c,art.frame,pr,0,7.14+3.17*spread,1.19,-3,.32,0,rough);
   if(spread>.001){
    const x=-3.84*spread;
    stand(b.quay,x,1.63,1.616,-.88,P.actor);
    stand(b.lamp,x+.397,.373,.63,-.87,P.actor,1.19);
    stand(b.buoy,3.25*spread,.59,.88,-.42,P.actor,.3+beat.bob)
   }
  }else{
   stand(art.back,0,6.55,4.35,-3.05,P.back);
   warp(c,art.floor,pr,0,7.5,.32,-3.03,.32,.08,rough);
   stand(art.cloud,0,5.8,1.05,-1.83,P.arch)
  }
  if(art.theme!==4&&art.theme<20)stand(art.frame??=surface(1536,1024,c=>souvenirPrint(c,art.theme)),0,8.36,5.57,-1.23,P.arch,.22);
  if(art.theme===-1){
   const pose=balconyPose(restPose(t)),ink=art.boxInk??=surface(256,256,()=>{});
   if(t>=7.4)pose.owl=pose.mouse=1;
   for(const side of [-1,1]){
    const x=side*3.37;
    const [bx,by,k]=pr(x,.22+2.68*Math.sin(P.arch),-1.23-2.68*Math.cos(P.arch));
    c.fillStyle='#290e19';c.fillRect(bx-.365*k,by-.727*k*Math.sin(P.arch),.73*k,.73*k*Math.sin(P.arch));
    drawBoxActor(ink.getContext('2d'),side<0,pose);
    stand(ink,x,1.87,1.87,-1.23,P.arch,.22+2.68-.373)
   }
  }
  if(p>.8&&art.theme===-1&&zoom<.1){
   const strength=ease(clamp((p-.8)*5));
   for(let row of [0,1])for(let i=0;i<23;i++){
    const [x,y]=pr(-1.88+i*.171,.25+(4.52-row*.64)*Math.sin(P.arch),-1.23-(4.52-row*.64)*Math.cos(P.arch));
    const glow=(.54+.4*Math.cos(t*3+i*.63+row)) *strength;
    ray(c,x,y,S*.24,glow)
   }
  }
  for(let i=0;i<3;i++){
   let {im,x,w:ww,h:hh,n}=art.actors[i];
   if(n===-1)continue;
   if(n===18||n===19)partyPrint(im.getContext('2d'),n===19,t);
   if(n===17){
    gullPrint(im.getContext('2d'),10*PI*t/7+.8*Math.sin(4*PI*t/7));
    stand(im,1.33+.55*Math.sin(.76*t),ww,hh,-2.74,P.back,.32+(2.7+.24*Math.sin(1.52*t))*Math.sin(P.back));
    continue
   }
   if(i===1&&art.theme>=18){
    const ctx=im.getContext('2d'),city=art.theme===18;
    ctx.clearRect(0,0,460,460);
    const badge=city?cityBadge:art.theme===19?oshBadge:keepsakes[art.theme].badge;
    badge(ctx,230,455,438,t,0,art.card.setting);
    const height=art.theme>=20?5.05:city?4.38:3.79;
    stand(im,0,height,height,-.81,P.actor);
    continue
   }
   if(art.pond&&i===1){
    const ink=art.pond,water=ink.canvas??=surface(1070,528,()=>{}),pc=water.getContext('2d');
    pc.drawImage(ink.water,0,0,1070,528);
    const swim=ink.swim??=ink.fish.map((_,i)=>koiSpine(i,40));
    ink.fish.forEach((fish,index)=>{
     const {joints,length}=swim[index]((t+2.86)*PI/7,0);
     // Project the same path onto the flat page, including the tail wave.
     for(let j=0;j<40;j++){
      const v=joints[j],next=joints[j+1],width=length*150/40;
      pc.save();pc.translate(535+150*v.x,264-145*v.y);
      pc.rotate(Math.atan2(v.y-next.y,next.x-v.x));
      pc.drawImage(fish,j*20,0,20,400,0,-10*width,width+1,20*width);pc.restore()
     }
    });
    stand(water,0,6.91,2.77,-.075,P.actor*.64);
    stand(im,0,3.22,3.22,-1.87,P.actor,1.75+.04*Math.cos(t*PI*4/7));
    continue
   }
   if(art.theme===4&&i===1){
    stand(im,.15*Math.sin(.91*t),3.1,3.1,-.68,P.actor,.59+.07*Math.sin(1.82*t));continue
   }
   if(i===1&&art.card.id===12){
    const spinning=art.record??=surface(448,448,()=>{}),ink=spinning.getContext('2d');
    ink.clearRect(0,0,448,448);ink.save();ink.translate(224,224);ink.rotate(2.12*t);ink.drawImage(im,-224,-224,448,448);ink.restore();im=spinning
   }
   if(i===1&&art.card.id===10)x+=.33*Math.sin(t*1.21);
   const depth=i===1?-.68:-.18;
   const scale=i===1&&art.theme>=0?1.19:1;stand(im,x,ww*scale,hh*scale,depth,P.actor,.32+(i===1&&art.card.id===3?.14*Math.sin(t*1.76):0))
  }
  if(p>.88&&art.card.id===0&&zoom<.1)for(let i=-2;i<=2;i++){
   const [x,y]=pr(i*.175,2.67,-.68);ray(c,x,y,S*.21,.63+.24*Math.sin(t*4+i))
  }
 }
 const A=.37,B=P.flapY+.37,Z=P.flapZ;
 const front=pr(0,B,Z)[1]<pr(0,A,0)[1];
 if(front){
  for(let i=0;i<5;i++)solid(0,5.36,A-i*.024,0,B-i*.024,Z,stack[i]);
  warp(c,art.cover??=coverPrint(scene(art.card.id),art.card),pr,0,10.72,B,Z,A,0,rough);
  if(p<.36){
   const light=1-clamp((p-.12)/.24);
   for(const side of [-1,1])for(let i=0;i<13;i++){
    const f=(256+39*i)/980,[x,y]=pr(side*3.88,mix(B,A,f),mix(Z,0,f));
    ray(c,x,y,S*.27,light*(.58+.31*Math.sin(t*3+side*i*.52)))
   }
  }
  const q=.657;const [x,y,k]=pr(3.76,mix(B,A,q)+.038,Z*(1-q));
  c.save();c.translate(x,y);c.rotate(-.245*clamp((.89-p)*4));c.globalAlpha=clamp((.884-p)*9);c.shadowBlur=S*.12;c.shadowOffsetY=S*.09;c.shadowColor='#170817bb';
  const th=Math.max(.11,Math.abs(pr(0,A,0)[1]-pr(0,B,Z)[1])/(k*6.85))*1.33*k;
  c.drawImage(art.ticket??=ticketPrint(art.card),-1.66*k,-th/2,3.32*k,th);c.restore()
 }else{
  for(let i=0;i<4;i++)solid(0,5.36,A-(4-i)*.018,0,B-(4-i)*.018,Z,stack[i]);
  warp(c,art.sheet,pr,0,10.7,A,0,B,Z,rough)
 }
 c.restore();

}
function drawStage(el,a,p=1,turn=0,t=0,compact=false){
 const art=printedArt({...a,msg:compact?'':a.msg,from:compact?'':a.from,to:compact?'':a.to});
 drawEdition(el,art,p,t,turn*.4,0,true)
}

'use strict';
// Shared materials, geometry and textures for one physical edition.
// x across the spine, y up, z towards the reader. All units are in cm.
function modelKit(T){
 const group=(parent,x=0,y=0,z=0)=>{
  const o=new T.Group();o.position.set(x,y,z);parent.add(o);return o
 };
 const materials=new Map(),textures=new Map();
 const texture=im=>{
  if(textures.has(im))return textures.get(im);
  const map=new T.CanvasTexture(im);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  textures.set(im,map);return map
 };
 function paint(value){
  if(value?.isMaterial)return value;
  if(materials.has(value))return materials.get(value);
  const print=typeof value==='object',gold=value==='gold';
  const m=new T.MeshPhongMaterial({color:print?0xffffff:gold?0xe5ae54:value,
    specular:gold?0xffeaa5:0x0b0807,shininess:gold?32:12,side:T.DoubleSide,
    map:print?texture(value):null,alphaTest:print?.43:0});
  materials.set(value,m);return m
 }
 const unit=new T.BoxGeometry(),rect=new T.PlaneGeometry(),round=new T.SphereGeometry(1,14,10);
 function place(o,parent,x,y,z,shadow){
  o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o
 }
 function obj(parent,geo,material,x,y,z,shadow=true){
  return place(new T.Mesh(geo,paint(material)),parent,x,y,z,shadow)
 }
 function box(parent,m,x,y,z,w,h,d,shade){
  const o=obj(parent,unit,m,x,y,z,shade);o.scale.set(w,h,d);o.userData.fixed=true;return o
 }
 function panel3(parent,im,x,y,z,w,h,shade){
  const o=obj(parent,rect,im,x,y,z,shade);o.scale.set(w,h,1);return o
 }
 function ball(parent,m,x,y,z,r,h=r,d=r){
  const o=obj(parent,round,m,x,y,z);o.scale.set(r,h,d);o.userData.fixed=true;return o
 }
 function cyl(parent,m,x,y,z,r,h,rt=r,n=48){
  return obj(parent,new T.CylinderGeometry(rt,r,h,n),m,x,y,z)
 }
 function torus(parent,m,x,y,z,r,tube){
  const o=obj(parent,new T.TorusGeometry(r,tube,7,60),m,x,y,z);
  o.rotation.x=Math.PI/2;return o
 }
 const stamp=new T.Object3D();
 function batch(parent,geometry,m,points,cast=true){
  const o=new T.InstancedMesh(geometry,paint(m),points.length);
  points.forEach(([x,y,z,w,h=w,d=w,r=0,rx=0,ry=0,color],i)=>{
   stamp.position.set(x,y,z);stamp.rotation.set(rx,ry,r);stamp.scale.set(w,h,d);
   stamp.updateMatrix();o.setMatrixAt(i,stamp.matrix);
   if(color!==undefined)o.setColorAt(i,new T.Color(color))
  });
  return place(o,parent,0,0,0,cast)
 }
 const pearl=new T.SphereGeometry(1,10,7);
 const glowTex=texture(surface(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64);
  ['#fff8d8','#ffdd8aa0','#ffbf5449','#ffaf4020','#ffab3000'].forEach((col,i)=>g.addColorStop([0,.09,.25,.48,1][i],col));
  c.fillStyle=g;c.fillRect(0,0,128,128)
 }));
 function shine(parent,x,y,z,size,alpha=.8,color=0xffdfa4){
  const m=new T.SpriteMaterial({map:glowTex,color,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:alpha});
  const o=new T.Sprite(m);parent.add(o);o.position.set(x,y,z);o.scale.set(size,size,1);return o
 }
 const glowPlane=new T.MeshBasicMaterial({map:glowTex,blending:T.AdditiveBlending,transparent:true,depthWrite:false});
 const lamp=new T.MeshBasicMaterial({color:0xffefbc});
 function bulbs(parent,points,r){
  batch(parent,pearl,lamp,points.map(([x,y,z])=>[x,y,z,r]),false);
  return batch(parent,rect,glowPlane,points.map(([x,y,z])=>[x,y,z+r,9*r,9*r,1]),false)
 }
 const shadeTex=texture(surface(128,128,c=>{
  const g=c.createRadialGradient(64,64,1,64,64,64);
  g.addColorStop(0,'#1a0302e0');g.addColorStop(.55,'#1300038f');g.addColorStop(1,'#0e040000');c.fillStyle=g;c.fillRect(0,0,128,128)
 }));
 function shadow(parent,x,y,z,w,d,opacity){
  const m=new T.MeshBasicMaterial({map:shadeTex,transparent:true,opacity,depthWrite:false});
  const o=panel3(parent,m,x,y,z,w,d,false);o.rotation.x=-PI/2;return o
 }
 function starSolid(parent,x,y,z,r){
  const path=new T.Shape();
  for(let i=0;i<10;i++){
   const u=i*PI/5,rr=i%2?r*.43:r;
   path[i?'lineTo':'moveTo'](Math.sin(u)*rr,Math.cos(u)*rr)
  }
  path.closePath();return obj(parent,new T.ExtrudeGeometry(path,{depth:.024,bevelThickness:.009,bevelSize:.007,bevelSegments:1}),'gold',x,y,z)
 }
 return {T,group,paint,texture,obj,box,panel3,ball,cyl,torus,unit,rect,round,batch,pearl,shine,bulbs,shadow,starSolid,textures}
}

// Three iced tiers, separate piped borders and a small turned cake stand.
function birthdayCake(parent,k){
 const {T,cyl,torus,batch,pearl,ball,shine}=k;
 cyl(parent,'gold',0,.045,0,.6,.08,.54);
 cyl(parent,'gold',0,.19,0,.42,.25,.14);
 cyl(parent,'gold',0,.355,0,.15,.14,.54);
 cyl(parent,'gold',0,.44,0,1.33,.076);
 torus(parent,'#ffdb80',0,.47,0,1.321,.024);
 const dots=[],toppings=[],gems=[];
 const white='#fff1d5';
 for(let i=0;i<3;i++){
  const r=1.24-i*.297,h=[.59,.53,.53][i],bottom=[.481,1.071,1.601][i],y=bottom+h;
  const icing=surface(1200,156,(c,w,H)=>{
   c.fillStyle=['#ec8492','#5cbdbe','#ffd6b5'][i];c.fillRect(0,0,w,H);
   for(let x=0;x<w;x+=24){c.fillStyle='#fff4dc30';c.fillRect(x,0,12,H)}
   c.strokeStyle='#fff1dd';c.lineWidth=4;
   for(let x=0;x<w;x+=100){
    c.beginPath();c.arc(x+50,25,50,0,PI);c.stroke();
    star(c,x+50,105,13,'#fff1d4',4);
    star(c,x,70,12,'#aa2938',5)
   }
  });
  cyl(parent,icing,0,y-h/2,0,r,h);
  cyl(parent,white,0,y-.02,0,r+.012,.057);
  torus(parent,'gold',0,bottom+.034,0,r,.022);
  const n=56-12*i;
  for(let j=0;j<n;j++){
   const phi=2*PI*j/n,s=Math.sin(phi),c=Math.cos(phi);
   dots.push([s*r,y-.027,c*r,.077,.074+.022*Math.cos(phi*12),.077]);
   gems.push([s*r,bottom+.084,c*r,.027]);
   if(j%4===0)toppings.push([s*(r-.092),y+.072,c*(r-.092),.084,.089,.084])
  }
 }
 batch(parent,pearl,white,dots,false);batch(parent,pearl,'gold',gems,false);batch(parent,pearl,'#b51d33',toppings);
 const flame=new T.MeshBasicMaterial({color:0xfff3b4}),fires=[];
 for(let i=-2;i<=2;i++){
  const x=i*.216,z=-.08+Math.abs(i)*.087;
  const stripe=surface(64,192,(c,w,h)=>{
   c.fillStyle=i%2?'#31a6ab':'#d9374b';c.fillRect(0,0,w,h);c.fillStyle=white;
   for(let j=-1;j<7;j++){
    c.beginPath();c.moveTo(0,j*32);c.lineTo(w,j*32-32);c.lineTo(w,j*32-18);c.lineTo(0,j*32+14);c.fill()
   }
  });
  cyl(parent,stripe,x,2.376,z,.05,.49,.05,14);
  cyl(parent,0x4b2432,x,2.64,z,.012,.08,.012,6);
  fires.push([ball(parent,flame,x,2.738,z,.052,.115,.049),shine(parent,x,2.755,z+.05,.85,.83)])
 }
 return (t,level)=>fires.forEach(([f,g],i)=>{
  const power=cue(level,.08+i*.13,.4+i*.13);
  f.visible=power>.04;f.scale.y=.112*power*(1+.14*Math.sin(31*PI*t/8+i*2.3));f.rotation.z=.14*Math.sin(i+t*PI*13/8);
  g.material.opacity=power*(.8+.14*Math.cos(20*PI*t/8+i*5))
 })
}

function winterHouse(parent,k){
 const {box,group,cyl,ball,T,shine}=k;
 const snow='#fff6ec',cedar='#8f2e27';
 box(parent,cedar,0,.79,0,2.02,1.51,1.12);
 for(const d of [-1,1]){
  const roof=group(parent,.566,1.982,0);roof.position.x*=d;roof.rotation.z=-d*.737;
  box(roof,'#501f29',0,0,0,1.78,.14,1.55);box(roof,snow,0,.105,0,1.82,.16,1.58);
  for(let i=-5;i<=5;i++)ball(roof,snow,i*.158,.04,.773,.128,.09+.026*Math.cos(i*2),.1)
 }
 for(let i=0;i<10;i++)box(parent,i%2?'#9c4033':'#a64536',0,1.54+i*.088,0,2.02-i*.21,.09,1.12);
 box(parent,cedar,.795,2.22,-.3,.335,.96,.33);box(parent,snow,.795,2.721,-.3,.414,.1,.4);
 box(parent,'#4c2230',0,.54,.584,.51,1.05,.1);
 const fire=new T.MeshBasicMaterial({color:0xffd888}),glows=[];
 for(const d of [-1,0,1]){
  const x=d*.661,y=d?.886:1.8;
  box(parent,'gold',x,y,.591,.43,.55,.08);box(parent,fire,x,y,.641,.375,.48,.055);
  box(parent,cedar,x,y,.689,.04,.5,.02);box(parent,cedar,x,y,.689,.39,.045,.02);
  box(parent,snow,x,y-.278,.662,.514,.063,.179);
  glows.push(shine(parent,x,y,.74,1.12,.57))
 }
 ball(parent,'gold',.16,.55,.67,.038);ball(parent,snow,0,.02,0,1.53,.118,.84);
 const smoke=Array.from({length:4},()=>cloudPuffs(k,parent,0,0,0,0));
 return (t,level,power)=>{
  smoke.forEach((p,i)=>{
   const u=(t*5/16+i/4)%1;
   p.position.set(.795+.57*u*u,2.75+u*1.14,-.3);
   p.scale.setScalar((.13+.31*u)*Math.sin(u*PI)**1.42*level)
  });
  glows.forEach((s,i)=>s.material.opacity=level*(.62+.17*Math.sin(i*2+t*PI*6/8)+.2*power))
 }
}

// Pleated paper screens are tucked behind the proscenium. Varying depth
// at each vertical crease keeps the stripes shaded while the screens part.
function redSwags(k,frame){
 const {T,group,obj}=k;
 const folds=[];
 for(const sign of [-1,1]){
  const g=group(frame,sign*3.05,1.8,-.56);
  const cloth=new T.PlaneGeometry(3.07,3.48,56,6);
  const p=cloth.getAttribute('position');
  for(let i=0;i<p.count;i++){
   const u=i%57/56,v=Math.floor(i/57)/6;
   const sag=.118*(1-Math.cos(u*14*PI));
   p.setXYZ(i,-sign*u*3.07,1.74-3.45*v+sag*v,.112*Math.sin(u*14*PI)+.03*Math.sin(u*28*PI))
  }
  cloth.computeVertexNormals();
  const print=surface(704,820,(c,w,h)=>{
   const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#600616');g.addColorStop(.47,'#a41323');g.addColorStop(1,'#650819');c.fillStyle=g;c.fillRect(0,0,w,h);
   c.fillStyle=foil;c.fillRect(0,h-25,w,12);c.fillRect(0,h-36,w,3);
   for(let i=0;i<7;i++)star(c,47+100*i,730,11,brass);varnish(c,w,h)
  });
  obj(g,cloth,print,0,0,0);folds.push(g)
 }
 return (open,lift)=>{
  for(const o of folds){
   o.scale.x=1-.79*open;o.position.z=-.054-.66*cue(lift,.43,.95)
  }
 }
}

function raisedCrest(back,k,theme){
 const {group,box,ball,starSolid}=k;
 const parent=group(back,0,5.44,.102),rays=[];
 for(let i=-5;i<=5;i++){
  const g=group(parent,0,0,-.036);
  const size=1.02-.09*Math.abs(i);
  box(g,i%2?'#bb3631':'#edcc8e',0,size*.5,0,.158,size,.024);
  ball(g,'gold',0,size,0,.083,.083,.027);rays.push(g)
 }
 const coin=group(parent,0,.213,.038);
 ball(coin,'gold',0,0,0,.536,.536,.044);
 ball(coin,'#20223f',0,0,.04,.477,.477,.041);
 starSolid(coin,0,0,.089,.417);
 return r=>{
  parent.visible=theme<0&&r.boxes>.01;
  parent.rotation.x=-PI*(1-r.boxes)*.5;
  rays.forEach((o,i)=>o.rotation.z=(i-5)*(.026+.209*r.boxes));
  coin.rotation.y=(1-r.boxes)*PI*.5
 }
}

// Group static details under their nearest articulated parent. Instancing
// is only for untextured shapes with a fixed local transform and shading.
function batchDetails(world,k){
 const groups=[];
 world.traverse(g=>{
  if(g.children.length<2)return;
  const bins=new Map();
  for(const o of g.children){
   if(!o.userData.fixed||o.children.length||o.material.map||o.material.transparent||!o.material.isMeshPhongMaterial)continue;
   const key=[o.geometry.id,o.castShadow,o.material.shininess,o.material.specular.getHex()].join('/');
   if(!bins.has(key))bins.set(key,[]);
   bins.get(key).push(o)
  }
  for(const list of bins.values())if(list.length>1)groups.push([g,list])
 });
 const materials=new Map();
 for(const [parent,list]of groups){
  const first=list[0],m=first.material,key=[m.shininess,m.specular.getHex()].join('/');
  if(!materials.has(key)){const copy=m.clone();copy.color.set(0xffffff);materials.set(key,copy)}
  const batch=new k.T.InstancedMesh(first.geometry,materials.get(key),list.length);
  batch.castShadow=first.castShadow;batch.receiveShadow=true;
  list.forEach((mesh,i)=>{mesh.updateMatrix();batch.setMatrixAt(i,mesh.matrix);batch.setColorAt(i,mesh.material.color);parent.remove(mesh)});
  parent.add(batch)
 }
}

'use strict';
// Small models share the same scale, pivot at the base, and face +Z.
// The maker's thread, gifts and snow caps are separate solid objects.
function thread(k,parent,from,to,r,m='gold'){
 const a=new k.T.Vector3(...from),b=new k.T.Vector3(...to),p=a.clone().lerp(b,.5);
 const o=k.cyl(parent,m,p.x,p.y,p.z,r,a.distanceTo(b),r,6);
 o.quaternion.setFromUnitVectors(new k.T.Vector3(0,1,0),b.sub(a).normalize());
 o.castShadow=false;return o
}
function packageBox(k,parent,x,z,size,color,ribbon){
 const g=k.group(parent,x,0,z);g.scale.setScalar(size);
 k.box(g,color,0,.406,0,1,.805,.836);
 k.box(g,color,0,.808,0,1.085,.197,.91);
 k.box(g,ribbon,0,.466,0,.173,.934,.925);
 k.box(g,ribbon,0,.466,0,1.104,.934,.145);
 for(let side of [-1,1]){
  const bow=k.torus(g,ribbon,.136*side,1.043,0,.147,.036);
  bow.rotation.x=0;bow.rotation.z=side*.516;bow.scale.set(1.22,.59,1)
 }
 k.ball(g,ribbon,0,.974,0,.091);return g
}
function cloudPuffs(k,g,x,y,z,s){
 const puff=k.group(g,x,y,z);
 for(const [a,b,r]of [[-.435,0,.266],[-.138,.128,.392],[.251,.067,.32],[.496,-.033,.211]]){
  k.ball(puff,'#ffecd8',a,b,0,r,r*.904,.175)
 }
 puff.scale.setScalar(s);return puff
}

function balloonTrip(pivot,k){
 const {T,group,cyl,box,ball,obj,torus,starSolid,shine}=k;
 const g=group(pivot),cab=group(g,0,.31,0);
 const bamboo=surface(512,232,(c,w,h)=>{
  for(let i=0;i<9;i++)for(let j=-1;j<=16;j++){
   c.fillStyle=(i+j)%2?'#a85928':'#d99a4a';
   c.fillRect((j+i%2*.5)*32,i*26,31,24)
  }
 });
 cyl(cab,bamboo,0,0,0,.315,.361,.375,20);
 for(const y of [-.176,.178])torus(cab,'gold',0,y,0,y>0?.379:.314,.038);
 const bear=group(cab,0,.325,0);
 for(const d of [-1,1]){
  ball(bear,'#9c542e',d*.139,.125,0,.088);
  ball(bear,'#f6ba8e',d*.139,.125,.047,.048);
  ball(bear,'#ce8547',d*.194,-.116,.241,.067,.09,.09);
 }
 ball(bear,'#d48b51',0,0,0,.202,.202,.18);
 for(const d of [-1,1])ball(bear,0x301b25,d*.081,.021,.171,.024);
 ball(bear,'#f3ca94',0,-.056,.173,.091,.068,.036);
 ball(bear,0x361a20,0,-.018,.21,.042,.023,.015);
 const envelope=group(g,0,2.096,0),seams=[],studs=[];
 const material=['#b9203f','#ffdb9e','#d23148','#ffb664'];
 const slices=14;
 for(let i=0;i<slices;i++){
  const section=new T.SphereGeometry(.93,8,28,i*2*PI/slices,2*PI/slices,.01,2.744);
  const points=section.attributes.position;
  for(let j=0;j<points.count;j++){
   const ny=points.getY(j)/.93,ridge=1+.039*Math.sin((j%9)/8*PI);
   const scale=(1+.204*ny)*ridge;
   points.setXYZ(j,points.getX(j)*scale,ny*1.102,points.getZ(j)*scale);
   if(j%9===0&&j>0)seams.push([points.getX(j),points.getY(j),points.getZ(j),.012,.059,.012])
  }
  section.computeVertexNormals();obj(envelope,section,material[i%4],0,0,0);
  const a=(i+.5)*PI*2/slices;
  for(let j=0;j<10;j++){
   const v=(j-4.5)/10,phi=a+v*2*PI/slices,y=-.07+.125*(Math.cos(v*2*PI)-1);
   const r=.931*Math.sqrt(1-(y/1.102)**2)*(1+.204*y/1.102)*(1.012+.039*Math.cos(v*PI));
   studs.push([r*Math.cos(phi),y,r*Math.sin(phi),.023])
  }
  if(i%2===0){
   const star=starSolid(envelope,Math.sin(a)*.941,-.119,Math.cos(a)*.941,.083);
   star.rotation.y=a;
  }
 }
 k.batch(envelope,k.pearl,'gold',studs,false);
 k.batch(envelope,k.pearl,'#ce8839',seams,false);
 torus(envelope,'gold',0,-1.015,0,.294,.032);
 cyl(envelope,'#852537',0,-1.036,0,.259,.129,.283);
 ball(envelope,'gold',0,1.123,0,.073);
 for(const d of [-1,1])for(const h of [-1,1])thread(k,g,[d*.245,.47,h*.226],[d*.201,1.077,h*.165],.014);
 const burner=shine(g,0,.94,0,.73,.992);
 const clouds=[cloudPuffs(k,pivot,-.92,.245,.38,.73),cloudPuffs(k,pivot,1.03,.41,-.46,.673)];
 return (t,u,power)=>{
  burner.material.opacity=.58+.15*Math.cos(23*PI*t/8)+power*.27;
  burner.scale.setScalar(.7+.85*power);
  g.position.x=.185*Math.sin(2*PI*t/8);
  g.position.y=u*(.208+.159*Math.sin(t*4*PI/8)+.46*power);
  g.rotation.z=.054*Math.sin(t*3*PI/8+.52)*u;
  envelope.rotation.y=.18*Math.sin(3*PI*t/8);
  bear.rotation.z=.16*Math.sin(t*6*PI/8);
  clouds[0].position.x=-1.19+.31*Math.sin(t*3*PI/8);clouds[1].position.x=1.33+.34*Math.cos(2*PI*t/8)
 }
}

function pineAtNight(g,k){
 const {T,cyl,starSolid,batch,pearl,bulbs,shine}=k;
 cyl(g,'#62361a',0,.26,0,.154,.52);
 const sprigs=['#084737','#16725a','#0a5949','#178061','#248768'];
 const red='#c32032',dots=[],snow=[],bulb=[];
 for(let i=0;i<5;i++){
  const y=.393+i*.475,r=1.288-i*.204,h=1.04-i*.064;
  const cone=cyl(g,sprigs[i],0,y+.5*h,0,r,h,.023,72);
  const pos=cone.geometry.attributes.position;
  for(let j=0;j<pos.count;j++){
   const a=Math.atan2(pos.getX(j),pos.getZ(j)),q=.5+.5*Math.cos(a*12);
   if(pos.getY(j)<0){
    pos.setY(j,pos.getY(j)-q*.099);
    pos.setX(j,pos.getX(j)*(.943+.073*q));
    pos.setZ(j,pos.getZ(j)*(.943+.073*q))
   }
  }
  cone.geometry.computeVertexNormals();
  for(let j=0;j<24;j++){
   const a=2*PI*j/24;
   const R=r*(j%2?.937:1.018);
   snow.push([R*Math.cos(a),y-(j%2?.002:.093),R*Math.sin(a),r*.135,.051,.082,0,0,-a]);
   if(j%2===0){
    const rr=r*.837;
    dots.push([rr*Math.sin(a),y+.192,rr*Math.cos(a),.095,.107,.094,0,0,0,[red,'#ffe18b','#ec7265','#e4b045'][(j/2+i)%4]])
   }
  }
  for(let j=0;j<29;j++){
   const a=2*PI*j/29,R=(.67+.06*Math.sin(3*a))*r+.045;
   bulb.push([R*Math.sin(a),y+(.342-.061*Math.sin(3*a))*h,R*Math.cos(a)])
  }
 }
 batch(g,pearl,'#e4f5ed',snow,false);batch(g,pearl,0xffffff,dots);
 const halos=bulbs(g,bulb,.03);
 const crown=starSolid(g,0,3.168,.018,.318);
 const sun=shine(g,0,3.18,.14,1.41,.91);
 const left=packageBox(k,g,-.972,.559,.651,red,'gold');
 left.rotation.y=.354;
 packageBox(k,g,.72,.822,.471,'#eab54a','#bc2331').rotation.y=-.253;
 return (t,u,power)=>{
  sun.scale.setScalar(1.41+power*1.33);
  crown.rotation.y=u*.36*Math.sin(5*PI*t/8);
  sun.material.opacity=(.7+.19*Math.sin(PI*t))*u;
  halos.count=Math.round(u*bulb.length)
 }
}

function vowRings(g,k){
 const {T,group,box,ball,torus,obj,cyl,shine}=k;
 const stand=group(g,0,.235,0);
 cyl(stand,'#e6b873',0,0,0,1.18,.262,1.266,72).scale.z=.57;
 ball(stand,'#f5dbc1',0,.155,0,1.27,.179,.742);
 const gleams=[];
 for(const s of [-1,1]){
  const hoop=group(g,s*.486,1.384,s*.121);
  for(const [z,r,m]of [[0,.126,'gold'],[.074,.05,'#fff1af'],[-.074,.05,'#e69c41']]){
   const ring=torus(hoop,m,0,0,z,.814,r);ring.rotation.x=0
  }
  hoop.rotation.y=s*.521;hoop.rotation.z=-s*.145;
  if(s===1){
   const stone=new T.MeshPhongMaterial({color:0x8fbecb,specular:0xffffff,shininess:11,flatShading:true});
   cyl(hoop,stone,0,1.079,0,.112,.332,.338,9);
   cyl(hoop,stone,0,1.31,0,.368,.141,.224,9);
   for(let i=0;i<9;i++){
    const a=2*PI*i/9;
    thread(k,hoop,[0,.918,0],[.332*Math.cos(a),1.24,.332*Math.sin(a)],.016)
   }
   gleams.push(shine(hoop,.121,1.415,.13,1.025,.48,0xeefaff))
  }
  gleams.push(shine(hoop,s*.775,.311,.133,.69,.71))
 }
 for(const s of [-1,1]){
  for(let i=0;i<4;i++){
   const x=s*(.33+i*.309);
   const flower=group(stand,x,.328+.082*Math.sin(i*2),.528);
   for(let j=0;j<7;j++){
    const a=j*PI*2/7;ball(flower,i%2?'#e57874':'#fff3dd',.138*Math.cos(a),.138*Math.sin(a),0,.095,.103,.106)
   }
   ball(flower,'gold',0,0,.072,.083)
  }
 }
 return (t,level)=>{g.rotation.y=.18*Math.sin(t*4*PI/8);gleams.forEach((g,i)=>g.material.opacity=level*(.18+.74*(.5+.5*Math.sin(PI*t+2*i))**4))}
}

// Curled paper tulip petals open about their bases. Each leaf is scored
// along its middle and tapered from a gridded paper strip.
function flowerCart(g,k){
 const {T,obj,ball,group,cyl,torus}=k;
 const vase=group(g);
 cyl(vase,'#168781',0,.49,0,.52,.891,.687,48);
 for(const [r,y]of [[.526,.073],[.56,.193],[.672,.883],[.71,.958]])torus(vase,'gold',0,y,0,r,.034);
 for(let i=0;i<19;i++){
  const a=2*PI*i/19;
  const gem=ball(vase,'#ffded2',.612*Math.sin(a),.53,.612*Math.cos(a),.041,.132,.041);
  gem.rotation.z=.14;
 }
 const flowers=[];
 const bulbs=[[0,2.842,-.405],[-.63,2.617,-.304],[.695,2.496,-.266],[-1.11,1.942,.109],[1.048,1.916,.166],[-.386,2.038,.363],[.338,2.228,.371],[.04,1.609,.506]];
 const pink=['#ff91a7','#f74567','#ffa488','#ffdc99','#e73969','#ffb8c6','#ea2743','#ffbd77'];
 for(const [i,[x,y,z]] of bulbs.entries()){
  const flower=group(g,x,y,z);
  thread(k,g,[.28*x,.889,.073*z],[x,y+.023,z],.034,'#277253');
  const petals=[];
  for(let j=0;j<6;j++){
   const n=group(flower);n.rotation.y=j*PI/3;
   const geometry=new T.SphereGeometry(.225,10,9);
   const pos=geometry.attributes.position;
   for(let q=0;q<pos.count;q++){
    const a=pos.getX(q),b=pos.getY(q),c=pos.getZ(q);
    pos.setXYZ(q,a*(.96-b*.6),b*1.53+.316,c*.189+.249-a*a*2.3-3.5*Math.min(0,b)**2)
   }
   geometry.computeVertexNormals();
   petals.push(obj(n,geometry,pink[i],0,0,0))
  }
  flowers.push({flower,petals,x})
 }
 for(let i=0;i<15;i++){
  const n=group(g,0,.935,0);n.rotation.y=i*2.4;
  const geo=new T.PlaneGeometry(1,1,6,12),p=geo.attributes.position;
  for(let j=0;j<p.count;j++){
   const u=p.getY(j)+.5,v=p.getX(j)*2;
   p.setXYZ(j,.17*v*Math.sin(PI*u),u*(.9+.63*(i%3)),.38+.28*u+.83*u**3+.073*Math.abs(v))
  }
  geo.computeVertexNormals();
  obj(n,geo,['#238559','#67a65d','#328c67'][i%3],0,0,0)
 }
 return (t,u,power)=>flowers.forEach(({flower,petals,x},i)=>{
  flower.rotation.z=-x*.44+.048*Math.sin(t*4*PI/8+i);
  for(const [j,p]of petals.entries())p.rotation.x=-.36+cue(u,i*.055,.57+i*.055)*(j%2?.233:.462)+power*.28+.065*Math.sin(5*PI*t/8+i)
 })
}
function littlePalace(g,k){
 const {T,group,box,cyl,ball,torus,shine}=k;
 const lantern=new T.MeshBasicMaterial({color:0xffdf8d}),lights=[];
 const wall='#ffc0a7',roof='#5744a1';
 function tower(x,z,y,r,pink){
  cyl(g,wall,x,y/2,z,r,y,r,22);
  for(let level of [.12,y-.199,y-.034])cyl(g,'gold',x,level,z,r+.053,.056,r+.056,22);
  const h=r*2.62;
  cyl(g,pink?'#d93874':roof,x,y+h*.5,z,1.33*r,h,.021,18);
  for(let i=0;i<4;i++)torus(g,'gold',x,y+i*.207*h,z,r*1.337*(1-.206*i),.014);
  ball(g,'gold',x,y+h,z,.052);
  for(const theta of [-1.23,0,1.23]){
   const p=group(g,x,y-.546,z);p.rotation.y=theta;
   ball(p,'#af4e5e',0,0,r,.119,.242,.052);
   ball(p,lantern,0,0,r+.022,.086,.192,.052);
   box(p,'gold',0,0,r+.067,.014,.415,.028);
   if(theta===0)lights.push(shine(p,0,0,r+.12,.67,.85))
  }
 }
 tower(0,-.334,2.32,.402,true);
 box(g,'#f3a497',0,.746,.041,2.296,1.46,.784);
 for(let i=-5;i<=5;i++)box(g,wall,i*.216,1.519,.068,.123,.192,.764);
 for(const s of [-1,1]){tower(s*.592,-.317,1.957,.298,false);tower(s*1.083,.326,1.532,.321,true)}
 ball(g,'gold',0,.776,.488,.354,.348,.08);
 box(g,'gold',0,.422,.489,.713,.757,.154);
 ball(g,'#422156',0,.747,.581,.293,.293,.032);
 box(g,'#422156',0,.388,.58,.587,.742,.074);
 for(let i=0;i<3;i++)box(g,'#ffe1c3',0,.074+i*.076,.91-i*.12,1.19-i*.12,.109,.217);
 k.starSolid(g,0,1.285,.461,.132);
 const flag=group(g,0,3.36,-.334);
 cyl(flag,'gold',0,.188,0,.018,.398);
 const one=new T.Shape();one.moveTo(0,0);one.lineTo(.497,.117);one.lineTo(0,.213);one.closePath();
 k.obj(flag,new T.ExtrudeGeometry(one,{depth:.021,bevelEnabled:false}),'#e82950',0,.164,0);
 const sky=cloudPuffs(k,g,1.15,2.49,-.722,.633);
 return (t,u)=>{
  flag.rotation.y=.528*Math.sin(5*PI*t/8);sky.position.x=1.15+.102*Math.sin(t*3*PI/8);
  lights.forEach((o,i)=>o.material.opacity=u*(.66+.24*Math.sin(9*PI*t/8+i)))
 }
}
function birthdayExtras(g,k){
 const balloons=[];
 for(const [i,[x,y,color]]of [[-.944,2.032,'#b22d50'],[1.025,1.753,'#137c87'],[-1.305,1.582,'#f1a332']].entries()){
  const b=k.group(g,x,y,-.266);balloons.push(b);
  const latex=new k.T.MeshPhongMaterial({color,specular:0xffe59c,shininess:32});
  k.ball(b,latex,0,0,0,.356,.44,.31);
  k.cyl(b,'gold',0,-.447,0,.061,.1,.012,7);
  thread(k,b,[0,-.453,0],[-x*.42,-1.24,0],.012);
  k.ball(b,'#ffebbd',-.136,.226,.231,.034,.089,.021).rotation.z=-.46;
 }
 packageBox(k,g,-1.124,.365,.593,'#2e9180','gold').rotation.y=.342;
 packageBox(k,g,1.047,.394,.494,'#df314a','gold').rotation.y=-.337;
 return (t,u,power)=>balloons.forEach((o,i)=>{o.rotation.z=.079*Math.sin(5*PI*t/8+i);o.position.y=[2.032,1.753,1.582][i]-.198*(1-u)+.068*Math.sin(4*PI*t/8+i*2)+power*(.74-.1*i)})
}
function wildflowers(g,k){
 const petals=[],cores=[],leaves=[];
 for(let j=0;j<13;j++){
  const x=(j-6)*.228,y=.135+.18*Math.abs(x)+.046*(j%2),z=.486-.15*Math.abs(x);
  thread(k,g,[x*.952,0,z],[x,y,z],.014,'#445b1e');
  cores.push([x,y,z,.064,.064,.052]);
  leaves.push([x-.042,y*.5,z,.094,.036,.025,-.5]);
  for(let i=0;i<8;i++){
   const a=PI*i/4;
   petals.push([x+.104*Math.cos(a),y+.104*Math.sin(a),z-.029,.079,.034,.025,a])
  }
 }
 k.batch(g,k.pearl,'#fff8c6',petals,false);
 k.batch(g,k.pearl,'#ffad28',cores,false);
 k.batch(g,k.pearl,'#86aa38',leaves,false);
 const flies=[];
 for(const side of [1,-1]){
  const fly=k.group(g,side*1.22,2.489,.28),wings=[];
  for(const s of [-1,1]){
   const wing=k.group(fly);
   k.ball(wing,'#e9ac27',s*.117,0,0,.164,.079,.031).rotation.z=s*.642;
   k.ball(wing,'#fff4ca',s*.069,-.089,.022,.072,.047,.021);
   wings.push(wing)
  }
  flies.push({fly,wings,side})
 }
 return (t,u)=>flies.forEach(({fly,wings,side})=>{
  fly.position.y=2.23+.263*Math.sin(t*6*PI/8+side);fly.position.x=side*1.18+.212*Math.sin(t*5*PI/8);
  wings.forEach((wing,i)=>wing.rotation.y=(i?1:-1)*(.524+.446*Math.sin(28*PI*t/8))*u)
 })
}
const makers={cake:birthdayCake,cottage:winterHouse,vows:vowRings,aerostat:balloonTrip,tulips:flowerCart,evergreen:pineAtNight,palace:littlePalace};
const companions={meadow:wildflowers,party:birthdayExtras};

'use strict';
// Two full-height cutouts for the apron of the theatre. Arms and ears overlap
// the torso at the joint so a wave never exposes a cut edge.
function partyPrint(c,bunny,t,power=0){
 c.clearRect(0,0,320,426);
 const a=t*PI/4+(bunny?1.34:0),bounce=Math.sin(4*a),nod=Math.sin(2*a);
 const wave=(.5+.5*Math.sin(a))**3;
 const edge=bunny?'#763d4b':'#76332b',white='#fff1cc',pink='#ff9689';
 const fill=bunny?'#fff1d8':'#ffae50',shadow=bunny?'#e8af99':'#d16324';
 const coat=bunny?'#db3950':'#197e86',cloth=bunny?'#92244b':'#143e62';
 const ellipse=(x,y,w,h,color,stroke=edge,line=4,r=0)=>discInk(c,x,y,w,color,stroke,line,h/w,r);
 const path=(d,col,outline=edge,size=4)=>{
  const p=new Path2D(d);if(col){c.fillStyle=col;c.fill(p)}
  if(outline){c.lineWidth=size;c.strokeStyle=outline;c.stroke(p)}
 };
 const shade=(y,h,a,b)=>{
  const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g
 };
 c.save();c.lineCap=c.lineJoin='round';c.translate(160,404);c.scale(.947,.947);if(bunny)c.scale(-1,1);
 c.translate(0,-6-5*bounce-power*13);
 for(const sign of [-1,1])ellipse(35*sign,-8,28,15,white);
 c.rotate(.043*nod);
 if(!bunny){
  c.save();c.translate(-38,-46);c.rotate(.15*Math.sin(3*a));
  path('M0 23Q-92 8 -89 -57Q-87 -85 -67 -78Q-53 -73 -54 -57Q-57 -16 11 -14Z',fill);
  path('M-89 -57Q-87 -85 -67 -78Q-53 -73 -54 -57L-55 -46L-67 -52L-73 -44L-87 -49Z',white,null);
  path('M-82 -31L-54 -38 M-68 -13L-48 -24',null,shadow,9);c.restore()
 }else ellipse(-63,-49,22,21,'#fff7e1');
 for(const side of [-1,1]){
  c.save();c.translate(side*46,-107);c.scale(side,1);
  const gesture=side===-1?wave:1-wave;
  c.rotate(.82-(1.72+.5*Math.cos(12*a)+power*.49)*gesture-.12*nod);
  path('M-12 -16Q18 -25 50 -16L50 15Q16 24 -12 16Z',coat,cloth);
  ellipse(57,0,22,20,white);ellipse(68,1,8,8,pink,null);
  ellipse(64,-11,3.6,4.5,pink,null);ellipse(74,-8,3.6,4.5,pink,null);
  c.restore()
 }
 path(bunny?'M-42 -131Q0 -153 42 -131Q35 -78 75 -36Q0 5 -75 -36Q-35 -80 -42 -131Z':'M-48 -132H47Q69 -75 52 -27Q0 -10 -51 -27Q-64 -82 -48 -132Z',shade(-124,112,coat,cloth),edge,5);
 path('M-41 -128L1 -64L42 -128Z',white,cloth,3);
 path('M-53 -109L-16 -65L-31 -58L-6 -26M52 -108L18 -62L33 -55L8 -26',null,'#ffd788',3);
 if(bunny)for(let k=-2;k<=2;k++)star(c,k*23,-35-1.6*k*k,6,'#ffe1a3',4);
 else for(let k=0;k<2;k++)ellipse(0,-54+17*k,4,4,'#ffbf43',null);
 c.save();c.translate(3,-193+3*bounce);c.rotate(.105*nod+.03*bounce);
 if(bunny){
  for(const sign of [-1,1]){
   c.save();c.translate(sign*34,-28);c.rotate(sign*(.29+.16*Math.sin(3*a+sign)));
   ellipse(0,-70,27,85,shade(-158,130,'#fff9dd',fill));
   ellipse(0,-73,13,63,shade(-129,94,'#ff9484','#f26b6c'),null);c.restore()
  }
 }else{
  for(const sign of [-1,1]){
   c.save();c.scale(sign,1);c.rotate(.04*Math.sin(3*a+sign));
   path('M24 -53L78 -104Q93 -112 89 -29L73 0Z',fill);
   path('M53 -54L77 -87L80 -33Z',pink,null);c.restore()
  }
  c.save();c.translate(-11,-65);c.rotate(-.17+.058*bounce);
  path('M-43 0L0 -105L44 0Z','#23a6ae','#783c2b',4);
  path('M-14 -67L12 -75L20 -55L-24 -43Z M-30 -29L25 -41L34 -22L-40 -6Z','#ffe080',null);
  ellipse(0,-104,14,14,'#ff6375');c.restore()
 }
 ellipse(0,0,91,75,shade(-72,152,fill,shadow),edge,5);
 ellipse(5,15,82,58,fill,null);
 if(!bunny)for(let j=-1;j<=1;j++){
  c.save();c.translate(j*29,-62+j*j*5);c.rotate(-j*.32);
  path('M-11 0Q-3 54 10 0Z','#bb5225',null);c.restore()
 }
 for(const side of [-1,1]){
  const x=side*38+9;
  ellipse(side*62+6,23,16,9,'#f1846c',null);
  const lid=Math.min(1,(1-Math.cos(a*3))*.5)**38;
  c.save();c.translate(x,-3);c.scale(1,1-.94*lid);
  ellipse(0,0,13,18,'#312139','#743437',2);ellipse(4,-7,5,5,'#fffaf0',null);
  ellipse(-4,9,3,3,'#da904f',null);c.restore();
  if(!bunny){
   ellipse(side*16+8,24,23,16,white,null);
   for(let j=0;j<2;j++){c.beginPath();c.moveTo(side*66+5,16+j*12);c.lineTo(side*105+4,11+j*26);c.lineWidth=3;c.strokeStyle='#743426';c.stroke()}
  }
 }
 path('M-6 27Q10 34 26 27Q9 64 -6 27Z','#8b253d',edge,3);
 path('M-5 14Q8 6 21 14Q9 32 -5 14Z',bunny?'#e67478':'#663643',null);
 if(bunny){
  c.save();c.translate(-59,-56);c.rotate(.38);
  path('M0 0Q-45 -42 -41 -4Q-42 38 0 5Q44 38 42 -7Q43 -36 0 0Z',coat);
  ellipse(1,1,12,12,'#ffb956');c.restore()
 }
 c.restore();
 path('M0 -106Q-42 -138 -35 -102Q-34 -74 0 -99Q40 -69 36 -109Q34 -132 0 -106Z',bunny?'#ffc04d':'#ee4543');
 ellipse(0,-102,10,10,'#ffce66');
 c.restore()
}
function cakeGuest(g,k,im,bunny){
 const sheet=k.panel3(g,im,0,1.17,0,1.86,2.47,false);
 sheet.name=bunny?'bunny':'kitten';sheet.receiveShadow=false;
 const ctx=im.getContext('2d');
 return (t,level,power)=>{
  const a=PI*t*.25+(bunny?1.34:0);
  sheet.position.y=1.17+.027*Math.sin(4*a)+.13*power;
  sheet.rotation.z=.049*Math.sin(2*a);
  partyPrint(ctx,bunny,t,power);sheet.material.map.needsUpdate=true
 }
}

'use strict';
// Three original paper theatres. Large static prints are painted once.
// The moving paper pieces use their own small transparent textures.
function enamel(c,h,...colors){
 const fill=c.createLinearGradient(0,0,0,h);
 colors.forEach((color,i)=>fill.addColorStop(i/(colors.length-1),color));return fill
}
function stencil(c,d,fill,stroke,width=3){
 const p=new Path2D(d);
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
}
function towerInk(c,x,y,size,color){
 c.save();c.translate(x,y);c.scale(size,size);
 stencil(c,'M-126 0Q-41 -89 -24 -256L-9 -404H9L24 -256Q41 -89 126 0H74Q0 -124 -74 0ZM-11 -242L-38 -111H38L11 -242ZM-5 -251H5L0 -328Z',color);
 for(const [h,r] of [[-411,13],[-244,34],[-113,70],[-96,75]])panel(c,-r,h,2*r,11,3,color);
 panel(c,-2,-449,4,47,1,color);
 for(let i=0;i<5;i++){
  const k=12+i*5,j=-241+i*25;
  c.beginPath();c.moveTo(-k,j);c.lineTo(k+6,j+25);c.moveTo(k,j);c.lineTo(-k-6,j+25);c.strokeStyle=color;c.lineWidth=4;c.stroke()
 }
 ray(c,0,-417,27,.95);c.restore()
}
function rooftops(c,offset,y,mul,seed){
 const rand=random(seed);
 c.save();c.translate(offset,y);c.scale(mul,mul);
 for(let i=0;i<8;i++){
  const x=i*160,h=75+rand()*165;
  c.save();c.translate(x,-h);
  c.fillStyle=['#c8655f','#e69879','#9d5059','#e18669'][i%4];c.fillRect(0,0,161,710);
  panel(c,111,-86,14,49,0,'#75374a');panel(c,107,-91,22,7,0,'#56304a');
  stencil(c,'M-4 6L12 -57L143 -57L166 6Z','#45304b','#ed9470',4);
  for(let n=0;n<3;n++){
   panel(c,14+51*n,-35,24,34,5,'#dc816b');
   for(let k=-1;k<6;k++){
    const py=k===-1?-29:25+k*67;
    panel(c,13+n*51,py,25,k===-1?27:41,[11,11,0,0],rand()<.54?'#ffdb8d':'#55344c','#ffab83',3);
    panel(c,24+n*51,py,3,k===-1?27:41,1,'#9d5655')
   }
  }
  for(let n=0;n<5;n++){
   panel(c,0,56+67*n,160,4,0,'#622c43');panel(c,0,68+67*n,160,6,1,'#753749');
   for(let l=0;l<16;l++)panel(c,3+l*10,56+67*n,3,13,0,'#622c43')
  }
  c.restore()
 }
 c.restore()
}
function frostFir(c,x,y,h,ink){
 c.save();c.translate(x,y);c.scale(h/240,h/240);panel(c,-6,-83,12,84,0,'#342851');
 for(let i=0;i<5;i++){
  c.save();c.translate(0,-240+i*35);c.scale(.67+i*.16,1);
  stencil(c,'M0 0Q-17 39 -58 86L-28 80L-47 99L0 85L45 101L30 83L58 89Q20 39 0 0',ink);
  stencil(c,'M0 0Q-17 39 -58 86L-12 52L-9 63L9 42L39 73Z','#b8edfc');c.restore()
 }
 c.restore()
}
function stringLights(c,x,y,span,drop,num){
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+span/2,y+drop*2,x+span,y);
 c.strokeStyle='#6e303a';c.lineWidth=5;c.stroke();
 for(let i=0;i<num;i++){
  const f=(i+.5)/num,u=x+span*f,v=y+drop*4*f*(1-f);
  panel(c,u-4,v,8,21,1,'#5b2a37');discInk(c,u,v+24,11,ivory);ray(c,u,v+23,60,.83)
 }
}
function specialSky(c,w,h,id){
 const rng=random(id*97),paris=id===15,winter=id===16;
 const colors=paris?['#9e416d','#ff9472','#ffe094','#d54f57']:winter?['#131947','#164b78','#65f4df','#5466af']:['#521f57','#d1466a','#ff985f','#ffc067'];
 c.fillStyle=enamel(c,h,...colors);c.fillRect(0,0,w,h);
 if(winter){
  c.save();c.globalAlpha=.28;polarSilk(c,0);c.restore();
  discInk(c,858,192,80,'#fffbd9');ray(c,858,192,205,.48);
  for(let i=0;i<2;i++){
   c.save();c.translate(-i*115,480+i*100);
   for(let j=0;j<6;j++){
    c.save();c.translate(j*282,-rng()*180);
    stencil(c,'M-273 325L13 0L263 348Z',i?'#27447e':'#527fc0');
    stencil(c,'M-126 157L13 0L131 166L18 77L39 147L-9 82Z',i?'#65bcca':'#b3f1eb');c.restore()
   }c.restore()
  }
  for(let i=0;i<22;i++)frostFir(c,56*i,831,80+rng()*200,'#0d3654')
 }else if(paris){
  discInk(c,301,298,157,'#ffdd99');ray(c,301,298,223,.57);
  for(let j=0;j<10;j++)panel(c,rng()*w-65,178+rng()*294,rng()*185+45,5+rng()*12,12,'#ffe2a750');
  towerInk(c,277,657,1.18,'#672945');
  rooftops(c,-7,739,.92,89);
  stringLights(c,-7,58,1154,133,23)
 }else{
  for(let j=-17;j<=17;j++){
   c.beginPath();c.moveTo(570,667);c.lineTo(j*162,0);c.lineTo(j*162+72,0);c.fillStyle='#ffda8720';c.fill()
  }
  stringLights(c,-5,54,1150,205,24);
  for(let i=0;i<2;i++){
   c.save();if(i){c.translate(w,0);c.scale(-1,1)}
   stencil(c,'M-20 616Q130 550 165 382Q217 553 395 616V850H-20Z','#b6234d');
   stencil(c,'M0 596L165 382Q120 550 109 645ZM185 630L165 382L301 584Z','#ffe8ac');
   panel(c,161,301,7,89,2,foil);stencil(c,'M166 303L255 329L166 355Z','#e02a43',foil);
   for(let j=0;j<12;j++)discInk(c,31*j,600,13,ivory);c.restore()
  }
 }
 for(let i=0;i<104;i++){
  const x=rng()*w,y=rng()*518;
  if(i%7===0){star(c,x,y,7+rng()*12,ivory,4);ray(c,x,y,42,.3)}
  else discInk(c,x,y,1+2.7*rng(),'#fffce493')
 }
 varnish(c,w,h,.065)
}
function specialFrame(c,id){
 const winter=id===16;
 for(let j=0;j<2;j++){
  c.save();if(j){c.translate(1536,0);c.scale(-1,1)}
  if(winter){
   for(let i=0;i<4;i++)frostFir(c,93+i*69,1010,725-114*i,'#12566a');
   stencil(c,'M0 1000Q55 885 421 1004L440 1023H0Z','#ddf7ff')
  }else if(id===15){
   c.save();c.beginPath();c.rect(0,0,322,1024);c.clip();
   rooftops(c,6,j?803:859,1.26,62+j);c.restore()
  }else{
   stencil(c,'M5 0H469Q267 241 80 303Q199 381 113 663L254 1022H4Z','#8d1436','#ffcf76',8);
   stencil(c,'M19 0H349Q202 208 60 252Q126 518 58 667L138 1024H22Z','#d43647');
   stencil(c,'M42 0H231L42 163V0ZM40 357Q101 559 43 622Z','#f65f51');
   panel(c,24,632,119,75,15,brass,foil,9);
   for(let i=0;i<10;i++){let x=48+32*i,y=267-2.02*i*i-9*i;discInk(c,x,y,11,ivory);ray(c,x,y,42,.82)}
  }
  c.restore()
 }
 varnish(c,1536,1024,.069)
}
function specialWing(c,id,side){
 const rng=random(91+side);
 if(side>0){c.translate(400,0);c.scale(-1,1)}
 if(id===16){
  frostFir(c,116,441,side>0?328:423,'#0e495f');frostFir(c,239,430,245,'#122945');
  stencil(c,'M5 428Q111 346 393 437L385 449H21Z','#cdedff');
  for(let i=0;i<16;i++)ray(c,122+(.5-rng())*131,220+rng()*156,22,.8)
 }else if(id===15){
  c.translate(-64,0);
  panel(c,225,111,13,324,6,'#4c223c');panel(c,209,389,44,57,7,'#58223d');
  stencil(c,'M186 60L230 12L277 60L259 138H201Z','#ffdf8e','#542039',10);
  ray(c,230,89,94,.98);
  for(let j=0;j<2;j++)for(let i=0;i<87;i++){
   const x=117+80*j+(rng()-.5)*199,y=374+j*20+(rng()-.5)*132;
   if(y>425||x<86)continue;
   discInk(c,x,y,10+rng()*14,['#85223f','#ed4653','#d4536a','#ffaf98','#635051'][Math.floor(rng()*5)])
  }
 }else{
  for(const [x,y,r,col] of [[111,187,71,'#f24f41'],[203,109,72,side>0?'#f0a932':'#398d94'],[268,226,79,'#bf204b']]){
   c.beginPath();c.moveTo(213,446);c.quadraticCurveTo(x+28,362,x,y);c.strokeStyle=foil;c.lineWidth=3;c.stroke();
   discInk(c,x,y,r,col,foil,4,1.18,-.12);discInk(c,x-r*.45,y-r*.51,r*.146,'#fff2c5ab',null,1,2,.45);
   star(c,x,y,31,foil,5)
  }
  panel(c,158,388,111,57,8,'#c3354d',foil,6);panel(c,205,390,19,53,3,foil)
 }
}

function parisPhoto(c){
 panel(c,0,0,420,422,9,'#fff7df','#e5ba83',6);
 c.save();c.beginPath();c.rect(22,22,376,320);c.clip();
 c.fillStyle=enamel(c,342,'#754780','#ff916b','#ffdb88');c.fillRect(0,0,420,360);
 discInk(c,255,178,92,'#fff2af');towerInk(c,182,339,.69,'#3d2242');
 rooftops(c,3,360,.34,71);
 for(let i=0;i<5;i++)star(c,78+62*i,58+23*Math.cos(i*2.4),11,ivory,4);
 c.restore();
 stencil(c,'M210 401C192 385 166 375 183 358Q200 346 210 365Q221 346 238 358C254 374 227 391 210 401','#de2b46');
}
function cameraFace(c){
 panel(c,5,6,790,474,57,'#f9deb3','#5c1e34',9);
 panel(c,9,152,782,310,[0,0,53,53],'#b83247');
 panel(c,9,165,782,6,0,'#ff8756');panel(c,9,427,782,26,[0,0,48,48],'#8a1d38');
 for(let i=0;i<5;i++)panel(c,283+i*34,12,34,438,0,['#e03c3c','#ff7135','#ffc654','#1eaaa1','#275779'][i]);
 panel(c,54,34,166,92,18,'#77263b','#bf7c40',6);
 panel(c,66,46,142,69,11,ivory);
 for(let i=0;i<11;i++)panel(c,72+i*12,52,5,56,2,'#ffc575');
 panel(c,590,29,148,103,23,'#252137','#aa6330',6);
 panel(c,605,45,118,73,12,'#177489');stencil(c,'M612 47L708 47L620 109L614 105Z','#8ed8dc');
 for(let i=0;i<5;i++)panel(c,53,327+i*14,122,6,4,'#61142f');
 for(let i=0;i<3;i++)discInk(c,623+i*42,348,12,i===0?'#ffe090':'#621935',foil,3);
 for(const x of [29,770])discInk(c,x,189,7,foil);
 varnish(c,800,480,.084)
}
function lensInk(c,x,y,r){
 for(const [s,color] of [[1,'#462338'],[.96,foil],[.91,'#211a2b'],[.78,'#523948'],[.74,'#16182c'],[.65,'#498b9b'],[.6,'#211944'],[.49,'#0c1535'],[.22,'#070922']])discInk(c,x,y,s*r,color);
 for(let j=0;j<48;j++){
  const a=j*PI/24;
  discInk(c,x+r*.845*Math.cos(a),y+r*.845*Math.sin(a),r*.014,'#bd9e8a')
 }
 discInk(c,x-.28*r,y-.32*r,.195*r,'#a4f7fd9d',null,1,.59,-.67);
 discInk(c,x+.32*r,y+.34*r,.084*r,'#ffd6b994');discInk(c,x-.17*r,y-.19*r,.077*r,'white')
}
function instantCamera(g,k){
 const {group,cyl,panel3,box}=k;
 const shell=group(g,0,.09,0);
 // Extruded round shoulders avoid hard corners around the leather print.
 const form=new k.T.Shape();
 form.moveTo(-1.4,0);form.lineTo(1.4,0);form.quadraticCurveTo(1.6,0,1.6,.2);
 form.lineTo(1.6,1.72);form.quadraticCurveTo(1.6,1.92,1.4,1.92);
 form.lineTo(-1.4,1.92);form.quadraticCurveTo(-1.6,1.92,-1.6,1.72);
 form.lineTo(-1.6,.2);form.quadraticCurveTo(-1.6,0,-1.4,0);
 k.obj(shell,new k.T.ExtrudeGeometry(form,{depth:.82,bevelSize:.035,bevelThickness:.04,bevelSegments:3}),'#83203b',0,0,-.41);
 panel3(shell,surface(800,480,cameraFace),0,.96,.455,3.25,1.95);
 const lens=group(shell,-.089,.83,.456);
 const ring=(o,x,y,z,r,d,col)=>{
  const tube=cyl(o,col,x,y,z,r,d);tube.rotation.x=PI/2;return tube
 };
 ring(lens,0,0,.078,.796,.155,'gold');ring(lens,0,0,.15,.73,.24,navy);
 const focus=group(lens);
 ring(focus,0,0,.305,.684,.268,'#363045');ring(focus,0,0,.436,.68,.06,'gold');
 panel3(focus,surface(384,384,c=>lensInk(c,192,192,191)),0,0,.47,1.38,1.38);
 ring(shell,-1.11,.963,.49,.213,.084,'gold');ring(shell,-1.11,.963,.564,.176,.108,'#ff6436');
 cyl(shell,'gold',1.25,2.015,0,.204,.14);cyl(shell,'#e33048',1.25,2.098,0,.156,.045);
 box(shell,navy,-.037,1.985,.012,2.01,.086,.253);
 const photo=panel3(shell,surface(420,422,parisPhoto),-.05,2.75,0,1.85,1.86);
 photo.name='souvenir';
 const lamp=k.shine(shell,-1.09,1.604,.58,2.33);
 const glint=k.shine(focus,-.23,.22,.51,.54);
 return(t,u,power)=>{
  const a=t*PI/3,cycle=.5+.5*Math.cos(a-.48);
  const rise=cue(cycle,.04,.78);
  photo.position.y=1.13+1.67*(rise+(1-rise)*power);
  photo.rotation.z=.08*Math.sin(a)*rise;
  focus.position.z=.046+.077*Math.sin(2*a)+.134*power;
  shell.rotation.y=.11*Math.sin(a);
  lamp.material.opacity=u*(.13+power+.84*Math.exp(-39*(cycle-.24)**2));
  glint.material.opacity=.46+.26*Math.sin(3*a);
  glint.position.x=-.202+.108*Math.cos(2*a)
 }
}
function polarSilk(c,phase){
 c.save();
 for(let i=0;i<2;i++){
  for(let x=0;x<1140;x+=4){
   const y=237+i*65+68*Math.sin(x*.008+phase+2*i)+39*Math.cos(x*.017-phase);
   const h=154+32*Math.sin(x*.043+phase*3)+17*Math.cos(x*.19);
   const col=i===0?'#46fada':'#8b95ff',g=c.createLinearGradient(0,y-h,0,y+32);
   g.addColorStop(0,col+'00');g.addColorStop(.83,col+'bb');g.addColorStop(1,col+'00');
   c.fillStyle=g;c.fillRect(x,y-h,4,h+33)
  }
 }
 c.restore()
}
function penguinInk(c,x,y,s,flip){
 c.save();c.translate(x,y);c.scale(flip?-s:s,s);
 const ink='#122453',cream='#fff6df',red=flip?'#f45b42':'#19b5aa';
 discInk(c,0,2,71,ink,null,1,1.26);
 for(const side of [-1,1])discInk(c,33*side,81,26,'#ffb03a',ink,4,.39);
 discInk(c,3,12,57,cream,null,1,1.22);discInk(c,-64,28,18,ink,null,0,2.3,.38);
 discInk(c,0,-67,72,ink);discInk(c,-10,-60,41,cream);discInk(c,33,-62,39,cream);
 for(const n of [-4,45]){
  discInk(c,n,-64,8,ink);discInk(c,n+2,-67,2.7,ivory);discInk(c,n,-47,10,'#ff9b88',null,0,.61)
 }
 stencil(c,'M7 -49L20 -58L36 -51L21 -38Z','#ff9824');
 panel(c,-66,-17,133,29,11,red,ink,4);panel(c,-42,-10,27,66,10,red,ink,4);
 for(let j=0;j<2;j++)panel(c,-40,22+j*12,23,6,1,ivory);
 c.rotate(-.13);discInk(c,8,-103,62,red,ink,4,.72);
 panel(c,-64,-115,141,23,11,cream,ink,4);discInk(c,8,-155,18,cream,ink,4);c.restore()
}
function polarHeart(c){
 stencil(c,'M326 237C305 205 264 191 285 165Q301 148 326 179Q346 148 367 165C391 191 349 209 326 237','#f34153',ivory,5)
}
function winterPrint(c,cast=true){
 c.save();discInk(c,320,320,310,'#153b71',ivory,8);c.clip();
 c.fillStyle=enamel(c,580,'#0d1d4e','#177a96','#dffcf0');c.fillRect(0,0,640,640);
 c.save();c.scale(.63,.85);polarSilk(c,1.61);c.restore();
 discInk(c,389,105,45,'#fffbd7');ray(c,389,105,132,.64);
 for(let i=0;i<7;i++)frostFir(c,23+i*102,433,i%2?336:222,'#175375');
 discInk(c,320,535,420,'#ecffff',null,0,.32);
 discInk(c,330,468,201,'#a0d4f2',null,0,.17);
 if(cast){
  penguinInk(c,231,360,1.21,false);penguinInk(c,416,376,1,true);polarHeart(c)
 }
 c.restore()
}
function snowDome(g,k){
 const {T,cyl,group,torus}=k;
 const snow=group(g,0,2.055,0);
 const ink=surface(640,640,c=>winterPrint(c,false));
 k.panel3(snow,ink,0,0,0,3.22,3.22);
 // Hinges at the feet let the penguins lean in while staying on the ice.
 const pair=[0,1].map(i=>{
  const scale=i?1:1.21;
  const feet=group(snow,i?.483:-.46,-.76,.037+i*.013);
  const body=surface(208,304,c=>penguinInk(c,104,190,1,!!i));
  const actor=k.panel3(feet,body,0,.66*scale,0,1.04*scale,1.52*scale,false);
  actor.name='penguin-'+i;
  actor.receiveShadow=false;
  return feet
 });
 const love=surface(128,120,c=>{c.translate(-262,-134);polarHeart(c)});
 const heart=k.panel3(snow,love,.026,.67,.07,.64,.6,false);
 heart.name='polar-heart';heart.receiveShadow=false;
 const glass=new T.MeshPhongMaterial({color:0xbbf7ff,transparent:true,opacity:.125,specular:0xffffff,shininess:28,depthWrite:false});
 k.obj(snow,new T.SphereGeometry(1.595,44,30),glass,0,0,0,false);
 const light=surface(512,512,c=>{
  discInk(c,256,256,251,null,'#d7ffffb3',5);
  for(const [a,b,r,width] of [[3.39,4.33,222,19],[2.18,2.64,231,7],[-1.14,-.77,228,10],[-.65,-.44,228,6]]){
   c.beginPath();c.arc(256,256,r,a,b);c.lineWidth=width;c.strokeStyle='#ffffffb0';c.lineCap='round';c.stroke()
  }
 });
 const gloss=new T.MeshBasicMaterial({map:k.texture(light),transparent:true,depthWrite:false});
 const cover=k.panel3(snow,gloss,0,0,.28,3.14,3.14,false);
 const spark=k.shine(snow,-.851,.99,.947,1.11);
 const rng=random(803),flakes=[];
 for(let i=0;i<54;i++){
  const x=rng()*2.84-1.42,h=Math.sqrt(2.2-x*x);
  const s=.012+rng()*.027;
  flakes.push({x,h,s,seed:rng(),layer:rng(),rate:2+i%3})
 }
 const flakesMesh=k.batch(snow,k.pearl,new T.MeshBasicMaterial({color:0xe5ffff}),flakes.map(({s})=>[0,0,0,s]),false);
 const stamp=new T.Object3D();
 cyl(g,'gold',0,.103,0,1.322,.17,1.215);cyl(g,'#15224b',0,.326,0,1.22,.33,1.114);
 cyl(g,'gold',0,.52,0,1.218,.101);torus(g,ivory,0,.58,0,1.155,.032);
 k.bulbs(g,Array.from({length:23},(_,i)=>[1.179*Math.cos(2*PI*i/23),.324,1.179*Math.sin(2*PI*i/23)]),.044);
 return(t,u,power)=>{
  const a=PI*t/6;
  cover.rotation.z=.11*Math.sin(a);
  spark.material.opacity=.61+.25*Math.sin(4*a)+.23*power;
  snow.rotation.y=.083*Math.sin(a)+.046*power;
  const lean=(.5+.5*Math.cos(2*a))**3;
  pair.forEach((pivot,i)=>{
   const nod=Math.sin(4*a+i*1.1);
   pivot.rotation.z=(i?1:-1)*(.068*lean+.037*nod);
   pivot.position.y=-.76+(.032+.104*power)*(.5+.5*nod)**3;
   pivot.scale.y=1+.024*Math.sin(4*a+i*1.1+.91)
  });
  const pulse=.94+.14*lean+.13*power+.07*Math.cos(8*a);
  heart.position.y=.699+.103*lean+.111*power;
  heart.scale.set(.64*pulse,.60*pulse,1);
  flakes.forEach(({x,h,s,seed,layer,rate},i)=>{
   const f=(seed+t*rate/12)%1,lim=4*f*(1-f);
   const depth=Math.sqrt(lim)*h;
   const angle=PI*(2*layer-1)*(.23+.28*power)+.22*Math.sin(3*a+seed*9);
   stamp.position.set(x*Math.cos(angle)+depth*Math.sin(angle),h*(1-2*f),.085+Math.max(.04,(depth*Math.cos(angle)-x*Math.sin(angle))*.48));
   stamp.scale.setScalar(s*Math.min(1,lim*4));stamp.updateMatrix();flakesMesh.setMatrixAt(i,stamp.matrix)
  });
  flakesMesh.instanceMatrix.needsUpdate=true
 }
}

function fairHorse(c,blue){
 const ink='#612140',cream='#fff0ca',mane=blue?'#008488':'#da3446';
 c.lineJoin=c.lineCap='round';
 const shape=(d,col,outline=ink)=>stencil(c,d,col,outline,6);
 shape('M87 115Q47 81 30 124Q24 166 7 177Q34 192 57 166L79 130Z',mane);
 shape('M74 145Q62 184 37 193L50 246H71L62 204Q113 181 113 148M180 137Q210 183 277 156L278 206H299L307 135Q288 133 226 127Z','#eeb888');
 shape('M183 99Q174 35 244 22L239 59L207 132Z',mane);
 shape('M72 112Q91 86 148 103Q184 115 191 84Q195 37 241 34L246 10L261 39L297 76Q314 85 293 104L246 89Q261 151 208 164Q185 169 144 167L125 187L148 221L132 235L88 193L96 170Q53 146 72 112Z',cream);
 shape('M242 41Q202 66 212 106L188 121L189 89L172 99L179 78Q178 49 201 39L195 27L222 29L218 13Z',mane);
 shape('M189 148L224 174L251 217L235 227L196 192L157 166',cream);
 shape('M114 101L178 106L167 150L131 138Z',mane,'#f29b3b');
 panel(c,110,93,69,17,7,'#6a203d',foil,4);star(c,147,123,13,foil);
 shape('M275 56L254 90M245 82Q215 130 181 91',null,mane);
 discInk(c,254,57,6,ink);discInk(c,292,86,4,ink);
 discInk(c,218,119,11,'#fd9339',foil,4)
}
function canopyPrint(c,w,h){
 for(let i=0;i<20;i++){
  const x=i*w/20,d=w/20;
  c.fillStyle=i%2?'#d62043':'#fff0c7';c.fillRect(x,0,d+1,h);
  c.fillStyle=i%2?'#9d1634':'#ecb46c';c.fillRect(x,0,d*.17,h);
  if(i%2)star(c,x+d*.56,h*.66,d*.29,foil)
 }
 panel(c,0,0,w,24,0,'#e29241');panel(c,0,h-14,w,14,0,'#ffcd70')
}
function fairRide(g,k){
 const {cyl,group,torus,bulbs}=k;
 const wheel=group(g);
 const ring=(r,y,n)=>bulbs(wheel,Array.from({length:n},(_,i)=>[r*Math.cos(i*2*PI/n),y,r*Math.sin(i*2*PI/n)]),.045);
 cyl(wheel,'#8a1733',0,.166,0,1.72,.28,1.621);
 torus(wheel,'gold',0,.069,0,1.72,.061);
 cyl(wheel,'gold',0,.362,0,1.721,.115,1.653);ring(1.682,.218,32);
 cyl(g,'#9f2545',0,1.54,0,.281,2.44);
 for(const y of [.56,1.16,1.94,2.42])torus(g,'gold',0,y,0,.288,.047);
 cyl(wheel,'#ae1742',0,2.538,0,1.84,.29);
 for(const y of [2.392,2.691])torus(wheel,'gold',0,y,0,1.843,.046);
 ring(1.855,2.535,36);
 cyl(wheel,surface(1024,180,canopyPrint),0,3.094,0,1.896,.804,.123,80);
 cyl(wheel,'gold',0,3.568,0,.059,.44);
 k.starSolid(g,0,3.878,0,.23);
 const sheets=[false,true].map(blue=>surface(324,262,c=>fairHorse(c,blue)));
 const riders=[];
 for(let i=0;i<6;i++){
  const angle=i*PI/3,pivot=group(wheel,Math.sin(angle)*1.254,0,Math.cos(angle)*1.254);
  pivot.rotation.y=angle;
  cyl(pivot,'gold',0,1.424,0,.032,2.021,.032,10);
  const rider=k.panel3(pivot,sheets[i%2],0,1.22,.075,1.385,1.12);
  rider.name='pony'+i;riders.push(rider)
 }
 return(t,u,power)=>{
  const a=PI*t/6;
  wheel.rotation.y=a;
  riders.forEach((o,i)=>{
   o.position.y=1.345+(.258+.071*power)*Math.sin(4*a+i*PI/3);
   o.rotation.z=.12*Math.cos(4*a+i*PI/3)
  })
 }
}
function specialBadge(c,id){
 if(id===15){
  c.drawImage(surface(420,422,parisPhoto),-103,-390,206,208);
  c.drawImage(surface(800,480,cameraFace),-182,-231,364,219);lensInk(c,-5,-106,85)
 }else if(id===16){
  c.drawImage(surface(640,640,winterPrint),-177,-395,354,354);
  panel(c,-125,-63,250,55,9,'#172d62',foil,7);
  for(let i=-3;i<=3;i++)star(c,i*34,-35,14,foil)
 }else{
  star(c,0,-362,34,foil);stencil(c,'M-186 -241L0 -340L186 -241Z','#e03342',foil,8);
  for(let j=-2;j<=2;j++){
   c.beginPath();c.moveTo(0,-340);c.lineTo(j*72-25,-241);c.lineTo(j*72+9,-241);c.fillStyle=ivory;c.fill();
   panel(c,j*72-3,-245,6,220,2,foil)
  }
  for(let i=0;i<2;i++)c.drawImage(surface(324,262,ctx=>fairHorse(ctx,i===1)),-183+i*174,-224+i*47,182,147);
  for(const y of [-245,-35])panel(c,-177,y,354,28,8,'#a91c37',foil,6)
 }
}
Object.assign(makers,{instant:instantCamera,aurora:snowDome,carousel:fairRide});

// A single transparent layer with a periodic drift. The moon, mountains
// and stars on the back remain fixed as the lights pass in front.
function auroraLights(back,k){
 const {T}=k;
 const sky=surface(1140,525,c=>polarSilk(c,1.62));
 const material=new T.MeshBasicMaterial({map:k.texture(sky),transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 const phase={value:0};
 material.onBeforeCompile=shader=>{
  shader.uniforms.silkTime=phase;
  shader.fragmentShader='uniform float silkTime;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   vec2 st=vMapUv;
   float x=st.x;
   st.x+=.097*sin(silkTime+st.y)+.02*sin(20.*x-2.*silkTime);
   st.y+=.073*sin(12.*x+silkTime)+.024*sin(23.*x-2.*silkTime);
   vec4 silk=texture2D(map,st);
   silk.a*=smoothstep(0.,.10,min(vMapUv.y,1.-vMapUv.y))*(.82+.18*sin(x*17.+silkTime));
   diffuseColor*=silk;
  `)
 };
 const panelLight=k.panel3(back,material,0,3.89,.037,7.115,3.48,false);
 panelLight.name='polar-lights';
 return(t,u,power)=>{
  phase.value=t*PI/6;material.opacity=(.67+.19*Math.cos(phase.value*2)+.14*power)*u
 }
}

'use strict';
// Jointed cut paper. Each polygon is its own rigid piece on a brass pivot.
// Coordinates are drawing units on the original vertical print, with y down.
function paperJoint(k,parent,source,width,height,contour,ax,ay,z,unit,originX=0,originY=0){
 const joint=k.group(parent,(ax-originX)*unit,(originY-ay)*unit,z);
 const xs=contour.filter((_,i)=>!(i%2)),ys=contour.filter((_,i)=>i%2);
 const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
 const ink=surface(w*2,h*2,c=>{
  c.scale(2,2);c.translate(-x,-y);c.beginPath();
  for(let j=0;j<contour.length;j+=2)c.lineTo(contour[j],contour[j+1]);
  c.closePath();c.clip();c.drawImage(source,0,0,width,height)
 });
 const print=k.panel3(joint,ink,(x+w/2-ax)*unit,(ay-y-h/2)*unit,0,w*unit,h*unit);
 print.receiveShadow=false;
 return joint
}
// Draw each pose from the skeleton in a single pass. All extremities have
// room to cross the rail. No cropped pieces from the old balcony print.
function drawBoxActor(c,owl,p){
 const w=c.canvas.width;
 c.clearRect(0,0,w,w);c.save();c.scale(w/256,w/256);c.translate(128,205);
 const edge='#50231d',cream='#fff4cf',dark='#2e1820',sun='#ffcf58';
 function grad(y0,y1,...stops){
  const g=c.createLinearGradient(0,y0,0,y1);
  stops.forEach((col,i)=>g.addColorStop(i/(stops.length-1),col));return g
 }
 function paint(color,line=edge,width=1.45){
  if(color){c.fillStyle=color;c.fill()}
  if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}
 }
 function oval(x,y,rx,ry,color,line,width,angle=0){
  c.beginPath();c.ellipse(x,y,rx,ry,angle,0,2*PI);paint(color,line,width)
 }
 function line(points,color,size){
  c.beginPath();c.moveTo(...points[0]);
  if(points.length===2)c.lineTo(...points[1]);
  else c.quadraticCurveTo(...points[1],...points[2]);
  paint(null,color,size)
 }
 function shape(color,points,stroke=edge,width=1.3){
  c.beginPath();c.moveTo(...points[0]);
  for(const pt of points.slice(1)){
   if(pt.length===2)c.lineTo(...pt);
   else if(pt.length===4)c.quadraticCurveTo(...pt);
   else c.bezierCurveTo(...pt)
  }
  c.closePath();paint(color,stroke,width)
 }
 function eye(x,y,r){
  if(p.blink>.8){
   line([[x-r,y],[x,y+r*.69],[x+r,y]],dark,2.9);return
  }
  c.save();c.translate(x,y);c.scale(1,1-.85*p.blink);
  oval(0,0,r,r*1.14,'#311b23','#633128',.9);
  oval(-r*.24,-r*.4,r*.297,r*.29,'#fffef2',null);
  oval(r*.42,r*.32,r*.125,r*.124,cream,null);c.restore()
 }
 c.lineCap=c.lineJoin='round';
 const raise=owl?p.hat/.42:p.arm/1.47,sign=owl?1:-1;
 const shift=6*Math.max(0,Math.sin((owl?p.owl:p.mouse)*PI)-.00001)+4*raise-5*p.bow;
 const shoulder=-25-shift;
 // The lower jacket disappears into the recess. Both sleeves are in front.
 const jacket=owl?grad(-39,4,'#133457','#256383','#0c2841'):grad(-38,3,'#891733','#dd3344','#670d27');
 shape(jacket,[[-32,0],[-33,shoulder+4,-24,shoulder-6,-12,shoulder-7],[12,shoulder-7],[26,shoulder-6,32,shoulder+2,32,0]],'#40141e',1.8);
 shape(cream,[[-16,shoulder-4],[0,-2],[16,shoulder-4]],'#c5874a',.86);
 for(const x of [-15,15])for(const y of [-12,-5])oval(x,y,1.7,1.7,sun,null);
 c.save();c.translate(0,shoulder-36);c.rotate(sign*(.108*p.look-.123*raise-.105*p.bow));
 if(owl){
  const feathers=grad(-34,35,'#e5a651','#b36430','#633122');
  shape(feathers,[[-42,-33],[-22,-30,0,-33],[14,-29,43,-35],[38,-21],[59,13,29,33,0,32],[-29,33,-54,9,-39,-20]],edge,1.8);
  for(const side of [-1,1]){
   const x=side*17;
   oval(x,1,22.3,23.8,grad(-22,27,'#ffe2a0','#fff3cc','#eeb667'),'#794221',1.2);
   oval(x,0,14.4,15.8,'#e19b28','#7e3016',1.4);
   oval(x,0,12.4,13.7,'#ffcf56','#ffeb98',1);
   eye(x+p.look*3,0,9.95);
   for(let j=0;j<3;j++)line([[side*(17+j*5),19],[side*(17+j*5),21]],'#c2603c',1.8)
  }
  shape('#ffa632',[[-6,9],[0,5,6,9],[0,19]],'#8a3a21',1.2);
  // The hat has a complete crown, ribbon, underside and curved brim.
  c.save();c.translate(-6-15*raise,-29-32*raise);c.rotate(-.173-.31*raise);
  oval(0,0,41,6.5,'#2c1c25','#ffcc6d',1.9);
  shape(grad(-38,0,'#563751','#141427','#292337'),[[-26,-1],[-32,-36],[0,-43,32,-36],[26,-1],[0,4,-26,-1]],'#1b111b',1.5);
  oval(0,-36,32,4,'#392433','#e2a453',1.1);
  shape('#c82b31',[[-28,-12],[0,-8,28,-12],[27,-4],[0,0,-27,-4]],'#ee9945',1);
  line([[-23,-31],[-20,-17]],'#756073',3);
  star(c,17,-8,6,sun);c.restore()
 }else{
  const fur=grad(-37,31,'#efd9bc','#b79883','#926555');
  for(const d of [-1,1]){
   c.save();c.translate(d*34,-22);c.rotate(d*(.2+raise*.23));
   oval(0,0,23,23.8,fur,'#603c39',1.7);
   oval(0,0,16.2,16.9,grad(-16,16,'#ee8d8a','#ffc6ac'),'#af7161',1.6);
   c.restore()
  }
  oval(0,0,37,32.7,fur,'#74463a',1.6);
  for(const d of [-1,1]){
   oval(d*19,10,18,13.5,'#e2bda0',null);
   oval(d*24,10,7.5,4.6,'#f28979',null);
   eye(d*15-p.look*2.2,-2,6.1);
   line([[d*20,-14],[d*16,-17],[d*11,-14]],'#774734',1.7);
   for(let j=-1;j<=1;j++)line([[d*21,12+j*3],[d*34,13+j*6],[d*48,14+j*8]],'#ffe7bd',1.1)
  }
  oval(0,17,20,12,'#fff0d1',null);
  shape('#752229',[[-9,15],[0,20,9,15],[4,27,-6,27,-9,15]],edge,.85);
  oval(0,22,3.4,1.9,'#ff927d',null);
  oval(0,8,6.7,5.3,'#5e2d31');
  oval(-1.8,6.5,2.5,1.2,'#ffcfbd',null)
 }
 c.restore();
 c.save();c.translate(0,shoulder-2);
 const silk=owl?'#cb2b32':'#193259';
 for(const d of [-1,1]){
  shape(silk,[[0,0],[d*19,-14,d*20,-7],[d*23,11,d*13,7],[0,1]],'#511324',1);
  line([[d*3,0],[d*12,1]],owl?'#fb6842':'#2f6087',1.4)
 }
 oval(0,.5,5.1,5.1,silk,'#feb357',1);c.restore();
 // Round joins keep shoulder, sleeve, cuff and paw connected through the arc.
 for(const d of [-1,1]){
  const u=d===(owl?-1:1)?raise:0;
  c.save();c.scale(d,1);
  if(owl){
   c.translate(25,shoulder+6);
   c.rotate(-1.61*u);
   const wing=grad(-9,28,'#e19e4c','#b66731','#824124');
   shape(wing,[[-7,4],[-11,-12,10,-19,24,6],[30,17,38,23],[32,31,24,25],[25,32,15,28],[10,34,3,26],[-4,14,-7,4]],'#61311c',1.65);
   for(let j=0;j<3;j++)line([[3+j*5,9-j*3],[7+j*6,21-j*2],[12+j*8,27-j*2]],'#efb667',1.9)
  }else{
   const x=29+u*46,y=1-64*u;
   const elbow=[48+23*u,shoulder+12+16*(1-u)];
   const sleeve=[[23,shoulder+1],elbow,[x,y]];
   line(sleeve,'#521725',18);line(sleeve,'#ba2535',15);
   line([[23,shoulder-3],[elbow[0]+1,elbow[1]-3],[x,y-2]],'#e1413c',5);
   const a=Math.atan2(y-elbow[1],x-elbow[0]);
   c.translate(x,y);
   if(d>0&&p.arm>0){
    c.save();c.rotate(.41-.17*u);
    const length=45*cue(p.arm,0,.42);
    line([[0,0],[0,-length]],'#a76624',4);line([[0,0],[0,-length]],'#ffe07c',2.5);
    c.translate(0,-length);c.rotate(-u*1.61);
    const starSize=15*cue(p.arm,.1,.5);
    if(starSize>.01){star(c,0,0,starSize,'#f88b26');star(c,0,-1,starSize*.81,'#ffea72');star(c,0,-1,starSize*.47,cream)}
    c.restore()
   }
   c.rotate(a);
   oval(-8,0,4,10,cream,'#dba065',1);
   oval(.8,0,9.8,10,'#f0bd95','#75432d',1.2);
   for(let j=-1;j<=1;j++)oval(6,j*5,6,3.28,'#ffd4ac','#a96448',.88);
   oval(-.2,6,4.8,5.2,'#f8c09d','#a96448',.94)
  }
  c.restore()
 }
 c.restore();varnish(c,w,w,.085)
}
function boxSeats(k,lodge,side){
 const owl=side<0;
 // Centre the insert inside the inner edge of the gilt arch. Its backing
 // replaces the entire old printed recess, including the original hands.
 const podium=k.group(lodge,side*.596,2.598,.019);
 const velvet=surface(200,220,(c,w,h)=>{
  const g=c.createRadialGradient(100,120,2,100,120,134);
  g.addColorStop(0,'#5c1c26');g.addColorStop(.74,'#260918');g.addColorStop(1,'#140714');
  c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<13;i++){c.fillStyle='#861b291b';c.fillRect(i*16,0,6,h)}
  for(let d of [-1,1]){
   c.save();c.translate(100,0);c.scale(d,1);c.beginPath();c.moveTo(0,0);c.lineTo(100,0);c.lineTo(100,90);c.quadraticCurveTo(54,88,0,0);
   c.fillStyle='#a62124';c.fill();c.strokeStyle='#eda951';c.lineWidth=5;c.stroke();c.restore()
  }
 });
 k.panel3(podium,velvet,0,.4,0,1.035,.916,false);
 k.box(podium,'#7e411c',0,-.052,.036,1.182,.108,.052);
 k.box(podium,'gold',0,-.02,.078,1.195,.074,.053);
 const ink=surface(384,384,()=>{}),c=ink.getContext('2d');
 const mat=new k.T.MeshBasicMaterial({map:k.texture(ink),alphaTest:.4,side:k.T.DoubleSide});
 mat.map.generateMipmaps=true;mat.map.minFilter=k.T.LinearMipmapLinearFilter;
 const size=2.52;
 const actor=k.panel3(podium,mat,0,(205-128)*size/256,.17,size,size,false);
 actor.name=owl?'owl':'mouse';
 let previous='';
 return pose=>{
  const key=Object.values(pose).map(v=>Math.round(v*200)).join(',');
  if(previous===key)return;
  previous=key;drawBoxActor(c,owl,pose);mat.map.needsUpdate=true;
  actor.userData.lift=owl?pose.hat:pose.arm
 }
}
// The gift, daisies and stitched heart stay on their original illustration.
// Joints sit inside the printed silhouette. Overlap at each pivot hides seams.
function makeGuest(n,parent,k,height,side,hero,im){
 const sheet=k.group(parent);
 const [W,H]=({5:[302,319],6:[275,340],13:[269,325],16:[239,325]})[n];
 const torso=k.group(sheet);
 const part=(points,ax,ay,z=0)=>{
  const piece=paperJoint(k,torso,im,W,H,points,ax,ay,z,height/H,W/2,H);
  piece.name='articulated-print';return piece
 };
 let pivot,ear;
 if(n===6){
  k.ball(torso,'#a76639',-.236*height,.316*height,-.026,.091*height,.098*height,.017);
  // Bear lifts one paw away from the present.
  part([0,0,275,0,275,340,0,340,0,253,47,256,64,248,61,217,44,204,0,202],142,309);
  pivot=part([17,202,56,203,84,218,97,239,83,259,54,267,19,255],78,225,.032)
 }else if(n===5){
  k.ball(torso,'#c46020',.115*height,.277*height,-.056,.102*height,.15*height,.018);
  pivot=part([168,238,188,190,222,145,244,95,302,95,302,319,154,319],170,275,-.035);
  part([0,0,302,0,302,98,221,147,183,164,188,222,205,252,202,293,169,319,0,319],115,309);
 }else if(n===13){
  part([0,0,269,0,269,127,222,127,202,178,223,222,269,212,269,325,0,325],143,301);
  pivot=part([197,188,214,161,231,130,269,135,269,183,228,193,211,203],205,190,.024)
 }else{
  part([0,0,106,0,120,76,151,94,219,97,239,113,239,325,0,325],121,295);
  ear=part([114,84,129,0,199,0,194,65,181,94,144,86],150,80,-.014);
  pivot=part([171,193,201,173,217,180,218,213,196,231,171,217],185,205,.033)
 }
 const pin=k.group(parent,0,.032,-.075);
 k.box(pin,'#c48b41',0,0,0,.51,.061,.269);
 k.box(pin,'#ffdaa0',0,.052,.061,.414,.066,.056);
 const shift=side<0?.2:hero?.42:0;
 return t=>{
  const v=t+shift,act=cue(v,2.23,2.92)*(1-cue(v,5.39,6.56));
  const beat=act*Math.sin(v*5.34+.36),lift=act*(.55+.45*Math.cos(v*8.8));
  const bow=cue(v,5.43,5.9)*(1-cue(v,5.94,6.5));
  sheet.rotation.x=.19*bow;
  sheet.rotation.z=.088*beat-(side||1)*.082*bow;
  torso.position.y=height*.018*lift;
  if(n===6){
   pivot.rotation.z=-act*(1.11+.64*Math.cos(v*9.25));pivot.position.x=height*(78-W/2)/H-act*height*.049
  }else if(n===5){
   pivot.rotation.z=-.39*lift;torso.rotation.y=-.154*beat
  }else if(n===13)pivot.rotation.z=.94*lift;
  else {ear.rotation.z=-.46*lift;pivot.rotation.z=.21*beat}
 }
}

'use strict';
// Art for the two hinged leaves. The dark side of each building faces away
// from the low sun. A second print lines up with the windows for the evening light.
function coastPrint(c,left,lights){
 const randomLeaf=random(left?407:172);
 const ink=(color,path)=>{c.fillStyle=color;c.fill(new Path2D(path))};
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const line=(color,width,path)=>{
  c.strokeStyle=color;c.lineWidth=width;c.stroke(new Path2D(path))
 };
 const honey='#ffe595',deep='#183954',salmon='#d4553d';
 c.lineJoin=c.lineCap='round';
 function cypress(x,base,h){
  c.save();c.translate(x,base);c.scale(h/170,h/170);
  ink('#10374a','M-4 0L-4 -21Q-23 -22 -20 -62 Q-18 -117 2 -170 Q17 -121 20 -77 Q26 -22 4 -20L4 0Z');
  ink('#246360','M-8 -28Q-30 -60 2 -170L0 -100L7 -81L-2 -84L3 -49Z');
  ink('#9eaf62','M-17 -62Q-16 -120 2 -170L-10 -105L-5 -111Z');c.restore()
 }
 function flowers(x,y,w){
  for(let j=0;j<w*.61;j++){
   const a=randomLeaf(),b=randomLeaf(),r=4+randomLeaf()*8;
   discInk(c,x+a*w,y+Math.sin(a*14)*9+b*22,r,j<w*.25?'#24554e':['#c12459','#f65c62','#ffa678','#d93666'][j%4])
  }
 }
 function pane(x,y,w,h,lit){
  rect(x,y,w,h,lit?honey:deep);
  if(lit){
   rect(x+2,y+2,w-4,h-4,'#ffaf44');
   lights.fillStyle='#fff2b4';lights.fillRect(x,y,w,h);
   ray(lights,x+w/2,y+h/2,Math.max(w,h)*1.55,.82)
  }
  rect(x+w*.44,y,2,h,'#723e39');rect(x,y+h*.4,w,2,'#723e39')
 }
 function house(x,y,w,h,wall,roof,rows=2){
  c.save();c.translate(x,y);lights.save();lights.translate(x,y);
  rect(0,0,w,h,wall);
  rect(w*.69,0,w*.31,h,'#67303c66');
  rect(w*.78,-34,11,29,'#fbcca0');rect(w*.76,-35,15,5,roof);
  ink(roof,'M-6 2L13 -23H'+(w-17)+'L'+(w+6)+' 2Z');
  ink('#682d39a8','M'+(w*.66)+' 2L'+(w-17)+' -23L'+(w+6)+' 2Z');
  rect(-4,0,w+9,5,'#883749');rect(-3,-3,w*.69+3,3,'#ffc86e');
  for(let j=0;j<rows;j++){
   const lane=15+j*46;
   for(let i=0;i<2;i++){
    const xx=w*(.12+i*.3);
    pane(xx,lane,13,23,(i+j+Math.floor(x/26))%3!==1);
    rect(xx-5,lane+24,23,4,'#fff1c4');
    rect(xx-6,lane,4,23,'#12647a');rect(xx+15,lane,4,23,'#12647a')
   }
   rect(w*.8,lane,9,20,'#552d42')
  }
  c.restore();lights.restore()
 }
 if(left){
  // An umbrella pine arches over a sea cave. Save the opening as real cut paper.
  cypress(108,302,192);cypress(379,393,160);cypress(425,386,121);
  ink('#4d3540','M128 306Q179 231 130 154L80 124L146 142L159 170Q161 122 217 88Q182 139 176 171Q216 146 268 146Q204 163 179 200Q193 254 166 302Z');
  ink('#b36545','M156 286Q184 228 166 177L181 157L176 183L225 153L178 203L168 273Z');
  for(const [x,y,w,h]of [[115,95,88,43],[226,74,104,54],[300,126,74,33],[60,135,46,24]]){
   discInk(c,x,y,w,'#0e424d',null,0,h/w);
   for(let i=0;i<13;i++){
    const a=i/12*PI,px=x+Math.cos(a)*w*.79,py=y-Math.sin(a)*h*.70;
    const r=w*(.22+.136*randomLeaf());
    discInk(c,px,py,r,'#1e6157',null,0,.65);
    discInk(c,px+3,py-7,r*.89,i%4===1?'#649150':'#36775a',null,0,.49);
    discInk(c,px+9,py-11,r*.53,'#b3b656',null,0,.28)
   }
  }
  for(let i=0;i<5;i++)line('#d09053',3,'M'+(259+i*26)+' '+(299+i*14)+'v-27');
  line('#69333a',5,'M255 278l119 62');
  ink('#162e4c','M0 740L16 529L27 471L60 463L51 375L101 312L100 281L173 253L235 274L308 325L340 339L375 367L457 347L480 392V740Z M110 651L116 541Q139 441 235 451Q312 473 309 557L328 651Z');
  ink('#47607a','M25 501L51 409L121 340L198 323L262 356L300 437L257 471Q141 405 102 570L62 591L82 509Z');
  ink('#985569','M50 424L106 291L212 271L299 316L373 369L454 352L480 433L393 408L312 452L244 377L124 363Z');
  ink('#ed8a5c','M130 295L210 268L296 308L359 364L413 376L447 353L480 380V465L417 414L392 452L344 406L377 477L328 444L285 355L232 318L246 363L183 310Z');
  ink('#fabc72','M182 282L225 275L301 315L327 377L299 348L303 383L275 324Z M366 377L445 356L470 370L416 403Z');
  ink('#275065','M280 459L326 448L392 537L409 444L480 481V714H369L342 550Z');
  ink('#0e3752','M0 710L0 574L78 538L111 598L157 619L174 699L313 640L336 557L360 536L438 584L480 520V740Z');
  line('#ffb66c',5,'M107 563Q122 462 201 449Q254 439 286 479');
  ink('#1c544e','M76 332Q80 261 151 259Q186 229 233 258L302 308L215 285L130 314Z M304 371Q361 319 433 346L479 335V389L405 366Z');
  flowers(90,263,132);flowers(370,344,93);
  for(let i=0;i<3;i++){
   line('#ffb769',4,'M'+(43+i*17)+' '+(450-i*24)+'l35 -13');
   line('#a0efdb',5,'M'+(67+i*30)+' '+(595+i*21)+'q42 -16 134 0')
  }
 }else{
  // A small terraced fishing village. Windows are printed in the same
  // coordinates as the wall beneath them, so they stay put while folding.
  ink('#244960','M0 740V431L67 360L171 333L254 245L361 244L445 410L480 560V740Z');
  cypress(175,332,207);cypress(130,363,144);cypress(367,353,268);cypress(408,386,193);
  const arch='M235 229V171A33 33 0 0 1 301 171V229Z';
  rect(213,117,109,242,'#ffe2af');rect(303,119,32,236,'#dd8566');
  ink(deep,arch);
  ink('#2b9ba1','M201 126Q201 67 268 42Q333 60 336 126Z');
  ink('#13517a','M263 44Q301 72 300 126H336Q329 59 263 44Z');
  ink('#7be1c8','M216 117Q224 72 264 49Q242 74 241 117Z');
  line('#ffd776',6,'M207 123H334M268 51V19');discInk(c,268,23,9,'#ffbd63');
  rect(201,125,138,11,'#a74740');rect(204,135,132,6,'#ffd776');
  ink('#ee9440','M250 207L255 191Q255 178 268 178Q282 178 282 191L289 207Z');
  discInk(c,268,210,6,'#ffce73');
  ray(lights,265,205,55,.94);
  rect(206,230,138,8,'#b44840');rect(210,240,129,5,'#fff1c9');
  house(122,284,103,172,'#ffb071',salmon);
  house(246,266,110,188,'#ef855a','#b63734');
  house(347,345,90,179,'#fee5b9',salmon);
  house(54,376,121,176,'#ffdb9f','#bb3434');
  house(184,408,106,160,'#fb8056','#9f3440');
  house(284,378,106,181,'#fff0c6','#d74e34');
  ink('#98505b','M0 505L73 475L98 493H297L376 454H449L480 497V740H0Z');
  ink('#23374f','M0 576L115 531L193 565L222 501L275 520L356 491L474 480L480 740H0Z');
  for(let j=0;j<7;j++)rect(131+j*9,547-j*7,38,5,'#ffc595');
  for(let j=0;j<9;j++)rect(277+13*j,455,13,20,j%2?'#f15c38':'#fff2c8');
  for(let j=0;j<8;j++)discInk(c,64+j*44,523+8*Math.sin(j),7,'#ffbb54');
  flowers(69,439,82);flowers(348,417,78);flowers(207,475,86);
  ink('#1c5669','M0 611L86 567L194 592L267 562L369 584L446 552L480 612V740H0Z');
  for(let i=0;i<10;i++){
   const x=50+i*41;
   rect(x,565+21*Math.sin(i),17+randomLeaf()*25,5,i%2?'#ffe5a3':'#e58b57')
  }
 }
 varnish(c,480,740,.072)
}

// All frequencies are integer multiples of the same cycle. A tap advances the
// common time, so the wake, secondary lights and sails never restart.
function portPhase(t,power=0){
 const a=t*PI/7,turn=2*a,near=(1+Math.cos(turn-.18))*.5;
 const flash=near**5;
 return {a,angle:-.155+.232*Math.sin(turn+.52),
  beam:.28+.45*near+.22*power,light:.43+.37*flash+.18*power,
  gleam:.24+.39*near+.13*Math.cos(6*a)+.2*power,
  lamps:.6+.23*Math.sin(3*a)+.08*Math.cos(7*a)+.09*power,
  swing:.14*Math.sin(4*a+.61)+.068*power,
  bob:.065*Math.sin(5*a+.7)+.019*Math.sin(9*a),
  roll:.109*Math.cos(5*a+.7)+.041*Math.cos(9*a)}
}
function harbourPrints(){
 const windows=surface(480,740,()=>{});
 const coast=[true,false].map(left=>surface(480,740,c=>coastPrint(c,left,windows.getContext('2d'))));
 const beam=surface(580,212,(c,w,h)=>{
  c.save();c.translate(0,h/2);
  // Feather both edges of the beam as well as its far end.
  for(let i=0;i<12;i++){
   const g=c.createLinearGradient(0,0,w,0),spread=35+6*i;
   g.addColorStop(0,'#fff2a533');g.addColorStop(.29,'#ffd56d1b');
   g.addColorStop(.66,'#ffc0580e');g.addColorStop(1,'#ffac4200');
   c.fillStyle=g;c.beginPath();c.moveTo(0,-5);c.lineTo(w,-spread);c.lineTo(w,spread);c.lineTo(0,5);c.fill()
  }
  c.restore()
 });
 const lens=surface(224,224,c=>{
  ray(c,112,112,110);ray(c,112,112,91);
  discInk(c,112,112,15,'#fffbd7');star(c,112,112,42,'#fff7b4',4)
 });
 const reflection=surface(204,234,(c,w,h)=>{
  const rng=random(581);
  for(let i=0;i<56;i++){
   const u=i/56,x=w/2+(rng()-.5)*(28+u*75),y=3+u*224;
   c.globalAlpha=(.5+rng()*.5)*(1-u*u);
   discInk(c,x,y,10+rng()*39,i%2?'#fff0aa':'#ffa653',null,1,.12,Math.sin(i)*.086)
  }
 });
 const quay=surface(400,394,c=>{
  const post=(x,y,w)=>{
   panel(c,x,y,w,390-y,7,'#52303a','#182f43',4);
   panel(c,x+5,y+7,w*.36,382-y,5,'#af6648');
   for(let i=0;i<3;i++)panel(c,x-3,y+22+i*8,w+6,7,3,'#e9af66','#6e3e37',1)
  };
  c.strokeStyle='#382537';c.lineWidth=8;c.lineCap='round';
  c.stroke(new Path2D('M40 168Q113 317 198 70M198 85Q274 331 373 231'));
  post(28,139,29);post(171,16,36);post(354,200,27);
  panel(c,150,28,171,20,5,'#813e2c','#392330',4);panel(c,150,28,170,5,2,'#fdc37a');
  c.stroke(new Path2D('M201 114L259 48M32 293L371 293'));
  for(let i=0;i<4;i++)panel(c,15+95*i,260,94,32,3,'#a0503b','#613345',3);
  panel(c,13,259,380,6,1,'#f5ad67');
  for(let i=0;i<18;i++)discInk(c,22+i*21,277,3,'#f4bd76')
 });
 const lamp=surface(100,172,c=>{
  c.strokeStyle='#161f34';c.lineWidth=7;c.stroke(new Path2D('M50 0V45'));
  panel(c,19,75,62,76,9,'#ffda6c','#13354a',7);
  c.fillStyle='#22314b';c.fill(new Path2D('M3 77L44 37H56L97 77ZM9 144H91L76 161H24Z'));
  panel(c,30,78,4,68,0,'#a25a2c');panel(c,65,78,4,68,0,'#a25a2c');
  discInk(c,50,111,18,'#fff7c8',null,0,1.5)
 });
 const buoy=surface(196,294,c=>{
  const shape=(d,color)=>{c.fillStyle=color;c.fill(new Path2D(d))};
  shape('M31 148L72 46H124L165 148L182 180L150 253Q98 276 46 253L14 180Z','#dc4530');
  shape('M48 108H148L165 148H31ZM18 195H178L165 222H31Z','#fff2cf');
  shape('M115 46L165 148L182 180L150 253L100 265L120 174Z','#5b243c61');
  panel(c,5,166,186,22,10,'#1a3b56');panel(c,6,165,184,6,3,'#ffc567');
  panel(c,69,11,58,50,9,'#ffe893','#1b3444',7);
  c.lineWidth=8;c.strokeStyle='#e4a540';c.beginPath();c.arc(91,129,37,0,2*PI);c.stroke();
  star(c,91,129,26,'#ae3833',5)
 });
 return {coast,windows,beam,lens,reflection,quay,lamp,buoy}
}
function lightPrint(k,parent,im,name,x,y,z,w,h){
 const mat=new k.T.MeshBasicMaterial({map:k.texture(im),transparent:true,depthWrite:false,blending:k.T.AdditiveBlending});
 const sheet=k.panel3(parent,mat,x,y,z,w,h,false);
 sheet.name=name;sheet.receiveShadow=false;
 return sheet
}
function bindHarbour(back,k,prints){
 const {group,panel3}=k;
 const x=7.17*(152/1140-.5),y=2.85+5.674*(.5-239/850);
 const source=group(back,x,y,.043);
 const beam=lightPrint(k,source,prints.beam,'beacon-beam',2.61,0,0,5.22,1.91);
 const lens=lightPrint(k,back,prints.lens,'beacon-lens',x,y,.065,1.96,1.96);
 const path=lightPrint(k,back,prints.reflection,'beacon-path',x,1.5,.045,1.24,1.22);
 const leaves=[];
 let windows;
 for(const sign of [-1,1]){
  const leaf=group(back,sign*3.24,-.254,.178);
  // The hinge is hidden in the cliff, slightly inside the printed gold border.
  const face=panel3(leaf,prints.coast[sign===1?1:0],sign*1.31,2.02,0,2.62,4.04,false);
  face.name=sign<0?'pine-cape':'old-port';
  face.receiveShadow=false;
  if(sign>0)windows=lightPrint(k,leaf,prints.windows,'port-windows',1.31,2.02,.014,2.62,4.04);
  leaves.push({leaf,sign})
 }
 return (r,t,power)=>{
  const beat=portPhase(t,power),visible=cue(r.cover,.5,1);
  const unfold=shoreSpread(r);
  for(const {leaf,sign}of leaves){
   leaf.visible=r.cover>.001;
   leaf.rotation.y=-sign*((PI-.021)*(1-unfold)+.108*unfold)
  }
  windows.material.opacity=beat.lamps*unfold;
  source.rotation.z=beat.angle;
  beam.material.opacity=beat.beam*visible;
  lens.material.opacity=beat.light*visible;
  path.material.opacity=beat.gleam*visible;
  path.position.x=x+.121*Math.sin(4*beat.a+.18);
  path.scale.x=1.16+.28*Math.cos(6*beat.a)
 }
}
function shoreSpread(r){
 return .31*cue(r.cover,.71,1)+.69*cue(r.lights,.005,.97)
}
function pierDetails(g,k,prints){
 const dock=k.group(g,0,0,-.13);
 const quay=k.panel3(dock,prints.quay,0,1.065,0,1.94,1.91,false);
 quay.name='jetty';
 const hook=k.group(dock,.46,1.816,.021);
 const lamp=k.panel3(hook,prints.lamp,0,-.377,0,.44,.754,false);lamp.name='quay-lamp';
 const glimmer=lightPrint(k,hook,prints.lens,'quay-halo',0,-.481,.02,1.64,1.64);
 const buoy=k.panel3(g,prints.buoy,0,.83,.31,.69,1.035,false);buoy.name='bell-buoy';
 const light=lightPrint(k,buoy,prints.lens,'buoy-light',0,.38,.021,1.4,.93);
 return (beat,open)=>{
  dock.visible=buoy.visible=open>.001;
  dock.position.x=-2.626-open*1.62;
  dock.position.y=-1.991*(1-open)-.087;
  hook.rotation.z=beat.swing;
  glimmer.material.opacity=.61+.27*Math.cos(4*beat.a);
  buoy.position.x=3.02+.35*open+.086*Math.sin(3*beat.a);
  buoy.position.y=.714+beat.bob*.55-1.52*(1-open);
  buoy.rotation.z=beat.roll;
  light.material.opacity=.18+.81*((.5+.5*Math.cos(6*beat.a))**4)
 }
}

'use strict';
// The sunset and distant coast are a single printed panorama. The horizon
// stays level as the paper sea and the hull move in front of it.
function harbourSky(c,w,h){
 const rng=random(1211);
 const fade=(y0,y1,...colors)=>{
  const g=c.createLinearGradient(0,y0,0,y1);
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g
 };
 const shape=(d,color)=>{c.fillStyle=color;c.fill(new Path2D(d))};
 const fill=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 const horizon=513;
 fill(fade(0,horizon,'#164471','#5689a0','#ed9282','#ffb678','#ffe195'),0,0,w,horizon);
 const halo=c.createRadialGradient(829,338,98,829,338,410);
 halo.addColorStop(0,'#ffe183c4');halo.addColorStop(.57,'#ff944353');halo.addColorStop(1,'#ff8a3700');
 fill(halo,0,0,w,horizon);
 discInk(c,829,338,118,'#fff5bb');
 for(const [x,y,scale] of [[176,146,1.05],[630,170,.56],[1113,90,.98],[570,402,.48],[1042,383,1.02],[-6,275,.63]]){
  c.save();c.translate(x,y);c.scale(scale,scale);
  shape('M-243 14 Q-186 12 -147 -2 Q-115 -26 -72 -20 Q-32 -83 20 -45 Q63 -53 94 -9 Q115 -12 153 0 L228 10 Q-48 4 -243 14','#ffcfaa91');
  shape('M-241 14 Q-110 9 -50 -3 Q-6 -26 39 -21 Q67 -18 78 -8 Q133 -7 167 4 L233 10 L-37 13 Z','#ffe5a98a');
  fill('#ffe1bcaf',17,23,162,4);fill('#ffd9a7a1',-141,31,94,3);c.restore()
 }
 shape('M0 396 Q140 351 262 419 T446 440 L563 474 L653 487 L733 507 L0 531Z','#a16573');
 shape('M0 424 L103 391 L194 405 L278 455 L364 467 L478 508 L0 531Z','#635674');
 shape('M1140 358 L1082 392 L1021 398 Q945 476 882 466 L786 509 L1140 542Z','#94596a');
 shape('M1140 434 L1106 418 L1027 458 L983 459 L961 487 L863 508 L1140 533Z','#514d71');
 fill(fade(500,h,'#e29272','#487e95','#157c92','#0b4e71'),0,501,w,h-501);
 fill('#ffe5a9',0,501,w,4);
 for(let j=0;j<260;j++){
  const y=rng()**1.6,x=rng()*w;
  fill(j%3?'#ffdf9b74':'#51356680',x,510+y*340,10+rng()*(40+48*y),1+y*5)
 }
 for(let j=0;j<103;j++){
  const y=rng();
  fill(j%4?'#ffe396':'#fff6c9',822+(rng()-.5)*(110+230*y)-35,505+y*340,10+85*rng(),1.5+4*rng())
 }
 // Striped lighthouse above the cove.
 shape('M0 461 L38 454 L71 470 L93 451 L156 434 L215 451 L231 478 L286 487 L313 519 L355 535 L0 543Z','#1e3d54');
 shape('M94 455 L156 434 L208 448 L230 472 L204 467 L172 448 L126 464 Z M236 488 L279 491 L295 512 L244 499Z','#a7605c');
 shape('M110 447 L131 267 L173 267 L193 447Z','#fff1cf');
 shape('M116 398 L188 398 L184 360 L120 360Z M124 329 L180 329 L175 295 L128 295Z','#da4740');
 shape('M110 447 L131 267 L148 267 L138 447Z','#29385364');
 fill('#293856',143,411,17,36);fill('#293856',147,335,10,17);
 fill('#21364a',117,257,70,13);fill('#233b4e',127,220,50,38);
 fill('#fff2b5',133,224,38,32);fill('#fc9657',149,223,5,32);
 fill('#253247',150,172,4,34);
 shape('M112 222 L151 189 L192 222Z','#a43239');
 ray(c,152,239,68,.84);
 for(const x of [205,254]){
  const y=443+(x-205)*.52;
  fill('#ffce96',x,y,38,34);
  shape('M'+(x-7)+' '+y+' l25 -20 l27 20Z','#962f36');
  fill('#40324b',x+13,y+12,10,21)
 }
 for(let i=0;i<37;i++)fill('#ffcc905c',155+rng()*130-70,541+170*rng(),12+rng()*43,3+rng()*5);
 for(const [x,y,s]of [[356,228,1],[407,182,.6],[309,268,.44]]){
  c.save();c.translate(x,y);c.scale(s,s);
  shape('M-45 -7 Q-21 -14 0 4 Q20 -18 43 -16 Q17 -10 1 13 Q-23 -6 -45 -7','#283a58');c.restore()
 }
 panel(c,9,9,w-18,h-18,8,null,'#ffd782',5);varnish(c,w,h,.07)
}

// One illustrated surface. The waterline crosses the hull and the pier.
// Fine crests are printed once, then the ripple field moves in UV space.
function seaPrint(c,w,h){
 const rng=random(417);
 const grad=c.createLinearGradient(0,0,0,h);
 ['#28657f','#0e889a','#149697','#127e90','#0a4c72'].forEach((v,i)=>grad.addColorStop(i*.25,v));
 c.fillStyle=grad;c.fillRect(0,0,w,h);
 for(let j=0;j<33;j++){
  const y=h*j/32,k=.18+j/32;
  c.beginPath();c.moveTo(0,h);
  for(let x=0;x<=w;x+=8)c.lineTo(x,y+4*k*Math.sin(x*.018+j*.52)+3*k*Math.sin(x*.037+1.45*j));
  c.lineTo(w,h);c.fillStyle=j%3?'#003f5e18':'#51d3be1b';c.fill()
 }
 for(let j=0;j<478;j++){
  const x=rng()*w,y=rng()*h,u=y/h;
  const shine=Math.abs(x/w-.647)<.048+.079*rng()&&u<.64;
  const len=(14+125*rng())*(.22+u);
  c.fillStyle=shine?(j%3?'#ffda82':'#fff1ab'):['#67e3d48f','#083f6577','#faedc493','#49a9b58c'][j%4];
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+len*.39,y-4-6*u,x+len,y);
  c.quadraticCurveTo(x+len*.55,y+3*u,x,y);c.fill()
 }
 varnish(c,w,h,.038)
}
function harbourWater(g,k,art){
 const ink=k.paint(art.frame);
 const clock={value:0};
 ink.onBeforeCompile=shader=>{
  shader.uniforms.tideTime=clock;
  shader.fragmentShader='uniform float tideTime;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   vec2 st=vMapUv;
   float t=tideTime;
   float x=(st.x-.5)*11.77;
   vec2 p=vec2(x+.06-.15*sin(2.*t),st.y-.379);
   float d=length(p*vec2(.56,4.1));
   float ripple=sin(5.*x+4.*t+13.*st.y)+.64*cos(9.*x-6.*t+27.*st.y);
   st.y+=.0021*ripple+.005*sin(2.*x+2.*t+16.*st.y);
   st.x+=.007*sin(st.y*15.+3.*t)+.001*cos(st.y*37.+5.*t);
   vec3 water=texture2D(map,st).rgb;
   float foam=smoothstep(.64,.98,cos(23.*d-6.*t+.6*ripple))*(1.-smoothstep(.73,1.48,d));
   float glint=pow(max(0.,sin(5.*x+t+17.*st.y)*cos(111.*st.y-5.*t)),8.);
   // Reflected hull, short sunset streaks and warm pools under the lamps.
   float surfaceY=st.y+.009*ripple;
   float width=1.-smoothstep(.62,1.32,abs(p.x+.062*ripple));
   float below=smoothstep(.0,.16,surfaceY)*(1.-smoothstep(.35,.48,surfaceY));
   water=mix(water,vec3(.012,.065,.117),width*below*.87);
   float jetty=1.-smoothstep(.16,1.,abs(x+4.23+.05*ripple));
   water*=1.-jetty*(1.-smoothstep(.03,.17,abs(surfaceY-.47)))*.59;
   float gold=exp(-5.*abs(x+3.76+.058*ripple))+exp(-5.*abs(x-3.37+.057*ripple));
   water+=vec3(1.,.47,.076)*gold*smoothstep(-.1,.9,cos(surfaceY*159.+ripple*.52-5.*t))*below*.87;
   float mirror=exp(-4.*abs(x-1.57-.29*ripple))*(.28+.72*st.y);
   float glimmer=smoothstep(.37,.94,sin(st.y*146.+ripple*.38+t*3.));
   water+=vec3(.45,.93,.89)*foam*.26+vec3(1.,.83,.38)*glint*.46+vec3(.97,.55,.19)*mirror*glimmer;
   diffuseColor.rgb*=water;
  `)
 };
 const sheet=k.panel3(g,ink,0,.47,-.275,7.06,2.78,false);
 sheet.name='waterline';sheet.rotation.x=-PI/2+.334;sheet.receiveShadow=false;
 return (beat,spread)=>{
  const w=7.06+spread*4.71;
  sheet.scale.x=w;ink.map.repeat.x=w/11.77;ink.map.offset.x=(1-w/11.77)*.5;
  sheet.position.y=.462+.033*Math.sin(beat.a*4);clock.value=beat.a
 }
}
function seaFloor(c,w,h){
 const g=c.createLinearGradient(0,0,0,h);
 g.addColorStop(0,'#208d9f');g.addColorStop(.56,'#146984');g.addColorStop(1,'#103a56');
 c.fillStyle=g;c.fillRect(0,0,w,h);
 const rng=random(22);
 for(let j=0;j<125;j++){
  c.fillStyle=j%3?'#a6efdf77':'#ffde9840';
  c.fillRect(rng()*w,rng()*h,9+rng()*71,1+rng()*2)
 }
}

// A gull is drawn on one transparent sheet. The wing tips lead the downstroke
// and trail the upstroke. Paths meet inside the breast on every frame.
function gullPrint(c,t){
 c.clearRect(0,0,320,224);c.save();c.translate(154,127);
 const beat=Math.sin(t),tip=Math.sin(t-.49);
 const ink=(d,color)=>{c.fillStyle=color;c.fill(new Path2D(d))};
 function wing(far){
  c.save();if(far){c.translate(-11,-1);c.scale(-.74,.86);c.rotate(-.28)}
  const y=-48-40*beat,end=-34-68*tip;
  c.beginPath();c.moveTo(-16,3);c.quadraticCurveTo(23,y,52,y);
  c.quadraticCurveTo(75,y-4,147,end);
  c.quadraticCurveTo(99,end+9,69,y+23);c.quadraticCurveTo(48,y+27,22,13);
  c.lineTo(3,16);c.closePath();c.fillStyle=far?'#93b6c9':'#fff8e6';c.fill();
  c.beginPath();c.moveTo(95,y*.51+end*.49-2);c.lineTo(147,end);
  c.quadraticCurveTo(108,end+12,76,y+21);c.lineTo(102,y*.4+end*.6+6);
  c.fillStyle='#203a52';c.fill();c.restore()
 }
 wing(true);
 ink('M27 4 L89 -9 L75 6 L88 13 L32 16Z','#dbeae8');
 ink('M-65 -3 Q-62 -24 -46 -22 C-26 -22 -29 -9 -10 -9 Q18 -10 63 7 Q12 42 -30 20 Q-46 8 -65 9Z','#fff8e6');
 ink('M-41 10 Q-16 21 35 5 L63 7 Q13 42 -30 20Z','#a9c6d2');
 ink('M-61 -6 L-92 8 L-61 8Z','#eb7b25');discInk(c,-52,-9,3.9,'#162a42');
 wing(false);c.restore()
}
function paperGull(parent,k,ink){
 const map=k.texture(ink);
 const mat=new k.T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:k.T.DoubleSide});
 const gull=k.panel3(parent,mat,0,4.12,.16,1.42,.994,false);gull.name='gull';
 const ctx=ink.getContext('2d');
 return (t,cover,power)=>{
  gull.visible=cover>.01;
  if(!gull.visible)return;
  const phase=portPhase(t).a;
  gull.position.x=1.33+.68*Math.sin(phase*2);
  gull.position.y=4.05+.34*Math.sin(phase*4-.6)+.23*power;
  gull.rotation.z=.13*Math.cos(4*phase);
  gullPrint(ctx,10*phase+.8*Math.sin(4*phase));map.needsUpdate=true
 }
}

// Cross sections narrow towards the keel and rise at the bow. The stripe,
// gunwale and portholes follow that same section as the boat rolls.
function seaBreeze(g,k,art){
 const {T,obj,group,box,cyl,panel3}=k;
 const boat=group(g,0,.33,.08),sails=[];
 const details=pierDetails(g,k,art.harbour);
 const water=harbourWater(g,k,art);
 const hullInk=surface(1024,256,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,0,h);
  grad.addColorStop(0,'#153358');grad.addColorStop(.48,'#183a5b');grad.addColorStop(1,'#081a36');
  c.fillStyle=grad;c.fillRect(0,0,w,h);
  for(const [y,size,color]of [[0,30,'#c23b32'],[30,9,'#ffdf91'],[58,4,'#ffdfa5'],[183,7,'#eda663'],[190,70,'#aa332a']]){
   c.fillStyle=color;c.fillRect(0,y,w,size)
  }
  for(let j=0;j<6;j++)discInk(c,76+j*164,107,25,'#101d34','#f9bc5a',9);
  varnish(c,w,h,.08)
 });
 function section(x,v){
  const taper=Math.sin(Math.PI*(x+1)*.5);
  const z=.49*Math.pow(Math.max(0,taper),.71)*(.56+.44*v)*(1-.13*x);
  return [x*(1.12+.53*v)+.055*x*x,.73*v+.22*x*x+.072*x,z]
 }
 for(const side of [-1,1]){
  const geo=new T.PlaneGeometry(2,1,44,8),p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
   const [x,y,z]=section(p.getX(i),p.getY(i)+.5);
   p.setXYZ(i,x,y,side*z)
  }
  geo.computeVertexNormals();
  const shell=obj(boat,geo,hullInk,0,0,0);shell.name=side===1?'hull':'keel';
  const rim=new T.PlaneGeometry(2,1,44,1),q=rim.attributes.position;
  for(let i=0;i<q.count;i++){
   const [x,y,z]=section(q.getX(i),1);
   q.setXYZ(i,x,y+q.getY(i)*.047,side*(z+.006))
  }
  rim.computeVertexNormals();obj(boat,rim,'gold',0,0,0)
 }
 const deck=new T.PlaneGeometry(2,2,44,2),pos=deck.attributes.position;
 for(let i=0;i<pos.count;i++){
  const [x,y,z]=section(pos.getX(i),1);
  pos.setXYZ(i,x,y-.009,z*pos.getY(i))
 }
 deck.computeVertexNormals();obj(boat,deck,'#b86d46',0,0,0);
 cyl(boat,'#884127',-.18,2.025,0,.044,2.66,.026,12);
 box(boat,'gold',.592,1.003,0,1.607,.034,.04).rotation.z=.043;
 for(const d of [-1,1]){
  const cloth=new T.PlaneGeometry(1,1,20,20),p=cloth.attributes.position;
  for(let j=0;j<p.count;j++){
   const u=p.getX(j)+.5,v=p.getY(j)+.5;
   const belly=Math.sin(u*PI)*(1-v**1.5);
   p.setXYZ(j,-.18+d*(.063+u*(d<0?1.32:1.65)*(1-v*.994)+.09*Math.sin(v*PI)*u),
    1.032+v*(d<0?1.99:2.23)+.11*u*(1-v)-.053*belly,.05+.384*belly)
  }
  const fabric=surface(416,580,(c,w,h)=>{
   c.fillStyle=d<0?'#e45535':'#fff1c9';c.fillRect(0,0,w,h);
   if(d<0){c.fillStyle='#ffb653';c.fillRect(0,390,w,135)}
   for(let y=11;y<h;y+=110){
    c.strokeStyle=d<0?'#ffd88f85':'#a6542542';c.lineWidth=3;c.beginPath();c.moveTo(0,y);c.quadraticCurveTo(212,y+22,w,y);c.stroke()
   }
   c.strokeStyle=d<0?'#ffd891':'#bc7433';c.lineWidth=9;c.strokeRect(1,0,w-2,h-4);
   if(d>0){
    c.save();c.translate(162,384);c.scale(1.14,.73);
    star(c,0,0,62,'#be482a',4);star(c,0,0,31,'#f7b255',4);c.restore()
   }
   varnish(c,w,h,.074)
  });
  cloth.computeVertexNormals();sails.push(obj(boat,cloth,fabric,0,0,0))
 }
 const pennant=new T.Shape();
 pennant.moveTo(0,.04);pennant.lineTo(.63,-.09);pennant.lineTo(.45,-.155);pennant.lineTo(.57,-.26);pennant.lineTo(0,-.196);pennant.closePath();
 const flag=obj(boat,new T.ExtrudeGeometry(pennant,{depth:.018,bevelEnabled:false}),'#cb3435',-.18,3.36,0);
 return(t,u,power,r)=>{
  const beat=portPhase(t,power),spread=cue(shoreSpread(r),.5,1);
  details(beat,spread);
  const phase=beat.a*4,heave=Math.sin(phase),roll=Math.cos(phase);
  boat.position.x=-.06+.15*Math.sin(phase*.5)*u;
  boat.position.y=.238+.059*heave*u;
  boat.rotation.z=(.069+.029*power)*roll*u;
  boat.rotation.y=-.107+.118*Math.sin(phase*.5);
  flag.rotation.y=.43*Math.sin(phase*3);
  sails.forEach((o,i)=>o.scale.z=1+.19*Math.sin(phase+i)+.48*power);
  water(beat,spread)
 }
}

'use strict';
function wonderWheel(g,k){
 const {group,box,cyl,torus,bulbs,ball,starSolid}=k;
 const ride=group(g,0,1.912,0),cars=[],glints=[];
 box(g,'#0c6764',0,.129,0,2.41,.238,.8);
 box(g,'gold',0,.227,0,2.47,.074,.83);
 for(const d of [-1,1]){
  for(const z of [-.18,.27])thread(k,g,[d*.88,.187,z],[0,1.912,z],.069,'#e95c3f');
  torus(ride,'gold',0,0,d*.105,1.461,.052).rotation.x=0;
  torus(ride,'#cf3934',0,0,d*.104,1.194,.064).rotation.x=0
 }
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4,s=Math.sin(a),c=Math.cos(a);
  const x=s*1.469,y=c*1.469;
  for(const d of [-1,1])thread(k,ride,[0,0,d*.09],[x,y,d*.09],.027);
  const car=group(ride,x,y,.502);
  cars.push({car,a});const tone=['#d32237','#219d89','#f09d31','#324f93'][j%4];
  thread(k,car,[0,0,-.642],[0,0,.09],.043);
  for(const d of [-1,1])thread(k,car,[d*.178,-.102,0],[d*.124,-.412,0],.022);
  cyl(car,tone,0,-.064,0,.284,.143,.064,12);
  cyl(car,'#ffe5a1',0,-.146,0,.284,.034,.28,12);
  cyl(car,tone,0,-.443,0,.132,.188,.25,12);
  ball(car,'gold',0,-.404,.22,.047)
 }
 for(let j=0;j<48;j++){
  const a=j*Math.PI/24;glints.push([1.442*Math.cos(a),1.442*Math.sin(a),.153])
 }
 const lights=bulbs(ride,glints,.038);
 ball(g,'gold',0,1.912,.409,.342,.342,.119);
 ball(g,'#0c6764',0,1.912,.443,.28,.28,.128);
 starSolid(g,0,1.912,.589,.198);
 return(t,u)=>{
  const v=Math.max(0,t-2.09);
  ride.rotation.z=v*PI/8;lights.count=Math.ceil(u*glints.length);
  for(const {car,a}of cars)car.rotation.z=-ride.rotation.z+.092*Math.sin(t*PI+a)*u
 }
}
function winterExpress(g,k){
 const {group,box,cyl,ball,torus,shine}=k;
 const red='#b91a25',dark='#132b3e',teal='#247267',cream='#fff1cd';
 const train=group(g,0,.203,.18),wheels=[];
 for(let d of [-1,1])box(g,'gold',0,.137,d*.284,4.75,.072,.054);
 for(let j=-8;j<=8;j++)box(g,'#753c23',j*.274,.062,0,.142,.107,.796);
 const base=group(train,.075,0,0);
 box(base,red,.534,.531,0,2.124,.209,.81);
 box(base,teal,-.106,1.023,0,.912,1.12,.791);
 for(const d of [-1,1]){
  box(base,'gold',-.106,1.283,d*.406,.704,.53,.043);
  box(base,'#ffb944',-.106,1.287,d*.437,.592,.427,.031);
  box(base,teal,-.106,1.287,d*.46,.055,.427,.024)
 }
 box(base,red,-.106,1.637,0,1.104,.146,1.068);
 box(base,cream,-.106,1.718,0,1.16,.069,1.085);
 const tube=cyl(base,'#223e52',.927,.927,0,.407,1.144,.407,24);tube.rotation.z=-PI/2;
 for(const x of [.483,.75,1.285,1.497])torus(base,'gold',x,.927,0,.411,.037).rotation.z=PI/2;
 cyl(base,red,1.241,1.5,0,.122,.531,.202,16);
 cyl(base,'gold',1.241,1.787,0,.26,.126,.273,18);
 cyl(base,'gold',.675,1.345,0,.14,.215,.14,12);
 ball(base,'gold',1.51,.974,.091,.127,.24,.235);
 ball(base,cream,1.579,.976,.115,.139);
 const light=shine(base,1.731,.984,.19,.932,.99);
 box(train,red,-1.148,.68,0,1.036,.49,.794);
 box(train,'gold',-1.148,.901,0,1.091,.056,.81);
 for(let i=0;i<2;i++){
  const gift=packageBox(k,train,-1.409+i*.47,.024,i?.512:.386,i?teal:'#ffab28','gold');
  gift.position.y=.884;gift.rotation.y=i?.064:-.274
 }
 for(const d of [-1,1])for(let x of [-1.451,-.879,-.166,.504,1.194]){
  const w=group(train,x,.263,d*.414);wheels.push(w);
  cyl(w,dark,0,0,0,.29,.117,.29,18).rotation.x=PI/2;
  torus(w,red,0,0,d*.067,.208,.047).rotation.x=0;
  ball(w,'gold',0,0,d*.088,.087);
  for(let i=0;i<3;i++)box(w,'gold',0,0,d*.081,.029,.36,.026).rotation.z=i*PI/3
 }
 const crank=box(train,'#ffdd95',.504,.26,.546,1.46,.064,.048);crank.userData.fixed=false;
 const house=group(g,-.704,0,-.57);
 for(let j=0;j<3;j++)cyl(house,'#1f6c57',0,1.33+j*.557,0,.83-j*.127,1.27,.018,10);
 for(let j=0;j<3;j++)cyl(house,cream,0,1.49+j*.557,0,.654-j*.095,.976,.021,10);
 k.starSolid(house,0,3.142,.04,.245);
 const steam=Array.from({length:6},()=>cloudPuffs(k,train,0,0,0,0));
 return(t,u,power)=>{
  const travel=Math.max(0,t-2.13);
  const x=-1.05+1.13*cue(t,2.1,5.4)+.33*Math.sin(travel*3*PI/8),a=travel*PI;
  steam.forEach((puff,i)=>{
   const f=(t*.5+i/steam.length)%1;
   puff.position.set(1.316-1.56*f*f,1.758+1.33*f+.1*Math.sin(8*f),.14);
   puff.scale.setScalar((.19+f*.45+power*.08)*Math.sin(PI*f)**1.38*u)
  });
  train.position.x=x;train.rotation.y=-.21;train.position.y=.192+.013*Math.sin(3*a);
  wheels.forEach(w=>w.rotation.z=-a);
  crank.position.set(.504+.125*Math.cos(a),.263-.125*Math.sin(a),.536);
  light.material.opacity=(.72+.14*Math.sin(t*13*PI/8)+.19*power)*u
 }
}
Object.assign(makers,{wheel:wonderWheel,express:winterExpress,sail:seaBreeze});

// Artwork stamped into the cover, matching the moving miniature inside.
function medallion(c,id,x,y,h){
 if(id>=20)return keepsakes[id].badge(c,x,y,h);
 if(id===18)return cityBadge(c,x,y,h);
 if(id===19)return oshBadge(c,x,y,h);
 c.save();c.translate(x,y);c.scale(h/400,h/400);c.strokeStyle='#ffd788';c.lineWidth=8;
 const line=(a,b,d,e)=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()};
 const dot=(a,b,r,color)=>{c.beginPath();c.arc(a,b,r,0,2*PI);c.fillStyle=color;c.fill();c.stroke()};
 const red='#c73439',blue='#1d7986';
 if(id>=12){atelierBadge(c,id);c.restore();return}
 if(id===9){
  c.beginPath();c.arc(0,-207,148,0,2*PI);c.stroke();line(0,-207,-96,-10);line(0,-207,96,-10);
  for(let i=0;i<8;i++){
   const a=PI*i/4,x=148*Math.cos(a),y=148*Math.sin(a)-207;
   line(x,y,0,-207);dot(x,y,25,i%2?red:blue)
  }
  dot(0,-207,38,blue);star(c,0,-207,27,foil);line(-137,-8,137,-8)
 }else if(id===10){
  panel(c,-185,-302,166,241,16,red,foil,7);panel(c,-154,-263,101,81,9,'#ffcf7b');
  panel(c,76,-284,56,136,9,red,foil,6);panel(c,-38,-196,215,114,12,blue,foil,6);
  panel(c,-211,-329,213,41,9,ivory);panel(c,-205,-102,411,45,7,red,foil,6);
  for(let i=-1;i<=1;i++){dot(i*129,-59,49,navy);dot(i*129,-59,22,red)}
  star(c,101,-358,36,foil)
 }else{
  line(-13,-390,-13,-71);
  for(let d of [-1,1]){
   c.beginPath();c.moveTo(-13,-361);c.lineTo(-13,-121);c.lineTo(174*d,-121);
   c.quadraticCurveTo(d*118,-281,-13,-361);c.closePath();c.fillStyle=d<0?foil:ivory;c.fill();c.stroke()
  }
  c.beginPath();c.moveTo(-199,-87);c.lineTo(199,-87);c.lineTo(115,-14);c.lineTo(-131,-14);c.closePath();c.fillStyle=red;c.fill();c.stroke();
  for(let i=-1;i<=1;i++)dot(i*73,-52,11,navy)
 }
 c.restore()
}

'use strict';
const events=[
 ['confetti','Запустить конфетти','Konfetti sochish','Pop confetti'],
 ['snow','Устроить снегопад','Qor yog‘dirish','Make it snow'],
 ['hearts','Послать сердечки','Yurakchalar yuborish','Send hearts'],
 ['hearts','Подняться выше','Balandroq uchish','Float higher'],
 ['petals','Осыпать лепестками','Gulbarglar sochish','Scatter petals'],
 ['petals','Пустить цветы по ветру','Gullarni uchirish','Stir the meadow'],
 ['confetti','Запустить шары','Sharlarni uchirish','Release balloons'],
 ['snow','Зажечь ёлку','Archa chiroqlarini yoqish','Light the tree'],
 ['stars','Загадать желание','Tilak tilash','Make a wish'],
 ['stars','Раскрутить колесо','Charxpalakni aylantirish','Spin the wheel'],
 ['snow','Выпустить пар','Bug‘ chiqarish','Full steam ahead'],
 ['bubbles','Поймать ветер','Shamolni tutish','Catch the wind'],
 ['music','Выпустить ноты','Notalarni uchirish','Send notes flying'],
 ['stars','Запустить звёздопад','Yulduzlar yog‘dusi','Send shooting stars'],
 ['ripples','Коснуться воды','Suvga tegish','Touch the water'],
 ['hearts','Сделать снимок','Suratga olish','Take a photo'],
 ['snow','Закружить снег','Qor yog‘dirish','Swirl the snow'],
 ['confetti','Раскрутить карусель','Karuselni aylantirish','Spin the carousel'],
 ['stars','Зажечь огни Ташкента','Shahar chiroqlarini yoqish','Light up Tashkent'],
 ['hearts','Выпустить пар сердечком','Yurakcha shaklida bug‘ chiqarish','Send up a heart of steam'],
 ['petals','Осыпать цветами','Gul yog‘dirish','Shower with blossoms'],
 ['hearts','Сделать вираж','Burilish qilish','Bank the plane'],
 ['stars','Раскачать месяц','Oyni tebratish','Swing the moon']
];
// Only the gestures repeat. Keep wheel, steam and platter on a continuous clock.
function restPose(t){
 if(t<=7.4)return t;
 const beat=(t-7.4)%8;
 // Both ends lie outside every gesture, including the lead-in of the bear.
 return beat<2.24?7.4:1.64+beat-2.24
}
function drawEffects(c,w,h,kind,x,y,age,seed){
 if(age<0||age>3.55)return;
 const rng=random(seed),rain=['snow','petals'].includes(kind),drift=['music','bubbles','hearts','ripples'].includes(kind);
 const span=Math.min(w,h),size=Math.min(1.3,Math.max(.78,span/730));
 if(kind==='ripples')for(let i=0;i<3;i++){
  const u=(age-i*.22)/1.8;if(u<=0||u>=1)continue;
  c.save();c.globalAlpha=.42*(1-u);c.strokeStyle='#ffefba';c.lineWidth=2.8;
  c.beginPath();c.ellipse(x,y,span*u*.37,span*u*.16,0,0,PI*2);c.stroke();c.restore()
 }
 const count=kind==='music'?21:kind==='ripples'?17:drift?30:rain?105:77;
 for(let i=0;i<count;i++){
  const a=rng(),b=rng(),z=rng(),f=rng(),v=rng(),q=rng();
  const t=age-v*(rain?1.15:drift?.92:.16),life=(rain?1.72:drift?1.64:1.19)+z*.65;
  if(t<=0||t>life)continue;
  const p=t/life,delta=2*b-1,dist=span*(.34+f*.62);
  let xx=x+delta*dist*t*.84,yy=y+span*.92*t*t-dist*(1.08-Math.abs(delta)*.27)*t;
  if(rain){
   xx=w*a+span*(.086*Math.sin(3*t+q*6)-.08*t);yy=h*(1.42*p-.18)
  }else if(drift){
   xx=x+delta*span*(.11+.58*p)+span*.045*Math.sin(8*p+f*6);
   yy=y+span*(.06-p*(.32+.51*f))
  }
  const r=size*(rain?3+z*5:drift?5+z*8:4+z*6);
  if(xx<-20||xx>w+20||yy<-25||yy>h+20)continue;
  c.save();c.translate(xx,yy);c.globalAlpha=cue(p,0,.08)*(1-cue(p,.68,1));
  c.rotate(drift?.4*Math.sin(t*5+q*8):f*7+t*(4+3*b));
  const colors=['#ffc65d','#ff647b','#b3f3df','#ffefd2','#d399fa'];
  c.fillStyle=colors[i%5];c.strokeStyle='#fff4da';c.lineWidth=1.35*size;
  if(kind==='snow'){
   c.fillStyle='#fffef8';c.beginPath();c.arc(0,0,r*.55,0,PI*2);c.fill();
   if(i%4===0)for(let j=0;j<3;j++){c.rotate(PI/3);c.fillRect(-r,-.7,r*2,1.4)}
  }else if(kind==='stars')star(c,0,0,r*1.28,i%3?'#ffe49b':'#fff6dc',4);
  else if(kind==='music'){
   c.fillStyle=i%2?'#ffd391':'#fff2cf';
   c.beginPath();c.ellipse(-.45*r,0,.58*r,.38*r,-.39,0,PI*2);c.fill();c.fillRect(-r*.1,-1.7*r,.16*r,r*1.7);
   c.beginPath();c.moveTo(0,-1.7*r);c.quadraticCurveTo(r,-r*1.3,r*.64,-r*.6);c.lineTo(0,-r*1.2);c.fill()
  }else if(kind==='hearts'){
   c.fillStyle=i%2?'#ff7093':'#ffd6ce';c.beginPath();c.moveTo(0,r);
   for(const d of [1,-1]){c.bezierCurveTo(d*r*2,-r*.55,d*r*.44,-r*1.4,0,-.52*r);c.lineTo(0,r)}c.fill()
  }else if(kind==='petals'||kind==='ripples'){
   c.fillStyle=['#ff99ad','#fff1dd','#ffe0e9'][i%3];c.scale(.6+.5*Math.cos(5*t+q),1);
   c.beginPath();c.moveTo(0,r*1.35);c.bezierCurveTo(r*2,-r*1.38,r*.45,-r*1.43,0,-r*.83);
   c.bezierCurveTo(-r*.45,-r*1.43,-r*2,-r*1.1,0,r*1.35);c.fill()
  }else if(drift){
   c.beginPath();c.arc(0,0,r*.72,0,PI*2);c.stroke();c.fillStyle='#fff9dd';c.fillRect(-.36*r,-.43*r,2.6,2.6)
  }else{
   c.scale(Math.sin(7*t+a*5),1);c.fillRect(-r,-r*.48,r*2,r*.96)
  }
  c.restore()
 }
}
function celebrate(s,e){
 if(!s||!excite(s))return;
 const kind=events[s.card.id][0];
 if(kind==='music'&&!song&&!userMuted)selectTrack(chosen);
 if(reduce.matches){if(kind!=='music')tell(events[s.card.id][lang+1]+' ✦');return}
 stageButtons();wakeStage();
 // These scenes respond directly in the model. Avoid a second screen-space
 // burst across the faces or the tower when a WebGL stage is already playing.
 if((s.card.id===18||s.card.id===19)&&s.el.dataset.render==='webgl2')return;
 const box=s.el.getBoundingClientRect(),x=e?e.clientX-box.left:box.width*.5,y=e?e.clientY-box.top:box.height*.48;
 const bursts=s.bursts??=[];
 bursts.push({x,y,at:performance.now(),seed:Math.floor(Math.random()*999999)});
 if(bursts.length>2)bursts.shift();
 if(s.fx)return;
 const cv=s.fx=document.createElement('canvas');cv.className='liveFX';s.el.parentElement.append(cv);
 const ratio=Math.min(1.5,devicePixelRatio||1);
 cv.width=box.width*ratio;cv.height=box.height*ratio;
 const c=cv.getContext('2d');c.scale(ratio,ratio);
 function frame(now){
  if(!cv.isConnected||document.hidden||modal.open||s.reading||s.speed<0||!(s.ambient||s.speed))bursts.length=0;
  while(bursts.length&&now-bursts[0].at>3550)bursts.shift();
  if(!bursts.length){cv.remove();s.fx=null;return}
  c.clearRect(0,0,box.width,box.height);
  for(const b of bursts)drawEffects(c,box.width,box.height,kind,b.x,b.y,(now-b.at)/1000,b.seed);
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
if(typeof module!=='undefined')module.exports={events,restPose};

// Anchor dust, petals and notes to the stage. Every point fades in and out
// before its phase wraps. All motion follows the same pausable playhead.
function driftParticle(id,i,t){
 const period=id>=12?12:16;
 const rate=(Math.round(period*.185)+(i*19%3))/period;
 const u=(i*.61803399+id*.254+t*rate)%1;
 const edge=Math.min(1,5*u,4*(1-u));
 return {u,opacity:edge*edge*(3-2*edge)}
}
function drift(c,w,h,id,t,progress,compact=false){
 if(id===11||id===14||id>=18)return;
 const strength=cue(progress,.301,.409);
 if(strength<=0)return;
 const kind=events[id][0],music=kind==='music',snow=kind==='snow',wind=kind==='petals';
 const scale=Math.min(w/760,h/515),n=music?19:snow?68:wind?32:36;
 const reach=Math.min(w*.46,h*.69);
 const cx=w*.5,cy=h*(w/h<.91?.49:.51);
 const amount=strength*(compact?.87:1);
 const colors=wind?['#ffb6d1','#ffdacb','#ffd9e4']:kind==='hearts'?['#ff8195','#ffb799','#ffd3d8']:['#ffce7c','#fff4c8','#ffd990'];
 c.save();
 for(let j=0;j<n;j++){
  const {u,opacity}=driftParticle(id,j,t),sign=j%2?1:-1;
  const a=(j*13%23)/23,b=(j*31%41)/41,phase=t*2*PI*(id>=12?3/12:3/16)+j*3.11;
  const lane=.36+a*.54;
  let x=cx+sign*reach*(lane+.063*Math.sin(phase));
  let y=cy+reach*(.39-u*.96);
  if(music){
   x=cx+sign*reach*(.29+.52*u+.146*Math.sin(phase)+.16*b);
   y=cy+reach*(.086-u*(.44+a*.25)+.033*Math.cos(phase))
  }else if(snow||wind){
   x=cx+reach*((b-.5)*2+.094*Math.sin(phase));y=cy+reach*(1.17*u-.692)
  }else if(kind==='ripples'||kind==='bubbles'||kind==='hearts'){
   x=cx+sign*reach*(.19+a*.62+.077*Math.sin(phase));y=cy+reach*(.22-.738*u)
  }
  const r=scale*(music?6+6*a:snow?1.45+2.4*a:wind?4+a*3.4:2+a*4);
  c.save();c.translate(x,y);c.globalAlpha=amount*opacity*(.59+.41*b);
  c.fillStyle=colors[j%3];c.rotate(Math.sin(phase)*.278);
  if(music){
   c.beginPath();c.ellipse(-.28*r,0,.57*r,.37*r,-.3,0,PI*2);c.fill();
   c.fillRect(.115*r,-1.47*r,.173*r,r*1.44);
   c.beginPath();c.moveTo(.18*r,-1.47*r);c.quadraticCurveTo(1.34*r,-1.13*r,.84*r,-.58*r);c.lineTo(.19*r,-1.064*r);c.fill()
  }else if(snow){
   c.fillStyle=ivory;c.beginPath();c.arc(0,0,r,0,PI*2);c.fill()
  }else if(wind){
   c.rotate(u*9+j);c.beginPath();c.ellipse(0,0,r*.54,r,0,0,PI*2);c.fill()
  }else if(kind==='bubbles'||kind==='ripples'){
   c.strokeStyle='#fff6d5';c.lineWidth=Math.max(1,r*.243);
   c.beginPath();c.arc(0,0,r,0,PI*2);c.stroke();c.fillRect(-r*.48,-r*.48,.42*r,.42*r)
  }else if(kind==='hearts'){
   c.beginPath();c.moveTo(0,r);c.bezierCurveTo(2*r,-.6*r,.49*r,-1.5*r,0,-.53*r);c.bezierCurveTo(-.49*r,-1.5*r,-2*r,-.6*r,0,r);c.fill()
  }else star(c,0,0,r*(.92+.26*Math.sin(phase*2)),colors[j%3],4);
  c.restore()
 }
 c.restore()
}
function paintDrift(s,box){
 if(s.reduced||s.card.id===11||s.card.id===14||s.card.id>=18)return;
 if(!s.dust){
  s.dust=document.createElement('canvas');s.dust.className='liveFX';s.el.after(s.dust)
 }
 const fx=s.dust,ratio=Math.min(devicePixelRatio||1,1.25);
 const width=Math.round(box.width*ratio),height=Math.round(box.height*ratio);
 if(width!==fx.width||height!==fx.height){fx.width=width;fx.height=height}
 const c=fx.getContext('2d');c.clearRect(0,0,width,height);
 if(!s.reading&&(s.speed||s.ambient))drift(c,width,height,s.card.id,s.t,s.p)
}
if(typeof module!=='undefined')module.exports.driftParticle=driftParticle;

'use strict';
// A radiogram, an orrery and a moonlit pond. All surface prints are drawn locally.
function discInk(c,x,y,r,color,edge,line=2,squash=1,angle=0){
 c.beginPath();c.ellipse(x,y,r,r*squash,angle,0,PI*2);
 if(color){c.fillStyle=color;c.fill()}
 if(edge){c.strokeStyle=edge;c.lineWidth=line;c.stroke()}
}
// A marbled pressing and a die-cut sunset label. Painted once per edition.
function vinylPrint(c,r){
 c.save();c.scale(r/380,r/380);
 const graphite=c.createLinearGradient(-287,-202,277,322);
 for(const [x,m]of [[0,'#192636'],[.22,'#131121'],[.45,'#372036'],[.74,'#121120'],[1,'#19434a']])graphite.addColorStop(x,m);
 discInk(c,0,0,376,graphite,'#130d1b',8);
 const rng=random(130);
 for(let i=0;i<38;i++){
  c.beginPath();
  const a=rng()*PI*2;
  c.arc(0,0,152+rng()*196,a,a+.84*rng());
  c.strokeStyle=i%2?'#ef906622':'#55f9e828';c.lineWidth=2+rng()*14;c.stroke()
 }
 for(let i=0;i<70;i++)discInk(c,0,0,144+i*3.2,null,i%14?'#cbccda3d':'#dfad80bd',i%14?1.05:2.5);
 // Wide reflections with a thin prismatic edge that sweeps across the grooves.
 for(const a of [-.666,1.226,2.499,4.112]){
  const ice=a<0||a>2&&a<3;
  c.save();c.rotate(a);
  const band=c.createLinearGradient(0,-114,0,118);
  for(const [u,alpha]of [[0,'00'],[.32,'31'],[.49,'69'],[.55,'3b'],[1,'00']]){
   band.addColorStop(u,(ice?'#88f6ef':'#ffcd8e')+alpha)
  }
  c.beginPath();c.arc(0,0,369,-.42,.42);c.arc(0,0,143,.42,-.42,true);c.fillStyle=band;c.fill();
  c.restore()
 }
 discInk(c,0,0,141,'#bd293b',foil,4);
 c.save();discInk(c,0,0,135,'#cd3630');c.clip();
 discInk(c,0,39,70,'#ffd068');
 for(let j=0;j<5;j++){
  c.fillStyle=[ivory,'#ee9a43','#c74d32','#107674','#183348'][j];
  c.fillRect(-142,34+20*j,284,20)
 }
 c.fillStyle=ivory;c.font='italic bold 55px Georgia';c.textAlign='center';c.fillText(productName,0,-40);
 for(const x of [-68,68])star(c,x,1,14,ivory,4);c.restore();
 discInk(c,0,0,16,navy,foil,4);c.restore()
}
function retroArch(c){
 const arc=(r,ink,edge,width)=>{
  c.beginPath();c.arc(768,858,r,PI,2*PI);c.lineTo(768+r,1024);c.lineTo(768-r,1024);c.closePath();
  c.fillStyle=ink;c.fill();c.strokeStyle=edge;c.lineWidth=width;c.stroke()
 };
 arc(726,'#5f2543',foil,7);arc(682,'#d34221','#efaf60',4);
 arc(641,'#ff9a3c','#fa6d2c',7);arc(599,'#ffdc7b',ivory,4);
 arc(554,'#277470',foil,7);arc(501,'#302035','#93b398',3);
 for(let j=0;j<=64;j++){
  const a=PI+j*PI/64,x=768+703*Math.cos(a),y=858+703*Math.sin(a);
  ray(c,x,y,26,.786);discInk(c,x,y,7,ivory)
 }
 for(const side of [-1,1]){
  for(let j=0;j<5;j++){
   const x=768+side*(465-j*23),y=859-j*99;
   star(c,x,y,j%2?14:29,foil,4)
  }
  for(let j=0;j<4;j++)discInk(c,768+side*703,902+j*32,7,ivory)
 }
}
function studioSpeaker(c){
 panel(c,43,23,295,424,23,'#9e4322',foil,5);
 panel(c,51,31,279,407,17,'#492134','#cb7850',4);
 panel(c,64,45,255,378,14,'#152537','#ebae69',3);
 for(let x=72;x<=313;x+=8)panel(c,x,58,3,350,1,'#5e3931');
 for(const [y,r]of [[136,63],[309,98]]){
  const g=c.createRadialGradient(192,y,15,192,y,r);
  for(const [v,m]of [[0,'#221725'],[.32,'#3b303b'],[.73,'#dc642c'],[.84,'#fbb64e'],[.86,'#2b1c2e'],[1,'#040e19']])g.addColorStop(v,m);
  discInk(c,192,y,r,g,foil,4);
  for(let j=0;j<9;j++)discInk(c,192,y,r*(.35+j*.05),null,'#6823256b',1.5);
  discInk(c,192,y,r*.35,'#191328','#ffcc7e',3);
  c.beginPath();c.arc(192,y,r*.234,3.25,4.67);c.strokeStyle='#a4d0bd';c.lineWidth=4;c.stroke()
 }
 varnish(c,400,450,.084)
}
function dialPrint(c,w,h){
 panel(c,0,0,w,h,25,'#16252c',brass,13);
 panel(c,15,15,w-30,h-30,18,enamel(c,h,'#f69739','#fff1a3','#e19649'),'#fdca7f',5);
 c.save();c.translate(w/2,h-34);
 for(let i=-8;i<=8;i++){
  c.save();c.rotate(i*.117);
  const fill=i>=5?'#ba2a1f':'#321f2a';
  panel(c,-3,-153,6,i%2?15:23,1,fill);
  if(i<8){c.rotate(.056);panel(c,-10,-130,20,6,1,fill)}
  c.restore()
 }
 c.restore()
}
// Paint zonal winds on a scroll wrapped around Saturn. Longitude is periodic.
// Adjacent bands share the same vertical displacement across the paper seam.
function saturnMap(c,w,h){
 const rng=random(9013);
 c.fillStyle=enamel(c,h,'#153773','#39e4ce','#c5ffee','#eda485','#a878bf','#335381','#202347');
 c.fillRect(0,0,w,h);
 function stream(y,x){
  const a=2*PI*x/w;
  return y+5*Math.sin(3*a+y*.031)+2.6*Math.cos(7*a-y*.031)+1.4*Math.sin(9*a+y*.035)
 }
 function stripe(y,width,color){
  c.beginPath();
  for(let x=0;x<=w;x+=6)c.lineTo(x,stream(y,x));
  for(let x=w;x>=0;x-=6)c.lineTo(x,stream(y+width,x));
  c.closePath();c.fillStyle=color;c.fill()
 }
 const bands=['#215f86','#257ea1','#5ac3c6','#e8fff5','#ffcca6','#df866c','#f9bba6','#825283','#46467b','#2a375f'];
 const edges=[64,94,111,152,164,184,201,218,260,287,322];
 for(let j=0;j<bands.length;j++)stripe(edges[j],edges[j+1]-edges[j]+1,bands[j]);
 const clouds=['#fffff75e','#12255f41','#d4ffff54','#ffdab782'];
 for(let i=0;i<125;i++)stripe(rng()*h,rng()*2.8+.45,clouds[i%clouds.length]);
 for(const [x,y,r]of [[172,234,46],[454,129,30],[620,184,40]]){
  for(let j=0;j<8;j++)discInk(c,x-j*.8,y,r*(1-j*.098),['#fff1c537','#55266529','#fffadb3c','#ffbc9429'][j%4],null,1,.31,.05)
 }
 varnish(c,w,h,.1)
}
function saturnInk(c){
 c.translate(0,-199);c.rotate(.352);
 const g=c.createRadialGradient(-38,-56,11,0,0,123);
 for(const [a,color]of [[0,'#cbfff0'],[.45,'#44bdc0'],[1,'#352856']])g.addColorStop(a,color);
 const bands=front=>{
  for(const [r,w,color]of [[142,9,'#db7f5d'],[156,11,ivory],[171,7,'#e99062'],[185,4,foil]]){
   c.beginPath();c.ellipse(0,0,r,r*.34,0,front?0:PI,front?PI:2*PI);
   c.strokeStyle=color;c.lineWidth=w;c.stroke()
  }
 };
 bands(false);discInk(c,0,0,110,g,foil,4);
 c.save();c.clip();for(let j=-5;j<=5;j++)discInk(c,0,j*17,129,null,j%2?'#ffdeb67d':'#ff996578',j%2?5:11,.17);
 c.restore();bands(true);
 for(const [x,y,r]of [[-114,-74,22],[65,-163,14],[109,88,26],[-109,138,14]])star(c,x,y,r,ivory,4)
}
function observatoryWing(c){
 // Telescope over the open dome. The columns and balcony sit on the wing fold.
 const brassLight='#ffda88',ink='#191b46',aqua='#31898e';
 const sky=enamel(c,355,'#86d9cc','#325881','#383169');
 c.save();c.translate(209,212);c.rotate(-.949);
 panel(c,0,-20,156,40,7,aqua,brassLight,6);
 panel(c,118,-27,43,54,4,ink,brassLight,5);
 panel(c,161,-31,12,62,3,brassLight);
 for(let x=81;x<112;x+=11)panel(c,x,-20,4,40,2,brassLight);
 c.restore();
 stencil(c,'M79 260 C79 120 177 106 196 86 Q240 135 259 164 L225 201 305 159 Q334 200 330 259Z',sky,brassLight,5);
 stencil(c,'M155 254 Q154 153 196 86 M205 254 Q217 169 196 86 M94 215 Q151 239 314 221',null,'#ffd38b94',4);
 panel(c,200,32,5,56,1,brassLight);star(c,203,43,28,brassLight,4);
 panel(c,83,246,244,198,5,ink,brassLight,5);
 for(let j=0;j<5;j++){
  panel(c,99+44*j,292,34,108,[17,17,0,0],j%2?aqua:'#5d5587',brassLight,2);
  panel(c,108+44*j,305,16,65,[8,8,0,0],j===3?'#1c2447':'#ffe499')
 }
 for(const y of [244,270,401,426])panel(c,67,y,279,16,4,'#683353',brassLight,4);
 for(let j=0;j<9;j++)panel(c,92+j*28,376,6,20,2,brassLight);
 varnish(c,400,450,.09)
}
function starChart(c,rng){
 const midnight='#22214c',gold='#edc479';
 c.save();c.beginPath();c.rect(0,0,1536,667);c.clip();
 for(let i=0;i<4;i++)discInk(c,768,667,599+i*21,null,i===3?ivory:gold,i===3?5:3,.86);
 for(let i=0;i<=96;i++){
  const a=PI+i*PI/96,x=Math.cos(a),y=.86*Math.sin(a);
  const r=i%4?640:606;
  c.beginPath();c.moveTo(768+r*x,667+r*y);c.lineTo(768+656*x,667+656*y);
  c.strokeStyle=gold;c.lineWidth=i%4?2:4;c.stroke()
 }
 c.restore();
 for(let j=0;j<120;j++){
  const x=rng()*1536,y=rng()*1024;
  if(Math.hypot((x-768)*.86,y-667)<489)discInk(c,x,y,.7+rng()**3*3.9,'#fff3bb')
 }
 for(const d of [-1,1]){
  for(const [x,y,r]of [[405,274,23],[471,404,36],[529,494,14]]){
   panel(c,768+d*x-1,y-59,2,87,1,gold);
   star(c,768+d*x,y+34,r,ivory,4)
  }
  c.save();c.translate(768+d*626,647);
  panel(c,-26,0,52,377,7,midnight,gold,4);
  for(let j=-1;j<=1;j++)panel(c,j*14-1,12,3,338,1,gold);
  for(const [y,w]of [[-7,90],[29,76],[303,75],[320,96],[350,111]])panel(c,-w/2,y,w,23,4,'#674677',gold,4);
  discInk(c,0,-10,49,midnight,gold,5);
  star(c,0,-10,58,gold,8);star(c,0,-10,41,ivory,4);c.restore()
 }
 for(const r of [61,49])discInk(c,768,87,r,midnight,foil,4);
 star(c,768,87,68,gold,8);star(c,768,87,54,ivory,4);ray(c,768,87,98,.8)
}
function atelierBadge(c,id){
 if(id>=15)return specialBadge(c,id);
 if(id===12){c.translate(0,-202);vinylPrint(c,185);return}
 if(id===13)return saturnInk(c);
 pondBadge(c)
}
function atelierBackdrop(c,id){
 if(id===12)retroArch(c);
 else if(id===13)starChart(c,random(id+80));
 else return gardenBoughs(c);
 varnish(c,1536,1024,.09)
}
function atelierWing(c,id,side){
 if(side>0){c.translate(400,0);c.scale(-1,1)}
 if(id===12)return studioSpeaker(c);
 if(id===13)return observatoryWing(c);
 gardenWing(c,side)
}
// Parametrise a strip by radius and longitude. Polar UVs let the same
// engraved print follow the rim without drawing a transparent rectangle.
function annularPrint(T,innerRadius,outerRadius){
 const geo=new T.PlaneGeometry(1,1,112,1),{position,uv}=geo.attributes;
 Object.assign(geo.parameters,{innerRadius,outerRadius});
 for(let i=0;i<position.count;i++){
  const a=uv.getX(i)*2*PI,r=uv.getY(i)?innerRadius:outerRadius;
  const x=r*Math.cos(a),y=r*Math.sin(a);
  position.setXYZ(i,x,y,0);uv.setXY(i,.5+x/(2*outerRadius),.5+y/(2*outerRadius))
 }
 return geo
}
function vinyl(g,k){
 const {T,group,box,obj,cyl,ball,panel3,shine}=k;
 const deck=group(g,0,1.63,.466);deck.rotation.x=-.354;
 const walnut='#662b21',steel='#1a1b2e',jade='#0c4d55';
 for(const d of [-1,1]){
  box(g,walnut,d*1.61,.164,.98,.59,.3,.55);box(g,'gold',d*1.61,.061,.98,.63,.06,.59)
 }
 function bevel(m,z,w,h,depth,edge){
  const x=w/2,y=h/2,r=.169;
  const s=new T.Shape();
  s.moveTo(r-x,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,r-y);
  s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);
  s.lineTo(r-x,y);s.quadraticCurveTo(-x,y,-x,y-r);
  s.lineTo(-x,r-y);s.quadraticCurveTo(-x,-y,r-x,-y);
  const geometry=new T.ExtrudeGeometry(s,{depth,bevelThickness:edge,bevelSize:edge,bevelSegments:2,curveSegments:5});
  obj(deck,geometry,m,0,0,z)
 }
 bevel(walnut,-.269,4.47,3.05,.352,.054);
 bevel('gold',.087,4.478,3.061,.062,.025);
 bevel('#a93726',.142,4.399,3.012,.072,.042);
 bevel('gold',.224,4.263,2.87,.01,.013);
 bevel(jade,.235,4.219,2.823,.021,.015);
 const face=surface(1008,672,(c,w,h)=>{
  panel(c,0,0,w,h,39,enamel(c,h,'#2b8581','#144854','#153543'),foil,5);
  panel(c,13,13,w-26,h-26,29,null,'#dfc08a',2);
  for(let j=0;j<13;j++)panel(c,895,67+j*9,60,4,2,'#0d2130','#8c7f64',1);
  for(const x of [789,913]){
   for(let i=-6;i<=6;i++){
    c.save();c.translate(x,555);c.rotate(i*.384);
    panel(c,-1,-58,2,i%2?5:10,1,ivory);c.restore()
   }
  }
  varnish(c,w,h,.063)
 });
 panel3(deck,face,0,0,.277,4.177,2.785,false);
 function knob(parent,x,y,z,r,m,depth=.094){
  const o=cyl(parent,m,x,y,z,r,depth,r,56);
  o.rotation.x=PI/2;return o
 }
 knob(deck,-.65,0,.317,1.36,steel);
 knob(deck,-.65,0,.391,1.342,'gold',.063);
 const disc=group(deck,-.65,0,.462);disc.name='platter';
 knob(disc,0,0,-.025,1.32,'#100e1a',.043);
 const record=surface(768,768,c=>{c.translate(384,384);vinylPrint(c,380)});
 const pressing=obj(disc,annularPrint(T,.04,1.339),record,0,0,.006,false);
 pressing.receiveShadow=false;pressing.material.specular.set(0x392a35);
 knob(deck,-.65,0,.512,.067,'gold');
 for(const d of [-1,1]){
  for(const j of [-1,1])ball(deck,'gold',d*1.95,j*1.244,.285,.042);
  const x=1.439+d*.258;
  knob(deck,x,-.917,.326,.193,steel);
  knob(deck,x,-.917,.41,.161,'gold');
  knob(deck,x,-.917,.465,.116,'#c7542b',.034);
  box(deck,ivory,x+.038*d,-.842,.486,.022,.109,.017).rotation.z=-.466*d
 }
 const arm=group(deck,1.122,.925,.595);arm.name='tonearm';
 knob(deck,1.122,.925,.377,.281,steel,.192);knob(arm,0,0,0,.193,'gold');
 knob(arm,0,0,.051,.12,steel);
 thread(k,arm,[0,.254,0],[0,-1.361,0],.063,steel);
 thread(k,arm,[0,.278,.047],[0,-1.36,.047],.039,'gold');
 thread(k,arm,[0,-1.361,0],[-.302,-1.593,0],.056,'gold');
 box(arm,'#c32e18',-.335,-1.61,0,.342,.201,.17).rotation.z=.631;
 box(arm,'gold',-.376,-1.638,.092,.044,.201,.022).rotation.z=.631;
 ball(arm,steel,-.361,-1.638,-.075,.051).name='stylus';
 const meter=group(deck,1.428,.167,.318);
 box(meter,'gold',0,0,0,1.031,.601,.063);
 const dial=new T.MeshBasicMaterial({map:k.texture(surface(390,228,dialPrint)),alphaTest:.5});
 panel3(meter,dial,0,0,.04,1.021,.594,false);
 const pointer=group(meter,0,-.207,.053);pointer.name='vu-needle';
 box(pointer,'#9f1621',0,.186,0,.021,.372,.013,false);
 knob(meter,0,-.207,.059,.059,steel,.02);
 const lamps=[];
 const lampTints=[0xff8d53,0xffdb84].map(color=>new T.MeshBasicMaterial({color}));
 for(let j=-8;j<=8;j++){
  const stem=group(g,j*.133,3.163,-.625);
  if(!j)stem.name='levels';
  box(stem,lampTints[Math.abs(j)>5?0:1],0,.27,0,.079,.54,.052,false);
  lamps.push(stem)
 }
 const light=shine(meter,.311,.115,.087,.808);
 return (t,u,power)=>{
  const a=t*PI/6;
  disc.rotation.z=-Math.max(0,t-1.9)*PI*2/3;
  arm.rotation.z=-.038-cue(t,2.02,3.56)*(.391+.087*Math.sin(2*a)+.062*power);
  arm.rotation.x=-.075*(1-cue(t,2.53,3.52));
  pointer.rotation.z=.867*(1-u)+u*(.348*Math.cos(13*a)+.229*Math.sin(7*a)-.304*power);
  lamps.forEach((o,j)=>{
   const beat=.485+.238*Math.sin(11*a+j*.667)+.231*Math.cos(7*a-j*.56);
   o.visible=u>.001;o.scale.y=u*(.217+(.692+.286*power)*beat)
  });
  light.material.opacity=u*(.253+.162*Math.sin(12*a)+.288*power)
 }
}
function orbit(g,k){
 const {T,group,cyl,obj,torus,shine}=k;
 const lapis='#1a3050',copper='#ab4b32';
 // The keyed brass foot and its little enamel inlay are stationary.
 const base=group(g,0,0,.374);
 base.scale.z=.76;
 for(const [r,y,m,h] of [[1.18,.062,'gold',.124],[1.09,.197,lapis,.164],[1.025,.284,'gold',.049],[.88,.375,copper,.145],[.782,.45,'gold',.038]]){
  cyl(base,m,0,y,0,r,h,r*.937)
 }
 const jewels=[];
 for(let j=0;j<28;j++){
  const a=j*PI/14;jewels.push([1.037*Math.sin(a),.192,1.037*Math.cos(a),.046])
 }
 k.batch(base,k.pearl,'gold',jewels,false);
 cyl(base,'gold',0,.944,0,.369,.96,.099);
 torus(base,'gold',0,.58,0,.304,.072);
 const cradle=group(g,0,2.34,.511);
 const pole=group(cradle);
 const globe=obj(pole,new T.SphereGeometry(1.084,64,40),surface(768,384,saturnMap),0,0,0);
 globe.name='saturn';globe.scale.y=.934;
 globe.material.specular.set(0x292427);globe.material.shininess=22;
 globe.material.emissive.set(0x13082d);
 const bands=surface(768,768,c=>{
  // Keep the dark gaps between the rings open, including in oblique views.
  for(const [r,line,color]of [[256,25,'#ca754a'],[277,9,ivory],[308,41,'#fcc487'],[339,12,'#ffe2a9'],[366,15,'#d38261'],[381,4,'#ffe9d0']]){
   discInk(c,384,384,r,null,color,line)
  }
  for(let j=0;j<21;j++)discInk(c,384,384,288+j*2,null,j%3?'#ffeccc96':'#8d4c5093',1.4)
 });
 const ring=obj(pole,annularPrint(T,1.205,1.905),bands,0,0,0);
 ring.name='ring-bands';ring.rotation.x=-PI/2;
 hotStamp(ring.material);
 // A pair of moons, opposite one another on one inclined mechanical orbit.
 const ecliptic=group(cradle);
 ecliptic.rotation.set(.668,0,.157,'ZXY');
 torus(ecliptic,'gold',0,0,0,2.31,.017).castShadow=false;
 const path=group(ecliptic);
 const moons=[];
 for(const i of [0,1]){
  const lunar=surface(256,128,(c,w,h)=>{
   const rng=random(i+866);
   c.fillStyle=i?'#ff8855':'#8ee5ec';c.fillRect(0,0,w,h);
   for(let j=0;j<57;j++){
    const r=1+7*rng(),x=11+rng()*234,y=rng()*h;
    discInk(c,x,y,r,'#4a24634d','#ffefc691',1.5,.8)
   }
  });
  const orb=obj(path,new T.SphereGeometry(i?.262:.211,28,16),lunar,i?2.31:-2.31,0,0);
  orb.name=i?'ember-moon':'ice-moon';moons.push(orb)
 }
 const gleams=[[-2.46,.184],[-1.55,1.661],[1.717,-1.547],[2.516,-.711]].map(([x,y],i)=>{
  const cut=group(cradle,x,y,-.061);
  const star=k.starSolid(cut,0,0,0,i%2?.102:.149);
  const light=shine(cut,0,0,.057,.86);
  return {star,light}
 });
 return (t,u,power)=>{
  const a=t*PI/6;
  cradle.position.y=2.34+.055*Math.sin(2*a)+.072*power;
  pole.rotation.set(.178+.065*Math.sin(2*a),0,-.371+.081*Math.sin(a)-.09*power,'ZXY');
  globe.rotation.y=a;
  path.rotation.y=a+.14;
  for(const [j,o]of moons.entries())o.rotation.y=(j?-2:3)*a;
  gleams.forEach(({star,light},i)=>{
   star.rotation.z=i*.61+.32*Math.sin(3*a+i);
   light.material.opacity=u*(.495+.286*Math.cos(4*a+i*2.21)+.214*power)
  })
 }
}
Object.assign(makers,{vinyl,orbit});

'use strict';
// The pond unfolds as a sloping page. The fish are single ink prints.
// Their spines travel by arc length, so turns do not stretch the markings.
function koiPrint(c,amber){
 c.save();c.translate(0,200);c.lineCap=c.lineJoin='round';
 const rim=amber?'#7e3724':'#863a2a',light='#fff5da',ink='#17253a';
 function wash(y,size,...colors){
  const g=c.createLinearGradient(0,y,0,y+size);
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g
 }
 const fins=amber?['#ffe59d','#fb841b','#ffb443','#fff2c6']:['#fff2de','#eaa487','#fff6de','#b6dedc'];
 // Long split caudal fin, small pelvic fins and two scalloped fans.
 for(const d of [-1,1]){
  c.save();c.scale(1,d);
  const tail=amber?'M263 12C184 9 156 124 30 130C89 102 62 53 116 31Q66 37 20 9C98 24 144 -33 251 -18Z':
   'M258 17C190 4 122 165 12 130Q76 111 84 63L53 72Q105 10 154 17Q88 20 47 -2Q152 -19 247 -15Z';
  stencil(c,tail,wash(-2,137,...fins),'#ffebca',5);
  for(let i=0;i<8;i++){
   c.beginPath();c.moveTo(236,2+i);
   c.bezierCurveTo(178,10+i*3,134,21+i*11,70-i*3,24+i*14);
   c.strokeStyle=i%2?'#ffe9b19a':'#a651334d';c.lineWidth=2;c.stroke()
  }
  stencil(c,'M432 36Q366 109 295 99Q341 52 348 31Z',wash(38,62,...fins),light,4);
  stencil(c,'M635 59Q637 131 530 162Q491 173 454 170L483 151Q462 146 444 155Q469 74 559 52Z',wash(51,120,...fins),light,5);
  for(let i=0;i<8;i++){
   c.beginPath();c.moveTo(602-i*3,69);
   c.quadraticCurveTo(604-i*14,122-i*5,534-i*10,156-i*2);
   c.strokeStyle=i%2?'#aa513969':'#fffcdfa6';c.lineWidth=2.7;c.stroke()
  }
  c.restore()
 }
 const body=new Path2D('M203 -17C302 -25 389 -82 528 -90C613 -96 708 -74 751 -37Q775 -21 778 0Q775 21 751 37C708 74 613 96 528 90C389 82 302 25 203 17Q220 0 203 -17Z');
 c.save();c.clip(body);
 c.fillStyle=amber?wash(-93,186,'#a63d18','#ff921c','#ffd250','#ff9c18','#b54317'):wash(-90,180,'#b9c7c7','#fff3cf','#fffdf3','#fbe3c8','#8ea8b0');
 c.fillRect(170,-109,630,218);
 const red=wash(-87,176,'#b02719','#fb5020','#ff712c','#e63712','#a71d25');
 if(amber){
  stencil(c,'M309 -70Q325 -15 376 -21Q401 21 340 40L320 90H240Q288 29 280 -25Z M491 -111L556 -67Q542 -4 619 -16L595 24Q549 62 529 11Q464 -33 489 -46Z M429 99Q419 49 474 35L482 41L502 43L539 104Z M665 104Q618 34 672 42L681 27L716 55L746 65Z',ink);
  stencil(c,'M677 -80Q728 -49 786 -59L782 16L754 -4Q715 11 684 -9Z M364 -65Q353 -5 414 25L437 1L426 -63Z M560 97L619 18L647 39L592 97Z',light);
  stencil(c,'M475 -103Q447 -40 464 8Q431 7 396 -31L404 -98Z M597 -98Q552 -32 605 -42Q655 -33 647 -62L660 -84Z M241 -42L264 5L239 43L180 30V-55Z',red)
 }else{
  stencil(c,'M165 -66L279 -28Q304 -16 296 -5Q322 21 298 38L274 81H165Z M352 -75Q367 -4 409 -3Q444 17 401 59L413 88L508 73Q520 40 489 19C459 -21 544 -66 476 -100Z M532 -100C512 -75 502 -24 554 -16C583 -13 568 35 611 22Q639 14 614 -15Q659 -55 624 -94Z M612 102Q611 56 568 44L556 21Q515 21 516 54L544 101Z M665 -84C638 -60 675 -34 648 -14C636 8 661 11 681 18Q719 38 749 5Q775 -40 725 -83Z',red);
  stencil(c,'M337 -44Q323 -29 337 -9Q363 -15 360 -33L351 -59Z M452 -6Q464 -23 489 -23L474 3L450 14Z M581 70L561 51L588 39L616 53L624 83Z',ink)
 }
 for(let x=270;x<618;x+=19)for(let j=-4;j<=4;j++){
  const y=18*j+(Math.round(x/19)%2)*9;
  c.beginPath();c.moveTo(x+11,y-10);c.quadraticCurveTo(x-7,y,x+11,y+10);
  c.strokeStyle=amber?'#fff09a9c':'#ae67243b';c.lineWidth=1.9;c.stroke()
 }
 const gloss=wash(-78,153,'#34212d3a','#fffbcb38','#ffffff00','#452e3340');
 c.fillStyle=gloss;c.fillRect(189,-104,614,211);c.restore();
 c.strokeStyle='#fff1cc';c.lineWidth=4;c.stroke(body);
 stencil(c,'M337 -1Q469 -49 575 -7Q490 3 434 9L406 4Z','#fff9de85','#fff4cfb0',3);
 stencil(c,'M317 0Q425 -17 567 -3',null,rim+'84',3);
 for(const d of [-1,1]){
  c.save();c.scale(1,d);
  stencil(c,'M650 12Q634 59 658 74',null,rim+'bd',4);
  stencil(c,'M656 25Q648 54 673 65',null,'#fff9deac',3);
  discInk(c,715,49,15,ink,light,4,.82,-.53);discInk(c,720,45,4.8,'white');
  stencil(c,'M763 19Q794 43 750 73',null,light,4);
  c.restore()
 }
 stencil(c,'M766 -17Q778 -2 766 17',null,rim,4);
 stencil(c,'M490 -53Q563 -74 610 -53M675 -29L698 -26',null,'#fffbedab',7);
 c.restore()
}
function gardenPath(i=0){
 // Two offset curves, broad at the banks and shallow under the lotus.
 const n=1024,d=[0],x=[],y=[];
 for(let j=0;j<=n;j++){
  const a=2*PI*j/n;
  x.push((i?2.19:2.285)*Math.sin(a)+.097*Math.sin(3*a)+.033*Math.sin(2*a+i));
  y.push((i?.857:.916)*Math.cos(a)-.071*Math.cos(3*a)-.155-.145*Math.max(0,Math.cos(a))**4+.045*Math.sin(2*a+.9*i));
  if(j)d.push(d[j-1]+Math.hypot(x[j]-x[j-1],y[j]-y[j-1]))
 }
 const total=d[n];
 return (u,out)=>{
  const f=(u-Math.floor(u))*total;
  let lo=0,hi=n;
  while(hi>lo+1){
   const m=(lo+hi)>>1;if(d[m]>f)hi=m;else lo=m
  }
  const mix=(f-d[lo])/(d[hi]-d[lo]);
  out.x=x[lo]+(x[hi]-x[lo])*mix;out.y=y[lo]+(y[hi]-y[lo])*mix;
  const a=(lo+mix)*2*PI/n;
  const dx=(i?2.19:2.285)*Math.cos(a)+.291*Math.cos(3*a)+.066*Math.cos(2*a+i);
  const dy=-(i?.857:.916)*Math.sin(a)+.213*Math.sin(3*a)+.58*Math.max(0,Math.cos(a))**3*Math.sin(a)+.09*Math.cos(2*a+.9*i);
  const v=Math.hypot(dx,dy);
  out.nx=-dy/v;out.ny=dx/v;return total
 }
}
// March a fixed-length spine from the gills. The head turns as a unit.
// The swimming wave reaches the tail last, and quiets between strokes.
function koiSpine(i,cols){
 const path=gardenPath(i),v={},length=i?2.42:2.55;
 const total=path(0,v),stride=length/cols,anchor=Math.round(cols*.81);
 const joints=Array.from({length:cols+1},()=>({x:0,y:0,dx:0,dy:0}));
 return (a,power)=>{
  const stroke=(i?12:11)*a+.55*Math.sin(3*a+i)+i*2.1;
  const push=.5+.5*Math.cos(3*a+i*2.1-.62);
  const cruise=a+.5*i*2*PI+.084*Math.sin(2*a+i)+.045*Math.sin(3*a+i*2.1-.9)+.005*Math.sin(2*stroke-.67);
  const distance=cruise/(2*PI)+.28*length/total;
  path(distance,v);
  const start=joints[anchor];
  start.x=v.x;start.y=v.y;
  const hx=v.ny,hy=-v.nx;
  const strength=(.56+.44*push)*(1+.17*power);
  for(let col=0;col<=cols;col++){
   const f=col/cols,j=joints[col];
   path(distance+(col-anchor)*stride/total,v);
   const tail=1-cue(f,.56,.735);
   const dx=hx+(v.ny-hx)*tail,dy=hy+(-v.nx-hy)*tail;
   const angle=.024*Math.sin(stroke+.7)+strength*(.62*(1-f)**2.38+.091*(1-f))*Math.sin(stroke-5.51*(1-f));
   const inv=1/Math.hypot(dx,dy),c=Math.cos(angle)*inv,s=Math.sin(angle)*inv;
   j.dx=dx*c-dy*s;j.dy=dy*c+dx*s
  }
  for(const direction of [-1,1]){
   for(let col=anchor+direction;col>=0&&col<=cols;col+=direction){
    const joint=joints[col],last=joints[col-direction];
    const x=joint.dx+last.dx,y=joint.dy+last.dy,step=direction*stride/Math.hypot(x,y);
    joint.x=last.x+step*x;joint.y=last.y+step*y
   }
  }
  return {joints,length,stroke,push}
 }
}
function swimmingKoi(pool,k,im,i,wakes){
 const cols=48,rows=16,geo=new k.T.PlaneGeometry(1,1,cols,rows);
 const mat=new k.T.MeshBasicMaterial({map:k.texture(im),transparent:true,depthWrite:false,side:k.T.DoubleSide});
 const fish=k.obj(pool,geo,mat,0,0,.038,false);
 fish.name=i?'amber-koi':'porcelain-koi';fish.frustumCulled=false;
 const shade=new k.T.MeshBasicMaterial({map:mat.map,transparent:true,opacity:.27,depthWrite:false,color:0x001324});
 const silhouette=k.obj(pool,geo,shade,.014,-.072,.018,false);silhouette.frustumCulled=false;
 silhouette.renderOrder=1;fish.renderOrder=2;
 const position=geo.attributes.position,spine=koiSpine(i,cols);
 return(a,power)=>{
  const {joints,length,stroke,push}=spine(a,power);
  const depth=.5+.5*Math.cos(2*a+i*2.6);
  shade.opacity=.17+.14*depth;mat.opacity=.914+.082*depth;
  silhouette.position.y=-.056-.056*(1-depth);
  wakes[2*i]=joints[8].x;wakes[2*i+1]=joints[8].y;
  const paddle=(i?8:7)*a+i*1.7+.33*Math.sin(3*a+i);
  for(let col=0;col<=cols;col++){
   const f=col/cols,{x,y,dx,dy}=joints[col];
   const fans=cue(f,.49,.613)*(1-cue(f,.684,.82));
   const tail=1-cue(f,.025,.301);
   for(let j=0;j<=rows;j++){
    const w=.5-j/rows,direction=Math.sign(w);
    // Only the silhouette outside the gill moves with the pectoral fins.
    const tip=fans*cue(Math.abs(w),.19,.398);
    const beat=paddle+direction*.67+f*1.6;
    const fan=tip*(.156+.045*push);
    const caudal=tail*(.078*Math.cos(stroke-5.58)+.038*Math.sin(stroke-4.92+direction*.61));
    const across=length*.505*w*(1+caudal+fan*(Math.sin(beat)-.27));
    const along=.46*fan*Math.cos(beat)-.034*tail*Math.cos(stroke+2.6*direction);
    position.setXYZ(j*(cols+1)+col,x-dy*across+dx*along,y+dx*across+dy*along,0)
   }
  }
  position.needsUpdate=true
 }
}

function satinPetal(k,layer){
 const h=448,w=236;
 const im=surface(w,h,c=>{
  const g=c.createLinearGradient(0,0,0,h);
  const colors=[
   ['#da285b','#ff6898','#ffacc2','#ffe8d9','#ff9e72'],
   ['#ff4374','#ff8faf','#ffe2d6','#fff3e9','#ffab49'],
   ['#ff839c','#ffd3ce','#fff5e0','#fffbd4','#eb8c25']
  ][layer];
  colors.forEach((col,i)=>g.addColorStop(i/4,col));c.fillStyle=g;c.fillRect(0,0,w,h);
  const fold=c.createLinearGradient(0,0,w,0);
  for(const [v,col]of [[0,'#fff6d8'],[.026,'#ffc1c877'],[.16,'#a92d5322'],[.45,'#fff6eb18'],[.51,'#fff6e962'],[.69,'#fff0dc19'],[.92,'#8a103322'],[1,'#ffeece']])fold.addColorStop(v,col);
  c.fillStyle=fold;c.fillRect(0,0,w,h);
  for(let i=-9;i<=9;i++){
   c.beginPath();c.moveTo(w*.5+i*11.5,0);
   c.quadraticCurveTo(w*.5+i*15,h*.42,w*.5+i*7,h);
   c.strokeStyle=i%2?'#b2224a30':'#fff2c947';c.lineWidth=i?1.4:3.6;c.stroke()
  }
  varnish(c,w,h,.038)
 });
 const mat=new k.T.MeshPhongMaterial({map:k.texture(im),side:k.T.DoubleSide,
  specular:0x391919,shininess:22,emissive:0x8c495d,emissiveMap:k.texture(im)});
 const mesh=new k.T.PlaneGeometry(1,1,12,22),p=mesh.attributes.position;
 for(let i=0;i<p.count;i++){
  const f=p.getY(i)+.5,s=p.getX(i)*2;
  const width=.014+.477*Math.sin(PI*f)**.78*(.95+.15*f);
  const lift=.50*f-.269*Math.sin(PI*f)+.156*Math.sin(f*PI*2)+.19*s*s*Math.sin(PI*f);
  p.setXYZ(i,s*width,lift,1.53*f+.113*Math.sin(PI*f)-.15*s*s*Math.sin(PI*f))
 }
 mesh.computeVertexNormals();
 return {mesh,mat}
}
function openLotus(g,k){
 const petals=[];
 const bloom=k.group(g,0,2.8,-.733);
 bloom.name='water-lotus';bloom.scale.set(1,.936,.64);
 const tiers=[[11,1.106,1.075,.044],[9,.946,1.045,.394],[7,.751,.926,.793]];
 for(const [layer,[num,len,breadth,angle]]of tiers.entries()){
  const {mesh,mat}=satinPetal(k,layer);
  for(let j=0;j<num;j++){
   const a=(j+.5*layer+.22)*2*PI/num;
   const fan=k.group(bloom,0,layer*.056,0);fan.rotation.y=a;
   const o=k.obj(fan,mesh,mat,0,0,.105+layer*.043);
   o.name='lotus-petal';o.scale.set(breadth,1,len*(.978+.039*Math.sin(j*34+layer)));
   // The lower lip opens a little wider, exposing the stamens to the viewer.
   petals.push({o,a,layer,tilt:angle-.142*Math.cos(a)+.042*Math.cos(5*a)})
  }
 }
 const heart=k.group(bloom,0,.26,0);
 const tips=[],stems=[];
 for(let i=0;i<42;i++){
  const angle=2*PI*i/42,dx=Math.cos(angle),dz=Math.sin(angle);
  const h=.316+.065*Math.sin(i*6.6)+.052*(i%2);
  const r=.398+.074*Math.cos(i*2.48);
  tips.push([r*dx,h,r*dz,.035,.076,.035]);
  stems.push([r*.827*dx,h*.5,r*.827*dz,.013,h*.61,.013,-dx*.37,dz*.37])
 }
 k.batch(heart,k.pearl,'#f39a12',stems,false);
 k.batch(heart,k.pearl,'#ffd462',tips,false);
 k.cyl(heart,'#f9a623',0,.186,0,.082,.256,.256);
 k.ball(heart,'#ffc33e',0,.311,0,.258,.06,.254);
 for(let i=0;i<11;i++){
  const a=i*PI*2/11;k.ball(heart,'#a8601e',.182*Math.sin(a),.356,.182*Math.cos(a),.028,.014,.028)
 }
 const lamp=k.shine(heart,0,.45,.063,1.29,.52);
 return(a,level,power)=>{
  const inhale=.5+.5*Math.sin(3*a-.62);
  bloom.rotation.x=.185+.033*Math.sin(2*a);
  bloom.rotation.y=.054*Math.sin(a);
  bloom.position.y=2.806+.033*Math.cos(4*a);
  for(const {o,layer,tilt,a:angle}of petals){
   const v=cue(level,layer*.117,.743+layer*.115);
   const open=.111*inhale+.04*Math.sin(3*a+angle*.97)+.146*power;
   o.rotation.x=-1.013+(1.013-tilt+open)*v
  }
  lamp.material.opacity=level*(.43+.28*inhale+.28*power)
 }
}
function blueWater(c,w,h){
 c.fillStyle=enamel(c,h,'#104955','#137982','#095465','#052944');c.fillRect(0,0,w,h);
 const rng=random(301);
 for(let i=0;i<78;i++){
  c.save();c.translate(rng()*w,rng()*h);c.scale(1,.53);
  const r=70+260*rng(),g=c.createRadialGradient(0,0,9,0,0,r);
  g.addColorStop(0,i%3?'#27e2b016':'#07243358');g.addColorStop(1,'#14595900');
  c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()
 }
 for(let j=0;j<628;j++){
  const x=rng()*w,y=rng()*h;
  const reflection=Math.abs(w/2-x)<w*(.036+.084*rng())&&y<h*.53;
  const len=9+125*rng();
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+.56*len,y-3-rng()*5,x+len,y);
  c.quadraticCurveTo(x+.48*len,y-2,x,y);
  c.fillStyle=reflection?'#ffe18d96':j%3?'#6adde158':'#00274044';c.fill()
 }
 for(let i=0;i<34;i++){
  const x=rng()*w,y=rng()*h;
  if(i%4)discInk(c,x,y,1.5+2*rng(),'#fff4bc9e');
  else {star(c,x,y,9,ivory,4);ray(c,x,y,39,.67)}
 }
 for(const side of [-1,1]){
  c.save();if(side>0){c.translate(w,0);c.scale(-1,1)}
  for(const [x,y,r,a] of [[43,88,126,.51],[171,24,96,.24],[45,h-90,100,-.7],[173,h-19,106,-.86],[235,h-140,62,-.9]]){
   pondLeaf(c,x,y,r,a+side*.23)
  }
  c.restore()
 }
 varnish(c,w,h,.052)
}
function pondLeaf(c,x,y,r,angle){
 c.save();c.translate(x,y);c.scale(r/100,r/100);c.rotate(angle);
 const g=c.createRadialGradient(-13,0,4,0,0,124);
 g.addColorStop(0,'#b6c969');g.addColorStop(.38,'#609852');g.addColorStop(1,'#0e5150');
 const d='M-11 3L101 -17Q95 -62 69 -69Q43 -97 12 -87Q-37 -101 -63 -65Q-108 -52 -99 -9Q-114 33 -73 47Q-61 86 -11 82Q32 105 54 75Q99 68 97 23Z';
 c.save();c.translate(5,10);stencil(c,d,'#00193284');c.restore();
 stencil(c,d,g,'#9abe70',2.3);
 for(let j=0;j<16;j++){
  const a=.32+5.65*j/15;c.beginPath();c.moveTo(-11,3);c.quadraticCurveTo(33*Math.cos(a+.24),44*Math.sin(a+.24),86*Math.cos(a),76*Math.sin(a));
  c.strokeStyle='#c0dc887b';c.lineWidth=1.67;c.stroke()
 }
 for(const [u,v,s] of [[-52,27,9],[-49,8,4],[35,-41,5]]){
  discInk(c,u,v,s,'#1a5b5c70','#bbefc6',1.83);discInk(c,u-2,v-2,s*.32,ivory)
 }
 c.restore()
}
function pondWater(pool,k,im,wakes){
 const T=k.T,clock={value:0},energy={value:0};
 const water=new T.MeshBasicMaterial({map:k.texture(im),side:T.DoubleSide});
 water.onBeforeCompile=shader=>{
  shader.uniforms.pondWake={value:wakes};shader.uniforms.pondTime=clock;shader.uniforms.pondPower=energy;
  shader.fragmentShader='uniform vec4 pondWake; uniform float pondTime; uniform float pondPower;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   vec2 uv=vMapUv, p=(uv-.5)*vec2(7.14,3.59);
   float a=pondTime;
   float d=distance(p,vec2(0.,1.43));
   float m=1.-smoothstep(2.42,3.57,abs(p.x));
   float light=sin(11.*p.x+4.*a+37.*uv.y)+.47*cos(19.*p.x-3.*a+47.*uv.y);
   uv.y+=m*(.0027*light+.004*sin(24.*uv.y+3.*a));
   uv.x+=.007*m*sin(37.*uv.y-3.*a);
   vec3 poolColor=texture2D(map,uv).rgb;
   float glints=pow(max(0.,sin(3.9*p.x+a+.28*light+11.*uv.y)*cos(35.*p.y-2.*a+.20*light)),10.);
   float moon=smoothstep(.58,.97,cos(52.*p.y+light*.46+a*3.))*exp(-abs(p.x+.28*light)*3.47)*uv.y;
   float ripples=smoothstep(.77,1.,sin(19.*d-4.*a+.33*light))*smoothstep(.04,.69,light);
   float ring=(.077+.27*pondPower)*ripples*(1.-smoothstep(.39,2.94,d));
   poolColor+=vec3(.95,.65,.22)*(.46*moon+.24*glints)+vec3(.47,.88,.83)*ring;
   float tail=min(distance(p,pondWake.xy),distance(p,pondWake.zw));
   float wakes=smoothstep(.74,1.,cos(26.*tail-14.*a+light*.51))*(1.-smoothstep(.20,.73,tail));
   poolColor+=vec3(.28,.76,.93)*wakes*(.12+.16*pondPower);
   diffuseColor.rgb*=poolColor;
  `)
 };
 const sheet=k.panel3(pool,water,0,0,0,7.14,3.59,false);sheet.name='pond-water';
 return(a,power)=>{clock.value=a;energy.value=power}
}

// The flower on the jacket and both side prints use the same petal outlines.
function lotusInk(c,x,y,s,bud=false){
 c.save();c.translate(x,y);c.scale(s,s);
 const count=bud?3:7;
 for(let i=0;i<3;i++){
  const n=count-i*2;
  for(let j=0;j<n;j++){
   const a=j-(n-1)*.5;
   c.save();c.rotate(a*(bud?.26:.46)+.06*i);c.scale((bud?.87:1)-i*.09,1-i*.286);
   const g=c.createLinearGradient(0,-148,0,1);
   g.addColorStop(0,i?'#ee496b':'#c22853');g.addColorStop(.55,i?'#ffb6b3':'#fc708b');g.addColorStop(.95,'#fff6c6');
   stencil(c,'M0 7C-46 -8 -53 -65 0 -147C54 -63 44 -12 0 7Z',g,'#ffe6b9',3);
   for(let m=-2;m<=2;m++){
    c.beginPath();c.moveTo(0,-7);c.quadraticCurveTo(m*21,-53,0,-140);
    c.strokeStyle='#ffeecc74';c.lineWidth=1.66;c.stroke()
   }
   c.restore()
  }
 }
 if(!bud)for(let i=-5;i<=5;i++){
  const a=i*.21;discInk(c,37*Math.sin(a),-27*Math.cos(a),5,'#ffbe26',ivory,1.72)
 }
 c.restore()
}
function pondBadge(c){
 c.save();c.translate(0,-101);c.scale(1,.47);
 pondLeaf(c,-47,0,135,.62);pondLeaf(c,77,8,112,2.6);c.restore();
 lotusInk(c,0,-128,1.26);
 for(const d of [-1,1])star(c,d*144,-265,16,foil,4)
}
function gardenSky(c,w,h){
 const rng=random(701);
 c.fillStyle=enamel(c,h,'#071a3b','#07516c','#4ab5ac','#ffce8a','#11566c');c.fillRect(0,0,w,h);
 const g=c.createRadialGradient(570,150,74,570,150,314);
 g.addColorStop(0,'#ffeeb4bc');g.addColorStop(.45,'#ffd1794f');g.addColorStop(1,'#ffa05200');c.fillStyle=g;c.fillRect(0,0,w,h);
 discInk(c,570,150,81,'#ffeeb9','#fff7d5',4);
 for(let i=0;i<97;i++){
  const x=40+rng()*(w-80),y=36+rng()*254;
  if(Math.hypot(x-570,y-150)<103)continue;
  if(i%11)discInk(c,x,y,1+rng()*2,'#fff3c6ab');
  else {star(c,x,y,9,ivory,4);ray(c,x,y,32,.44)}
 }
 for(let i=0;i<14;i++){
  const x=rng()*w-89,y=178+rng()*226;
  panel(c,x,y,72+234*rng(),1.3+rng()*5,7,'#ffecb04e')
 }
 stencil(c,'M0 224L79 175Q135 182 174 260L259 309L330 271L468 386L630 335L718 360L866 199L982 308L1140 189V850H0Z','#428b91');
 stencil(c,'M0 248L190 384L293 351L512 491L716 447L789 354L833 366L986 250L1140 331V850H0Z','#1e6577');
 stencil(c,'M0 316L87 286L184 398L286 435L341 494L583 548L854 485L970 401L1058 379L1140 247V850H0Z','#0d4456');
 for(const side of [1,-1]){
  c.save();if(side<0){c.translate(w,0);c.scale(-1,1)}
  for(let i=0;i<26;i++){
   const x=rng()*342,y=309+x*.66+rng()*63;
   const hh=22+rng()*64;
   stencil(c,'M'+x+' '+y+'l-25 '+hh+'h54Z','#0d4252')
  }
  c.restore()
 }
 panel(c,10,10,w-20,h-20,10,null,'#d1a562',4);varnish(c,w,h,.077)
}
function gardenWing(c,side){
 const rng=random(side+123);
 // Sword-shaped reeds, two separate lotus buds and a veined rosette.
 for(let i=0;i<15;i++){
  c.save();c.translate(85+262*rng(),449);c.rotate(-.41+.61*rng());
  c.scale(.66+rng()*.45,.41+.61*rng());
  stencil(c,'M-4 0Q-86 -221 -30 -354Q-37 -181 14 -61L13 0Z',i%2?'#186555':'#237569','#95b360',3);
  c.restore()
 }
 for(const [x,y,s,t] of [[135,193,.9,-.18],[284,322,.63,.28]]){
  c.save();c.translate(x,y);c.rotate(t);panel(c,-4,0,8,366,2,'#96b656');
  lotusInk(c,0,1,s,true);c.restore()
 }
 for(const [x,y,r] of [[75,408,98],[221,406,133],[331,437,80]]){
  c.save();c.translate(x,y);c.scale(1,.46);pondLeaf(c,0,0,r,.28+rng());c.restore()
 }
 lotusInk(c,182,380,.91);varnish(c,400,450,.06)
}
function gardenBoughs(c){
 for(const side of [-1,1]){
  c.save();if(side>0){c.translate(1536,0);c.scale(-1,1)}
  const rng=random(1944+side);
  stencil(c,'M9 1024Q129 837 86 535C65 301 143 141 421 88L530 36L473 93L665 47Q488 108 372 125Q312 154 293 219L329 127C134 229 164 364 175 464Q217 721 137 1024Z','#1a333a','#8f713e',5);
  stencil(c,'M54 1024Q158 867 125 567Q62 274 256 166Q113 308 163 533Q202 815 84 1024Z','#31544c');
  for(let i=0;i<16;i++){
   const t=i/16,x=95+t*501,y=39+(1-t)**2*168+rng()*48;
   const length=(128+rng()*314)*(1-.64*t);
   c.save();c.translate(x,y);c.rotate((t-.42)*.32);c.scale(1,length/320);
   stencil(c,'M0 0Q41 136 -6 311',null,'#96af65',3.5);
   for(let j=0;j<12;j++){
    c.save();c.translate(Math.sin(j*PI/13)*18,6+j*25);
    c.scale(j%2?1:-1,1);
    stencil(c,'M0 0Q38 4 43 74Q27 55 0 0Z',j%2?'#368879':'#1a6b63','#82ae68',2);
    c.restore()
   }
   c.restore()
  }
  for(let j=0;j<81;j++){
   const t=rng();
   c.save();c.translate(89+504*t,61+133*(1-t)**2+rng()*68);c.rotate(.92+rng()*2.8);c.scale(.44+rng()*.51,.58+rng()*.5);
   stencil(c,'M0 0Q-42 -50 -3 -122Q44 -71 0 0Z',j%3?'#164e4b':'#226566','#4d936c',2);
   stencil(c,'M0 0L-1 -109',null,'#86a55f',2);c.restore()
  }
  c.restore()
 }
 varnish(c,1536,1024,.056)
}
function hangingLight(c){
 panel(c,86,0,6,154,2,'#ffc36b');panel(c,84,305,11,95,3,'#d75634');
 stencil(c,'M88 285Q60 357 68 409L88 399L104 411L108 362Z','#fb6135',foil,3);
 panel(c,58,314,61,19,4,'#6a2a28',foil,3);
 const g=c.createRadialGradient(87,226,18,89,234,115);
 g.addColorStop(0,'#fffbc1');g.addColorStop(.51,'#ffb747');g.addColorStop(.88,'#e44320');g.addColorStop(1,'#a7191b');
 stencil(c,'M58 131Q-36 234 58 314L119 314Q215 234 119 131Z',g,'#ffdb80',5);
 for(let j=-2;j<=2;j++){
  c.beginPath();c.moveTo(89+12*j,134);c.quadraticCurveTo(89+50*j,241,89+12*j,313);c.strokeStyle='#c6542277';c.lineWidth=3;c.stroke()
 }
 panel(c,56,116,67,18,4,'#7a3226',foil,4)
}
function gardenLanterns(g,k){
 const paper=surface(180,420,hangingLight);
 const lamps=[[-2.87,4.27,.94],[2.82,4.34,1.07],[2.124,4.63,.664]].map(([x,y,s])=>{
  const knot=k.group(g,x,y,.082);
  knot.scale.setScalar(s);
  const material=new k.T.MeshBasicMaterial({map:k.texture(paper),side:k.T.DoubleSide,alphaTest:.38});
  k.panel3(knot,material,0,-.95,0,.814,1.9,false);
  return {knot,glow:k.shine(knot,0,-1.033,.019,2.22)}
 });
 return(a,u,power)=>lamps.forEach(({knot,glow},i)=>{
  knot.rotation.z=.075*Math.sin(3*a+2*i)+.045*power;
  glow.material.opacity=u*(.61+.17*Math.cos(5*a+i)+.2*power)
 })
}
function gardenPrints(){
 return {water:surface(1536,768,blueWater),fish:[0,1].map(i=>surface(800,400,c=>koiPrint(c,i)))}
}
function lotus(g,k,art){
 const pool=k.group(g,0,1.248,-.257);
 pool.rotation.x=-.83;
 const wakes=new Float32Array(4);
 const water=pondWater(pool,k,art.pond.water,wakes);
 const swim=art.pond.fish.map((im,i)=>swimmingKoi(pool,k,im,i,wakes));
 // Visually join the illustrated tree roots to the folded water.
 const bank=surface(384,314,c=>{
  c.save();c.translate(199,237);c.scale(1,.57);
  pondLeaf(c,-68,0,119,.07);pondLeaf(c,73,19,93,.68);c.restore();
  c.save();c.translate(143,219);c.rotate(.23);lotusInk(c,0,0,1.19,true);c.restore()
 });
 for(const side of [-1,1]){
  const cluster=k.panel3(pool,bank,side*3.324,.59,.069,1.03,.821,false);
  cluster.scale.x*=-side;cluster.receiveShadow=false
 }
 const flowers=openLotus(g,k);
 const leaf=surface(748,268,c=>{
  c.save();c.translate(378,139);c.scale(1,.51);
  pondLeaf(c,-151,8,179,-.86);pondLeaf(c,162,-18,166,3.63);pondLeaf(c,8,60,159,1.14);c.restore()
 });
 const pads=k.panel3(g,leaf,0,2.681,-.848,3.884,.976,false);
 pads.rotation.x=-.64;pads.receiveShadow=false;
 const shadow=k.panel3(pool,new k.T.MeshBasicMaterial({map:k.texture(leaf),transparent:true,opacity:.62,depthWrite:false,color:0x001726}),0,1.55,.011,3.9,.58,false);
 const fireflies=Array.from({length:9},(_,i)=>k.shine(g,0,0,.343,.226+i%3*.09));
 return(t,level,power)=>{
  const phase=(t+2.86)*PI/7;
  water(phase,power);for(const f of swim)f(phase,power);
  flowers(phase,level,power);
  pads.position.y=2.681+.027*Math.sin(4*phase);
  shadow.material.opacity=.54+.07*Math.sin(4*phase);
  for(const [i,o]of fireflies.entries()){
   o.position.x=(i%2?1:-1)*(1.421+.178*i)+.25*Math.sin(phase*2+i);
   o.position.y=2.047+.39*(i%6)+.234*Math.sin(phase*3+i*2.31);
   o.material.opacity=level*(.5+.48*Math.sin(i*2.41+4*phase))
  }
 }
}
makers.lotus=lotus;

'use strict';
// Die-cut scenery is printed once on the transparent front sheet. Artwork uses
// local coordinates, with the left and right pieces hinged at their inner edge.
function drawVenue(c,id,w=1536,h=1024){printScenery(c,id,0,w,h)}
function drawWing(c,id,side,w=400,h=450){printScenery(c,id,side,w,h)}
function printScenery(c,id,wing,w,h){
 const cream='#fff1cf',gold='#efb755',light='#ffdb89',plum='#551e42',blue='#25465d',snow='#edf9ff';
 const rect=(x,y,a,b,color,r=0,line,weight=3)=>panel(c,x,y,a,b,r,color,line,weight);
 function path(d,fill,stroke,l=4){
  const p=new Path2D(d);
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=l;c.stroke(p)}
 }
 function dot(x,y,r,f,s,l=3){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=f;c.fill();
  if(s){c.lineWidth=l;c.strokeStyle=s;c.stroke()}
 }
 function place(x,y,s,paint,angle=0){
  c.save();c.translate(x,y);c.scale(s,s);c.rotate(angle);paint();c.restore()
 }
 function wash(y,h,...cols){
  const g=c.createLinearGradient(0,y,0,h+y);
  cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));return g
 }
 function mirror(side,span,draw){
  c.save();if(side>0){c.translate(span,0);c.scale(-1,1)}draw(side);c.restore()
 }
 function puff(x,y,s,tint){
  place(x,y,s,()=>{
   path('M0 155Q-1 94 65 91C49 9 174 -39 208 72Q232 19 280 42Q316 48 321 97Q392 83 398 155Z',wash(0,157,cream,tint),light);
   path('M12 131H368M51 147H376M81 118Q87 63 155 68Q171 117 235 96',null,cream,5);
   path('M28 168H290M90 180H316M48 192H166',null,gold,5)
  })
 }
 function deco(side){
  const rose='#bc544d',coral='#e88a6d';
  if(wing){
   puff(65,side>0?130:67,.82,coral);puff(2,205,.82,'#fcb984');puff(18,303,.94,rose);return
  }
  // Descending fan of engraved brass with a peach enamel inlay.
  for(let i=0;i<5;i++){
   const x=10+i*44,y=395-i*64;
   rect(x,y,47,1024-y,wash(y,510,coral,rose,plum),6,light);
   rect(x+20,y+28,4,477,gold);star(c,x+23,y+10,15,cream,4)
  }
  path('M181 144L250 55L319 144L250 318Z',plum,light,7);
  path('M201 143L250 74L299 143L250 260Z',rose,gold);
  star(c,250,150,59,cream,4);
  path('M250 310V655M285 260V516M317 220V441',null,gold,6);
  for(let i=0;i<3;i++)star(c,250+i*34,[643,516,441][i],19,light,4);
  puff(78,side<0?580:443,.76,coral);puff(5,681,.78,'#ffba99');puff(30,801,1.01,rose);
  path('M275 116L661 50H769V78H670L275 155Z',wash(50,90,rose,plum),light);
  path('M319 170L635 98H769',null,gold,5)
 }
 function leaf(x,y,s,a,color){
  place(x,y,s,()=>{
   path('M0 0C-64 -52 -24 -103 0 -130Q62 -53 0 0Z',color,'#91c783',3);
   path('M0 1Q14 -52 0 -124Q-49 -58 0 1','#ffeab534');
   path('M0 0L0 -117M0 -33L-17 -56M0 -72L14 -92',null,'#f2d58f',2.4)
  },a)
 }
 function blossom(x,y,s,hue){
  place(x,y,s,()=>{
   for(let i=0;i<5;i++){
    c.rotate(2*Math.PI/5);
    path('M0 6C-62 -28 -30 -80 0 -57C29 -80 60 -33 0 6',wash(-63,69,cream,hue),cream,2);
    path('M0 -42V-17',null,hue,4)
   }
   dot(0,0,14,gold,cream)
  })
 }
 function plant(x,y,s,hue){
  place(x,y,s,()=>{
   for(let j=-3;j<=3;j++)leaf(0,0,1.7-.22*Math.abs(j),j*.398,j%2?'#185951':'#418161');
   for(let j=-1;j<=1;j++)blossom(j*64,j===0?-134:-76,j===0?.69:.53,hue)
  })
 }
 function conservatory(side){
  const iron='#284f4d',rose=side<0?'#cd376d':'#aa5182';
  if(wing){
   plant(252,339,1.48,rose);
   path('M127 336H368L324 449H168Z',wash(334,117,'#ffbe88','#993636'),light);
   rect(105,324,284,27,'#bd6945',8,gold);
   for(let i=0;i<6;i++)rect(175+i*28,360,9,74,'#ffcc88',3);
   plant(83,459,.8,rose);return
  }
  path('M56 366L254 175L440 220L768 54V165L437 307L260 263L140 396V997H56Z',wash(59,494,'#eff9bda8','#83ccb9b0','#327f7f99'),gold,6);
  path('M49 367L251 174L444 217L769 54M69 460L261 259L453 299L769 164M69 465V990M244 187V870M162 262V807M440 217V304M552 168V256M661 114V206M768 50V164',null,iron,21);
  path('M49 361L251 168L444 211L769 48M69 454L261 253L453 293L769 158M62 366V990M237 181V874M155 264V820M434 215V294M546 164V253M655 114V207M762 50V164',null,light,5);
  path('M63 540H249M75 661L239 486M74 470L239 649M63 639H249',null,iron,12);
  for(const [x,y]of [[251,174],[440,217],[69,460]])dot(x,y,19,light,iron,5);
  path('M244 185Q335 319 305 540M257 184Q393 386 559 332',null,iron,8);
  for(let i=0;i<9;i++){
   leaf(302,262+i*31,.76-i*.027,i%2?2.08:-2.35,i%2?iron:'#639960');
   leaf(293+i*33,239+i*23-i*i*1.4,.58,i%2?1.32:2.48,i%2?'#316f58':'#629758')
  }
  for(let i=0;i<3;i++)blossom(221+i*46,222+i*39,i===0?.87:.59,rose);
  plant(136,826,1.15,rose);plant(228,1033,1.35,rose);plant(65,1000,.76,'#ce7249')
 }
 function macaron(x,y,s,col){
  place(x,y,s,()=>{
   rect(-68,-37,136,74,col,36,cream);
   rect(-73,-16,146,32,col,9,'#753849');
   rect(-74,-6,148,12,cream,5);
   path('M-39 -23Q-13 -34 31 -25',null,'#ffffff96',6)
  })
 }
 function sweets(side){
  const red='#bd355b',mint='#5dc0ae',mauve='#96507d',choc='#653045';
  if(wing){
   for(const [x,y,r]of [[114,155,-.23],[251,113,.13]]){
    path('M198 448L'+x+' '+y,null,cream,15);dot(x,y,92,cream,gold,5);
    place(x,y,1,()=>{
     for(let i=0;i<9;i++){
      c.rotate(Math.PI*2/9);path('M0 0Q9 -55 0 -89Q17 -89 32 -83Q38 -56 0 0',x===114?red:mint)
     }
    },r)
   }
   for(let j=0;j<3;j++)macaron(207,406-j*65,1.07,[mint,mauve,red][j]);return
  }
  rect(72,175,246,844,wash(175,842,'#8d334b',choc),14,light,7);
  rect(99,317,192,555,wash(313,580,'#6c3650','#e48974'),85,light,7);
  for(let i=0;i<3;i++){
   const y=489+i*167;
   for(let j=0;j<2;j++)macaron(195,y-j*58,.83,[mint,red,'#f7b251',mauve][(i+j+(side>0?1:0))%4]);
   rect(87,y+32,217,20,choc,8,light)
  }
  rect(82,899,229,94,red,9,gold,5);star(c,196,946,38,cream,4);
  rect(73,61,699,122,red,20,light,7);
  rect(96,79,681,77,choc,16,gold);
  for(let j=0;j<14;j++)dot(111+49*j,113,8,light);
  for(let j=0;j<8;j++){
   const x=76+j*87,xx=5+j*96;
   path('M'+x+' 156h87L'+(xx+96)+' 272q-48 99 -96 0Z',j%2?wash(159,149,'#e45970',red,'#9a204c'):wash(159,151,'#fff8d8','#fdd89f',cream),light,3);
   dot(xx+48,292,8,j%2?light:red)
  }
 }
 function townhouse(x,y,width,col,roof,tall=false){
  const a=width/2;
  rect(x,y,width,1030-y,col,1,blue);
  rect(x+width*.68,y,width*.32,1030-y,'#0a243351');
  place(x+a,y,1,()=>{
   path('M-'+(a+7)+' 0L0 -'+roof+'L'+(a+7)+' 0Z',blue,light);
   path('M-'+(a+7)+' -1L0 -'+roof+'L'+(a+7)+' -1',null,snow,13);
   dot(0,-roof*.35,14,light,blue);
   if(tall){
    path('M0 -'+roof+'v-81',null,gold,7);dot(0,-roof-81,10,light);
    dot(0,63,49,cream,gold,7);path('M-25 39L0 63L30 42',null,blue,8)
   }
  });
  for(let i=0,yy=y+(tall?144:36);yy<1006;yy+=91,i++){
   for(let j=0;j<3;j++){
    const xx=x+width*(j+.5)/3;
    rect(xx-12,yy,24,46,(j+2*i)%4===0?'#1b324c':wash(yy,45,cream,'#ffab47'),4,blue,3);
    rect(xx-18,yy+47,36,6,snow)
   }
   rect(x,yy+69,width,3,'#ffffff90')
  }
 }
 function district(side){
  if(wing){
   townhouse(14,side<0?210:169,159,'#336b74',89);
   townhouse(177,side<0?157:238,196,'#a94c48',111);
   path('M4 450Q46 325 237 400Q342 401 390 353V450Z',snow);return
  }
  townhouse(95,side<0?402:542,187,side<0?'#356970':'#983f47',side<0?204:137,side<0);
  townhouse(257,side<0?692:479,151,'#2c596d',116);
  townhouse(12,720,166,'#7d4150',125);
  townhouse(161,side>0?730:838,153,'#39887f',99);
  path('M16 1026Q58 939 213 965Q358 927 486 1026Z',snow)
 }
 function pavilion(side){
  const scarlet=side<0?'#c12843':'#d34744',ink='#2b2747';
  if(wing){
   path('M48 164H336V445H48Z',ink,light,6);
   rect(83,213,220,140,'#96374a',4,gold);
   for(let j=0;j<5;j++)star(c,102+j*45,258+j%2*40,22,cream);
   for(let j=0;j<7;j++)rect(19+49*j,103,49,87,j%2?scarlet:cream,9,gold);
   rect(39,351,312,93,scarlet,3,light,6);
   for(let i=0;i<9;i++)dot(60+i*34,398,8,light);
   path('M22 100L195 19L366 100Z',ink,gold,5);star(c,195,64,33,light);return
  }
  const y=side<0?241:317;
  place(211,y,1,()=>{
   path('M0 48V-132',null,light,8);
   path('M0 -121Q58 -157 144 -94L93 -99L115 -65Q31 -98 0 -70Z',scarlet,gold);
   dot(0,-140,12,light);
   rect(-169,405,338,424,ink,2,gold);
   path('M-93 413L-25 434L-68 664L-90 820H-158V412Z',scarlet,light);
   path('M93 413L25 434L68 664L90 820H158V412Z',scarlet,light);
   for(let j=0;j<9;j++){
    const x=-198+44*j,col=j%2?cream:scarlet;
    if(j<=1||j>=7)rect(x+(j<4?30:-30),374,45,416,col);
    path('M0 0Q'+(x*.24)+' 268 '+x+' 374v31q22 72 44 0v-31Q'+((x+44)*.24)+' 268 0 0Z',col,gold,3);
    dot(x+22,401,8,light,ink,2)
   }
   path('M-197 374H197M-27 435L-71 672M27 435L71 672',null,light,8);
   star(c,0,57,43,light)
  })
 }
 function mountains(side){
  const rock='#414477',ice='#accfed';
  function peak(x,y,s,color){
   place(x,y,s,()=>{
    path('M-132 681L-95 324L0 0L75 142L109 128L291 538L326 807Z',wash(65,587,color,rock,blue),ice);
    path('M0 9L-55 331L-21 281L-115 623L124 653L53 243L40 260Z','#2538668f');
    path('M-92 319L0 0L75 142L109 128L193 325L84 217L55 269L9 142L-26 257L-37 205Z',snow);
    path('M0 4L55 270L9 142L-26 257L-37 205L-92 319Z',ice)
   })
  }
  if(wing){
   peak(85,115,.52,ice);peak(193,19,.58,'#839bce');
   path('M3 449L32 334Q114 273 182 358Q289 383 379 290L399 450Z',snow);return
  }
  peak(209,side>0?328:158,1.02,'#91b8e4');
  peak(120,side>0?499:531,.78,'#706aa4');
  place(4,835,1,()=>{
   path('M0 190V0H468V190H426V130A75 75 0 0 0 276 130V190H193V130A75 75 0 0 0 43 130V190Z',wash(0,180,'#d18766','#723449'),light,5);
   for(let x of [118,351])for(let j=-4;j<=4;j++){
    place(x,130,1,()=>rect(-12,-99,24,21,'#ffc295',1),j*.329)
   }
   rect(0,-9,464,21,snow,7);rect(0,9,464,12,blue)
  })
 }
 const paint=({3:deco,4:conservatory,6:sweets,7:district,9:pavilion,10:mountains})[id];
 if(!paint)return;
 c.save();c.scale(w/(wing?400:1536),h/(wing?450:1024));c.lineJoin='round';c.lineCap='round';
 if(wing)mirror(wing,400,paint);
 else{
  mirror(-1,1536,paint);mirror(1,1536,paint);
  if(id===3||id===6||id===4){
   const y=id===3?86:id===6?114:98;
   const r=id===6?90:65;
   dot(768,y,r,plum,light,6);dot(768,y,r-10,id===4?'#365c52':'#bd4957',gold,4);
   if(id===4)blossom(768,y,.82,'#e5839d');
   if(id===3){
    for(let i=0;i<16;i++)place(768,y,1,()=>path('M-5 -29L0 -52L5 -29Z',light),i*Math.PI/8);
    dot(768,y,25,cream)
   }
   if(id===6)macaron(768,y,.84,'#7daaa0')
  }
 }
 c.restore();varnish(c,w,h,.085)
}

'use strict';
function cityBadge(c,x,y,h,t=0,power=0){
 c.save();c.translate(x,y);c.scale(h/400,h/400);
 const a=t*PI/6;
 panel(c,-6,-231,12,229,1,'#2b5175',ivory,2);
 for(const side of [-1,1]){
  c.save();c.scale(side,1);
  stencil(c,'M0 -93L14 -85L43 -3H37Z',ivory,foil,2);
  for(let i=0;i<10;i++){stencil(c,'M-6 -125l12 -9',null,ivory,1.4);c.translate(0,-9)}
  c.restore()
 }
 for(const [y,r]of [[-105,19],[-229,15]]){
  panel(c,-r,y-12,2*r,24,5,'#18647a',foil,3);
  for(let i=-2;i<3;i++){
   c.save();c.translate(i*r*.39,y);
   stencil(c,'M0 -10L4 0L0 10L-4 0Z',null,ivory,1.55);c.restore()
  }
 }
 stencil(c,'M-4 -242H4L1 -375H-1Z',ivory,foil,1);
 for(const y of [272,303,335,361])panel(c,-6,-y,12,2,1,foil);
 for(const y of [105,229,375])ray(c,0,-y,(y===375?17:32)*(1+.35*power),.65+.22*Math.sin(3*a+y));
 panel(c,-69,-4,138,6,3,'#0b7683',foil,2);c.restore()
}

// The bank and both shores slide with the side leaves of the book.
function cityWalk(parent,k,art){
 const {group,shine,shadow}=k;
 const slide=slidingLeaves(parent,k,art);
 const ink=anhorArt();
 const water=anhorWater(parent,k,ink),fly=whiteStork(parent,k);
 const swim=[dabblingDuck(parent,k,ink.mallard,false),dabblingDuck(parent,k,ink.hen,true)];
 const petals=fallingBlossoms(parent,k,18);
 // A low illuminated quay masks the dark hinge under the skyline.
 const bankPrint=surface(968,146,c=>{
  const bg=$('#panorama18');
  c.drawImage(bg,bg.width*.225,bg.height*.909,bg.width*.55,bg.height*.091,0,0,968,146);
  c.fillStyle=enamel(c,146,'#171c3700','#131d389c','#131a33');
  c.fillRect(0,0,968,146);
  for(const [y,col]of [[86,'#ffcf86'],[91,'#85503a'],[107,'#d67a48']]){
   c.fillStyle=col;c.fillRect(0,y,968,3)
  }
  for(let i=0;i<21;i++){
   const x=18+47*i;
   panel(c,x-2,84,4,26,0,'#edbb7d');
   if(i%2)continue;
   panel(c,x-3,54,6,43,0,'#14203d');
   ray(c,x,52,42,.94);
   discInk(c,x,51,6,'#fff1b2','#ffc977',2);
   for(let j=0;j<6;j++)panel(c,x-10+j,113+j*6,19-j*2,2,1,'#ffc68894')
  }
 });
 printedCut(k,parent,bankPrint,0,.284,-1.608,4.12,.579);
 const structures=[ink.chorsu,ink.hotel].map((im,i)=>{
  const side=i?1:-1,g=group(parent,side*2.83,0,-1.021);
  const w=i?3.38:3.77,h=i?2.56:2.106;
  printedCut(k,g,im,0,h/2,0,w,h);
  g.rotation.y=-side*.129;
  shadow(g,0,.011,0,w*1.18,.63,.82);
  return g
 });
 const bank=group(parent,0,.006,-.051);
 printedCut(k,bank,ink.lamp,0,.98,0,.795,1.96);
 const lamp=shine(bank,.036,1.794,.051,1.234);lamp.name='streetlamp';
 const treeRoot=group(parent,0,0,.72);
 const trunk=group(treeRoot,1.013);
 trunk.name='apricot';
 printedCut(k,trunk,ink.tree,-1.013,1.224,0,3.571,2.448);
 const blossoms=[[-1.693,1.338],[-1.402,1.37],[-.715,1.324],[.419,1.607]].map(([x,y])=>shine(trunk,x,y,.061,.56));
 shadow(bank,0,.007,0,1.29,.63,.83);
 shadow(treeRoot,1.01,.013,0,2.33,.64,.91);
 const lampHalo=shine(parent,2.66,2.26,-1.46,2.75,.53,0xffaa5b);
 const skyline=cityRockets(parent,k);
 return (t,lights,power,r)=>{
  slide(r);petals(t,lights,power);skyline(t,lights,power);
  const a=t*PI/6;
  const spread=.71*cue(r.hero,.66,1)+.29*r.boxes;
  water(a,power,r);fly(a,power);
  for(const paddle of swim)paddle(a,power,spread);
  for(const [i,o]of structures.entries())o.position.x=(i?1:-1)*(1.95+1.146*spread);
  lampHalo.material.opacity=lights*(.25+.11*Math.cos(2*a));
  bank.position.x=-3.21-1.464*spread;
  treeRoot.position.x=2.631+.828*spread;
  lamp.material.opacity=lights*(.72+.18*Math.cos(5*a)+.31*power);
  trunk.rotation.z=.021*Math.sin(3*a)+.012*Math.sin(5*a)+.045*power;
  trunk.rotation.y=-.093+.029*Math.cos(2*a+.47);
  blossoms.forEach((o,i)=>o.material.opacity=lights*(.65+.21*Math.cos(i+5*a)+.31*power))
 }
}
// Fireworks with discrete sparks. Each trajectory has a launch impulse,
// drag, gravity and a short, tapered trail in three-dimensional space.
function cityRockets(parent,k){
 const {T,batch,rect,group,shine}=k;
 const rng=random(5328),root=group(parent);
 const burst=[[-1.92,3.789,.057,1.126],[1.654,4.43,.48,.91],[-2.438,4.57,.665,.604]];
 const flashes=burst.map(([x,y])=>shine(root,x,y,-1.233,1.694));
 const sparks=[];
 for(let i=0;i<3;i++){
  const n=i===2?32:51;
  for(let j=0;j<n;j++){
   const theta=j*2.39996,radius=Math.sqrt(1-((j+.5)/n*2-1)**2);
   sparks.push([i,Math.cos(theta)*radius,Math.sin(theta)*radius,(j+.5)/n*2-1,rng(),rng()])
  }
 }
 const count=5;
 const mat=new T.MeshBasicMaterial({color:'#ffffff',side:T.DoubleSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
 const star=surface(32,32,c=>ray(c,16,16,16));
 mat.map=k.texture(star);
 const dots=batch(root,rect,mat,Array.from({length:sparks.length*count},()=>[0,0,0,.01]),false);
 dots.receiveShadow=false;
 const stamp=new T.Object3D();
 const hues=['#ffca88','#88eeff','#ff819f'].map(hex=>new T.Color(hex));
 const rgb=new T.Color();
 return (t,lights,power)=>{
  mat.opacity=lights;
  let idx=0;
  for(const [i,flash]of flashes.entries()){
   const u=(t/6+burst[i][2])%1;
   flash.material.opacity=lights*(.86*cue(u,0,.025)*(1-cue(u,.027,.127))+.246*power)
  }
  for(const [i,vx,vy,vz,speed,phase] of sparks){
   const [x,y,delay,scale]=burst[i];
   const u=(t/6+delay)%1;
   const life=cue(u,.002,.042)*(1-cue(u,.184,.355+.135*speed));
   const lit=life*(.7+.3*Math.cos(115*u+phase*17));
   const alpha=Math.max(lit,power*(.77+.22*Math.cos(4*PI*t+phase*13)));
   for(let j=0;j<count;j++){
    const live=Math.min(1.48,u*3.36)*(1-cue(u,.62,1));
    const f=live+(.1+.565*power-live)*cue(power,0,.43)-.042*j;
    const r=(1-Math.exp(-Math.max(0,f)*3.32))*scale*(.84+.29*speed);
    stamp.position.set(x+vx*r,y+vy*r-.29*f*f,-1.243+vz*r*.55);
    stamp.scale.setScalar(.001+(.125-j*.021)*alpha);
    stamp.updateMatrix();dots.setMatrixAt(idx,stamp.matrix);
    rgb.copy(hues[i]).multiplyScalar((1.8-.34*j)*alpha);
    dots.setColorAt(idx++,rgb)
   }
  }
  dots.instanceMatrix.needsUpdate=true;dots.instanceColor.needsUpdate=true
 }
}

// A ring of fine fountain jets in front of the foot of the tower. Each
// filament follows a ballistic arc. One instanced mesh carries the spray.
function anhorPool(tower,k){
 const {T,batch,pearl,cyl,torus}=k;
 const glints=surface(640,640,c=>{
  const rng=random(4687);
  c.fillStyle=enamel(c,640,'#236ba4','#138a98','#124e72','#0a2449');
  c.fillRect(0,0,640,640);
  for(let i=0;i<1060;i++){
   const x=rng()*640,y=rng()*640,w=3+rng()*36;
   c.fillStyle=i%5?'#98fffe62':'#ffae5f73';
   c.fillRect(x,y,w,1+3*rng())
  }
 });
 const surfaceMap=k.texture(glints);
 const gloss=new T.MeshPhongMaterial({map:surfaceMap,specular:0xa9dfee,shininess:52,emissiveMap:surfaceMap,emissive:0x6da6b6});
 cyl(tower,gloss,0,.19,0,1.47,.014,1.47,64).scale.z=.59;
 torus(tower,'#74adc1',0,.204,0,1.49,.023).scale.y=.59;
 cyl(tower,'#1b344b',0,.278,0,.257,.195,.243,32);
 torus(tower,'gold',0,.35,0,.251,.011);
 const stamps=new T.Object3D(),jets=16,steps=25;
 const water=new T.MeshBasicMaterial({color:'#c0ffff',transparent:true,opacity:.73,depthWrite:false});
 const drops=batch(tower,new T.SphereGeometry(1,5,3),water,Array.from({length:jets*steps},()=>[0,0,0,.01]),false);
 drops.receiveShadow=false;
 const lamps=[];
 for(let i=0;i<jets;i++){
  const az=(i+.5)/jets*PI;
  lamps.push([Math.cos(az)*1.373,.223,Math.sin(az)*.795,.031])
 }
 batch(tower,pearl,new T.MeshBasicMaterial({color:'#ffeab6'}),lamps,false);
 return (t,light,power)=>{
  water.opacity=light*.82;
  const a=t*PI/6;
  for(let i=0;i<jets;i++){
   const azi=(i+.5)/jets*PI,dx=Math.cos(azi),dz=Math.sin(azi)*.586;
   const height=.284+.121*Math.cos(4*a-azi*5)+.286*power;
   for(let j=0;j<steps;j++){
    const u=(j+(t*2.5+i*.23)%1)/steps;
    const r=1.367-u*.686,y=.209+height*u*(1-u)*4;
    const size=.0128*Math.min(1,24*u,24-24*u);
    stamps.position.set(dx*r,y,dz*r);
    stamps.rotation.set(0,-azi,Math.atan2(height*(1-2*u)*4,-.686));
    stamps.scale.set(size*(1.82+.32*Math.cos(a*7+i)),size,size);
    stamps.updateMatrix();drops.setMatrixAt(i*steps+j,stamps.matrix)
   }
  }
  drops.instanceMatrix.needsUpdate=true
 }
}

// The height coordinate of this miniature is in metres. Keep the two
// distinct decorated drums separated by the exposed central lattice.
function teleminora(tower,k){
 const {T,group,cyl,ball,batch,shine}=k,tau=2*PI;
 const body=group(tower,0,.16);body.name='teleminora';
 const lateral=.0164,vertical=.0145;
 body.scale.set(lateral,vertical,lateral);
 const enamelWhite='#e7dfd1',rim='#b3bbcc',navy='#203550';
 const glow=new T.MeshBasicMaterial({color:'#ffdf9f'});
 const beacon=new T.MeshBasicMaterial({color:'#ff4433'});
 const steel=[],windows=[];
 const axis=new T.Vector3(0,1,0),joint=new T.Object3D();
 const polar=(r,theta,y)=>new T.Vector3(r*Math.cos(theta),y,r*Math.sin(theta));
 function join(p,q,r,color,list=steel){
  const v=q.clone().sub(p),mid=p.clone().lerp(q,.5),len=v.length();
  joint.quaternion.setFromUnitVectors(axis,v.normalize());
  const {x,y,z}=joint.rotation;
  list.push([mid.x,mid.y,mid.z,r,len,r,z,x,y,color])
 }
 function cone(name,p,q,r1,r2,finish){
  const v=q.clone().sub(p),m=p.clone().lerp(q,.5);
  const o=cyl(body,finish,m.x,m.y,m.z,r1,v.length(),r2,24);
  o.quaternion.setFromUnitVectors(axis,v.normalize());o.name=name;
  return o
 }
 // Enclosed struts widen as they meet the collar. Offset the tripod
 // slightly so that the distant leg separates from the lift shaft.
 const strut=new T.MeshPhongMaterial({color:'#cfbfa9',emissive:0x391d0b,specular:0x34261b,shininess:18});
 // Narrow panel joints disappear into the base floodlights. Use a baked
 // circumferential gradient so that no new light pass is needed.
 const cladding=surface(192,1024,c=>{
  c.fillStyle=enamel(c,1024,'#68778b','#c6bbb2','#ece3d2','#ffddb4','#ff864f');
  c.fillRect(0,0,192,1024);
  for(let j=0;j<16;j++){
   panel(c,0,j*64,192,2,0,'#182a475a');
   panel(c,j*12,0,1,1024,0,'#fff9e044')
  }
 });
 const leg=new T.MeshPhongMaterial({map:k.texture(cladding),specular:0x777064,shininess:29});
 leg.emissiveMap=leg.map;
 const footlight=new T.MeshBasicMaterial({color:0xffd28b});
 for(let j=0;j<3;j++){
  const a=j*tau/3-PI/2+.165;
  const low=polar(40.8,a,1.1),high=polar(5.7,a,89.6);
  cone('tapered-leg',low,high,3.37,6.86,leg);
  cone('shoe',low,low.clone().lerp(high,.047),4.16,3.75,navy);
  cone('footlight',low.clone().lerp(high,.046),low.clone().lerp(high,.055),3.81,3.78,footlight);
  cone('sleeve',low.clone().lerp(high,.78),high,7.07,7.94,enamelWhite);
  cone('band',low.clone().lerp(high,.772),low.clone().lerp(high,.782),6.94,7.22,rim);
  cyl(body,navy,low.x,1,low.z,6.2,3.6,5.8,20);
  cyl(body,glow,low.x,2.87,low.z,5.75,.61,5.75,20);
  windows.push([low.x,3.8,low.z,1.7])
 }
 // A pale central lift core seen through cross-bracing, with three
 // projecting service galleries in the exposed section.
 for(const [bottom,top,n,r] of [[1,90,10,6.9],[119,217,12,6.55]]){
  cyl(body,'#48617b',0,(bottom+top)/2,0,3.96,top-bottom,3.96,12);
  for(let j=0;j<8;j++){
   const a=j*tau/8,b=a+tau/8;
   join(polar(r,a,bottom),polar(r,a,top),.68,j%2?enamelWhite:rim);
   for(let i=0;i<n;i++){
    const y=bottom+(top-bottom)*i/n,dy=(top-bottom)/n;
    join(polar(r,a,y),polar(r,b,y),.39,'#e8c59e');
    join(polar(r,a,y),polar(r,b,y+dy),.425,enamelWhite);
    join(polar(r,b,y),polar(r,a,y+dy),.39,'#adbecc')
   }
  }
 }
 for(const y of [127,165,204]){
  for(let j=0;j<3;j++){
   const a=j*tau/3+.08;
   join(polar(6,a,y),polar(17,a,y),.61,rim);
   join(polar(6,a,y-3),polar(14,a,y),.37,enamelWhite);
   join(polar(16,a,y),polar(16,a,y+2.9),.43,rim);
   windows.push([16*Math.cos(a),y+.8,16*Math.sin(a),.56])
  }
  cyl(body,rim,0,y,0,7.6,.91)
 }
 // A continuous glazed drum with an outer repeating openwork screen.
 // The lower one has a turquoise diamond frieze. The upper one has
 // pale vertical arcades, with a second row of smaller arch openings.
 function drum(name,h,r,height,upper){
  const g=group(body,0,h);g.name=name;
  const glass=surface(1536,288,c=>{
   const rng=random(39);
   c.fillStyle=enamel(c,288,navy,upper?'#557387':'#0d6986','#132238','#20758a',navy);
   c.fillRect(0,0,1536,288);
   for(let i=0;i<48;i++){
    const x=i*32;
    for(const y of [30,106,181]){
     const lit=rng()>.51;
     panel(c,x+2,y,27,57,1,lit?'#ffa74a':'#127c95');
     panel(c,x+2,y+31,27,26,1,lit?'#c16b36':'#174567');
    }
   }
   for(const y of [3,265])panel(c,0,y,1536,15,0,'#ffe9bb')
  });
  // The recessed glass catches the studio light independently of the
  // outer metalwork. Keep the entire frieze in a single instanced draw.
  const glazing=k.texture(glass);
  const mat=new T.MeshPhongMaterial({map:glazing,specular:0x92acbd,shininess:49,
   emissive:0xb09582,emissiveMap:glazing});
  const side=cyl(g,mat,0,0,0,r-1.23,height,r-1.39,64);
  side.name='glass';
  const d=height/2,screen=[],n=upper?20:24;
  for(let i=0;i<n;i++){
   const at=(u,v)=>polar(r,(i+u)*tau/n,(v-.5)*height);
   const rail=(a,b,width=.46,col=enamelWhite)=>join(a,b,width,col,screen);
   if(upper){
    for(const y of [0,.5]){
     rail(at(0,y),at(0,y+.34),.62);
     rail(at(0,y+.34),at(.5,y+.49));
     rail(at(.5,y+.49),at(1,y+.34))
    }
   }else{
    rail(at(0,0),at(1,.5));rail(at(1,.5),at(0,1));
    rail(at(1,0),at(0,.5));rail(at(0,.5),at(1,1));
    rail(at(.5,.25),at(.5,.75),.28,'#6fc6c9')
   }
   rail(at(0,.5),at(1,.5),.32,'#f6c584')
  }
  batch(g,new T.CylinderGeometry(1,1,1,6),'#ffffff',screen,false).name='frieze';
  cyl(g,navy,0,-d-.79,0,r-1.64,1.6,r+.49);
  cyl(g,glow,0,-d-.07,0,r+.32,.96);
  cyl(g,strut,0,-d-4,0,upper?7.3:11,5,r-1.4);
  cyl(g,navy,0,d+.4,0,r+.37,1.29);
  cyl(g,strut,0,d+2.94,0,r-.95,4.1,upper?5.4:13.3);
  cyl(g,glow,0,d+1.05,0,r+.26,.78);
  for(let i=0;i<32;i++){
   const a=tau*i/32;
   windows.push([r*Math.cos(a),h-d-1.67,r*Math.sin(a),.59])
  }
  return side
 }
 cyl(body,strut,0,89,0,11.51,8,13.75);
 const glass=drum('koinot',104.9,17.6,21.3,false);
 cyl(body,rim,0,122,0,12,5,8.2);
 drum('upper-crown',229,14.42,17.2,true);
 // Pale stepped mast with four narrow catwalks and one red tip light.
 const sections=[[240,4],[272,3.18],[303,2.44],[335,1.87],[361,1.14],[375,.49]];
 for(let i=1;i<sections.length;i++){
  const [a,r]=sections[i-1],[b,s]=sections[i];
  cyl(body,strut,0,(a+b)*.5,0,r,b-a,s,16);
  if(i===5)break;
  const rr=2.23+s*1.48;
  cyl(body,rim,0,b,0,rr,.98,rr,20);
  cyl(body,glow,0,b+.55,0,rr,.51,rr,20);
  for(let j=0;j<4;j++){
   const a=j*PI*.5;
   join(polar(s,a,b-3),polar(rr,a,b),.42,navy)
  }
 }
 batch(body,new T.CylinderGeometry(1,1,1,5),'#ffffff',steel,false).name='steel-web';
 batch(body,k.pearl,glow,windows,false);
 ball(body,beacon,0,375,0,1.98).name='spire-tip';
 // Glows live outside the scaled architectural model. Sprite scale
 // remains in the same world units as the surrounding paper scenery.
 const flash=shine(tower,0,.16+375*vertical,.03,.51,.92,0xff5328);
 flash.name='tower-light';
 const accents=[[42,.075,0xffaf55],[95,.32,0xffb246],[122,.18,0x7cefff],[166,.12,0x72cfff],[222,.27,0xffb06a],[242,.14,0xffbe67],[303,.081,0xffd583]];
 const gleams=accents.map(([y,z,color])=>shine(tower,0,.16+vertical*y,z,.47,.64,color));
 return (a,light,power)=>{
  const blink=(.5+.5*Math.cos(8*a))**4;
  flash.material.opacity=light*(.39+.58*blink+.35*power);
  flash.scale.setScalar(.32+.36*blink+.32*power);
  glass.material.color.setRGB(.79+.175*Math.cos(2*a),.848+.11*Math.sin(2*a),.91+.089*Math.cos(a));
  strut.emissive.setRGB(.053+light*(.171+.13*Math.cos(2*a)+power*.36),.062+.042*Math.cos(2*a),.023+.028*Math.sin(2*a));
  leg.emissive.setRGB(.29+light*(.24+.19*Math.sin(2*a)+power*.42),.29+.085*Math.cos(2*a),.18);
  gleams.forEach((v,i)=>{
   const pulse=(.5+.5*Math.cos(4*a-i*.69))**3;
   v.material.opacity=light*(.17+.49*pulse+.41*power);
   v.scale.setScalar(.39+.32*pulse+.35*power)
  })
 }
}
function tashkentTower(parent,k,art){
 const walk=cityWalk(parent,k,art);
 const {group,cyl}=k;
 const tower=group(parent,0,.005,0);
 tower.name='tower-lattice';
 const pools=group(tower);pools.scale.set(.864,.68,.932);
 cyl(pools,'#182546',0,.075,0,1.626,.15,1.579,72).scale.z=.59;
 cyl(pools,'gold',0,.127,0,1.59,.033,1.587,72).scale.z=.59;
 cyl(pools,'#336477',0,.161,0,1.571,.042,1.537,72).scale.z=.59;
 const fountain=anhorPool(pools,k);
 const illuminate=teleminora(tower,k);
 k.shadow(tower,0,.01,0,3.52,1.987,.87);
 return (t,lights,power=0,r)=>{
  walk(t,lights,power,r);fountain(t,lights,power);
  illuminate(t*PI/6,lights,power)
 }
}
makers.toshkent=tashkentTower;

'use strict';
// Bayram oshi. A pomegranate rosette is repeated in thread on the suzani
// and in underglaze on the tea service. Everything is painted locally.
function oshRose(c,x,y,r,petal='#d63f3d',rim='#ffd38a'){
 c.save();c.translate(x,y);c.scale(r/100,r/100);
 discInk(c,0,0,92,petal,'#5e2330',4);
 for(let i=0;i<12;i++){
  c.rotate(PI/6);
  stencil(c,'M0 -15Q-44 -73 0 -100Q44 -73 0 -15Z',petal,rim,3);
  discInk(c,0,-68,4,rim,null,0,3.2)
 }
 discInk(c,0,0,39,'#163d46',rim,5);
 star(c,0,0,33,rim,8);discInk(c,0,0,13,petal);
 c.restore()
}
function oshFloor(c,w,h){
 c.fillStyle='#b62c32';c.fillRect(0,0,w,h);
 for(let x=0;x<=w;x+=90){
  oshRose(c,x,82,40,'#226c6e');
  star(c,x+45,80,18,ivory,8)
 }
 for(const y of [0,145]){
  panel(c,0,y,w,35,0,'#143c46',foil,3);
  for(let x=0;x<w;x+=34)star(c,x,y+18,14,foil,8)
 }
 varnish(c,w,h)
}
function oshMist(c){
 c.save();c.lineCap='round';
 for(let j=0;j<6;j++){
  c.strokeStyle=['#fff8e411','#fff8e418','#fff8e423','#fff8e42e','#fff8e445','#fff8e45a'][j];
  c.lineWidth=62-j*11;
  c.beginPath();c.moveTo(70,271);
  c.bezierCurveTo(162,185,1,157,83,48);c.stroke()
 }
 c.restore()
}
function oshBadge(c,x,y,h,t=0,power=0){
 c.save();c.translate(x,y);c.scale(h/400,h/400);
 for(let i=-1;i<=1;i++){
  c.save();c.translate(i*68-31,-364-16*Math.cos(t*PI/3+i));c.scale(.45,.65);oshMist(c);c.restore()
 }
 stencil(c,'M-195 -121Q-173 18 0 -13Q173 18 195 -121Z','#185676',ivory,5);
 for(let i=-3;i<=3;i++)oshRose(c,i*43,-41-i*i*3,18,'#166ba0',ivory);
 discInk(c,0,-127,196,'#104579',foil,6,.41);discInk(c,0,-136,175,'#ee9838',ivory,7,.35);
 c.save();
 c.beginPath();c.ellipse(0,-155,176,83,0,0,PI*2);c.clip();
 c.drawImage($('#palov19'),-180,-242,360,169);c.restore();
 if(power>0){c.globalAlpha=power;stencil(c,'M0 -304C-107 -371 -12 -397 0 -360C12 -397 107 -371 0 -304Z','#f85649',ivory,4)}
 c.restore()
}
// Rigid illustrated puppets. The shoulder and shirt overlap, so the waving
// paw stays attached even when the camera is at its most oblique angle.
function teaKitten(parent,k,ginger){
 const side=ginger?-1:1,W=768,H=621,x=ginger?0:768;
 const d=(ginger?3.715:3.519)/H;
 const base=k.group(parent,side*2.22,.029,-1.53);
 const body=k.group(base);body.name=ginger?'ginger-kitten':'silver-kitten';
 const arm='M3 120H180L198 230L211 250L216 270L219 300L226 320L237 340L259 360';
 const pawPath=new Path2D(arm+'Q304 414 281 484L213 543L10 492Z');
 const print=cutPaper(19,x,0,W,H,(c,ink)=>{
  ink();
  if(ginger){
   // The two layers overlap below the joint. Retain the shoulder
   // fur and vest on the body, even at maximum extension.
   c.save();
   c.clip(new Path2D(arm+'L214 390Q205 454 165 474L12 492Z'));
   c.clearRect(0,0,287,510);c.restore();
  }
 });
 printedCut(k,body,print,0,H*d/2,0,W*d,H*d);
 const paw=ginger?k.group(body,(248-W/2)*d,(H-454)*d,.018):null;
 if(ginger){
  paw.name='ginger-paw';
  const mitten=cutPaper(19,0,0,304,558,(c,ink)=>{c.clip(pawPath);ink()});
  printedCut(k,paw,mitten,(152-248)*d,(454-279)*d,0,304*d,558*d)
 }
 // Small eyelid prints carry the surrounding coat colour through a
 // short blink. Feather the outside of the lid, keeping the lash sharp.
 const eyes=ginger?[[419,235,1,-.14],[551,203,.75,.22]]:[[285,227,.81,-.19],[422,277,1.01,-.19]];
 const lids=eyes.map(([cx,cy,scale,tilt],i)=>{
  const lid=surface(152,118,c=>{
   const top=ginger?'#be6c24':i?'#625e63':'#747070';
   const mid=ginger?'#f9c889':'#c1b3ad',under=ginger?'#ffe6bb':'#e3cfc6';
   c.fillStyle=enamel(c,118,top,mid,under);c.fillRect(0,0,152,118);
   const rng=random(431);
   for(let j=0;j<185;j++){
    const x=rng()*152;
    discInk(c,x,rng()*118,4+12*rng(),j%2?'#59352817':'#fff2db26',null,0,.08,.23+rng()*.42)
   }
   c.globalCompositeOperation='destination-in';
   c.save();c.translate(76,59);c.scale(1.22,1);
   const gradient=c.createRadialGradient(0,0,30,0,0,58);
   gradient.addColorStop(0,'#fff');gradient.addColorStop(.34,'#fffffff8');gradient.addColorStop(1,'#ffffff00');
   c.fillStyle=gradient;c.fillRect(-76,-59,152,118);c.restore();
   c.globalCompositeOperation='source-over';
   stencil(c,'M32 57Q76 83 121 52Q85 92 32 57Z','#34212b')
  });
  const mat=new k.T.MeshBasicMaterial({map:k.texture(lid),transparent:true,depthWrite:false,side:k.T.DoubleSide});
  const eye=k.panel3(body,mat,(cx-384)*d,(H-cy)*d,.015,152*d*scale,118*d,false);
  eye.rotation.z=tilt;
  return eye
 });
 return (a,power,lift)=>{
  const beat=(.5-.5*Math.cos(2*a+(ginger?.5:-.94)))**3;
  const sniff=(.5+.5*Math.sin(a*3+side))**4;
  base.position.x=side*(2.096+.221*lift);
  base.rotation.y=-side*(.084+.014*Math.sin(a*2));
  body.position.y=-.034+.026*Math.sin(4*a+side)+(ginger?.068*beat:-.042*sniff)+.064*power;
  body.rotation.z=side*(.023*Math.sin(a*2+side)+.087*beat-.103*power);
  if(ginger){
   const wave=(.121+.137*Math.sin(a*12))*beat;
   paw.rotation.z=.028+.029*Math.sin(4*a)+wave+power*(.097+.077*Math.sin(12*a))
  }
  const blink=(.5+.5*Math.cos(a*3+(ginger?2.44:.81)))**171;
  for(const h of lids){
   h.visible=blink>.03;
   h.material.opacity=cue(blink,.03,.63)
  }
 }
}
function bayramOshi(parent,k,art){
 const {T,group,panel3,shine,shadow}=k;
 const leaves=slidingLeaves(parent,k,art),petals=fallingBlossoms(parent,k,19);
 const guests=[true,false].map(g=>teaKitten(parent,k,g));
 const tray=platedOsh(parent,k);
 // A wide embroidered cloth wraps the low tea table in front of the guests.
 const spread=group(parent,0,.014,-.13);
 k.box(spread,'#871c30',0,.091,0,7.23,.18,2.35,false);
 k.box(spread,'gold',0,.141,0,7.26,.026,2.37,false);
 const cloth=panel3(spread,art.floor,0,.187,0,7.24,2.35,false);
 cloth.rotation.x=-PI/2;
 const fruit=[
  cutPaper(19,0,622,768,402),
  cutPaper(19,778,624,758,400)
 ].map((artwork,i)=>{
  const g=group(parent,0,.144,.611);
  const w=i?2.681:2.553,h=w*artwork.height/artwork.width;
  printedCut(k,g,artwork,0,h/2,0,w,h);
  shadow(g,0,.064,.012,w*1.064,1.09,.94);
  return g
 });
 tray.position.y+=.197;
 tray.scale.set(1.128,1.058,1.038);
 shadow(parent,0,.212,-.28,4.888,2.31,.92);
 // Soft wisps move independently of the printed figures.
 function gauze(im,x,y,w,h){
  const mat=new T.MeshBasicMaterial({map:k.texture(im),transparent:true,depthWrite:false,side:T.DoubleSide});
  return panel3(parent,mat,x,y,.19,w,h,false)
 }
 const mist=surface(160,320,oshMist);
 const wisps=Array.from({length:7},(_,i)=>{
  const o=gauze(mist,0,2,.79,1.98);
  if(i===0)o.name='osh-steam';return o
 });
 const heart=gauze(surface(360,320,c=>{
  c.shadowBlur=19;c.shadowColor='#ffd496';
  for(let i=0;i<6;i++){
   stencil(c,'M178 261C-83 84 96 -42 180 95C225 -29 436 47 187 259',null,
    ['#fffcd821','#fff4bc30','#fff1d337','#fff9de4c','#fff6de7a','#fff9d9bd'][i],42-i*8)
  }
 }),0,3.2,1.55,1.46);
 const lights=[[-1.86,4.88],[2.59,4.8],[-.83,4.18]].map(([x,y])=>shine(parent,x,y,-1.57,1.38));
 const cup=shine(parent,-3.59,1.133,.686,.44);
 return (t,intensity,power=0,r)=>{
  const a=t*PI/6;
  leaves(r);petals(t,intensity,power);
  guests.forEach(update=>update(a,power,r.boxes));
  lights.forEach((o,i)=>o.material.opacity=intensity*(.36+.15*Math.cos(5*a+i)+power*.29));
  cup.material.opacity=intensity*((.5-.5*Math.cos(2*a))**5*.51+.33*power);
  fruit.forEach((g,i)=>{
   g.position.x=(i?1:-1)*(2.355+1.38*(.84*cue(r.hero,.69,1)+.16*r.boxes));
   g.rotation.y=(i?-1:1)*.11;
   g.rotation.x=-(1-r.boxes)*PI*.276
  });
  for(const [i,o] of wisps.entries()){
   const f=(t/4+i/7)%1,b=f*PI*2+i*3.19;
   o.position.x=(i-3)*.303+.189*Math.cos(b)+.08*Math.sin(3*a);
   o.position.y=1.874+1.847*f+power*.157-Math.abs(i-3)*.084;
   o.rotation.z=.166*Math.cos(b+1);
   o.scale.x=(i%2?-1:1)*(.495+.376*f+.114*Math.cos(b*2));
   o.scale.y=1.067+f*.719;
   o.material.opacity=intensity*.63*Math.sin(PI*f)**2*(1-.46*power)
  }
  heart.position.y=3.03+power*.81+.071*Math.cos(a*3);
  heart.material.opacity=power*intensity
 }
}
makers.osh=bayramOshi;

'use strict';
// Bayram oshi. The wheel-thrown foot stays level on the cloth. A shallow
// incline in the lip and the well presents the rice to the theatre audience.
function platedOsh(parent,k){
 const {T,group,batch,obj,torus}=k;
 const plate=group(parent,0,0,-.28),rng=random(18619),tau=2*PI;
 plate.name='lagan';
 const pick=a=>a[Math.floor(rng()*a.length)],depth=.555;
 const paint=(color,gloss=0x14100b,sheen=23)=>new T.MeshPhongMaterial({
  map:typeof color==='string'?null:k.texture(color),color:typeof color==='string'?color:'#ffffff',
  specular:gloss,shininess:sheen,side:T.DoubleSide
 });
 // Use the local plane grid as a lathe and as the base for curved food.
 function grid(cols,rows,point){
  const geo=new T.PlaneGeometry(1,1,cols,rows),{position,uv}=geo.attributes;
  for(let i=0;i<position.count;i++){
   const [x,y,z,s,t]=point(uv.getX(i),1-uv.getY(i),Math.floor(i/(cols+1)));
   position.setXYZ(i,x,y,z);
   if(s!==undefined)uv.setXY(i,s,t)
  }
  geo.computeVertexNormals();
  return geo
 }
 // Hand-painted cobalt ground, meandering white shoots and turquoise buds.
 const blue='#082872',azure='#09abac',milk='#fcf2d7',gilt='#efb955';
 const glaze=surface(2048,256,c=>{
  c.fillStyle=blue;c.fillRect(0,0,2048,256);
  for(let j=0;j<2;j++){
   c.save();if(j){c.translate(0,256);c.scale(1,-1)}
   for(const [y,h,color] of [[0,7,gilt],[10,13,azure],[25,8,milk],[40,3,gilt]]){
    c.fillStyle=color;c.fillRect(0,y,2048,h)
   }
   for(let i=0;i<64;i++)discInk(c,16+i*32,16,4,milk);
   c.restore()
  }
  for(let i=0;i<=16;i++){
   c.save();c.translate(128*i,128);c.scale(.5,.94);
   stencil(c,'M-128 -3C-73 -88 72 -88 128 -3M-128 3C-73 88 72 88 128 3',null,milk,9);
   for(let n=0;n<4;n++){
    c.save();c.scale(n&1?-1:1,n&2?-1:1);
    stencil(c,'M108 4Q53 -2 42 36Q76 39 108 4Z',azure,milk,5);
    discInk(c,95,52,8,gilt);c.restore()
   }
   for(let n=0;n<8;n++){
    c.rotate(PI/4);
    stencil(c,'M0 -5Q-31 -34 0 -58Q31 -34 0 -5Z',i%2?azure:blue,milk,7)
   }
   discInk(c,0,0,19,gilt,milk,5);discInk(c,0,0,7,blue);
   c.restore()
  }
  varnish(c,2048,256,.045)
 });
 const enamelware=paint(glaze,0x837d72,78),gold=paint('#e7ae5a',0xb98a52,51);
 const porcelain=paint(milk,0x514d44,57);
 // Soft directional occlusion, baked into vertices once at assembly.
 function tint(g,field){
  const p=g.attributes.position,c=new T.Float32BufferAttribute(new Float32Array(p.count*3),3);
  for(let i=0;i<p.count;i++){
   const f=field(p.getX(i),p.getZ(i),i);
   c.setXYZ(i,.085+.915*f,f,Math.pow(f,1.125))
  }
  g.setAttribute('color',c)
 }
 function turn(profile,m){
  const g=grid(128,profile.length-1,(u,v,i)=>{
   const [r,y,tilt=0]=profile[i],a=u*tau;
   return [r*Math.sin(a),y-tilt*Math.cos(a),depth*r*Math.cos(a),u,1-v]
  });
  const surfaceMesh=obj(plate,g,m,0,0,0);
  if(m===enamelware){
   m.vertexColors=true;
   const outer=profile[0][0]>2;
   tint(g,(x,z,i)=>{
    const v=Math.floor(i/129)/(profile.length-1);
    return outer?.99-.45*v**3:.59+.41*cue(v,.25,.62)
   });
   if(outer)surfaceMesh.name='lagan-glaze'
  }
  return surfaceMesh
 }
 // The outside wall presents a full band of decoration even from below.
 turn([[1.21,.145],[1.21,.065],[1.18,.017],[1.11,.016],[1.08,.09],[.01,.091]],blue);
 turn([[1.71,.26,.034],[1.56,.18,.021],[1.34,.12],[1.19,.103]],azure);
 turn([[2.155,.862,.218],[2.111,.783,.202],[2.082,.692,.186],[2.049,.589,.16],
  [2.007,.492,.125],[1.946,.408,.087],[1.875,.347,.06],[1.758,.273,.042],[1.628,.215,.026]],enamelware);
 turn([[2.214,.94,.249],[2.214,.901,.24],[2.17,.845,.217],[2.118,.814,.212]],porcelain);
 turn([[.02,.606],[1.41,.67,.11],[1.67,.731,.16],[1.782,.777,.188],[1.86,.829,.207],
  [1.943,.873,.219],[2.023,.904,.23],[2.098,.932,.238],[2.157,.946,.246],[2.208,.947,.249]],enamelware);
 for(const [r,y,w,tilt,m] of [[1.208,.055,.021,0,gold],[1.711,.252,.018,.034,gold],
   [2.116,.802,.02,.21,gold],[2.197,.931,.034,.245,gold],[2.148,.945,.013,.241,milk],
   [1.886,.848,.014,.21,gold],[1.814,.808,.017,.2,milk]]){
  // Correct for the tilted axis so each bead follows its ceramic seat.
  const bead=torus(plate,m===milk?porcelain:m,0,y,0,r,w);
  bead.scale.y=Math.hypot(depth,tilt/r);
  bead.rotation.x=PI/2+Math.atan2(tilt,depth*r)
 }
 // Keep the grains and the individual cuts of beef on the same surface.
 // The food atlas is a single overhead source, 1254 × 1254 logical pixels.
 // Use only a narrow band of loose rice for the base, leaving all of the
 // identifiable pieces for separate meshes with their own edge profiles.
 const sheet=$('#palov19'),size=1254,rMax=1.811;
 const food=group(plate);food.scale.z=depth;
 const spice=new T.MeshPhongMaterial({map:k.texture(sheet),color:0xe8d5c2,vertexColors:true,
  emissiveMap:k.texture(sheet),emissive:0x816556,specular:0x302015,shininess:38,side:T.DoubleSide});
 function height(x,z){
  const q=Math.min(1,Math.hypot(x,z)/rMax);
  return .808+.657*(1-Math.pow(q,1.94))-.109*z+(1-q*q)*(
   .025*Math.cos(x*7+z*3)+.031*Math.sin(z*8-x*4)+.014*Math.sin(13*x+z*11))
 }
 const riceBase=grid(122,58,(u,v)=>{
  const x=Math.sin(tau*u)*v*rMax,z=Math.cos(tau*u)*v*rMax;
  const ripple=Math.sin(x*26-z*11)*Math.cos(z*30+x*7)*.022;
  const row=Math.cos(z*8+.43*Math.sin(x*6));
  return [x,height(x,z)+ripple,z,.5+x*.254+.03*Math.sin(z*3),.944+.036*row]
 });
 const polishedRice=paint(sheet,0x271a0c,35);
 polishedRice.vertexColors=true;
 obj(food,riceBase,polishedRice,0,0,0,false).name='rice-bed';
 const cover=[],outlines=[];
 // Each outline follows a different browned edge. The cut face leans
 // towards the reader. Round the shoulder, then tuck the darker skirt into
 // the rice, keeping the texture coordinates continuous over the bevel.
 function cut(name,cx,cz,width,deep,rise,yaw,outline,relief=.48){
  const xs=outline.map(pt=>pt[0]),zs=outline.map(pt=>pt[1]);
  const w=Math.max(...xs)-Math.min(...xs),h=Math.max(...zs)-Math.min(...zs);
  const a=(Math.max(...xs)+Math.min(...xs))/2,b=(Math.max(...zs)+Math.min(...zs))/2;
  const phase=rng()*tau,bulb=name==='garlic';
  const points=outline.length;
  const rim=outline.map(([sx,sz])=>{
   const dx=width*(sx-a)/w,dz=deep*(sz-b)/h;
   return [cx+dx*Math.cos(yaw)-dz*Math.sin(yaw),cz+dz*Math.cos(yaw)+dx*Math.sin(yaw)]
  });
  outlines.push({cx,cz,reach:Math.max(width,deep)*.89,edges:rim.map(([x,z],i)=>{
   const [nx,nz]=rim[(i+1)%points],dx=nx-x,dz=nz-z;
   return {x,z,dx,dz,inv:1/(dx*dx+dz*dz)}
  })});
  const g=grid(points*4,16,(u,v)=>{
   const n=u*points,i=Math.floor(n),f=n-i;
   // A shallow curve along each hand-traced edge avoids regular wedges.
   const edge=d=>{
    const p=outline[i%points][d],q=outline[(i+1)%points][d];
    const tangent=(q-outline[(i+points-1)%points][d])*.35;
    const exit=(outline[(i+2)%points][d]-p)*.35;
    return p+(q-p)*f*f*(3-2*f)+f*(1-f)*((1-f)*tangent-f*exit)
   };
   const radius=Math.sin(v*PI*.57);
   const sx=edge(0)-a,sz=edge(1)-b;
   // Folds in the skin gather at the neck and broaden over the cloves.
   const seam=(.5+.5*Math.cos(9*tau*u+v*2.5+.29*Math.sin(tau*u*3)))**3;
   const rough=bulb?.052-.13*seam:.009*Math.cos(19*tau*u+phase+v*4)+.016*Math.sin(11*tau*u-v*3);
   const dx=width*sx/w*radius*(1+rough),dz=deep*sz/h*radius*(1+rough);
   const x=cx+dx*Math.cos(yaw)-dz*Math.sin(yaw),z=cz+dz*Math.cos(yaw)+dx*Math.sin(yaw);
   const ridge=(.011*Math.sin(57*dx+dz*31)+.009*Math.sin(45*dz-22*dx+phase))*radius;
   const shoulder=rise*(1-relief*radius*radius)-(.069+rise*(1-relief))*cue(v,.653,1);
   const clove=bulb?radius*(.072-.046*seam)+.039*Math.exp(-v*v*52):0;
   const y=height(x,z)+shoulder-dz*.041+ridge+clove;
   const uvRadius=.964*Math.sin(v*PI*.529);
   return [x,y,z,(a+sx*uvRadius)/size,1-(b+sz*uvRadius)/size]
  });
  tint(g,(x,z,j)=>{
   const v=Math.floor(j/(points*4+1))/16;
   return 1-.76*cue(v,.55,1)
  });
  const o=obj(food,g,spice,0,0,0);o.name=name;
  cover.push([cx,cz,width,deep,yaw])
 }
 const slice=(...args)=>cut('braised-slice',...args);
 slice(-.979,.33,.762,.71,.173,-.39,[[55,517],[161,478],[287,451],[355,488],[405,598],[406,662],[330,718],[197,831],[148,881],[103,853],[57,736],[53,655],[91,594]]);
 slice(-.179,.916,.926,.761,.197,.19,[[202,927],[269,796],[395,698],[547,775],[724,828],[702,920],[727,1019],[554,1118],[410,1087],[361,1050],[368,991],[279,937]]);
 slice(.707,.811,.658,.604,.145,-.07,[[764,794],[861,753],[999,726],[1084,784],[1036,900],[945,956],[849,1058],[832,941],[844,900]]);
 slice(1.109,.105,.618,.655,.205,.58,[[765,458],[831,370],[949,418],[997,513],[1059,570],[1122,713],[1015,711],[884,721],[797,601]]);
 slice(-.104,-.166,.715,.609,.201,-.31,[[440,429],[502,351],[500,252],[578,233],[650,200],[692,268],[769,301],[782,369],[696,429],[549,464],[473,502]]);
 slice(.211,.365,.559,.472,.126,-.03,[[596,491],[663,478],[721,536],[754,625],[818,692],[790,741],[698,703],[634,619]]);
 cut('garlic',-.593,-.338,.557,.736,.338,-.21,[[190,333],[192,260],[255,196],[286,175],[315,160],[345,185],[397,172],[461,222],[466,326],[426,394],[371,419],[268,408]],.81);
 // Crescent path from the shoulder of the pepper to its fine tip.
 function pepper(u){
  return [.156+1.284*u,-.148+.475*u*u-.076*Math.sin(PI*u)]
 }
 const chili=grid(28,46,(s,u)=>{
  const [cx,cz]=pepper(u),a=s*tau;
  const r=.133*(1-u**2.3)*Math.min(1,.24+u*11)*(.98+.038*Math.sin(3*a+u*21))+.008;
  const dir=Math.atan2(.95*u-.076*PI*Math.cos(PI*u),1.284);
  const dx=Math.cos(a)*r,x=cx-dx*Math.sin(dir),z=cz+dx*Math.cos(dir)*1.38;
  // Bridge the two cuts on the right. Set the fine tip into the
  // mound before the end of the curve so the pepper is grounded.
  const bridge=.157*Math.exp(-((u-.694)**2)/.023)-.053*cue(u,.748,.93);
  const seat=1.61-.585*u+.161*Math.sin(u*PI)-.045*Math.sin(u*2*PI)+bridge;
  return [x,seat+r*Math.sin(a),z]
 });
 const skin=paint(surface(160,256,c=>{
  c.fillStyle=enamel(c,256,'#8d2311','#ec3715','#bd1207','#cb2010');
  c.fillRect(0,0,160,256);
  for(let i=0;i<150;i++)discInk(c,rng()*160,rng()*256,1.6,'#ffb57424',null,0,4)
 }),0x7c4330,47);
 skin.emissive.set(0x410600);
 obj(food,chili,skin,0,0,0).name='pepper';
 const stem=grid(24,10,(s,u)=>{
  const a=s*tau,r=(.039+.068*u**3+.009*Math.cos(a*8+u))*Math.min(1,12*u);
  return [-.632+.047*u+r*Math.sin(a),1.94-.216*u+.012*Math.cos(a*3),-.398+.093*u+1.49*r*Math.cos(a)]
 });
 const husk=surface(128,128,c=>{
  c.fillStyle=enamel(c,128,'#7f471a','#e9aa59','#b77832','#8e4f23');
  c.fillRect(0,0,128,128);
  for(let x=0;x<128;x+=4)discInk(c,x,76,1.25,'#6a321b6e',null,0,72,.062)
 });
 obj(food,stem,paint(husk),0,0,0);
 const stalk=grid(12,16,(s,u)=>{
  const a=s*tau,r=.023+.042*u**8;
  return [-.152+.352*u,1.639+.072*Math.sin(3.18*u)-.038*u+r*Math.sin(a),-.236+.103*u+r*Math.cos(a)]
 });
 obj(food,stalk,paint('#56632a'),0,0,0);
 // Measure distance to the actual meat contours. Bias the falloff away
 // from the key light. The rice print and the instanced grains share it.
 function occlusion(x,z){
  let d=.038;
  for(const {cx,cz,reach,edges} of outlines){
   if(Math.abs(cx-x)>reach||Math.abs(cz-z)>reach)continue;
   let inside=false;
   for(const e of edges){
    const xx=x-e.x-.023,zz=z-e.z+.018;
    const t=clamp((xx*e.dx+zz*e.dz)*e.inv);
    if((zz>0)!==(zz>e.dz)&&xx<e.dx*zz/e.dz)inside=!inside;
    d=Math.min(d,(xx-e.dx*t)**2+(zz-e.dz*t)**2)
   }
   if(inside)return .19
  }
  return .26+.74*cue(Math.sqrt(d),0,.193)
 }
 tint(riceBase,occlusion);
 for(let j=0;j<9;j++){
  const u=j/9;
  cover.push([...pepper(u),.398-.208*u*u,.412-.245*u*u,0])
 }
 const grains=[],carrot=[],garnish=[];
 const rice=['#d88a2f','#ffe29c','#edb96d','#ffdfad','#d58532','#edab51','#ffd683'];
 for(let i=0;i<2160;i++){
  const a=2.399963*i+rng()*.05,r=1.776*Math.sqrt((i+rng())/2160);
  const x=r*Math.cos(a),z=r*Math.sin(a);
  const margin=cover.reduce((d,[xx,zz,w,h,yaw])=>{
   const dx=x-xx,dz=z-zz,c=Math.cos(yaw),s=Math.sin(yaw);
   return Math.min(d,((dx*c+dz*s)/w)**2+((dz*c-dx*s)/h)**2)
  },1);
  if(margin<.179)continue;
  const warmth=occlusion(x,z)*(.77+.22*rng());
  const dim=color=>new T.Color(color).multiplyScalar(warmth).getHex();
  const b=PI*rng(),dx=.03*Math.cos(b),dz=-.03*Math.sin(b),y=height(x,z)+rng()*.021;
  const slope=Math.atan((height(x+dx,z+dz)-height(x-dx,z-dz))/.06);
  grains.push([x,y,z,.033+rng()*.038,.011+rng()*.009,.021+rng()*.016,slope,0,b,dim(pick(rice))]);
  if(i%11===0)carrot.push([x,y+.008,z,.078+rng()*.111,.019+rng()*.011,.047,slope,0,b,
   dim(pick(['#ed7713','#e88718','#cb550a','#fbad26']))]);
  if(i%26===0&&margin>.37){
   const pea=rng()<.64;
   garnish.push([x,y+.027,z,pea?.046:.036,.036,pea?.081:.095,slope,0,b,dim(pea?'#ffb642':'#572317')])
  }
 }
 // A gentle curve and finer tips break up the uniformly rounded grain.
 const grain=new T.SphereGeometry(1,6,4),pos=grain.attributes.position;
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i);
  pos.setY(i,pos.getY(i)*(1-.23*x)+.37*x*x)
 }
 grain.computeVertexNormals();
 batch(food,grain,paint('#fff',0x2d1a08,43),grains,false).name='osh-rice';
 batch(food,new T.SphereGeometry(1,8,5),paint('#fff'),carrot,false);
 batch(food,k.pearl,paint('#fff'),garnish,false);
 return plate
}

'use strict';
// Working coordinates of both illustrated sheets are 1536 × 1024.
// Keep neighbouring edges out of the texture even at the last mip level.
function cutPaper(id,x,y,w,h,print){
 const sheet=$('#figures'+id);
 return surface(w,h,c=>{
  const ink=()=>c.drawImage(sheet,-x,-y,1536,1024);
  if(print)print(c,ink);else ink()
 })
}
function courtyardView(c,w,h,id){
 c.drawImage($('#panorama'+id),0,0,w,h);
 const dark=c.createLinearGradient(0,0,0,h);
 dark.addColorStop(0,'#050d2c40');dark.addColorStop(.39,'#07183c00');
 dark.addColorStop(1,id===18?'#130e3266':'#17211b59');
 c.fillStyle=dark;c.fillRect(0,0,w,h);
 panel(c,9,8,w-18,h-16,5,null,'#ffdc91ab',3);
 panel(c,16,15,w-32,h-30,4,null,'#ffda8288',1.5)
}
// Shared by the simplified Canvas theatre and small printed proofs.
function souvenirPrint(c,id){
 if(id===18){
  const ink=anhorArt();
  c.drawImage(ink.chorsu,0,562,637,333);
  c.drawImage(ink.hotel,935,512,605,384);
  c.save();c.translate(0,884);cityFloor(c,1536,140);c.restore();
  c.drawImage(ink.lamp,15,593,139,350);
  c.drawImage(ink.mallard,113,830,282,145);
  c.drawImage(ink.hen,404,812,251,129);
  c.drawImage(ink.tree,1044,633,492,359)
 }else{
  c.drawImage(cutPaper(id,0,0,768,621),75,264,734,622);
  c.drawImage(cutPaper(id,768,0,768,621),816,267,698,623);
  c.drawImage(cutPaper(id,0,622,768,402),0,743,494,261);
  c.drawImage(cutPaper(id,778,624,758,400),1050,765,486,248)
 }
}
function printedCut(k,g,img,x,y,z,w,h){
 const o=k.panel3(g,img,x,y,z,w,h,false);
 // Diffuse reflected light keeps painted faces legible behind the model.
 o.material.emissiveMap=o.material.map;
 o.material.emissive.set(0x68646a);
 o.material.specular.set(0x040201);
 o.receiveShadow=false;
 return o
}
// Two leaves slide out below the cast. Keep the hinge ever so slightly
// lower than the main board to avoid coplanar gold trim on the spine.
function slidingLeaves(parent,k,art){
 const {group,box,panel3,shadow}=k;
 const table=art.theme===19,sides=[];
 const print=table||art.theme===20?surface(272,188,c=>c.drawImage(art.floor,0,0,272,188,0,0,272,188)):art.floor;
 for(const side of [-1,1]){
  const leaf=group(parent,0,table?.201:-.022,table?-.13:-.28);
  if(side===1)leaf.name='stage-edge';
  const skin=art.theme===20?'#163754':art.theme===18?'#10203c':'#60272d';
  box(leaf,skin,0,table?-.187:-.092,0,1.78,table?.369:.171,table?2.35:2.77,false);
  box(leaf,'gold',0,-.052,0,1.789,.027,table?2.368:2.781,false);
  const top=panel3(leaf,print,0,0,0,1.769,table?2.35:2.758,false);
  top.rotation.x=-PI/2;
  shadow(leaf,0,table?-.407:-.187,0,3.8,4.36,.82);
  sides.push({side,leaf})
 }
 return r=>{
  for(const {side,leaf}of sides){
   const slide=cue(r.hero,.56,.895);
   leaf.visible=slide>.002;
   leaf.scale.x=.001+.999*slide;
   leaf.position.x=side*((table?3.618:3.56)+.89*slide);
  }
 }
}
// A few individually tumbling petals, born in the tree canopy. Each
// enters and disappears within the set instead of crossing the message.
function fallingBlossoms(parent,k,id){
 const {T,batch,rect}=k,rng=random(id*996);
 const im=surface(88,76,c=>{
  stencil(c,'M4 34C9 7 51 -3 69 10Q85 17 70 31Q98 33 74 57Q36 85 4 34Z',
   enamel(c,76,'#fff7ce','#ff9992','#cd4254'),'#ffce8f',2);
  stencil(c,'M7 34Q42 26 65 32',null,'#fff2cc',2)
 });
 const m=new T.MeshBasicMaterial({map:k.texture(im),side:T.DoubleSide,alphaTest:.52});
 const seeds=Array.from({length:26},(_,i)=>[rng(),rng(),rng(),rng(),i%2?-1:1]);
 const o=batch(parent,rect,m,seeds.map(()=>[0,0,0,.01]),false),stamp=new T.Object3D();
 o.receiveShadow=false;
 return (t,lights,power)=>{
  const a=PI*t/6;
  seeds.forEach(([start,u,v,f,side],i)=>{
   const q=(t/6+start)%1,b=q*PI*2;
   const size=(.042+f*.078)*lights*cue(q,0,.13)*(1-cue(q,.8,1))*(1+power);
   const drift=.425*Math.sin(b+6*f)+.17*Math.cos(2*b+7*u);
   const x=id===18?3.03+1.55*u-q*1.96:side*(1.52+u*2.15+.31*q);
   stamp.position.set(x+drift,(id===18?2.55:5.65)*(1-q)+.09,-.68+v*1.56);
   stamp.rotation.set(a*5+u*8,b*3+f*7,b*2+v*3);
   stamp.scale.set(size,size*.92,1);stamp.updateMatrix();o.setMatrixAt(i,stamp.matrix)
  });
  o.instanceMatrix.needsUpdate=true
 }
}
// The outside has its own gilt binding and a panoramic inlay instead of
// the generic ticket. Only the title on this face is visible when closed.
function souvenirCover(card){
 const id=card.id,city=id===18;
 return surface(1512,980,(c,w,h)=>{
  c.fillStyle=city?enamel(c,h,'#204b64','#152b45','#0d182c'):enamel(c,h,'#107872','#0b4846','#0b2f36');
  c.fillRect(0,0,w,h);borders(c,w,h,23,true);
  const frame=new Path2D('M154 701V362Q154 201 360 174Q565 153 756 52Q947 153 1152 174Q1358 201 1358 362V701Z');
  c.save();c.clip(frame);
  c.drawImage($('#panorama'+id),146,42,1220,696);
  if(city){
   const ink=anhorArt();
   c.drawImage(ink.chorsu,127,322,478,209);
   c.drawImage(ink.hotel,888,271,420,259);
   c.save();c.translate(151,512);cityFloor(c,1210,196);c.restore();
   cityBadge(c,752,530,447);
   c.drawImage(ink.lamp,158,254,137,344);
   c.drawImage(ink.tree,918,285,523,381);
   c.drawImage(ink.mallard,284,434,418,212);
   c.drawImage(ink.hen,786,428,369,189)
  }else{
   c.drawImage(cutPaper(id,0,0,768,621),231,227,606,490);
   c.drawImage(cutPaper(id,768,0,768,621),734,239,590,477);
   c.drawImage(cutPaper(id,0,622,768,402),144,521,426,224);
   c.drawImage(cutPaper(id,778,624,758,400),954,540,427,225)
  }
  c.restore();
  c.strokeStyle='#b07328';c.lineWidth=16;c.stroke(frame);
  c.strokeStyle='#ffeab5';c.lineWidth=6;c.stroke(frame);
  for(const side of [-1,1]){
   c.save();c.translate(756,0);c.scale(side,1);
   for(let i=0;i<6;i++)star(c,649,307+i*74,i%2?12:22,foil,8);
   for(let i=0;i<5;i++)star(c,265+i*73,105+9*i,10+6*Math.sin(PI*i/4),foil,8);
   c.restore()
  }
  titleText(c,foilMark,756,772,35,570);
  printHeading(c,card,756,887,107,1211,'#ffe5a3');
  varnish(c,w,h,.052)
 })
}

// The centre fold always fits the same binding. On portrait screens only
// the two wings are narrower. Reflow the ink once per layout, and remap
// all six patches so no letter is stretched at a fold.
function fittedLetter(art,pages,wings,k){
 const paper=pages[0].material,wideMap=paper.map;
 let layout=false,source,narrow,narrowMap;
 return portrait=>{
  if(layout!==portrait){
   layout=portrait;
   const scale=portrait?.29:1;
   const margin=scale/(2+2*scale);
   for(const {parent} of wings)parent.scale.x=scale;
   for(const [i,patch]of pages.entries()){
    const uv=patch.geometry.attributes.uv;
    const left=[0,margin,1-margin][i%3],right=[margin,1-margin,1][i%3];
    for(let j=0;j<uv.count;j++)uv.setX(j,j%2?right:left);
    uv.needsUpdate=true
   }
  }
  // Keep two fixed-size textures. Uploading 1620 px into the existing
  // 2460 px allocation leaves part of the previous greeting visible.
  if(!portrait){paper.map=wideMap;return art.sheet}
  if(source!==art.sheet){
   source=art.sheet;
   narrow=sheetPrint(art.card,false)
  }
  paper.map=narrowMap??=k.texture(narrow);
  return narrow
 }
}

'use strict';
// Aligned cutouts from the same sheet for the slipcase, fallback and stage.
// The left-hand tree branch is 40px below the bottom of the hotel.
function anhorArt(){
 return {
  chorsu:cutPaper(18,0,86,778,353),
  hotel:cutPaper(18,781,0,755,440),
  lamp:cutPaper(18,15,445,222,550),
  tree:cutPaper(18,729,445,807,567),
  mallard:cutPaper(18,240,467,448,227),
  hen:cutPaper(18,292,744,404,207)
 }
}
function cityFloor(c,w,h){
 c.save();c.scale(w/1536,h/408);
 c.fillStyle=enamel(c,408,'#244674','#286780','#145675','#134464','#142b4c');
 c.fillRect(0,0,1536,408);
 const rng=random(7582);
 for(const [x,r,color]of [[157,97,'#fb8e4c'],[763,91,'#79eaf5'],[1080,180,'#faa15d'],[1175,116,'#faaa70']]){
  const g=c.createLinearGradient(x-r,0,x+r,0);
  g.addColorStop(0,color+'00');g.addColorStop(.5,color+'a8');g.addColorStop(1,color+'00');
  c.fillStyle=g;c.fillRect(x-r,0,r*2,408)
 }
 for(let i=0;i<1550;i++){
  const x=rng()*1536,y=rng()*408;
  const d=Math.min(Math.abs(x-150),Math.abs(x-1130)*.57,Math.abs(x-768)*1.2);
  const hot=d<rng()*123;
  c.fillStyle=hot?(x<870&&x>550?'#c9ffff9b':'#ffca76ba'):i%2?'#76dbe838':'#081c4084';
  c.beginPath();c.ellipse(x,y,2+24*rng(),.4+1.65*rng(),0,0,PI*2);c.fill()
 }
 c.restore()
}
// One surface for the unfolded stage. Paint reflected architecture once,
// then displace the reflected rays in the fragment shader, in card space.
function anhorWater(parent,k,ink){
 const mirror=surface(1536,408,(c,w,h)=>{
  cityFloor(c,w,h);
  c.save();c.scale(1,-1);c.globalAlpha=.63;
  c.drawImage(ink.chorsu,46,-352,545,254);
  c.drawImage(ink.hotel,963,-399,486,301);
  c.drawImage(ink.lamp,29,-533,132,351);
  c.drawImage(ink.tree,1010,-671,507,367);
  c.restore()
 });
 const phase={value:0},touch={value:0};
 const mat=new k.T.MeshBasicMaterial({map:k.texture(mirror),side:k.T.DoubleSide});
 mat.onBeforeCompile=shader=>{
  shader.uniforms.riverPhase=phase;shader.uniforms.riverTouch=touch;
  shader.fragmentShader='uniform float riverPhase, riverTouch;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   vec2 uv=vMapUv, p=(uv-.5)*vec2(10.68,2.75);
   float a=riverPhase;
   float j=sin(9.*p.x+11.*p.y+3.*a)+.49*sin(19.*p.x-5.*a+21.*p.y);
   float h=sin(37.*p.y+4.*a+1.3*j)+.56*sin(68.*p.y-5.*a+j);
   float d=length(vec2(p.x,(p.y+.28)*1.52));
   float splash=sin(22.*d-8.*a+.5*j)*riverTouch;
   vec2 reflected=uv+vec2(.006*h,.028*(h+.8*j+splash));
   vec3 col=texture2D(map,reflected).rgb;
   float sun=exp(-abs(p.x-2.57+.16*j)*3.)+.67*exp(-abs(p.x+4.65+.17*j)*5.);
   float spire=exp(-abs(p.x+.113*j)*4.);
   float glint=smoothstep(.83,1.5,h+.14*j);
   col*=.86+.18*h;
   col+=(vec3(1.,.46,.14)*sun+vec3(.42,.83,.97)*spire)*(.12+.91*glint);
   col+=vec3(.45,.76,.92)*(.14*glint+.23*smoothstep(.75,1.,splash));
   diffuseColor.rgb*=col;
  `)
 };
 const river=k.panel3(parent,mat,0,.003,-.279,10.68,2.75,false);
 river.name='anhor';river.rotation.x=-PI/2;river.receiveShadow=false;
 return (a,power,r)=>{
  river.visible=r.hero>.56;
  river.scale.x=7.12+3.56*cue(r.hero,.56,.895);
  phase.value=a;touch.value=power
 }
}

// Cut the head at the collar, with an overlap below the pivot. The neck
// turns without stretching the face or exposing a gap in the feathers.
function dabblingDuck(parent,k,im,female){
 const w=im.width,h=im.height,s=(female?1.29:1.437)/w;
 const [cx,cy,clip]=female?[123,104,'M0 0H198V85L170 109L144 127L94 123L65 99H0Z']:
  [321,116,'M247 0H448V124H367L316 142L287 129L272 100L247 97Z'];
 const head=surface(w,h,c=>{
  c.clip(new Path2D(clip));c.drawImage(im,0,0)
 });
 const body=surface(w,h,c=>{
  c.drawImage(im,0,0);
  if(female)c.clearRect(0,0,173,101);
  else c.clearRect(275,0,174,109)
 });
 const g=k.group(parent),float=k.group(g);
 g.name=female?'hen':'mallard';
 const pivot=k.group(float,(cx-w/2)*s,(h-cy)*s,.009);pivot.name=g.name+'-neck';
 const feathers=printedCut(k,float,body,0,h*s/2,0,w*s,h*s);
 const face=printedCut(k,pivot,head,(w/2-cx)*s,(cy-h/2)*s,0,w*s,h*s);
 for(const o of [feathers,face])o.material.emissive.set(0xad9b96);
 // Squashed, reflected ink meets the contact shadow at the waterline.
 const reflected=surface(w,112,c=>{
  c.save();c.scale(1,-1);
  for(let i=0;i<111;i++){
   c.globalAlpha=.68*(1-i/112);
   c.drawImage(im,0,h-2*i-2,w,2,Math.sin(i*.51)*i*.16,-i-1,w,1)
  }
  c.restore()
 });
 const mirror=k.panel3(g,new k.T.MeshBasicMaterial({map:k.texture(reflected),transparent:true,depthWrite:false}),0,.004,.198,w*s,.413,false);
 mirror.rotation.x=-PI/2;
 k.shadow(g,0,.003,0,w*s*1.14,.53,.86);
 const wave=surface(420,145,c=>{
  for(let j=0;j<5;j++){
   c.beginPath();c.ellipse(210,72,168+j*9,26+j*10,0,.16+j*.67,PI*1.2+j*.68);
   c.lineWidth=j===0?5.5:3.25;c.strokeStyle=j%2?'#fff2b6':'#b4fcff';c.stroke()
  }
 });
 const water=k.panel3(g,new k.T.MeshBasicMaterial({map:k.texture(wave),transparent:true,depthWrite:false}),0,.006,0,1,.62,false);
 water.rotation.x=-PI/2;water.name='wake';
 return (a,power,spread)=>{
  const b=a+(female?2.31:0),sign=female?1:-1;
  const bob=.5-.5*Math.cos(4*b),dip=(.5+.5*Math.sin(2*b))**6;
  g.position.set((female?-2.10:-3.626)+.125*Math.sin(b)+(.76-.09*sign)*(1-spread)+.058*power*sign,
   .009,(female?.345:.525)+.099*Math.sin(2*b)+.045*power);
  g.rotation.y=-sign*.103+.093*Math.cos(b);
  float.position.y=-.016+.015*bob;
  float.rotation.z=sign*(.014*Math.cos(4*b)+.031*dip+.013*power);
  pivot.rotation.z=sign*(.24*dip-.048*Math.sin(3*b)-.19*power);
  water.scale.x=w*s*(1.22+.089*bob+.126*power);
  water.material.opacity=.65+.22*bob+.13*power;
  mirror.material.opacity=.64+.13*bob
 }
}

// Flight feathers fan out from a hinged wrist. The long bill points along
// the tangent of the orbit and the trailing legs stay behind the tail.
function whiteStork(parent,k){
 const body=surface(640,128,c=>{
  stencil(c,'M155 73L47 75L19 73M163 78L42 94L9 94',null,'#80352b',10);
  stencil(c,'M155 72L47 74L19 72M163 77L42 93L9 93',null,'#ffa266',6);
  stencil(c,'M553 40L636 56L636 59L553 65Z','#e96537','#7f3025',3);
  stencil(c,'M150 56Q188 47 232 50Q321 9 376 41C418 56 477 43 503 32Q537 14 560 41L559 62Q541 61 518 61C463 78 401 73 372 87Q310 121 228 84L145 91Z',
    enamel(c,110,'#fff4cc','#fffdf2','#eff5ff','#9d9fbc'),'#60495b',3);
  stencil(c,'M164 59L244 48L281 75L171 80L201 74L159 69Z','#243054');
  stencil(c,'M509 44Q541 31 557 46L541 49L532 56Z','#262337');
  discInk(c,538,44,4,'#180f1e','#ffc365',1.5);
  stencil(c,'M552 49L626 56',null,'#ffbb69',3)
 });
 // A folded strip through the centre of the breast keeps a profile
 // when the stork banks head-on and the broad side goes edge-on.
 const top=surface(640,116,c=>{
  stencil(c,'M157 45L30 39M166 69L24 77',null,'#e9894d',7);
  stencil(c,'M535 47L636 58L535 69Z','#f18043');
  stencil(c,'M151 27L238 29Q348 -20 385 43L505 43Q539 20 560 58Q539 96 505 73L385 73Q348 136 238 87L151 89Z',
   enamel(c,116,'#8c829e','#fff1cc','#fff8ea','#bec4d6','#625878'),'#584a57',3)
 });
 const arm=surface(264,257,c=>{
  stencil(c,'M7 239Q12 133 47 86L56 15Q171 1 248 31Q210 85 193 153L184 255Z',
   enamel(c,257,'#9fa3bf','#fff9e8','#fff5dd'),'#6d6177',3);
  for(let j=0;j<8;j++)stencil(c,'M'+(34+j*12)+' '+(231-j*5)+'l46 -116l19 -31l-29 103Z',j<4?'#343550':'#c0bcd0')
 });
 const hand=surface(300,264,c=>{
  for(let j=0;j<10;j++){
   c.save();c.translate(136+j*12,238);c.rotate(-.655+j*.089);c.scale(1,1-.0048*(j-6)**2);
   stencil(c,'M-14 0Q-35 -122 -3 -218Q21 -190 13 -18Z',enamel(c,206,'#232643','#3a4361'),'#171d35',2);
   c.restore()
  }
  stencil(c,'M42 246Q121 188 129 137L152 154L162 125L191 146L195 107L218 122L232 88Q260 115 257 242Z',
   enamel(c,255,'#fff4c9','#fff9eb','#cfd6ec','#fffdf4'));
  stencil(c,'M148 220Q206 181 245 166M143 208L186 174',null,'#b1b5c6',4)
 });
 const bird=k.group(parent);bird.name='stork';
 printedCut(k,bird,body,0,0,0,1.52,.304);
 printedCut(k,bird,top,0,-.009,0,1.52,.256).rotation.x=-PI/2;
 const wings=[-1,1].map(side=>{
  const joint=k.group(bird,-.013,.018,.012*side);joint.name='stork-wing';
  printedCut(k,joint,arm,-.035,.199,0,.494,.454);
  joint.scale.y=.886;
  const wrist=k.group(joint,.032,.382,0);
  printedCut(k,wrist,hand,-.091,.173,0,.577,.501);
  return {joint,wrist,side}
 });
 return (a,power)=>{
  const theta=a-3.08;
  const effort=.31+.69*(.5+.5*Math.cos(a*3+.31))**2;
  const beat=a*11+.49*Math.sin(3*a);
  const lift=.183+(.726*effort+.174*power)*Math.sin(beat)+.19*power;
  // Climb on the far arc so the trailing primaries clear the upper deck.
  const rise=.382*(.5-.5*Math.cos(theta))**5;
  bird.position.set(2.604*Math.sin(theta),3.93+rise+.302*Math.sin(2*theta)-.068*effort*Math.sin(beat-.4)+.22*power,1.03*Math.cos(theta)+.128);
  bird.rotation.order='YXZ';
  bird.rotation.y=Math.atan2(1.03*Math.sin(theta),2.604*Math.cos(theta));
  bird.rotation.z=.108*Math.cos(2*theta)+.28*rise*Math.sin(theta)+.054*Math.sin(beat-.5)*effort+.089*power;
  bird.rotation.x=-.315-.27*Math.sin(theta)**6;
  for(const {joint,wrist,side}of wings){
   joint.rotation.x=side*(PI/2-lift);
   wrist.rotation.x=side*(.14+effort*(.43*Math.cos(beat)+.21*Math.sin(beat)));
   wrist.rotation.z=.034+.12*Math.cos(beat)*effort
  }
 }
}

'use strict';
// A morning in the apricot garden. The porcelain service shares the same
// brushwork on the outside binding and on the wheel-thrown clay bodies.
// Paxtagul brushwork. The three lobes meet at the calyx, each with a
// second cobalt contour. Keep most of the porcelain free of gold.
function teaCotton(c,x,y,s){
 const white='#fffdf1',line='#e4aa49',aqua='#41bbcb',navy='#08235c';
 c.save();c.translate(x,y);c.scale(s,s);c.lineJoin='round';c.lineCap='round';
 for(const side of [-1,1]){
  c.save();c.scale(side,1);
  stencil(c,'M2 29C14 0 37 -56 71 -52C121 -46 104 31 2 29Z',white,line,2.4);
  stencil(c,'M12 24Q69 19 87 -26C86 1 56 26 12 24','#aacde7');
  stencil(c,'M-2 67C37 48 25 17 82 24C96 24 101 6 114 -1C111 34 75 61 34 56Q79 50 93 32C61 48 40 26 -2 77Z',aqua,white,2);
  stencil(c,'M8 64C23 87 61 86 86 64C123 34 132 59 117 69C109 75 101 60 115 59M94 -52C128 -94 126 -32 104 -31',null,line,4);
  stencil(c,'M95 -55Q96 -93 59 -83Q91 -76 95 -55M56 66Q67 48 96 49Q77 66 56 66',white);
  discInk(c,60,-68,4,line);discInk(c,38,72,4,white);
  c.restore()
 }
 stencil(c,'M0 35C-6 0 -64 -65 -21 -94Q1 -111 21 -94C64 -65 6 0 0 35Z',white,navy,8);
 stencil(c,'M0 35C-6 0 -64 -65 -21 -94Q1 -111 21 -94C64 -65 6 0 0 35Z',null,line,2.4);
 stencil(c,'M0 66Q-8 28 -42 23Q-7 39 0 11Q8 39 42 23Q8 28 0 66Z',navy,line,3);
 discInk(c,0,63,6,line);c.restore()
}
// Two die-cut wings hinge together along the dark leading edge.
function teaWing(c){
 stencil(c,'M5 103C7 61 43 10 109 5Q135 42 79 89C112 141 39 174 5 103Z','#46213d','#ffda85',4);
 stencil(c,'M16 96Q32 40 93 25Q98 61 16 96M17 103Q79 65 70 116Q53 145 17 103Z','#ff701e');
 stencil(c,'M11 98Q44 81 94 16Q61 82 11 98M12 104L44 133L16 108Z','#ffd24b');
 for(let i=0;i<6;i++)discInk(c,106-i*i*1.1,20+i*11,3,'#fff9c7')
}
function teaSky(c,w,h){courtyardView(c,w,h,20)}
// All three settings share one sheet. Keep the same cut lines on the
// binding, on the little paper hinges and in the flat player.
let morningPrints;
function teaPrints(){
 return morningPrints??={
  squirrel:cutPaper(20,0,0,757,543),hedgehog:cutPaper(20,834,0,634,543),
  basket:cutPaper(20,0,547,736,477),poppies:cutPaper(20,740,547,796,477)
 }
}
function morningPose(a,side,power){
 const nod=(.5+.5*Math.cos(2*a+side*1.26))**4;
 return {
  turn:side*(.022*Math.sin(3*a+side)+.049*nod-.064*power),
  lift:.034*Math.sin(4*a+side)+.086*power,
  blink:(.5+.5*Math.cos(3*a+side*1.6))**140
 }
}
// The original artwork has the eyes printed open. The two little curved
// eyelids are separate prints fixed to the head, just above the fur.
function teaLids(k,body,d,side,im){
 const squirrel=side<0;
 const spots=squirrel?[[498,265,74,58,.18],[611,224,48,63,-.17]]:
  [[1016-834,205,49,57,-.18],[1125-834,235,73,59,-.24]];
 const lid=surface(100,80,c=>{
  c.beginPath();c.ellipse(50,40,50,40,0,0,PI*2);
  c.fillStyle=enamel(c,80,squirrel?'#bb6322':'#b37648','#ffdbab','#fff0c7');c.fill();
  stencil(c,'M9 37Q46 61 87 31Q53 71 9 37Z','#48211c');
  stencil(c,'M16 40L5 31L21 37Z','#56261b')
 });
 return spots.map(([x,y,w,h,r])=>{
  const mat=new k.T.MeshBasicMaterial({map:k.texture(lid),side:k.T.DoubleSide,transparent:true,depthWrite:false});
  const o=k.panel3(body,mat,(x-im.width/2)*d,(im.height-y)*d,.013,w*d,h*d,false);
  o.rotation.z=r;
  return o
 })
}
function breakfastPaper(stage,k,art,setting){
 const prints=teaPrints(),leaves=slidingLeaves(stage,k,art),petals=fallingBlossoms(stage,k,20);
 const guests=[-1,1].map(side=>{
  const name=side<0?'squirrel':'hedgehog',im=prints[name];
  const hinge=k.group(stage,0,0,-.98),h=side<0?3.33:3.21,d=h/im.height;
  const actor=printedCut(k,hinge,im,0,h/2,0,im.width*d,h);
  actor.name='tea-'+name;
  const lids=teaLids(k,hinge,d,side,im);
  const near=side<0?'basket':'poppies',ink=prints[near];
  const front=k.group(stage,0,.003,.62),w=setting?2.56:2.94,b=w*ink.height/ink.width;
  printedCut(k,front,ink,0,b/2,0,w,b).name='tea-'+near;
  k.shadow(front,0,.008,0,w*.98,1.06,.84);
  return (a,power,r,up)=>{
   const {turn,lift,blink}=morningPose(a,side,power);
   const spread=.84*cue(r.hero,.69,1)+.16*r.boxes;
   // The squirrel leans out as the spout goes up so that both faces
   // stay visible even from an oblique viewing angle.
   hinge.position.x=side*(2.09+.43*spread+(side<0?.325+(setting?.48+.23*up:0):(setting?.54:.075)));
   hinge.position.y=-.083+lift;
   hinge.rotation.y=-side*(.091+.022*Math.sin(2*a+side));
   hinge.rotation.z=turn;
   for(const lid of lids){
    lid.visible=blink>.02;
    lid.material.opacity=cue(blink,.02,.6)
   }
   front.position.x=side*(2.36+(setting?1.67:1.24)*spread);
   front.rotation.y=-side*.105;
   front.rotation.x=-(1-r.boxes)*PI*.26;
   front.rotation.z=side*(.012+.028*power)*Math.sin(a*3+side)
  }
 });
 return (t,lights,power,r,up)=>{
  leaves(r);petals(t,lights,power);
  for(const move of guests)move(t*PI/6,power,r,up)
 }
}
// A printed version for the closed jacket and non-WebGL devices. Position
// and cut-off timing are shared with the physical service.
function teaBadge(c,x,y,h,t=0,power=0,setting=0){
 c.save();c.translate(x,y);c.scale(h/650,h/650);
 const blue='#113784',milk='#fffae8',gold='#eab84d',a=t*PI/3;
 const pose=setting===2?brewPose(t,power):brewPose(0),p=setting===2?teaFlow(pose,t,power):{strength:0};
 const print=teaPrints(),cover=c.canvas.width>900;
 const sideSpace=cover?1.65:1;
 c.save();c.translate(58+77*Math.sin(a),-420-30*Math.cos(2*a));c.rotate(.35);
 for(const side of [1,-1]){
  c.save();c.scale(side*(.23+.09*Math.cos(a*15)),.31);c.translate(0,-100);teaWing(c);c.restore()
 }
 c.restore();
 for(const side of [-1,1]){
  const image=side<0?print.squirrel:print.hedgehog;
  const {turn,lift}=morningPose(a/2,side,power);
  const size=cover?.54:.425;
  c.save();
  c.translate(side*(176*sideSpace+(setting===2&&side<0?12*pose.lift:0)),-79-85*lift);
  c.rotate(-turn);c.scale(size,size);
  c.drawImage(image,-image.width/2,-image.height);c.restore()
 }
 c.save();c.translate(0,-35);
 if(!setting){c.scale(1.52,1.52);c.translate(-192,0)}
 else{
 c.translate(40,0);c.scale(.635,.635);
 discInk(c,pose.x*100,0,113,'#20132b66',null,0,.097);
 c.save();c.translate(100*pose.x,-100*pose.y);c.rotate(pose.angle);c.lineCap='round';
 const handle='M-67 -67C-202 -132 -217 -9 -103 53';
 stencil(c,handle,null,gold,29);stencil(c,handle,null,blue,24);stencil(c,handle,null,'#668cd1',4);
 stencil(c,'M76 63C204 69 158 -61 228 -70L219 -100C130 -72 160 -10 77 -5Z',milk,gold,4);
 stencil(c,'M187 -84L192 -51Q206 -69 227 -70L218 -99Z',blue,gold,3);
 panel(c,-68,87,136,14,7,milk,gold,3);
 stencil(c,'M-76 -72C-166 -19 -141 75 -65 93H65C141 75 166 -19 76 -72Z',enamel(c,104,'#0d4899','#081959'),gold,4);
 teaCotton(c,0,13,.55);
 for(const side of [-1,1]){
  c.save();c.scale(side*.53,1);teaCotton(c,173,10,.48);c.restore()
 }
 panel(c,-75,-94,150,23,6,milk,gold,4);
 stencil(c,'M-79 -93Q0 -149 79 -93Q34 -80 -79 -93',blue,gold,4);
 discInk(c,0,-119,17,milk,gold,4,.48);
 discInk(c,0,-139,19,blue,gold,4,.69);
 c.restore();
 }
 c.save();c.translate(192,0);
 discInk(c,0,-8,115,milk,gold,3,.16);discInk(c,0,-8,96,null,blue,3,.14);
 panel(c,-37,-31,74,20,5,blue,gold,4);
 stencil(c,'M-90 -96Q-81 -23 0 -21Q81 -23 90 -96Z',blue,gold,4);
 teaCotton(c,0,-52,.27);teaCotton(c,-48,-56,.22);teaCotton(c,48,-56,.22);
 discInk(c,0,-96,89,milk,gold,4,.2);
 discInk(c,0,-92,78,'#9a3d09','#f89b22',3,.16);
 for(let j=0;j<3;j++){
  const u=(t/3+j/3)%1;
  c.save();c.globalAlpha=.57*Math.sin(PI*u)**2;c.translate(-8+Math.cos(2*PI*u)*16,-120-146*u);
  stencil(c,'M0 51C-37 3 47 -4 0 -60',null,'#fff9ee',4);c.restore()
 }
 c.restore();
 if(p.strength>.001){
  const X=pose.lipX*100,Y=-pose.lipY*100;
  c.lineCap='round';c.beginPath();
  for(let i=0;i<=16;i++){
   const v=p.tail+(p.head-p.tail)*i/16;
   c.lineTo(X+59*v,Y+(100*p.dx*Math.tan(pose.angle-.274)*(1-v)+(-92-Y)*v)*v)
  }
  c.strokeStyle='#bc5212';c.lineWidth=8*p.strength;c.stroke();
  c.strokeStyle='#ffd56b';c.lineWidth=3.5*p.strength;c.stroke()
 }
 c.restore();
 const w=cover?304:160;
 c.drawImage(print.basket,-336*sideSpace,-w*.65-10,w,w*.65);
 c.drawImage(print.poppies,336*sideSpace-w,-w*.60-10,w,w*.60);
 c.restore()
}
// The pot and every cross section of the pour use the same clock. The time
// needed for tea to fall is independent of the animation frame rate.
function brewPose(t,power=0){
 const u=(t%6+6)%6,theta=t*PI/3;
 const boost=clamp(power);
 const arm=cue(u,.12,2.17)*(1-cue(u,4.19,5.96));
 const lift=arm+boost*(1-arm);
 const tilt=cue(u,1.21,3.08)*(1-cue(u,3.99,5.36));
 const lean=tilt+boost*(1-tilt);
 const angle=(.774+.031*Math.sin(theta*2+.5))*lean+.035*lift+.022*boost;
 const x=-1.224+.20*lift+.034*Math.sin(theta)*lift;
 const y=1.025+1.748*lift+.07*lean*Math.sin(theta*2-.6)+.098*boost;

 return {x,y,lift,angle,lean,
  lipX:x+2.233*Math.cos(angle)+.854*Math.sin(angle),
  lipY:y-2.233*Math.sin(angle)+.854*Math.cos(angle),
  level:.716+.126*cue(u,2.74,4.53)*(1-cue(u,4.8,5.98))+.047*boost}
}
// Cross sections get narrower as the tea gathers speed. After the kettle
// tips back, the last section clears the lip and falls into the bowl.
function teaFlow(pose,t,power){
 const u=(t%6+6)%6,tap=cue(power,.68,.98);
 const settle=1-cue(u,4.69,5.45);
 const head=Math.max(clamp((u-2.47)/.34)*settle,tap);
 const tail=clamp((u-4.35)/.33)*(1-tap)*settle;
 const base=cue(u,2.45,2.58)*(1-cue(u,4.34,4.69));
 const strength=pose.lift*Math.max(base,tap);
 return {head,tail,strength,dx:.59+.035*Math.sin(2*PI*t)}
}
function teaJet(parent,k){
 const {T}=k,n=30,sides=12,g=new T.PlaneGeometry(1,1,sides,n);
 const p=g.attributes.position,normal=g.attributes.normal;
 p.setUsage(35048);normal.setUsage(35048);
 const syrup=surface(128,64,c=>{
  const g=c.createLinearGradient(0,0,128,0);
  for(const [u,col] of [[0,'#c05a14'],[.12,'#ffbc50'],[.2,'#ffe6a4'],[.25,'#ffce65'],[.49,'#a23808'],[.62,'#bd4b04'],[.73,'#ffaf29'],[.79,'#fff0ac'],[.82,'#ffd358'],[.95,'#b84f0a'],[1,'#c05a14']])g.addColorStop(u,col);
  c.fillStyle=g;c.fillRect(0,0,128,64)
 });
 const amber=new T.MeshPhongMaterial({map:k.texture(syrup),emissive:0x502001,specular:0xfff2ad,shininess:45,side:T.DoubleSide});
 const jet=k.obj(parent,g,amber,0,0,0,false);
 jet.name='tea-stream';jet.frustumCulled=false;
 const drops=[0,1].map(()=>k.ball(parent,amber,0,0,0,.04));
 return (pose,t,power)=>{
  const {lipX:x,lipY:y,level,angle}=pose;
  const u=(t%6+6)%6;
  const {head,tail,strength,dx}=teaFlow(pose,t,power);
  const dy=level-.027-y,slope=-dx*Math.tan(angle-.274);
  jet.visible=strength>.001&&head-tail>.0001;
  const arc=v=>y+v*(slope+(dy-slope)*v);
  if(jet.visible){
   for(let i=0;i<=n;i++){
    const v=tail+(head-tail)*i/n,der=slope+2*(dy-slope)*v,inv=1/Math.hypot(dx,der);
    const taper=1-.45*Math.min(1,(head<1?Math.exp(-1.1*(n-i)):0)+(tail>0?Math.exp(-i):0));
    const radius=strength*taper*(.063+.0032*Math.sin(v*15-t*PI*6))*(dx*inv)**.45;
    for(let j=0;j<=sides;j++){
     const alpha=2*PI*j/sides,X=-der*inv*Math.cos(alpha),Y=dx*inv*Math.cos(alpha),Z=-Math.sin(alpha);
     const index=i*(sides+1)+j;
     p.setXYZ(index,x+v*dx+radius*X,arc(v)+radius*Y,-.27+radius*Z);
     normal.setXYZ(index,X,Y,Z)
    }
   }
   p.needsUpdate=normal.needsUpdate=true
  }
  for(let i=0;i<2;i++){
   const v=(u-4.43-i*.152)/.378,d=drops[i];
   d.visible=v>0&&v<1&&power<.5;
   if(!d.visible)continue;
   const s=brewPose(t-v*.378),width=(.045-.013*i)*cue(v,0,.13)*(1-cue(v,.91,1));
   d.position.set(s.lipX+(.512-i*.082)*v,s.lipY+(level-s.lipY)*v*(.19+.81*v),-.27);
   d.scale.set(width,width*(1.26+.51*v),width)
  }
  return {hit:Math.max(cue(u,2.788,2.98)*(1-cue(u,4.54,5.39)),cue(power,.89,1)),
   x:(x+dx-1.925)*cue(u,2.48,2.84)*(1-cue(u,4.4,4.91))}
 }
}
// A real, nearly horizontal tea surface. Travelling circular waves deform
// the reflected window. One edge of the meniscus catches the morning light.
function teaBowl(saucer,k){
 const {T}=k;
 const brew=surface(512,512,c=>{
  const gradient=c.createRadialGradient(310,362,10,256,256,259);
  for(const [u,col] of [[0,'#fda329'],[.43,'#cf570d'],[.76,'#89320a'],[.951,'#6a2105'],[1,'#ffc46d']])gradient.addColorStop(u,col);
  c.fillStyle=gradient;c.fillRect(0,0,512,512);
  discInk(c,309,69,124,'#fff8c165',null,0,.09,.11);
  discInk(c,178,56,30,'#fffcd992',null,0,.17,-.23);
  const rng=random(98);
  for(let i=0;i<56;i++){
   const a=rng()*2*PI,r=232+rng()*13,b=1.8+4*rng();
   discInk(c,256+r*Math.cos(a),256+r*Math.sin(a),b,'#9d410c','#ffc866',1.5)
  }
 });
 const N=26,M=52,g=new T.PlaneGeometry(1,1,M,N),p=g.attributes.position;
 const uv=g.attributes.uv;
 p.setUsage(35048);g.attributes.normal.setUsage(35048);
 const surfaceMesh=k.obj(saucer,g,new T.MeshPhongMaterial({map:k.texture(brew),specular:0xffeacc,shininess:51,side:T.DoubleSide}),0,0,0,false);
 surfaceMesh.name='tea-surface';surfaceMesh.frustumCulled=false;
 const cos=[],sin=[];
 for(let j=0;j<=M;j++){cos[j]=Math.cos(2*PI*j/M);sin[j]=Math.sin(2*PI*j/M)}
 for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
  uv.setXY(i*(M+1)+j,.5+.5*cos[j]*i/N,.5-.5*sin[j]*i/N)
 }
 const bubbles=Array.from({length:9},()=>k.ball(saucer,'#ffce72',0,0,0,.01));
 return (t,level,{x,hit})=>{
  const radius=.757+.49*(level-.716);
  surfaceMesh.position.y=level;
  for(let i=0;i<=N;i++){
   const r=radius*i/N;
   for(let j=0;j<=M;j++){
    const X=r*cos[j],Z=r*sin[j],d=Math.sqrt((X-x)**2+Z*Z);
    const wave=.032*Math.sin(28*d-8*PI*t)*Math.exp(-3.4*d)-.045*Math.exp(-d*d*190);
    const h=hit*wave*(1-i/N)+.017*(i/N)**16;
    p.setXYZ(i*(M+1)+j,X,h,Z)
   }
  }
  p.needsUpdate=true;g.computeVertexNormals();
  for(let i=0;i<bubbles.length;i++){
   const bubble=bubbles[i],phase=(2*t+i*.34)%1,r=.063+.124*phase;
   const size=.018*(1+.28*Math.cos(i))*hit*Math.sin(phase*PI);
   bubble.position.set(x+r*Math.cos(i*4),level+.021+.044*Math.sin(phase*PI),r*Math.sin(i*4));
   bubble.visible=size>.0001;bubble.scale.set(size,size*.86,size)
  }
 }
}
function teaBorder(c,w,y,milk,gold,n){
 for(let i=0;i<n;i++){
  const s=w/n;
  c.save();c.translate(i*s,y);c.scale(s/32,1);
  stencil(c,'M0 3Q7 -13 16 -3T32 3',null,gold,2.6);
  discInk(c,9,4,3.4,milk);discInk(c,24,-4,3.4,milk);c.restore()
 }
}
function glazePrint(bowl=false){
 const milk='#fff9ea',gold='#f1bc59';
 return surface(1536,448,(c,w,h)=>{
  panel(c,0,0,w,h,0,enamel(c,h,'#08255d','#11367f','#0e459b','#0c3781','#031e5a'));
  for(const side of [0,1]){
   c.save();if(side){c.translate(0,h);c.scale(1,-1)}
   for(const [y,H,col] of [[0,37,milk],[37,6,gold],[45,4,milk],[80,3,gold],[86,2,milk]])panel(c,0,y,w,H,0,col);
   teaBorder(c,w,64,milk,gold,48);c.restore()
  }
  const N=bowl?8:6;
  for(let i=0;i<=N;i++){
   c.save();c.translate(w*i/N,240);
   c.scale(6/N,1);teaCotton(c,0,0,.95);
   c.translate(128,-8);
   for(const j of [-1,1]){
    stencil(c,'M0 13C-13 5 -6 -11 0 -24C6 -11 13 5 0 13Z','#ffdd92');
    c.rotate(PI)
   }
   discInk(c,0,0,8,'#f7ead4','#efac38',3);c.restore()
  }
  varnish(c,w,h,.025)
 })
}
// Reflection of a tall split window and a warm horizon across glazed china.
// Evaluated in view space, so the highlights travel when the pot tilts.
function teaGlaze(shader){
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
  vec3 teaview=normalize(vViewPosition);
  vec3 teaR=reflect(-teaview,normal);
  float teaEdge=pow(1.-clamp(dot(normal,teaview),0.,1.),3.);
  vec2 teaWindow=abs((teaR.xy-vec2(-.56,.39))*vec2(1.,.62));
  float pane=(1.-smoothstep(.135,.17,teaWindow.x))*(1.-smoothstep(.24,.29,teaWindow.y));
  pane*=smoothstep(.008,.02,teaWindow.x)*smoothstep(.009,.018,teaWindow.y)*smoothstep(.0,.30,teaR.z);
  float strip=pow(max(0.,dot(teaR,normalize(vec3(.85,.46,-.26)))),35.);
  outgoingLight+=vec3(.78,.91,1.)*(.29*pane+teaEdge*.165)+vec3(1.,.80,.48)*(.28*strip);
  #include <opaque_fragment>`)
}
function gardenTea(stage,k,art){
 const setting=art.card.setting??0,pouring=setting===2;
 const paper=breakfastPaper(stage,k,art,setting);
 const size=setting?.78:1.47;
 const parent=k.group(stage,setting?.58:-1.925*size,.012,setting?.02:.04);
 parent.scale.setScalar(size);
 const {T,group,obj,torus,cyl,ball,shadow,shine,panel3}=k;
 const blue='#092e77',milk='#fff9ec',gold='gold';
 const pot=group(parent);pot.name='tea-pot';pot.scale.z=.96;
 const glaze=(color,map)=>{
  const m=new T.MeshPhongMaterial({color,map:map?k.texture(map):null,specular:0x777269,shininess:128,side:T.DoubleSide});
  m.onBeforeCompile=teaGlaze;m.customProgramCacheKey=()=> 'garden-glaze';return m
 };
 const cobalt=glaze(blue),cream=glaze(milk);
 const bowlPrint=glaze('#fff',glazePrint(true));
 // Catmull–Rom profiles for turning the clay and sweeping a tube.
 function sample(points,u,component){
  const t=clamp(u)*(points.length-1),i=Math.floor(t),q=t-i;
  const at=j=>points[Math.max(0,Math.min(points.length-1,i+j))][component];
  const a=at(-1),b=at(0),c=at(1),d=at(2);
  return b+.5*q*(c-a+q*(2*a-5*b+4*c-d+q*(-a+3*b-3*c+d)))
 }
 function turn(base,material,profile){
  const geo=new T.PlaneGeometry(1,1,64,32),{position:p,normal}=geo.attributes;
  for(let i=0;i<=32;i++){
   const u=1-i/32,r=sample(profile,u,0),y=sample(profile,u,1);
   const dr=sample(profile,u+.001,0)-sample(profile,u-.001,0);
   const dy=sample(profile,u+.001,1)-sample(profile,u-.001,1);
   const inv=1/Math.hypot(dr,dy);
   for(let j=0;j<=64;j++){
    const a=PI*(2*j/64-1),X=Math.sin(a),Z=Math.cos(a);
    p.setXYZ(i*65+j,r*X,y,r*Z);
    normal.setXYZ(i*65+j,X*dy*inv,-dr*inv,Z*dy*inv)
   }
  }
  return obj(base,geo,material,0,0,0)
 }
 // Vary the cross section as the porcelain flows out of the belly. The
 // outer gold stripe follows the sweep; the flared rim has a real bore.
 function sweep(pts,width,spout){
  const tube=new T.PlaneGeometry(1,1,28,48),pos=tube.attributes.position;
  for(let i=0;i<=48;i++){
   const u=i/48,x=sample(pts,u,0),y=sample(pts,u,1),r=width(u);
   const dx=sample(pts,u+.001,0)-sample(pts,u-.001,0);
   const dy=sample(pts,u+.001,1)-sample(pts,u-.001,1);
   const inv=r/Math.hypot(dx,dy);
   for(let j=0;j<=28;j++){
    const a=PI*j/14;
    pos.setXYZ(i*29+j,x-dy*inv*Math.cos(a),y+dx*inv*Math.cos(a),-r*Math.sin(a)*(spout?1:1.18))
   }
  }
  tube.computeVertexNormals();
  const art=surface(384,512,(c,w,h)=>{
   const base=spout?'#fffae9':'#113878';
   panel(c,0,0,w,h,0,base);
   for(const offset of [0,w/2,w]){
    panel(c,offset-5,0,10,h,0,'#dc9a30');
    panel(c,offset-1,0,2.3,h,0,'#fff2ac')
   }
   for(const side of [0,1]){
    c.save();if(side){c.translate(0,h);c.scale(1,-1)}
    const depth=spout?(side?208:67):85;
    panel(c,0,0,w,depth,0,spout?blue:milk);
    panel(c,0,depth-12,w,7,0,'#e8ac53');panel(c,0,depth+3,w,3,0,'#b18d4c');
    if(spout&&side)for(let j=0;j<6;j++){
     c.save();c.translate(j*64,depth-18);c.scale(.78,-1);
     stencil(c,'M0 0Q-56 23 0 92Q56 23 0 0Z',milk,'#ebc366',4);
     stencil(c,'M0 7Q-23 43 0 55Q23 43 0 7Z',blue);c.restore()
    }
    c.restore()
   }
  });
  return obj(pot,tube,glaze('#ffffff',art),0,0,0)
 }
 if(setting){
 const porcelain=glaze('#fff',glazePrint());
 sweep([[-.67,.667],[-1.028,.797],[-1.42,.865],[-1.745,.719],[-1.845,.425],[-1.73,.057],[-1.438,-.245],[-1.04,-.515]],
  u=>.104+.079*(Math.exp(-u*10)+Math.exp(-(1-u)*11))+.011*Math.sin(PI*u*2),false);
 sweep([[.82,-.316],[1.197,-.247],[1.49,-.035],[1.638,.295],[1.786,.597],[1.995,.787],[2.233,.854]],
  u=>.104+.34*(1-u)**2.05+.053*cue(u,.79,1),true);
 const lip=group(pot,2.233,.854,0);lip.name='tea-lip';lip.rotation.z=-1.297;
 torus(lip,gold,0,0,0,.137,.02);
 turn(lip,cream,[[.121,-.105],[.115,-.04],[.121,.005]]);
 cyl(lip,'#391a0d',0,-.055,0,.116,.002);
 // Lower, rounded shoulder, rolled rim, fine gold foot and a turned lid.
 turn(pot,porcelain,[[.64,-.926],[.97,-.795],[1.211,-.53],[1.301,-.216],[1.282,.085],[1.147,.377],[.92,.628],[.738,.749]]);
 turn(pot,cream,[[.716,.726],[.715,.83],[.783,.902],[.784,.928]]);
 torus(pot,gold,0,.775,0,.724,.019);torus(pot,gold,0,.926,0,.786,.024);
 cyl(pot,cream,0,-.956,0,.696,.122,.634);
 torus(pot,gold,0,-.986,0,.687,.021);torus(pot,cobalt,0,-.923,0,.658,.026);
 turn(pot,cobalt,[[.746,.946],[.758,.974],[.708,1.012],[.617,1.07],[.423,1.146],[.165,1.186],[.005,1.198]]);
 torus(pot,gold,0,.982,0,.751,.019);
 torus(pot,cream,0,1.082,0,.573,.021);
 torus(pot,gold,0,1.115,0,.512,.014);
 turn(pot,cream,[[.219,1.168],[.195,1.212],[.118,1.236],[.104,1.282],[.17,1.34]]);
 torus(pot,gold,0,1.209,0,.198,.017);
 ball(pot,cobalt,0,1.386,0,.203,.129,.203);
 torus(pot,gold,0,1.399,0,.202,.017);
 ball(pot,gold,0,1.514,0,.065,.031,.065);
 }
 const saucer=group(parent,1.925,0,-.27);
 cyl(saucer,cream,0,.037,0,.736,.065);
 turn(saucer,cream,[[.003,.063],[.73,.062],[.958,.08],[1.087,.113],[1.113,.158],[1.073,.17],[.87,.131],[.61,.113],[.004,.114]]);
 torus(saucer,gold,0,.164,0,1.112,.017);
 torus(saucer,cobalt,0,.151,0,.982,.025);
 torus(saucer,gold,0,.133,0,.866,.009);
 cyl(saucer,cobalt,0,.188,0,.389,.137,.338);
 torus(saucer,gold,0,.147,0,.38,.019);
 turn(saucer,bowlPrint,[[.326,.229],[.485,.278],[.667,.412],[.779,.591],[.84,.744],[.898,.963]]);
 torus(saucer,gold,0,.96,0,.884,.021);
 turn(saucer,cream,[[.547,.442],[.689,.613],[.777,.78],[.858,.962]]);
 const drink=teaBowl(saucer,k),jet=pouring?teaJet(parent,k):null;
 const foot=shadow(parent,-1.21,.002,-.27,3.4,2.34,.85);
 shadow(parent,1.925,.004,-.27,3,2.48,.98);
 shadow(saucer,0,.119,0,1.99,1.83,.68);
 const butterfly=group(stage);butterfly.name='tea-butterfly';
 const wingPrint=surface(126,160,teaWing);
 const wings=[-1,1].map(side=>{
  const o=printedCut(k,butterfly,wingPrint,0,.069,0,.38*side,.49);
  return o
 });
 const vapor=surface(148,340,c=>{
  const wisp='M75 338C142 232 -22 224 69 132Q106 96 65 10';
  c.filter='blur(8px)';stencil(c,wisp,null,'#fffdf0ae',15);
  c.filter='blur(2px)';stencil(c,wisp,null,'#fffef46e',6)
 });
 const wisps=Array.from({length:6},(_,i)=>{
  const mat=new T.MeshBasicMaterial({map:k.texture(vapor),transparent:true,depthWrite:false,side:T.DoubleSide});
  const o=panel3(parent,mat,0,0,-.19+i*.03,.48,1.36,false);
  return o
 });
 const glint=shine(saucer,.72,.978,.51,.49);
 const sun=shine(stage,1.25,4.40,-1.45,1.72);
 return (t,lights,power=0,r)=>{
  const a=t*PI/6,pose=pouring?brewPose(t,power):brewPose(0);
  paper(t,lights,power,r,pose.lift);
  pot.position.set(pose.x,pose.y,-.27);
  pot.rotation.z=-pose.angle;
  if(setting===1){
   pot.position.set(-1.241,1.031,-.321);
   pot.rotation.y=-.103+.063*Math.sin(a*2)+.21*power
  }
  foot.visible=setting>0;
  foot.material.opacity=.9-.62*pose.lift;
  foot.position.x=pose.x;
  if(pouring)drink(t,pose.level,jet(pose,t,power));
  else drink(t,.82+.008*Math.sin(4*a),{hit:.12+.8*power,x:.18*Math.sin(2*a)});
  for(let i=0;i<6;i++){
   const o=wisps[i],u=(t/3+i/6)%1;
   o.position.y=1.36+u*1.13+power*.27;
   o.position.x=1.92+.22*Math.cos(a*4+3*i)+.25*u;
   o.rotation.z=.26*Math.sin(a*4+i);
   o.scale.x=.42+.27*u+.21*power;
   o.material.opacity=lights*(.83+.17*power)*Math.sin(PI*u)**2
  }
  butterfly.position.set((setting===2?1.12:0)+.891*Math.sin(2*a)+.21*Math.sin(4*a),3.91+.414*Math.cos(5*a)+.44*power,.22+.32*Math.sin(3*a));
  butterfly.rotation.z=.3*Math.sin(4*a)-.32*Math.cos(2*a);
  const hinge=.7+.57*Math.sin(30*a);
  for(let i=0;i<2;i++){
   const sign=2*i-1;
   wings[i].rotation.y=-sign*hinge;
   wings[i].position.x=.19*sign*Math.cos(hinge);
   wings[i].position.z=.19*Math.sin(hinge);
  }
  glint.material.opacity=lights*(.77*(.5+.5*Math.cos(4*a))**6+.23*power);
  sun.material.opacity=lights*(.34+.1*Math.cos(2*a)+.53*power)
 }
}
makers.teatime=gardenTea;

'use strict';
// Airmail. Cut-paper clouds cross two layers of sunlit ridges. The same
// enamel heart is printed on the rudder, upper wing and illustrated jacket.
function airHeart(c,x,y,r,colour){
 c.save();c.translate(x,y);c.scale(r/50,r/50);
 stencil(c,'M0 47C-8 37-51 12-50-15C-49-43-19-53 0-29C19-53 49-43 50-15C51 12 8 37 0 47Z',colour);
 c.restore()
}
function airCloud(c,x,y,s,shade='#aacfe0'){
 c.save();c.translate(x,y);c.scale(s,s);
 stencil(c,'M2 117Q21 80 59 87Q67 49 105 55C121-11 202-6 217 49Q268 28 289 78Q331 75 352 107Q358 117 333 118L29 124Q6 124 2 117Z',shade);
 stencil(c,'M2 117Q16 68 59 77Q66 39 105 45C121-15 202-11 217 39Q273 21 289 68Q334 64 355 103Q299 88 265 101Q238 78 216 91Q171 55 136 85Q90 71 76 101Q27 99 2 117Z','#fffbdf');
 stencil(c,'M109 51Q130 1 182 18Q139 17 124 45L136 47Q102 48 82 69Q89 51 109 51Z','#ffffff');
 c.restore()
}
function airSky(c,w,h){
 c.save();c.scale(w/1140,h/850);
 const sky=c.createLinearGradient(0,0,0,773);
 sky.addColorStop(0,'#0873aa');sky.addColorStop(.32,'#45c4d6');sky.addColorStop(.57,'#ffe0a5');sky.addColorStop(1,'#ff9179');
 c.fillStyle=sky;c.fillRect(0,0,1140,850);
 const halo=c.createRadialGradient(840,213,99,840,213,426);
 halo.addColorStop(0,'#ffd889');halo.addColorStop(.38,'#ffdd9388');halo.addColorStop(1,'#ffcc6300');
 c.fillStyle=halo;c.fillRect(0,0,1140,850);
 discInk(c,840,213,114,'#fff5b9');
 for(const d of [131,137,186])discInk(c,840,213,d,null,'#ffefb666',2);
 c.save();c.globalAlpha=.72;
 for(const [x,y,s] of [[-49,131,.83],[453,68,.27],[608,233,.64],[877,152,.93],[223,292,.41]])airCloud(c,x,y,s,'#ffe7c3');
 c.restore();
 // Broken ridgelines, rock faces and long snowfields.
 const rng=random(421);
 function summit(x,y,s,flip){
  c.save();c.translate(x,y);c.scale(s*flip,s);
  stencil(c,'M-346 336L-205 172L-173 168L-143 101L-117 121L-45 28L-36 38L0 0L35 25L83 104L111 85L135 124L160 132L326 345Z','#5483ac');
  stencil(c,'M0 0L-24 111L-54 156L-96 273L-131 284L-255 310L-346 336L-205 172L-173 168L-143 101L-117 121L-45 28L-36 38Z','#a1bcce');
  stencil(c,'M-183 188L-143 101L-117 121L-45 28L-36 38L0 0L35 25L83 104L111 85L135 124L160 132L214 203L174 166L169 180L111 113L122 163L85 129L77 147L28 74L36 133L8 68L-56 158L-38 100L-99 153L-82 107L-136 173L-132 137Z','#def2f0');
  stencil(c,'M-180 183L-143 101L-117 121L-45 28L-36 38L0 0L-43 83L-40 56L-101 125L-77 87L-133 143L-143 121Z','#fff1d5');
  stencil(c,'M-8 105L-116 295L-57 165L-71 178Z M53 136L133 286L78 205Z M106 172L245 315L137 225Z','#3e6997');
  c.restore()
 }
 for(let i=0;i<12;i++)summit(i*105,330+rng()*120,.78,i%2?1:-1);
 const haze=c.createLinearGradient(0,310,0,552);
 haze.addColorStop(0,'#ffe4c900');haze.addColorStop(1,'#ffe4c9bb');
 c.fillStyle=haze;c.fillRect(0,310,1140,540);
 summit(986,306,1.55,-1);summit(174,266,1.6,1);summit(497,441,.94,1);
 for(let j=0;j<3;j++){
  const col=['#3e85a1','#176985','#104767'][j];
  const rise=x=>559+105*j+51*Math.sin(x*.006+j*2)-.00025*(x-570)**2;
  c.fillStyle=col;c.beginPath();c.moveTo(0,850);
  for(let x=0;x<=1140;x+=10)c.lineTo(x,rise(x)+rng()*7);
  c.lineTo(1140,850);c.fill();
  for(let x=0;x<=1150;x+=9){
   const r=12+rng()*(10+25*j),y=rise(x)+7;
   c.beginPath();c.moveTo(x-r*.19,y);c.lineTo(x,y-r);c.lineTo(x+r*.19,y);c.fill()
  }
 }
 varnish(c,1140,850,.066);c.restore()
}
function airBadge(c,x,y,h,t=0,power=0){
 const a=t*PI/6;
 c.save();c.translate(x,y);c.scale(h/520,h/520);
 airCloud(c,-239+11*Math.cos(a),-142,.73);
 airCloud(c,32+13*Math.sin(a),-97,.56);
 c.translate(0,-284-19*Math.sin(2*a)-29*power);c.rotate(-.1-.055*Math.cos(2*a)-.2*power);
 const gold='#ffcf66',cream='#fff6ce',red='#ef3133',wine='#8c1931',dark='#253052';
 c.lineJoin='round';c.lineCap='round';
 stencil(c,'M-208 7Q-216-91-187-88Q-160-93-130-11Z',red,gold,4);
 airHeart(c,-184,-55,14,cream);
 stencil(c,'M-213 4Q-253-2-236-14L-127-20L-140 10Z',wine,gold,3);
 stencil(c,'M40 29L19 95L108 96L86 34Z',null,dark,9);
 for(const i of [-1,1]){
  discInk(c,64+i*36,91+i*8,26,dark,gold,4);discInk(c,64+i*36,91+i*8,11,red,gold,3)
 }
 discInk(c,-46,-43,43,cream,wine,4,.52);
 discInk(c,-50,-44,36,dark,null,0,.41);
 stencil(c,'M-214-5Q-27-73 123-56Q177-52 163 26Q158 63 70 58L-209 13Z',red,gold,4);
 stencil(c,'M-216 5L121 12L118 57L87 59Z',wine);
 stencil(c,'M-210 1L124-24L123-4Z',cream);
 stencil(c,'M-7-48Q4-108 30-50Z','#a7f4ff',cream);
 for(const n of [0,1]){
  c.save();c.translate(n*7,n?-102:37);
  stencil(c,'M-58-42L58-44L154 7Q173 28 140 33L53 34L-57-17Z',red,cream,5);
  stencil(c,'M9-13L99-14L122-1L35 0Z',cream);
  if(n)airHeart(c,81,15,14,cream);
  c.restore()
 }
 stencil(c,'M26-75L58 48M119-75L136 50M-9-119L-18-51',null,dark,8);
 panel(c,125,-57,39,112,15,dark,gold,6);
 for(let i=0;i<6;i++)panel(c,134,-44+i*16,18,7,3,gold);
 c.save();c.translate(184,0);c.rotate(-.19);
 const blade=Math.cos(a*15+.34);
 discInk(c,0,0,108*Math.abs(blade)+5,wine,gold,3,12/(108*Math.abs(blade)+5),PI/2);
 c.restore();
 discInk(c,184,0,26,red,gold,4,.84);
 star(c,192,-8,11,cream,4);c.restore()
}
// The airframe uses local +x for the nose and +z for the near wing.
// Profiles are continuous around the fuselage and along the rounded tips.
function airPost(parent,k){
 const {T,obj,group,ball,cyl,panel3,torus,paint}=k;
 // Slightly compress the depth of the diorama to clear both paper hinges.
 const flight=group(parent,0,0,-.067);flight.scale.z=.81;
 const body=group(flight),red='#e91e2b',dark='#222437',cream='#fff0c2',gold='gold';
 body.name='airframe';
 const lacquer=map=>{
  const m=paint(map);m.specular.set(0x713422);m.shininess=34;return m
 };
 const mesh=(u,v,profile)=>{
  const geo=new T.PlaneGeometry(1,1,u,v),{position:p,uv}=geo.attributes;
  for(let i=0;i<p.count;i++)p.setXYZ(i,...profile(uv.getX(i),uv.getY(i)));
  geo.computeVertexNormals();return geo
 };
 const band=(x,r,len,col)=>{
  const ring=cyl(body,col,x,0,0,r,len,r,40);ring.rotation.z=-PI/2;return ring
 };
 const join=(a,b,r,col)=>{
  const p=new T.Vector3(...a),q=new T.Vector3(...b),vec=q.clone().sub(p);
  const part=cyl(body,col,(p.x+q.x)*.5,(p.y+q.y)*.5,(p.z+q.z)*.5,r,vec.length(),r,9);
  part.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vec.normalize())
 };
 const stripe=surface(1024,768,c=>{
  c.fillStyle=red;c.fillRect(0,0,1024,768);
  for(const y of [192,576]){
   c.save();c.translate(0,y);
   stencil(c,'M18 0Q472-3 1024-38V38Q472 3 18 0Z',cream,'#ffbe54',4);
   for(let i=0;i<4;i++){
    panel(c,860+36*i,-87,18,30,8,'#701d23','#ff9862',3)
   }
   for(let x=93;x<1024;x+=49)discInk(c,x,55,2.5,'#ffcb79');
   c.restore()
  }
 });
 const shell=mesh(40,40,(u,v)=>{
  const a=(v-.25)*2*PI,r=.093+.45*u*u*(3-2*u);
  return [u*3.71-2.32,.09*(1-u)+r*Math.sin(a),r*Math.cos(a)]
 });
 obj(body,shell,lacquer(stripe),0,0,0);
 ball(body,red,-2.32,.09,0,.104,.096,.092);
 // Rolled leather cockpit edge, inset seat and curved windscreen.
 ball(body,'#9f5433',-.17,.444,0,.457,.129,.33);
 ball(body,dark,-.17,.5,0,.402,.093,.277);
 ball(body,'#71303a',-.466,.578,0,.088,.173,.205);
 ball(body,'#8de0ef',.152,.566,0,.13,.188,.265);
 ball(body,cream,.188,.655,.153,.028,.056,.034).rotation.x=.42;
 // The fin is a solid tapered tail with a heart on either side.
 const rudder=surface(320,320,c=>{
  c.fillStyle=red;c.fillRect(0,0,320,320);
  panel(c,0,-4,50,340,0,cream);
  airHeart(c,148,161,65,cream)
 });
 const fin=mesh(16,24,(u,v)=>{
  const a=2*PI*v,r=Math.sqrt(Math.max(0,1-(2*u-1)**2));
  return [.466*(2*u-1),.522*r*Math.sin(a),.064*r*Math.cos(a)]
 });
 // Two sided tail badge is mapped in the plane of the fin.
 for(let i=0;i<fin.attributes.position.count;i++){
  const p=fin.attributes.position;fin.attributes.uv.setXY(i,.5+p.getX(i)/.94,.5+p.getY(i)/1.05)
 }
 obj(body,fin,lacquer(rudder),-1.968,.453,0).rotation.z=-.44;
 ball(body,red,-1.994,.089,0,.43,.053,.829);
 // Smooth closed airfoil with rolled leading edge and tapered end caps.
 const cloth=surface(1024,384,c=>{
  c.fillStyle=red;c.fillRect(0,0,1024,384);
  for(let i=0;i<1024;i+=35)panel(c,i,0,4,384,0,'#ff967444');
  for(let side=0;side<2;side++){
   c.save();if(side){c.translate(1024,0);c.scale(-1,1)}
   panel(c,58,0,35,384,0,cream);panel(c,102,0,10,384,0,'#ffc466');
   c.restore()
  }
  panel(c,0,183,1024,18,0,'#ffbe5f');
  c.save();c.translate(804,288);c.rotate(-PI/2);c.scale(1,1.47);airHeart(c,0,0,42,cream);c.restore()
 });
 const wing=mesh(52,16,(u,v)=>{
  const a=2*PI*v,d=Math.abs(u*2-1),tip=(Math.max(0,d-.834)/.166);
  const taper=Math.sqrt(Math.max(.00005,1-tip*tip));
  return [-.54*taper*Math.cos(a)-.109*d*d,.083*taper*Math.sin(a)*(1-.43*Math.cos(a))+.084*d*d,4.15*(u-.5)]
 });
 obj(body,wing,lacquer(cloth),.315,1.015,0);
 obj(body,wing,lacquer(cloth),.17,-.363,0).scale.z=.924;
 for(const d of [-1,1]){
  for(const x of [-.315,.315]){
   join([x+.17,-.293,1.447*d],[x+.315,1.066,1.578*d],.032,dark);
   join([x+.29,.354,.252*d],[x+.307,1.009,.555*d],.026,gold);
   join([x+.28,.971,.56*d],[x+.159,-.277,1.445*d],.008,cream)
  }
  join([.06,-.31,.214*d],[.676,-.991,.62*d],.046,dark);
  join([1.169,-.31,.255*d],[.676,-.991,.62*d],.042,gold);
  const z=d*.636;
  torus(body,dark,.676,-.991,z,.229,.081).rotation.x=0;
  for(const [r,col,q]of [[.196,gold,0],[.162,red,.046],[.075,gold,.07]]){
   cyl(body,col,.676,-.991,z+q*d,r,.074,r,26).rotation.x=PI/2
  }
 }
 join([.676,-.991,-.693],[.676,-.991,.693],.053,dark);
 // Rolled engine cowl with bronze vents, a brass spinner and varnished
 // wooden blades. The hub is independent of the plane's bank and pitch.
 band(1.43,.566,.218,dark);band(1.334,.577,.055,gold);band(1.566,.577,.074,gold);
 const teeth=[];
 for(let i=0;i<24;i++){
  const a=i*PI/12;
  teeth.push([1.45,.564*Math.cos(a),.564*Math.sin(a),.143,.032,.027,0,a])
 }
 k.batch(body,k.unit,'#ae694c',teeth,false);
 band(1.618,.536,.041,red);band(1.652,.382,.059,gold);band(1.727,.16,.162,dark);
 const spin=group(body,1.814,0,0);spin.name='air-propeller';
 for(const d of [-1,1]){
  ball(spin,'#683334',0,d*.611,0,.048,.58,.109);
  ball(spin,'#ffbc3d',0,d*1.055,0,.05,.146,.078);
  ball(spin,cream,0,d*.939,0,.051,.041,.098)
 }
 ball(spin,gold,.066,0,0,.256,.246,.246);
 ball(spin,red,.156,0,0,.244,.201,.201);
 for(const blade of spin.children)blade.castShadow=false;
 const shine=k.shine(spin,.356,.071,.078,.657);
 // Four overlapping paper banks with different parallax distances.
 const cloud=surface(720,264,c=>airCloud(c,0,0,2));
 const banks=[];
 for(const [x,y,z,w]of [[-2.06,1.222,-1.523,2.442],[1.833,.926,-1.365,2.81],[-.312,.705,-.67,3.437],[-1.62,.51,.274,2.347],[1.762,.59,.478,2.767]]){
  const p=panel3(parent,cloud,x,y,z,w,w*.367,false);p.receiveShadow=false;
  p.material.emissiveMap=p.material.map;p.material.emissive.set(0x777482);
  banks.push({p,x,y})
 }
 return (t,lights,power=0)=>{
  const a=t*PI/6;
  body.position.set(-.21+.25*Math.sin(a)+.216*power,2.70+.28*Math.sin(2*a)+.29*power,.271+.065*Math.sin(2*a));
  body.rotation.set(.137+.134*Math.cos(2*a+.71)+.195*power,-.615+.071*Math.cos(a),.136+.103*Math.cos(2*a)+.163*power,'ZYX');
  spin.rotation.x=15*a+.34;
  shine.material.opacity=lights*(.29+.12*Math.cos(3*a)+.27*power);
  for(let i=0;i<banks.length;i++){
   const {p,x,y}=banks[i];p.position.x=x+.152*Math.sin((i%2+1)*a+2.7*i);
   p.position.y=y+.052*Math.cos(2*a+1.51*i)
  }
 }
}
makers.airmail=airPost;

'use strict';
// An enamel and brass mobile above a twilight town. Each cloud is a separate
// sheet of printed paper. The pendant has its own pivot below the upper horn.
function moonSky(c,w,h){
 const g=c.createRadialGradient(.49*w,.67*h,0,.49*w,.57*h,h*.8);
 ['#ffac94','#a9659f','#493379','#142454','#101132'].forEach((color,i)=>g.addColorStop([0,.35,.62,.84,1][i],color));
 c.fillStyle=g;c.fillRect(0,0,w,h);
 const rng=random(812);
 for(let i=0;i<195;i++){
  const x=w*rng(),y=h*.8*rng(),r=1+rng()**6*10;
  if(r>7)ray(c,x,y,r*4,.67);
  star(c,x,y,r,i%3?'#e6d2ff':'#fff5bd',4)
 }
 for(let i=0;i<3;i++){
  const y=557+85*i,col=['#835882','#513967','#291e50'][i];
  c.fillStyle=col;c.beginPath();c.moveTo(0,h);
  for(let x=-10;x<w+20;x+=9)c.lineTo(x,y+17*Math.cos(x/74+i*2)+54*Math.sin(x/292));
  c.lineTo(w,h);c.fill();
  for(let x=0;x<w;x+=55+rng()*69){
   const a=y+4+rng()*100;
   const radius=26+12*rng();
   panel(c,x-radius,a,radius*2,h-a,0,col);
   if(rng()>.52){
    c.save();c.translate(x,a);
    c.scale(radius/35,1);
    stencil(c,'M-35 1C-47 -33 -7 -37 0 -57C7 -37 47 -33 35 1Z',col,'#dca1a0',1.45);
    panel(c,-1,-72,2,22,1,'#ffc785');discInk(c,0,-63,3,'#ffd694');c.restore()
   }
   for(let j=-1;j<=1;j++)panel(c,x+j*13-3,a+14,6,15,3,rng()>.38?'#ffca7d':'#140f35');
  }
 }
 varnish(c,w,h,.048)
}
function moonBadge(c,x,y,h,t=0,power=0){
 c.save();c.translate(x,y-h*.48);c.scale(h/500,h/500);
 const a=t*PI/6;
 c.rotate(.125*Math.sin(a*2));
 const path='M63 -198C-84 -246 -244 -92 -194 67C-152 218 72 277 194 87C-26 185 -146 -45 63 -198Z';
 stencil(c,path,'#ed8e3e','#9a522b',12);
 stencil(c,path,'#ffce68','#fff3b8',5);
 for(let j=0;j<10;j++){
  const u=1.56+j*.314;
  star(c,153*Math.cos(u),-153*Math.sin(u),j%2?10:15,j%2?'#fffecc':'#986046',4)
 }
 c.translate(52,-193);c.rotate(-.16*Math.sin(a*3+.35));
 panel(c,-2,0,4,161,1,'#ffdead');ray(c,0,160,121,.87);
 star(c,0,157,73,'#ffb954',8);star(c,0,157,61,'#fffacd',8);
 star(c,0,157,27+power*12,'#75d7e7',4);c.restore()
}
function moonCloud(c,w,h,near){
 c.save();c.scale(w/700,h/300);
 const paper=near?['#fff0c8','#efafb2','#aa699a']:['#f8e2ec','#b6a3db','#635397'];
 const path='M9 283Q-1 211 63 205C28 134 130 70 179 122C201 5 353 11 379 121C423 79 505 124 499 178Q588 126 612 223Q672 199 694 283Z';
 stencil(c,path,enamel(c,300,...paper),'#ffe5b4',5);
 for(let i=0;i<4;i++){
  c.save();c.translate(67+158*i,173+33*Math.cos(2*i+.61));c.scale(.85-.04*i,.83);
  stencil(c,'M-5 3C-36 14 2 53 24 20C54 -25 -24 -60 -45 0Q-62 60 7 72H103',null,'#fff4e4ac',3.6);c.restore()
 }
 for(let i=0;i<3;i++)star(c,142+i*136,154-i%2*69,10,ivory,4);
 c.restore()
}
function moonCradle(parent,k){
 const {T,group,obj,cyl,batch,pearl,panel3,shine,ball}=k;
 const cradle=group(parent,0,2.93,-.12);cradle.name='moon-cradle';
 const amber=new T.MeshPhongMaterial({color:0xfec352,specular:0xffedbb,shininess:40,emissive:0x723011,side:T.DoubleSide});

 const silhouette=new T.Shape();
 silhouette.moveTo(.63,1.98);
 silhouette.bezierCurveTo(-.84,2.46,-2.44,.92,-1.94,-.67);
 silhouette.bezierCurveTo(-1.52,-2.18,.72,-2.77,1.94,-.87);
 silhouette.bezierCurveTo(-.26,-1.85,-1.46,.45,.63,1.98);
 const moon=obj(cradle,new T.ExtrudeGeometry(silhouette,{depth:.29,bevelSegments:4,bevelSize:.045,bevelThickness:.055,curveSegments:36}),amber,0,0,-.145);
 moon.name='crescent';
 const edging=silhouette.getSpacedPoints(192).slice(0,-1).map(v=>[v.x,v.y,.21,.032,.032,.022]);
 batch(cradle,pearl,'#ffe5a1',edging,false);
 const dots=[],gems=[];
 for(let j=0;j<13;j++){
  const u=1.71+j*.301,x=1.568*Math.cos(u),y=1.568*Math.sin(u),r=.069+.074*Math.sin(j*PI/12);
  dots.push([x,y,.21,r,r,.05,0,0,0,'#c27c26']);
  gems.push([x,y,.235,r*.74,r*.74,.072,0,0,0,j%2?'#fffae2':'#196b9a']);
  if(j<12)for(let m=1;m<4;m++){
   const a=u+m*.07525;
   dots.push([1.568*Math.cos(a),1.568*Math.sin(a),.218,.022,.022,.022,0,0,0,'#fff0ae'])
  }
 }
 batch(cradle,pearl,'#ffffff',dots,false);
 batch(cradle,new T.SphereGeometry(1,8,5),'#ffffff',gems,false);
 // The pierced lantern rotates with the swing. A folded metal face gives
 // each ray a different reflection even with the camera stationary.
 const hanger=group(cradle,.547,1.967,.04);
 cyl(hanger,'gold',0,-.514,0,.014,1.04,.014,8);
 for(const y of [-.15,-.36,-.77,-.985])ball(hanger,'#fff3cc',0,y,0,.052,.081,.052);
 const spin=group(hanger,0,-1.78,0),verts=[];
 for(let i=0;i<16;i++){
  const a=i*PI/8,b=(i+1)*PI/8;
  const r=j=>j%2?.353:j%4?.631:.842;
  for(const s of [-1,1])verts.push(0,0,s*.303,r(i)*Math.sin(a),r(i)*Math.cos(a),0,r(i+1)*Math.sin(b),r(i+1)*Math.cos(b),0)
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.computeVertexNormals();
 const lamp=new T.MeshPhongMaterial({color:0xffd175,emissive:0xf48c26,flatShading:true,side:T.DoubleSide});
 obj(spin,geo,lamp,0,0,0);
 for(const d of [-1,1])obj(spin,new T.SphereGeometry(.207,8,5),'#7df1f2',0,0,d*.26);
 const flash=shine(hanger,0,-1.78,.38,3.24,.58);
 const glint=shine(cradle,-1.86,.64,.29,1.4);
 const papers=[false,true].map(near=>surface(768,330,(c,w,h)=>moonCloud(c,w,h,near)));
 const banks=[],charms=[];
 for(const side of [-1,1]){
  const wing=group(parent,3.12*side,.04,-.65);
  for(let j=0;j<2;j++){
   const o=panel3(wing,papers[j],side*(.04-j*.91),j?.54:1.08,j?1.38:-.31,j?3.98:4.18,j?1.48:2,false);
   o.material.emissiveMap=o.material.map;o.material.emissive.set(0x565367);o.receiveShadow=false;
   banks.push({o,wing,side,j})
  }
  for(let i=0;i<3;i++){
   const point=group(parent,side*(1.95+.59*i),5.28,-.93);
   const length=[.484,1.294,1.944][i]+.28*side;
   cyl(point,'gold',0,-length*.5,0,.008,length,.008,6);
   ball(point,'gold',0,-length+.032,0,.055);
   const jewel=obj(point,geo,amber,0,-length-.216,0);
   jewel.scale.setScalar(.315+i*.044);
   const halo=shine(point,0,jewel.position.y,.205,1.13);
   charms.push({point,jewel,halo})
  }
 }
 return (t,lights,power,r)=>{
  const a=t*PI/6;
  cradle.rotation.z=.133*Math.sin(2*a)+power*.194;
  cradle.rotation.y=.194*Math.cos(a);
  cradle.position.y=2.93+.163*Math.cos(2*a-.64)+power*.12;
  hanger.rotation.z=-.213*Math.sin(2*a-.55)+.114*Math.cos(3*a)-power*.47;
  spin.rotation.y=.59*Math.sin(2*a);spin.rotation.z=.2*Math.cos(3*a);
  lamp.emissiveIntensity=.62+.32*Math.cos(4*a)+.7*power;
  flash.material.opacity=lights*(.4+.16*Math.cos(4*a)+.43*power);
  glint.material.opacity=lights*(.06+.91*(.5+.5*Math.sin(3*a))**8);
  for(let i=0;i<charms.length;i++){
   const {point,jewel,halo}=charms[i];
   point.rotation.z=(.047+.08*power)*Math.sin(a*3+i*1.73);
   jewel.rotation.y=.59*Math.sin(a+i);jewel.rotation.z=.29*Math.cos(a+i);halo.material.opacity=lights*(.31+.29*Math.cos(3*a+i*2.24)+.37*power)
  }
  for(const {o,wing,side,j} of banks){
   wing.rotation.y=side*1.5*(1-r.boxes);
   wing.scale.x=.025+.975*r.boxes;
   o.position.x=side*(.04-j*.97)+.174*Math.cos((j+1)*a+side);
   o.position.y=(j?.51:1.05)+.095*Math.cos(a*2+side*1.34+j*3)
  }
 }
}
makers.moon=moonCradle;

'use strict';
// The same miniature is printed on the closed cover and animated in Canvas.
const keepsakes={
 20:{sky:teaSky,badge:teaBadge},
 21:{sky:airSky,badge:airBadge},
 22:{sky:moonSky,badge:moonBadge}
};
function keepsakeJacket(card){
 const scheme=editions[card.id],art=keepsakes[card.id];
 return surface(1512,980,(c,w,h)=>{
  c.fillStyle=enamel(c,h,scheme.liner,scheme.leather,scheme.shadow);
  c.fillRect(0,0,w,h);borders(c,w,h,23,true);
  const window=new Path2D();
  window.roundRect(168,67,1176,619,[302,302,68,68]);
  c.save();c.clip(window);
  c.save();c.translate(168,67);c.scale(1176/1140,619/850);art.sky(c,1140,850);c.restore();
  art.badge(c,756,685,621,card.id===20?3.6:1.12,0,card.setting);
  c.restore();
  c.lineWidth=17;c.strokeStyle='#955622';c.stroke(window);
  c.lineWidth=6;c.strokeStyle=foil;c.stroke(window);
  for(const x of [104,1408])for(let i=-3;i<=3;i++)star(c,x,401+i*68,i?9:24,foil,4);
  titleText(c,foilMark,756,766,32,500);
  printHeading(c,card,756,875,108,1260,'#ffefc6');
  varnish(c,w,h,.048)
 })
}
function keepsakeFloor(c,w,h,id){
 const p=editions[id];
 c.fillStyle=id===20?'#134670':id===21?'#569caf':'#483885';c.fillRect(0,0,w,h);
 for(let x=-45;x<w+45;x+=90){
  if(id===20){
   teaCotton(c,x,92,.31);
   star(c,x+45,90,12,foil,8)
  }
  if(id===21){
   c.fillStyle=x%180===45?'#ba3034':p.leather;
   c.beginPath();c.moveTo(x,0);c.lineTo(x+44,0);c.lineTo(x+162,h);c.lineTo(x+118,h);c.fill()
  }
  if(id===22){star(c,x,80,30,'#917cba',8);star(c,x+42,115,10,ivory,4)}
 }
 for(const y of [0,h-27]){
  panel(c,0,y,w,27,0,p.leather,foil,3);
  if(id===20)for(let x=12;x<w;x+=30)star(c,x,y+13,9,foil,8)
 }
 varnish(c,w,h,.06)
}

'use strict';
// A narrow reflected highlight crosses the foil with the viewer. Its mask is
// taken from the yellow ink on the printed layer, leaving the paper matte.
function hotStamp(material){
 material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   float metal = smoothstep(.28,.72,diffuseColor.r)*smoothstep(.06,.29,diffuseColor.g)*smoothstep(.04,.26,diffuseColor.r-diffuseColor.b);
   vec3 n0=normalize(vNormal),reflection=reflect(-normalize(vViewPosition),n0);
   float field = reflection.x*4.7+reflection.z*1.35-n0.y*2.3;
   float flare = pow(max(0.,cos(field*2.3)),14.)*.72+pow(max(0.,sin(field*1.56)),6.)*.6;
   diffuseColor.rgb *= mix(vec3(1.),vec3(.98,.91,.76)+flare*vec3(.53,.6,.86),metal);
   totalEmissiveRadiance += metal * (.072+flare*.62)*vec3(1.,.71,.39);
  `)
 };
 material.customProgramCacheKey=()=> 'gilded-ink'
}

// Light belongs to the desk. A soft pool blends into the horizon without
// transparent billboards, floating points, or any per-frame background work.
function studioTimber(T,wood,palette){
 const surface=new T.MeshPhongMaterial({color:0xffffff,map:wood,specular:0x130f0b,shininess:15});
 surface.onBeforeCompile=shader=>{
  shader.uniforms.deskTint={value:new T.Color(palette.desk)};
  shader.uniforms.edgeTint={value:new T.Color(palette.horizon)};
  shader.fragmentShader='uniform vec3 deskTint;uniform vec3 edgeTint;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 uvDesk=(vMapUv/vec2(7.,10.)-.5)*160.;
   float grain=dot(diffuseColor.rgb,vec3(.21,.72,.07));
   float dist=length((uvDesk+vec2(1.,.8))*vec2(.89,1.18));
   float farAway=smoothstep(2.,14.,uvDesk.y);
   float halo=1.-smoothstep(2.,14.,dist);
   vec3 dye=mix(deskTint,edgeTint,.68*farAway);
   diffuseColor.rgb=dye*(.22+3.1*grain+.28*halo);
   diffuseColor.rgb*=1.-.68*smoothstep(6.,18.,dist);
   totalEmissiveRadiance+=edgeTint*(.018+.46*farAway);
  `);
 };
 return surface
}

function printedSky(c,w,h,a,theme){
 if(theme>=20)return keepsakes[theme].sky(c,w,h);
 if(theme===14)return gardenSky(c,w,h);
 if(theme===18||theme===19)return courtyardView(c,w,h,theme);
 if(theme>=15)return specialSky(c,w,h,a.id);
 if(theme===4)return harbourSky(c,w,h);
 const s=editions[a.id],rng=random(a.id+446);
 const gradient=c.createRadialGradient(w*.49,h*.837,21,w*.5,h*.71,h*.792);
 gradient.addColorStop(0,s.glow);gradient.addColorStop(.49,s.sky);gradient.addColorStop(1,s.shadow);
 c.fillStyle=gradient;c.fillRect(0,0,w,h);
 if(theme===-1)for(let i=0;i<17;i++){
  const t=i*PI/17;
  c.fillStyle='#ffefbc12';c.beginPath();c.moveTo(570,791);
  for(const f of [t,t+.086])c.lineTo(570+Math.cos(f)*990,797-Math.sin(f)*985);
  c.fill()
 }
 if(theme===0||theme===2){
  for(let row=0;row<3;row++){
   c.fillStyle=['#adcded66','#67849bba','#1b334d'][row];c.beginPath();c.moveTo(0,h);
   for(let x=0;x<=w+100;x+=65)c.lineTo(x,507+row*114+113*rng()-55*Math.cos(x*.012));
   c.lineTo(w,h);c.fill()
  }
 }
 for(let i=0;i<38;i++){
  const x=rng()*w,y=rng()*h,rad=1+rng()**3*6;

  star(c,x,y,rad,ivory,4)
 }
 if(theme===0||theme===2||theme===-1){
  c.save();c.fillStyle='#ffe8ae';c.shadowColor='#ffd992';c.shadowBlur=36;
  c.beginPath();c.arc(303,475,64,0,2*PI);
  if(theme===-1)c.arc(323,461,58,0,2*PI,true);
  c.fill('evenodd');c.restore()
 }
 horizonPrint(c,w,h,a.id,rng);
 panel(c,8,8,w-16,h-16,9,null,'#f7ce87',5);varnish(c,w,h,.071)
}

// The inside binding is the farthest plane, visible above the folded cutouts.
function horizonPrint(c,w,h,id,rng){
 c.save();
 if(id===7||id===10){
  const glow=c.createLinearGradient(0,20,0,384);
  for(const [u,l] of [[0,'#25729f00'],[.34,'#20cbb129'],[.8,'#55dfcc83'],[1,'#a6ffe200']])glow.addColorStop(u,l);
  for(let x=0;x<w;x+=3){
   const y=106*Math.sin(x*.0062+id)+47*Math.cos(x*.013+id);
   c.save();c.translate(x,y);c.transform(1,0,-.26,1,0,0);c.fillStyle=glow;c.globalAlpha=.35+.55*rng();c.fillRect(0,0,4,380);c.restore()
  }
  discInk(c,824,149,58,'#ffefc4');
  for(let j=0;j<134;j++)discInk(c,rng()*w,rng()*h,rng()*2.8,ivory)
 }
 if(id===9){
  for(const [x,y,r,m]of [[263,221,146,'#ffb082'],[807,272,217,'#ffd587'],[557,163,84,'#e895bb']]){
   c.save();c.translate(x,y);
   for(let i=0;i<39;i++){
    c.rotate(2*PI/39);
    const rr=r*(.62+.39*rng());
    c.strokeStyle=m;c.globalAlpha=.84;c.lineWidth=2.4;c.beginPath();c.moveTo(0,rr*.33);c.quadraticCurveTo(-5,rr*.78,0,rr);c.stroke();
    discInk(c,0,rr+11,4,ivory)
   }
   c.restore();ray(c,x,y,52)
  }
 }
 if(id===12){
  const grad=c.createLinearGradient(0,0,0,420);
  grad.addColorStop(0,'#751f42');grad.addColorStop(.56,'#de5732');grad.addColorStop(1,'#ffa453');
  c.fillStyle=grad;c.fillRect(0,0,w,h);
  c.save();c.beginPath();c.arc(590,278,202,0,PI*2);c.clip();
  for(let j=0;j<14;j++){c.fillStyle='#ffdc8e';c.fillRect(370,74+j*27,433,27-j*1.45)}
  c.restore();
  for(const d of [-1,1]){
   for(let i=0;i<8;i++){
    const x=d<0?i*60:w-64-i*60,y=136+rng()*91+i*18;
    panel(c,x,y,67,h-y,0,i%2?'#48243a':'#6b2a39');
    if(i%3===0)panel(c,x+19,y-48,6,53,1,'#48243a');
    for(let a=0;a<3;a++)for(let b=0;b<5;b++)if(rng()>.51)panel(c,x+10+17*a,y+13+b*21,9,11,1,'#efa75e')
   }
  }
 }
 if([3,4].includes(id)){
  const pos={3:[314,110,65],4:[567,157,86]}[id];
  ray(c,pos[0],pos[1],pos[2]*2.46,.57);discInk(c,...pos,'#fff0bd');
  if(id===4){
   for(let side of [-1,1])for(let j=0;j<14;j++){
    const x=side<0?32+j*26:w-32-j*26;
    const y=55+142*rng();
    panel(c,x,0,3,y,0,'#97ab65');
    for(let i=0;i<9;i++)discInk(c,x+(i%2?6:-6),y-80+i*14,17-i*1.17,i%2?'#ffbec3':'#d582ac',null,1,.68,i%2?-.74:.74)
   }
  }else{
   c.strokeStyle=ivory;c.lineWidth=5;c.lineCap='round';
   for(const [a,b,r]of [[.39,.184,42],[.46,.122,28],[.313,.25,20]]){
    const x=id===3?w*(1-a):w*a,y=b*h;
    c.beginPath();c.moveTo(x-r,y-r*.23);c.quadraticCurveTo(x-r*.3,y-r*.25,x,y+r*.22);c.quadraticCurveTo(x+r*.27,y-r*.47,x+r,y-r*.48);c.stroke()
   }
  }
 }
 if(id===13)for(let j=0;j<6;j++){
  const x=rng()*w,y=35+rng()*260;
  const l=c.createLinearGradient(x,y,x+135,y-73);l.addColorStop(0,ivory);l.addColorStop(1,'#f4d79400');
  c.fillStyle=l;c.beginPath();c.moveTo(x,y);c.lineTo(x+135,y-76);c.lineTo(x+138,y-70);c.fill();ray(c,x,y,21)
 }
 c.restore()
}
