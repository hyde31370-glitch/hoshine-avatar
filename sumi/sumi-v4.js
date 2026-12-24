(()=>{var zg=0,yd=1,Vg=2;var Gf=1,Hg=2,Fi=3,os=0,gn=1,jn=2;var ns=0,yr=1,Md=2,bd=3,Sd=4,fh=5,Ls=100,Gg=101,Wg=102,Ed=103,wd=104,Xg=200,Ga=201,qg=202,Yg=203,Ll=204,Sr=205,Zg=206,$g=207,Jg=208,Kg=209,jg=210,Qg=211,t1=212,e1=213,n1=214,i1=0,s1=1,r1=2,ya=3,o1=4,a1=5,c1=6,l1=7,Wf=0,h1=1,u1=2,is=0,d1=1,f1=2,p1=3,m1=4,g1=5,_1=6;var Xf=300,Er=301,wr=302,Il=303,Ul=304,Wa=306,Dl=1e3,Qn=1001,Nl=1002,ln=1003,Td=1004;var tl=1005;var Fn=1006,v1=1007;var Fs=1008;var ss=1009,x1=1010,y1=1011,ph=1012,qf=1013,ts=1014,es=1015,ao=1016,Yf=1017,Zf=1018,Us=1020,M1=1021,ti=1023,b1=1024,S1=1025,Ds=1026,Tr=1027,E1=1028,$f=1029,w1=1030,Jf=1031,Kf=1033,el=33776,nl=33777,il=33778,sl=33779,Ad=35840,Rd=35841,Cd=35842,Pd=35843,jf=36196,Ld=37492,Id=37496,Ud=37808,Dd=37809,Nd=37810,Fd=37811,Od=37812,Bd=37813,kd=37814,zd=37815,Vd=37816,Hd=37817,Gd=37818,Wd=37819,Xd=37820,qd=37821,rl=36492,Yd=36494,Zd=36495,T1=36283,$d=36284,Jd=36285,Kd=36286;var Ma=2300,ba=2301,ol=2302,jd=2400,Qd=2401,tf=2402;var Qf=3e3,Ns=3001,A1=3200,R1=3201,C1=0,P1=1,mn="",Ze="srgb",ei="srgb-linear",mh="display-p3",Xa="display-p3-linear",Sa="linear",de="srgb",Ea="rec709",wa="p3";var tr=7680;var ef=519,L1=512,I1=513,U1=514,tp=515,D1=516,N1=517,F1=518,O1=519,Fl=35044;var nf="300 es",Ol=1035,ki=2e3,Ta=2001,as=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var al=Math.PI/180,Bl=180/Math.PI;function rs(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[e&255]+Ke[e>>8&255]+Ke[e>>16&255]+Ke[e>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[n&63|128]+Ke[n>>8&255]+"-"+Ke[n>>16&255]+Ke[n>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function pn(e,t,n){return Math.max(t,Math.min(n,e))}function B1(e,t){return(e%t+t)%t}function cl(e,t,n){return(1-n)*e+n*t}function sf(e){return(e&e-1)===0&&e!==0}function kl(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Bi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function re(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Zt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(pn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class e{constructor(t,n,i,s,r,o,a,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l)}set(t,n,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],m=i[5],_=i[8],g=s[0],p=s[3],f=s[6],E=s[1],x=s[4],w=s[7],P=s[2],A=s[5],T=s[8];return r[0]=o*g+a*E+c*P,r[3]=o*p+a*x+c*A,r[6]=o*f+a*w+c*T,r[1]=l*g+h*E+u*P,r[4]=l*p+h*x+u*A,r[7]=l*f+h*w+u*T,r[2]=d*g+m*E+_*P,r[5]=d*p+m*x+_*A,r[8]=d*f+m*w+_*T,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return n*o*h-n*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,m=l*r-o*c,_=n*u+i*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(h*n-s*c)*g,t[5]=(s*r-a*n)*g,t[6]=m*g,t[7]=(i*c-l*n)*g,t[8]=(o*n-i*r)*g,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(ll.makeScale(t,n)),this}rotate(t){return this.premultiply(ll.makeRotation(-t)),this}translate(t,n){return this.premultiply(ll.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ll=new Ot;function ep(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function co(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function k1(){let e=co("canvas");return e.style.display="block",e}var rf={};function ro(e){e in rf||(rf[e]=!0,console.warn(e))}var of=new Ot().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),af=new Ot().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ko={[ei]:{transfer:Sa,primaries:Ea,toReference:e=>e,fromReference:e=>e},[Ze]:{transfer:de,primaries:Ea,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[Xa]:{transfer:Sa,primaries:wa,toReference:e=>e.applyMatrix3(af),fromReference:e=>e.applyMatrix3(of)},[mh]:{transfer:de,primaries:wa,toReference:e=>e.convertSRGBToLinear().applyMatrix3(af),fromReference:e=>e.applyMatrix3(of).convertLinearToSRGB()}},z1=new Set([ei,Xa]),ne={enabled:!0,_workingColorSpace:ei,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!z1.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let i=Ko[t].toReference,s=Ko[n].fromReference;return s(i(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return Ko[e].primaries},getTransfer:function(e){return e===mn?Sa:Ko[e].transfer}};function Mr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function hl(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var er,Aa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{er===void 0&&(er=co("canvas")),er.width=t.width,er.height=t.height;let i=er.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=er}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=co("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mr(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Mr(n[i]/255)*255):n[i]=Mr(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V1=0,Ra=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=rs(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ul(s[o].image)):r.push(ul(s[o]))}else r=ul(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function ul(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Aa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var H1=0,Bn=class e extends as{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Qn,s=Qn,r=Fn,o=Fs,a=ti,c=ss,l=e.DEFAULT_ANISOTROPY,h=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=rs(),this.name="",this.source=new Ra(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ro("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ns?Ze:mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dl:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dl:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ro("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ze?Ns:Qf}set encoding(t){ro("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ns?Ze:mn}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Xf;Bn.DEFAULT_ANISOTROPY=1;var ie=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],_=c[9],g=c[2],p=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(l+1)/2,w=(m+1)/2,P=(f+1)/2,A=(h+d)/4,T=(u+g)/4,X=(_+p)/4;return x>w&&x>P?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=A/i,r=T/i):w>P?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=A/s,r=X/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=T/r,s=X/r),this.set(i,s,r,n),this}let E=Math.sqrt((p-_)*(p-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(p-_)/E,this.y=(u-g)/E,this.z=(d-h)/E,this.w=Math.acos((l+m+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends as{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new ie(0,0,t,n),this.scissorTest=!1,this.viewport=new ie(0,0,t,n);let s={width:t,height:n,depth:1};i.encoding!==void 0&&(ro("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ns?Ze:mn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,n,i=1){(this.width!==t||this.height!==n||this.depth!==i)&&(this.width=t,this.height=n,this.depth=i,this.texture.image.width=t,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);return this.texture.source=new Ra(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class extends zl{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ca=class extends Bn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vl=class extends Bn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],m=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[n+0]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=m,t[n+2]=_,t[n+3]=g;return}if(u!==g||c!==d||l!==m||h!==_){let p=1-a,f=c*d+l*m+h*_+u*g,E=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let P=Math.sqrt(x),A=Math.atan2(P,f*E);p=Math.sin(p*A)/P,a=Math.sin(a*A)/P}let w=a*E;if(c=c*p+d*w,l=l*p+m*w,h=h*p+_*w,u=u*p+g*w,p===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[n]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],m=r[o+2],_=r[o+3];return t[n]=a*_+h*u+c*m-l*d,t[n+1]=c*_+h*d+l*u-a*m,t[n+2]=l*_+h*m+a*d-c*u,t[n+3]=h*_-a*u-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),m=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*m*_,this._y=l*m*u-d*h*_,this._z=l*h*_+d*m*u,this._w=l*h*u-d*m*_;break;case"YXZ":this._x=d*h*u+l*m*_,this._y=l*m*u-d*h*_,this._z=l*h*_-d*m*u,this._w=l*h*u+d*m*_;break;case"ZXY":this._x=d*h*u-l*m*_,this._y=l*m*u+d*h*_,this._z=l*h*_+d*m*u,this._w=l*h*u-d*m*_;break;case"ZYX":this._x=d*h*u-l*m*_,this._y=l*m*u+d*h*_,this._z=l*h*_-d*m*u,this._w=l*h*u+d*m*_;break;case"YZX":this._x=d*h*u+l*m*_,this._y=l*m*u+d*h*_,this._z=l*h*_-d*m*u,this._w=l*h*u-d*m*_;break;case"XZY":this._x=d*h*u-l*m*_,this._y=l*m*u-d*h*_,this._z=l*h*_+d*m*u,this._w=l*h*u+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-n;return this._w=m*o+n*this._w,this._x=m*i+n*this._x,this._y=m*s+n*this._y,this._z=m*r+n*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-n)*h)/l,d=Math.sin(n*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=Math.random(),n=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(n*Math.cos(s),i*Math.sin(r),i*Math.cos(r),n*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(cf.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(cf.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(pn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new B,cf=new cs,Os=class{constructor(t=new B(1/0,1/0,1/0),n=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint($n.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint($n.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=$n.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(eo),Qo.subVectors(this.max,eo),nr.subVectors(t.a,eo),ir.subVectors(t.b,eo),sr.subVectors(t.c,eo),$i.subVectors(ir,nr),Ji.subVectors(sr,ir),Ts.subVectors(nr,sr);let n=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-Ts.z,Ts.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,Ts.z,0,-Ts.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-Ts.y,Ts.x,0];return!fl(n,nr,ir,sr,Qo)||(n=[1,0,0,0,1,0,0,0,1],!fl(n,nr,ir,sr,Qo))?!1:(ta.crossVectors($i,Ji),n=[ta.x,ta.y,ta.z],fl(n,nr,ir,sr,Qo))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Li=[new B,new B,new B,new B,new B,new B,new B,new B],$n=new B,jo=new Os,nr=new B,ir=new B,sr=new B,$i=new B,Ji=new B,Ts=new B,eo=new B,Qo=new B,ta=new B,As=new B;function fl(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){As.fromArray(e,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),c=t.dot(As),l=n.dot(As),h=i.dot(As);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var G1=new Os,no=new B,pl=new B,lo=class{constructor(t=new B,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):G1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;no.subVectors(t,this.center);let n=no.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(no,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(no.copy(t.center).add(pl)),this.expandByPoint(no.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ii=new B,ml=new B,ea=new B,Ki=new B,gl=new B,na=new B,_l=new B,Hl=class{constructor(t=new B,n=new B(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ii.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,n),Ii.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){ml.copy(t).add(n).multiplyScalar(.5),ea.copy(n).sub(t).normalize(),Ki.copy(this.origin).sub(ml);let r=t.distanceTo(n)*.5,o=-this.direction.dot(ea),a=Ki.dot(this.direction),c=-Ki.dot(ea),l=Ki.lengthSq(),h=Math.abs(1-o*o),u,d,m,_;if(h>0)if(u=o*c-a,d=o*a-c,_=r*h,u>=0)if(d>=-_)if(d<=_){let g=1/h;u*=g,d*=g,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=_?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector(ea,d),m}intersectSphere(t,n){Ii.subVectors(t.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,n,i,s,r){gl.subVectors(n,t),na.subVectors(i,t),_l.crossVectors(gl,na);let o=this.direction.dot(_l),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,t);let c=a*this.direction.dot(na.crossVectors(Ki,na));if(c<0)return null;let l=a*this.direction.dot(gl.cross(Ki));if(l<0||c+l>o)return null;let h=-a*Ki.dot(_l);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class e{constructor(t,n,i,s,r,o,a,c,l,h,u,d,m,_,g,p){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l,h,u,d,m,_,g,p)}set(t,n,i,s,r,o,a,c,l,h,u,d,m,_,g,p){let f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=_,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*u,_=a*h,g=a*u;n[0]=c*h,n[4]=-c*u,n[8]=l,n[1]=m+_*l,n[5]=d-g*l,n[9]=-a*c,n[2]=g-d*l,n[6]=_+m*l,n[10]=o*c}else if(t.order==="YXZ"){let d=c*h,m=c*u,_=l*h,g=l*u;n[0]=d+g*a,n[4]=_*a-m,n[8]=o*l,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=m*a-_,n[6]=g+d*a,n[10]=o*c}else if(t.order==="ZXY"){let d=c*h,m=c*u,_=l*h,g=l*u;n[0]=d-g*a,n[4]=-o*u,n[8]=_+m*a,n[1]=m+_*a,n[5]=o*h,n[9]=g-d*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){let d=o*h,m=o*u,_=a*h,g=a*u;n[0]=c*h,n[4]=_*l-m,n[8]=d*l+g,n[1]=c*u,n[5]=g*l+d,n[9]=m*l-_,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){let d=o*c,m=o*l,_=a*c,g=a*l;n[0]=c*h,n[4]=g-d*u,n[8]=_*u+m,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-l*h,n[6]=m*u+_,n[10]=d-g*u}else if(t.order==="XZY"){let d=o*c,m=o*l,_=a*c,g=a*l;n[0]=c*h,n[4]=-u,n[8]=l*h,n[1]=d*u+g,n[5]=o*h,n[9]=m*u-_,n[2]=_*u-m,n[6]=a*h,n[10]=g*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W1,t,X1)}lookAt(t,n,i){let s=this.elements;return En.subVectors(t,n),En.lengthSq()===0&&(En.z=1),En.normalize(),ji.crossVectors(i,En),ji.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ji.crossVectors(i,En)),ji.normalize(),ia.crossVectors(En,ji),s[0]=ji.x,s[4]=ia.x,s[8]=En.x,s[1]=ji.y,s[5]=ia.y,s[9]=En.y,s[2]=ji.z,s[6]=ia.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],m=i[13],_=i[2],g=i[6],p=i[10],f=i[14],E=i[3],x=i[7],w=i[11],P=i[15],A=s[0],T=s[4],X=s[8],y=s[12],S=s[1],N=s[5],q=s[9],tt=s[13],C=s[2],U=s[6],G=s[10],L=s[14],z=s[3],W=s[7],Z=s[11],$=s[15];return r[0]=o*A+a*S+c*C+l*z,r[4]=o*T+a*N+c*U+l*W,r[8]=o*X+a*q+c*G+l*Z,r[12]=o*y+a*tt+c*L+l*$,r[1]=h*A+u*S+d*C+m*z,r[5]=h*T+u*N+d*U+m*W,r[9]=h*X+u*q+d*G+m*Z,r[13]=h*y+u*tt+d*L+m*$,r[2]=_*A+g*S+p*C+f*z,r[6]=_*T+g*N+p*U+f*W,r[10]=_*X+g*q+p*G+f*Z,r[14]=_*y+g*tt+p*L+f*$,r[3]=E*A+x*S+w*C+P*z,r[7]=E*T+x*N+w*U+P*W,r[11]=E*X+x*q+w*G+P*Z,r[15]=E*y+x*tt+w*L+P*$,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],m=t[14],_=t[3],g=t[7],p=t[11],f=t[15];return _*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*m-i*c*m)+g*(+n*c*m-n*l*d+r*o*d-s*o*m+s*l*h-r*c*h)+p*(+n*l*u-n*a*m-r*o*u+i*o*m+r*a*h-i*l*h)+f*(-s*a*h-n*c*u+n*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],m=t[11],_=t[12],g=t[13],p=t[14],f=t[15],E=u*p*l-g*d*l+g*c*m-a*p*m-u*c*f+a*d*f,x=_*d*l-h*p*l-_*c*m+o*p*m+h*c*f-o*d*f,w=h*g*l-_*u*l+_*a*m-o*g*m-h*a*f+o*u*f,P=_*u*c-h*g*c-_*a*d+o*g*d+h*a*p-o*u*p,A=n*E+i*x+s*w+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return t[0]=E*T,t[1]=(g*d*r-u*p*r-g*s*m+i*p*m+u*s*f-i*d*f)*T,t[2]=(a*p*r-g*c*r+g*s*l-i*p*l-a*s*f+i*c*f)*T,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*m-i*c*m)*T,t[4]=x*T,t[5]=(h*p*r-_*d*r+_*s*m-n*p*m-h*s*f+n*d*f)*T,t[6]=(_*c*r-o*p*r-_*s*l+n*p*l+o*s*f-n*c*f)*T,t[7]=(o*d*r-h*c*r+h*s*l-n*d*l-o*s*m+n*c*m)*T,t[8]=w*T,t[9]=(_*u*r-h*g*r-_*i*m+n*g*m+h*i*f-n*u*f)*T,t[10]=(o*g*r-_*a*r+_*i*l-n*g*l-o*i*f+n*a*f)*T,t[11]=(h*a*r-o*u*r-h*i*l+n*u*l+o*i*m-n*a*m)*T,t[12]=P*T,t[13]=(h*g*s-_*u*s+_*i*d-n*g*d-h*i*p+n*u*p)*T,t[14]=(_*a*s-o*g*s-_*i*c+n*g*c+o*i*p-n*a*p)*T,t[15]=(o*u*s-h*a*s+h*i*c-n*u*c-o*i*d+n*a*d)*T,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,h=o+o,u=a+a,d=r*l,m=r*h,_=r*u,g=o*h,p=o*u,f=a*u,E=c*l,x=c*h,w=c*u,P=i.x,A=i.y,T=i.z;return s[0]=(1-(g+f))*P,s[1]=(m+w)*P,s[2]=(_-x)*P,s[3]=0,s[4]=(m-w)*A,s[5]=(1-(d+f))*A,s[6]=(p+E)*A,s[7]=0,s[8]=(_+x)*T,s[9]=(p-E)*T,s[10]=(1-(d+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,r=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),a=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let l=1/r,h=1/o,u=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,n.setFromRotationMatrix(Jn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=ki){let c=this.elements,l=2*r/(n-t),h=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),m,_;if(a===ki)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ta)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=ki){let c=this.elements,l=1/(n-t),h=1/(i-s),u=1/(o-r),d=(n+t)*l,m=(i+s)*h,_,g;if(a===ki)_=(o+r)*u,g=-2*u;else if(a===Ta)_=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},rr=new B,Jn=new Qe,W1=new B(0,0,0),X1=new B(1,1,1),ji=new B,ia=new B,En=new B,lf=new Qe,hf=new cs,Pa=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(n){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lf,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return hf.setFromEuler(this),this.setFromQuaternion(hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pa.DEFAULT_ORDER="XYZ";var La=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},q1=0,uf=new B,or=new cs,Ui=new Qe,sa=new B,io=new B,Y1=new B,Z1=new cs,df=new B(1,0,0),ff=new B(0,1,0),pf=new B(0,0,1),$1={type:"added"},J1={type:"removed"},ni=class e extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Pa,i=new cs,s=new B(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ot}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return or.setFromAxisAngle(t,n),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,n){return or.setFromAxisAngle(t,n),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(df,t)}rotateY(t){return this.rotateOnAxis(ff,t)}rotateZ(t){return this.rotateOnAxis(pf,t)}translateOnAxis(t,n){return uf.copy(t).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(df,t)}translateY(t){return this.translateOnAxis(ff,t)}translateZ(t){return this.translateOnAxis(pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?sa.copy(t):sa.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(io,sa,this.up):Ui.lookAt(sa,io,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Ui),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent($1)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(J1)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,Y1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Z1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++){let r=n[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(n){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ni.DEFAULT_UP=new B(0,1,0);ni.DEFAULT_MATRIX_AUTO_UPDATE=!0;ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new B,Di=new B,vl=new B,Ni=new B,ar=new B,cr=new B,mf=new B,xl=new B,yl=new B,Ml=new B,ra=!1,gr=class e{constructor(t=new B,n=new B,i=new B){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Kn.subVectors(t,n),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Kn.subVectors(s,n),Di.subVectors(i,n),vl.subVectors(t,n);let o=Kn.dot(Kn),a=Kn.dot(Di),c=Kn.dot(vl),l=Di.dot(Di),h=Di.dot(vl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-a*h)*d,_=(o*h-a*c)*d;return r.set(1-m-_,_,m)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getUV(t,n,i,s,r,o,a,c){return ra===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ra=!0),this.getInterpolation(t,n,i,s,r,o,a,c)}static getInterpolation(t,n,i,s,r,o,a,c){return this.getBarycoord(t,n,i,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static isFrontFacing(t,n,i,s){return Kn.subVectors(i,n),Di.subVectors(t,n),Kn.cross(Di).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Kn.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,i,s,r){return ra===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ra=!0),e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,i),cr.subVectors(r,i),xl.subVectors(t,i);let c=ar.dot(xl),l=cr.dot(xl);if(c<=0&&l<=0)return n.copy(i);yl.subVectors(t,s);let h=ar.dot(yl),u=cr.dot(yl);if(h>=0&&u<=h)return n.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),n.copy(i).addScaledVector(ar,o);Ml.subVectors(t,r);let m=ar.dot(Ml),_=cr.dot(Ml);if(_>=0&&m<=_)return n.copy(r);let g=m*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),n.copy(i).addScaledVector(cr,a);let p=h*_-m*u;if(p<=0&&u-h>=0&&m-_>=0)return mf.subVectors(r,s),a=(u-h)/(u-h+(m-_)),n.copy(s).addScaledVector(mf,a);let f=1/(p+g+d);return o=g*f,a=d*f,n.copy(i).addScaledVector(ar,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function bl(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Qt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=ne.workingColorSpace){return this.r=t,this.g=n,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=ne.workingColorSpace){if(t=B1(t,1),n=pn(n,0,1),i=pn(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=bl(o,r,t+1/3),this.g=bl(o,r,t),this.b=bl(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,n=Ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ze){let i=np[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}copyLinearToSRGB(t){return this.r=hl(t.r),this.g=hl(t.g),this.b=hl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return ne.fromWorkingColorSpace(je.copy(this),t),Math.round(pn(je.r*255,0,255))*65536+Math.round(pn(je.g*255,0,255))*256+Math.round(pn(je.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ne.workingColorSpace){ne.fromWorkingColorSpace(je.copy(this),n);let i=je.r,s=je.g,r=je.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,n=ne.workingColorSpace){return ne.fromWorkingColorSpace(je.copy(this),n),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Ze){ne.fromWorkingColorSpace(je.copy(this),t);let n=je.r,i=je.g,s=je.b;return t!==Ze?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+n,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Qi),t.getHSL(oa);let i=cl(Qi.h,oa.h,n),s=cl(Qi.s,oa.s,n),r=cl(Qi.l,oa.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Qt;Qt.NAMES=np;var K1=0,Ar=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=yr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Sr,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==os&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Sr&&(i.blendDst=this.blendDst),this.blendEquation!==Ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ya&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ef&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ia=class extends Ar{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new B,aa=new Zt,Xe=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Fl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=es,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)aa.fromBufferAttribute(this,n),aa.applyMatrix3(t),this.setXY(n,aa.x,aa.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ue.fromBufferAttribute(this,n),Ue.applyMatrix3(t),this.setXYZ(n,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ue.fromBufferAttribute(this,n),Ue.applyMatrix4(t),this.setXYZ(n,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ue.fromBufferAttribute(this,n),Ue.applyNormalMatrix(t),this.setXYZ(n,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ue.fromBufferAttribute(this,n),Ue.transformDirection(t),this.setXYZ(n,Ue.x,Ue.y,Ue.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=re(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Bi(n,this.array)),n}setX(t,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Bi(n,this.array)),n}setY(t,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Bi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Bi(n,this.array)),n}setW(t,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=re(n,this.array),i=re(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=re(n,this.array),i=re(i,this.array),s=re(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=re(n,this.array),i=re(i,this.array),s=re(s,this.array),r=re(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fl&&(t.usage=this.usage),t}};var Ua=class extends Xe{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Da=class extends Xe{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var _n=class extends Xe{constructor(t,n,i){super(new Float32Array(t),n,i)}};var j1=0,Nn=new Qe,Sl=new ni,lr=new B,wn=new Os,so=new Os,We=new B,ii=class e extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ep(t)?Da:Ua)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,n,i){return Nn.makeTranslation(t,n,i),this.applyMatrix4(Nn),this}scale(t,n,i){return Nn.makeScale(t,n,i),this.applyMatrix4(Nn),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new _n(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(wn.min,so.min),wn.expandByPoint(We),We.addVectors(wn.max,so.max),wn.expandByPoint(We)):(wn.expandByPoint(so.min),wn.expandByPoint(so.max))}wn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(We));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)We.fromBufferAttribute(a,l),c&&(lr.fromBufferAttribute(t,l),We.add(lr)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=n.position.array,r=n.normal.array,o=n.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let S=0;S<a;S++)l[S]=new B,h[S]=new B;let u=new B,d=new B,m=new B,_=new Zt,g=new Zt,p=new Zt,f=new B,E=new B;function x(S,N,q){u.fromArray(s,S*3),d.fromArray(s,N*3),m.fromArray(s,q*3),_.fromArray(o,S*2),g.fromArray(o,N*2),p.fromArray(o,q*2),d.sub(u),m.sub(u),g.sub(_),p.sub(_);let tt=1/(g.x*p.y-p.x*g.y);isFinite(tt)&&(f.copy(d).multiplyScalar(p.y).addScaledVector(m,-g.y).multiplyScalar(tt),E.copy(m).multiplyScalar(g.x).addScaledVector(d,-p.x).multiplyScalar(tt),l[S].add(f),l[N].add(f),l[q].add(f),h[S].add(E),h[N].add(E),h[q].add(E))}let w=this.groups;w.length===0&&(w=[{start:0,count:i.length}]);for(let S=0,N=w.length;S<N;++S){let q=w[S],tt=q.start,C=q.count;for(let U=tt,G=tt+C;U<G;U+=3)x(i[U+0],i[U+1],i[U+2])}let P=new B,A=new B,T=new B,X=new B;function y(S){T.fromArray(r,S*3),X.copy(T);let N=l[S];P.copy(N),P.sub(T.multiplyScalar(T.dot(N))).normalize(),A.crossVectors(X,N);let tt=A.dot(h[S])<0?-1:1;c[S*4]=P.x,c[S*4+1]=P.y,c[S*4+2]=P.z,c[S*4+3]=tt}for(let S=0,N=w.length;S<N;++S){let q=w[S],tt=q.start,C=q.count;for(let U=tt,G=tt+C;U<G;U+=3)y(i[U+0]),y(i[U+1]),y(i[U+2])}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xe(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let d=0,m=t.count;d<m;d+=3){let _=t.getX(d+0),g=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(n,_),r.fromBufferAttribute(n,g),o.fromBufferAttribute(n,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=n.count;d<m;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)We.fromBufferAttribute(t,n),We.normalize(),t.setXYZ(n,We.x,We.y,We.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),m=0,_=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?m=c[g]*a.data.stride+a.offset:m=c[g]*h;for(let f=0;f<h;f++)d[_++]=l[m++]}return new Xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);n.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=t(d,i);c.push(m)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(n));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(n))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gf=new Qe,Rs=new Hl,ca=new lo,_f=new B,hr=new B,ur=new B,dr=new B,El=new B,la=new B,ha=new Zt,ua=new Zt,da=new Zt,vf=new B,xf=new B,yf=new B,fa=new B,pa=new B,On=class extends ni{constructor(t=new ii,n=new Ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(El.fromBufferAttribute(u,t),o?la.addScaledVector(El,h):la.addScaledVector(El.sub(n),h))}n.add(la)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(ca.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(ca,_f)===null||Rs.origin.distanceToSquared(_f)>(t.far-t.near)**2))&&(gf.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(gf),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Rs)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let p=d[_],f=o[p.materialIndex],E=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let w=E,P=x;w<P;w+=3){let A=a.getX(w),T=a.getX(w+1),X=a.getX(w+2);s=ma(this,f,t,i,l,h,u,A,T,X),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,n.push(s))}}else{let _=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let p=_,f=g;p<f;p+=3){let E=a.getX(p),x=a.getX(p+1),w=a.getX(p+2);s=ma(this,o,t,i,l,h,u,E,x,w),s&&(s.faceIndex=Math.floor(p/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let p=d[_],f=o[p.materialIndex],E=Math.max(p.start,m.start),x=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let w=E,P=x;w<P;w+=3){let A=w,T=w+1,X=w+2;s=ma(this,f,t,i,l,h,u,A,T,X),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,n.push(s))}}else{let _=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let p=_,f=g;p<f;p+=3){let E=p,x=p+1,w=p+2;s=ma(this,o,t,i,l,h,u,E,x,w),s&&(s.faceIndex=Math.floor(p/3),n.push(s))}}}};function Q1(e,t,n,i,s,r,o,a){let c;if(t.side===gn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===os,a),c===null)return null;pa.copy(a),pa.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(pa);return l<n.near||l>n.far?null:{distance:l,point:pa.clone(),object:e}}function ma(e,t,n,i,s,r,o,a,c,l){e.getVertexPosition(a,hr),e.getVertexPosition(c,ur),e.getVertexPosition(l,dr);let h=Q1(e,t,n,i,hr,ur,dr,fa);if(h){s&&(ha.fromBufferAttribute(s,a),ua.fromBufferAttribute(s,c),da.fromBufferAttribute(s,l),h.uv=gr.getInterpolation(fa,hr,ur,dr,ha,ua,da,new Zt)),r&&(ha.fromBufferAttribute(r,a),ua.fromBufferAttribute(r,c),da.fromBufferAttribute(r,l),h.uv1=gr.getInterpolation(fa,hr,ur,dr,ha,ua,da,new Zt),h.uv2=h.uv1),o&&(vf.fromBufferAttribute(o,a),xf.fromBufferAttribute(o,c),yf.fromBufferAttribute(o,l),h.normal=gr.getInterpolation(fa,hr,ur,dr,vf,xf,yf,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new B,materialIndex:0};gr.getNormal(hr,ur,dr,u.normal),h.face=u}return h}var ho=class e extends ii{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,m=0;_("z","y","x",-1,-1,i,n,t,o,r,0),_("z","y","x",1,-1,i,n,-t,o,r,1),_("x","z","y",1,1,t,i,n,s,o,2),_("x","z","y",1,-1,t,i,-n,s,o,3),_("x","y","z",1,-1,t,n,i,s,r,4),_("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new _n(l,3)),this.setAttribute("normal",new _n(h,3)),this.setAttribute("uv",new _n(u,2));function _(g,p,f,E,x,w,P,A,T,X,y){let S=w/T,N=P/X,q=w/2,tt=P/2,C=A/2,U=T+1,G=X+1,L=0,z=0,W=new B;for(let Z=0;Z<G;Z++){let $=Z*N-tt;for(let rt=0;rt<U;rt++){let O=rt*S-q;W[g]=O*E,W[p]=$*x,W[f]=C,l.push(W.x,W.y,W.z),W[g]=0,W[p]=0,W[f]=A>0?1:-1,h.push(W.x,W.y,W.z),u.push(rt/T),u.push(1-Z/X),L+=1}}for(let Z=0;Z<X;Z++)for(let $=0;$<T;$++){let rt=d+$+U*Z,O=d+$+U*(Z+1),Y=d+($+1)+U*(Z+1),et=d+($+1)+U*Z;c.push(rt,O,et),c.push(O,Y,et),z+=6}a.addGroup(m,z,y),m+=z,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function cn(e){let t={};for(let n=0;n<e.length;n++){let i=Rr(e[n]);for(let s in i)t[s]=i[s]}return t}function t_(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ip(e){return e.getRenderTarget()===null?e.outputColorSpace:ne.workingColorSpace}var e_={clone:Rr,merge:cn},n_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Ar{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n_,this.fragmentShader=i_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=t_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Na=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=ki}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Tn=class extends Na{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Bl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bl*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(al*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},fr=-90,pr=1,Gl=class extends ni{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(fr,pr,t,n);s.layers=this.layers,this.add(s);let r=new Tn(fr,pr,t,n);r.layers=this.layers,this.add(r);let o=new Tn(fr,pr,t,n);o.layers=this.layers,this.add(o);let a=new Tn(fr,pr,t,n);a.layers=this.layers,this.add(a);let c=new Tn(fr,pr,t,n);c.layers=this.layers,this.add(c);let l=new Tn(fr,pr,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(let l of n)this.remove(l);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,c),t.setRenderTarget(i,4,s),t.render(n,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,d,m),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Fa=class extends Bn{constructor(t,n,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],n=n!==void 0?n:Er,super(t,n,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wl=class extends zi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];n.encoding!==void 0&&(ro("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ns?Ze:mn),this.texture=new Fa(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Fn}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ho(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:ns});r.uniforms.tEquirect.value=n;let o=new On(s,r),a=n.minFilter;return n.minFilter===Fs&&(n.minFilter=Fn),new Gl(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}},wl=new B,s_=new B,r_=new Ot,Oi=class{constructor(t=new B(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=wl.subVectors(i,n).cross(s_.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(wl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||r_.getNormalMatrix(t),s=this.coplanarPoint(wl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new lo,ga=new B,Oa=class{constructor(t=new Oi,n=new Oi,i=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ki){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],m=s[8],_=s[9],g=s[10],p=s[11],f=s[12],E=s[13],x=s[14],w=s[15];if(i[0].setComponents(c-r,d-l,p-m,w-f).normalize(),i[1].setComponents(c+r,d+l,p+m,w+f).normalize(),i[2].setComponents(c+o,d+h,p+_,w+E).normalize(),i[3].setComponents(c-o,d-h,p-_,w-E).normalize(),i[4].setComponents(c-a,d-u,p-g,w-x).normalize(),n===ki)i[5].setComponents(c+a,d+u,p+g,w+x).normalize();else if(n===Ta)i[5].setComponents(a,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sp(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function o_(e,t){let n=t.isWebGL2,i=new WeakMap;function s(l,h){let u=l.array,d=l.usage,m=u.byteLength,_=e.createBuffer();e.bindBuffer(h,_),e.bufferData(h,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=e.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(n)g=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=e.SHORT;else if(u instanceof Uint32Array)g=e.UNSIGNED_INT;else if(u instanceof Int32Array)g=e.INT;else if(u instanceof Int8Array)g=e.BYTE;else if(u instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,u){let d=h.array,m=h._updateRange,_=h.updateRanges;if(e.bindBuffer(u,l),m.count===-1&&_.length===0&&e.bufferSubData(u,0,d),_.length!==0){for(let g=0,p=_.length;g<p;g++){let f=_[g];n?e.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):e.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(n?e.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):e.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(e.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var Xl=class e extends ii{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=n/c,m=[],_=[],g=[],p=[];for(let f=0;f<h;f++){let E=f*d-o;for(let x=0;x<l;x++){let w=x*u-r;_.push(w,-E,0),g.push(0,0,1),p.push(x/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<a;E++){let x=E+l*f,w=E+l*(f+1),P=E+1+l*(f+1),A=E+1+l*f;m.push(x,w,A),m.push(w,P,A)}this.setIndex(m),this.setAttribute("position",new _n(_,3)),this.setAttribute("normal",new _n(g,3)),this.setAttribute("uv",new _n(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},a_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c_=`#ifdef USE_ALPHAHASH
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
#endif`,l_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,d_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f_=`#ifdef USE_AOMAP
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
#endif`,p_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m_=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,g_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,__=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y_=`#ifdef USE_IRIDESCENCE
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
#endif`,M_=`#ifdef USE_BUMPMAP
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
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,P_=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,L_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,I_=`vec3 transformedNormal = objectNormal;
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
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O_="gl_FragColor = linearToOutputTexel( gl_FragColor );",B_=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,k_=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,H_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z_=`#ifdef USE_GRADIENTMAP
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
}`,$_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,J_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q_=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,tv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rv=`PhysicalMaterial material;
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
#endif`,ov=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,av=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,fv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_v=`#if defined( USE_POINTS_UV )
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
#endif`,vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,bv=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cv=`#ifdef USE_NORMALMAP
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
#endif`,Pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,Zv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qv=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ex=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ax=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yx=`#include <common>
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
}`,Mx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,bx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ex=`#define MATCAP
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
}`,wx=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rx=`#define PHONG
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
}`,Cx=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Px=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ix=`#define TOON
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
}`,Ux=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Dx=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Fx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Ox=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,kx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ht={alphahash_fragment:a_,alphahash_pars_fragment:c_,alphamap_fragment:l_,alphamap_pars_fragment:h_,alphatest_fragment:u_,alphatest_pars_fragment:d_,aomap_fragment:f_,aomap_pars_fragment:p_,batching_pars_vertex:m_,batching_vertex:g_,begin_vertex:__,beginnormal_vertex:v_,bsdfs:x_,iridescence_fragment:y_,bumpmap_pars_fragment:M_,clipping_planes_fragment:b_,clipping_planes_pars_fragment:S_,clipping_planes_pars_vertex:E_,clipping_planes_vertex:w_,color_fragment:T_,color_pars_fragment:A_,color_pars_vertex:R_,color_vertex:C_,common:P_,cube_uv_reflection_fragment:L_,defaultnormal_vertex:I_,displacementmap_pars_vertex:U_,displacementmap_vertex:D_,emissivemap_fragment:N_,emissivemap_pars_fragment:F_,colorspace_fragment:O_,colorspace_pars_fragment:B_,envmap_fragment:k_,envmap_common_pars_fragment:z_,envmap_pars_fragment:V_,envmap_pars_vertex:H_,envmap_physical_pars_fragment:tv,envmap_vertex:G_,fog_vertex:W_,fog_pars_vertex:X_,fog_fragment:q_,fog_pars_fragment:Y_,gradientmap_pars_fragment:Z_,lightmap_fragment:$_,lightmap_pars_fragment:J_,lights_lambert_fragment:K_,lights_lambert_pars_fragment:j_,lights_pars_begin:Q_,lights_toon_fragment:ev,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:rv,lights_physical_pars_fragment:ov,lights_fragment_begin:av,lights_fragment_maps:cv,lights_fragment_end:lv,logdepthbuf_fragment:hv,logdepthbuf_pars_fragment:uv,logdepthbuf_pars_vertex:dv,logdepthbuf_vertex:fv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:_v,metalnessmap_fragment:vv,metalnessmap_pars_fragment:xv,morphcolor_vertex:yv,morphnormal_vertex:Mv,morphtarget_pars_vertex:bv,morphtarget_vertex:Sv,normal_fragment_begin:Ev,normal_fragment_maps:wv,normal_pars_fragment:Tv,normal_pars_vertex:Av,normal_vertex:Rv,normalmap_pars_fragment:Cv,clearcoat_normal_fragment_begin:Pv,clearcoat_normal_fragment_maps:Lv,clearcoat_pars_fragment:Iv,iridescence_pars_fragment:Uv,opaque_fragment:Dv,packing:Nv,premultiplied_alpha_fragment:Fv,project_vertex:Ov,dithering_fragment:Bv,dithering_pars_fragment:kv,roughnessmap_fragment:zv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Hv,shadowmap_pars_vertex:Gv,shadowmap_vertex:Wv,shadowmask_pars_fragment:Xv,skinbase_vertex:qv,skinning_pars_vertex:Yv,skinning_vertex:Zv,skinnormal_vertex:$v,specularmap_fragment:Jv,specularmap_pars_fragment:Kv,tonemapping_fragment:jv,tonemapping_pars_fragment:Qv,transmission_fragment:tx,transmission_pars_fragment:ex,uv_pars_fragment:nx,uv_pars_vertex:ix,uv_vertex:sx,worldpos_vertex:rx,background_vert:ox,background_frag:ax,backgroundCube_vert:cx,backgroundCube_frag:lx,cube_vert:hx,cube_frag:ux,depth_vert:dx,depth_frag:fx,distanceRGBA_vert:px,distanceRGBA_frag:mx,equirect_vert:gx,equirect_frag:_x,linedashed_vert:vx,linedashed_frag:xx,meshbasic_vert:yx,meshbasic_frag:Mx,meshlambert_vert:bx,meshlambert_frag:Sx,meshmatcap_vert:Ex,meshmatcap_frag:wx,meshnormal_vert:Tx,meshnormal_frag:Ax,meshphong_vert:Rx,meshphong_frag:Cx,meshphysical_vert:Px,meshphysical_frag:Lx,meshtoon_vert:Ix,meshtoon_frag:Ux,points_vert:Dx,points_frag:Nx,shadow_vert:Fx,shadow_frag:Ox,sprite_vert:Bx,sprite_frag:kx},it={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},mi={basic:{uniforms:cn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:cn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:cn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:cn([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:cn([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:cn([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:cn([it.points,it.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:cn([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:cn([it.common,it.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:cn([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:cn([it.sprite,it.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:cn([it.common,it.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:cn([it.lights,it.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};mi.physical={uniforms:cn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var _a={r:0,b:0,g:0};function zx(e,t,n,i,s,r,o){let a=new Qt(0),c=r===!0?0:1,l,h,u=null,d=0,m=null;function _(p,f){let E=!1,x=f.isScene===!0?f.background:null;x&&x.isTexture&&(x=(f.backgroundBlurriness>0?n:t).get(x)),x===null?g(a,c):x&&x.isColor&&(g(x,1),E=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||E)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Wa)?(h===void 0&&(h=new On(new ho(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Rr(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=ne.getTransfer(x.colorSpace)!==de,(u!==x||d!==x.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,m=e.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new On(new Xl(2,2),new si({name:"BackgroundMaterial",uniforms:Rr(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=ne.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,m=e.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function g(p,f){p.getRGB(_a,ip(e)),i.buffers.color.setClear(_a.r,_a.g,_a.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(p,f=1){a.set(p),c=f,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,g(a,c)},render:_}}function Vx(e,t,n,i){let s=e.getParameter(e.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function u(C,U,G,L,z){let W=!1;if(o){let Z=g(L,G,U);l!==Z&&(l=Z,m(l.object)),W=f(C,L,G,z),W&&E(C,L,G,z)}else{let Z=U.wireframe===!0;(l.geometry!==L.id||l.program!==G.id||l.wireframe!==Z)&&(l.geometry=L.id,l.program=G.id,l.wireframe=Z,W=!0)}z!==null&&n.update(z,e.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,X(C,U,G,L),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(z).buffer))}function d(){return i.isWebGL2?e.createVertexArray():r.createVertexArrayOES()}function m(C){return i.isWebGL2?e.bindVertexArray(C):r.bindVertexArrayOES(C)}function _(C){return i.isWebGL2?e.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function g(C,U,G){let L=G.wireframe===!0,z=a[C.id];z===void 0&&(z={},a[C.id]=z);let W=z[U.id];W===void 0&&(W={},z[U.id]=W);let Z=W[L];return Z===void 0&&(Z=p(d()),W[L]=Z),Z}function p(C){let U=[],G=[],L=[];for(let z=0;z<s;z++)U[z]=0,G[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:L,object:C,attributes:{},index:null}}function f(C,U,G,L){let z=l.attributes,W=U.attributes,Z=0,$=G.getAttributes();for(let rt in $)if($[rt].location>=0){let Y=z[rt],et=W[rt];if(et===void 0&&(rt==="instanceMatrix"&&C.instanceMatrix&&(et=C.instanceMatrix),rt==="instanceColor"&&C.instanceColor&&(et=C.instanceColor)),Y===void 0||Y.attribute!==et||et&&Y.data!==et.data)return!0;Z++}return l.attributesNum!==Z||l.index!==L}function E(C,U,G,L){let z={},W=U.attributes,Z=0,$=G.getAttributes();for(let rt in $)if($[rt].location>=0){let Y=W[rt];Y===void 0&&(rt==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),rt==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));let et={};et.attribute=Y,Y&&Y.data&&(et.data=Y.data),z[rt]=et,Z++}l.attributes=z,l.attributesNum=Z,l.index=L}function x(){let C=l.newAttributes;for(let U=0,G=C.length;U<G;U++)C[U]=0}function w(C){P(C,0)}function P(C,U){let G=l.newAttributes,L=l.enabledAttributes,z=l.attributeDivisors;G[C]=1,L[C]===0&&(e.enableVertexAttribArray(C),L[C]=1),z[C]!==U&&((i.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,U),z[C]=U)}function A(){let C=l.newAttributes,U=l.enabledAttributes;for(let G=0,L=U.length;G<L;G++)U[G]!==C[G]&&(e.disableVertexAttribArray(G),U[G]=0)}function T(C,U,G,L,z,W,Z){Z===!0?e.vertexAttribIPointer(C,U,G,z,W):e.vertexAttribPointer(C,U,G,L,z,W)}function X(C,U,G,L){if(i.isWebGL2===!1&&(C.isInstancedMesh||L.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let z=L.attributes,W=G.getAttributes(),Z=U.defaultAttributeValues;for(let $ in W){let rt=W[$];if(rt.location>=0){let O=z[$];if(O===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(O=C.instanceColor)),O!==void 0){let Y=O.normalized,et=O.itemSize,pt=n.get(O);if(pt===void 0)continue;let ht=pt.buffer,wt=pt.type,At=pt.bytesPerElement,Et=i.isWebGL2===!0&&(wt===e.INT||wt===e.UNSIGNED_INT||O.gpuType===qf);if(O.isInterleavedBufferAttribute){let qt=O.data,D=qt.stride,Ye=O.offset;if(qt.isInstancedInterleavedBuffer){for(let bt=0;bt<rt.locationSize;bt++)P(rt.location+bt,qt.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=qt.meshPerAttribute*qt.count)}else for(let bt=0;bt<rt.locationSize;bt++)w(rt.location+bt);e.bindBuffer(e.ARRAY_BUFFER,ht);for(let bt=0;bt<rt.locationSize;bt++)T(rt.location+bt,et/rt.locationSize,wt,Y,D*At,(Ye+et/rt.locationSize*bt)*At,Et)}else{if(O.isInstancedBufferAttribute){for(let qt=0;qt<rt.locationSize;qt++)P(rt.location+qt,O.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let qt=0;qt<rt.locationSize;qt++)w(rt.location+qt);e.bindBuffer(e.ARRAY_BUFFER,ht);for(let qt=0;qt<rt.locationSize;qt++)T(rt.location+qt,et/rt.locationSize,wt,Y,et*At,et/rt.locationSize*qt*At,Et)}}else if(Z!==void 0){let Y=Z[$];if(Y!==void 0)switch(Y.length){case 2:e.vertexAttrib2fv(rt.location,Y);break;case 3:e.vertexAttrib3fv(rt.location,Y);break;case 4:e.vertexAttrib4fv(rt.location,Y);break;default:e.vertexAttrib1fv(rt.location,Y)}}}}A()}function y(){q();for(let C in a){let U=a[C];for(let G in U){let L=U[G];for(let z in L)_(L[z].object),delete L[z];delete U[G]}delete a[C]}}function S(C){if(a[C.id]===void 0)return;let U=a[C.id];for(let G in U){let L=U[G];for(let z in L)_(L[z].object),delete L[z];delete U[G]}delete a[C.id]}function N(C){for(let U in a){let G=a[U];if(G[C.id]===void 0)continue;let L=G[C.id];for(let z in L)_(L[z].object),delete L[z];delete G[C.id]}}function q(){tt(),h=!0,l!==c&&(l=c,m(l.object))}function tt(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:q,resetDefaultState:tt,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:w,disableUnusedAttributes:A}}function Hx(e,t,n,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){e.drawArrays(r,h,u),n.update(u,r,1)}function c(h,u,d){if(d===0)return;let m,_;if(s)m=e,_="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[_](r,h,u,d),n.update(u,r,d)}function l(h,u,d){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<d;_++)this.render(h[_],u[_]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];n.update(_,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Gx(e,t,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext",a=n.precision!==void 0?n.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),p=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),f=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,w=o||t.has("OES_texture_float"),P=x&&w,A=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:E,vertexTextures:x,floatFragmentTextures:w,floatVertexTextures:P,maxSamples:A}}function Wx(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Oi,a=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,m){let _=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,f=e.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):l();else{let E=r?0:i,x=E*4,w=f.clippingState||null;c.value=w,w=h(_,d,x,m);for(let P=0;P!==x;++P)w[P]=n[P];f.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,m,_){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=c.value,_!==!0||p===null){let f=m+g*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<f)&&(p=new Float32Array(f));for(let x=0,w=m;x!==g;++x,w+=4)o.copy(u[x]).applyMatrix4(E,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function Xx(e){let t=new WeakMap;function n(o,a){return a===Il?o.mapping=Er:a===Ul&&(o.mapping=wr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Il||a===Ul)if(t.has(o)){let c=t.get(o).texture;return n(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wl(c.height/2);return l.fromEquirectangularTexture(e,o),t.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var uo=class extends Na{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},_r=4,Mf=[.125,.215,.35,.446,.526,.582],Is=20,Tl=new uo,bf=new Qt,Al=null,Rl=0,Cl=0,Ps=(1+Math.sqrt(5))/2,mr=1/Ps,Sf=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,Ps,mr),new B(0,Ps,-mr),new B(mr,0,Ps),new B(-mr,0,Ps),new B(Ps,mr,0),new B(-Ps,mr,0)],Ba=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Al,Rl,Cl),t.scissorTest=!1,va(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Er||t.mapping===wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:ao,format:ti,colorSpace:ei,depthBuffer:!1},s=Ef(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ef(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qx(r)),this._blurMaterial=Yx(r,t,n)}return s}_compileMaterial(t){let n=new On(this._lodPlanes[0],t);this._renderer.compile(n,Tl)}_sceneToCubeUV(t,n,i,s){let a=new Tn(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(bf),h.toneMapping=is,h.autoClear=!1;let m=new Ia({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),_=new On(new ho,m),g=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(bf),g=!0);for(let f=0;f<6;f++){let E=f%3;E===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):E===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let x=this._cubeSize;va(s,E*x,f>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Er||t.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new On(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;va(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,Tl)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Sf[(s-1)%Sf.length];this._blur(t,s-1,s,r,o)}n.autoClear=i}_blur(t,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new On(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Is-1),g=r/_,p=isFinite(r)?1+Math.floor(h*g):Is;p>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Is}`);let f=[],E=0;for(let T=0;T<Is;++T){let X=T/g,y=Math.exp(-X*X/2);f.push(y),T===0?E+=y:T<p&&(E+=2*y)}for(let T=0;T<f.length;T++)f[T]=f[T]/E;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-i;let w=this._sizeLods[s],P=3*w*(s>x-_r?s-x+_r:0),A=4*(this._cubeSize-w);va(n,P,A,3*w,2*w),c.setRenderTarget(n),c.render(u,Tl)}};function qx(e){let t=[],n=[],i=[],s=e,r=e-_r+1+Mf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let c=1/a;o>e-_r?c=Mf[o-e+_r-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,_=6,g=3,p=2,f=1,E=new Float32Array(g*_*m),x=new Float32Array(p*_*m),w=new Float32Array(f*_*m);for(let A=0;A<m;A++){let T=A%3*2/3-1,X=A>2?0:-1,y=[T,X,0,T+2/3,X,0,T+2/3,X+1,0,T,X,0,T+2/3,X+1,0,T,X+1,0];E.set(y,g*_*A),x.set(d,p*_*A);let S=[A,A,A,A,A,A];w.set(S,f*_*A)}let P=new ii;P.setAttribute("position",new Xe(E,g)),P.setAttribute("uv",new Xe(x,p)),P.setAttribute("faceIndex",new Xe(w,f)),t.push(P),s>_r&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Ef(e,t,n){let i=new zi(e,t,n);return i.texture.mapping=Wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function va(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Yx(e,t,n){let i=new Float32Array(Is),s=new B(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gh(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function wf(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Tf(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function gh(){return`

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
	`}function Zx(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Il||c===Ul,h=c===Er||c===wr;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return n===null&&(n=new Ba(e)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){n===null&&(n=new Ba(e));let d=l?n.fromEquirectangular(a):n.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function $x(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let s=n(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jx(e,t,n,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);for(let _ in d.morphAttributes){let g=d.morphAttributes[_];for(let p=0,f=g.length;p<f;p++)t.remove(g[p])}d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function c(u){let d=u.attributes;for(let _ in d)t.update(d[_],e.ARRAY_BUFFER);let m=u.morphAttributes;for(let _ in m){let g=m[_];for(let p=0,f=g.length;p<f;p++)t.update(g[p],e.ARRAY_BUFFER)}}function l(u){let d=[],m=u.index,_=u.attributes.position,g=0;if(m!==null){let E=m.array;g=m.version;for(let x=0,w=E.length;x<w;x+=3){let P=E[x+0],A=E[x+1],T=E[x+2];d.push(P,A,A,T,T,P)}}else if(_!==void 0){let E=_.array;g=_.version;for(let x=0,w=E.length/3-1;x<w;x+=3){let P=x+0,A=x+1,T=x+2;d.push(P,A,A,T,T,P)}}else return;let p=new(ep(d)?Da:Ua)(d,1);p.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Kx(e,t,n,i){let s=i.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,_){e.drawElements(r,_,a,m*c),n.update(_,r,1)}function u(m,_,g){if(g===0)return;let p,f;if(s)p=e,f="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,_,a,m*c,g),n.update(_,r,g)}function d(m,_,g){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<g;f++)this.render(m[f]/c,_[f]);else{p.multiDrawElementsWEBGL(r,_,0,a,m,0,g);let f=0;for(let E=0;E<g;E++)f+=_[E];n.update(f,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function jx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Qx(e,t){return e[0]-t[0]}function ty(e,t){return Math.abs(t[1])-Math.abs(e[1])}function ey(e,t,n){let i={},s=new Float32Array(8),r=new WeakMap,o=new ie,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=m!==void 0?m.length:0,g=r.get(h);if(g===void 0||g.count!==_){let C=function(){q.dispose(),r.delete(h),h.removeEventListener("dispose",C)};g!==void 0&&g.texture.dispose();let E=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],X=0;E===!0&&(X=1),x===!0&&(X=2),w===!0&&(X=3);let y=h.attributes.position.count*X,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let N=new Float32Array(y*S*4*_),q=new Ca(N,y,S,_);q.type=es,q.needsUpdate=!0;let tt=X*4;for(let U=0;U<_;U++){let G=P[U],L=A[U],z=T[U],W=y*S*4*U;for(let Z=0;Z<G.count;Z++){let $=Z*tt;E===!0&&(o.fromBufferAttribute(G,Z),N[W+$+0]=o.x,N[W+$+1]=o.y,N[W+$+2]=o.z,N[W+$+3]=0),x===!0&&(o.fromBufferAttribute(L,Z),N[W+$+4]=o.x,N[W+$+5]=o.y,N[W+$+6]=o.z,N[W+$+7]=0),w===!0&&(o.fromBufferAttribute(z,Z),N[W+$+8]=o.x,N[W+$+9]=o.y,N[W+$+10]=o.z,N[W+$+11]=z.itemSize===4?o.w:1)}}g={count:_,texture:q,size:new Zt(y,S)},r.set(h,g),h.addEventListener("dispose",C)}let p=0;for(let E=0;E<d.length;E++)p+=d[E];let f=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(e,"morphTargetBaseInfluence",f),u.getUniforms().setValue(e,"morphTargetInfluences",d),u.getUniforms().setValue(e,"morphTargetsTexture",g.texture,n),u.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}else{let m=d===void 0?0:d.length,_=i[h.id];if(_===void 0||_.length!==m){_=[];for(let x=0;x<m;x++)_[x]=[x,0];i[h.id]=_}for(let x=0;x<m;x++){let w=_[x];w[0]=x,w[1]=d[x]}_.sort(ty);for(let x=0;x<8;x++)x<m&&_[x][1]?(a[x][0]=_[x][0],a[x][1]=_[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Qx);let g=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let x=0;x<8;x++){let w=a[x],P=w[0],A=w[1];P!==Number.MAX_SAFE_INTEGER&&A?(g&&h.getAttribute("morphTarget"+x)!==g[P]&&h.setAttribute("morphTarget"+x,g[P]),p&&h.getAttribute("morphNormal"+x)!==p[P]&&h.setAttribute("morphNormal"+x,p[P]),s[x]=A,f+=A):(g&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let E=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(e,"morphTargetBaseInfluence",E),u.getUniforms().setValue(e,"morphTargetInfluences",s)}}return{update:c}}function ny(e,t,n,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:o}}var ka=class extends Bn{constructor(t,n,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:Ds,h!==Ds&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ds&&(i=ts),i===void 0&&h===Tr&&(i=Us),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},rp=new Bn,op=new ka(1,1);op.compareFunction=tp;var ap=new Ca,cp=new Vl,lp=new Fa,Af=[],Rf=[],Cf=new Float32Array(16),Pf=new Float32Array(9),Lf=new Float32Array(4);function Pr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Af[s];if(r===void 0&&(r=new Float32Array(s),Af[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Oe(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Be(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function qa(e,t){let n=Rf[t];n===void 0&&(n=new Int32Array(t),Rf[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function iy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oe(n,t))return;e.uniform2fv(this.addr,t),Be(n,t)}}function ry(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Oe(n,t))return;e.uniform3fv(this.addr,t),Be(n,t)}}function oy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oe(n,t))return;e.uniform4fv(this.addr,t),Be(n,t)}}function ay(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Oe(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Be(n,t)}else{if(Oe(n,i))return;Lf.set(i),e.uniformMatrix2fv(this.addr,!1,Lf),Be(n,i)}}function cy(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Oe(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Be(n,t)}else{if(Oe(n,i))return;Pf.set(i),e.uniformMatrix3fv(this.addr,!1,Pf),Be(n,i)}}function ly(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Oe(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Be(n,t)}else{if(Oe(n,i))return;Cf.set(i),e.uniformMatrix4fv(this.addr,!1,Cf),Be(n,i)}}function hy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function uy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oe(n,t))return;e.uniform2iv(this.addr,t),Be(n,t)}}function dy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oe(n,t))return;e.uniform3iv(this.addr,t),Be(n,t)}}function fy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oe(n,t))return;e.uniform4iv(this.addr,t),Be(n,t)}}function py(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function my(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oe(n,t))return;e.uniform2uiv(this.addr,t),Be(n,t)}}function gy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oe(n,t))return;e.uniform3uiv(this.addr,t),Be(n,t)}}function _y(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oe(n,t))return;e.uniform4uiv(this.addr,t),Be(n,t)}}function vy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r=this.type===e.SAMPLER_2D_SHADOW?op:rp;n.setTexture2D(t||r,s)}function xy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||cp,s)}function yy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||lp,s)}function My(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||ap,s)}function by(e){switch(e){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return oy;case 35674:return ay;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return My}}function Sy(e,t){e.uniform1fv(this.addr,t)}function Ey(e,t){let n=Pr(t,this.size,2);e.uniform2fv(this.addr,n)}function wy(e,t){let n=Pr(t,this.size,3);e.uniform3fv(this.addr,n)}function Ty(e,t){let n=Pr(t,this.size,4);e.uniform4fv(this.addr,n)}function Ay(e,t){let n=Pr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ry(e,t){let n=Pr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cy(e,t){let n=Pr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Py(e,t){e.uniform1iv(this.addr,t)}function Ly(e,t){e.uniform2iv(this.addr,t)}function Iy(e,t){e.uniform3iv(this.addr,t)}function Uy(e,t){e.uniform4iv(this.addr,t)}function Dy(e,t){e.uniform1uiv(this.addr,t)}function Ny(e,t){e.uniform2uiv(this.addr,t)}function Fy(e,t){e.uniform3uiv(this.addr,t)}function Oy(e,t){e.uniform4uiv(this.addr,t)}function By(e,t,n){let i=this.cache,s=t.length,r=qa(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||rp,r[o])}function ky(e,t,n){let i=this.cache,s=t.length,r=qa(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||cp,r[o])}function zy(e,t,n){let i=this.cache,s=t.length,r=qa(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||lp,r[o])}function Vy(e,t,n){let i=this.cache,s=t.length,r=qa(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||ap,r[o])}function Hy(e){switch(e){case 5126:return Sy;case 35664:return Ey;case 35665:return wy;case 35666:return Ty;case 35674:return Ay;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Py;case 35667:case 35671:return Ly;case 35668:case 35672:return Iy;case 35669:case 35673:return Uy;case 5125:return Dy;case 36294:return Ny;case 36295:return Fy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return Vy}}var ql=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=by(n.type)}},Yl=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Hy(n.type)}},Zl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function If(e,t){e.seq.push(t),e.map[t.id]=t}function Gy(e,t,n){let i=e.name,s=i.length;for(Pl.lastIndex=0;;){let r=Pl.exec(i),o=Pl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){If(n,l===void 0?new ql(a,e,t):new Yl(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new Zl(a),If(n,u)),n=u}}}var br=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);Gy(r,o,this)}}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function Uf(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Wy=37297,Xy=0;function qy(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function Yy(e){let t=ne.getPrimaries(ne.workingColorSpace),n=ne.getPrimaries(e),i;switch(t===n?i="":t===wa&&n===Ea?i="LinearDisplayP3ToLinearSRGB":t===Ea&&n===wa&&(i="LinearSRGBToLinearDisplayP3"),e){case ei:case Xa:return[i,"LinearTransferOETF"];case Ze:case mh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[i,"LinearTransferOETF"]}}function Df(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+qy(e.getShaderSource(t),o)}else return s}function Zy(e,t){let n=Yy(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function $y(e,t){let n;switch(t){case d1:n="Linear";break;case f1:n="Reinhard";break;case p1:n="OptimizedCineon";break;case m1:n="ACESFilmic";break;case _1:n="AgX";break;case g1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Jy(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vr).join(`
`)}function Ky(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vr).join(`
`)}function jy(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Qy(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function vr(e){return e!==""}function Nf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ff(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t2=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(e){return e.replace(t2,n2)}var e2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function n2(e,t){let n=Ht[t];if(n===void 0){let i=e2.get(t);if(i!==void 0)n=Ht[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return $l(n)}var i2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(e){return e.replace(i2,s2)}function s2(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(e){let t="precision "+e.precision+` float;
precision `+e.precision+" int;";return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function r2(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Gf?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Hg?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function o2(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Er:case wr:t="ENVMAP_TYPE_CUBE";break;case Wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function a2(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===wr&&(t="ENVMAP_MODE_REFRACTION"),t}function c2(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Wf:t="ENVMAP_BLENDING_MULTIPLY";break;case h1:t="ENVMAP_BLENDING_MIX";break;case u1:t="ENVMAP_BLENDING_ADD";break}return t}function l2(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function h2(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,c=r2(n),l=o2(n),h=a2(n),u=c2(n),d=l2(n),m=n.isWebGL2?"":Jy(n),_=Ky(n),g=jy(r),p=s.createProgram(),f,E,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(vr).join(`
`),f.length>0&&(f+=`
`),E=[m,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(vr).join(`
`),E.length>0&&(E+=`
`)):(f=[Bf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),E=[m,Bf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==is?"#define TONE_MAPPING":"",n.toneMapping!==is?Ht.tonemapping_pars_fragment:"",n.toneMapping!==is?$y("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Zy("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(vr).join(`
`)),o=$l(o),o=Nf(o,n),o=Ff(o,n),a=$l(a),a=Nf(a,n),a=Ff(a,n),o=Of(o),a=Of(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,E=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let w=x+f+o,P=x+E+a,A=Uf(s,s.VERTEX_SHADER,w),T=Uf(s,s.FRAGMENT_SHADER,P);s.attachShader(p,A),s.attachShader(p,T),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function X(q){if(e.debug.checkShaderErrors){let tt=s.getProgramInfoLog(p).trim(),C=s.getShaderInfoLog(A).trim(),U=s.getShaderInfoLog(T).trim(),G=!0,L=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,p,A,T);else{let z=Df(s,A,"vertex"),W=Df(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+tt+`
`+z+`
`+W)}else tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",tt):(C===""||U==="")&&(L=!1);L&&(q.diagnostics={runnable:G,programLog:tt,vertexShader:{log:C,prefix:f},fragmentShader:{log:U,prefix:E}})}s.deleteShader(A),s.deleteShader(T),y=new br(s,p),S=Qy(s,p)}let y;this.getUniforms=function(){return y===void 0&&X(this),y};let S;this.getAttributes=function(){return S===void 0&&X(this),S};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,Wy)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Xy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=T,this}var u2=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Kl(t),n.set(t,i)),i}},Kl=class{constructor(t){this.id=u2++,this.code=t,this.usedTimes=0}};function d2(e,t,n,i,s,r,o){let a=new La,c=new Jl,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return y===0?"uv":`uv${y}`}function p(y,S,N,q,tt){let C=q.fog,U=tt.geometry,G=y.isMeshStandardMaterial?q.environment:null,L=(y.isMeshStandardMaterial?n:t).get(y.envMap||G),z=L&&L.mapping===Wa?L.image.height:null,W=_[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,$=Z!==void 0?Z.length:0,rt=0;U.morphAttributes.position!==void 0&&(rt=1),U.morphAttributes.normal!==void 0&&(rt=2),U.morphAttributes.color!==void 0&&(rt=3);let O,Y,et,pt;if(W){let rn=mi[W];O=rn.vertexShader,Y=rn.fragmentShader}else O=y.vertexShader,Y=y.fragmentShader,c.update(y),et=c.getVertexShaderID(y),pt=c.getFragmentShaderID(y);let ht=e.getRenderTarget(),wt=tt.isInstancedMesh===!0,At=tt.isBatchedMesh===!0,Et=!!y.map,qt=!!y.matcap,D=!!L,Ye=!!y.aoMap,bt=!!y.lightMap,Ut=!!y.bumpMap,ct=!!y.normalMap,ee=!!y.displacementMap,Bt=!!y.emissiveMap,b=!!y.metalnessMap,v=!!y.roughnessMap,F=y.anisotropy>0,j=y.clearcoat>0,J=y.iridescence>0,Q=y.sheen>0,_t=y.transmission>0,st=F&&!!y.anisotropyMap,dt=j&&!!y.clearcoatMap,St=j&&!!y.clearcoatNormalMap,Nt=j&&!!y.clearcoatRoughnessMap,K=J&&!!y.iridescenceMap,Ct=J&&!!y.iridescenceThicknessMap,Vt=Q&&!!y.sheenColorMap,Pt=Q&&!!y.sheenRoughnessMap,Mt=!!y.specularMap,ft=!!y.specularColorMap,Dt=!!y.specularIntensityMap,Xt=_t&&!!y.transmissionMap,ge=_t&&!!y.thicknessMap,kt=!!y.gradientMap,nt=!!y.alphaMap,R=y.alphaTest>0,ot=!!y.alphaHash,at=!!y.extensions,Lt=!!U.attributes.uv1,Tt=!!U.attributes.uv2,ae=!!U.attributes.uv3,ce=is;return y.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ce=e.toneMapping),{isWebGL2:h,shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:O,fragmentShader:Y,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:pt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:At,instancing:wt,instancingColor:wt&&tt.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ht===null?e.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ei,map:Et,matcap:qt,envMap:D,envMapMode:D&&L.mapping,envMapCubeUVHeight:z,aoMap:Ye,lightMap:bt,bumpMap:Ut,normalMap:ct,displacementMap:d&&ee,emissiveMap:Bt,normalMapObjectSpace:ct&&y.normalMapType===P1,normalMapTangentSpace:ct&&y.normalMapType===C1,metalnessMap:b,roughnessMap:v,anisotropy:F,anisotropyMap:st,clearcoat:j,clearcoatMap:dt,clearcoatNormalMap:St,clearcoatRoughnessMap:Nt,iridescence:J,iridescenceMap:K,iridescenceThicknessMap:Ct,sheen:Q,sheenColorMap:Vt,sheenRoughnessMap:Pt,specularMap:Mt,specularColorMap:ft,specularIntensityMap:Dt,transmission:_t,transmissionMap:Xt,thicknessMap:ge,gradientMap:kt,opaque:y.transparent===!1&&y.blending===yr,alphaMap:nt,alphaTest:R,alphaHash:ot,combine:y.combine,mapUv:Et&&g(y.map.channel),aoMapUv:Ye&&g(y.aoMap.channel),lightMapUv:bt&&g(y.lightMap.channel),bumpMapUv:Ut&&g(y.bumpMap.channel),normalMapUv:ct&&g(y.normalMap.channel),displacementMapUv:ee&&g(y.displacementMap.channel),emissiveMapUv:Bt&&g(y.emissiveMap.channel),metalnessMapUv:b&&g(y.metalnessMap.channel),roughnessMapUv:v&&g(y.roughnessMap.channel),anisotropyMapUv:st&&g(y.anisotropyMap.channel),clearcoatMapUv:dt&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:St&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(y.sheenRoughnessMap.channel),specularMapUv:Mt&&g(y.specularMap.channel),specularColorMapUv:ft&&g(y.specularColorMap.channel),specularIntensityMapUv:Dt&&g(y.specularIntensityMap.channel),transmissionMapUv:Xt&&g(y.transmissionMap.channel),thicknessMapUv:ge&&g(y.thicknessMap.channel),alphaMapUv:nt&&g(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ct||F),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Lt,vertexUv2s:Tt,vertexUv3s:ae,pointsUvs:tt.isPoints===!0&&!!U.attributes.uv&&(Et||nt),fog:!!C,useFog:y.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:tt.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:rt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:ce,useLegacyLights:e._useLegacyLights,decodeVideoTexture:Et&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===jn,flipSided:y.side===gn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:at&&y.extensions.derivatives===!0,extensionFragDepth:at&&y.extensions.fragDepth===!0,extensionDrawBuffers:at&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:at&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:at&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function f(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)S.push(N),S.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(E(S,y),x(S,y),S.push(e.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function E(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function w(y){let S=_[y.type],N;if(S){let q=mi[S];N=e_.clone(q.uniforms)}else N=y.uniforms;return N}function P(y,S){let N;for(let q=0,tt=l.length;q<tt;q++){let C=l[q];if(C.cacheKey===S){N=C,++N.usedTimes;break}}return N===void 0&&(N=new h2(e,S,y,r),l.push(N)),N}function A(y){if(--y.usedTimes===0){let S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),y.destroy()}}function T(y){c.remove(y)}function X(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:w,acquireProgram:P,releaseProgram:A,releaseShaderCache:T,programs:l,dispose:X}}function f2(){let e=new WeakMap;function t(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function n(r){e.delete(r)}function i(r,o,a){e.get(r)[o]=a}function s(){e=new WeakMap}return{get:t,remove:n,update:i,dispose:s}}function p2(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function kf(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function zf(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,d,m,_,g,p){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=g,f.group=p),t++,f}function a(u,d,m,_,g,p){let f=o(u,d,m,_,g,p);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):n.push(f)}function c(u,d,m,_,g,p){let f=o(u,d,m,_,g,p);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):n.unshift(f)}function l(u,d){n.length>1&&n.sort(u||p2),i.length>1&&i.sort(d||kf),s.length>1&&s.sort(d||kf)}function h(){for(let u=t,d=e.length;u<d;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function m2(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new zf,e.set(i,[o])):s>=r.length?(o=new zf,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function g2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new B,color:new Qt};break;case"SpotLight":n={position:new B,direction:new B,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":n={color:new Qt,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=n,n}}}function _2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var v2=0;function x2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function y2(e,t){let n=new g2,i=_2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new B);let r=new B,o=new Qe,a=new Qe;function c(h,u){let d=0,m=0,_=0;for(let q=0;q<9;q++)s.probe[q].set(0,0,0);let g=0,p=0,f=0,E=0,x=0,w=0,P=0,A=0,T=0,X=0,y=0;h.sort(x2);let S=u===!0?Math.PI:1;for(let q=0,tt=h.length;q<tt;q++){let C=h[q],U=C.color,G=C.intensity,L=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=U.r*G*S,m+=U.g*G*S,_+=U.b*G*S;else if(C.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(C.sh.coefficients[W],G);y++}else if(C.isDirectionalLight){let W=n.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity*S),C.castShadow){let Z=C.shadow,$=i.get(C);$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,s.directionalShadow[g]=$,s.directionalShadowMap[g]=z,s.directionalShadowMatrix[g]=C.shadow.matrix,w++}s.directional[g]=W,g++}else if(C.isSpotLight){let W=n.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(U).multiplyScalar(G*S),W.distance=L,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,s.spot[f]=W;let Z=C.shadow;if(C.map&&(s.spotLightMap[T]=C.map,T++,Z.updateMatrices(C),C.castShadow&&X++),s.spotLightMatrix[f]=Z.matrix,C.castShadow){let $=i.get(C);$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,s.spotShadow[f]=$,s.spotShadowMap[f]=z,A++}f++}else if(C.isRectAreaLight){let W=n.get(C);W.color.copy(U).multiplyScalar(G),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),s.rectArea[E]=W,E++}else if(C.isPointLight){let W=n.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity*S),W.distance=C.distance,W.decay=C.decay,C.castShadow){let Z=C.shadow,$=i.get(C);$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,s.pointShadow[p]=$,s.pointShadowMap[p]=z,s.pointShadowMatrix[p]=C.shadow.matrix,P++}s.point[p]=W,p++}else if(C.isHemisphereLight){let W=n.get(C);W.skyColor.copy(C.color).multiplyScalar(G*S),W.groundColor.copy(C.groundColor).multiplyScalar(G*S),s.hemi[x]=W,x++}}E>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=it.LTC_FLOAT_1,s.rectAreaLTC2=it.LTC_FLOAT_2):(s.rectAreaLTC1=it.LTC_HALF_1,s.rectAreaLTC2=it.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=it.LTC_FLOAT_1,s.rectAreaLTC2=it.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=it.LTC_HALF_1,s.rectAreaLTC2=it.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=m,s.ambient[2]=_;let N=s.hash;(N.directionalLength!==g||N.pointLength!==p||N.spotLength!==f||N.rectAreaLength!==E||N.hemiLength!==x||N.numDirectionalShadows!==w||N.numPointShadows!==P||N.numSpotShadows!==A||N.numSpotMaps!==T||N.numLightProbes!==y)&&(s.directional.length=g,s.spot.length=f,s.rectArea.length=E,s.point.length=p,s.hemi.length=x,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=A+T-X,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=X,s.numLightProbes=y,N.directionalLength=g,N.pointLength=p,N.spotLength=f,N.rectAreaLength=E,N.hemiLength=x,N.numDirectionalShadows=w,N.numPointShadows=P,N.numSpotShadows=A,N.numSpotMaps=T,N.numLightProbes=y,s.version=v2++)}function l(h,u){let d=0,m=0,_=0,g=0,p=0,f=u.matrixWorldInverse;for(let E=0,x=h.length;E<x;E++){let w=h[E];if(w.isDirectionalLight){let P=s.directional[d];P.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(f),d++}else if(w.isSpotLight){let P=s.spot[_];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(f),_++}else if(w.isRectAreaLight){let P=s.rectArea[g];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(f),a.identity(),o.copy(w.matrixWorld),o.premultiply(f),a.extractRotation(o),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let P=s.point[m];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(f),m++}else if(w.isHemisphereLight){let P=s.hemi[p];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(f),p++}}}return{setup:c,setupView:l,state:s}}function Vf(e,t){let n=new y2(e,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function c(u){n.setup(i,u)}function l(u){n.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:n},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function M2(e,t){let n=new WeakMap;function i(r,o=0){let a=n.get(r),c;return a===void 0?(c=new Vf(e,t),n.set(r,[c])):o>=a.length?(c=new Vf(e,t),a.push(c)):c=a[o],c}function s(){n=new WeakMap}return{get:i,dispose:s}}var jl=class extends Ar{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ql=class extends Ar{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},b2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S2=`uniform sampler2D shadow_pass;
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
}`;function E2(e,t,n){let i=new Oa,s=new Zt,r=new Zt,o=new ie,a=new jl({depthPacking:R1}),c=new Ql,l={},h=n.maxTextureSize,u={[os]:gn,[gn]:os,[jn]:jn},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:b2,fragmentShader:S2}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new ii;_.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new On(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gf;let f=this.type;this.render=function(A,T,X){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let y=e.getRenderTarget(),S=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),q=e.state;q.setBlending(ns),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let tt=f!==Fi&&this.type===Fi,C=f===Fi&&this.type!==Fi;for(let U=0,G=A.length;U<G;U++){let L=A[U],z=L.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let W=z.getFrameExtents();if(s.multiply(W),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,z.mapSize.y=r.y)),z.map===null||tt===!0||C===!0){let $=this.type!==Fi?{minFilter:ln,magFilter:ln}:{};z.map!==null&&z.map.dispose(),z.map=new zi(s.x,s.y,$),z.map.texture.name=L.name+".shadowMap",z.camera.updateProjectionMatrix()}e.setRenderTarget(z.map),e.clear();let Z=z.getViewportCount();for(let $=0;$<Z;$++){let rt=z.getViewport($);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),q.viewport(o),z.updateMatrices(L,$),i=z.getFrustum(),w(T,X,z.camera,L,this.type)}z.isPointLightShadow!==!0&&this.type===Fi&&E(z,X),z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(y,S,N)};function E(A,T){let X=t.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(T,null,X,d,g,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(T,null,X,m,g,null)}function x(A,T,X,y){let S=null,N=X.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)S=N;else if(S=X.isPointLight===!0?c:a,e.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let q=S.uuid,tt=T.uuid,C=l[q];C===void 0&&(C={},l[q]=C);let U=C[tt];U===void 0&&(U=S.clone(),C[tt]=U,T.addEventListener("dispose",P)),S=U}if(S.visible=T.visible,S.wireframe=T.wireframe,y===Fi?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,X.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let q=e.properties.get(S);q.light=X}return S}function w(A,T,X,y,S){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Fi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld);let tt=t.update(A),C=A.material;if(Array.isArray(C)){let U=tt.groups;for(let G=0,L=U.length;G<L;G++){let z=U[G],W=C[z.materialIndex];if(W&&W.visible){let Z=x(A,W,y,S);A.onBeforeShadow(e,A,T,X,tt,Z,z),e.renderBufferDirect(X,null,tt,Z,A,z),A.onAfterShadow(e,A,T,X,tt,Z,z)}}}else if(C.visible){let U=x(A,C,y,S);A.onBeforeShadow(e,A,T,X,tt,U,null),e.renderBufferDirect(X,null,tt,U,A,null),A.onAfterShadow(e,A,T,X,tt,U,null)}}let q=A.children;for(let tt=0,C=q.length;tt<C;tt++)w(q[tt],T,X,y,S)}function P(A){A.target.removeEventListener("dispose",P);for(let X in l){let y=l[X],S=A.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}function w2(e,t,n){let i=n.isWebGL2;function s(){let R=!1,ot=new ie,at=null,Lt=new ie(0,0,0,0);return{setMask:function(Tt){at!==Tt&&!R&&(e.colorMask(Tt,Tt,Tt,Tt),at=Tt)},setLocked:function(Tt){R=Tt},setClear:function(Tt,ae,ce,He,rn){rn===!0&&(Tt*=He,ae*=He,ce*=He),ot.set(Tt,ae,ce,He),Lt.equals(ot)===!1&&(e.clearColor(Tt,ae,ce,He),Lt.copy(ot))},reset:function(){R=!1,at=null,Lt.set(-1,0,0,0)}}}function r(){let R=!1,ot=null,at=null,Lt=null;return{setTest:function(Tt){Tt?At(e.DEPTH_TEST):Et(e.DEPTH_TEST)},setMask:function(Tt){ot!==Tt&&!R&&(e.depthMask(Tt),ot=Tt)},setFunc:function(Tt){if(at!==Tt){switch(Tt){case i1:e.depthFunc(e.NEVER);break;case s1:e.depthFunc(e.ALWAYS);break;case r1:e.depthFunc(e.LESS);break;case ya:e.depthFunc(e.LEQUAL);break;case o1:e.depthFunc(e.EQUAL);break;case a1:e.depthFunc(e.GEQUAL);break;case c1:e.depthFunc(e.GREATER);break;case l1:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}at=Tt}},setLocked:function(Tt){R=Tt},setClear:function(Tt){Lt!==Tt&&(e.clearDepth(Tt),Lt=Tt)},reset:function(){R=!1,ot=null,at=null,Lt=null}}}function o(){let R=!1,ot=null,at=null,Lt=null,Tt=null,ae=null,ce=null,He=null,rn=null;return{setTest:function(le){R||(le?At(e.STENCIL_TEST):Et(e.STENCIL_TEST))},setMask:function(le){ot!==le&&!R&&(e.stencilMask(le),ot=le)},setFunc:function(le,on,pi){(at!==le||Lt!==on||Tt!==pi)&&(e.stencilFunc(le,on,pi),at=le,Lt=on,Tt=pi)},setOp:function(le,on,pi){(ae!==le||ce!==on||He!==pi)&&(e.stencilOp(le,on,pi),ae=le,ce=on,He=pi)},setLocked:function(le){R=le},setClear:function(le){rn!==le&&(e.clearStencil(le),rn=le)},reset:function(){R=!1,ot=null,at=null,Lt=null,Tt=null,ae=null,ce=null,He=null,rn=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,d={},m={},_=new WeakMap,g=[],p=null,f=!1,E=null,x=null,w=null,P=null,A=null,T=null,X=null,y=new Qt(0,0,0),S=0,N=!1,q=null,tt=null,C=null,U=null,G=null,L=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,W=0,Z=e.getParameter(e.VERSION);Z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=W>=1):Z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=W>=2);let $=null,rt={},O=e.getParameter(e.SCISSOR_BOX),Y=e.getParameter(e.VIEWPORT),et=new ie().fromArray(O),pt=new ie().fromArray(Y);function ht(R,ot,at,Lt){let Tt=new Uint8Array(4),ae=e.createTexture();e.bindTexture(R,ae),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ce=0;ce<at;ce++)i&&(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)?e.texImage3D(ot,0,e.RGBA,1,1,Lt,0,e.RGBA,e.UNSIGNED_BYTE,Tt):e.texImage2D(ot+ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Tt);return ae}let wt={};wt[e.TEXTURE_2D]=ht(e.TEXTURE_2D,e.TEXTURE_2D,1),wt[e.TEXTURE_CUBE_MAP]=ht(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(wt[e.TEXTURE_2D_ARRAY]=ht(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),wt[e.TEXTURE_3D]=ht(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),At(e.DEPTH_TEST),c.setFunc(ya),Bt(!1),b(yd),At(e.CULL_FACE),ct(ns);function At(R){d[R]!==!0&&(e.enable(R),d[R]=!0)}function Et(R){d[R]!==!1&&(e.disable(R),d[R]=!1)}function qt(R,ot){return m[R]!==ot?(e.bindFramebuffer(R,ot),m[R]=ot,i&&(R===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=ot),R===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=ot)),!0):!1}function D(R,ot){let at=g,Lt=!1;if(R)if(at=_.get(ot),at===void 0&&(at=[],_.set(ot,at)),R.isWebGLMultipleRenderTargets){let Tt=R.texture;if(at.length!==Tt.length||at[0]!==e.COLOR_ATTACHMENT0){for(let ae=0,ce=Tt.length;ae<ce;ae++)at[ae]=e.COLOR_ATTACHMENT0+ae;at.length=Tt.length,Lt=!0}}else at[0]!==e.COLOR_ATTACHMENT0&&(at[0]=e.COLOR_ATTACHMENT0,Lt=!0);else at[0]!==e.BACK&&(at[0]=e.BACK,Lt=!0);Lt&&(n.isWebGL2?e.drawBuffers(at):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(at))}function Ye(R){return p!==R?(e.useProgram(R),p=R,!0):!1}let bt={[Ls]:e.FUNC_ADD,[Gg]:e.FUNC_SUBTRACT,[Wg]:e.FUNC_REVERSE_SUBTRACT};if(i)bt[Ed]=e.MIN,bt[wd]=e.MAX;else{let R=t.get("EXT_blend_minmax");R!==null&&(bt[Ed]=R.MIN_EXT,bt[wd]=R.MAX_EXT)}let Ut={[Xg]:e.ZERO,[Ga]:e.ONE,[qg]:e.SRC_COLOR,[Ll]:e.SRC_ALPHA,[jg]:e.SRC_ALPHA_SATURATE,[Jg]:e.DST_COLOR,[Zg]:e.DST_ALPHA,[Yg]:e.ONE_MINUS_SRC_COLOR,[Sr]:e.ONE_MINUS_SRC_ALPHA,[Kg]:e.ONE_MINUS_DST_COLOR,[$g]:e.ONE_MINUS_DST_ALPHA,[Qg]:e.CONSTANT_COLOR,[t1]:e.ONE_MINUS_CONSTANT_COLOR,[e1]:e.CONSTANT_ALPHA,[n1]:e.ONE_MINUS_CONSTANT_ALPHA};function ct(R,ot,at,Lt,Tt,ae,ce,He,rn,le){if(R===ns){f===!0&&(Et(e.BLEND),f=!1);return}if(f===!1&&(At(e.BLEND),f=!0),R!==fh){if(R!==E||le!==N){if((x!==Ls||A!==Ls)&&(e.blendEquation(e.FUNC_ADD),x=Ls,A=Ls),le)switch(R){case yr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Md:e.blendFunc(e.ONE,e.ONE);break;case bd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Sd:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case yr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Md:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case bd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Sd:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}w=null,P=null,T=null,X=null,y.set(0,0,0),S=0,E=R,N=le}return}Tt=Tt||ot,ae=ae||at,ce=ce||Lt,(ot!==x||Tt!==A)&&(e.blendEquationSeparate(bt[ot],bt[Tt]),x=ot,A=Tt),(at!==w||Lt!==P||ae!==T||ce!==X)&&(e.blendFuncSeparate(Ut[at],Ut[Lt],Ut[ae],Ut[ce]),w=at,P=Lt,T=ae,X=ce),(He.equals(y)===!1||rn!==S)&&(e.blendColor(He.r,He.g,He.b,rn),y.copy(He),S=rn),E=R,N=!1}function ee(R,ot){R.side===jn?Et(e.CULL_FACE):At(e.CULL_FACE);let at=R.side===gn;ot&&(at=!at),Bt(at),R.blending===yr&&R.transparent===!1?ct(ns):ct(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),c.setFunc(R.depthFunc),c.setTest(R.depthTest),c.setMask(R.depthWrite),a.setMask(R.colorWrite);let Lt=R.stencilWrite;l.setTest(Lt),Lt&&(l.setMask(R.stencilWriteMask),l.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),l.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),F(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?At(e.SAMPLE_ALPHA_TO_COVERAGE):Et(e.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(R){q!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),q=R)}function b(R){R!==zg?(At(e.CULL_FACE),R!==tt&&(R===yd?e.cullFace(e.BACK):R===Vg?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Et(e.CULL_FACE),tt=R}function v(R){R!==C&&(z&&e.lineWidth(R),C=R)}function F(R,ot,at){R?(At(e.POLYGON_OFFSET_FILL),(U!==ot||G!==at)&&(e.polygonOffset(ot,at),U=ot,G=at)):Et(e.POLYGON_OFFSET_FILL)}function j(R){R?At(e.SCISSOR_TEST):Et(e.SCISSOR_TEST)}function J(R){R===void 0&&(R=e.TEXTURE0+L-1),$!==R&&(e.activeTexture(R),$=R)}function Q(R,ot,at){at===void 0&&($===null?at=e.TEXTURE0+L-1:at=$);let Lt=rt[at];Lt===void 0&&(Lt={type:void 0,texture:void 0},rt[at]=Lt),(Lt.type!==R||Lt.texture!==ot)&&($!==at&&(e.activeTexture(at),$=at),e.bindTexture(R,ot||wt[R]),Lt.type=R,Lt.texture=ot)}function _t(){let R=rt[$];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function st(){try{e.compressedTexImage2D.apply(e,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function dt(){try{e.compressedTexImage3D.apply(e,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function St(){try{e.texSubImage2D.apply(e,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Nt(){try{e.texSubImage3D.apply(e,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function K(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ct(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Vt(){try{e.texStorage2D.apply(e,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Pt(){try{e.texStorage3D.apply(e,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Mt(){try{e.texImage2D.apply(e,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ft(){try{e.texImage3D.apply(e,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Dt(R){et.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),et.copy(R))}function Xt(R){pt.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),pt.copy(R))}function ge(R,ot){let at=u.get(ot);at===void 0&&(at=new WeakMap,u.set(ot,at));let Lt=at.get(R);Lt===void 0&&(Lt=e.getUniformBlockIndex(ot,R.name),at.set(R,Lt))}function kt(R,ot){let Lt=u.get(ot).get(R);h.get(ot)!==Lt&&(e.uniformBlockBinding(ot,Lt,R.__bindingPointIndex),h.set(ot,Lt))}function nt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),i===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},$=null,rt={},m={},_=new WeakMap,g=[],p=null,f=!1,E=null,x=null,w=null,P=null,A=null,T=null,X=null,y=new Qt(0,0,0),S=0,N=!1,q=null,tt=null,C=null,U=null,G=null,et.set(0,0,e.canvas.width,e.canvas.height),pt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:At,disable:Et,bindFramebuffer:qt,drawBuffers:D,useProgram:Ye,setBlending:ct,setMaterial:ee,setFlipSided:Bt,setCullFace:b,setLineWidth:v,setPolygonOffset:F,setScissorTest:j,activeTexture:J,bindTexture:Q,unbindTexture:_t,compressedTexImage2D:st,compressedTexImage3D:dt,texImage2D:Mt,texImage3D:ft,updateUBOMapping:ge,uniformBlockBinding:kt,texStorage2D:Vt,texStorage3D:Pt,texSubImage2D:St,texSubImage3D:Nt,compressedTexSubImage2D:K,compressedTexSubImage3D:Ct,scissor:Dt,viewport:Xt,reset:nt}}function T2(e,t,n,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,v){return m?new OffscreenCanvas(b,v):co("canvas")}function g(b,v,F,j){let J=1;if((b.width>j||b.height>j)&&(J=j/Math.max(b.width,b.height)),J<1||v===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let Q=v?kl:Math.floor,_t=Q(J*b.width),st=Q(J*b.height);u===void 0&&(u=_(_t,st));let dt=F?_(_t,st):u;return dt.width=_t,dt.height=st,dt.getContext("2d").drawImage(b,0,0,_t,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+_t+"x"+st+")."),dt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function p(b){return sf(b.width)&&sf(b.height)}function f(b){return a?!1:b.wrapS!==Qn||b.wrapT!==Qn||b.minFilter!==ln&&b.minFilter!==Fn}function E(b,v){return b.generateMipmaps&&v&&b.minFilter!==ln&&b.minFilter!==Fn}function x(b){e.generateMipmap(b)}function w(b,v,F,j,J=!1){if(a===!1)return v;if(b!==null){if(e[b]!==void 0)return e[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Q=v;if(v===e.RED&&(F===e.FLOAT&&(Q=e.R32F),F===e.HALF_FLOAT&&(Q=e.R16F),F===e.UNSIGNED_BYTE&&(Q=e.R8)),v===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&(Q=e.R8UI),F===e.UNSIGNED_SHORT&&(Q=e.R16UI),F===e.UNSIGNED_INT&&(Q=e.R32UI),F===e.BYTE&&(Q=e.R8I),F===e.SHORT&&(Q=e.R16I),F===e.INT&&(Q=e.R32I)),v===e.RG&&(F===e.FLOAT&&(Q=e.RG32F),F===e.HALF_FLOAT&&(Q=e.RG16F),F===e.UNSIGNED_BYTE&&(Q=e.RG8)),v===e.RGBA){let _t=J?Sa:ne.getTransfer(j);F===e.FLOAT&&(Q=e.RGBA32F),F===e.HALF_FLOAT&&(Q=e.RGBA16F),F===e.UNSIGNED_BYTE&&(Q=_t===de?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT_4_4_4_4&&(Q=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&(Q=e.RGB5_A1)}return(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function P(b,v,F){return E(b,F)===!0||b.isFramebufferTexture&&b.minFilter!==ln&&b.minFilter!==Fn?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function A(b){return b===ln||b===Td||b===tl?e.NEAREST:e.LINEAR}function T(b){let v=b.target;v.removeEventListener("dispose",T),y(v),v.isVideoTexture&&h.delete(v)}function X(b){let v=b.target;v.removeEventListener("dispose",X),N(v)}function y(b){let v=i.get(b);if(v.__webglInit===void 0)return;let F=b.source,j=d.get(F);if(j){let J=j[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(b),Object.keys(j).length===0&&d.delete(F)}i.remove(b)}function S(b){let v=i.get(b);e.deleteTexture(v.__webglTexture);let F=b.source,j=d.get(F);delete j[v.__cacheKey],o.memory.textures--}function N(b){let v=b.texture,F=i.get(b),j=i.get(v);if(j.__webglTexture!==void 0&&(e.deleteTexture(j.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(F.__webglFramebuffer[J]))for(let Q=0;Q<F.__webglFramebuffer[J].length;Q++)e.deleteFramebuffer(F.__webglFramebuffer[J][Q]);else e.deleteFramebuffer(F.__webglFramebuffer[J]);F.__webglDepthbuffer&&e.deleteRenderbuffer(F.__webglDepthbuffer[J])}else{if(Array.isArray(F.__webglFramebuffer))for(let J=0;J<F.__webglFramebuffer.length;J++)e.deleteFramebuffer(F.__webglFramebuffer[J]);else e.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&e.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&e.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let J=0;J<F.__webglColorRenderbuffer.length;J++)F.__webglColorRenderbuffer[J]&&e.deleteRenderbuffer(F.__webglColorRenderbuffer[J]);F.__webglDepthRenderbuffer&&e.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let J=0,Q=v.length;J<Q;J++){let _t=i.get(v[J]);_t.__webglTexture&&(e.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(v[J])}i.remove(v),i.remove(b)}let q=0;function tt(){q=0}function C(){let b=q;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),q+=1,b}function U(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function G(b,v){let F=i.get(b);if(b.isVideoTexture&&ee(b),b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){let j=b.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(F,b,v);return}}n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+v)}function L(b,v){let F=i.get(b);if(b.version>0&&F.__version!==b.version){et(F,b,v);return}n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+v)}function z(b,v){let F=i.get(b);if(b.version>0&&F.__version!==b.version){et(F,b,v);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+v)}function W(b,v){let F=i.get(b);if(b.version>0&&F.__version!==b.version){pt(F,b,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+v)}let Z={[Dl]:e.REPEAT,[Qn]:e.CLAMP_TO_EDGE,[Nl]:e.MIRRORED_REPEAT},$={[ln]:e.NEAREST,[Td]:e.NEAREST_MIPMAP_NEAREST,[tl]:e.NEAREST_MIPMAP_LINEAR,[Fn]:e.LINEAR,[v1]:e.LINEAR_MIPMAP_NEAREST,[Fs]:e.LINEAR_MIPMAP_LINEAR},rt={[L1]:e.NEVER,[O1]:e.ALWAYS,[I1]:e.LESS,[tp]:e.LEQUAL,[U1]:e.EQUAL,[F1]:e.GEQUAL,[D1]:e.GREATER,[N1]:e.NOTEQUAL};function O(b,v,F){if(F?(e.texParameteri(b,e.TEXTURE_WRAP_S,Z[v.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,Z[v.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,Z[v.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,$[v.magFilter]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,$[v.minFilter])):(e.texParameteri(b,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(b,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(v.wrapS!==Qn||v.wrapT!==Qn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(b,e.TEXTURE_MAG_FILTER,A(v.magFilter)),e.texParameteri(b,e.TEXTURE_MIN_FILTER,A(v.minFilter)),v.minFilter!==ln&&v.minFilter!==Fn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,rt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let j=t.get("EXT_texture_filter_anisotropic");if(v.magFilter===ln||v.minFilter!==tl&&v.minFilter!==Fs||v.type===es&&t.has("OES_texture_float_linear")===!1||a===!1&&v.type===ao&&t.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||i.get(v).__currentAnisotropy)&&(e.texParameterf(b,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy)}}function Y(b,v){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",T));let j=v.source,J=d.get(j);J===void 0&&(J={},d.set(j,J));let Q=U(v);if(Q!==b.__cacheKey){J[Q]===void 0&&(J[Q]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,F=!0),J[Q].usedTimes++;let _t=J[b.__cacheKey];_t!==void 0&&(J[b.__cacheKey].usedTimes--,_t.usedTimes===0&&S(v)),b.__cacheKey=Q,b.__webglTexture=J[Q].texture}return F}function et(b,v,F){let j=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=e.TEXTURE_3D);let J=Y(b,v),Q=v.source;n.bindTexture(j,b.__webglTexture,e.TEXTURE0+F);let _t=i.get(Q);if(Q.version!==_t.__version||J===!0){n.activeTexture(e.TEXTURE0+F);let st=ne.getPrimaries(ne.workingColorSpace),dt=v.colorSpace===mn?null:ne.getPrimaries(v.colorSpace),St=v.colorSpace===mn||st===dt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Nt=f(v)&&p(v.image)===!1,K=g(v.image,Nt,!1,s.maxTextureSize);K=Bt(v,K);let Ct=p(K)||a,Vt=r.convert(v.format,v.colorSpace),Pt=r.convert(v.type),Mt=w(v.internalFormat,Vt,Pt,v.colorSpace,v.isVideoTexture);O(j,v,Ct);let ft,Dt=v.mipmaps,Xt=a&&v.isVideoTexture!==!0&&Mt!==jf,ge=_t.__version===void 0||J===!0,kt=P(v,K,Ct);if(v.isDepthTexture)Mt=e.DEPTH_COMPONENT,a?v.type===es?Mt=e.DEPTH_COMPONENT32F:v.type===ts?Mt=e.DEPTH_COMPONENT24:v.type===Us?Mt=e.DEPTH24_STENCIL8:Mt=e.DEPTH_COMPONENT16:v.type===es&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===Ds&&Mt===e.DEPTH_COMPONENT&&v.type!==ph&&v.type!==ts&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=ts,Pt=r.convert(v.type)),v.format===Tr&&Mt===e.DEPTH_COMPONENT&&(Mt=e.DEPTH_STENCIL,v.type!==Us&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=Us,Pt=r.convert(v.type))),ge&&(Xt?n.texStorage2D(e.TEXTURE_2D,1,Mt,K.width,K.height):n.texImage2D(e.TEXTURE_2D,0,Mt,K.width,K.height,0,Vt,Pt,null));else if(v.isDataTexture)if(Dt.length>0&&Ct){Xt&&ge&&n.texStorage2D(e.TEXTURE_2D,kt,Mt,Dt[0].width,Dt[0].height);for(let nt=0,R=Dt.length;nt<R;nt++)ft=Dt[nt],Xt?n.texSubImage2D(e.TEXTURE_2D,nt,0,0,ft.width,ft.height,Vt,Pt,ft.data):n.texImage2D(e.TEXTURE_2D,nt,Mt,ft.width,ft.height,0,Vt,Pt,ft.data);v.generateMipmaps=!1}else Xt?(ge&&n.texStorage2D(e.TEXTURE_2D,kt,Mt,K.width,K.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,K.width,K.height,Vt,Pt,K.data)):n.texImage2D(e.TEXTURE_2D,0,Mt,K.width,K.height,0,Vt,Pt,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Xt&&ge&&n.texStorage3D(e.TEXTURE_2D_ARRAY,kt,Mt,Dt[0].width,Dt[0].height,K.depth);for(let nt=0,R=Dt.length;nt<R;nt++)ft=Dt[nt],v.format!==ti?Vt!==null?Xt?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,0,ft.width,ft.height,K.depth,Vt,ft.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,nt,Mt,ft.width,ft.height,K.depth,0,ft.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?n.texSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,0,ft.width,ft.height,K.depth,Vt,Pt,ft.data):n.texImage3D(e.TEXTURE_2D_ARRAY,nt,Mt,ft.width,ft.height,K.depth,0,Vt,Pt,ft.data)}else{Xt&&ge&&n.texStorage2D(e.TEXTURE_2D,kt,Mt,Dt[0].width,Dt[0].height);for(let nt=0,R=Dt.length;nt<R;nt++)ft=Dt[nt],v.format!==ti?Vt!==null?Xt?n.compressedTexSubImage2D(e.TEXTURE_2D,nt,0,0,ft.width,ft.height,Vt,ft.data):n.compressedTexImage2D(e.TEXTURE_2D,nt,Mt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?n.texSubImage2D(e.TEXTURE_2D,nt,0,0,ft.width,ft.height,Vt,Pt,ft.data):n.texImage2D(e.TEXTURE_2D,nt,Mt,ft.width,ft.height,0,Vt,Pt,ft.data)}else if(v.isDataArrayTexture)Xt?(ge&&n.texStorage3D(e.TEXTURE_2D_ARRAY,kt,Mt,K.width,K.height,K.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Vt,Pt,K.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,Mt,K.width,K.height,K.depth,0,Vt,Pt,K.data);else if(v.isData3DTexture)Xt?(ge&&n.texStorage3D(e.TEXTURE_3D,kt,Mt,K.width,K.height,K.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Vt,Pt,K.data)):n.texImage3D(e.TEXTURE_3D,0,Mt,K.width,K.height,K.depth,0,Vt,Pt,K.data);else if(v.isFramebufferTexture){if(ge)if(Xt)n.texStorage2D(e.TEXTURE_2D,kt,Mt,K.width,K.height);else{let nt=K.width,R=K.height;for(let ot=0;ot<kt;ot++)n.texImage2D(e.TEXTURE_2D,ot,Mt,nt,R,0,Vt,Pt,null),nt>>=1,R>>=1}}else if(Dt.length>0&&Ct){Xt&&ge&&n.texStorage2D(e.TEXTURE_2D,kt,Mt,Dt[0].width,Dt[0].height);for(let nt=0,R=Dt.length;nt<R;nt++)ft=Dt[nt],Xt?n.texSubImage2D(e.TEXTURE_2D,nt,0,0,Vt,Pt,ft):n.texImage2D(e.TEXTURE_2D,nt,Mt,Vt,Pt,ft);v.generateMipmaps=!1}else Xt?(ge&&n.texStorage2D(e.TEXTURE_2D,kt,Mt,K.width,K.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,Vt,Pt,K)):n.texImage2D(e.TEXTURE_2D,0,Mt,Vt,Pt,K);E(v,Ct)&&x(j),_t.__version=Q.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function pt(b,v,F){if(v.image.length!==6)return;let j=Y(b,v),J=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+F);let Q=i.get(J);if(J.version!==Q.__version||j===!0){n.activeTexture(e.TEXTURE0+F);let _t=ne.getPrimaries(ne.workingColorSpace),st=v.colorSpace===mn?null:ne.getPrimaries(v.colorSpace),dt=v.colorSpace===mn||_t===st?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let St=v.isCompressedTexture||v.image[0].isCompressedTexture,Nt=v.image[0]&&v.image[0].isDataTexture,K=[];for(let nt=0;nt<6;nt++)!St&&!Nt?K[nt]=g(v.image[nt],!1,!0,s.maxCubemapSize):K[nt]=Nt?v.image[nt].image:v.image[nt],K[nt]=Bt(v,K[nt]);let Ct=K[0],Vt=p(Ct)||a,Pt=r.convert(v.format,v.colorSpace),Mt=r.convert(v.type),ft=w(v.internalFormat,Pt,Mt,v.colorSpace),Dt=a&&v.isVideoTexture!==!0,Xt=Q.__version===void 0||j===!0,ge=P(v,Ct,Vt);O(e.TEXTURE_CUBE_MAP,v,Vt);let kt;if(St){Dt&&Xt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,ge,ft,Ct.width,Ct.height);for(let nt=0;nt<6;nt++){kt=K[nt].mipmaps;for(let R=0;R<kt.length;R++){let ot=kt[R];v.format!==ti?Pt!==null?Dt?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R,0,0,ot.width,ot.height,Pt,ot.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R,ft,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R,0,0,ot.width,ot.height,Pt,Mt,ot.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R,ft,ot.width,ot.height,0,Pt,Mt,ot.data)}}}else{kt=v.mipmaps,Dt&&Xt&&(kt.length>0&&ge++,n.texStorage2D(e.TEXTURE_CUBE_MAP,ge,ft,K[0].width,K[0].height));for(let nt=0;nt<6;nt++)if(Nt){Dt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,K[nt].width,K[nt].height,Pt,Mt,K[nt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ft,K[nt].width,K[nt].height,0,Pt,Mt,K[nt].data);for(let R=0;R<kt.length;R++){let at=kt[R].image[nt].image;Dt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R+1,0,0,at.width,at.height,Pt,Mt,at.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R+1,ft,at.width,at.height,0,Pt,Mt,at.data)}}else{Dt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Pt,Mt,K[nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ft,Pt,Mt,K[nt]);for(let R=0;R<kt.length;R++){let ot=kt[R];Dt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R+1,0,0,Pt,Mt,ot.image[nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,R+1,ft,Pt,Mt,ot.image[nt])}}}E(v,Vt)&&x(e.TEXTURE_CUBE_MAP),Q.__version=J.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function ht(b,v,F,j,J,Q){let _t=r.convert(F.format,F.colorSpace),st=r.convert(F.type),dt=w(F.internalFormat,_t,st,F.colorSpace);if(!i.get(v).__hasExternalTextures){let Nt=Math.max(1,v.width>>Q),K=Math.max(1,v.height>>Q);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?n.texImage3D(J,Q,dt,Nt,K,v.depth,0,_t,st,null):n.texImage2D(J,Q,dt,Nt,K,0,_t,st,null)}n.bindFramebuffer(e.FRAMEBUFFER,b),ct(v)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,J,i.get(F).__webglTexture,0,Ut(v)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,J,i.get(F).__webglTexture,Q),n.bindFramebuffer(e.FRAMEBUFFER,null)}function wt(b,v,F){if(e.bindRenderbuffer(e.RENDERBUFFER,b),v.depthBuffer&&!v.stencilBuffer){let j=a===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(F||ct(v)){let J=v.depthTexture;J&&J.isDepthTexture&&(J.type===es?j=e.DEPTH_COMPONENT32F:J.type===ts&&(j=e.DEPTH_COMPONENT24));let Q=Ut(v);ct(v)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Q,j,v.width,v.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,j,v.width,v.height)}else e.renderbufferStorage(e.RENDERBUFFER,j,v.width,v.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,b)}else if(v.depthBuffer&&v.stencilBuffer){let j=Ut(v);F&&ct(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,j,e.DEPTH24_STENCIL8,v.width,v.height):ct(v)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,j,e.DEPTH24_STENCIL8,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,b)}else{let j=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let J=0;J<j.length;J++){let Q=j[J],_t=r.convert(Q.format,Q.colorSpace),st=r.convert(Q.type),dt=w(Q.internalFormat,_t,st,Q.colorSpace),St=Ut(v);F&&ct(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,St,dt,v.width,v.height):ct(v)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,St,dt,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,dt,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function At(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);let j=i.get(v.depthTexture).__webglTexture,J=Ut(v);if(v.depthTexture.format===Ds)ct(v)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(v.depthTexture.format===Tr)ct(v)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Et(b){let v=i.get(b),F=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");At(v.__webglFramebuffer,b)}else if(F){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]=e.createRenderbuffer(),wt(v.__webglDepthbuffer[j],b,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=e.createRenderbuffer(),wt(v.__webglDepthbuffer,b,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function qt(b,v,F){let j=i.get(b);v!==void 0&&ht(j.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&Et(b)}function D(b){let v=b.texture,F=i.get(b),j=i.get(v);b.addEventListener("dispose",X),b.isWebGLMultipleRenderTargets!==!0&&(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=v.version,o.memory.textures++);let J=b.isWebGLCubeRenderTarget===!0,Q=b.isWebGLMultipleRenderTargets===!0,_t=p(b)||a;if(J){F.__webglFramebuffer=[];for(let st=0;st<6;st++)if(a&&v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[st]=[];for(let dt=0;dt<v.mipmaps.length;dt++)F.__webglFramebuffer[st][dt]=e.createFramebuffer()}else F.__webglFramebuffer[st]=e.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let st=0;st<v.mipmaps.length;st++)F.__webglFramebuffer[st]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(Q)if(s.drawBuffers){let st=b.texture;for(let dt=0,St=st.length;dt<St;dt++){let Nt=i.get(st[dt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&ct(b)===!1){let st=Q?v:[v];F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let dt=0;dt<st.length;dt++){let St=st[dt];F.__webglColorRenderbuffer[dt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[dt]);let Nt=r.convert(St.format,St.colorSpace),K=r.convert(St.type),Ct=w(St.internalFormat,Nt,K,St.colorSpace,b.isXRRenderTarget===!0),Vt=Ut(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,Vt,Ct,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.RENDERBUFFER,F.__webglColorRenderbuffer[dt])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),wt(F.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(J){n.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),O(e.TEXTURE_CUBE_MAP,v,_t);for(let st=0;st<6;st++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let dt=0;dt<v.mipmaps.length;dt++)ht(F.__webglFramebuffer[st][dt],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+st,dt);else ht(F.__webglFramebuffer[st],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);E(v,_t)&&x(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Q){let st=b.texture;for(let dt=0,St=st.length;dt<St;dt++){let Nt=st[dt],K=i.get(Nt);n.bindTexture(e.TEXTURE_2D,K.__webglTexture),O(e.TEXTURE_2D,Nt,_t),ht(F.__webglFramebuffer,b,Nt,e.COLOR_ATTACHMENT0+dt,e.TEXTURE_2D,0),E(Nt,_t)&&x(e.TEXTURE_2D)}n.unbindTexture()}else{let st=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?st=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(st,j.__webglTexture),O(st,v,_t),a&&v.mipmaps&&v.mipmaps.length>0)for(let dt=0;dt<v.mipmaps.length;dt++)ht(F.__webglFramebuffer[dt],b,v,e.COLOR_ATTACHMENT0,st,dt);else ht(F.__webglFramebuffer,b,v,e.COLOR_ATTACHMENT0,st,0);E(v,_t)&&x(st),n.unbindTexture()}b.depthBuffer&&Et(b)}function Ye(b){let v=p(b)||a,F=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let j=0,J=F.length;j<J;j++){let Q=F[j];if(E(Q,v)){let _t=b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,st=i.get(Q).__webglTexture;n.bindTexture(_t,st),x(_t),n.unbindTexture()}}}function bt(b){if(a&&b.samples>0&&ct(b)===!1){let v=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],F=b.width,j=b.height,J=e.COLOR_BUFFER_BIT,Q=[],_t=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=i.get(b),dt=b.isWebGLMultipleRenderTargets===!0;if(dt)for(let St=0;St<v.length;St++)n.bindFramebuffer(e.FRAMEBUFFER,st.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+St,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,st.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+St,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let St=0;St<v.length;St++){Q.push(e.COLOR_ATTACHMENT0+St),b.depthBuffer&&Q.push(_t);let Nt=st.__ignoreDepthValues!==void 0?st.__ignoreDepthValues:!1;if(Nt===!1&&(b.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),dt&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,st.__webglColorRenderbuffer[St]),Nt===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[_t]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_t])),dt){let K=i.get(v[St]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,K,0)}e.blitFramebuffer(0,0,F,j,0,0,F,j,J,e.NEAREST),l&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Q)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),dt)for(let St=0;St<v.length;St++){n.bindFramebuffer(e.FRAMEBUFFER,st.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+St,e.RENDERBUFFER,st.__webglColorRenderbuffer[St]);let Nt=i.get(v[St]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,st.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+St,e.TEXTURE_2D,Nt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}}function Ut(b){return Math.min(s.maxSamples,b.samples)}function ct(b){let v=i.get(b);return a&&b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ee(b){let v=o.render.frame;h.get(b)!==v&&(h.set(b,v),b.update())}function Bt(b,v){let F=b.colorSpace,j=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Ol||F!==ei&&F!==mn&&(ne.getTransfer(F)===de?a===!1?t.has("EXT_sRGB")===!0&&j===ti?(b.format=Ol,b.minFilter=Fn,b.generateMipmaps=!1):v=Aa.sRGBToLinear(v):(j!==ti||J!==ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}this.allocateTextureUnit=C,this.resetTextureUnits=tt,this.setTexture2D=G,this.setTexture2DArray=L,this.setTexture3D=z,this.setTextureCube=W,this.rebindTextures=qt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=ct}function A2(e,t,n){let i=n.isWebGL2;function s(r,o=mn){let a,c=ne.getTransfer(o);if(r===ss)return e.UNSIGNED_BYTE;if(r===Yf)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Zf)return e.UNSIGNED_SHORT_5_5_5_1;if(r===x1)return e.BYTE;if(r===y1)return e.SHORT;if(r===ph)return e.UNSIGNED_SHORT;if(r===qf)return e.INT;if(r===ts)return e.UNSIGNED_INT;if(r===es)return e.FLOAT;if(r===ao)return i?e.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===M1)return e.ALPHA;if(r===ti)return e.RGBA;if(r===b1)return e.LUMINANCE;if(r===S1)return e.LUMINANCE_ALPHA;if(r===Ds)return e.DEPTH_COMPONENT;if(r===Tr)return e.DEPTH_STENCIL;if(r===Ol)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===E1)return e.RED;if(r===$f)return e.RED_INTEGER;if(r===w1)return e.RG;if(r===Jf)return e.RG_INTEGER;if(r===Kf)return e.RGBA_INTEGER;if(r===el||r===nl||r===il||r===sl)if(c===de)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===el)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===nl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===il)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===sl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===el)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===nl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===il)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===sl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ad||r===Rd||r===Cd||r===Pd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ad)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Rd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Cd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Pd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ld||r===Id)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ld)return c===de?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Id)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ud||r===Dd||r===Nd||r===Fd||r===Od||r===Bd||r===kd||r===zd||r===Vd||r===Hd||r===Gd||r===Wd||r===Xd||r===qd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ud)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Dd)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nd)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Fd)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Od)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Bd)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===kd)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zd)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Vd)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Hd)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Gd)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Wd)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Xd)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===qd)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===rl||r===Yd||r===Zd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===rl)return c===de?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Yd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Zd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===T1||r===$d||r===Jd||r===Kd)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===rl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===$d)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Jd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Kd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Us?i?e.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):e[r]!==void 0?e[r]:null}return{convert:s}}var th=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xr=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},R2={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=n.getJointPose(g,i),f=this._getHandJoint(l,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,_=.005;l.inputState.pinching&&d>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new xr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},eh=class extends as{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,_=null,g=n.getContextAttributes(),p=null,f=null,E=[],x=[],w=new Zt,P=null,A=new Tn;A.layers.enable(1),A.viewport=new ie;let T=new Tn;T.layers.enable(2),T.viewport=new ie;let X=[A,T],y=new th;y.layers.enable(1),y.layers.enable(2);let S=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Y=E[O];return Y===void 0&&(Y=new oo,E[O]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(O){let Y=E[O];return Y===void 0&&(Y=new oo,E[O]=Y),Y.getGripSpace()},this.getHand=function(O){let Y=E[O];return Y===void 0&&(Y=new oo,E[O]=Y),Y.getHandSpace()};function q(O){let Y=x.indexOf(O.inputSource);if(Y===-1)return;let et=E[Y];et!==void 0&&(et.update(O.inputSource,O.frame,l||o),et.dispatchEvent({type:O.type,data:O.inputSource}))}function tt(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",C);for(let O=0;O<E.length;O++){let Y=x[O];Y!==null&&(x[O]=null,E[O].disconnect(Y))}S=null,N=null,t.setRenderTarget(p),m=null,d=null,u=null,s=null,f=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",C),g.xrCompatible!==!0&&await n.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Y={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,n,Y),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new zi(m.framebufferWidth,m.framebufferHeight,{format:ti,type:ss,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Y=null,et=null,pt=null;g.depth&&(pt=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Y=g.stencil?Tr:Ds,et=g.stencil?Us:ts);let ht={colorFormat:n.RGBA8,depthFormat:pt,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new zi(d.textureWidth,d.textureHeight,{format:ti,type:ss,depthTexture:new ka(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let wt=t.properties.get(f);wt.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function C(O){for(let Y=0;Y<O.removed.length;Y++){let et=O.removed[Y],pt=x.indexOf(et);pt>=0&&(x[pt]=null,E[pt].disconnect(et))}for(let Y=0;Y<O.added.length;Y++){let et=O.added[Y],pt=x.indexOf(et);if(pt===-1){for(let wt=0;wt<E.length;wt++)if(wt>=x.length){x.push(et),pt=wt;break}else if(x[wt]===null){x[wt]=et,pt=wt;break}if(pt===-1)break}let ht=E[pt];ht&&ht.connect(et)}}let U=new B,G=new B;function L(O,Y,et){U.setFromMatrixPosition(Y.matrixWorld),G.setFromMatrixPosition(et.matrixWorld);let pt=U.distanceTo(G),ht=Y.projectionMatrix.elements,wt=et.projectionMatrix.elements,At=ht[14]/(ht[10]-1),Et=ht[14]/(ht[10]+1),qt=(ht[9]+1)/ht[5],D=(ht[9]-1)/ht[5],Ye=(ht[8]-1)/ht[0],bt=(wt[8]+1)/wt[0],Ut=At*Ye,ct=At*bt,ee=pt/(-Ye+bt),Bt=ee*-Ye;Y.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Bt),O.translateZ(ee),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();let b=At+ee,v=Et+ee,F=Ut-Bt,j=ct+(pt-Bt),J=qt*Et/v*b,Q=D*Et/v*b;O.projectionMatrix.makePerspective(F,j,J,Q,b,v),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}function z(O,Y){Y===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Y.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;y.near=T.near=A.near=O.near,y.far=T.far=A.far=O.far,(S!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,N=y.far);let Y=O.parent,et=y.cameras;z(y,Y);for(let pt=0;pt<et.length;pt++)z(et[pt],Y);et.length===2?L(y,A,T):y.projectionMatrix.copy(A.projectionMatrix),W(O,y,Y)};function W(O,Y,et){et===null?O.matrix.copy(Y.matrixWorld):(O.matrix.copy(et.matrixWorld),O.matrix.invert(),O.matrix.multiply(Y.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Y.projectionMatrix),O.projectionMatrixInverse.copy(Y.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Bl*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(O){c=O,d!==null&&(d.fixedFoveation=O),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=O)};let Z=null;function $(O,Y){if(h=Y.getViewerPose(l||o),_=Y,h!==null){let et=h.views;m!==null&&(t.setRenderTargetFramebuffer(f,m.framebuffer),t.setRenderTarget(f));let pt=!1;et.length!==y.cameras.length&&(y.cameras.length=0,pt=!0);for(let ht=0;ht<et.length;ht++){let wt=et[ht],At=null;if(m!==null)At=m.getViewport(wt);else{let qt=u.getViewSubImage(d,wt);At=qt.viewport,ht===0&&(t.setRenderTargetTextures(f,qt.colorTexture,d.ignoreDepthValues?void 0:qt.depthStencilTexture),t.setRenderTarget(f))}let Et=X[ht];Et===void 0&&(Et=new Tn,Et.layers.enable(ht),Et.viewport=new ie,X[ht]=Et),Et.matrix.fromArray(wt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(wt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(At.x,At.y,At.width,At.height),ht===0&&(y.matrix.copy(Et.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),pt===!0&&y.cameras.push(Et)}}for(let et=0;et<E.length;et++){let pt=x[et],ht=E[et];pt!==null&&ht!==void 0&&ht.update(pt,Y,l||o)}Z&&Z(O,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),_=null}let rt=new sp;rt.setAnimationLoop($),this.setAnimationLoop=function(O){Z=O},this.dispose=function(){}}};function C2(e,t){function n(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,ip(e)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,E,x,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,w)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),g(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,E,x):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,n(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,n(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===gn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,n(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===gn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,n(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,n(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let E=t.get(f).envMap;if(E&&(p.envMap.value=E,p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let x=e._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*x,n(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,n(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,E,x){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*E,p.scale.value=x*.5,f.map&&(p.map.value=f.map,n(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,n(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,p.roughnessMapTransform)),t.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,E){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===gn&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let E=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function P2(e,t,n,i){let s={},r={},o=[],a=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,x){let w=x.program;i.uniformBlockBinding(E,w)}function l(E,x){let w=s[E.id];w===void 0&&(_(E),w=h(E),s[E.id]=w,E.addEventListener("dispose",p));let P=x.program;i.updateUBOMapping(E,P);let A=t.render.frame;r[E.id]!==A&&(d(E),r[E.id]=A)}function h(E){let x=u();E.__bindingPointIndex=x;let w=e.createBuffer(),P=E.__size,A=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,P,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,w),w}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let x=s[E.id],w=E.uniforms,P=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let A=0,T=w.length;A<T;A++){let X=Array.isArray(w[A])?w[A]:[w[A]];for(let y=0,S=X.length;y<S;y++){let N=X[y];if(m(N,A,y,P)===!0){let q=N.__offset,tt=Array.isArray(N.value)?N.value:[N.value],C=0;for(let U=0;U<tt.length;U++){let G=tt[U],L=g(G);typeof G=="number"||typeof G=="boolean"?(N.__data[0]=G,e.bufferSubData(e.UNIFORM_BUFFER,q+C,N.__data)):G.isMatrix3?(N.__data[0]=G.elements[0],N.__data[1]=G.elements[1],N.__data[2]=G.elements[2],N.__data[3]=0,N.__data[4]=G.elements[3],N.__data[5]=G.elements[4],N.__data[6]=G.elements[5],N.__data[7]=0,N.__data[8]=G.elements[6],N.__data[9]=G.elements[7],N.__data[10]=G.elements[8],N.__data[11]=0):(G.toArray(N.__data,C),C+=L.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,q,N.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(E,x,w,P){let A=E.value,T=x+"_"+w;if(P[T]===void 0)return typeof A=="number"||typeof A=="boolean"?P[T]=A:P[T]=A.clone(),!0;{let X=P[T];if(typeof A=="number"||typeof A=="boolean"){if(X!==A)return P[T]=A,!0}else if(X.equals(A)===!1)return X.copy(A),!0}return!1}function _(E){let x=E.uniforms,w=0,P=16;for(let T=0,X=x.length;T<X;T++){let y=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,N=y.length;S<N;S++){let q=y[S],tt=Array.isArray(q.value)?q.value:[q.value];for(let C=0,U=tt.length;C<U;C++){let G=tt[C],L=g(G),z=w%P;z!==0&&P-z<L.boundary&&(w+=P-z),q.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=w,w+=L.storage}}}let A=w%P;return A>0&&(w+=P-A),E.__size=w,E.__cache={},this}function g(E){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function p(E){let x=E.target;x.removeEventListener("dispose",p);let w=o.indexOf(x.__bindingPointIndex);o.splice(w,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let E in s)e.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var fo=class{constructor(t={}){let{canvas:n=k1(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,f=[],E=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this._useLegacyLights=!1,this.toneMapping=is,this.toneMappingExposure=1;let x=this,w=!1,P=0,A=0,T=null,X=-1,y=null,S=new ie,N=new ie,q=null,tt=new Qt(0),C=0,U=n.width,G=n.height,L=1,z=null,W=null,Z=new ie(0,0,U,G),$=new ie(0,0,U,G),rt=!1,O=new Oa,Y=!1,et=!1,pt=null,ht=new Qe,wt=new Zt,At=new B,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function qt(){return T===null?L:1}let D=i;function Ye(M,I){for(let V=0;V<M.length;V++){let H=M[V],k=n.getContext(H,I);if(k!==null)return k}return null}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",nt,!1),n.addEventListener("webglcontextrestored",R,!1),n.addEventListener("webglcontextcreationerror",ot,!1),D===null){let I=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&I.shift(),D=Ye(I,M),D===null)throw Ye(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let bt,Ut,ct,ee,Bt,b,v,F,j,J,Q,_t,st,dt,St,Nt,K,Ct,Vt,Pt,Mt,ft,Dt,Xt;function ge(){bt=new $x(D),Ut=new Gx(D,bt,t),bt.init(Ut),ft=new A2(D,bt,Ut),ct=new w2(D,bt,Ut),ee=new jx(D),Bt=new f2,b=new T2(D,bt,ct,Bt,Ut,ft,ee),v=new Xx(x),F=new Zx(x),j=new o_(D,Ut),Dt=new Vx(D,bt,j,Ut),J=new Jx(D,j,ee,Dt),Q=new ny(D,J,j,ee),Vt=new ey(D,Ut,b),Nt=new Wx(Bt),_t=new d2(x,v,F,bt,Ut,Dt,Nt),st=new C2(x,Bt),dt=new m2,St=new M2(bt,Ut),Ct=new zx(x,v,F,ct,Q,d,c),K=new E2(x,Q,Ut),Xt=new P2(D,ee,Ut,ct),Pt=new Hx(D,bt,ee,Ut),Mt=new Kx(D,bt,ee,Ut),ee.programs=_t.programs,x.capabilities=Ut,x.extensions=bt,x.properties=Bt,x.renderLists=dt,x.shadowMap=K,x.state=ct,x.info=ee}ge();let kt=new eh(x,D);this.xr=kt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=bt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=bt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(M){M!==void 0&&(L=M,this.setSize(U,G,!1))},this.getSize=function(M){return M.set(U,G)},this.setSize=function(M,I,V=!0){if(kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=M,G=I,n.width=Math.floor(M*L),n.height=Math.floor(I*L),V===!0&&(n.style.width=M+"px",n.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(U*L,G*L).floor()},this.setDrawingBufferSize=function(M,I,V){U=M,G=I,L=V,n.width=Math.floor(M*V),n.height=Math.floor(I*V),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(S)},this.getViewport=function(M){return M.copy(Z)},this.setViewport=function(M,I,V,H){M.isVector4?Z.set(M.x,M.y,M.z,M.w):Z.set(M,I,V,H),ct.viewport(S.copy(Z).multiplyScalar(L).floor())},this.getScissor=function(M){return M.copy($)},this.setScissor=function(M,I,V,H){M.isVector4?$.set(M.x,M.y,M.z,M.w):$.set(M,I,V,H),ct.scissor(N.copy($).multiplyScalar(L).floor())},this.getScissorTest=function(){return rt},this.setScissorTest=function(M){ct.setScissorTest(rt=M)},this.setOpaqueSort=function(M){z=M},this.setTransparentSort=function(M){W=M},this.getClearColor=function(M){return M.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(M=!0,I=!0,V=!0){let H=0;if(M){let k=!1;if(T!==null){let lt=T.texture.format;k=lt===Kf||lt===Jf||lt===$f}if(k){let lt=T.texture.type,xt=lt===ss||lt===ts||lt===ph||lt===Us||lt===Yf||lt===Zf,Rt=Ct.getClearColor(),It=Ct.getClearAlpha(),Gt=Rt.r,Ft=Rt.g,zt=Rt.b;xt?(m[0]=Gt,m[1]=Ft,m[2]=zt,m[3]=It,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Gt,_[1]=Ft,_[2]=zt,_[3]=It,D.clearBufferiv(D.COLOR,0,_))}else H|=D.COLOR_BUFFER_BIT}I&&(H|=D.DEPTH_BUFFER_BIT),V&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",nt,!1),n.removeEventListener("webglcontextrestored",R,!1),n.removeEventListener("webglcontextcreationerror",ot,!1),dt.dispose(),St.dispose(),Bt.dispose(),v.dispose(),F.dispose(),Q.dispose(),Dt.dispose(),Xt.dispose(),_t.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",rn),kt.removeEventListener("sessionend",le),pt&&(pt.dispose(),pt=null),on.stop()};function nt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function R(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let M=ee.autoReset,I=K.enabled,V=K.autoUpdate,H=K.needsUpdate,k=K.type;ge(),ee.autoReset=M,K.enabled=I,K.autoUpdate=V,K.needsUpdate=H,K.type=k}function ot(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function at(M){let I=M.target;I.removeEventListener("dispose",at),Lt(I)}function Lt(M){Tt(M),Bt.remove(M)}function Tt(M){let I=Bt.get(M).programs;I!==void 0&&(I.forEach(function(V){_t.releaseProgram(V)}),M.isShaderMaterial&&_t.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,V,H,k,lt){I===null&&(I=Et);let xt=k.isMesh&&k.matrixWorld.determinant()<0,Rt=Fg(M,I,V,H,k);ct.setMaterial(H,xt);let It=V.index,Gt=1;if(H.wireframe===!0){if(It=J.getWireframeAttribute(V),It===void 0)return;Gt=2}let Ft=V.drawRange,zt=V.attributes.position,Ce=Ft.start*Gt,Sn=(Ft.start+Ft.count)*Gt;lt!==null&&(Ce=Math.max(Ce,lt.start*Gt),Sn=Math.min(Sn,(lt.start+lt.count)*Gt)),It!==null?(Ce=Math.max(Ce,0),Sn=Math.min(Sn,It.count)):zt!=null&&(Ce=Math.max(Ce,0),Sn=Math.min(Sn,zt.count));let Ge=Sn-Ce;if(Ge<0||Ge===1/0)return;Dt.setup(k,H,Rt,V,It);let Pi,Se=Pt;if(It!==null&&(Pi=j.get(It),Se=Mt,Se.setIndex(Pi)),k.isMesh)H.wireframe===!0?(ct.setLineWidth(H.wireframeLinewidth*qt()),Se.setMode(D.LINES)):Se.setMode(D.TRIANGLES);else if(k.isLine){let Wt=H.linewidth;Wt===void 0&&(Wt=1),ct.setLineWidth(Wt*qt()),k.isLineSegments?Se.setMode(D.LINES):k.isLineLoop?Se.setMode(D.LINE_LOOP):Se.setMode(D.LINE_STRIP)}else k.isPoints?Se.setMode(D.POINTS):k.isSprite&&Se.setMode(D.TRIANGLES);if(k.isBatchedMesh)Se.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)Se.renderInstances(Ce,Ge,k.count);else if(V.isInstancedBufferGeometry){let Wt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Jc=Math.min(V.instanceCount,Wt);Se.renderInstances(Ce,Ge,Jc)}else Se.render(Ce,Ge)};function ae(M,I,V){M.transparent===!0&&M.side===jn&&M.forceSinglePass===!1?(M.side=gn,M.needsUpdate=!0,Jo(M,I,V),M.side=os,M.needsUpdate=!0,Jo(M,I,V),M.side=jn):Jo(M,I,V)}this.compile=function(M,I,V=null){V===null&&(V=M),p=St.get(V),p.init(),E.push(p),V.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),M!==V&&M.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights(x._useLegacyLights);let H=new Set;return M.traverse(function(k){let lt=k.material;if(lt)if(Array.isArray(lt))for(let xt=0;xt<lt.length;xt++){let Rt=lt[xt];ae(Rt,V,k),H.add(Rt)}else ae(lt,V,k),H.add(lt)}),E.pop(),p=null,H},this.compileAsync=function(M,I,V=null){let H=this.compile(M,I,V);return new Promise(k=>{function lt(){if(H.forEach(function(xt){Bt.get(xt).currentProgram.isReady()&&H.delete(xt)}),H.size===0){k(M);return}setTimeout(lt,10)}bt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ce=null;function He(M){ce&&ce(M)}function rn(){on.stop()}function le(){on.start()}let on=new sp;on.setAnimationLoop(He),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(M){ce=M,kt.setAnimationLoop(M),M===null?on.stop():on.start()},kt.addEventListener("sessionstart",rn),kt.addEventListener("sessionend",le),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(I),I=kt.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,I,T),p=St.get(M,E.length),p.init(),E.push(p),ht.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),O.setFromProjectionMatrix(ht),et=this.localClippingEnabled,Y=Nt.init(this.clippingPlanes,et),g=dt.get(M,f.length),g.init(),f.push(g),pi(M,I,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(z,W),this.info.render.frame++,Y===!0&&Nt.beginShadows();let V=p.state.shadowsArray;if(K.render(V,M,I),Y===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ct.render(g,M),p.setupLights(x._useLegacyLights),I.isArrayCamera){let H=I.cameras;for(let k=0,lt=H.length;k<lt;k++){let xt=H[k];pd(g,M,xt,xt.viewport)}}else pd(g,M,I);T!==null&&(b.updateMultisampleRenderTarget(T),b.updateRenderTargetMipmap(T)),M.isScene===!0&&M.onAfterRender(x,M,I),Dt.resetDefaultState(),X=-1,y=null,E.pop(),E.length>0?p=E[E.length-1]:p=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function pi(M,I,V,H){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||O.intersectsSprite(M)){H&&At.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ht);let xt=Q.update(M),Rt=M.material;Rt.visible&&g.push(M,xt,Rt,V,At.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||O.intersectsObject(M))){let xt=Q.update(M),Rt=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),At.copy(M.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),At.copy(xt.boundingSphere.center)),At.applyMatrix4(M.matrixWorld).applyMatrix4(ht)),Array.isArray(Rt)){let It=xt.groups;for(let Gt=0,Ft=It.length;Gt<Ft;Gt++){let zt=It[Gt],Ce=Rt[zt.materialIndex];Ce&&Ce.visible&&g.push(M,xt,Ce,V,At.z,zt)}}else Rt.visible&&g.push(M,xt,Rt,V,At.z,null)}}let lt=M.children;for(let xt=0,Rt=lt.length;xt<Rt;xt++)pi(lt[xt],I,V,H)}function pd(M,I,V,H){let k=M.opaque,lt=M.transmissive,xt=M.transparent;p.setupLightsView(V),Y===!0&&Nt.setGlobalState(x.clippingPlanes,V),lt.length>0&&Ng(k,lt,I,V),H&&ct.viewport(S.copy(H)),k.length>0&&$o(k,I,V),lt.length>0&&$o(lt,I,V),xt.length>0&&$o(xt,I,V),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Ng(M,I,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let lt=Ut.isWebGL2;pt===null&&(pt=new zi(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")?ao:ss,minFilter:Fs,samples:lt?4:0})),x.getDrawingBufferSize(wt),lt?pt.setSize(wt.x,wt.y):pt.setSize(kl(wt.x),kl(wt.y));let xt=x.getRenderTarget();x.setRenderTarget(pt),x.getClearColor(tt),C=x.getClearAlpha(),C<1&&x.setClearColor(16777215,.5),x.clear();let Rt=x.toneMapping;x.toneMapping=is,$o(M,V,H),b.updateMultisampleRenderTarget(pt),b.updateRenderTargetMipmap(pt);let It=!1;for(let Gt=0,Ft=I.length;Gt<Ft;Gt++){let zt=I[Gt],Ce=zt.object,Sn=zt.geometry,Ge=zt.material,Pi=zt.group;if(Ge.side===jn&&Ce.layers.test(H.layers)){let Se=Ge.side;Ge.side=gn,Ge.needsUpdate=!0,md(Ce,V,H,Sn,Ge,Pi),Ge.side=Se,Ge.needsUpdate=!0,It=!0}}It===!0&&(b.updateMultisampleRenderTarget(pt),b.updateRenderTargetMipmap(pt)),x.setRenderTarget(xt),x.setClearColor(tt,C),x.toneMapping=Rt}function $o(M,I,V){let H=I.isScene===!0?I.overrideMaterial:null;for(let k=0,lt=M.length;k<lt;k++){let xt=M[k],Rt=xt.object,It=xt.geometry,Gt=H===null?xt.material:H,Ft=xt.group;Rt.layers.test(V.layers)&&md(Rt,I,V,It,Gt,Ft)}}function md(M,I,V,H,k,lt){M.onBeforeRender(x,I,V,H,k,lt),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(x,I,V,H,M,lt),k.transparent===!0&&k.side===jn&&k.forceSinglePass===!1?(k.side=gn,k.needsUpdate=!0,x.renderBufferDirect(V,I,H,k,M,lt),k.side=os,k.needsUpdate=!0,x.renderBufferDirect(V,I,H,k,M,lt),k.side=jn):x.renderBufferDirect(V,I,H,k,M,lt),M.onAfterRender(x,I,V,H,k,lt)}function Jo(M,I,V){I.isScene!==!0&&(I=Et);let H=Bt.get(M),k=p.state.lights,lt=p.state.shadowsArray,xt=k.state.version,Rt=_t.getParameters(M,k.state,lt,I,V),It=_t.getProgramCacheKey(Rt),Gt=H.programs;H.environment=M.isMeshStandardMaterial?I.environment:null,H.fog=I.fog,H.envMap=(M.isMeshStandardMaterial?F:v).get(M.envMap||H.environment),Gt===void 0&&(M.addEventListener("dispose",at),Gt=new Map,H.programs=Gt);let Ft=Gt.get(It);if(Ft!==void 0){if(H.currentProgram===Ft&&H.lightsStateVersion===xt)return _d(M,Rt),Ft}else Rt.uniforms=_t.getUniforms(M),M.onBuild(V,Rt,x),M.onBeforeCompile(Rt,x),Ft=_t.acquireProgram(Rt,It),Gt.set(It,Ft),H.uniforms=Rt.uniforms;let zt=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(zt.clippingPlanes=Nt.uniform),_d(M,Rt),H.needsLights=Bg(M),H.lightsStateVersion=xt,H.needsLights&&(zt.ambientLightColor.value=k.state.ambient,zt.lightProbe.value=k.state.probe,zt.directionalLights.value=k.state.directional,zt.directionalLightShadows.value=k.state.directionalShadow,zt.spotLights.value=k.state.spot,zt.spotLightShadows.value=k.state.spotShadow,zt.rectAreaLights.value=k.state.rectArea,zt.ltc_1.value=k.state.rectAreaLTC1,zt.ltc_2.value=k.state.rectAreaLTC2,zt.pointLights.value=k.state.point,zt.pointLightShadows.value=k.state.pointShadow,zt.hemisphereLights.value=k.state.hemi,zt.directionalShadowMap.value=k.state.directionalShadowMap,zt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,zt.spotShadowMap.value=k.state.spotShadowMap,zt.spotLightMatrix.value=k.state.spotLightMatrix,zt.spotLightMap.value=k.state.spotLightMap,zt.pointShadowMap.value=k.state.pointShadowMap,zt.pointShadowMatrix.value=k.state.pointShadowMatrix),H.currentProgram=Ft,H.uniformsList=null,Ft}function gd(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=br.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function _d(M,I){let V=Bt.get(M);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function Fg(M,I,V,H,k){I.isScene!==!0&&(I=Et),b.resetTextureUnits();let lt=I.fog,xt=H.isMeshStandardMaterial?I.environment:null,Rt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ei,It=(H.isMeshStandardMaterial?F:v).get(H.envMap||xt),Gt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ft=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),zt=!!V.morphAttributes.position,Ce=!!V.morphAttributes.normal,Sn=!!V.morphAttributes.color,Ge=is;H.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ge=x.toneMapping);let Pi=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Se=Pi!==void 0?Pi.length:0,Wt=Bt.get(H),Jc=p.state.lights;if(Y===!0&&(et===!0||M!==y)){let Dn=M===y&&H.id===X;Nt.setState(H,M,Dn)}let Ee=!1;H.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Jc.state.version||Wt.outputColorSpace!==Rt||k.isBatchedMesh&&Wt.batching===!1||!k.isBatchedMesh&&Wt.batching===!0||k.isInstancedMesh&&Wt.instancing===!1||!k.isInstancedMesh&&Wt.instancing===!0||k.isSkinnedMesh&&Wt.skinning===!1||!k.isSkinnedMesh&&Wt.skinning===!0||k.isInstancedMesh&&Wt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Wt.instancingColor===!1&&k.instanceColor!==null||Wt.envMap!==It||H.fog===!0&&Wt.fog!==lt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Nt.numPlanes||Wt.numIntersection!==Nt.numIntersection)||Wt.vertexAlphas!==Gt||Wt.vertexTangents!==Ft||Wt.morphTargets!==zt||Wt.morphNormals!==Ce||Wt.morphColors!==Sn||Wt.toneMapping!==Ge||Ut.isWebGL2===!0&&Wt.morphTargetsCount!==Se)&&(Ee=!0):(Ee=!0,Wt.__version=H.version);let Es=Wt.currentProgram;Ee===!0&&(Es=Jo(H,I,k));let vd=!1,to=!1,Kc=!1,Je=Es.getUniforms(),ws=Wt.uniforms;if(ct.useProgram(Es.program)&&(vd=!0,to=!0,Kc=!0),H.id!==X&&(X=H.id,to=!0),vd||y!==M){Je.setValue(D,"projectionMatrix",M.projectionMatrix),Je.setValue(D,"viewMatrix",M.matrixWorldInverse);let Dn=Je.map.cameraPosition;Dn!==void 0&&Dn.setValue(D,At.setFromMatrixPosition(M.matrixWorld)),Ut.logarithmicDepthBuffer&&Je.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Je.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,to=!0,Kc=!0)}if(k.isSkinnedMesh){Je.setOptional(D,k,"bindMatrix"),Je.setOptional(D,k,"bindMatrixInverse");let Dn=k.skeleton;Dn&&(Ut.floatVertexTextures?(Dn.boneTexture===null&&Dn.computeBoneTexture(),Je.setValue(D,"boneTexture",Dn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(Je.setOptional(D,k,"batchingTexture"),Je.setValue(D,"batchingTexture",k._matricesTexture,b));let jc=V.morphAttributes;if((jc.position!==void 0||jc.normal!==void 0||jc.color!==void 0&&Ut.isWebGL2===!0)&&Vt.update(k,V,Es),(to||Wt.receiveShadow!==k.receiveShadow)&&(Wt.receiveShadow=k.receiveShadow,Je.setValue(D,"receiveShadow",k.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ws.envMap.value=It,ws.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),to&&(Je.setValue(D,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&Og(ws,Kc),lt&&H.fog===!0&&st.refreshFogUniforms(ws,lt),st.refreshMaterialUniforms(ws,H,L,G,pt),br.upload(D,gd(Wt),ws,b)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(br.upload(D,gd(Wt),ws,b),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Je.setValue(D,"center",k.center),Je.setValue(D,"modelViewMatrix",k.modelViewMatrix),Je.setValue(D,"normalMatrix",k.normalMatrix),Je.setValue(D,"modelMatrix",k.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Dn=H.uniformsGroups;for(let Qc=0,kg=Dn.length;Qc<kg;Qc++)if(Ut.isWebGL2){let xd=Dn[Qc];Xt.update(xd,Es),Xt.bind(xd,Es)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Es}function Og(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Bg(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(M,I,V){Bt.get(M.texture).__webglTexture=I,Bt.get(M.depthTexture).__webglTexture=V;let H=Bt.get(M);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(M,I){let V=Bt.get(M);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,V=0){T=M,P=I,A=V;let H=!0,k=null,lt=!1,xt=!1;if(M){let It=Bt.get(M);It.__useDefaultFramebuffer!==void 0?(ct.bindFramebuffer(D.FRAMEBUFFER,null),H=!1):It.__webglFramebuffer===void 0?b.setupRenderTarget(M):It.__hasExternalTextures&&b.rebindTextures(M,Bt.get(M.texture).__webglTexture,Bt.get(M.depthTexture).__webglTexture);let Gt=M.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(xt=!0);let Ft=Bt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ft[I])?k=Ft[I][V]:k=Ft[I],lt=!0):Ut.isWebGL2&&M.samples>0&&b.useMultisampledRTT(M)===!1?k=Bt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ft)?k=Ft[V]:k=Ft,S.copy(M.viewport),N.copy(M.scissor),q=M.scissorTest}else S.copy(Z).multiplyScalar(L).floor(),N.copy($).multiplyScalar(L).floor(),q=rt;if(ct.bindFramebuffer(D.FRAMEBUFFER,k)&&Ut.drawBuffers&&H&&ct.drawBuffers(M,k),ct.viewport(S),ct.scissor(N),ct.setScissorTest(q),lt){let It=Bt.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,It.__webglTexture,V)}else if(xt){let It=Bt.get(M.texture),Gt=I||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.__webglTexture,V||0,Gt)}X=-1},this.readRenderTargetPixels=function(M,I,V,H,k,lt,xt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&xt!==void 0&&(Rt=Rt[xt]),Rt){ct.bindFramebuffer(D.FRAMEBUFFER,Rt);try{let It=M.texture,Gt=It.format,Ft=It.type;if(Gt!==ti&&ft.convert(Gt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let zt=Ft===ao&&(bt.has("EXT_color_buffer_half_float")||Ut.isWebGL2&&bt.has("EXT_color_buffer_float"));if(Ft!==ss&&ft.convert(Ft)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ft===es&&(Ut.isWebGL2||bt.has("OES_texture_float")||bt.has("WEBGL_color_buffer_float")))&&!zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-H&&V>=0&&V<=M.height-k&&D.readPixels(I,V,H,k,ft.convert(Gt),ft.convert(Ft),lt)}finally{let It=T!==null?Bt.get(T).__webglFramebuffer:null;ct.bindFramebuffer(D.FRAMEBUFFER,It)}}},this.copyFramebufferToTexture=function(M,I,V=0){let H=Math.pow(2,-V),k=Math.floor(I.image.width*H),lt=Math.floor(I.image.height*H);b.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,M.x,M.y,k,lt),ct.unbindTexture()},this.copyTextureToTexture=function(M,I,V,H=0){let k=I.image.width,lt=I.image.height,xt=ft.convert(V.format),Rt=ft.convert(V.type);b.setTexture2D(V,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment),I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,H,M.x,M.y,k,lt,xt,Rt,I.image.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,H,M.x,M.y,I.mipmaps[0].width,I.mipmaps[0].height,xt,I.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,H,M.x,M.y,xt,Rt,I.image),H===0&&V.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),ct.unbindTexture()},this.copyTextureToTexture3D=function(M,I,V,H,k=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let lt=M.max.x-M.min.x+1,xt=M.max.y-M.min.y+1,Rt=M.max.z-M.min.z+1,It=ft.convert(H.format),Gt=ft.convert(H.type),Ft;if(H.isData3DTexture)b.setTexture3D(H,0),Ft=D.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)b.setTexture2DArray(H,0),Ft=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let zt=D.getParameter(D.UNPACK_ROW_LENGTH),Ce=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Sn=D.getParameter(D.UNPACK_SKIP_PIXELS),Ge=D.getParameter(D.UNPACK_SKIP_ROWS),Pi=D.getParameter(D.UNPACK_SKIP_IMAGES),Se=V.isCompressedTexture?V.mipmaps[k]:V.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Se.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Se.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,M.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,M.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,M.min.z),V.isDataTexture||V.isData3DTexture?D.texSubImage3D(Ft,k,I.x,I.y,I.z,lt,xt,Rt,It,Gt,Se.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(Ft,k,I.x,I.y,I.z,lt,xt,Rt,It,Se.data)):D.texSubImage3D(Ft,k,I.x,I.y,I.z,lt,xt,Rt,It,Gt,Se),D.pixelStorei(D.UNPACK_ROW_LENGTH,zt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ce),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Sn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ge),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pi),k===0&&H.generateMipmaps&&D.generateMipmap(Ft),ct.unbindTexture()},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),ct.unbindTexture()},this.resetState=function(){P=0,A=0,T=null,ct.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=t===mh?"display-p3":"srgb",n.unpackColorSpace=ne.workingColorSpace===Xa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ze?Ns:Qf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ns?Ze:ei}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},nh=class extends fo{};nh.prototype.isWebGL1Renderer=!0;var za=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}},Va=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Fl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new B,Bs=class e{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)an.fromBufferAttribute(this,n),an.applyMatrix4(t),this.setXYZ(n,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)an.fromBufferAttribute(this,n),an.applyNormalMatrix(t),this.setXYZ(n,an.x,an.y,an.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)an.fromBufferAttribute(this,n),an.transformDirection(t),this.setXYZ(n,an.x,an.y,an.z);return this}setX(t,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Bi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Bi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Bi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Bi(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=re(n,this.array),i=re(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=re(n,this.array),i=re(i,this.array),s=re(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=re(n,this.array),i=re(i,this.array),s=re(s,this.array),r=re(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Xe(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};function xa(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function L2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Cr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break e}o=n.length;break n}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=n[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ih=class extends Cr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jd,endingEnd:jd}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qd:r=t,a=2*n-i;break;case tf:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Qd:o=t,c=2*i-n;break;case tf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=n}let l=(i-n)*.5,h=this.valueSize;this._weightPrev=l/(n-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(i-n)/(s-n),g=_*_,p=g*_,f=-d*p+2*d*g-d*_,E=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*_+1,x=(-1-m)*p+(1.5+m)*g+.5*_,w=m*p-m*g;for(let P=0;P!==a;++P)r[P]=f*o[h+P]+E*o[l+P]+x*o[c+P]+w*o[u+P];return r}},sh=class extends Cr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-n)/(s-n),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},rh=class extends Cr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ri=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xa(n,this.TimeBufferType),this.values=xa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:xa(t.times,Array),values:xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ih(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Ma:n=this.InterpolantFactoryMethodDiscrete;break;case ba:n=this.InterpolantFactoryMethodLinear;break;case ol:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return ol}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&L2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ol,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,m=u+i;for(let _=0;_!==i;++_){let g=n[u+_];if(g!==n[d+_]||g!==n[m+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let m=0;m!==i;++m)n[d+m]=n[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)n[c+l]=n[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=ba;var ks=class extends ri{};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ma;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends ri{};oh.prototype.ValueTypeName="color";var ah=class extends ri{};ah.prototype.ValueTypeName="number";var ch=class extends Cr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-n)/(s-n),l=t*a;for(let h=l+a;l!==h;l+=4)cs.slerpFlat(r,0,o,l-a,o,l,c);return r}},po=class extends ri{InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.DefaultInterpolation=ba;po.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends ri{};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ma;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends ri{};lh.prototype.ValueTypeName="vector";var Hf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},hh=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],_=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}},I2=new hh,mo=class{constructor(t){this.manager=t!==void 0?t:I2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var uh=class extends mo{constructor(t){super(t)}load(t,n,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Hf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){n&&n(o),r.manager.itemEnd(t)},0),o;let a=co("img");function c(){h(),Hf.add(t,this),n&&n(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ha=class extends mo{constructor(t){super(t)}load(t,n,i,s){let r=new Bn,o=new uh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}};var _h="\\[\\]\\.:\\/",U2=new RegExp("["+_h+"]","g"),vh="[^"+_h+"]",D2="[^"+_h.replace("\\.","")+"]",N2=/((?:WC+[\/:])*)/.source.replace("WC",vh),F2=/(WCOD+)?/.source.replace("WCOD",D2),O2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),B2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),k2=new RegExp("^"+N2+F2+O2+B2+"$"),z2=["material","materials","bones","map"],dh=class{constructor(t,n,i){let s=i||_e.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},_e=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(U2,"")}static parseTrackName(t){let n=k2.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);z2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=dh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Lo=typeof self<"u"?self:{};function dm(e){t:{for(var t=["CLOSURE_FLAGS"],n=Lo,i=0;i<t.length;i++)if((n=n[t[i]])==null){t=null;break t}t=n}return(e=t&&t[e])!=null&&e}function Vs(){throw Error("Invalid UTF8")}function hp(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var Ya,xh,H2=typeof TextDecoder<"u",G2,W2=typeof TextEncoder<"u";function fm(e){if(W2)e=(G2||=new TextEncoder).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(128>t)i[n++]=t;else{if(2048>t)i[n++]=t>>6|192;else{if(55296<=t&&57343>=t){if(56319>=t&&s<e.length){let r=e.charCodeAt(++s);if(56320<=r&&57343>=r){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}var Ao,pm=dm(610401301),X2=dm(188588736),up=Lo.navigator;function Ch(e){return!!pm&&!!Ao&&Ao.brands.some((({brand:t})=>t&&t.indexOf(e)!=-1))}function Hn(e){var t;return(t=Lo.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(e)!=-1}function us(){return!!pm&&!!Ao&&0<Ao.brands.length}function yh(){return us()?Ch("Chromium"):(Hn("Chrome")||Hn("CriOS"))&&!(!us()&&Hn("Edge"))||Hn("Silk")}function jh(e){return jh[" "](e),e}Ao=up&&up.userAgentData||null,jh[" "]=function(){};var q2=!us()&&(Hn("Trident")||Hn("MSIE"));!Hn("Android")||yh(),yh(),Hn("Safari")&&(yh()||!us()&&Hn("Coast")||!us()&&Hn("Opera")||!us()&&Hn("Edge")||(us()?Ch("Microsoft Edge"):Hn("Edg/"))||us()&&Ch("Opera"));var mm={},vo=null;function Y2(e){var t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,o){function a(m){for(;c<r.length;){var _=r.charAt(c++),g=vo[_];if(g!=null)return g;if(!/^[\s\xa0]*$/.test(_))throw Error("Unknown base64 encoding at char: "+_)}return m}gm();for(var c=0;;){var l=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&l===-1)break;o(l<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function gm(){if(!vo){vo={};for(var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"],n=0;5>n;n++){var i=e.concat(t[n].split(""));mm[n]=i;for(var s=0;s<i.length;s++){var r=i[s];vo[r]===void 0&&(vo[r]=s)}}}}var _m=typeof Uint8Array<"u",vm=!q2&&typeof btoa=="function";function dp(e){if(!vm){var t;t===void 0&&(t=0),gm(),t=mm[t];var n=Array(Math.floor(e.length/3)),i=t[64]||"";let c=0,l=0;for(;c<e.length-2;c+=3){var s=e[c],r=e[c+1],o=e[c+2],a=t[s>>2];s=t[(3&s)<<4|r>>4],r=t[(15&r)<<2|o>>6],o=t[63&o],n[l++]=a+s+r+o}switch(a=0,o=i,e.length-c){case 2:o=t[(15&(a=e[c+1]))<<2]||i;case 1:e=e[c],n[l]=t[e>>2]+t[(3&e)<<4|a>>4]+o+i}return n.join("")}for(t="",n=0,i=e.length-10240;n<i;)t+=String.fromCharCode.apply(null,e.subarray(n,n+=10240));return t+=String.fromCharCode.apply(null,n?e.subarray(n):e),btoa(t)}var fp=/[-_.]/g,Z2={"-":"+",_:"/",".":"="};function $2(e){return Z2[e]||""}function xm(e){if(!vm)return Y2(e);fp.test(e)&&(e=e.replace(fp,$2)),e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Io(e){return _m&&e!=null&&e instanceof Uint8Array}var J2;function _c(){return J2||=new Uint8Array(0)}var Dr={},K2;function ym(e){if(e!==Dr)throw Error("illegal external caller")}function qs(){return K2||=new Gi(null,Dr)}function Qh(e){ym(Dr);var t=e.g;return(t=t==null||Io(t)?t:typeof t=="string"?xm(t):null)==null?t:e.g=t}var Gi=class{constructor(e,t){if(ym(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}h(){let e=Qh(this);return e?new Uint8Array(e):_c()}};function Mm(e,t){return Error(`Invalid wire type: ${e} (at position ${t})`)}function tu(){return Error("Failed to read varint, encoding is invalid.")}function bm(e,t){return Error(`Tried to read past the end of the data ${t} > ${e}`)}function eu(e){if(typeof e=="string")return{buffer:xm(e),P:!1};if(Array.isArray(e))return{buffer:new Uint8Array(e),P:!1};if(e.constructor===Uint8Array)return{buffer:e,P:!1};if(e.constructor===ArrayBuffer)return{buffer:new Uint8Array(e),P:!1};if(e.constructor===Gi)return{buffer:Qh(e)||_c(),P:!0};if(e instanceof Uint8Array)return{buffer:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),P:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function nu(){return typeof BigInt=="function"}var j2=typeof Uint8Array.prototype.slice=="function",Sm,fe=0,De=0;function Hs(e){let t=0>e,n=(e=Math.abs(e))>>>0;if(e=Math.floor((e-n)/4294967296),t){let[i,s]=ru(n,e);e=s,n=i}fe=n>>>0,De=e>>>0}function iu(e){let t=Sm||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+e,!0),De=0,fe=t.getUint32(0,!0)}function Ph(e,t){return 4294967296*t+(e>>>0)}function su(e,t){let n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),e=Ph(e,t),n?-e:e}function oc(e,t){if(e>>>=0,2097151>=(t>>>=0))var n=""+(4294967296*t+e);else nu()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,1e7<=e&&(n+=Math.floor(e/1e7),e%=1e7),1e7<=n&&(t+=Math.floor(n/1e7),n%=1e7),n=t+pp(n)+pp(e));return n}function pp(e){return e=String(e),"0000000".slice(e.length)+e}function Em(){var e=fe,t=De;if(2147483648&t)if(nu())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=ru(e,t);e="-"+oc(n,i)}else e=oc(e,t);return e}function vc(e){if(16>e.length)Hs(Number(e));else if(nu())e=BigInt(e),fe=Number(e&BigInt(4294967295))>>>0,De=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");De=fe=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));De*=1e6,fe=1e6*fe+r,4294967296<=fe&&(De+=Math.trunc(fe/4294967296),De>>>=0,fe>>>=0)}if(t){let[i,s]=ru(fe,De);fe=i,De=s}}}function ru(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function ou(e,t){let n,i=0,s=0,r=0,o=e.h,a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(32>r&&128&n);for(32<r&&(s|=(127&n)>>4),r=3;32>r&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(Gs(e,a),128>n)return t(i>>>0,s>>>0);throw tu()}function au(e){let t=0,n=e.g,i=n+10,s=e.h;for(;n<i;){let r=s[n++];if(t|=r,(128&r)==0)return Gs(e,n),!!(127&t)}throw tu()}function fs(e){let t=e.h,n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw tu();return Gs(e,n),s}function ps(e){return fs(e)>>>0}function Lh(e){var t=e.h;let n=e.g,i=t[n],s=t[n+1],r=t[n+2];return t=t[n+3],Gs(e,e.g+4),(i<<0|s<<8|r<<16|t<<24)>>>0}function Ih(e){var t=Lh(e);e=2*(t>>31)+1;let n=t>>>23&255;return t&=8388607,n==255?t?NaN:1/0*e:n==0?e*Math.pow(2,-149)*t:e*Math.pow(2,n-150)*(t+Math.pow(2,23))}function Q2(e){return fs(e)}function Mh(e,t,{ca:n=!1}={}){e.ca=n,t&&(t=eu(t),e.h=t.buffer,e.m=t.P,e.j=0,e.l=e.h.length,e.g=e.j)}function Gs(e,t){if(e.g=t,t>e.l)throw bm(e.l,t)}function wm(e,t){if(0>t)throw Error(`Tried to read a negative byte length: ${t}`);let n=e.g,i=n+t;if(i>e.l)throw bm(t,e.l-n);return e.g=i,n}function Tm(e,t){if(t==0)return qs();var n=wm(e,t);return e.ca&&e.m?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?_c():j2?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?qs():new Gi(n,Dr)}var mp=[];function Am(e){var t=e.g;if(t.g==t.l)return!1;e.l=e.g.g;var n=ps(e.g);if(t=n>>>3,!(0<=(n&=7)&&5>=n))throw Mm(n,e.l);if(1>t)throw Error(`Invalid field number: ${t} (at position ${e.l})`);return e.m=t,e.h=n,!0}function ja(e){switch(e.h){case 0:e.h!=0?ja(e):au(e.g);break;case 1:Gs(e=e.g,e.g+8);break;case 2:if(e.h!=2)ja(e);else{var t=ps(e.g);Gs(e=e.g,e.g+t)}break;case 5:Gs(e=e.g,e.g+4);break;case 3:for(t=e.m;;){if(!Am(e))throw Error("Unmatched start-group tag: stream EOF");if(e.h==4){if(e.m!=t)throw Error("Unmatched end-group tag");break}ja(e)}break;default:throw Mm(e.h,e.l)}}function Uo(e,t,n){let i=e.g.l,s=ps(e.g),r=e.g.g+s,o=r-i;if(0>=o&&(e.g.l=r,n(t,e,void 0,void 0,void 0),o=r-e.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return e.g.g=r,e.g.l=i,t}function cu(e){var t=ps(e.g),n=wm(e=e.g,t);if(e=e.h,H2){var i,s=e;(i=xh)||(i=xh=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(Ya===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Ya=!0}catch{Ya=!1}}throw!Ya&&(xh=void 0),a}}else{t=(r=n)+t,n=[];let a,c=null;for(;r<t;){var o=e[r++];128>o?n.push(o):224>o?r>=t?Vs():(a=e[r++],194>o||(192&a)!=128?(r--,Vs()):n.push((31&o)<<6|63&a)):240>o?r>=t-1?Vs():(a=e[r++],(192&a)!=128||o===224&&160>a||o===237&&160<=a||(192&(i=e[r++]))!=128?(r--,Vs()):n.push((15&o)<<12|(63&a)<<6|63&i)):244>=o?r>=t-2?Vs():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,Vs()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):Vs(),8192<=n.length&&(c=hp(c,n),n.length=0)}r=hp(c,n)}return r}function Rm(e){let t=ps(e.g);return Tm(e.g,t)}function xc(e,t,n){var i=ps(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var Za=[];function gp(e){return e?/^\d+$/.test(e)?(vc(e),new _p(fe,De)):null:tM||=new _p(0,0)}var _p=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},tM;function vp(e){return e?/^-?\d+$/.test(e)?(vc(e),new xp(fe,De)):null:eM||=new xp(0,0)}var xp=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},eM;function ac(e,t,n){for(;0<n||127<t;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function Do(e,t){for(;127<t;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function yc(e,t){if(0<=t)Do(e,t);else{for(let n=0;9>n;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Ro(e,t){e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Nr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function Xn(e,t,n){Do(e.g,8*t+n)}function lu(e,t){return Xn(e,t,2),t=e.g.end(),Nr(e,t),t.push(e.h),t}function hu(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;127<n;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function Mc(e,t,n){Xn(e,t,2),Do(e.g,n.length),Nr(e,e.g.end()),Nr(e,n)}function Uh(e,t,n,i){n!=null&&(t=lu(e,t),i(n,e),hu(e,t))}var ms=class{constructor(t,n,i,s){this.g=t,this.h=n,this.l=i,this.pa=s}};function Cn(e){return Array.prototype.slice.call(e)}function bc(e){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?Symbol():e}var yi=bc(),yp=bc("0di"),bh=bc("2ex"),Mp=bc("0dg"),uu=yi?(e,t)=>{e[yi]|=t}:(e,t)=>{e.g!==void 0?e.g|=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}})},cc=yi?(e,t)=>{e[yi]&=~t}:(e,t)=>{e.g!==void 0&&(e.g&=~t)};function tn(e,t,n){return n?e|t:e&~t}var Te=yi?e=>0|e[yi]:e=>0|e.g,te=yi?e=>e[yi]:e=>e.g,we=yi?(e,t)=>(e[yi]=t,e):(e,t)=>(e.g!==void 0?e.g=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}}),e);function Gr(e){return uu(e,34),e}function nM(e,t){we(t,-14591&(0|e))}function Dh(e,t){we(t,-14557&(34|e))}function Cm(e){return(e=e>>14&1023)===0?536870912:e}var du,No={},Pm={};function bp(e){return!(!e||typeof e!="object"||e.Ja!==Pm)}function fu(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&e.constructor===Object}function pu(e,t,n){if(e!=null){if(typeof e=="string")e=e?new Gi(e,Dr):qs();else if(e.constructor!==Gi)if(Io(e))e=e.length?new Gi(n?e:new Uint8Array(e),Dr):qs();else{if(!t)throw Error();e=void 0}}return e}function lc(e,t,n){if(!Array.isArray(e)||e.length)return!1;let i=Te(e);return!!(1&i)||!(!t||!(Array.isArray(t)?t.includes(n):t.has(n)))&&(we(e,1|i),!0)}var Sp=[];function Ei(e){if(2&e)throw Error()}we(Sp,55),du=Object.freeze(Sp);var hc=class e{constructor(t,n,i){this.l=0,this.g=t,this.h=n,this.m=i}next(){if(this.l<this.g.length){let t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new e(this.g,this.h,this.m)}},ds,iM,sM;function Lm(e,t){(t=ds?t[ds]:void 0)&&(e[ds]=Cn(t))}function Im(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function Um(){let e=Error();Im(e,"incident"),(function(t){Lo.setTimeout((()=>{throw t}),0)})(e)}function Nh(e){return Im(e=Error(e),"warning"),e}function ys(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Dm(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}Object.freeze(new class{}),Object.freeze(new class{});var rM=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Sc(e){let t=typeof e;return t==="number"?Number.isFinite(e):t==="string"&&rM.test(e)}function Wr(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?0|e:void 0}function oM(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?e>>>0:void 0}function Ep(e){return e[0]!=="-"&&(20>e.length||e.length===20&&184467>Number(e.substring(0,6)))}function Nm(e){return e[0]==="-"?20>e.length||e.length===20&&-922337<Number(e.substring(0,7)):19>e.length||e.length===19&&922337>Number(e.substring(0,6))}function mu(e){return e=Math.trunc(e),Number.isSafeInteger(e)||(Hs(e),e=su(fe,De)),e}function gu(e){var t=Math.trunc(Number(e));return Number.isSafeInteger(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Nm(e)||(vc(e),e=Em()),e)}function uc(e){return e==null?e:Sc(e)?typeof e=="number"?mu(e):gu(e):void 0}function Fo(e){if(typeof e!="string")throw Error();return e}function Xr(e){if(e!=null&&typeof e!="string")throw Error();return e}function Ws(e){return e==null||typeof e=="string"?e:void 0}function _u(e,t,n,i){if(e!=null&&typeof e=="object"&&e.X===No)return e;if(!Array.isArray(e))return n?2&i?(e=t[yp])?t=e:(Gr((e=new t).s),t=t[yp]=e):t=new t:t=void 0,t;let s=n=Te(e);return s===0&&(s|=32&i),s|=2&i,s!==n&&we(e,s),new t(e)}function aM(e,t,n){if(t){var i=!!i;if(!Sc(t=e))throw Nh("int64");typeof t=="string"?i=gu(t):i?(i=Math.trunc(t),Number.isSafeInteger(i)?i=String(i):Nm(t=String(i))?i=t:(Hs(i),i=Em())):i=mu(t)}else i=uc(e);return typeof(n=(e=i)==null?n?0:void 0:e)=="string"&&(i=+n,Number.isSafeInteger(i))?i:n}var dc,vu,cM;function fc(e){switch(typeof e){case"boolean":return vu||=[0,void 0,!0];case"number":return 0<e?void 0:e===0?cM||=[0,void 0]:[-e,void 0];case"string":return[0,e];case"object":return e}}function Xs(e,t){return Fm(e,t[0],t[1])}function Fm(e,t,n){if(e==null&&(e=dc),dc=void 0,e==null){var i=96;n?(e=[n],i|=512):e=[],t&&(i=-16760833&i|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(2048&(i=Te(e)))throw Error("farr");if(64&i)return e;if(i|=64,n&&(i|=512,n!==e[0]))throw Error("mid");t:{let s=(n=e).length;if(s){let r=s-1;if(fu(n[r])){if(1024<=(t=r-(+!!(512&(i|=256))-1)))throw Error("pvtlmt");i=-16760833&i|(1023&t)<<14;break t}}if(t){if(1024<(t=Math.max(t,s-(+!!(512&i)-1))))throw Error("spvt");i=-16760833&i|(1023&t)<<14}}}return we(e,i),e}var lM={},hM=(function(){try{return jh(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),yo=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}},uM=hM?(Object.setPrototypeOf(yo.prototype,Map.prototype),Object.defineProperties(yo.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),yo):class extends Map{constructor(){super()}};function wp(e){return e}function Sh(e){if(2&e.N)throw Error("Cannot mutate an immutable Map")}var Wn=class extends uM{constructor(e,t,n=wp,i=wp){super();let s=Te(e);s|=64,we(e,s),this.N=s,this.U=t,this.S=n,this.Z=this.U?dM:i;for(let r=0;r<e.length;r++){let o=e[r],a=n(o[0],!1,!0),c=o[1];t?c===void 0&&(c=null):c=i(o[1],!1,!0,void 0,void 0,s),super.set(a,c)}}oa(e=Tp){if(this.size!==0)return this.Y(e)}Y(e=Tp){let t=[],n=super.entries();for(var i;!(i=n.next()).done;)(i=i.value)[0]=e(i[0]),i[1]=e(i[1]),t.push(i);return t}clear(){Sh(this),super.clear()}delete(e){return Sh(this),super.delete(this.S(e,!0,!1))}entries(){var e=this.na();return new hc(e,fM,this)}keys(){return this.Ia()}values(){var e=this.na();return new hc(e,Wn.prototype.get,this)}forEach(e,t){super.forEach(((n,i)=>{e.call(t,this.get(i),i,this)}))}set(e,t){return Sh(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.Z(t,!0,!0,this.U,!1,this.N))}Oa(e){let t=this.S(e[0],!1,!0);e=e[1],e=this.U?e===void 0?null:e:this.Z(e,!1,!0,void 0,!1,this.N),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.U;return n?((n=this.Z(t,!1,!0,n,this.ta,this.N))!==t&&super.set(e,n),n):t}}na(){return Array.from(super.keys())}Ia(){return super.keys()}[Symbol.iterator](){return this.entries()}};function dM(e,t,n,i,s,r){return e=_u(e,i,n,r),s&&(e=wc(e)),e}function Tp(e){return e}function fM(e){return[e,this.get(e)]}var pM;function Ap(){return pM||=new Wn(Gr([]),void 0,void 0,void 0,lM)}function xu(e,t,n,i,s){if(e!=null){if(Array.isArray(e))e=lc(e,void 0,0)?void 0:s&&2&Te(e)?e:Ec(e,t,n,i!==void 0,s);else if(fu(e)){let r={};for(let o in e)r[o]=xu(e[o],t,n,i,s);e=r}else e=t(e,i);return e}}function Ec(e,t,n,i,s){let r=i||n?Te(e):0;i=i?!!(32&r):void 0;let o=Cn(e);for(let a=0;a<o.length;a++)o[a]=xu(o[a],t,n,i,s);return n&&(Lm(o,e),n(r,o)),o}function mM(e){return xu(e,yu,void 0,void 0,!1)}function yu(e){return e.X===No?e.toJSON():e instanceof Wn?e.oa(mM):(function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(lc(t,void 0,0))return}else{if(Io(t))return dp(t);if(t instanceof Gi){let n=t.g;return n==null?"":typeof n=="string"?n:t.g=dp(n)}if(t instanceof Wn)return t.oa()}}return t})(e)}function Fh(e,t,n=Dh){if(e!=null){if(_m&&e instanceof Uint8Array)return t?e:new Uint8Array(e);if(Array.isArray(e)){var i=Te(e);return 2&i||(t&&=i===0||!!(32&i)&&!(64&i||!(16&i)),e=t?we(e,-12293&(34|i)):Ec(e,Fh,4&i?Dh:n,!0,!0)),e}return e.X===No?(n=e.s,e=2&(i=te(n))?e:Mu(e,n,i,!0)):e instanceof Wn&&!(2&e.N)&&(n=Gr(e.Y(Fh)),e=new Wn(n,e.U,e.S,e.Z)),e}}function Mu(e,t,n,i){return e=e.constructor,dc=t=Om(t,n,i),t=new e(t),dc=void 0,t}function Om(e,t,n){let i=n||2&t?Dh:nM,s=!!(32&t);return e=(function(r,o,a){let c=Cn(r);var l=c.length;let h=256&o?c[l-1]:void 0;for(l+=h?-1:0,o=512&o?1:0;o<l;o++)c[o]=a(c[o]);if(h){o=c[o]={};for(let u in h)o[u]=a(h[u])}return Lm(c,r),c})(e,t,(r=>Fh(r,s,i))),uu(e,32|(n?2:0)),e}function wc(e){let t=e.s,n=te(t);return 2&n?Mu(e,t,n,!1):e}function Bm(e,t,n,i){return!(4&t)||n!=null&&(!i&&n===0&&(4096&t||8192&t)&&5>(e.constructor[Mp]=1+(0|e.constructor[Mp]))&&Um(),n!==0&&!(n&t))}function gs(e,t){return wi(e=e.s,te(e),t)}function Rp(e,t,n,i){if(!(0>(t=i+(+!!(512&t)-1))||t>=e.length||t>=n))return e[t]}function wi(e,t,n,i){if(n===-1)return null;let s=Cm(t);if(!(n>=s)){var r=e.length;return i&&256&t&&(i=e[r-1][n])!=null?(Rp(e,t,s,n)&&bh!=null&&(4<=(t=(e=sM??={})[bh]||0)||(e[bh]=t+1,Um())),i):Rp(e,t,s,n)}return 256&t?e[e.length-1][n]:void 0}function he(e,t,n,i){let s=e.s,r=te(s);return Ei(r),pe(s,r,t,n,i),e}function pe(e,t,n,i,s){let r=Cm(t);if(n>=r||s){let o=t;if(256&t)s=e[e.length-1];else{if(i==null)return o;s=e[r+(+!!(512&t)-1)]={},o|=256}return s[n]=i,n<r&&(e[n+(+!!(512&t)-1)]=void 0),o!==t&&we(e,o),o}return e[n+(+!!(512&t)-1)]=i,256&t&&n in(e=e[e.length-1])&&delete e[n],t}function qr(e,t,n,i,s){var r=2&t;let o=wi(e,t,n,s);Array.isArray(o)||(o=du);let a=!(2&i);i=!(1&i);let c=!!(32&t),l=Te(o);return l!==0||!c||r||a?1&l||(l|=1,we(o,l)):(l|=33,we(o,l)),r?(e=!1,2&l||(Gr(o),e=!!(4&l)),(i||e)&&Object.freeze(o)):(r=!!(2&l)||!!(2048&l),i&&r?(o=Cn(o),i=1,c&&!a&&(i|=32),we(o,i),pe(e,t,n,o,s)):a&&32&l&&!r&&cc(o,32)),o}function Qa(e,t){e=e.s;let n=te(e),i=wi(e,n,t),s=ys(i);return s!=null&&s!==i&&pe(e,n,t,s),s}function km(e){e=e.s;let t=te(e),n=wi(e,t,1),i=pu(n,!0,!!(34&t));return i!=null&&i!==n&&pe(e,t,1,i),i}function Ir(e,t,n){let i=e.s,s=te(i),r=2&s?1:2,o=zm(i,s,t);var a=Te(o);if(Bm(e,a,void 0,!1)){(4&a||Object.isFrozen(o))&&(o=Cn(o),a=Ys(a,s),s=pe(i,s,t,o));let c=e=0;for(;e<o.length;e++){let l=n(o[e]);l!=null&&(o[c++]=l)}c<e&&(o.length=c),a=tn(a=Vm(a,s),20,!0),a=tn(a,4096,!1),a=tn(a,8192,!1),we(o,a),2&a&&Object.freeze(o)}return Mo(a)||(n=a,(a=(e=r===1||r===4&&!!(32&a))?tn(a,2,!0):Fr(a,s,!1))!==n&&we(o,a),e&&Object.freeze(o)),r===2&&Mo(a)&&(o=Cn(o),a=Fr(a=Ys(a,s),s,!1),we(o,a),pe(i,s,t,o)),o}function zm(e,t,n){return e=wi(e,t,n),Array.isArray(e)?e:du}function Vm(e,t){return e===0&&(e=Ys(e,t)),tn(e,1,!0)}function Mo(e){return!!(2&e)&&!!(4&e)||!!(2048&e)}function Hm(e){e=Cn(e);for(let t=0;t<e.length;t++){let n=e[t]=Cn(e[t]);Array.isArray(n[1])&&(n[1]=Gr(n[1]))}return e}function pc(e,t,n){{let a=e.s,c=te(a);if(Ei(c),n==null)pe(a,c,t);else{var i,s=Te(n),r=s,o=!!(2&s)||Object.isFrozen(n);if((i=!o)&&(i=!1),Bm(e,s))for(s=21,o&&(n=Cn(n),r=0,s=Fr(s=Ys(s,c),c,!0)),e=0;e<n.length;e++)n[e]=Fo(n[e]);i&&(n=Cn(n),r=0,s=Fr(s=Ys(s,c),c,!0)),s!==r&&we(n,s),pe(a,c,t,n)}}}function Oh(e,t,n,i){e=e.s;let s=te(e);Ei(s),pe(e,s,t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Oo(e,t,n,i){let s=te(e);Ei(s),e=qr(e,s,t,2),i=n(i,!!(4&(t=Te(e)))&&!!(4096&t)),e.push(i)}function gM(e){return e}function Eh(e,t){return bu(e=e.s,te(e),T0)===t?t:-1}function bu(e,t,n){let i=0;for(let s=0;s<n.length;s++){let r=n[s];wi(e,t,r)!=null&&(i!==0&&(t=pe(e,t,i)),i=r)}return i}function Su(e,t,n,i){let s=te(e);Ei(s);let r=wi(e,s,n,i),o;if(r!=null&&r.X===No)return(t=wc(r))!==r&&pe(e,s,n,t,i),t.s;if(Array.isArray(r)){let a=Te(r);o=2&a?Om(r,a,!1):r,o=Xs(o,t)}else o=Xs(void 0,t);return o!==r&&pe(e,s,n,o,i),o}function Gm(e,t,n,i){e=e.s;let s=te(e),r=wi(e,s,n,i);return(t=_u(r,t,!1,s))!==r&&t!=null&&pe(e,s,n,t,i),t}function Jt(e,t,n,i=!1){if((t=Gm(e,t,n,i))==null)return t;e=e.s;let s=te(e);if(!(2&s)){let r=wc(t);r!==t&&pe(e,s,n,t=r,i)}return t}function Wm(e,t,n,i,s,r){var o=2,a=!!(2&t);o=a?1:o,s=!!s,r&&=!a,a=zm(e,t,i);var c=Te(a);let l=!!(4&c);if(!l){var h=a,u=t;let d=!!(2&(c=Vm(c,t)));d&&(u=tn(u,2,!0));let m=!d,_=!0,g=0,p=0;for(;g<h.length;g++){let f=_u(h[g],n,!1,u);if(f instanceof n){if(!d){let E=!!(2&Te(f.s));m&&=!E,_&&=E}h[p++]=f}}p<g&&(h.length=p),c=tn(c,4,!0),c=tn(c,16,_),c=tn(c,8,m),we(h,c),d&&Object.freeze(h)}if(r&&!(8&c||!a.length&&(o===1||o===4&&32&c))){for(Mo(c)&&(a=Cn(a),c=Ys(c,t),t=pe(e,t,i,a)),n=a,r=c,h=0;h<n.length;h++)(c=n[h])!==(u=wc(c))&&(n[h]=u);r=tn(r,8,!0),r=tn(r,16,!n.length),we(n,r),c=r}return Mo(c)||(n=c,(c=(r=o===1||o===4&&!!(32&c))?tn(c,!a.length||16&c&&(!l||32&c)?2:2048,!0):Fr(c,t,s))!==n&&we(a,c),r&&Object.freeze(a)),o===2&&Mo(c)&&(a=Cn(a),c=Fr(c=Ys(c,t),t,s),we(a,c),pe(e,t,i,a)),a}function Xi(e,t,n){e=e.s;let i=te(e);return Wm(e,i,t,n,!1,!(2&i))}function yt(e,t,n,i,s){return i==null&&(i=void 0),he(e,n,i,s)}function bo(e,t,n,i){i==null&&(i=void 0),e=e.s;let s=te(e);Ei(s),(n=bu(e,s,n))&&n!==t&&i!=null&&(s=pe(e,s,n)),pe(e,s,t,i)}function Ys(e,t){return e=tn(e,2,!!(2&t)),e=tn(e,32,!0),tn(e,2048,!1)}function Fr(e,t,n){return 32&t&&n||(e=tn(e,32,!1)),e}function mc(e,t,n,i){e=e.s;let s=te(e);Ei(s),t=Wm(e,s,n,t,!0),n=i??new n,t.push(n),2&Te(n.s)?cc(t,8):cc(t,16)}function Gn(e,t){return Wr(gs(e,t))}function oi(e,t){return e??t}function Pe(e,t){return oi(Qa(e,t),0)}function Mi(e,t){return oi(Ws(gs(e,t)),"")}function Co(e,t,n){if(n!=null&&typeof n!="boolean")throw e=typeof n,Error(`Expected boolean but got ${e!="object"?e:n?Array.isArray(n)?"array":e:"null"}: ${n}`);he(e,t,n)}function bi(e,t,n){if(n!=null){if(typeof n!="number"||!Number.isFinite(n))throw Nh("int32");n|=0}he(e,t,n)}function gt(e,t,n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);he(e,t,n)}function ai(e,t,n){t.g?t.m(e,t.g,t.h,n,!0):t.m(e,t.h,n,!0)}Wn.prototype.toJSON=void 0,Wn.prototype.Ja=Pm;var mt=class{constructor(e,t){this.s=Fm(e,t)}toJSON(){return Xm(this,Ec(this.s,yu,void 0,void 0,!1),!0)}l(){var e=M3;return e.g?e.l(this,e.g,e.h,!0):e.l(this,e.h,e.defaultValue,!0)}clone(){let e=this.s;return Mu(this,e,te(e),!1)}P(){return!!(2&Te(this.s))}};function Xm(e,t,n){var i=X2?void 0:e.constructor.B;let s=te(n?e.s:t);if(!(e=t.length))return t;let r,o;if(fu(n=t[e-1])){t:{var a=n;let h={},u=!1;for(var c in a){let d=a[c];if(Array.isArray(d)){let m=d;(lc(d,i,+c)||bp(d)&&d.size===0)&&(d=null),d!=m&&(u=!0)}d!=null?h[c]=d:u=!0}if(u){for(var l in h){a=h;break t}a=null}}a!=n&&(r=!0),e--}for(c=+!!(512&s)-1;0<e&&(n=t[l=e-1],l-=c,n==null||lc(n,i,l)||bp(n)&&n.size===0);e--)o=!0;return(r||o)&&(t=Array.prototype.slice.call(t,0,e),a&&t.push(a)),t}function qm(e){return Array.isArray(e)?e[0]instanceof ms?e:[AM,e]:[e,void 0]}function Yr(e,t){if(Array.isArray(t)){var n=Te(t);if(4&n)return t;for(var i=0,s=0;i<t.length;i++){let r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),we(t,-12289&(5|n)),2&n&&Object.freeze(t),t}}mt.prototype.X=No,mt.prototype.toString=function(){return Xm(this,this.s,!1).toString()};var Cp=Symbol();function Eu(e){let t=e[Cp];if(!t){let n=Zm(e),i=Tu(e),s=i.l;t=s?(r,o)=>s(r,o,i):(r,o)=>{for(;Am(o)&&o.h!=4;){var a=o.m,c=i[a];if(!c){var l=i.ea;l&&(l=l[a])&&(c=i[a]=_M(l))}c&&c(o,r,a)||(a=(c=o).l,ja(c),c.ia?c=void 0:(l=c.g.g-a,c.g.g=a,c=Tm(c.g,l)),a=r,c&&(ds||=Symbol(),(l=a[ds])?l.push(c):a[ds]=[c]))}n===Ym||n===tc||n.j||(r[iM||=Symbol()]=n)},e[Cp]=t}return t}function _M(e){let t=(e=qm(e))[0].g;if(e=e[1]){let n=Eu(e),i=Tu(e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}var So=class{},Ym,tc,Eo=Symbol();function vM(e,t,n){let i=n[1],s;if(i){let r=i[Eo];s=r?r.T:fc(i[0]),e[t]=r??i}s&&s===vu?(e.g||(e.g=new Set)).add(t):n[0]&&(e.h||(e.h=new Set)).add(t)}function Pp(e,t){return[e.l,!t||0<t[0]?void 0:t]}function Zm(e){var t=e[Eo];if(t)return t;if(!(t=wu(e,e[Eo]=new So,Pp,Pp,vM)).ea&&!t.h&&!t.g){let n=!0;for(let i in t)isNaN(i)||(n=!1);n?(fc(e[0])===vu?tc?t=tc:((t=new So).T=fc(!0),t=tc=t):t=Ym||=new So,t=e[Eo]=t):t.j=!0}return t}function xM(e,t,n){e[t]=n}function wu(e,t,n,i,s=xM){t.T=fc(e[0]);let r=0;var o=e[++r];o&&o.constructor===Object&&(t.ea=o,typeof(o=e[++r])=="function"&&(t.l=o,t.m=e[++r],o=e[++r]));let a={};for(;Array.isArray(o)&&typeof o[0]=="number"&&0<o[0];){for(var c=0;c<o.length;c++)a[o[c]]=o;o=e[++r]}for(c=1;o!==void 0;){let u;typeof o=="number"&&(c+=o,o=e[++r]);var l=void 0;if(o instanceof ms?u=o:(u=RM,r--),u.pa){o=e[++r],l=e;var h=r;typeof o=="function"&&(o=o(),l[h]=o),l=o}for(h=c+1,typeof(o=e[++r])=="number"&&0>o&&(h-=o,o=e[++r]);c<h;c++){let d=a[c];s(t,c,l?i(u,l,d):n(u,d))}}return t}var Lp=Symbol();function $m(e){let t=e[Lp];if(!t){let n=Tc(e);t=(i,s)=>Km(i,s,n),e[Lp]=t}return t}var Bh=Symbol();function yM(e){return e.h}function MM(e,t){let n,i,s=e.h;return(r,o,a)=>s(r,o,a,i||=Tc(t).T,n||=$m(t))}function Tc(e){let t=e[Bh];return t||(t=wu(e,e[Bh]={},yM,MM),Jm(e),t)}var kh=Symbol();function bM(e,t){let n=e.g;return t?(i,s,r)=>n(i,s,r,t):n}function SM(e,t,n){let i=e.g,s,r;return(o,a,c)=>i(o,a,c,r||=Tu(t).T,s||=Eu(t),n)}function Tu(e){let t=e[kh];return t||(Zm(e),t=wu(e,e[kh]={},bM,SM),Jm(e),t)}function Jm(e){kh in e&&Eo in e&&Bh in e&&(e.length=0)}function Ip(e,t){var n=e[t];if(n)return n;if((n=e.ea)&&(n=n[t])){var i=(n=qm(n))[0].h;if(n=n[1]){let s=$m(n),r=Tc(n).T;n=(n=e.m)?n(r,s):(o,a,c)=>i(o,a,c,r,s)}else n=i;return e[t]=n}}function Km(e,t,n){for(var i=te(e),s=+!!(512&i)-1,r=e.length,o=512&i?1:0,a=r+(256&i?-1:0);o<a;o++){let c=e[o];if(c==null)continue;let l=o-s,h=Ip(n,l);h&&h(t,c,l)}if(256&i){i=e[r-1];for(let c in i)s=+c,Number.isNaN(s)||(r=i[c])!=null&&(a=Ip(n,s))&&a(t,r,s)}if(e=ds?e[ds]:void 0)for(Nr(t,t.g.end()),n=0;n<e.length;n++)Nr(t,Qh(e[n])||_c())}function Mn(e,t){return new ms(e,t,!1,!1)}function Zr(e,t){return new ms(e,t,!0,!1)}function Ac(e,t){return new ms(e,t,!1,!0)}function bn(e,t,n){pe(e,te(e),t,n)}var EM=Ac((function(e,t,n,i,s){return e.h===2&&(e=Uo(e,Xs([void 0,void 0],i),s),Ei(i=te(t)),(s=wi(t,i,n))instanceof Wn?(2&s.N)!=0?((s=s.Y()).push(e),pe(t,i,n,s)):s.Oa(e):Array.isArray(s)?(2&Te(s)&&pe(t,i,n,s=Hm(s)),s.push(e)):pe(t,i,n,[e]),!0)}),(function(e,t,n,i,s){if(t instanceof Wn)t.forEach(((r,o)=>{Uh(e,n,Xs([o,r],i),s)}));else if(Array.isArray(t))for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&Uh(e,n,Xs(o,i),s)}}));function jm(e,t,n){t:if(t!=null){if(Sc(t)){if(typeof t=="string"){t=gu(t);break t}if(typeof t=="number"){t=mu(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&vp(t),t!=null&&(Xn(e,n,0),typeof t=="number"?(e=e.g,Hs(t),ac(e,fe,De)):(n=vp(t),ac(e.g,n.h,n.g))))}function Qm(e,t,n){(t=Wr(t))!=null&&t!=null&&(Xn(e,n,0),yc(e.g,t))}function t0(e,t,n){(t=Dm(t))!=null&&(Xn(e,n,0),e.g.g.push(t?1:0))}function e0(e,t,n){(t=Ws(t))!=null&&Mc(e,n,fm(t))}function Rc(e,t,n,i,s){Uh(e,n,t instanceof mt?t.s:Array.isArray(t)?Xs(t,i):void 0,s)}function n0(e,t,n){(t=t==null||typeof t=="string"||Io(t)||t instanceof Gi?t:void 0)!=null&&Mc(e,n,eu(t).buffer)}function i0(e,t,n){return(e.h===5||e.h===2)&&(t=qr(t,te(t),n,2,!1),e.h==2?xc(e,Ih,t):t.push(Ih(e.g)),!0)}var Ne,Wi=Mn((function(e,t,n){if(e.h!==1)return!1;var i=e.g;e=Lh(i);let s=Lh(i);i=2*(s>>31)+1;let r=s>>>20&2047;return e=4294967296*(1048575&s)+e,bn(t,n,r==2047?e?NaN:1/0*i:r==0?i*Math.pow(2,-1074)*e:i*Math.pow(2,r-1075)*(e+4503599627370496)),!0}),(function(e,t,n){(t=ys(t))!=null&&(Xn(e,n,1),e=e.g,(n=Sm||=new DataView(new ArrayBuffer(8))).setFloat64(0,+t,!0),fe=n.getUint32(0,!0),De=n.getUint32(4,!0),Ro(e,fe),Ro(e,De))})),ze=Mn((function(e,t,n){return e.h===5&&(bn(t,n,Ih(e.g)),!0)}),(function(e,t,n){(t=ys(t))!=null&&(Xn(e,n,5),e=e.g,iu(t),Ro(e,fe))})),wM=Zr(i0,(function(e,t,n){if((t=Yr(ys,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(Xn(i,s,5),i=i.g,iu(r),Ro(i,fe))}})),Au=Zr(i0,(function(e,t,n){if((t=Yr(ys,t))!=null&&t.length){Xn(e,n,2),Do(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,iu(t[i]),Ro(n,fe)}})),_s=Mn((function(e,t,n){return e.h===0&&(bn(t,n,ou(e.g,su)),!0)}),jm),wh=Mn((function(e,t,n){return e.h===0&&(bn(t,n,(e=ou(e.g,su))===0?void 0:e),!0)}),jm),TM=Mn((function(e,t,n){return e.h===0&&(bn(t,n,ou(e.g,Ph)),!0)}),(function(e,t,n){t:if(t!=null){if(Sc(t)){if(typeof t=="string"){var i=Math.trunc(Number(t));Number.isSafeInteger(i)&&0<=i?t=String(i):((i=t.indexOf("."))!==-1&&(t=t.substring(0,i)),Ep(t)||(vc(t),t=oc(fe,De)));break t}if(typeof t=="number"){t=0<=(t=Math.trunc(t))&&Number.isSafeInteger(t)?t:(function(s){if(0>s){Hs(s);let r=oc(fe,De);return s=Number(r),Number.isSafeInteger(s)?s:r}return Ep(String(s))?s:(Hs(s),Ph(fe,De))})(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&gp(t),t!=null&&(Xn(e,n,0),typeof t=="number"?(e=e.g,Hs(t),ac(e,fe,De)):(n=gp(t),ac(e.g,n.h,n.g))))})),Ae=Mn((function(e,t,n){return e.h===0&&(bn(t,n,fs(e.g)),!0)}),Qm),Cc=Zr((function(e,t,n){return(e.h===0||e.h===2)&&(t=qr(t,te(t),n,2,!1),e.h==2?xc(e,fs,t):t.push(fs(e.g)),!0)}),(function(e,t,n){if((t=Yr(Wr,t))!=null&&t.length){n=lu(e,n);for(let i=0;i<t.length;i++)yc(e.g,t[i]);hu(e,n)}})),Or=Mn((function(e,t,n){return e.h===0&&(bn(t,n,(e=fs(e.g))===0?void 0:e),!0)}),Qm),Le=Mn((function(e,t,n){return e.h===0&&(bn(t,n,au(e.g)),!0)}),t0),wo=Mn((function(e,t,n){return e.h===0&&(bn(t,n,(e=au(e.g))===!1?void 0:e),!0)}),t0),en=Zr((function(e,t,n){return e.h===2&&(Oo(t,n,gM,e=cu(e)),!0)}),(function(e,t,n){if((t=Yr(Ws,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&Mc(i,s,fm(r))}})),vs=Mn((function(e,t,n){return e.h===2&&(bn(t,n,(e=cu(e))===""?void 0:e),!0)}),e0),se=Mn((function(e,t,n){return e.h===2&&(bn(t,n,cu(e)),!0)}),e0),AM=Ac((function(e,t,n,i,s){return e.h===2&&(Uo(e,Su(t,i,n,!0),s),!0)}),Rc),RM=Ac((function(e,t,n,i,s){return e.h===2&&(Uo(e,Su(t,i,n),s),!0)}),Rc);Ne=new ms((function(e,t,n,i,s){if(e.h!==2)return!1;i=Xs(void 0,i);let r=te(t);Ei(r);let o=qr(t,r,n,3);return r=te(t),4&Te(o)&&(o=Cn(o),we(o,-2079&(1|Te(o))),pe(t,r,n,o)),o.push(i),Uo(e,i,s),!0}),(function(e,t,n,i,s){if(Array.isArray(t))for(let r=0;r<t.length;r++)Rc(e,t[r],n,i,s)}),!0,!0);var oe=Ac((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=te(t);return Ei(o),(r=bu(t,o,r))&&n!==r&&pe(t,o,r),Uo(e,t=Su(t,i,n),s),!0}),Rc),s0=Mn((function(e,t,n){return e.h===2&&(bn(t,n,Rm(e)),!0)}),n0),CM=Zr((function(e,t,n){return(e.h===0||e.h===2)&&(t=qr(t,te(t),n,2,!1),e.h==2?xc(e,ps,t):t.push(ps(e.g)),!0)}),(function(e,t,n){if((t=Yr(oM,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(Xn(i,s,0),Do(i.g,r))}})),Si=Mn((function(e,t,n){return e.h===0&&(bn(t,n,fs(e.g)),!0)}),(function(e,t,n){(t=Wr(t))!=null&&(t=parseInt(t,10),Xn(e,n,0),yc(e.g,t))})),PM=Zr((function(e,t,n){return(e.h===0||e.h===2)&&(t=qr(t,te(t),n,2,!1),e.h==2?xc(e,Q2,t):t.push(fs(e.g)),!0)}),(function(e,t,n){if((t=Yr(Wr,t))!=null&&t.length){n=lu(e,n);for(let i=0;i<t.length;i++)yc(e.g,t[i]);hu(e,n)}})),zh=class{constructor(t,n){this.h=t,this.g=n,this.l=Jt,this.m=yt,this.defaultValue=void 0}};function ci(e,t){return new zh(e,t)}function Ms(e,t){return(n,i)=>{if(Za.length){let r=Za.pop();r.o(i),Mh(r.g,n,i),n=r}else n=new class{constructor(r,o){if(mp.length){let a=mp.pop();Mh(a,r,o),r=a}else r=new class{constructor(a,c){this.h=null,this.m=!1,this.g=this.l=this.j=0,Mh(this,a,c)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ca=!1}}(r,o);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({ia:r=!1}={}){this.ia=r}}(n,i);try{let r=new e,o=r.s;Eu(t)(o,n);var s=r}finally{n.g.clear(),n.m=-1,n.h=-1,100>Za.length&&Za.push(n)}return s}}function Pc(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};Km(this.s,t,Tc(e)),Nr(t,t.g.end());let n=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var Up=class extends mt{constructor(e){super(e)}},r0=[0,vs,Mn((function(e,t,n){return e.h===2&&(bn(t,n,(e=Rm(e))===qs()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof mt){let i=t.Qa;return void(i&&(t=i(t),t!=null&&Mc(e,n,eu(t).buffer)))}if(Array.isArray(t))return}n0(e,t,n)}))],LM=[0,se],o0=[0,Ae,Si,Le,-1,Cc,Si,-1],IM=[0,Le,-1],a0=class extends mt{constructor(){super()}};a0.B=[6];var c0=[0,Le,se,Le,Si,-1,PM,se,-1,IM,Si],l0=[0,se,-2],Dp=class extends mt{constructor(){super()}},h0=[0],u0=[0,Ae,Le,-4],Pn=class extends mt{constructor(e){super(e,2)}},ye={},UM=[-2,ye,Le];ye[336783863]=[0,se,Le,-1,Ae,[0,[1,2,3,4,5,6],oe,h0,oe,c0,oe,l0,oe,u0,oe,o0,oe,[0,se]],LM,Le,[0,[1,3],[2,4],oe,[0,Cc],-1,oe,[0,en],-1,Ne,[0,se,-1]],se];var DM=[0,vs,wo],d0=[0,wh,-1,wo,-3,wh,Cc,vs,Or,wh,-1,wo,Or,wo,-2,vs],Bo=[-1,{}],f0=[0,se,1,Bo],p0=[0,se,en,Bo];function Ln(e,t){Oh(e,2,Xr(t),"")}function ue(e,t){Oo(e.s,3,Fo,t)}function $t(e,t){Oo(e.s,4,Fo,t)}var nn=class extends mt{constructor(e){super(e,500)}o(e){return yt(this,0,7,e)}};nn.B=[3,4,5,6,8,13,17,1005];var NM=[-500,vs,-1,en,-3,UM,Ne,r0,Or,-1,f0,p0,Ne,DM,vs,d0,Or,en,987,en],FM=[0,vs,-1,Bo],OM=[-500,se,-1,[-1,{}],998,se],BM=[-500,se,en,-1,[-2,{},Le],997,en,-1],kM=[-500,se,en,Bo,998,en];function In(e,t){mc(e,1,nn,t)}function me(e,t){Oo(e.s,10,Fo,t)}function Kt(e,t){Oo(e.s,15,Fo,t)}var fn=class extends mt{constructor(e){super(e,500)}o(e){return yt(this,0,1001,e)}};fn.B=[1,6,7,9,10,15,16,17,14,1002];var m0=[-500,Ne,NM,4,Ne,OM,Ne,BM,Or,Ne,kM,en,Or,f0,p0,Ne,FM,en,-2,d0,vs,-1,wo,979,Bo,Ne,r0],zM=Ms(fn,m0);fn.prototype.g=Pc(m0);var VM=[0,Ne,[0,Ae,-2]],HM=class extends mt{constructor(e){super(e)}},GM=[0,Ae,ze,se,-1],Ru=class extends mt{constructor(e){super(e)}g(){return Xi(this,HM,1)}};Ru.B=[1];var g0=[0,Ne,GM],Lc=Ms(Ru,g0),WM=[0,Ae,ze],XM=[0,Ae,-1,VM],qM=class extends mt{constructor(e){super(e)}},YM=[0,Ae,-3],ZM=[0,ze,-3],$M=class extends mt{constructor(e){super(e)}},JM=[0,ze,-1,se,ze],ec=class extends mt{constructor(e){super(e)}h(){return Jt(this,qM,2)}g(){return Xi(this,$M,5)}};ec.B=[5];var KM=[0,Si,YM,ZM,XM,Ne,JM],_0=class extends mt{constructor(e){super(e)}};_0.B=[1,2,3,8,9];var v0=Ms(_0,[0,en,Cc,Au,KM,se,-1,_s,Ne,WM,en,_s]),x0=class extends mt{constructor(e){super(e)}},jM=[0,ze,-4],y0=class extends mt{constructor(e){super(e)}};y0.B=[1];var Ur=Ms(y0,[0,Ne,jM]),M0=class extends mt{constructor(e){super(e)}},QM=[0,ze,-4],b0=class extends mt{constructor(e){super(e)}};b0.B=[1];var ko=Ms(b0,[0,Ne,QM]),S0=class extends mt{constructor(e){super(e)}};S0.B=[3];var t3=[0,Ae,-1,Au,Si],E0=class extends mt{constructor(){super()}};E0.prototype.g=Pc([0,ze,-4,_s]);var e3=class extends mt{constructor(e){super(e)}},n3=[0,1,Ae,se,g0],w0=class extends mt{constructor(e){super(e)}};w0.B=[1];var i3=Ms(w0,[0,Ne,n3,_s]),Vh=class extends mt{constructor(e){super(e)}};Vh.B=[1];var s3=class extends mt{constructor(e){super(e)}qa(){let e=km(this);return e??qs()}},r3=class extends mt{constructor(e){super(e)}},T0=[1,2],o3=[0,T0,oe,[0,Au],oe,[0,s0],Ae,se],A0=class extends mt{constructor(e){super(e)}};A0.B=[1];var a3=Ms(A0,[0,Ne,o3,_s]),Ic=class extends mt{constructor(e){super(e)}};Ic.B=[4,5];var R0=[0,se,Ae,ze,en,-1],Np=class extends mt{constructor(e){super(e)}},c3=[0,Le,-1],Fp=class extends mt{constructor(e){super(e)}},nc=[1,2,3,4,5],gc=class extends mt{constructor(e){super(e)}g(){return km(this)!=null}h(){return Ws(gs(this,2))!=null}},C0=[0,s0,se,[0,Ae,_s,-1],[0,TM,_s]],Me=class extends mt{constructor(e){super(e)}g(){return Dm(gs(this,2))??!1}},Ie=[0,C0,Le,[0,nc,oe,u0,oe,c0,oe,o0,oe,h0,oe,l0],Si],Uc=class extends mt{constructor(e){super(e)}},Cu=[0,Ie,ze,-1,Ae],l3=ci(502141897,Uc);ye[502141897]=Cu;var P0=[0,C0];ye[512499200]=P0;var L0=[0,P0];ye[515723506]=L0;var h3=Ms(class extends mt{constructor(e){super(e)}},[0,[0,Si,-1,wM,CM],t3]),I0=[0,Ie];ye[508981768]=I0;var U0=class extends mt{constructor(e){super(e)}},Pu=[0,Ie,ze,I0,Le],D0=class extends mt{constructor(e){super(e)}},N0=[0,Ie,Cu,Pu,ze,L0];ye[508968149]=Pu;var u3=ci(508968150,D0);ye[508968150]=N0;var F0=class extends mt{constructor(e){super(e)}},d3=ci(513916220,F0);ye[513916220]=[0,Ie,N0,Ae];var Lr=class extends mt{constructor(e){super(e)}h(){return Jt(this,Ic,2)}g(){he(this,2)}},O0=[0,Ie,R0];ye[478825465]=O0;var B0=[0,Ie];ye[478825422]=B0;var f3=class extends mt{constructor(e){super(e)}},k0=[0,Ie,B0,O0,-1],z0=class extends mt{constructor(e){super(e)}},V0=[0,Ie,ze,Ae],Lu=class extends mt{constructor(e){super(e)}},Iu=[0,Ie,ze],Uu=class extends mt{constructor(e){super(e)}},H0=[0,Ie,V0,Iu,ze],G0=class extends mt{constructor(e){super(e)}},p3=[0,Ie,H0,k0];ye[463370452]=k0,ye[464864288]=V0,ye[474472470]=Iu;var m3=ci(462713202,Uu);ye[462713202]=H0;var g3=ci(479097054,G0);ye[479097054]=p3;var _3=class extends mt{constructor(e){super(e)}},v3=[0,Ie],W0=class extends mt{constructor(e){super(e)}},Du=[0,Ie,ze,-1,Ae];ye[514774813]=Du;var X0=class extends mt{constructor(e){super(e)}},Nu=[0,Ie,ze,Le];ye[518928384]=Nu;var q0=class extends mt{constructor(){super()}};q0.prototype.g=Pc([0,Ie,Iu,v3,Cu,Pu,Du,Nu]);var Y0=class extends mt{constructor(e){super(e)}},x3=ci(456383383,Y0);ye[456383383]=[0,Ie,R0];var Z0=class extends mt{constructor(e){super(e)}},y3=ci(476348187,Z0);ye[476348187]=[0,Ie,c3];var $0=class extends mt{constructor(e){super(e)}},J0=[0,Si,-1],Hh=class extends mt{constructor(e){super(e)}};Hh.B=[3];var M3=ci(458105876,class extends mt{constructor(e){super(e)}g(){var e=this.s;let t=te(e);var n=2&t;return e=(function(i,s,r){var o=Hh;let a=2&s,c=!1;if(r==null){if(a)return Ap();r=[]}else if(r.constructor===Wn){if((2&r.N)==0||a)return r;r=r.Y()}else Array.isArray(r)?c=!!(2&Te(r)):r=[];if(a){if(!r.length)return Ap();c||(c=!0,Gr(r))}else c&&(c=!1,r=Hm(r));return c||(64&Te(r)?cc(r,32):32&s&&uu(r,32)),pe(i,s,2,o=new Wn(r,o,aM,void 0),!1),o})(e,t,wi(e,t,2)),e==null||!n&&Hh&&(e.ta=!0),n=e}});ye[458105876]=[0,J0,EM,[!0,_s,[0,se,-1,en]]];var Fu=class extends mt{constructor(e){super(e)}},K0=ci(458105758,Fu);ye[458105758]=[0,Ie,se,J0];var Ou=class extends mt{constructor(e){super(e)}};Ou.B=[5,6];var b3=ci(443442058,Ou);ye[443442058]=[0,Ie,se,Ae,ze,en,-1];var j0=class extends mt{constructor(e){super(e)}},S3=ci(516587230,j0);function Gh(e,t){return t=t?t.clone():new Ic,e.displayNamesLocale!==void 0?he(t,1,Xr(e.displayNamesLocale)):e.displayNamesLocale===void 0&&he(t,1),e.maxResults!==void 0?bi(t,2,e.maxResults):"maxResults"in e&&he(t,2),e.scoreThreshold!==void 0?gt(t,3,e.scoreThreshold):"scoreThreshold"in e&&he(t,3),e.categoryAllowlist!==void 0?pc(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&he(t,4),e.categoryDenylist!==void 0?pc(t,5,e.categoryDenylist):"categoryDenylist"in e&&he(t,5),t}function Bu(e,t=-1,n=""){return{categories:e.map((i=>({index:oi(Gn(i,1),0)??-1,score:Pe(i,2)??0,categoryName:Mi(i,3)??"",displayName:Mi(i,4)??""}))),headIndex:t,headName:n}}function Q0(e){var t=Ir(e,3,ys),n=Ir(e,2,Wr),i=Ir(e,1,Ws),s=Ir(e,9,Ws);let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=Jt(e,ec,4)?.h())&&(r.boundingBox={originX:Gn(t,1)??0,originY:Gn(t,2)??0,width:Gn(t,3)??0,height:Gn(t,4)??0,angle:0}),Jt(e,ec,4)?.g().length)for(let o of Jt(e,ec,4).g())r.keypoints.push({x:Qa(o,1)??0,y:Qa(o,2)??0,score:Qa(o,4)??0,label:Ws(gs(o,3))??""});return r}function Dc(e){let t=[];for(let n of Xi(e,M0,1))t.push({x:Pe(n,1)??0,y:Pe(n,2)??0,z:Pe(n,3)??0,visibility:Pe(n,4)??0});return t}function To(e){let t=[];for(let n of Xi(e,x0,1))t.push({x:Pe(n,1)??0,y:Pe(n,2)??0,z:Pe(n,3)??0,visibility:Pe(n,4)??0});return t}function Op(e){return Array.from(e,(t=>127<t?t-256:t))}function Bp(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(0>=i||0>=s)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}var $a;ye[516587230]=[0,Ie,Du,Nu,ze];var E3=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function tg(){if($a===void 0)try{await WebAssembly.instantiate(E3),$a=!0}catch{$a=!1}return $a}async function go(e,t=""){let n=await tg()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var hs=class{};function eg(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&1<=e.length&&17<=Number(e[1])))}async function kp(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}importScripts(e.toString())}function ng(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function vt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function zp(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=ng(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function Vp(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.i._free(s);e.i._free(t)}function gi(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function ls(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}hs.forVisionTasks=function(e){return go("vision",e)},hs.forTextTasks=function(e){return go("text",e)},hs.forGenAiExperimentalTasks=function(e){return go("genai_experimental",e)},hs.forGenAiTasks=function(e){return go("genai",e)},hs.forAudioTasks=function(e){return go("audio",e)},hs.isSimdSupported=function(){return tg()};async function w3(e,t,n,i){return e=await(async(s,r,o,a,c)=>{if(r&&await kp(r),!self.ModuleFactory||o&&(await kp(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function Th(e,t){let n=Jt(e.baseOptions,gc,1)||new gc;typeof t=="string"?(he(n,2,Xr(t)),he(n,1)):t instanceof Uint8Array&&(he(n,1,pu(t,!1,!1)),he(n,2)),yt(e.baseOptions,0,1,n)}function Hp(e){try{let t=e.K.length;if(t===1)throw Error(e.K[0].message);if(1<t)throw Error("Encountered multiple errors: "+e.K.map((n=>n.message)).join(", "))}finally{e.K=[]}}function ut(e,t){e.J=Math.max(e.J,t)}function Nc(e,t){e.C=new nn,Ln(e.C,"PassThroughCalculator"),ue(e.C,"free_memory"),$t(e.C,"free_memory_unused_out"),me(t,"free_memory"),In(t,e.C)}function Br(e,t){ue(e.C,t),$t(e.C,t+"_unused_out")}function Fc(e){e.g.addBoolToStream(!0,"free_memory",e.J)}var ic=class{constructor(e){this.g=e,this.K=[],this.J=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Jt(this.baseOptions,gc,1)?.g()||Jt(this.baseOptions,gc,1)?.h()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=Jt(i.baseOptions,Fp,3);if(!r){var o=r=new Fp,a=new Dp;bo(o,4,nc,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new a0,bo(s,2,nc,o)):(s=r,o=new Dp,bo(s,4,nc,o))),yt(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Th(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)Th(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{Th(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}fa(){let e;if(this.g.fa((t=>{e=zM(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.K.push(Error(i))})),this.g.Ma(),this.g.setGraph(e,t),this.C=void 0,Hp(this)}finishProcessing(){this.g.finishProcessing(),Hp(this)}close(){this.C=void 0,this.g.closeGraph()}};function dn(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}ic.prototype.close=ic.prototype.close,(function(e,t){e=e.split(".");var n,i=Lo;for((e[0]in i)||i.execScript===void 0||i.execScript("var "+e[0]);e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t})("TaskRunner",ic);var Wh=class{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function Gp(e,t,n){let i=e.g;if(n=dn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Wp(e,t){let n=e.g,i=dn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=dn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.K),n.vertexAttribPointer(e.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=dn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.J),n.vertexAttribPointer(e.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Wh(n,i,s,r)}function ku(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function zo(e,t,n,i){return ku(e,t),e.h||(e.m(),e.D()),n?(e.v||(e.v=Wp(e,!0)),n=e.v):(e.A||(e.A=Wp(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function xs(e,t,n){return ku(e,t),e=dn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function Oc(e,t,n){ku(e,t),e.u||(e.u=dn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.u),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function zu(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var $r=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=dn(e.createProgram(),"Failed to create WebGL program"),this.ba=Gp(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.aa=Gp(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.K=e.getAttribLocation(this.h,"aVertex"),this.J=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.ba),e.deleteShader(this.aa)}this.u&&this.g.deleteFramebuffer(this.u),this.A&&this.A.close(),this.v&&this.v.close()}},T3=class extends $r{H(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.C=xs(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=xs(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.M=dn(e.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.V=dn(e.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.L=dn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.L,0),e.uniform1i(this.M,1),e.uniform1i(this.V,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},A3=class extends $r{H(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=xs(this,e),e.activeTexture(e.TEXTURE2),this.C=xs(this,e)}m(){super.m();let e=this.g;this.L=dn(e.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.M=dn(e.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=dn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.I,0),e.uniform1i(this.L,1),e.uniform1i(this.M,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};function Hi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Xh(e){var t=Hi(e,1);if(!t){if(t=Hi(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);let i=kr(e);var n=Vu(e);if(Oc(n,i,ig(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function ig(e){let t=Hi(e,2);if(!t){let n=kr(e);t=rg(e);let i=Xh(e),s=sg(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),qh(e)}return t}function kr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=dn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function sg(e){if(e=kr(e),!Ja)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Ja=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ja=e.R16F}return Ja}function Vu(e){return e.l||(e.l=new $r),e.l}function rg(e){let t=kr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Hi(e,2);return n||(n=xs(Vu(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function qh(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Ja,ke=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Xp===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ha(){return!!Hi(this,0)}la(){return!!Hi(this,1)}R(){return!!Hi(this,2)}ka(){return(t=Hi(e=this,0))||(t=Xh(e),t=new Uint8Array(t.map((n=>255*n))),e.g.push(t)),t;var e,t}ja(){return Xh(this)}O(){return ig(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=kr(this),s=Vu(this);i.activeTexture(i.TEXTURE1),n=xs(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=sg(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Oc(s,i,n),zo(s,i,!1,(()=>{rg(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),qh(this)})),zu(s),qh(this)}}e.push(n)}return new ke(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&kr(this).deleteTexture(Hi(this,2)),Xp=-1}};ke.prototype.close=ke.prototype.close,ke.prototype.clone=ke.prototype.clone,ke.prototype.getAsWebGLTexture=ke.prototype.O,ke.prototype.getAsFloat32Array=ke.prototype.ja,ke.prototype.getAsUint8Array=ke.prototype.ka,ke.prototype.hasWebGLTexture=ke.prototype.R,ke.prototype.hasFloat32Array=ke.prototype.la,ke.prototype.hasUint8Array=ke.prototype.Ha;var Xp=250,R3={color:"white",lineWidth:4,radius:6};function Ah(e){return{...R3,fillColor:(e=e||{}).color,...e}}function Vi(e,t){return e instanceof Function?e(t):e}function qp(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function _o(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function Po(e){if(!e.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.j}function Yp(e,t,n){if(t.R())n(t.O());else{let i=t.la()?t.ja():t.ka();e.m=e.m??new $r;let s=Po(e);n((e=new ke([i],t.m,!1,s.canvas,e.m,t.width,t.height)).O()),e.close()}}function Zp(e,t,n,i){let s=(function(a){return a.g||(a.g=new T3),a.g})(e),r=Po(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;zo(s,r,!0,(()=>{(function(c,l,h,u){let d=c.g;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,l),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,c.C),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),c.I&&(function(m,_){if(m!==_)return!1;m=m.entries(),_=_.entries();for(let[p,f]of m){m=p;let E=f;var g=_.next();if(g.done)return!1;let[x,w]=g.value;if(g=w,m!==x||E[0]!==g[0]||E[1]!==g[1]||E[2]!==g[2]||E[3]!==g[3])return!1}return!!_.next().done})(c.I,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j);else{c.I=u;let m=Array(1024).fill(0);u.forEach(((_,g)=>{if(_.length!==4)throw Error(`Color at index ${g} is not a four-channel value.`);m[4*g]=_[0],m[4*g+1]=_[1],m[4*g+2]=_[2],m[4*g+3]=_[3]})),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(m))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function $p(e,t,n,i){let s=Po(e),r=(function(c){return c.h||(c.h=new A3),c.h})(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;zo(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,t),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}var vn=class{constructor(e,t){e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}Aa(e,t){if(e){var n=_o(this);t=Ah(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=Vi(t.fillColor,{index:s,from:r}),n.strokeStyle=Vi(t.color,{index:s,from:r}),n.lineWidth=Vi(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,Vi(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}za(e,t,n){if(e&&t){var i=_o(this);n=Ah(n),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=e[o.start];let a=e[o.end];t&&a&&(i.strokeStyle=Vi(n.color,{index:r,from:t,to:a}),i.lineWidth=Vi(n.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}wa(e,t){let n=_o(this);t=Ah(t),n.save(),n.beginPath(),n.lineWidth=Vi(t.lineWidth,{}),n.strokeStyle=Vi(t.color,{}),n.fillStyle=Vi(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}xa(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,o){let a=Po(i);Yp(i,s,(c=>{Zp(i,c,r,o),(c=_o(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,n,t):Zp(this,e.O(),n,t)}ya(e,t,n){this.l?(function(i,s,r,o){let a=Po(i);Yp(i,s,(c=>{$p(i,c,r,o),(c=_o(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,t,n):$p(this,e.O(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function xi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function og(e){var t=xi(e,0);if(!t){t=zr(e);let n=Bc(e),i=new Uint8Array(e.width*e.height*4);Oc(n,t,sc(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),zu(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function sc(e){let t=xi(e,2);if(!t){let n=zr(e);t=rc(e);let i=xi(e,1)||og(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),xo(e)}return t}function zr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when iniitializing the image.");return e.h||(e.h=dn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Bc(e){return e.l||(e.l=new $r),e.l}function rc(e){let t=zr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=xi(e,2);return n||(n=xs(Bc(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function xo(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function Jp(e){let t=zr(e);return zo(Bc(e),t,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}vn.prototype.close=vn.prototype.close,vn.prototype.drawConfidenceMask=vn.prototype.ya,vn.prototype.drawCategoryMask=vn.prototype.xa,vn.prototype.drawBoundingBox=vn.prototype.wa,vn.prototype.drawConnectors=vn.prototype.za,vn.prototype.drawLandmarks=vn.prototype.Aa,vn.lerp=function(e,t,n,i,s){return qp(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},vn.clamp=qp;var qe=class{constructor(e,t,n,i,s,r,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--Kp===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ga(){return!!xi(this,0)}ma(){return!!xi(this,1)}R(){return!!xi(this,2)}Ea(){return og(this)}Da(){var e=xi(this,1);return e||(sc(this),rc(this),e=Jp(this),xo(this),this.g.push(e),this.j=!0),e}O(){return sc(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=zr(this),s=Bc(this);i.activeTexture(i.TEXTURE1),n=xs(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Oc(s,i,n),zo(s,i,!1,(()=>{rc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),xo(this)})),zu(s),xo(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);sc(this),rc(this),n=Jp(this),xo(this)}e.push(n)}return new qe(e,this.ma(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&xi(this,1).close(),this.m&&zr(this).deleteTexture(xi(this,2)),Kp=-1}};qe.prototype.close=qe.prototype.close,qe.prototype.clone=qe.prototype.clone,qe.prototype.getAsWebGLTexture=qe.prototype.O,qe.prototype.getAsImageBitmap=qe.prototype.Da,qe.prototype.getAsImageData=qe.prototype.Ea,qe.prototype.hasWebGLTexture=qe.prototype.R,qe.prototype.hasImageBitmap=qe.prototype.ma,qe.prototype.hasImageData=qe.prototype.Ga;var Kp=250;function li(...e){return e.map((([t,n])=>({start:t,end:n})))}var C3=(function(e){return class extends e{Ma(){this.i._registerModelResourcesGraphService()}}})((jp=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:eg()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),vt(this,i||"input_audio",(r=>{vt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}fa(e){gi(this,"__graph_config__",(t=>{e(t)})),vt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){let r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),vt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){vt(this,t,(i=>{let[s,r]=zp(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){vt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){vt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){vt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){vt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){vt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){vt(this,t,(i=>{vt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){vt(this,t,(i=>{Vp(this,Object.keys(e),(s=>{Vp(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){vt(this,n,(s=>{vt(this,t,(r=>{let o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){vt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){vt(this,t,(i=>{let s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){vt(this,t,(i=>{let s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){vt(this,t,(i=>{let s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){vt(this,t,(i=>{let s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){vt(this,t,(i=>{let s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){vt(this,t,(i=>{let s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)vt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){vt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){vt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){vt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){vt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){vt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){vt(this,t,(n=>{vt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){vt(this,n,(i=>{vt(this,t,(s=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){vt(this,t,(n=>{let i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){vt(this,t,(n=>{let i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){vt(this,t,(n=>{let i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){vt(this,t,(n=>{let i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){vt(this,t,(n=>{let i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){vt(this,t,(n=>{let i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)vt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){gi(this,e,t),vt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){ls(this,e,t),vt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){gi(this,e,t),vt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){ls(this,e,t),vt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){gi(this,e,t),vt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){ls(this,e,t),vt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){gi(this,e,t),vt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){ls(this,e,t),vt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){gi(this,e,t),vt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){ls(this,e,t),vt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){gi(this,e,t),vt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){ls(this,e,t),vt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){gi(this,e,t),vt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){ls(this,e,t),vt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),gi(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),vt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends jp{get ha(){return this.i}sa(e,t,n){vt(this,t,(i=>{let[s,r]=zp(this,e,i);this.ha._addBoundTextureAsImageToStream(i,s,r,n)}))}W(e,t){gi(this,e,t),vt(this,e,(n=>{this.ha._attachImageListener(n)}))}da(e,t){ls(this,e,t),vt(this,e,(n=>{this.ha._attachImageVectorListener(n)}))}})),jp,qn=class extends C3{};async function Yt(e,t,n){return(async function(i,s,r,o){return w3(i,s,r,o)})(e,n.canvas??(eg()?void 0:document.createElement("canvas")),t,n)}function ag(e,t,n,i){if(e.V){let r=new E0;if(n?.regionOfInterest){if(!e.ra)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(0>s.left||0>s.top||1<s.right||1<s.bottom)throw Error("Expected RectF values to be in [0,1].");gt(r,1,(s.left+s.right)/2),gt(r,2,(s.top+s.bottom)/2),gt(r,4,s.right-s.left),gt(r,3,s.bottom-s.top)}else gt(r,1,.5),gt(r,2,.5),gt(r,4,1),gt(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(gt(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[o,a]=ng(t);n=Pe(r,3)*a/o,s=Pe(r,4)*o/a,gt(r,4,n),gt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.V,i)}e.g.sa(t,e.ba,i??performance.now()),e.finishProcessing()}function Yn(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");ag(e,t,n,e.J+1)}function Ti(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");ag(e,t,n,i)}function Vr(e,t,n,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new ke([s],n,!1,e.g.i.canvas,e.M,r,t),i?e.clone():e}var yn=class extends ic{constructor(e,t,n,i){super(e),this.g=e,this.ba=t,this.V=n,this.ra=i,this.M=new $r}l(e,t=!0){if("runningMode"in e&&Co(this.baseOptions,2,!!e.runningMode&&e.runningMode!=="IMAGE"),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.M.close(),super.close()}};yn.prototype.close=yn.prototype.close;var kn=class extends yn{constructor(e,t){super(new qn(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},yt(e=this.h=new Uc,0,1,t=new Me),gt(this.h,2,.5),gt(this.h,3,.3)}get baseOptions(){return Jt(this.h,Me,1)}set baseOptions(e){yt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&gt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&gt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},Yn(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Ti(this,e,n,t),this.j}m(){var e=new fn;me(e,"image_in"),me(e,"norm_rect_in"),Kt(e,"detections");let t=new Pn;ai(t,l3,this.h);let n=new nn;Ln(n,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect_in"),$t(n,"DETECTIONS:detections"),n.o(t),In(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=v0(r),this.j.detections.push(Q0(i));ut(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};kn.prototype.detectForVideo=kn.prototype.G,kn.prototype.detect=kn.prototype.F,kn.prototype.setOptions=kn.prototype.o,kn.createFromModelPath=async function(e,t){return Yt(kn,e,{baseOptions:{modelAssetPath:t}})},kn.createFromModelBuffer=function(e,t){return Yt(kn,e,{baseOptions:{modelAssetBuffer:t}})},kn.createFromOptions=function(e,t){return Yt(kn,e,t)};var Hu=li([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Gu=li([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Wu=li([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),cg=li([474,475],[475,476],[476,477],[477,474]),Xu=li([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),qu=li([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),lg=li([469,470],[470,471],[471,472],[472,469]),Yu=li([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),hg=[...Hu,...Gu,...Wu,...Xu,...qu,...Yu],ug=li([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Qp(e){e.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var xe=class extends yn{constructor(e,t){super(new qn(e,t),"image_in","norm_rect",!1),this.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,yt(e=this.h=new D0,0,1,t=new Me),this.H=new U0,yt(this.h,0,3,this.H),this.j=new Uc,yt(this.h,0,2,this.j),bi(this.j,4,1),gt(this.j,2,.5),gt(this.H,2,.5),gt(this.h,4,.5)}get baseOptions(){return Jt(this.h,Me,1)}set baseOptions(e){yt(this.h,0,1,e)}o(e){return"numFaces"in e&&bi(this.j,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&gt(this.j,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&gt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&gt(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Qp(this),Yn(this,e,t),this.u}G(e,t,n){return Qp(this),Ti(this,e,n,t),this.u}m(){var e=new fn;me(e,"image_in"),me(e,"norm_rect"),Kt(e,"face_landmarks");let t=new Pn;ai(t,u3,this.h);let n=new nn;Ln(n,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),$t(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),In(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=ko(r),this.u.faceLandmarks.push(Dc(i));ut(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{ut(this,i)})),this.outputFaceBlendshapes&&(Kt(e,"blendshapes"),$t(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=Lc(r),this.u.faceBlendshapes.push(Bu(i.g()??[]));ut(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{ut(this,i)}))),this.outputFacialTransformationMatrixes&&(Kt(e,"face_geometry"),$t(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=Jt(h3(r),S0,2))&&this.u.facialTransformationMatrixes.push({rows:oi(Gn(i,1),0)??0,columns:oi(Gn(i,2),0)??0,data:Ir(i,3,ys).slice()??[]});ut(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{ut(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};xe.prototype.detectForVideo=xe.prototype.G,xe.prototype.detect=xe.prototype.F,xe.prototype.setOptions=xe.prototype.o,xe.createFromModelPath=function(e,t){return Yt(xe,e,{baseOptions:{modelAssetPath:t}})},xe.createFromModelBuffer=function(e,t){return Yt(xe,e,{baseOptions:{modelAssetBuffer:t}})},xe.createFromOptions=function(e,t){return Yt(xe,e,t)},xe.FACE_LANDMARKS_LIPS=Hu,xe.FACE_LANDMARKS_LEFT_EYE=Gu,xe.FACE_LANDMARKS_LEFT_EYEBROW=Wu,xe.FACE_LANDMARKS_LEFT_IRIS=cg,xe.FACE_LANDMARKS_RIGHT_EYE=Xu,xe.FACE_LANDMARKS_RIGHT_EYEBROW=qu,xe.FACE_LANDMARKS_RIGHT_IRIS=lg,xe.FACE_LANDMARKS_FACE_OVAL=Yu,xe.FACE_LANDMARKS_CONTOURS=hg,xe.FACE_LANDMARKS_TESSELATION=ug;var _i=class extends yn{constructor(e,t){super(new qn(e,t),"image_in","norm_rect",!0),yt(e=this.j=new F0,0,1,t=new Me)}get baseOptions(){return Jt(this.j,Me,1)}set baseOptions(e){yt(this.j,0,1,e)}o(e){return super.l(e)}Pa(e,t,n){let i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:n,Yn(this,e,i??{}),!this.h)return this.u}m(){var e=new fn;me(e,"image_in"),me(e,"norm_rect"),Kt(e,"stylized_image");let t=new Pn;ai(t,d3,this.j);let n=new nn;Ln(n,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),$t(n,"STYLIZED_IMAGE:stylized_image"),n.o(t),In(e,n),this.g.W("stylized_image",((i,s)=>{var r=!this.h,o=i.data,a=i.width;let c=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*c){let l=new Uint8ClampedArray(4*c);for(let h=0;h<c;++h)l[4*h]=o[3*h],l[4*h+1]=o[3*h+1],l[4*h+2]=o[3*h+2],l[4*h+3]=255;o=new ImageData(l,a,i)}else{if(o.length!==4*c)throw Error("Unsupported channel count: "+o.length/c);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new qe([o],!1,!1,this.g.i.canvas,this.M,a,i),this.u=r=r?a.clone():a,this.h&&this.h(r),ut(this,s)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.u=null,this.h&&this.h(null),ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};_i.prototype.stylize=_i.prototype.Pa,_i.prototype.setOptions=_i.prototype.o,_i.createFromModelPath=function(e,t){return Yt(_i,e,{baseOptions:{modelAssetPath:t}})},_i.createFromModelBuffer=function(e,t){return Yt(_i,e,{baseOptions:{modelAssetBuffer:t}})},_i.createFromOptions=function(e,t){return Yt(_i,e,t)};var Zu=li([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function tm(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function em(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function nm(e,t=!0){let n=[];for(let s of e){var i=Lc(s);e=[];for(let r of i.g())i=t&&Gn(r,1)!=null?oi(Gn(r,1),0):-1,e.push({score:Pe(r,2)??0,index:i,categoryName:Mi(r,3)??"",displayName:Mi(r,4)??""});n.push(e)}return n}var An=class extends yn{constructor(e,t){super(new qn(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],yt(e=this.v=new G0,0,1,t=new Me),this.A=new Uu,yt(this.v,0,2,this.A),this.u=new Lu,yt(this.A,0,3,this.u),this.h=new z0,yt(this.A,0,2,this.h),this.j=new f3,yt(this.v,0,3,this.j),gt(this.h,2,.5),gt(this.A,4,.5),gt(this.u,2,.5)}get baseOptions(){return Jt(this.v,Me,1)}set baseOptions(e){yt(this.v,0,1,e)}o(e){if(bi(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&gt(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&gt(this.A,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&gt(this.u,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new Lr,n=t,i=Gh(e.cannedGesturesClassifierOptions,Jt(this.j,Lr,3)?.h());yt(n,0,2,i),yt(this.j,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&Jt(this.j,Lr,3)?.g();return e.customGesturesClassifierOptions?(yt(n=t=new Lr,0,2,i=Gh(e.customGesturesClassifierOptions,Jt(this.j,Lr,4)?.h())),yt(this.j,0,4,t)):e.customGesturesClassifierOptions===void 0&&Jt(this.j,Lr,4)?.g(),this.l(e)}Ka(e,t){return tm(this),Yn(this,e,t),em(this)}La(e,t,n){return tm(this),Ti(this,e,n,t),em(this)}m(){var e=new fn;me(e,"image_in"),me(e,"norm_rect"),Kt(e,"hand_gestures"),Kt(e,"hand_landmarks"),Kt(e,"world_hand_landmarks"),Kt(e,"handedness");let t=new Pn;ai(t,g3,this.v);let n=new nn;Ln(n,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),$t(n,"HAND_GESTURES:hand_gestures"),$t(n,"LANDMARKS:hand_landmarks"),$t(n,"WORLD_LANDMARKS:world_hand_landmarks"),$t(n,"HANDEDNESS:handedness"),n.o(t),In(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=ko(r);let o=[];for(let a of Xi(i,M0,1))o.push({x:Pe(a,1)??0,y:Pe(a,2)??0,z:Pe(a,3)??0,visibility:Pe(a,4)??0});this.landmarks.push(o)}ut(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=Ur(r);let o=[];for(let a of Xi(i,x0,1))o.push({x:Pe(a,1)??0,y:Pe(a,2)??0,z:Pe(a,3)??0,visibility:Pe(a,4)??0});this.worldLandmarks.push(o)}ut(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...nm(i,!1)),ut(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...nm(i)),ut(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function im(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}An.prototype.recognizeForVideo=An.prototype.La,An.prototype.recognize=An.prototype.Ka,An.prototype.setOptions=An.prototype.o,An.createFromModelPath=function(e,t){return Yt(An,e,{baseOptions:{modelAssetPath:t}})},An.createFromModelBuffer=function(e,t){return Yt(An,e,{baseOptions:{modelAssetBuffer:t}})},An.createFromOptions=function(e,t){return Yt(An,e,t)},An.HAND_CONNECTIONS=Zu;var hn=class extends yn{constructor(e,t){super(new qn(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],yt(e=this.j=new Uu,0,1,t=new Me),this.u=new Lu,yt(this.j,0,3,this.u),this.h=new z0,yt(this.j,0,2,this.h),bi(this.h,3,1),gt(this.h,2,.5),gt(this.u,2,.5),gt(this.j,4,.5)}get baseOptions(){return Jt(this.j,Me,1)}set baseOptions(e){yt(this.j,0,1,e)}o(e){return"numHands"in e&&bi(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&gt(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&gt(this.j,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&gt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Yn(this,e,t),im(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ti(this,e,n,t),im(this)}m(){var e=new fn;me(e,"image_in"),me(e,"norm_rect"),Kt(e,"hand_landmarks"),Kt(e,"world_hand_landmarks"),Kt(e,"handedness");let t=new Pn;ai(t,m3,this.j);let n=new nn;Ln(n,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),$t(n,"LANDMARKS:hand_landmarks"),$t(n,"WORLD_LANDMARKS:world_hand_landmarks"),$t(n,"HANDEDNESS:handedness"),n.o(t),In(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=ko(r),this.landmarks.push(Dc(i));ut(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=Ur(r),this.worldLandmarks.push(To(i));ut(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let c of i){i=Lc(c);let l=[];for(let h of i.g())l.push({score:Pe(h,2)??0,index:oi(Gn(h,1),0)??-1,categoryName:Mi(h,3)??"",displayName:Mi(h,4)??""});a.push(l)}o.call(r,...a),ut(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};hn.prototype.detectForVideo=hn.prototype.G,hn.prototype.detect=hn.prototype.F,hn.prototype.setOptions=hn.prototype.o,hn.createFromModelPath=function(e,t){return Yt(hn,e,{baseOptions:{modelAssetPath:t}})},hn.createFromModelBuffer=function(e,t){return Yt(hn,e,{baseOptions:{modelAssetBuffer:t}})},hn.createFromOptions=function(e,t){return Yt(hn,e,t)},hn.HAND_CONNECTIONS=Zu;var dg=li([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function sm(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function rm(e){try{if(!e.I)return e.h;e.I(e.h)}finally{Fc(e)}}function Ka(e,t){e=ko(e),t.push(Dc(e))}var ve=class extends yn{constructor(e,t){super(new qn(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,yt(e=this.A=new q0,0,1,t=new Me),this.u=new Lu,yt(this.A,0,2,this.u),this.aa=new _3,yt(this.A,0,3,this.aa),this.j=new Uc,yt(this.A,0,4,this.j),this.H=new U0,yt(this.A,0,5,this.H),this.v=new W0,yt(this.A,0,6,this.v),this.D=new X0,yt(this.A,0,7,this.D),gt(this.j,2,.5),gt(this.j,3,.3),gt(this.H,2,.5),gt(this.v,2,.5),gt(this.v,3,.3),gt(this.D,2,.5),gt(this.u,2,.5)}get baseOptions(){return Jt(this.A,Me,1)}set baseOptions(e){yt(this.A,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&gt(this.j,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&gt(this.j,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&gt(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&gt(this.v,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&gt(this.v,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&gt(this.D,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&gt(this.u,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.I=typeof t=="function"?t:n,sm(this),Yn(this,e,i),rm(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.I=typeof n=="function"?n:i,sm(this),Ti(this,e,s,t),rm(this)}m(){var e=new fn;me(e,"input_frames_image"),Kt(e,"pose_landmarks"),Kt(e,"pose_world_landmarks"),Kt(e,"face_landmarks"),Kt(e,"left_hand_landmarks"),Kt(e,"left_hand_world_landmarks"),Kt(e,"right_hand_landmarks"),Kt(e,"right_hand_world_landmarks");let t=new Pn,n=new Up;Oh(n,1,Xr("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(s,r){if(r!=null)if(Array.isArray(r))he(s,2,Ec(r,yu,void 0,void 0,!1));else{if(!(typeof r=="string"||r instanceof Gi||Io(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Oh(s,2,pu(r,!1,!1),qs())}})(n,this.A.g());let i=new nn;Ln(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),mc(i,8,Up,n),ue(i,"IMAGE:input_frames_image"),$t(i,"POSE_LANDMARKS:pose_landmarks"),$t(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),$t(i,"FACE_LANDMARKS:face_landmarks"),$t(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),$t(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),$t(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),$t(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),In(e,i),Nc(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Ka(s,this.h.poseLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Ur(s),o.push(To(s)),ut(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{ut(this,s)})),this.outputPoseSegmentationMasks&&($t(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Br(this,"pose_segmentation_mask"),this.g.W("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Vr(this,s,!0,!this.I)],ut(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],ut(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Ka(s,this.h.faceLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{ut(this,s)})),this.outputFaceBlendshapes&&(Kt(e,"extra_blendshapes"),$t(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Lc(s),o.push(Bu(s.g()??[]))),ut(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{ut(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Ka(s,this.h.leftHandLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Ur(s),o.push(To(s)),ut(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Ka(s,this.h.rightHandLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Ur(s),o.push(To(s)),ut(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{ut(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ve.prototype.detectForVideo=ve.prototype.G,ve.prototype.detect=ve.prototype.F,ve.prototype.setOptions=ve.prototype.o,ve.createFromModelPath=function(e,t){return Yt(ve,e,{baseOptions:{modelAssetPath:t}})},ve.createFromModelBuffer=function(e,t){return Yt(ve,e,{baseOptions:{modelAssetBuffer:t}})},ve.createFromOptions=function(e,t){return Yt(ve,e,t)},ve.HAND_CONNECTIONS=Zu,ve.POSE_CONNECTIONS=dg,ve.FACE_LANDMARKS_LIPS=Hu,ve.FACE_LANDMARKS_LEFT_EYE=Gu,ve.FACE_LANDMARKS_LEFT_EYEBROW=Wu,ve.FACE_LANDMARKS_LEFT_IRIS=cg,ve.FACE_LANDMARKS_RIGHT_EYE=Xu,ve.FACE_LANDMARKS_RIGHT_EYEBROW=qu,ve.FACE_LANDMARKS_RIGHT_IRIS=lg,ve.FACE_LANDMARKS_FACE_OVAL=Yu,ve.FACE_LANDMARKS_CONTOURS=hg,ve.FACE_LANDMARKS_TESSELATION=ug;var zn=class extends yn{constructor(e,t){super(new qn(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},yt(e=this.h=new Y0,0,1,t=new Me)}get baseOptions(){return Jt(this.h,Me,1)}set baseOptions(e){yt(this.h,0,1,e)}o(e){return yt(this.h,0,2,Gh(e,Jt(this.h,Ic,2))),this.l(e)}ua(e,t){return this.j={classifications:[]},Yn(this,e,t),this.j}va(e,t,n){return this.j={classifications:[]},Ti(this,e,n,t),this.j}m(){var e=new fn;me(e,"input_image"),me(e,"norm_rect"),Kt(e,"classifications");let t=new Pn;ai(t,x3,this.h);let n=new nn;Ln(n,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),ue(n,"IMAGE:input_image"),ue(n,"NORM_RECT:norm_rect"),$t(n,"CLASSIFICATIONS:classifications"),n.o(t),In(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=(function(r){let o={classifications:Xi(r,e3,1).map((a=>Bu(Jt(a,Ru,4)?.g()??[],oi(Gn(a,2),0),Mi(a,3))))};return uc(gs(r,2))!=null&&(o.timestampMs=oi(uc(gs(r,2)),0)),o})(i3(i)),ut(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};zn.prototype.classifyForVideo=zn.prototype.va,zn.prototype.classify=zn.prototype.ua,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(e,t){return Yt(zn,e,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(e,t){return Yt(zn,e,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(e,t){return Yt(zn,e,t)};var Rn=class extends yn{constructor(e,t){super(new qn(e,t),"image_in","norm_rect",!0),this.h=new Z0,this.embeddings={embeddings:[]},yt(e=this.h,0,1,t=new Me)}get baseOptions(){return Jt(this.h,Me,1)}set baseOptions(e){yt(this.h,0,1,e)}o(e){var t=this.h,n=Jt(this.h,Np,2);return n=n?n.clone():new Np,e.l2Normalize!==void 0?Co(n,1,e.l2Normalize):"l2Normalize"in e&&he(n,1),e.quantize!==void 0?Co(n,2,e.quantize):"quantize"in e&&he(n,2),yt(t,0,2,n),this.l(e)}Ba(e,t){return Yn(this,e,t),this.embeddings}Ca(e,t,n){return Ti(this,e,n,t),this.embeddings}m(){var e=new fn;me(e,"image_in"),me(e,"norm_rect"),Kt(e,"embeddings_out");let t=new Pn;ai(t,y3,this.h);let n=new nn;Ln(n,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),$t(n,"EMBEDDINGS:embeddings_out"),n.o(t),In(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=a3(i),this.embeddings=(function(r){return{embeddings:Xi(r,r3,1).map((o=>{let a={headIndex:oi(Gn(o,3),0)??-1,headName:Mi(o,4)??""};if(Gm(o,Vh,Eh(o,1))!==void 0)o=Ir(o=Jt(o,Vh,Eh(o,1)),1,ys),a.floatEmbedding=o.slice();else{let c=new Uint8Array(0);a.quantizedEmbedding=Jt(o,s3,Eh(o,2))?.qa()?.h()??c}return a})),timestampMs:oi(uc(gs(r,2)),0)}})(i),ut(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Rn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Bp(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Bp(Op(e.quantizedEmbedding),Op(t.quantizedEmbedding))}return e},Rn.prototype.embedForVideo=Rn.prototype.Ca,Rn.prototype.embed=Rn.prototype.Ba,Rn.prototype.setOptions=Rn.prototype.o,Rn.createFromModelPath=function(e,t){return Yt(Rn,e,{baseOptions:{modelAssetPath:t}})},Rn.createFromModelBuffer=function(e,t){return Yt(Rn,e,{baseOptions:{modelAssetBuffer:t}})},Rn.createFromOptions=function(e,t){return Yt(Rn,e,t)};var Yh=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function om(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function am(e){try{let t=new Yh(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Fc(e)}}Yh.prototype.close=Yh.prototype.close;var xn=class extends yn{constructor(e,t){super(new qn(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Fu,this.v=new $0,yt(this.h,0,3,this.v),yt(e=this.h,0,1,t=new Me)}get baseOptions(){return Jt(this.h,Me,1)}set baseOptions(e){yt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?he(this.h,2,Xr(e.displayNamesLocale)):"displayNamesLocale"in e&&he(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){(function(e){let t=Xi(e.fa(),nn,1).filter((n=>Mi(n,1).includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],1<t.length)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(Jt(t[0],Pn,7)?.l()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=Mi(n,1)}))})(this)}ga(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,om(this),Yn(this,e,i),am(this)}Na(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,om(this),Ti(this,e,s,t),am(this)}Fa(){return this.u}m(){var e=new fn;me(e,"image_in"),me(e,"norm_rect");let t=new Pn;ai(t,K0,this.h);let n=new nn;Ln(n,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),n.o(t),In(e,n),Nc(this,e),this.outputConfidenceMasks&&(Kt(e,"confidence_masks"),$t(n,"CONFIDENCE_MASKS:confidence_masks"),Br(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Vr(this,r,!0,!this.j))),ut(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],ut(this,i)}))),this.outputCategoryMask&&(Kt(e,"category_mask"),$t(n,"CATEGORY_MASK:category_mask"),Br(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=Vr(this,i,!1,!this.j),ut(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,ut(this,i)}))),Kt(e,"quality_scores"),$t(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,ut(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};xn.prototype.getLabels=xn.prototype.Fa,xn.prototype.segmentForVideo=xn.prototype.Na,xn.prototype.segment=xn.prototype.ga,xn.prototype.setOptions=xn.prototype.o,xn.createFromModelPath=function(e,t){return Yt(xn,e,{baseOptions:{modelAssetPath:t}})},xn.createFromModelBuffer=function(e,t){return Yt(xn,e,{baseOptions:{modelAssetBuffer:t}})},xn.createFromOptions=function(e,t){return Yt(xn,e,t)};var Zh=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Zh.prototype.close=Zh.prototype.close;var P3=class extends mt{constructor(e){super(e)}},Hr=[0,Ae,-2],L3=[0,Wi,-3,Le],kc=[0,Wi,-3,Le,Wi,-1],fg=[0,kc],I3=[0,fg,Hr],U3=[0,kc,Hr],pg=[0,kc,Ae,-1],D3=[0,pg,Hr],N3=[0,Wi,-3,Le,Hr,-1],F3=[0,Wi,-3,Le,Si],Rh=class extends mt{constructor(e){super(e)}},cm=[0,Wi,-1,Le],mg=class extends mt{constructor(){super()}};mg.B=[1];var lm=class extends mt{constructor(e){super(e)}},$h=[1,2,3,4,5,6,7,8,9,10,14,15],O3=[0,$h,oe,kc,oe,U3,oe,fg,oe,I3,oe,cm,oe,F3,oe,L3,oe,[0,se,Wi,-2,Le,Ae,Le,-1,2,Wi,Hr],oe,pg,oe,D3,Wi,Hr,se,oe,N3,oe,[0,Ne,cm]],B3=[0,se,Ae,-1,Le],Jh=class extends mt{constructor(){super()}};Jh.B=[1],Jh.prototype.g=Pc([0,Ne,O3,se,B3]);var vi=class extends yn{constructor(e,t){super(new qn(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Fu,this.v=new $0,yt(this.h,0,3,this.v),yt(e=this.h,0,1,t=new Me)}get baseOptions(){return Jt(this.h,Me,1)}set baseOptions(e){yt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}ga(e,t,n,i){let s=typeof n!="function"?n:{};this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.J+1,i=new Jh;let r=new lm;var o=new P3;if(bi(o,1,255),yt(r,0,12,o),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var a=new Rh;Co(a,3,!0),gt(a,1,t.keypoint.x),gt(a,2,t.keypoint.y),bo(r,5,$h,a)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new mg,t.scribble))Co(t=new Rh,3,!0),gt(t,1,a.x),gt(t,2,a.y),mc(o,1,Rh,t);bo(r,15,$h,o)}mc(i,1,lm,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",n),Yn(this,e,s);t:{try{let l=new Zh(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var c=l;break t}this.j(l)}finally{Fc(this)}c=void 0}return c}m(){var e=new fn;me(e,"image_in"),me(e,"roi_in"),me(e,"norm_rect_in");let t=new Pn;ai(t,K0,this.h);let n=new nn;Ln(n,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),ue(n,"IMAGE:image_in"),ue(n,"ROI:roi_in"),ue(n,"NORM_RECT:norm_rect_in"),n.o(t),In(e,n),Nc(this,e),this.outputConfidenceMasks&&(Kt(e,"confidence_masks"),$t(n,"CONFIDENCE_MASKS:confidence_masks"),Br(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Vr(this,r,!0,!this.j))),ut(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],ut(this,i)}))),this.outputCategoryMask&&(Kt(e,"category_mask"),$t(n,"CATEGORY_MASK:category_mask"),Br(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=Vr(this,i,!1,!this.j),ut(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,ut(this,i)}))),Kt(e,"quality_scores"),$t(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,ut(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};vi.prototype.segment=vi.prototype.ga,vi.prototype.setOptions=vi.prototype.o,vi.createFromModelPath=function(e,t){return Yt(vi,e,{baseOptions:{modelAssetPath:t}})},vi.createFromModelBuffer=function(e,t){return Yt(vi,e,{baseOptions:{modelAssetBuffer:t}})},vi.createFromOptions=function(e,t){return Yt(vi,e,t)};var Vn=class extends yn{constructor(e,t){super(new qn(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},yt(e=this.h=new Ou,0,1,t=new Me)}get baseOptions(){return Jt(this.h,Me,1)}set baseOptions(e){yt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?he(this.h,2,Xr(e.displayNamesLocale)):"displayNamesLocale"in e&&he(this.h,2),e.maxResults!==void 0?bi(this.h,3,e.maxResults):"maxResults"in e&&he(this.h,3),e.scoreThreshold!==void 0?gt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&he(this.h,4),e.categoryAllowlist!==void 0?pc(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&he(this.h,5),e.categoryDenylist!==void 0?pc(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&he(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},Yn(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Ti(this,e,n,t),this.j}m(){var e=new fn;me(e,"input_frame_gpu"),me(e,"norm_rect"),Kt(e,"detections");let t=new Pn;ai(t,b3,this.h);let n=new nn;Ln(n,"mediapipe.tasks.vision.ObjectDetectorGraph"),ue(n,"IMAGE:input_frame_gpu"),ue(n,"NORM_RECT:norm_rect"),$t(n,"DETECTIONS:detections"),n.o(t),In(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=v0(r),this.j.detections.push(Q0(i));ut(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Vn.prototype.detectForVideo=Vn.prototype.G,Vn.prototype.detect=Vn.prototype.F,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=async function(e,t){return Yt(Vn,e,{baseOptions:{modelAssetPath:t}})},Vn.createFromModelBuffer=function(e,t){return Yt(Vn,e,{baseOptions:{modelAssetBuffer:t}})},Vn.createFromOptions=function(e,t){return Yt(Vn,e,t)};var Kh=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function hm(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function um(e){try{let t=new Kh(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.j)return t;e.j(t)}finally{Fc(e)}}Kh.prototype.close=Kh.prototype.close;var un=class extends yn{constructor(e,t){super(new qn(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,yt(e=this.h=new j0,0,1,t=new Me),this.D=new X0,yt(this.h,0,3,this.D),this.v=new W0,yt(this.h,0,2,this.v),bi(this.v,4,1),gt(this.v,2,.5),gt(this.D,2,.5),gt(this.h,4,.5)}get baseOptions(){return Jt(this.h,Me,1)}set baseOptions(e){yt(this.h,0,1,e)}o(e){return"numPoses"in e&&bi(this.v,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&gt(this.v,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&gt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&gt(this.D,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,hm(this),Yn(this,e,i),um(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,hm(this),Ti(this,e,s,t),um(this)}m(){var e=new fn;me(e,"image_in"),me(e,"norm_rect"),Kt(e,"normalized_landmarks"),Kt(e,"world_landmarks"),Kt(e,"segmentation_masks");let t=new Pn;ai(t,S3,this.h);let n=new nn;Ln(n,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),$t(n,"NORM_LANDMARKS:normalized_landmarks"),$t(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),In(e,n),Nc(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=ko(r),this.landmarks.push(Dc(i));ut(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],ut(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=Ur(r),this.worldLandmarks.push(To(i));ut(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],ut(this,i)})),this.outputSegmentationMasks&&($t(n,"SEGMENTATION_MASK:segmentation_masks"),Br(this,"segmentation_masks"),this.g.da("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Vr(this,r,!0,!this.j))),ut(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],ut(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};un.prototype.detectForVideo=un.prototype.G,un.prototype.detect=un.prototype.F,un.prototype.setOptions=un.prototype.o,un.createFromModelPath=function(e,t){return Yt(un,e,{baseOptions:{modelAssetPath:t}})},un.createFromModelBuffer=function(e,t){return Yt(un,e,{baseOptions:{modelAssetBuffer:t}})},un.createFromOptions=function(e,t){return Yt(un,e,t)},un.POSE_CONNECTIONS=dg;var k3=Math.PI,Fe=(e,t,n)=>Math.min(Math.max(e,t),n),$u=class{constructor(t=1.4,n=.25){this.mc=t,this.b=n,this.x=null,this.dx=0}f(t,n){if(this.x===null)return this.x=t,t;let i=r=>1/(1+1/(2*k3*r*n)),s=(t-this.x)/n;return this.dx+=(s-this.dx)*i(1),this.x+=(t-this.x)*i(this.mc+this.b*Math.abs(this.dx)),this.x}reset(){this.x=null,this.dx=0}},Un=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],z3=e=>Math.hypot(...e),Ho=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],V3=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ai=e=>{let t=z3(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},Vo=(e,t)=>Math.acos(Fe(Ho(Ai(e),Ai(t)),-1,1)),zc=class{constructor(t){this.base=t,this.F=new Map,this.st={face:null,hands:{L:null,R:null},pose:null,t:0},this.n=0}flt(t,n,i,s,r){let o=this.F.get(t);return o||(o=new $u(s,r),this.F.set(t,o)),o.f(n,i)}async start(t,n,i={}){if(!navigator.mediaDevices?.getUserMedia)throw new Error("\u9019\u500B\u700F\u89BD\u5668\u4E0D\u80FD\u958B\u651D\u5F71\u6A5F\u3002\u8ACB\u7528 Chrome \u6216 Safari \u958B\u555F\u7DB2\u5740\uFF08\u4E0D\u8981\u7528 App \u5167\u5EFA\u700F\u89BD\u5668\uFF09");if(n("\u8ACB\u5141\u8A31\u4F7F\u7528\u651D\u5F71\u6A5F\u2026"),this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1}),t.srcObject=this.stream,await t.play(),!this.face){n("\u8F09\u5165\u52D5\u4F5C\u8FA8\u8B58\uFF08\u7B2C\u4E00\u6B21\u7D04 25 MB\uFF09\u2026");let s=await hs.forVisionTasks(this.base+"tasks-vision/0.10.14/wasm"),r=async(o,a,c)=>{for(let l of["GPU","CPU"])try{return await o.createFromOptions(s,{baseOptions:{modelAssetPath:this.base+a,delegate:l},runningMode:"VIDEO",...c})}catch(h){if(l==="CPU")throw h}};this.face=await r(xe,"face_landmarker/float16/1/face_landmarker.task",{numFaces:1,outputFaceBlendshapes:!0,outputFacialTransformationMatrixes:!0}),n("\u81C9\u90E8\u5C31\u7DD2\uFF0C\u8F09\u5165\u624B\u90E8\u2026"),this.hand=await r(hn,"hand_landmarker/hand_landmarker.task",{numHands:2,minHandDetectionConfidence:.5,minTrackingConfidence:.5}).catch(()=>null),n("\u624B\u90E8\u5C31\u7DD2\uFF0C\u8F09\u5165\u8EAB\u9AD4\u2026"),this.poseM=await r(un,"pose_landmarker/pose_landmarker_lite.task",{numPoses:1,minPoseDetectionConfidence:.5}).catch(()=>null)}this.video=t,this.on=!0,this.last=-1,n("")}stop(){this.on=!1,this.stream?.getTracks().forEach(t=>t.stop()),this.st.face=this.st.pose=null,this.st.hands={L:null,R:null}}step(t){if(!this.on||this.video.readyState<2||this.video.currentTime===this.last)return!1;let n=this.video;this.last=n.currentTime;let i=Fe((t-(this.tp||t-33))/1e3,.008,.12);this.tp=t,this.n++;let s=n.videoWidth/n.videoHeight,r=this.face.detectForVideo(n,t);this.readFace(r,i,s);let o=this.poseM&&this.hand;return this.hand&&(!o||this.n%2===0)&&this.readHands(this.hand.detectForVideo(n,t),i*(o?2:1),s,t),this.poseM&&(!o||this.n%2===1)&&this.readPose(this.poseM.detectForVideo(n,t),i*(o?2:1),s,t),this.st.t=t,!0}readFace(t,n,i){if(!t.faceLandmarks?.length){this.st.face=null;return}let s=t.facialTransformationMatrixes?.[0]?.data,r={};for(let m of t.faceBlendshapes[0].categories)r[m.categoryName]=m.score;let o=0,a=0,c=0;if(s){let m=s[8],_=s[9],g=s[10],p=s[1],f=s[5];a=Math.asin(Fe(_,-1,1)),o=Math.atan2(m,g),c=Math.atan2(p,f)}let l=t.faceLandmarks[0],h=l[1],u=(m,_,g=1.6,p=.6)=>this.flt("f"+m,_,n,g,p),d={yaw:u("y",-o),pitch:u("p",a),roll:u("r",-c),x:u("x",(.5-h.x)*i),y:u("yy",.5-h.y),z:u("z",s?-s[14]:40),B:{}};for(let m in r)d.B[m]=this.flt("b"+m,r[m],n,/Blink/.test(m)?6:3.2,2);this.st.face=d}readHands(t,n,i,s){let r={L:null,R:null},o=t.landmarks?.length||0,a=this.st.face?.x,c=o===2&&Math.abs(t.landmarks[0][0].x-t.landmarks[1][0].x)>.08?t.landmarks[0][0].x<t.landmarks[1][0].x?["R","L"]:["L","R"]:null;for(let l=0;l<o;l++){let u=(t.handednesses||t.handedness)[l][0].categoryName==="Left"?"R":"L",d=t.landmarks[l],m=this.st.pose;if(m){let S=d[0],N=Math.hypot(S.x-m.raw[15].x,S.y-m.raw[15].y),q=Math.hypot(S.x-m.raw[16].x,S.y-m.raw[16].y);Math.abs(N-q)>.06&&m.raw[15].visibility>.4&&m.raw[16].visibility>.4&&(u=N<q?"L":"R")}if(c)u=c[l];else if(o===1&&a!=null){let S=(.5-d[0].x)*i-a;Math.abs(S)>.3&&(u=S>0?"R":"L")}let _=u==="L"?"R":"L";if(r[_])continue;let g=t.worldLandmarks[l].map((S,N)=>[this.flt(_+N+"x",-S.x,n,2.2,8),this.flt(_+N+"y",-S.y,n,2.2,8),this.flt(_+N+"z",-S.z,n,1.6,6)]),p=_==="L"?1:-1,f=Ai(Un(g[9],g[0])),E=Ai(V3(f,Un(g[5],g[17])).map(S=>S*p)),x=Ai(Un(g[5],g[17])),w=[];for(let S=1;S<5;S++){let N=1+S*4,q=Un(g[N+1],g[N]),tt=Un(g[N+2],g[N+1]),C=Un(g[N+3],g[N+2]),U=Math.atan2(Ho(Ai(q),E),Ho(Ai(q),f));w.push({c:[Fe(U,-.35,1.6),Fe(Vo(q,tt),0,1.85),Fe(Vo(tt,C)*.9,0,1.2)],sp:Fe(-Math.asin(Fe(Ho(Ai(q),x),-1,1))*.9*Math.cos(Fe(U,0,1.4))*-1,-.35,.35)})}let P=Un(g[2],g[1]),A=Un(g[3],g[2]),T=Un(g[4],g[3]),X=Fe(Math.asin(Fe(Ho(Ai(Un(g[4],g[1])),E),-1,1)),-.2,1),y=Fe(Vo(Un(g[4],g[2]),x)-.75,0,1.4);w.unshift({c:[Fe(X*.9,0,.9),Fe(Vo(P,A),0,.9),Fe(Vo(A,T),0,1.2)],sp:-Fe(y*.55,0,.6)}),r[_]={u:f,pn:E,flex:w,img:[(.5-d[0].x)*i,.5-d[0].y],size:Math.hypot((d[0].x-d[9].x)*i,d[0].y-d[9].y),t:s}}for(let l of"LR")if(!r[l])for(let h=0;h<21;h++)for(let u of"xyz")this.F.get(l+h+u)?.reset();this.st.hands=r}readPose(t,n,i,s){if(!t.worldLandmarks?.length){this.st.pose=null;return}let r=t.landmarks[0],o=t.worldLandmarks[0].map((d,m)=>[this.flt("p"+m+"x",-d.x,n,1.8,2.2),this.flt("p"+m+"y",-d.y,n,1.8,2.2),this.flt("p"+m+"z",-d.z,n,1,1.2)]),a=d=>d.x>-.02&&d.x<1.02&&d.y>-.02&&d.y<1.03,c=r.map((d,m)=>this.flt("v"+m,(d.visibility??1)*(a(d)?1:.1),n,1.2,0)),l={raw:r,W:o,vis:c,t:s,A:i},h=Un(o[11],o[12]),u=Ai(Un(o[12],o[11]));l.twist=Math.atan2(-u[2],u[0]),l.tilt=Math.asin(Fe(u[1],-1,1)),l.sx=(.5-(r[11].x+r[12].x)/2)*i,l.sy=.5-(r[11].y+r[12].y)/2,l.sw=Math.hypot((r[11].x-r[12].x)*i,r[11].y-r[12].y),l.legs=Math.min(c[25],c[26],c[27],c[28])>.55,this.st.pose=l}};function gg(e){let t=h=>e[h]||0,n=(h,u,d)=>Fe((h-u)/(d-u),0,1),i=n(t("eyeBlinkRight"),.12,.62),s=n(t("eyeBlinkLeft"),.12,.62),r=n((t("mouthSmileLeft")+t("mouthSmileRight"))/2,.12,.75),o=n(t("jawOpen"),.03,.55),a=n(t("mouthPucker"),.25,.85),c=n(t("mouthFunnel"),.08,.55),l=n((t("mouthStretchLeft")+t("mouthStretchRight"))/2,.12,.6);return{blinkL:Math.abs(i-s)<.28?(i+s)/2:i,blinkR:Math.abs(i-s)<.28?(i+s)/2:s,smile:r,jaw:o,puck:a,fun:c,wide:l,browUp:n(t("browInnerUp"),.12,.7),browDn:n((t("browDownLeft")+t("browDownRight"))/2,.12,.7),wideEye:n((t("eyeWideLeft")+t("eyeWideRight"))/2,.12,.6),frown:n((t("mouthFrownLeft")+t("mouthFrownRight"))/2,.1,.5),gx:Fe((t("eyeLookInLeft")-t("eyeLookOutLeft")+(t("eyeLookOutRight")-t("eyeLookInRight")))/2,-1,1),gy:Fe((t("eyeLookUpLeft")+t("eyeLookUpRight")-(t("eyeLookDownLeft")+t("eyeLookDownRight")))/2,-1,1)}}var _g=(e,t,n)=>Math.min(Math.max(e,t),n),Zs={room:{n:"\u76F4\u64AD\u623F",w:{src:"room",box:[.2,.145,.815,.583],vp:[.5,.45]},t:{src:"room_v",box:[.2,.2,.8,.6],vp:[.5,.45]},tint:"linear-gradient(105deg,rgba(255,176,96,.20),rgba(70,60,230,.10) 45%,rgba(255,150,90,.14))",sh:.5,fg:1},loft:{n:"\u767D\u5929\u5DE5\u4F5C\u5BA4",w:{src:"loft",box:[.314,.076,.835,.609],vp:[.5,.45]},t:{src:"loft_v",box:[.2,.12,.8,.6],vp:[.5,.45]},tint:"linear-gradient(120deg,rgba(255,240,205,.30),rgba(255,255,255,0) 55%,rgba(120,120,220,.10))",sh:.34,fg:1},roof:{n:"\u5C4B\u9802\u8857\u982D",w:{src:"roof",box:[.246,-3,.778,.538],vp:[.5,.44]},t:{src:"roof_v",box:[.18,-3,.82,.56],vp:[.5,.45]},tint:"linear-gradient(180deg,rgba(255,120,150,.16),rgba(255,170,120,.12) 40%,rgba(60,60,210,.16))",sh:.46,fg:0},white:{n:"\u7D14\u767D",css:"#f4f3fb",sh:.18},green:{n:"\u7DA0\u5E55",css:"#00b140",sh:0}},H3=`precision highp float; varying vec2 v; uniform sampler2D t,o,tb,ob; uniform vec4 box,boxO; uniform vec2 vp,vpO; uniform vec3 cam; uniform vec2 at; uniform float sc,asp,ia,iaO,mixv,blur,px; 
vec3 one(sampler2D s,sampler2D sb,vec4 b,vec2 p0,float a){ vec2 q=(v-at)/sc; q.x*=asp/a; vec2 L=(b.xy-p0),R=(b.zw-p0); vec3 d=vec3(q,1.); vec3 c=vec3(cam.xy*vec2(1./a,1.),cam.z); float tt=(1.-c.z)/d.z; 
  if(d.x<-1e-5) tt=min(tt,(L.x-c.x)/d.x); if(d.x>1e-5) tt=min(tt,(R.x-c.x)/d.x); if(d.y<-1e-5) tt=min(tt,(L.y-c.y)/d.y); if(d.y>1e-5) tt=min(tt,(R.y-c.y)/d.y); vec3 h=c+d*tt; vec2 uv=clamp(p0+h.xy/max(h.z,.05),.002,.998); float far=smoothstep(.15,1.,h.z); return mix(texture2D(s,uv).rgb,texture2D(sb,uv).rgb,clamp(px*(.45+.75*far),0.,1.)); }
void main(){ vec3 a=one(t,tb,box,vp,ia); if(mixv<1.) a=mix(one(o,ob,boxO,vpO,iaO),a,mixv); gl_FragColor=vec4(a,1.); }`,Vc=class{constructor(t){this.base=t,this.c=document.getElementById("bgc"),this.fg=document.getElementById("fg"),this.tint=document.getElementById("tint"),this.g=this.c.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"low-power"}),this.tx={},this.k=null,this.m=1,this.cam=[0,0,0];let n=this.g;if(!n)return;let i=(o,a)=>{let c=n.createShader(o);return n.shaderSource(c,a),n.compileShader(c),n.getShaderParameter(c,n.COMPILE_STATUS)||console.error(n.getShaderInfoLog(c)),c},s=this.p=n.createProgram();n.attachShader(s,i(n.VERTEX_SHADER,"attribute vec2 a; varying vec2 v; void main(){ v=vec2(a.x*.5+.5,.5-a.y*.5); gl_Position=vec4(a,0.,1.); }")),n.attachShader(s,i(n.FRAGMENT_SHADER,H3)),n.linkProgram(s),n.useProgram(s),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let r=n.getAttribLocation(s,"a");n.enableVertexAttribArray(r),n.vertexAttribPointer(r,2,n.FLOAT,!1,0,0),this.u=o=>n.getUniformLocation(s,o)}one(t){return new Promise((n,i)=>{let s=new Image;s.onload=()=>{let r=this.g,o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGB,r.RGB,r.UNSIGNED_BYTE,s);for(let[a,c]of[[r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE],[r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE],[r.TEXTURE_MIN_FILTER,r.LINEAR],[r.TEXTURE_MAG_FILTER,r.LINEAR]])r.texParameteri(r.TEXTURE_2D,a,c);n({t:o,a:s.width/s.height})},s.onerror=()=>i(new Error("\u80CC\u666F\u8B80\u53D6\u5931\u6557")),s.src=this.base+t+".webp"})}async load(t){if(this.tx[t])return this.tx[t];let[n,i]=await Promise.all([this.one(t),this.one(t+"_b")]);return this.tx[t]={t:n.t,b:i.t,a:n.a}}variant(t){let n=Zs[t];return n.css?null:innerWidth/innerHeight<1?n.t:n.w}async set(t){let n=Zs[t];this.want=t;let i=this.variant(t);if(i){let s=await this.load(i.src);if(this.want!==t)return;this.prev=this.cur,this.cur={v:i,x:s},this.m=this.prev?0:1}else this.cur=null,this.m=1;this.k=t,this.c.hidden=!i,document.body.style.background=n.css||"#17163a",document.body.dataset.scene=t,this.fg.hidden=!n.fg,this.tint.style.background=n.tint||"none",this.dirty=9}draw(t,n,i,s){if(!this.cur||!this.g)return;let r=this.g,o=Math.min(devicePixelRatio,1.5)*(s>1.4?.6:.85),a=Math.round(innerWidth*o),c=Math.round(innerHeight*o);(this.c.width!==a||this.c.height!==c)&&(this.c.width=a,this.c.height=c);let l=this.variant(this.k);l&&l!==this.cur.v&&!this.sw&&(this.sw=1,this.set(this.k).finally(()=>this.sw=0)),this.m=Math.min(1,this.m+t*2.2);let{v:h,x:u}=this.cur,d=innerWidth/innerHeight,m=[.5,_g(.315+.1*(s-1),0,.46)],g=Math.max((1-m[1])/(1-h.vp[1]),m[1]/h.vp[1],d/u.a*Math.max(.5/h.vp[0],.5/(1-h.vp[0])))*(1.03+.17*Math.sqrt(Math.max(s-1,0)));r.viewport(0,0,a,c);let p=this.u;r.useProgram(this.p);let f=(x,w,P)=>{r.activeTexture(r.TEXTURE0+w),r.bindTexture(r.TEXTURE_2D,P),r.uniform1i(p(x),w)},E=this.m<1&&this.prev?this.prev:this.cur;f("t",0,u.t),f("o",1,E.x.t),f("tb",2,u.b),f("ob",3,E.x.b),r.uniform4fv(p("box"),h.box),r.uniform2fv(p("vp"),h.vp),r.uniform4fv(p("boxO"),E.v.box),r.uniform2fv(p("vpO"),E.v.vp),r.uniform1f(p("ia"),u.a),r.uniform1f(p("iaO"),E.x.a),r.uniform3f(p("cam"),n*.075,i*.04,.02+.06*Math.min(Math.max(s-1,0),1.5)),r.uniform2fv(p("at"),m),r.uniform1f(p("sc"),g),r.uniform1f(p("asp"),d),r.uniform1f(p("mixv"),this.m),r.uniform1f(p("blur"),1),r.uniform1f(p("px"),.12+.8*_g((s-1)/1.6,0,1)),r.drawArrays(r.TRIANGLES,0,3),this.fg.style.transform=`translate(${(-n*5.5).toFixed(2)}vmax,${(-i*3+(s-1)*3).toFixed(2)}vmax) scale(${(1.08+.12*(s-1)).toFixed(3)})`}};var Re=e=>document.getElementById(e),ad=new URLSearchParams(location.search),jt=(e,t,n)=>Math.min(Math.max(e,t),n),fi=(e,t,n)=>e+(t-e)*n,$e=(e,t,n)=>(n=jt((n-e)/(t-e),0,1),n*n*(3-2*n)),di=e=>{Re("status").textContent=e||"",Re("status").hidden=!e},ed=class{constructor(t,n){this.x=t,this.v=0,this.hz=n}to(t,n,i=this.hz,s=1){let r=6.283*i,o=Math.max(1,Math.ceil(n*r*2)),a=n/o;for(let c=0;c<o;c++)this.v+=(r*r*(t-this.x)-2*s*r*this.v)*a,this.x+=this.v*a;return this.x}},qc={},be=(e,t,n,i=2.2,s=1)=>(qc[e]||(qc[e]=new ed(t,i))).to(t,n,i,s),qi=(e,t)=>Math.sin(e*.73+t)*.5+Math.sin(e*1.31+t*2.1)*.3+Math.sin(e*2.17+t*.7)*.2,Qs=new fo({canvas:Re("view"),alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:ad.has("shot")});Qs.outputColorSpace=ei;Qs.autoClear=!1;Qs.setClearColor(0,0);var wg=new za,$s=new uo(0,1,0,1,-10,10),jr=[782,838],G3=[318,408],Hc=.345,vg=[784,350-378*.345],W3=`
uniform vec3 rot; uniform mat3 HM; uniform float shell; uniform vec4 sw[5]; uniform vec2 hang; uniform vec3 anc; uniform float jawD,lag;
const vec3 HO=vec3(782.,1000.,-22.);
float jawY(float d){ return mix(1002.,1207.,smoothstep(-40.,285.,d)); }
vec3 turn(vec3 p,out vec3 nn,vec3 n){ float wn=shell*smoothstep(8.,120.,uv.y*400.); if(shell>.5){ float j=smoothstep(1010.,1190.,p.y)*(1.-wn)*smoothstep(40.,200.,p.z); p.y+=jawD*j; }
  vec3 a=anc.x>0.?anc:p; vec3 q=a-HO; q.x*=1.-.10*wn; float yw=rot.x*(1.-wn*.5), pt=rot.y*(1.-wn*.85); if(lag>.5){ yw*=.22; pt*=.55; q.z=min(q.z,-60.); } float cy=cos(yw),sy=sin(yw),cp=cos(pt),sp=sin(pt);
  float x=q.x*cy+q.z*sy, z=q.z*cy-q.x*sy; float y=q.y*cp-z*sp, z2=z*cp+q.y*sp; float nx=n.x*cy+n.z*sy, nz=n.z*cy-n.x*sy; nn=vec3(nx,n.y*cp-nz*sp,nz*cp+n.y*sp);
  if(lag>.5){ float s1=sin(rot.x); x=x*(1.-.20*abs(s1))-s1*185.; z2-=420.; }
  if(anc.x>0.){ x+=(p.x-anc.x)*mix(1.,abs(cy),.55); y+=p.y-anc.y; z2+=120.; }
  if(hang.y>0.){ float t=max((p.y-hang.x)/hang.y,0.); float u=clamp((p.x-160.)/1220.,0.,1.)*4.; int i=int(min(floor(u),3.)); vec4 s=mix(sw[i],sw[i+1],smoothstep(0.,1.,u-float(i))); float w1=min(t*t*(3.-2.*min(t,1.)),1.4); float w2=max(t-.45,0.); float dx=s.x*w1+s.y*w2*w2*2.2; x+=dx; y-=abs(dx)*.10; }
  float k=1.+(z2-300.)*.00017; vec2 o=vec2(x,y)*k+HO.xy-vec2(${jr[0]}.,${jr[1]}.); return vec3((HM*vec3(o,1.)).xy,z2*.004); }`,cd="precision highp float; varying vec2 vU; uniform sampler2D map; uniform float op; ",bs={},Ci,X3=new Ha,q3=e=>new Promise((t,n)=>X3.load("parts/"+e+".webp?v5",i=>{i.colorSpace=mn,i.premultiplyAlpha=!0,i.flipY=!1,i.generateMipmaps=!0,i.minFilter=Fs,i.anisotropy=4,bs[e]=i,t()},void 0,()=>n(new Error("\u5716\u5C64 "+e+" \u8B80\u53D6\u5931\u6557")))),sn={rot:{value:new B},HM:{value:new Ot},swF:{value:Array.from({length:5},()=>new ie)},swB:{value:Array.from({length:5},()=>new ie)},hr:{value:new Zt(...G3)}};sn.rotN={value:new B};sn.jawD={value:0};var Ju={};sn.swE={value:Array.from({length:5},()=>new ie)};function ld(e,t,n,i,s,r){let o=new ii,a=[],c=[],l=[];for(let h=0;h<=r;h++)for(let u=0;u<=s;u++)a.push(e+n*u/s,t+i*h/r,0),c.push(u/s,h/r);for(let h=0;h<r;h++)for(let u=0;u<s;u++){let d=h*(s+1)+u;l.push(d,d+1,d+s+1,d+1,d+s+2,d+s+1)}return o.setAttribute("position",new _n(a,3)),o.setAttribute("uv",new _n(c,2)),o.setIndex(l),o}var Y3=0,Js={};function $c(e,t,n,i,s){let r=new si({vertexShader:n,fragmentShader:i,uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,side:jn,blending:fh,blendSrc:Ga,blendDst:Sr,blendSrcAlpha:Ga,blendDstAlpha:Sr}),o=new On(t,r);return o.frustumCulled=!1,o.renderOrder=Y3++,wg.add(o),Js[e]=o}var Tg=cd+"void main(){ gl_FragColor=texture2D(map,vU)*op; }",nd,Yc;function Z3(e){let t=Yc.mesh[e];if(Ju[e])return Ju[e];let n=new Float32Array(nd,t.v[0],t.v[1]*9),i=new Va(n,9),s=new ii;return s.setAttribute("position",new Bs(i,3,0)),s.setAttribute("normal",new Bs(i,3,3)),s.setAttribute("uv",new Bs(i,2,6)),s.setAttribute("fade",new Bs(i,1,8)),s.setIndex(new Xe(new Uint32Array(nd,t.i[0],t.i[1]),1)),Ju[e]=s}var $3=(e,t="")=>W3+`attribute float fade; varying vec2 vU; varying vec3 vP; varying vec3 vN; varying float vF; void main(){ vU=uv; vP=position; vF=fade; vec3 n; vec3 q=turn(position${e?"+normal*"+e:""},n,normal); vN=n; ${t} gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`;function Go(e,t,n,i,{dw:s=!0,sway:r="swF",hang:o=[0,0],shell:a=0,anc:c=[0,0,0],grow:l="",ofs:h="",lag:u=0}={}){let d=$c(e,typeof t=="string"?Z3(t):t,$3(l,h),n,{op:{value:1},rot:sn.rot,HM:sn.HM,shell:{value:a},lag:{value:u},jawD:sn.jawD,sw:sn[r],hang:{value:new Zt(...o)},anc:{value:new B(...c)},...i});return d.material.depthTest=!0,d.material.depthWrite=s,d}var J3=(e,t,n=0)=>`precision highp float; varying vec2 vU; varying vec3 vP; varying vec3 vN; varying float vF; uniform sampler2D map; uniform float op; uniform vec3 rot; void main(){ vec4 c=texture2D(map,vU); float l=max(c.r,max(c.g,c.b))/max(c.a,.02); float f=vF;
  float az=degrees(atan(abs(vP.x-784.)/460.,(vP.z+48.)/497.)); float tn=vP.x<784.?rot.x:-rot.x; float near=smoothstep(.06,.62,tn), prof=smoothstep(.84,1.18,tn); float on=max(smoothstep(.02,.22,tn),smoothstep(.05,.22,abs(rot.y))*smoothstep(1060.,930.,vP.y)); float sp=mix(mix(106.,62.,near),-30.,prof); float wv=7.*sin(vP.y*.021+vP.x*.013);
  ${n===1?"f*=smoothstep(sp+24.,sp-6.,az+wv);":n===2?"f*=smoothstep(sp-34.,sp-14.,az+wv)*on;":""}
  float th=l*.36; f=f>.995?1.:smoothstep(th,th+.34,f); ${t?"f*=smoothstep(1285.,1215.,vP.y);":""} c*=f; ${e?"if(c.a<.93) discard;":"if(c.a>=.93||c.a<.004) discard;"} gl_FragColor=c*op; }`,K3=`precision highp float; varying vec2 vU; varying vec3 vP; varying vec3 vN; uniform sampler2D map,at,hf; uniform vec3 skin; uniform vec4 hr; uniform vec2 hsh;
uniform vec4 rP[16],rA[16]; uniform vec4 eL,eR; uniform vec2 gz,mhL,mhR; uniform float wide,browY; uniform float TL[5],LL[5],CL[5],SL[5],TR[5],LR[5],CR[5],SR[5]; uniform float w[5]; uniform vec4 m; uniform float skinOnly;
float jawY(float d){ return mix(1002.,1207.,smoothstep(-40.,285.,d)); }
float P(float a[5],float u){ return (((a[0]*u+a[1])*u+a[2])*u+a[3])*u+a[4]; }
vec4 S(vec4 a,vec4 r,vec2 p){ vec2 q=(p-r.xy)/r.zw; vec4 c=texture2D(at,a.xy+clamp(q,0.,1.)*a.zw); vec2 k=step(vec2(0.),q)*step(q,vec2(1.)); return c*k.x*k.y; }
vec4 over(vec4 a,vec4 b){ return a+b*(1.-a.a); }
vec4 eye(vec2 p,vec4 e,vec2 mh,float T,float L,float C,float SS,float u,vec4 aU,vec4 rU,vec4 aD,vec4 rD,vec4 aC,vec4 rC,vec4 aS,vec4 rS,vec4 aI,vec4 rI){ float o=e.x,s=e.y; float shutY=mix(C,SS,s); float Tt=mix(shutY,T-wide*5.,o); float Lt=mix(Tt,L-s*8.*o,smoothstep(0.,.30,o)); float w=smoothstep(.36,.16,o);
  float in_=smoothstep(-.8,.8,p.y-Tt+1.5)*smoothstep(-.8,.8,Lt+1.-p.y)*step(abs(u),1.05); vec3 wh=mix(vec3(.93,.92,.985),vec3(.66,.63,.88),smoothstep(17.,11.,p.y-Tt-3.*u*u)); vec4 I=S(aI,rI,p-gz); vec3 q=I.rgb+wh*(1.-I.a); q=mix(q,q*vec3(.42,.38,.62),smoothstep(10.,6.,p.y-Tt)*.8); vec4 c=vec4(q,1.)*in_;
  float dl=Lt-L; vec4 low=S(aD,rD,vec2(p.x,p.y-dl*.6))*(1.-w); vec4 up=S(aU,rU,vec2(p.x,p.y-(Tt-T)))*(1.-w); vec4 cl=S(aC,rC,vec2(p.x,p.y-(Tt-C))), cs=S(aS,rS,vec2(p.x,p.y-(Tt-SS))); vec4 sh=mix(cl,cs,smoothstep(.35,.65,s))*w; c=over(low,c); c=over(up,c); return over(sh,c); }
void main(){ if(vP.y>1338.) discard; vec2 p=vP.xy; float az=vU.x*180.; vec3 c=mix(skin,texture2D(map,p/1568.).rgb,smoothstep(58.,46.,az)); 
  float ny=vU.y*400.; float neck=smoothstep(.6,2.2,ny); vec3 sh=vec3(.812,.690,.862), nk=vec3(.994,.868,.822); float nx=abs(vP.x-788.); float cst=1250.+50.*smoothstep(118.,0.,nx)*smoothstep(118.,0.,nx)+12.*smoothstep(60.,0.,nx); float cd=vP.y-cst; vec3 nc=mix(sh,nk,smoothstep(-1.5,1.5,cd)); nc=mix(nc,vec3(.965,.60,.56),smoothstep(3.6,1.2,abs(cd-1.))*.75); nc=mix(nc,vec3(.70,.60,.86),smoothstep(16.,0.,ny)*.55); c=mix(c,nc,neck);
  if(az<88.){ vec2 hq=(p-hsh-hr.xy)/hr.zw; float ha=texture2D(hf,hq).a*step(0.,min(hq.x,hq.y))*step(max(hq.x,hq.y),1.)*(1.-neck)*smoothstep(1010.,900.,p.y)*smoothstep(60.,46.,az); c=mix(c,c*vec3(.955,.80,.86),smoothstep(.35,.65,ha)); 
    float uL=(p.x-mhL.x)/mhL.y,a=clamp(uL,-1.12,1.12),uR=(p.x-mhR.x)/mhR.y,b=clamp(uR,-1.12,1.12);
    vec4 e=p.x<784.?eye(p,eL,mhL,P(TL,a),P(LL,a),P(CL,a),P(SL,a),uL,rA[0],rP[0],rA[1],rP[1],rA[2],rP[2],rA[3],rP[3],rA[4],rP[4]):eye(p,eR,mhR,P(TR,b),P(LR,b),P(CR,b),P(SR,b),uR,rA[5],rP[5],rA[6],rP[6],rA[7],rP[7],rA[8],rP[8],rA[9],rP[9]);
    e*=smoothstep(59.,52.,az); vec4 br=S(rA[10],rP[10],p-vec2(0.,browY)); vec2 mp=vec2(784.,1068.)+(p-vec2(784.,1080.))/.90; float x=mp.x-784.; mp.x=784.+x/m.y; float cv=m.z*(x*x/2600.-.35)*9.; mp.y+=cv; vec4 mo=S(rA[11],rP[11],mp)*w[0]+S(rA[12],rP[12],vec2(mp.x,1026.+(mp.y-1055.)/m.x))*w[1]+S(rA[13],rP[13],vec2(mp.x,1062.+(mp.y-1062.)/m.w))*w[2]+S(rA[14],rP[14],mp)*w[3]+S(rA[15],rP[15],vec2(mp.x,mp.y-cv))*w[4];
    vec4 f=over(e,over(br,mo)); c=f.rgb+c*(1.-f.a); }
  gl_FragColor=vec4(c,1.); }`,j3="precision highp float; varying vec3 vN; varying vec3 vP; void main(){ if(vN.z>-.02||vP.y>1300.) discard; gl_FragColor=vec4(.36,.13,.24,1.); }",Zi={b0:{value:new ie},b1:{value:new ie}},Q3=`uniform vec4 b0,b1; vec2 bodyP(vec2 p){ float leg=1.-smoothstep(860.,2230.,p.y); vec2 q=p; float up=1.-smoothstep(700.,1010.,p.y);
  float hipw=clamp(leg,0.,1.); float e=(p.x-784.)/270.; float z=150.*sqrt(max(0.,1.-e*e)); 
  q.x=784.+(q.x-784.)*mix(1.,cos(b0.w),up)+z*sin(b0.w)*up*.55; q.x+=(q.x-784.)*b1.x*.010*(1.-smoothstep(640.,860.,p.y))*smoothstep(420.,560.,p.y); q.y-=b1.x*3.2*up;
  float a=b0.z*up+b1.y*(1.-smoothstep(420.,900.,p.y)); vec2 c=vec2(784.,900.); vec2 d=q-c; q=c+vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a));
  q.x+=b0.x*hipw; q.y+=b0.y*hipw; float knee=exp(-pow((p.y-1560.)/330.,2.)); q.x+=(p.x>784.?1.:-1.)*b0.y*.35*knee; return q; }`;function Ku(e,t,n,i="",s={}){let r=Ci.parts[t];return $c(e,ld(...r.slice(0,4),...n),Q3+`uniform vec4 sp; varying vec2 vU; void main(){ vU=uv; vec2 p=position.xy; vec2 o=vec2(0.); ${i} vec2 q=bodyP(p)+o; gl_Position=projectionMatrix*viewMatrix*vec4(q,0.,1.); }`,Tg,{map:{value:bs[t]},op:{value:1},sp:{value:new ie},...Zi,...s})}function xg(e,t){let{b0:n,b1:i}={b0:Zi.b0.value,b1:Zi.b1.value},s=(_,g,p)=>$e(_,g,p),r=1-s(860,2230,t),o=1-s(700,1010,t),a=(e-784)/270,c=150*Math.sqrt(Math.max(0,1-a*a)),l=784+(e-784)*fi(1,Math.cos(n.w),o)+c*Math.sin(n.w)*o*.55,h=t;l+=(l-784)*i.x*.01*(1-s(640,860,t))*s(420,560,t),h-=i.x*3.2*o;let u=n.z*o+i.y*(1-s(420,900,t)),d=l-784,m=h-900;return l=784+d*Math.cos(u)-m*Math.sin(u),h=900+d*Math.sin(u)+m*Math.cos(u),[l+n.x*r,h+n.y*r,u]}function tb(e,t,n){let i=Ci.parts[t];return $c(e,ld(...i.slice(0,4),1,1),"uniform mat3 M; varying vec2 vU; void main(){ vU=uv; vec3 q=M*vec3(position.xy,1.); gl_Position=projectionMatrix*viewMatrix*vec4(q.xy,0.,1.); }",n||Tg,{map:{value:bs[t]},op:{value:1},M:{value:new Ot}})}var Kr=54,ui=9;function Gc(e,t,n){let i=new ii,s=Ci.arms[t],r=[],o=[],a=[],c=s.L+s.m0+s.m1;for(let l=0;l<=Kr;l++)for(let h=0;h<ui;h++)r.push(h/(ui-1),l/Kr),a.push(l/Kr*c-s.m0);for(let l=0;l<Kr;l++)for(let h=0;h<ui-1;h++){let u=l*ui+h;o.push(u,u+1,u+ui,u+1,u+ui+1,u+ui)}return i.setAttribute("position",new Xe(new Float32Array((Kr+1)*ui*3),3)),i.setAttribute("uv",new _n(r,2)),i.setAttribute("len",new _n(a,1)),i.setIndex(o),$c(e,i,"attribute float len; varying vec2 vU; varying float vL; void main(){ vU=uv; vL=len; gl_Position=projectionMatrix*viewMatrix*vec4(position.xy,0.,1.); }",cd+`varying float vL; uniform float s0; void main(){ gl_FragColor=texture2D(map,vU)*op*(s0<0.?1.:smoothstep(s0,s0+${t==="arm3"?"5.":"70."},vL)); }`,{map:{value:bs[t]},op:{value:1},s0:{value:n?s.L*(t==="arm3"?.34:.3):-1}})}function eb(e,t,n,i,s,r,o,a,c,l,h,u,d){let m=t.L,_=m/2,g=Kr,p=m+t.m0+t.m1,f=t.R,E=U=>r+(o-r)*$e(_-f,_+f,U)+(a-o)*$e(m-70,m+14,U),x=[],w=[],P=[],A=0,T=0,X=4,y=[[0,0]];for(let U=0;U<m+20;U+=X){let G=U<_?c:l,L=E(U+X/2);A+=Math.cos(L)*X*G,T+=Math.sin(L)*X*G,y.push([A,T])}let S=U=>{let G=jt(U/X,0,y.length-1.001),L=Math.floor(G),z=G-L;return[fi(y[L][0],y[L+1][0],z),fi(y[L][1],y[L+1][1],z)]},[N,q]=S(m),tt=h-N,C=u-q;for(let U=0;U<=g;U++){let G=U/g*p-t.m0,L;if(G<0)L=[Math.cos(r)*G,Math.sin(r)*G];else{L=S(Math.min(G,m+18));let O=$e(0,m,G);L=[L[0]+tt*O,L[1]+C*O]}let z=E(G),W=Math.sin(z),Z=-Math.cos(z),$=(E(G+10)-E(G-10))/20/(G<_?c:l),rt=fi(1,d/t.endw,$e(m-95,m-4,G));for(let O=0;O<ui;O++){let Y=(O/(ui-1)*2-1)*t.hw*rt,et=Math.abs($)>1e-5?.82/Math.abs($):1e9;if(Y*$>0||et>1e8,-Y*$<0,Y*$<0){let At=Math.abs(Y);At>et*.5&&(Y=Math.sign(Y)*(et*.5+et*.5*(1-Math.exp(-(At-et*.5)/(et*.5)))))}let ht=i+L[0]+W*Y,wt=s+L[1]+Z*Y;for(let At of e)At.geometry.attributes.position.setXYZ(U*ui+O,784+n*ht,wt,0)}}for(let U of e)U.geometry.attributes.position.needsUpdate=!0}var ju=e=>new ie(e[0],e[1],e[2],e[3]),Zn,Xo=[],Wc=[],Yi=0,hd=e=>{Yi=e;for(let n of Xo)n.visible=!e;for(let n of Wc)n.visible=!!e;let t=Re("fit");t&&(t.textContent=e?"\u63DB\u6A5F\u80FD\u98A8":"\u63DB\u6F51\u6F06\u8857\u982D")};function nb(){let e=Ci.parts,t=u=>({map:{value:bs[u]}}),n={hairF:1,hairR:2,hairL:2,hairK:3,hairI:4},i=(u,d,m,_,g,p)=>Go(u,d,J3(_,g,n[d]||0),t(m),{dw:_,...p}),s={sway:"swB",hang:[640,760],lag:1},r={sway:"swB",hang:[600,740]},o={sway:"swF",hang:[560,700],ofs:"q.z+=.045;"};for(let u of[1,0])i("I0"+u,"hairI","H_inner",u,0,s);for(let u of"LR")Xo.push(Gc("a1b"+u,"arm1",0)),Wc.push(Gc("a3b"+u,"arm3",0));Xo.push(Ku("body","body",[36,60])),Wc.push(Ku("body3","body3",[30,60]));for(let u of"LR")Xo.push(Ku("strap"+u,"strap"+u,[4,18],"float t=clamp((p.y-1345.)/360.,0.,1.); o=vec2(sp.x*t*t+sp.y*t*t*t,-abs(sp.x)*.12*t);"));let a=["lashUL","lashDL","lashCL","lashSL","irisL","lashUR","lashDR","lashCR","lashSR","irisR","brow","mN","mA","mI","mU","mS"],c=Ci.eyes;Zn={at:{value:bs.H_feat},hf:{value:bs.H_front},map:{value:bs.H_skin},skin:{value:new B(...Yc.skin)},hr:{value:ju(Ci.old.hairF)},hsh:{value:new Zt(-5,17)},rP:{value:a.map(u=>ju(e[u]))},rA:{value:a.map(u=>ju(Yc.atlas[u]))},eL:{value:new ie(1,0,0,0)},eR:{value:new ie(1,0,0,0)},gz:{value:new Zt},mhL:{value:new Zt(c.L.mid,c.L.hw)},mhR:{value:new Zt(c.R.mid,c.R.hw)},wide:{value:0},browY:{value:0},w:{value:[1,0,0,0,0]},m:{value:new ie(1,1,0,1)},skinOnly:{value:0}};for(let u of"LR")for(let d of"TLCS")Zn[d+u]={value:c[u][d]};Go("hull","shell",j3,{},{shell:1,grow:"3.4"}),Go("jawline","shell","precision highp float; varying vec2 vU; varying vec3 vP; uniform vec3 rot; void main(){ if(vU.y*400.>.6||vP.z<20.) discard; gl_FragColor=vec4(.62,.25,.36,1.)*smoothstep(.22,.06,rot.y)*smoothstep(.95,.55,abs(rot.x)); }",{},{shell:1,ofs:"q.y+=1.25; q.z-=.06;"}),Go("shell","shell",K3,Zn,{shell:1}),Go("cap","cap",cd+"void main(){ gl_FragColor=vec4(texture2D(map,vU).rgb,1.); }",t("H_cap"));let l=[1063,985,-95],h=ld(...e.earring,2,14);h.setAttribute("normal",new Xe(new Float32Array(h.attributes.position.count*3),3)),h.setAttribute("fade",new Xe(new Float32Array(h.attributes.position.count).fill(1),1));for(let u of[1,0])i("I1"+u,"hairI","H_inner",u,1,s),i("R"+u,"hairR","H_hairR",u,0,r),i("L"+u,"hairL","H_hairL",u,0,r),i("er"+u,h,"earring",u,0,{anc:l,sway:"swE",hang:[985,330],ofs:"q.z+=.35*smoothstep(.1,-.3,rot.x);"}),i("F"+u,"hairF","H_front",u,0,o),i("C"+u,"clips","clips",u,0,{ofs:"q.z+=.30*smoothstep(.45,.10,rot.x);"});for(let u of"LR"){Xo.push(Gc("a1f"+u,"arm1",1)),Wc.push(Gc("a3f"+u,"arm3",1));for(let d of Ag)tb("h_"+d+u,"h_"+d).visible=!1}hd(ad.get("fit")==="2"?1:0)}var Ag=["open","wave","v","fist","heart","thumb","point","rest"],ud=(e,t,n,i,s,r)=>new Ot().set(e,t,n,i,s,r,0,0,1),Jr=(e,t)=>ud(1,0,e,0,1,t),yg=e=>ud(Math.cos(e),-Math.sin(e),0,Math.sin(e),Math.cos(e),0),Qu=(e,t)=>ud(e,0,0,0,t,0),td=(...e)=>e.reduce((t,n)=>t.clone().multiply(n)),Wo={h:"rest",x:178,y:512,a:0},qo={idle:{},wave:{n:"\u63EE\u624B",L:{h:"wave",x:255,y:-190,a:.1,wv:1},smile:.75,roll:.1,t:3.6},v:{n:"\u6BD4\u8036",L:{h:"v",x:75,y:20,a:-.08},smile:.95,roll:-.12,wink:"L",t:3.2,hip:-14},heart:{n:"\u624B\u6307\u611B\u5FC3",L:{h:"heart",x:70,y:40,a:-.05},smile:.85,roll:-.1,t:3.2,hip:10},both:{n:"\u96D9\u624B\u611B\u5FC3",L:{h:"heart",x:80,y:40,a:.06},R:1,smile:1,roll:.08,t:3.2},cheer:{n:"\u52A0\u6CB9",L:{h:"fist",x:95,y:70,a:.05,pump:1},R:1,smile:.8,jaw:.5,t:3},thumb:{n:"\u8B9A",L:{h:"thumb",x:70,y:95,a:-.06},smile:.7,wink:"R",roll:.1,t:3},point:{n:"\u6CE8\u610F",L:{h:"point",x:110,y:40,a:-.05},brow:.5,roll:.06,t:3},side:{n:"\u770B\u53F3\u908A",yaw:.74,roll:-.05,smile:.3,t:2.6},prof:{n:"\u5074\u81C9",yaw:1.33,smile:.2,t:3},sideL:{n:"\u770B\u5DE6\u908A",yaw:-.74,roll:.05,smile:.3,t:2.6},profL:{n:"\u5DE6\u5074\u81C9",yaw:-1.33,smile:.2,t:3},hair:{n:"\u64A5\u982D\u9AEE",L:{h:"open",x:115,y:-150,a:-.42},roll:.13,yaw:-.25,smile:.2,t:3.4,hip:14}},Mg=["idle","wave","side","prof","sideL","idle","hair","heart","idle","v","idle","cheer","point","idle","both","idle","thumb"],Ve={mode:"auto",pose:"idle",t0:0,i:0,hold:!1},Yo={t:0},Zo=(e,t)=>{Ve.pose=e,Ve.t0=Yo.t,Ve.hold=!!t},Ss=new zc(new URL("../vendor/mediapipe/",location.href).href),Ri=null,bg=1.4,ib=()=>{let e=Yo.t-bg;return e>.32&&(bg=Yo.t+1.7+Math.random()*3.2*(Math.random()<.18?.07:1)),e<0?0:e<.08?e/.08:e<.12?1:jt(1-(e-.12)/.18,0,1)},sb={L:{h:"rest"},R:{h:"rest"}},Sg={L:["rest",0],R:["rest",0]};function rb(e){let t=e.flex.map((r,o)=>o?jt(r.c[0],0,2)+r.c[1]+r.c[2]:0),n=r=>t[r]<1.35,i=r=>t[r]>2,s=e.flex[0];return n(1)&&n(2)&&i(3)&&i(4)?"v":n(1)&&i(2)&&i(3)?"point":i(2)&&i(3)&&i(4)&&t[1]>1.2&&t[1]<2.6&&s.c[0]>.25?"heart":i(1)&&i(2)&&i(3)&&i(4)?s.c[1]<.35&&s.sp>-.15?"thumb":"fist":n(1)&&n(2)&&n(3)&&n(4)&&t[1]+t[2]+t[3]+t[4]<2?"wave":"open"}var Eg={};function ob(e,t,n,i,s,r,o){let a=Eg[e]||(Eg[e]={th:1.2,k:1});{let x=Math.hypot(t,n),w=(i+s)*.985;x>w&&(t*=w/x,n*=w/x)}let c=fi(1.2,jt(1.3+Math.min(n,0)*.0035,-.5,1.34),r),l=fi(1,.86,r),h=1e9,u=a.th,d=a.k;for(let x=0;x<=50;x++){let w=-.95+x*.05;for(let P=0;P<=8;P++){let A=.64+P*.045,T=Math.cos(w)*i*A,X=Math.sin(w)*i*A,y=Math.hypot(t-T,n-X)/s,S=Math.max(0,y-1),N=Math.max(0,fi(.9,.7,r)-y),q=Math.abs(Math.atan2(Math.sin(Math.atan2(n-X,t-T)-w),Math.cos(Math.atan2(n-X,t-T)-w))),tt=S*S*90+N*N*30+(w-c)**2*.7+(l-A)**2*1.6+Math.max(0,q-2.45)**2*6+(w-a.th)**2*.2;tt<h&&(h=tt,u=w,d=A)}}let m=1-Math.exp(-o*13);a.th+=(u-a.th)*m,a.k+=(d-a.k)*m;let _=i*a.k,g=Math.cos(a.th)*_,p=Math.sin(a.th)*_,f=Math.hypot(t-g,n-p)||1,E=jt(f,s*.55,s*1.06);return{up:a.th,a1:_,ex:g,ey:p,wx:g+(t-g)/f*E,wy:p+(n-p)/f*E}}function ab(e){let t=Yo.t,n=Ve.mode==="cam"&&Ss.st.t&&performance.now()-Ss.st.t<900,i=n?Ss.st.face:null,s=qo[Ve.pose]||{},r=t-Ve.t0;!Ve.hold&&Ve.pose!=="idle"&&r>(s.t||3)&&(Zo("idle"),s={}),Ve.mode==="auto"&&Ve.pose==="idle"&&r>2.5&&(Ve.i=(Ve.i+1)%Mg.length,Zo(Mg[Ve.i]),s=qo[Ve.pose]);let o=n?{}:s,a=(o.yaw||0)+qi(t*.6,1)*.16,c=qi(t*.5,4)*.07,l=(o.roll||0)+qi(t*.5,7)*.045,h=qi(t*.55,2)*7+(o.hip||0),u=null,d=0;if(i){Ri||(Ri={pitch:i.pitch,x:i.x,y:i.y}),Ri.pitch+=(i.pitch-Ri.pitch)*e*.02;{let L=i.yaw,z=Math.abs(L);a=Math.sign(L)*jt(z*1.05+Math.max(0,z-.38)*1.1,0,1.36)}c=jt(-(i.pitch-Ri.pitch)*1.05,-.42,.42)*-1,l=jt(-i.roll,-.42,.42),u=gg(i.B),h=jt((i.x-Ri.x)*170,-60,60),d=jt(-(i.y-Ri.y)*120,-10,42)}let m=i?5:1.15;a=be("y",a,e,m),c=be("p",c,e,m),l=be("r",l,e,m),h=be("hx",h,e,2.2),d=be("dy",d,e,2.2);let _=be("by",jt(a*.5,-.34,.34),e,1.6),g=Math.sin(t*1.5)*.5+.5;Zi.b0.value.set(h,Math.abs(h)*.1+Math.max(d,0)+2,be("ba",h*8e-4+l*.1,e,1.8),_),Zi.b1.value.set(g,l*.1,0,0);let[p,f,E]=xg(784,410),x=l*.92+E*.6,w=[jr[0],jr[1]+(410-vg[1])/Hc];sn.HM.value.copy(td(Jr(p,f),yg(x),Qu(Hc,Hc),Jr(-w[0],-w[1]),Jr(jr[0],jr[1]))),sn.rot.value.set(a,c*1.05,0);let P=p/Hc+a*170+l*260,A=Math.max(0,qi(t*.45,11))*16+Math.sin(t*2.6)*2,T=-x*330;for(let L=0;L<5;L++){let z=(L-2)/2,W=be("f"+L,P,e,1.55-.12*Math.abs(z),.34)-P,Z=be("g"+L,P,e,1.05,.26)-P,$=A*(.8+.35*Math.sin(t*1.7+L));sn.swF.value[L].set(jt(W*.42,-90,90)+T*.34-$*.6,jt(Z*.34,-90,90)+T*.3-$*.9,0,0);let rt=be("b"+L,P,e,.95,.28)-P,O=be("c"+L,P,e,.72,.24)-P;sn.swB.value[L].set(jt(rt*.4,-110,110)+T*.42-$*.6,jt(O*.32,-110,110)+T*.3-$,0,0)}{let L=be("er",P,e,1.3,.12)-P;for(let W of sn.swE.value)W.set(jt(L*.8,-90,90)+T*.75,0,0,0);let z=Zi.b0.value.x;for(let W of"LR"){let Z=be("st"+W,z*6+qi(t*.7,W==="L"?1:4)*24,e,.8,.18)-z*6;Js["strap"+W].material.uniforms.sp.value.set(jt(-Z*.35,-60,60)-A*.5,jt(-Z*.2,-40,40)-A*.6,0,0)}}let X=u;if(!X){let L=ib(),z=o.wink&&r>.7&&r<2.3;X={blinkL:z&&o.wink==="L"?1:L,blinkR:z&&o.wink==="R"?1:L,smile:o.smile??.18,jaw:o.jaw?o.jaw*(.5+.5*Math.sin(r*7)):0,puck:0,fun:0,wide:0,browUp:o.brow||(o.smile>.6?.4:0),browDn:0,wideEye:0,frown:0,gx:Math.round(qi(t*.45,9)*1.6)*.22,gy:0}}let y=be("smi",X.smile,e,4),S=be("gx",jt(X.gx+a*.25,-1,1),e,6),N=be("gy",jt(X.gy,-1,1),e,6),q=be("jaw",X.jaw,e,9);for(let[L,z]of[["L",X.blinkR],["R",X.blinkL]]){let W=be("o"+L,1-z,e,14);Zn["e"+L].value.set(jt(W,0,1),be("es"+L,$e(.45,.8,y),e,6),0,0)}Zn.gz.value.set(S*17,-N*10),Zn.wide.value=be("wd",X.wideEye,e,6),Zn.browY.value=-be("bu",X.browUp*15-X.browDn*9+y*4-(X.blinkL+X.blinkR)*-2.5,e,6),sn.jawD.value=q*20;let tt=X.puck,C=[Math.max(0,1-q*7)*(1-tt)*(1-$e(.35,.7,y))*(1-X.wide*.8)+.001,$e(.05,.16,q)*(1-X.wide*.7)*(1-tt*.8),$e(.02,.12,q+X.wide*.2)*(X.wide+(q<.22?y*.5:0)),tt*(1-$e(.3,.6,q)),$e(.35,.7,y)*Math.max(0,1-q*7)*(1-tt)],U=0,G=C.map(L=>{let z=L*L*L;return U+=z,z});for(let L=0;L<5;L++)Zn.w.value[L]=be("mw"+L,G[L]/U,e,11);{let L=0;for(let z of Zn.w.value)L+=Math.max(z,0);for(let z=0;z<5;z++)Zn.w.value[z]=Math.max(Zn.w.value[z],0)/L}Zn.m.value.set(fi(.4,.86,$e(.05,.8,q))*(1-X.fun*.12),1+y*.1*(q>.05?1.6:1)-X.fun*.22,y*.9-X.frown*.8,fi(.6,1.15,$e(.02,.3,q)));for(let L of"LR"){let z=L==="R",W=z?1:-1,Z=Ci.arms[Yi?"arm3":"arm1"],$=150,rt=Yi?584:600,O=Wo;o.L&&(L==="L"||o.R)&&(O=o.L);let Y=O.x,et=O.y,pt=O.a,ht=O.h,wt=2;if(O===Wo&&(Yi&&(Y-=30),Y+=qi(t*.6,z?3:5)*6,pt+=qi(t*.7,z?2:6)*.05),O.wv&&(pt+=Math.sin(r*8.6)*.22*$e(.4,.8,r),Y+=Math.sin(r*8.6)*26*$e(.4,.8,r)),O.pump&&(et+=Math.sin(r*9)*22*$e(.4,.7,r)),n){wt=6;let Ct=Ss.st.hands[z?"L":"R"];if(O=Wo,Y=Wo.x-(Yi?30:0),et=Wo.y,pt=0,ht="rest",Ct&&i){let Vt=560*i.z/40,Pt=(ge,kt)=>kt*Math.tanh(ge/kt),Mt=p+Pt((Ct.img[0]-i.x)*Vt,600),ft=vg[1]+f-410-Pt((Ct.img[1]-i.y)*Vt,760)+70;Y=(Mt-(784+W*$))*W,et=ft-rt;let Dt=rb(Ct),Xt=Sg[L];Dt===Xt[0]?Xt[1]=0:(Xt[1]+=e)>.1&&(Xt[0]=Dt,Xt[1]=0),ht=Xt[0]==="rest"?"open":Xt[0],pt=Math.atan2(Ct.u[0]*W,Ct.u[1]),Ct.u[1]<-.35&&(ht="rest",pt=Math.atan2(-Ct.u[0]*W,-Ct.u[1]))}else Sg[L][0]="rest",wt=2}let At=xg(784+W*$,rt),Et=(At[0]-784)*W,qt=At[1],D=Z.L/2,Ye=be("tx"+L,Y,e,wt),bt=be("ty"+L,et,e,wt),Ut=$e(430,230,bt),ct=ob(L,Math.max(Ye,-170),bt,D,D,Ut,e),ee=Math.atan2(ct.wy-ct.ey,ct.wx-ct.ex),Bt=Math.hypot(ct.wx-ct.ex,ct.wy-ct.ey)/D,b=sb[L];ht!==b.h&&(b.h=ht,b.k=0),b.k=Math.min(1,(b.k??1)+e*9);let v=Ci.parts["h_"+ht],F=ht==="rest",j=Ct=>{for(;Ct>Math.PI;)Ct-=2*Math.PI;for(;Ct<-Math.PI;)Ct+=2*Math.PI;return Ct},J=F?ee-Math.PI/2:ee+Math.PI/2,Q=pt;F&&(Q=fi(J,0,.35)+pt);let _t=J+jt(j(Q-J),-.42,.42),st=qc["ha"+L]=qc["ha"+L]||{x:_t};st.x+=j(_t-st.x)*(1-Math.exp(-e*wt*9));let dt=ee+j(st.x-J)*.85,St=.6*(.95+.05*b.k),Nt=Yi?"a3":"a1";eb([Js[Nt+"b"+L],Js[Nt+"f"+L]],Z,W,Et,qt,ct.up,ee,dt,ct.a1/D,Bt,ct.wx,ct.wy,87*St*(Yi?1:1.3));let K=td(Jr(784,0),Qu(W,1));for(let Ct of Ag)Js["h_"+Ct+L].visible=Ct===ht;Js["h_"+ht+L].material.uniforms.M.value.copy(td(K,Jr(Et+ct.wx,qt+ct.wy),yg(st.x),Qu(F?St:-St,St),Jr(-v[4],-v[5])))}}var cb={full:[784,1300,3020],half:[784,640,1330],face:[784,275,640]},id="full",hi=[784,1300,3020],Qr=1,js=[0,0];function sd(e,t){id=e,Qr=1,js=[0,0],t&&(hi=Zc()),document.querySelectorAll("[data-view]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.view===e))}function Zc(){let[e,t,n]=cb[id],i=innerWidth/innerHeight,s={full:1150,half:1e3,face:560}[id];return[e+js[0],t+js[1],Math.max(n,s/i)*Qr]}function Rg(e){let t=Zc(),n=1-Math.exp(-e*8);hi=hi.map((c,l)=>fi(c,t[l],n));let i=hi[2],s=i*innerWidth/innerHeight;$s.left=-s/2,$s.right=s/2,$s.top=-i/2,$s.bottom=i/2,$s.position.set(hi[0],hi[1],5),$s.updateProjectionMatrix(),Qs.clear(),Qs.render(wg,$s);let r=Math.max(1,Zc.full()/i);fd.draw(e,jt(-(hi[0]-784)/500+sn.rot.value.x*.28+Zi.b0.value.x/140,-1,1)*-1,jt((hi[1]-1370)/1100*.35-sn.rot.value.y*.4,-1,1),Math.min(r,4.4));let o=Re("gsh"),a=(2262-(hi[1]-i/2))/i;o.style.cssText=`left:${50+(784+Zi.b0.value.x*.35-hi[0])/s*100}%;top:${a*100}%;width:${760/s*100}%;opacity:${Zs[Ug].sh}`}Zc.full=()=>Math.max(3020,1150/(innerWidth/innerHeight));function Cg(){Qs.setPixelRatio(Math.min(devicePixelRatio,2)),Qs.setSize(innerWidth,innerHeight,!1)}function rd(e){e=jt(e,.001,.06),Yo.t+=e,Ve.mode==="cam"&&Ss.step(performance.now()),ab(e)}var od=0,Pg=!0;function Lg(e){if(!Pg)return;requestAnimationFrame(Lg);let t=(e-od)/1e3;od=e,rd(t),Rg(jt(t,0,.06))}var Ks=new Map,Xc=0;Re("view").addEventListener("pointerdown",e=>{Ks.set(e.pointerId,[e.clientX,e.clientY]),Re("view").setPointerCapture(e.pointerId)});var Ig=e=>{Ks.delete(e.pointerId),Xc=0};Re("view").addEventListener("pointerup",Ig);Re("view").addEventListener("pointercancel",Ig);Re("view").addEventListener("pointermove",e=>{let t=Ks.get(e.pointerId);if(!t)return;let n=hi[2]/innerHeight;if(Ks.size===1&&(js[0]=jt(js[0]-(e.clientX-t[0])*n,-600,600),js[1]=jt(js[1]-(e.clientY-t[1])*n,-1100,1100)),Ks.set(e.pointerId,[e.clientX,e.clientY]),Ks.size===2){let[i,s]=[...Ks.values()],r=Math.hypot(i[0]-s[0],i[1]-s[1]);Xc&&(Qr=jt(Qr*Xc/r,.25,1.6)),Xc=r}});Re("view").addEventListener("wheel",e=>{e.preventDefault(),Qr=jt(Qr*Math.exp(e.deltaY*.0012),.25,1.6)},{passive:!1});var dd=async e=>{if(Ve.mode==="cam"&&e!=="cam"&&Ss.stop(),Ve.mode=e,document.body.dataset.mode=e,document.querySelectorAll("[data-mode-btn]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.modeBtn===e)),Re("cam").hidden=e!=="cam",Zo("idle"),Ri=null,di(""),e==="cam")try{await Ss.start(Re("cam"),di),Ri=null,di("\u8ACB\u6B63\u5C0D\u93E1\u982D\u5750\u597D\uFF0C\u8209\u624B\u4E5F\u6293\u5F97\u5230"),setTimeout(()=>di(""),3500)}catch(t){let n=t.name==="NotAllowedError";await dd("auto"),di(n?"\u651D\u5F71\u6A5F\u88AB\u64CB\u4F4F\u4E86\uFF1A\u9EDE\u7DB2\u5740\u5217\u5DE6\u908A\u7684\u9396\u982D \u2192 \u6B0A\u9650 \u2192 \u651D\u5F71\u6A5F\u6539\u6210\u5141\u8A31\uFF0C\u518D\u6309\u4E00\u6B21":t.name==="NotFoundError"?"\u627E\u4E0D\u5230\u651D\u5F71\u6A5F":"\u958B\u4E0D\u8D77\u4F86\uFF1A"+t.message)}};document.querySelectorAll("[data-mode-btn]").forEach(e=>e.onclick=()=>dd(e.dataset.modeBtn));document.querySelectorAll("[data-view]").forEach(e=>e.onclick=()=>sd(e.dataset.view));for(let e in qo)if(qo[e].n){let t=document.createElement("button");t.textContent=qo[e].n,t.onclick=()=>{Ve.mode!=="pose"&&dd("pose"),Zo(e,!0),document.querySelectorAll("#poses button").forEach(n=>n.setAttribute("aria-pressed",n===t))},Re("poses").append(t)}var fd=new Vc("../bg/"),Ug="room",lb=Object.keys(Zs),Dg=async e=>{Zs[e]||(e="room"),Ug=e,await fd.set(e),document.querySelectorAll("[data-scene-btn]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.sceneBtn===e))};for(let e of lb){let t=document.createElement("button");t.textContent=Zs[e].n,t.dataset.sceneBtn=e,t.onclick=()=>Dg(e).catch(n=>di(n.message)),Re("scenes").append(t)}Re("bgb").onclick=()=>{let e=document.body.classList.toggle("scenes");Re("bgb").setAttribute("aria-pressed",e)};Re("fit")&&(Re("fit").onclick=()=>hd(Yi?0:1));Re("recal").onclick=()=>{Ri=null,di("\u5DF2\u91CD\u65B0\u6821\u6B63\u6B63\u9762"),setTimeout(()=>di(""),1500)};Re("hide").onclick=()=>document.body.classList.add("clean");Re("show").onclick=()=>document.body.classList.remove("clean");addEventListener("resize",Cg);(async()=>{try{di("\u8F09\u5165\u5716\u5C64\u2026"),Ci=await(await fetch("parts/meta.json?v5")).json();let e=await Promise.all([fetch("parts/head.json?v5").then(t=>t.json()),fetch("parts/head.bin?v5").then(t=>t.arrayBuffer()),...Object.keys(Ci.parts).concat(["H_front","H_hairR","H_hairL","H_back","H_inner","H_cap","H_skin","H_feat","arm1","arm3"]).map(q3)]);Yc=e[0],nd=e[1],nb(),await Dg(ad.get("bg")||"room"),Cg(),sd("full",!0);for(let t=0;t<40;t++)rd(1/30);di(""),document.body.classList.add("ready"),window.__s={tick:rd,draw:Rg,setView:sd,st:Ve,play:t=>Zo(t,!0),U:sn,MESH:Js,tr:Ss,BU:Zi,setFit:hd,bg:fd},requestAnimationFrame(t=>{od=t,Lg(t)})}catch(e){di("\u8F09\u5165\u5931\u6557\uFF1A"+e.message)}})();window.__stop=()=>Pg=!1;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
