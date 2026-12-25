(()=>{var G1=0,rd=1,W1=2;var Rp=1,X1=2,qi=3,ds=0,ln=1,mn=2;var hs=0,Ur=1,od=2,ad=3,cd=4,Gh=5,Vs=100,q1=101,Y1=102,ld=103,hd=104,Z1=200,fc=201,$1=202,J1=203,ch=204,Or=205,j1=206,K1=207,Q1=208,t_=209,e_=210,n_=211,i_=212,s_=213,r_=214,o_=0,a_=1,c_=2,Xa=3,l_=4,h_=5,u_=6,f_=7,Cp=0,d_=1,p_=2,us=0,m_=1,g_=2,__=3,v_=4,x_=5,y_=6;var Pp=300,Br=301,kr=302,lh=303,hh=304,dc=306,uh=1e3,ci=1001,fh=1002,Ye=1003,ud=1004;var Ll=1005;var tn=1006,M_=1007;var ps=1008;var fs=1009,b_=1010,S_=1011,Wh=1012,Lp=1013,ls=1014,yi=1015,Co=1016,Ip=1017,Dp=1018,Ws=1020,E_=1021,On=1023,w_=1024,A_=1025,Xs=1026,zr=1027,T_=1028,Up=1029,R_=1030,Np=1031,Fp=1033,Il=33776,Dl=33777,Ul=33778,Nl=33779,fd=35840,dd=35841,pd=35842,md=35843,Op=36196,gd=37492,_d=37496,vd=37808,xd=37809,yd=37810,Md=37811,bd=37812,Sd=37813,Ed=37814,wd=37815,Ad=37816,Td=37817,Rd=37818,Cd=37819,Pd=37820,Ld=37821,Fl=36492,Id=36494,Dd=36495,C_=36283,Ud=36284,Nd=36285,Fd=36286;var qa=2300,Ya=2301,Ol=2302,Od=2400,Bd=2401,kd=2402;var Bp=3e3,qs=3001,P_=3200,L_=3201,I_=0,D_=1,Pe="",nn="srgb",li="srgb-linear",Xh="display-p3",pc="display-p3-linear",Za="linear",_e="srgb",$a="rec709",Ja="p3";var pr=7680;var zd=519,U_=512,N_=513,F_=514,kp=515,O_=516,B_=517,k_=518,z_=519,Hd=35044;var Vd="300 es",dh=1035,Zi=2e3,ja=2001,ms=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bl=Math.PI/180,ph=180/Math.PI;function Oo(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[n&63|128]+on[n>>8&255]+"-"+on[n>>16&255]+on[n>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function En(e,t,n){return Math.max(t,Math.min(n,e))}function H_(e,t){return(e%t+t)%t}function kl(e,t,n){return(1-n)*e+n*t}function Gd(e){return(e&e-1)===0&&e!==0}function mh(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function bo(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Sn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var $t=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(En(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class e{constructor(t,n,i,s,r,o,a,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l)}set(t,n,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],m=i[5],g=i[8],_=s[0],p=s[3],d=s[6],E=s[1],y=s[4],A=s[7],P=s[2],T=s[5],w=s[8];return r[0]=o*_+a*E+c*P,r[3]=o*p+a*y+c*T,r[6]=o*d+a*A+c*w,r[1]=l*_+h*E+u*P,r[4]=l*p+h*y+u*T,r[7]=l*d+h*A+u*w,r[2]=f*_+m*E+g*P,r[5]=f*p+m*y+g*T,r[8]=f*d+m*A+g*w,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return n*o*h-n*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,m=l*r-o*c,g=n*u+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*n-s*c)*_,t[5]=(s*r-a*n)*_,t[6]=m*_,t[7]=(i*c-l*n)*_,t[8]=(o*n-i*r)*_,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(zl.makeScale(t,n)),this}rotate(t){return this.premultiply(zl.makeRotation(-t)),this}translate(t,n){return this.premultiply(zl.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zl=new Nt;function zp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Po(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function V_(){let e=Po("canvas");return e.style.display="block",e}var Wd={};function To(e){e in Wd||(Wd[e]=!0,console.warn(e))}var Xd=new Nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qd=new Nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ba={[li]:{transfer:Za,primaries:$a,toReference:e=>e,fromReference:e=>e},[nn]:{transfer:_e,primaries:$a,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[pc]:{transfer:Za,primaries:Ja,toReference:e=>e.applyMatrix3(qd),fromReference:e=>e.applyMatrix3(Xd)},[Xh]:{transfer:_e,primaries:Ja,toReference:e=>e.convertSRGBToLinear().applyMatrix3(qd),fromReference:e=>e.applyMatrix3(Xd).convertLinearToSRGB()}},G_=new Set([li,pc]),he={enabled:!0,_workingColorSpace:li,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!G_.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let i=ba[t].toReference,s=ba[n].fromReference;return s(i(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return ba[e].primaries},getTransfer:function(e){return e===Pe?Za:ba[e].transfer}};function Nr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Hl(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var mr,Ka=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{mr===void 0&&(mr=Po("canvas")),mr.width=t.width,mr.height=t.height;let i=mr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=mr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Po("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nr(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Nr(n[i]/255)*255):n[i]=Nr(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},W_=0,Qa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=Oo(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vl(s[o].image)):r.push(Vl(s[o]))}else r=Vl(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Vl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Ka.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X_=0,Bn=class e extends ms{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ci,s=ci,r=tn,o=ps,a=On,c=fs,l=e.DEFAULT_ANISOTROPY,h=Pe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=Oo(),this.name="",this.source=new Qa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(To("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===qs?nn:Pe),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case uh:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case fh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case uh:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case fh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return To("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===nn?qs:Bp}set encoding(t){To("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===qs?nn:Pe}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Pp;Bn.DEFAULT_ANISOTROPY=1;var jt=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],g=c[9],_=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(l+1)/2,A=(m+1)/2,P=(d+1)/2,T=(h+f)/4,w=(u+_)/4,$=(g+p)/4;return y>A&&y>P?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=w/i):A>P?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=T/s,r=$/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=w/r,s=$/r),this.set(i,s,r,n),this}let E=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(u-_)/E,this.z=(f-h)/E,this.w=Math.acos((l+m+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gh=class extends ms{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new jt(0,0,t,n),this.scissorTest=!1,this.viewport=new jt(0,0,t,n);let s={width:t,height:n,depth:1};i.encoding!==void 0&&(To("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===qs?nn:Pe),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,n,i=1){(this.width!==t||this.height!==n||this.depth!==i)&&(this.width=t,this.height=n,this.depth=i,this.texture.image.width=t,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);return this.texture.source=new Qa(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$i=class extends gh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},tc=class extends Bn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _h=class extends Bn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[n+0]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=f,t[n+1]=m,t[n+2]=g,t[n+3]=_;return}if(u!==_||c!==f||l!==m||h!==g){let p=1-a,d=c*f+l*m+h*g+u*_,E=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let P=Math.sqrt(y),T=Math.atan2(P,d*E);p=Math.sin(p*T)/P,a=Math.sin(a*T)/P}let A=a*E;if(c=c*p+f*A,l=l*p+m*A,h=h*p+g*A,u=u*p+_*A,p===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[n]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[n]=a*g+h*u+c*m-l*f,t[n+1]=c*g+h*f+l*u-a*m,t[n+2]=l*g+h*m+a*f-c*u,t[n+3]=h*g-a*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"YZX":this._x=f*h*u+l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u-f*m*g;break;case"XZY":this._x=f*h*u-l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],h=n[6],u=n[10],f=i+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(En(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-n;return this._w=m*o+n*this._w,this._x=m*i+n*this._x,this._y=m*s+n*this._y,this._z=m*r+n*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-n)*h)/l,f=Math.sin(n*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=Math.random(),n=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(n*Math.cos(s),i*Math.sin(r),i*Math.cos(r),n*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Yd.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Yd.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(En(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new N,Yd=new gn,Ys=class{constructor(t=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ri.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ri.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ri.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sa.copy(i.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(So),Ea.subVectors(this.max,So),gr.subVectors(t.a,So),_r.subVectors(t.b,So),vr.subVectors(t.c,So),ss.subVectors(_r,gr),rs.subVectors(vr,_r),Os.subVectors(gr,vr);let n=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Os.z,Os.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Os.z,0,-Os.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Os.y,Os.x,0];return!Wl(n,gr,_r,vr,Ea)||(n=[1,0,0,0,1,0,0,0,1],!Wl(n,gr,_r,vr,Ea))?!1:(wa.crossVectors(ss,rs),n=[wa.x,wa.y,wa.z],Wl(n,gr,_r,vr,Ea))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hi=[new N,new N,new N,new N,new N,new N,new N,new N],ri=new N,Sa=new Ys,gr=new N,_r=new N,vr=new N,ss=new N,rs=new N,Os=new N,So=new N,Ea=new N,wa=new N,Bs=new N;function Wl(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Bs.fromArray(e,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=t.dot(Bs),l=n.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var q_=new Ys,Eo=new N,Xl=new N,Lo=class{constructor(t=new N,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):q_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Eo.subVectors(t,this.center);let n=Eo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Eo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Eo.copy(t.center).add(Xl)),this.expandByPoint(Eo.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vi=new N,ql=new N,Aa=new N,os=new N,Yl=new N,Ta=new N,Zl=new N,vh=class{constructor(t=new N,n=new N(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Vi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,n),Vi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){ql.copy(t).add(n).multiplyScalar(.5),Aa.copy(n).sub(t).normalize(),os.copy(this.origin).sub(ql);let r=t.distanceTo(n)*.5,o=-this.direction.dot(Aa),a=os.dot(this.direction),c=-os.dot(Aa),l=os.lengthSq(),h=Math.abs(1-o*o),u,f,m,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ql).addScaledVector(Aa,f),m}intersectSphere(t,n){Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,n,i,s,r){Yl.subVectors(n,t),Ta.subVectors(i,t),Zl.crossVectors(Yl,Ta);let o=this.direction.dot(Zl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,t);let c=a*this.direction.dot(Ta.crossVectors(os,Ta));if(c<0)return null;let l=a*this.direction.dot(Yl.cross(os));if(l<0||c+l>o)return null;let h=-a*os.dot(Zl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class e{constructor(t,n,i,s,r,o,a,c,l,h,u,f,m,g,_,p){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l,h,u,f,m,g,_,p)}set(t,n,i,s,r,o,a,c,l,h,u,f,m,g,_,p){let d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,g=a*h,_=a*u;n[0]=c*h,n[4]=-c*u,n[8]=l,n[1]=m+g*l,n[5]=f-_*l,n[9]=-a*c,n[2]=_-f*l,n[6]=g+m*l,n[10]=o*c}else if(t.order==="YXZ"){let f=c*h,m=c*u,g=l*h,_=l*u;n[0]=f+_*a,n[4]=g*a-m,n[8]=o*l,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=m*a-g,n[6]=_+f*a,n[10]=o*c}else if(t.order==="ZXY"){let f=c*h,m=c*u,g=l*h,_=l*u;n[0]=f-_*a,n[4]=-o*u,n[8]=g+m*a,n[1]=m+g*a,n[5]=o*h,n[9]=_-f*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){let f=o*h,m=o*u,g=a*h,_=a*u;n[0]=c*h,n[4]=g*l-m,n[8]=f*l+_,n[1]=c*u,n[5]=_*l+f,n[9]=m*l-g,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*l,g=a*c,_=a*l;n[0]=c*h,n[4]=_-f*u,n[8]=g*u+m,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-l*h,n[6]=m*u+g,n[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,m=o*l,g=a*c,_=a*l;n[0]=c*h,n[4]=-u,n[8]=l*h,n[1]=f*u+_,n[5]=o*h,n[9]=m*u-g,n[2]=g*u-m,n[6]=a*h,n[10]=_*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Y_,t,Z_)}lookAt(t,n,i){let s=this.elements;return Un.subVectors(t,n),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),as.crossVectors(i,Un),as.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),as.crossVectors(i,Un)),as.normalize(),Ra.crossVectors(Un,as),s[0]=as.x,s[4]=Ra.x,s[8]=Un.x,s[1]=as.y,s[5]=Ra.y,s[9]=Un.y,s[2]=as.z,s[6]=Ra.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],m=i[13],g=i[2],_=i[6],p=i[10],d=i[14],E=i[3],y=i[7],A=i[11],P=i[15],T=s[0],w=s[4],$=s[8],x=s[12],S=s[1],O=s[5],j=s[9],W=s[13],R=s[2],L=s[6],U=s[10],G=s[14],X=s[3],z=s[7],J=s[11],Y=s[15];return r[0]=o*T+a*S+c*R+l*X,r[4]=o*w+a*O+c*L+l*z,r[8]=o*$+a*j+c*U+l*J,r[12]=o*x+a*W+c*G+l*Y,r[1]=h*T+u*S+f*R+m*X,r[5]=h*w+u*O+f*L+m*z,r[9]=h*$+u*j+f*U+m*J,r[13]=h*x+u*W+f*G+m*Y,r[2]=g*T+_*S+p*R+d*X,r[6]=g*w+_*O+p*L+d*z,r[10]=g*$+_*j+p*U+d*J,r[14]=g*x+_*W+p*G+d*Y,r[3]=E*T+y*S+A*R+P*X,r[7]=E*w+y*O+A*L+P*z,r[11]=E*$+y*j+A*U+P*J,r[15]=E*x+y*W+A*G+P*Y,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],_=t[7],p=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*m-i*c*m)+_*(+n*c*m-n*l*f+r*o*f-s*o*m+s*l*h-r*c*h)+p*(+n*l*u-n*a*m-r*o*u+i*o*m+r*a*h-i*l*h)+d*(-s*a*h-n*c*u+n*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],_=t[13],p=t[14],d=t[15],E=u*p*l-_*f*l+_*c*m-a*p*m-u*c*d+a*f*d,y=g*f*l-h*p*l-g*c*m+o*p*m+h*c*d-o*f*d,A=h*_*l-g*u*l+g*a*m-o*_*m-h*a*d+o*u*d,P=g*u*c-h*_*c-g*a*f+o*_*f+h*a*p-o*u*p,T=n*E+i*y+s*A+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=E*w,t[1]=(_*f*r-u*p*r-_*s*m+i*p*m+u*s*d-i*f*d)*w,t[2]=(a*p*r-_*c*r+_*s*l-i*p*l-a*s*d+i*c*d)*w,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*m-i*c*m)*w,t[4]=y*w,t[5]=(h*p*r-g*f*r+g*s*m-n*p*m-h*s*d+n*f*d)*w,t[6]=(g*c*r-o*p*r-g*s*l+n*p*l+o*s*d-n*c*d)*w,t[7]=(o*f*r-h*c*r+h*s*l-n*f*l-o*s*m+n*c*m)*w,t[8]=A*w,t[9]=(g*u*r-h*_*r-g*i*m+n*_*m+h*i*d-n*u*d)*w,t[10]=(o*_*r-g*a*r+g*i*l-n*_*l-o*i*d+n*a*d)*w,t[11]=(h*a*r-o*u*r-h*i*l+n*u*l+o*i*m-n*a*m)*w,t[12]=P*w,t[13]=(h*_*s-g*u*s+g*i*f-n*_*f-h*i*p+n*u*p)*w,t[14]=(g*a*s-o*_*s-g*i*c+n*_*c+o*i*p-n*a*p)*w,t[15]=(o*u*s-h*a*s+h*i*c-n*u*c-o*i*f+n*a*f)*w,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,h=o+o,u=a+a,f=r*l,m=r*h,g=r*u,_=o*h,p=o*u,d=a*u,E=c*l,y=c*h,A=c*u,P=i.x,T=i.y,w=i.z;return s[0]=(1-(_+d))*P,s[1]=(m+A)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(m-A)*T,s[5]=(1-(f+d))*T,s[6]=(p+E)*T,s[7]=0,s[8]=(g+y)*w,s[9]=(p-E)*w,s[10]=(1-(f+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);let l=1/r,h=1/o,u=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,n.setFromRotationMatrix(oi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=Zi){let c=this.elements,l=2*r/(n-t),h=2*r/(i-s),u=(n+t)/(n-t),f=(i+s)/(i-s),m,g;if(a===Zi)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ja)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=Zi){let c=this.elements,l=1/(n-t),h=1/(i-s),u=1/(o-r),f=(n+t)*l,m=(i+s)*h,g,_;if(a===Zi)g=(o+r)*u,_=-2*u;else if(a===ja)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},xr=new N,oi=new ve,Y_=new N(0,0,0),Z_=new N(1,1,1),as=new N,Ra=new N,Un=new N,Zd=new ve,$d=new gn,Mi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(n){case"XYZ":this._y=Math.asin(En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-En(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(En(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(En(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zd,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return $d.setFromEuler(this),this.setFromQuaternion($d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var ec=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$_=0,Jd=new N,yr=new gn,Gi=new ve,Ca=new N,wo=new N,J_=new N,j_=new gn,jd=new N(1,0,0),Kd=new N(0,1,0),Qd=new N(0,0,1),K_={type:"added"},Q_={type:"removed"},hi=class e extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=Oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new N,n=new Mi,i=new gn,s=new N(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Nt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return yr.setFromAxisAngle(t,n),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,n){return yr.setFromAxisAngle(t,n),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(jd,t)}rotateY(t){return this.rotateOnAxis(Kd,t)}rotateZ(t){return this.rotateOnAxis(Qd,t)}translateOnAxis(t,n){return Jd.copy(t).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(jd,t)}translateY(t){return this.translateOnAxis(Kd,t)}translateZ(t){return this.translateOnAxis(Qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Ca.copy(t):Ca.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(wo,Ca,this.up):Gi.lookAt(Ca,wo,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Gi),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(K_)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Q_)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,J_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,j_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++){let r=n[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(n){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};hi.DEFAULT_UP=new N(0,1,0);hi.DEFAULT_MATRIX_AUTO_UPDATE=!0;hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new N,Wi=new N,$l=new N,Xi=new N,Mr=new N,br=new N,tp=new N,Jl=new N,jl=new N,Kl=new N,Pa=!1,Pr=class e{constructor(t=new N,n=new N,i=new N){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),ai.subVectors(t,n),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){ai.subVectors(s,n),Wi.subVectors(i,n),$l.subVectors(t,n);let o=ai.dot(ai),a=ai.dot(Wi),c=ai.dot($l),l=Wi.dot(Wi),h=Wi.dot($l),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getUV(t,n,i,s,r,o,a,c){return Pa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Pa=!0),this.getInterpolation(t,n,i,s,r,o,a,c)}static getInterpolation(t,n,i,s,r,o,a,c){return this.getBarycoord(t,n,i,s,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xi.x),c.addScaledVector(o,Xi.y),c.addScaledVector(a,Xi.z),c)}static isFrontFacing(t,n,i,s){return ai.subVectors(i,n),Wi.subVectors(t,n),ai.cross(Wi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ai.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,i,s,r){return Pa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Pa=!0),e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,i),br.subVectors(r,i),Jl.subVectors(t,i);let c=Mr.dot(Jl),l=br.dot(Jl);if(c<=0&&l<=0)return n.copy(i);jl.subVectors(t,s);let h=Mr.dot(jl),u=br.dot(jl);if(h>=0&&u<=h)return n.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),n.copy(i).addScaledVector(Mr,o);Kl.subVectors(t,r);let m=Mr.dot(Kl),g=br.dot(Kl);if(g>=0&&m<=g)return n.copy(r);let _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),n.copy(i).addScaledVector(br,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return tp.subVectors(r,s),a=(u-h)/(u-h+(m-g)),n.copy(s).addScaledVector(tp,a);let d=1/(p+_+f);return o=_*d,a=f*d,n.copy(i).addScaledVector(Mr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},La={h:0,s:0,l:0};function Ql(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var re=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=he.workingColorSpace){return this.r=t,this.g=n,this.b=i,he.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=he.workingColorSpace){if(t=H_(t,1),n=En(n,0,1),i=En(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Ql(o,r,t+1/3),this.g=Ql(o,r,t),this.b=Ql(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,n=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=nn){let i=Hp[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}copyLinearToSRGB(t){return this.r=Hl(t.r),this.g=Hl(t.g),this.b=Hl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return he.fromWorkingColorSpace(an.copy(this),t),Math.round(En(an.r*255,0,255))*65536+Math.round(En(an.g*255,0,255))*256+Math.round(En(an.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=he.workingColorSpace){he.fromWorkingColorSpace(an.copy(this),n);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,n=he.workingColorSpace){return he.fromWorkingColorSpace(an.copy(this),n),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=nn){he.fromWorkingColorSpace(an.copy(this),t);let n=an.r,i=an.g,s=an.b;return t!==nn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+n,cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(cs),t.getHSL(La);let i=kl(cs.h,La.h,n),s=kl(cs.s,La.s,n),r=kl(cs.l,La.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new re;re.NAMES=Hp;var tv=0,Hr=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Oo(),this.name="",this.type="Material",this.blending=Ur,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=Or,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(i.blending=this.blending),this.side!==ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ch&&(i.blendSrc=this.blendSrc),this.blendDst!==Or&&(i.blendDst=this.blendDst),this.blendEquation!==Vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},nc=class extends Hr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new N,Ia=new $t,xe=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Hd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ia.fromBufferAttribute(this,n),Ia.applyMatrix3(t),this.setXY(n,Ia.x,Ia.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix3(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix4(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyNormalMatrix(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.transformDirection(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=bo(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Sn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=bo(n,this.array)),n}setX(t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=bo(n,this.array)),n}setY(t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=bo(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=bo(n,this.array)),n}setW(t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array),s=Sn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hd&&(t.usage=this.usage),t}};var ic=class extends xe{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var sc=class extends xe{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var sn=class extends xe{constructor(t,n,i){super(new Float32Array(t),n,i)}};var ev=0,Zn=new ve,th=new hi,Sr=new N,Nn=new Ys,Ao=new Ys,Qe=new N,_n=class e extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Oo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zp(t)?sc:ic)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Nt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,n,i){return Zn.makeTranslation(t,n,i),this.applyMatrix4(Zn),this}scale(t,n,i){return Zn.makeScale(t,n,i),this.applyMatrix4(Zn),this}lookAt(t){return th.lookAt(t),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new sn(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lo);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Nn.min,Ao.min),Nn.expandByPoint(Qe),Qe.addVectors(Nn.max,Ao.max),Nn.expandByPoint(Qe)):(Nn.expandByPoint(Ao.min),Nn.expandByPoint(Ao.max))}Nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Qe.fromBufferAttribute(a,l),c&&(Sr.fromBufferAttribute(t,l),Qe.add(Sr)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=n.position.array,r=n.normal.array,o=n.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let S=0;S<a;S++)l[S]=new N,h[S]=new N;let u=new N,f=new N,m=new N,g=new $t,_=new $t,p=new $t,d=new N,E=new N;function y(S,O,j){u.fromArray(s,S*3),f.fromArray(s,O*3),m.fromArray(s,j*3),g.fromArray(o,S*2),_.fromArray(o,O*2),p.fromArray(o,j*2),f.sub(u),m.sub(u),_.sub(g),p.sub(g);let W=1/(_.x*p.y-p.x*_.y);isFinite(W)&&(d.copy(f).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(W),E.copy(m).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(W),l[S].add(d),l[O].add(d),l[j].add(d),h[S].add(E),h[O].add(E),h[j].add(E))}let A=this.groups;A.length===0&&(A=[{start:0,count:i.length}]);for(let S=0,O=A.length;S<O;++S){let j=A[S],W=j.start,R=j.count;for(let L=W,U=W+R;L<U;L+=3)y(i[L+0],i[L+1],i[L+2])}let P=new N,T=new N,w=new N,$=new N;function x(S){w.fromArray(r,S*3),$.copy(w);let O=l[S];P.copy(O),P.sub(w.multiplyScalar(w.dot(O))).normalize(),T.crossVectors($,O);let W=T.dot(h[S])<0?-1:1;c[S*4]=P.x,c[S*4+1]=P.y,c[S*4+2]=P.z,c[S*4+3]=W}for(let S=0,O=A.length;S<O;++S){let j=A[S],W=j.start,R=j.count;for(let L=W,U=W+R;L<U;L+=3)x(i[L+0]),x(i[L+1]),x(i[L+2])}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xe(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=n.count;f<m;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Qe.fromBufferAttribute(t,n),Qe.normalize(),t.setXYZ(n,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),m=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[m++]}return new xe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);n.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=t(f,i);c.push(m)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(n));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(n))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ep=new ve,ks=new vh,Da=new Lo,np=new N,Er=new N,wr=new N,Ar=new N,eh=new N,Ua=new N,Na=new $t,Fa=new $t,Oa=new $t,ip=new N,sp=new N,rp=new N,Ba=new N,ka=new N,cn=class extends hi{constructor(t=new _n,n=new nc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(eh.fromBufferAttribute(u,t),o?Ua.addScaledVector(eh,h):Ua.addScaledVector(eh.sub(n),h))}n.add(Ua)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(Da.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Da,np)===null||ks.origin.distanceToSquared(np)>(t.far-t.near)**2))&&(ep.copy(r).invert(),ks.copy(t.ray).applyMatrix4(ep),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ks)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],d=o[p.materialIndex],E=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let A=E,P=y;A<P;A+=3){let T=a.getX(A),w=a.getX(A+1),$=a.getX(A+2);s=za(this,d,t,i,l,h,u,T,w,$),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,n.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){let E=a.getX(p),y=a.getX(p+1),A=a.getX(p+2);s=za(this,o,t,i,l,h,u,E,y,A),s&&(s.faceIndex=Math.floor(p/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],d=o[p.materialIndex],E=Math.max(p.start,m.start),y=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let A=E,P=y;A<P;A+=3){let T=A,w=A+1,$=A+2;s=za(this,d,t,i,l,h,u,T,w,$),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,n.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){let E=p,y=p+1,A=p+2;s=za(this,o,t,i,l,h,u,E,y,A),s&&(s.faceIndex=Math.floor(p/3),n.push(s))}}}};function nv(e,t,n,i,s,r,o,a){let c;if(t.side===ln?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ds,a),c===null)return null;ka.copy(a),ka.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ka);return l<n.near||l>n.far?null:{distance:l,point:ka.clone(),object:e}}function za(e,t,n,i,s,r,o,a,c,l){e.getVertexPosition(a,Er),e.getVertexPosition(c,wr),e.getVertexPosition(l,Ar);let h=nv(e,t,n,i,Er,wr,Ar,Ba);if(h){s&&(Na.fromBufferAttribute(s,a),Fa.fromBufferAttribute(s,c),Oa.fromBufferAttribute(s,l),h.uv=Pr.getInterpolation(Ba,Er,wr,Ar,Na,Fa,Oa,new $t)),r&&(Na.fromBufferAttribute(r,a),Fa.fromBufferAttribute(r,c),Oa.fromBufferAttribute(r,l),h.uv1=Pr.getInterpolation(Ba,Er,wr,Ar,Na,Fa,Oa,new $t),h.uv2=h.uv1),o&&(ip.fromBufferAttribute(o,a),sp.fromBufferAttribute(o,c),rp.fromBufferAttribute(o,l),h.normal=Pr.getInterpolation(Ba,Er,wr,Ar,ip,sp,rp,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new N,materialIndex:0};Pr.getNormal(Er,wr,Ar,u.normal),h.face=u}return h}var Io=class e extends _n{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,i,n,t,o,r,0),g("z","y","x",1,-1,i,n,-t,o,r,1),g("x","z","y",1,1,t,i,n,s,o,2),g("x","z","y",1,-1,t,i,-n,s,o,3),g("x","y","z",1,-1,t,n,i,s,r,4),g("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new sn(l,3)),this.setAttribute("normal",new sn(h,3)),this.setAttribute("uv",new sn(u,2));function g(_,p,d,E,y,A,P,T,w,$,x){let S=A/w,O=P/$,j=A/2,W=P/2,R=T/2,L=w+1,U=$+1,G=0,X=0,z=new N;for(let J=0;J<U;J++){let Y=J*O-W;for(let st=0;st<L;st++){let B=st*S-j;z[_]=B*E,z[p]=Y*y,z[d]=R,l.push(z.x,z.y,z.z),z[_]=0,z[p]=0,z[d]=T>0?1:-1,h.push(z.x,z.y,z.z),u.push(st/w),u.push(1-J/$),G+=1}}for(let J=0;J<$;J++)for(let Y=0;Y<w;Y++){let st=f+Y+L*J,B=f+Y+L*(J+1),F=f+(Y+1)+L*(J+1),Z=f+(Y+1)+L*J;c.push(st,B,Z),c.push(B,F,Z),X+=6}a.addGroup(m,X,x),m+=X,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function pn(e){let t={};for(let n=0;n<e.length;n++){let i=Vr(e[n]);for(let s in i)t[s]=i[s]}return t}function iv(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Vp(e){return e.getRenderTarget()===null?e.outputColorSpace:he.workingColorSpace}var sv={clone:Vr,merge:pn},rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ov=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Hr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rv,this.fragmentShader=ov,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=iv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},rc=class extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Zi}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fn=class extends rc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ph*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ph*2*Math.atan(Math.tan(Bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Bl*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Tr=-90,Rr=1,xh=class extends hi{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(Tr,Rr,t,n);s.layers=this.layers,this.add(s);let r=new Fn(Tr,Rr,t,n);r.layers=this.layers,this.add(r);let o=new Fn(Tr,Rr,t,n);o.layers=this.layers,this.add(o);let a=new Fn(Tr,Rr,t,n);a.layers=this.layers,this.add(a);let c=new Fn(Tr,Rr,t,n);c.layers=this.layers,this.add(c);let l=new Fn(Tr,Rr,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(let l of n)this.remove(l);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,c),t.setRenderTarget(i,4,s),t.render(n,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},oc=class extends Bn{constructor(t,n,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],n=n!==void 0?n:Br,super(t,n,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yh=class extends $i{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];n.encoding!==void 0&&(To("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===qs?nn:Pe),this.texture=new oc(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:tn}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Io(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:hs});r.uniforms.tEquirect.value=n;let o=new cn(s,r),a=n.minFilter;return n.minFilter===ps&&(n.minFilter=tn),new xh(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}},nh=new N,av=new N,cv=new Nt,Yi=class{constructor(t=new N(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=nh.subVectors(i,n).cross(av.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(nh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||cv.getNormalMatrix(t),s=this.coplanarPoint(nh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new Lo,Ha=new N,ac=class{constructor(t=new Yi,n=new Yi,i=new Yi,s=new Yi,r=new Yi,o=new Yi){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Zi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],d=s[12],E=s[13],y=s[14],A=s[15];if(i[0].setComponents(c-r,f-l,p-m,A-d).normalize(),i[1].setComponents(c+r,f+l,p+m,A+d).normalize(),i[2].setComponents(c+o,f+h,p+g,A+E).normalize(),i[3].setComponents(c-o,f-h,p-g,A-E).normalize(),i[4].setComponents(c-a,f-u,p-_,A-y).normalize(),n===Zi)i[5].setComponents(c+a,f+u,p+_,A+y).normalize();else if(n===ja)i[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){return zs.center.set(0,0,0),zs.radius=.7071067811865476,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Ha.x=s.normal.x>0?t.max.x:t.min.x,Ha.y=s.normal.y>0?t.max.y:t.min.y,Ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gp(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function lv(e,t){let n=t.isWebGL2,i=new WeakMap;function s(l,h){let u=l.array,f=l.usage,m=u.byteLength,g=e.createBuffer();e.bindBuffer(h,g),e.bufferData(h,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=e.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(n)_=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=e.SHORT;else if(u instanceof Uint32Array)_=e.UNSIGNED_INT;else if(u instanceof Int32Array)_=e.INT;else if(u instanceof Int8Array)_=e.BYTE;else if(u instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,u){let f=h.array,m=h._updateRange,g=h.updateRanges;if(e.bindBuffer(u,l),m.count===-1&&g.length===0&&e.bufferSubData(u,0,f),g.length!==0){for(let _=0,p=g.length;_<p;_++){let d=g[_];n?e.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):e.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}m.count!==-1&&(n?e.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):e.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(e.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var Mh=class e extends _n{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=n/c,m=[],g=[],_=[],p=[];for(let d=0;d<h;d++){let E=d*f-o;for(let y=0;y<l;y++){let A=y*u-r;g.push(A,-E,0),_.push(0,0,1),p.push(y/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){let y=E+l*d,A=E+l*(d+1),P=E+1+l*(d+1),T=E+1+l*d;m.push(y,A,T),m.push(A,P,T)}this.setIndex(m),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(_,3)),this.setAttribute("uv",new sn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uv=`#ifdef USE_ALPHAHASH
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
#endif`,fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pv=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,mv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gv=`#ifdef USE_AOMAP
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
#endif`,_v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vv=`#ifdef USE_BATCHING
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
#endif`,xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,yv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sv=`#ifdef USE_IRIDESCENCE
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
#endif`,Ev=`#ifdef USE_BUMPMAP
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
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Iv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Dv=`#define PI 3.141592653589793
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
} // validated`,Uv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nv=`vec3 transformedNormal = objectNormal;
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
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hv=`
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
}`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jv=`#ifdef USE_GRADIENTMAP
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
}`,Kv=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Qv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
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
#endif`,lx=`struct PhysicalMaterial {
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
}`,hx=`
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,px=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,gx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,_x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yx=`#if defined( USE_POINTS_UV )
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
#endif`,Mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ex=`#ifdef USE_MORPHNORMALS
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
#endif`,wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ax=`#ifdef USE_MORPHTARGETS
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
#endif`,Tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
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
#endif`,Dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zx=`float getShadowMask() {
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
}`,$x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,Qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#ifdef USE_TRANSMISSION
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hy=`uniform sampler2D t2D;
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`#include <common>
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
}`,gy=`#if DEPTH_PACKING == 3200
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
}`,_y=`#define DISTANCE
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
}`,vy=`#define DISTANCE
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`uniform float scale;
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
}`,by=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,Ey=`uniform vec3 diffuse;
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
}`,wy=`#define LAMBERT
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
}`,Ay=`#define LAMBERT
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
}`,Ty=`#define MATCAP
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
}`,Ry=`#define MATCAP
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
}`,Cy=`#define NORMAL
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
}`,Py=`#define NORMAL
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
}`,Ly=`#define PHONG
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
}`,Iy=`#define PHONG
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
}`,Dy=`#define STANDARD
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
}`,Uy=`#define STANDARD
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
}`,Ny=`#define TOON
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
}`,Fy=`#define TOON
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
}`,Oy=`uniform float size;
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
}`,By=`uniform vec3 diffuse;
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
}`,ky=`#include <common>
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
}`,zy=`uniform vec3 color;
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
}`,Hy=`uniform float rotation;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:hv,alphahash_pars_fragment:uv,alphamap_fragment:fv,alphamap_pars_fragment:dv,alphatest_fragment:pv,alphatest_pars_fragment:mv,aomap_fragment:gv,aomap_pars_fragment:_v,batching_pars_vertex:vv,batching_vertex:xv,begin_vertex:yv,beginnormal_vertex:Mv,bsdfs:bv,iridescence_fragment:Sv,bumpmap_pars_fragment:Ev,clipping_planes_fragment:wv,clipping_planes_pars_fragment:Av,clipping_planes_pars_vertex:Tv,clipping_planes_vertex:Rv,color_fragment:Cv,color_pars_fragment:Pv,color_pars_vertex:Lv,color_vertex:Iv,common:Dv,cube_uv_reflection_fragment:Uv,defaultnormal_vertex:Nv,displacementmap_pars_vertex:Fv,displacementmap_vertex:Ov,emissivemap_fragment:Bv,emissivemap_pars_fragment:kv,colorspace_fragment:zv,colorspace_pars_fragment:Hv,envmap_fragment:Vv,envmap_common_pars_fragment:Gv,envmap_pars_fragment:Wv,envmap_pars_vertex:Xv,envmap_physical_pars_fragment:ix,envmap_vertex:qv,fog_vertex:Yv,fog_pars_vertex:Zv,fog_fragment:$v,fog_pars_fragment:Jv,gradientmap_pars_fragment:jv,lightmap_fragment:Kv,lightmap_pars_fragment:Qv,lights_lambert_fragment:tx,lights_lambert_pars_fragment:ex,lights_pars_begin:nx,lights_toon_fragment:sx,lights_toon_pars_fragment:rx,lights_phong_fragment:ox,lights_phong_pars_fragment:ax,lights_physical_fragment:cx,lights_physical_pars_fragment:lx,lights_fragment_begin:hx,lights_fragment_maps:ux,lights_fragment_end:fx,logdepthbuf_fragment:dx,logdepthbuf_pars_fragment:px,logdepthbuf_pars_vertex:mx,logdepthbuf_vertex:gx,map_fragment:_x,map_pars_fragment:vx,map_particle_fragment:xx,map_particle_pars_fragment:yx,metalnessmap_fragment:Mx,metalnessmap_pars_fragment:bx,morphcolor_vertex:Sx,morphnormal_vertex:Ex,morphtarget_pars_vertex:wx,morphtarget_vertex:Ax,normal_fragment_begin:Tx,normal_fragment_maps:Rx,normal_pars_fragment:Cx,normal_pars_vertex:Px,normal_vertex:Lx,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Dx,clearcoat_normal_fragment_maps:Ux,clearcoat_pars_fragment:Nx,iridescence_pars_fragment:Fx,opaque_fragment:Ox,packing:Bx,premultiplied_alpha_fragment:kx,project_vertex:zx,dithering_fragment:Hx,dithering_pars_fragment:Vx,roughnessmap_fragment:Gx,roughnessmap_pars_fragment:Wx,shadowmap_pars_fragment:Xx,shadowmap_pars_vertex:qx,shadowmap_vertex:Yx,shadowmask_pars_fragment:Zx,skinbase_vertex:$x,skinning_pars_vertex:Jx,skinning_vertex:jx,skinnormal_vertex:Kx,specularmap_fragment:Qx,specularmap_pars_fragment:ty,tonemapping_fragment:ey,tonemapping_pars_fragment:ny,transmission_fragment:iy,transmission_pars_fragment:sy,uv_pars_fragment:ry,uv_pars_vertex:oy,uv_vertex:ay,worldpos_vertex:cy,background_vert:ly,background_frag:hy,backgroundCube_vert:uy,backgroundCube_frag:fy,cube_vert:dy,cube_frag:py,depth_vert:my,depth_frag:gy,distanceRGBA_vert:_y,distanceRGBA_frag:vy,equirect_vert:xy,equirect_frag:yy,linedashed_vert:My,linedashed_frag:by,meshbasic_vert:Sy,meshbasic_frag:Ey,meshlambert_vert:wy,meshlambert_frag:Ay,meshmatcap_vert:Ty,meshmatcap_frag:Ry,meshnormal_vert:Cy,meshnormal_frag:Py,meshphong_vert:Ly,meshphong_frag:Iy,meshphysical_vert:Dy,meshphysical_frag:Uy,meshtoon_vert:Ny,meshtoon_frag:Fy,points_vert:Oy,points_frag:By,shadow_vert:ky,shadow_frag:zy,sprite_vert:Hy,sprite_frag:Vy},ot={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},xi={basic:{uniforms:pn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:pn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new re(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:pn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:pn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:pn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new re(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:pn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:pn([ot.points,ot.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:pn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:pn([ot.common,ot.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:pn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:pn([ot.sprite,ot.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:pn([ot.common,ot.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:pn([ot.lights,ot.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};xi.physical={uniforms:pn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Va={r:0,b:0,g:0};function Gy(e,t,n,i,s,r,o){let a=new re(0),c=r===!0?0:1,l,h,u=null,f=0,m=null;function g(p,d){let E=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?n:t).get(y)),y===null?_(a,c):y&&y.isColor&&(_(y,1),E=!0);let A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||E)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),y&&(y.isCubeTexture||y.mapping===dc)?(h===void 0&&(h=new cn(new Io(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Vr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=he.getTransfer(y.colorSpace)!==_e,(u!==y||f!==y.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,m=e.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new cn(new Mh(2,2),new vn({name:"BackgroundMaterial",uniforms:Vr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=he.getTransfer(y.colorSpace)!==_e,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,m=e.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,d){p.getRGB(Va,Vp(e)),i.buffers.color.setClear(Va.r,Va.g,Va.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(p,d=1){a.set(p),c=d,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:g}}function Wy(e,t,n,i){let s=e.getParameter(e.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function u(R,L,U,G,X){let z=!1;if(o){let J=_(G,U,L);l!==J&&(l=J,m(l.object)),z=d(R,G,U,X),z&&E(R,G,U,X)}else{let J=L.wireframe===!0;(l.geometry!==G.id||l.program!==U.id||l.wireframe!==J)&&(l.geometry=G.id,l.program=U.id,l.wireframe=J,z=!0)}X!==null&&n.update(X,e.ELEMENT_ARRAY_BUFFER),(z||h)&&(h=!1,$(R,L,U,G),X!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(X).buffer))}function f(){return i.isWebGL2?e.createVertexArray():r.createVertexArrayOES()}function m(R){return i.isWebGL2?e.bindVertexArray(R):r.bindVertexArrayOES(R)}function g(R){return i.isWebGL2?e.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function _(R,L,U){let G=U.wireframe===!0,X=a[R.id];X===void 0&&(X={},a[R.id]=X);let z=X[L.id];z===void 0&&(z={},X[L.id]=z);let J=z[G];return J===void 0&&(J=p(f()),z[G]=J),J}function p(R){let L=[],U=[],G=[];for(let X=0;X<s;X++)L[X]=0,U[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:G,object:R,attributes:{},index:null}}function d(R,L,U,G){let X=l.attributes,z=L.attributes,J=0,Y=U.getAttributes();for(let st in Y)if(Y[st].location>=0){let F=X[st],Z=z[st];if(Z===void 0&&(st==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),st==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor)),F===void 0||F.attribute!==Z||Z&&F.data!==Z.data)return!0;J++}return l.attributesNum!==J||l.index!==G}function E(R,L,U,G){let X={},z=L.attributes,J=0,Y=U.getAttributes();for(let st in Y)if(Y[st].location>=0){let F=z[st];F===void 0&&(st==="instanceMatrix"&&R.instanceMatrix&&(F=R.instanceMatrix),st==="instanceColor"&&R.instanceColor&&(F=R.instanceColor));let Z={};Z.attribute=F,F&&F.data&&(Z.data=F.data),X[st]=Z,J++}l.attributes=X,l.attributesNum=J,l.index=G}function y(){let R=l.newAttributes;for(let L=0,U=R.length;L<U;L++)R[L]=0}function A(R){P(R,0)}function P(R,L){let U=l.newAttributes,G=l.enabledAttributes,X=l.attributeDivisors;U[R]=1,G[R]===0&&(e.enableVertexAttribArray(R),G[R]=1),X[R]!==L&&((i.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,L),X[R]=L)}function T(){let R=l.newAttributes,L=l.enabledAttributes;for(let U=0,G=L.length;U<G;U++)L[U]!==R[U]&&(e.disableVertexAttribArray(U),L[U]=0)}function w(R,L,U,G,X,z,J){J===!0?e.vertexAttribIPointer(R,L,U,X,z):e.vertexAttribPointer(R,L,U,G,X,z)}function $(R,L,U,G){if(i.isWebGL2===!1&&(R.isInstancedMesh||G.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let X=G.attributes,z=U.getAttributes(),J=L.defaultAttributeValues;for(let Y in z){let st=z[Y];if(st.location>=0){let B=X[Y];if(B===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(B=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(B=R.instanceColor)),B!==void 0){let F=B.normalized,Z=B.itemSize,nt=n.get(B);if(nt===void 0)continue;let it=nt.buffer,ht=nt.type,vt=nt.bytesPerElement,pt=i.isWebGL2===!0&&(ht===e.INT||ht===e.UNSIGNED_INT||B.gpuType===Lp);if(B.isInterleavedBufferAttribute){let Rt=B.data,I=Rt.stride,Ht=B.offset;if(Rt.isInstancedInterleavedBuffer){for(let ft=0;ft<st.locationSize;ft++)P(st.location+ft,Rt.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let ft=0;ft<st.locationSize;ft++)A(st.location+ft);e.bindBuffer(e.ARRAY_BUFFER,it);for(let ft=0;ft<st.locationSize;ft++)w(st.location+ft,Z/st.locationSize,ht,F,I*vt,(Ht+Z/st.locationSize*ft)*vt,pt)}else{if(B.isInstancedBufferAttribute){for(let Rt=0;Rt<st.locationSize;Rt++)P(st.location+Rt,B.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Rt=0;Rt<st.locationSize;Rt++)A(st.location+Rt);e.bindBuffer(e.ARRAY_BUFFER,it);for(let Rt=0;Rt<st.locationSize;Rt++)w(st.location+Rt,Z/st.locationSize,ht,F,Z*vt,Z/st.locationSize*Rt*vt,pt)}}else if(J!==void 0){let F=J[Y];if(F!==void 0)switch(F.length){case 2:e.vertexAttrib2fv(st.location,F);break;case 3:e.vertexAttrib3fv(st.location,F);break;case 4:e.vertexAttrib4fv(st.location,F);break;default:e.vertexAttrib1fv(st.location,F)}}}}T()}function x(){j();for(let R in a){let L=a[R];for(let U in L){let G=L[U];for(let X in G)g(G[X].object),delete G[X];delete L[U]}delete a[R]}}function S(R){if(a[R.id]===void 0)return;let L=a[R.id];for(let U in L){let G=L[U];for(let X in G)g(G[X].object),delete G[X];delete L[U]}delete a[R.id]}function O(R){for(let L in a){let U=a[L];if(U[R.id]===void 0)continue;let G=U[R.id];for(let X in G)g(G[X].object),delete G[X];delete U[R.id]}}function j(){W(),h=!0,l!==c&&(l=c,m(l.object))}function W(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:j,resetDefaultState:W,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:O,initAttributes:y,enableAttribute:A,disableUnusedAttributes:T}}function Xy(e,t,n,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){e.drawArrays(r,h,u),n.update(u,r,1)}function c(h,u,f){if(f===0)return;let m,g;if(s)m=e,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,f),n.update(u,r,f)}function l(h,u,f){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_];n.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function qy(e,t,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext",a=n.precision!==void 0?n.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),p=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),d=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,A=o||t.has("OES_texture_float"),P=y&&A,T=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:d,maxFragmentUniforms:E,vertexTextures:y,floatFragmentTextures:A,floatVertexTextures:P,maxSamples:T}}function Yy(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Yi,a=new Nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){n=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,d=e.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let E=r?0:i,y=E*4,A=d.clippingState||null;c.value=A,A=h(g,f,y,m);for(let P=0;P!==y;++P)A[P]=n[P];d.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,m,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let d=m+_*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,A=m;y!==_;++y,A+=4)o.copy(u[y]).applyMatrix4(E,a),o.normal.toArray(p,A),p[A+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Zy(e){let t=new WeakMap;function n(o,a){return a===lh?o.mapping=Br:a===hh&&(o.mapping=kr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===lh||a===hh)if(t.has(o)){let c=t.get(o).texture;return n(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new yh(c.height/2);return l.fromEquirectangularTexture(e,o),t.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Do=class extends rc{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Lr=4,op=[.125,.215,.35,.446,.526,.582],Gs=20,ih=new Do,ap=new re,sh=null,rh=0,oh=0,Hs=(1+Math.sqrt(5))/2,Cr=1/Hs,cp=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,Hs,Cr),new N(0,Hs,-Cr),new N(Cr,0,Hs),new N(-Cr,0,Hs),new N(Hs,Cr,0),new N(-Hs,Cr,0)],cc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){sh=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sh,rh,oh),t.scissorTest=!1,Ga(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Br||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sh=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Co,format:On,colorSpace:li,depthBuffer:!1},s=lp(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lp(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$y(r)),this._blurMaterial=Jy(r,t,n)}return s}_compileMaterial(t){let n=new cn(this._lodPlanes[0],t);this._renderer.compile(n,ih)}_sceneToCubeUV(t,n,i,s){let a=new Fn(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ap),h.toneMapping=us,h.autoClear=!1;let m=new nc({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new cn(new Io,m),_=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(ap),_=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):E===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let y=this._cubeSize;Ga(s,E*y,d>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Br||t.mapping===kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=up()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new cn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ga(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,ih)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=cp[(s-1)%cp.length];this._blur(t,s-1,s,r,o)}n.autoClear=i}_blur(t,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new cn(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Gs-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Gs;p>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Gs}`);let d=[],E=0;for(let w=0;w<Gs;++w){let $=w/_,x=Math.exp(-$*$/2);d.push(x),w===0?E+=x:w<p&&(E+=2*x)}for(let w=0;w<d.length;w++)d[w]=d[w]/E;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let A=this._sizeLods[s],P=3*A*(s>y-Lr?s-y+Lr:0),T=4*(this._cubeSize-A);Ga(n,P,T,3*A,2*A),c.setRenderTarget(n),c.render(u,ih)}};function $y(e){let t=[],n=[],i=[],s=e,r=e-Lr+1+op.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let c=1/a;o>e-Lr?c=op[o-e+Lr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,_=3,p=2,d=1,E=new Float32Array(_*g*m),y=new Float32Array(p*g*m),A=new Float32Array(d*g*m);for(let T=0;T<m;T++){let w=T%3*2/3-1,$=T>2?0:-1,x=[w,$,0,w+2/3,$,0,w+2/3,$+1,0,w,$,0,w+2/3,$+1,0,w,$+1,0];E.set(x,_*g*T),y.set(f,p*g*T);let S=[T,T,T,T,T,T];A.set(S,d*g*T)}let P=new _n;P.setAttribute("position",new xe(E,_)),P.setAttribute("uv",new xe(y,p)),P.setAttribute("faceIndex",new xe(A,d)),t.push(P),s>Lr&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function lp(e,t,n){let i=new $i(e,t,n);return i.texture.mapping=dc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ga(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Jy(e,t,n){let i=new Float32Array(Gs),s=new N(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function hp(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function up(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function jy(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===lh||c===hh,h=c===Br||c===kr;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return n===null&&(n=new cc(e)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){n===null&&(n=new cc(e));let f=l?n.fromEquirectangular(a):n.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function Ky(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let s=n(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Qy(e,t,n,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,d=_.length;p<d;p++)t.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,n.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],e.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let _=m[g];for(let p=0,d=_.length;p<d;p++)t.update(_[p],e.ARRAY_BUFFER)}}function l(u){let f=[],m=u.index,g=u.attributes.position,_=0;if(m!==null){let E=m.array;_=m.version;for(let y=0,A=E.length;y<A;y+=3){let P=E[y+0],T=E[y+1],w=E[y+2];f.push(P,T,T,w,w,P)}}else if(g!==void 0){let E=g.array;_=g.version;for(let y=0,A=E.length/3-1;y<A;y+=3){let P=y+0,T=y+1,w=y+2;f.push(P,T,T,w,w,P)}}else return;let p=new(zp(f)?sc:ic)(f,1);p.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function t2(e,t,n,i){let s=i.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,g){e.drawElements(r,g,a,m*c),n.update(g,r,1)}function u(m,g,_){if(_===0)return;let p,d;if(s)p=e,d="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[d](r,g,a,m*c,_),n.update(g,r,_)}function f(m,g,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<_;d++)this.render(m[d]/c,g[d]);else{p.multiDrawElementsWEBGL(r,g,0,a,m,0,_);let d=0;for(let E=0;E<_;E++)d+=g[E];n.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function e2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function n2(e,t){return e[0]-t[0]}function i2(e,t){return Math.abs(t[1])-Math.abs(e[1])}function s2(e,t,n){let i={},s=new Float32Array(8),r=new WeakMap,o=new jt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,_=r.get(h);if(_===void 0||_.count!==g){let R=function(){j.dispose(),r.delete(h),h.removeEventListener("dispose",R)};_!==void 0&&_.texture.dispose();let E=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],$=0;E===!0&&($=1),y===!0&&($=2),A===!0&&($=3);let x=h.attributes.position.count*$,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let O=new Float32Array(x*S*4*g),j=new tc(O,x,S,g);j.type=yi,j.needsUpdate=!0;let W=$*4;for(let L=0;L<g;L++){let U=P[L],G=T[L],X=w[L],z=x*S*4*L;for(let J=0;J<U.count;J++){let Y=J*W;E===!0&&(o.fromBufferAttribute(U,J),O[z+Y+0]=o.x,O[z+Y+1]=o.y,O[z+Y+2]=o.z,O[z+Y+3]=0),y===!0&&(o.fromBufferAttribute(G,J),O[z+Y+4]=o.x,O[z+Y+5]=o.y,O[z+Y+6]=o.z,O[z+Y+7]=0),A===!0&&(o.fromBufferAttribute(X,J),O[z+Y+8]=o.x,O[z+Y+9]=o.y,O[z+Y+10]=o.z,O[z+Y+11]=X.itemSize===4?o.w:1)}}_={count:g,texture:j,size:new $t(x,S)},r.set(h,_),h.addEventListener("dispose",R)}let p=0;for(let E=0;E<f.length;E++)p+=f[E];let d=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(e,"morphTargetBaseInfluence",d),u.getUniforms().setValue(e,"morphTargetInfluences",f),u.getUniforms().setValue(e,"morphTargetsTexture",_.texture,n),u.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}else{let m=f===void 0?0:f.length,g=i[h.id];if(g===void 0||g.length!==m){g=[];for(let y=0;y<m;y++)g[y]=[y,0];i[h.id]=g}for(let y=0;y<m;y++){let A=g[y];A[0]=y,A[1]=f[y]}g.sort(i2);for(let y=0;y<8;y++)y<m&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(n2);let _=h.morphAttributes.position,p=h.morphAttributes.normal,d=0;for(let y=0;y<8;y++){let A=a[y],P=A[0],T=A[1];P!==Number.MAX_SAFE_INTEGER&&T?(_&&h.getAttribute("morphTarget"+y)!==_[P]&&h.setAttribute("morphTarget"+y,_[P]),p&&h.getAttribute("morphNormal"+y)!==p[P]&&h.setAttribute("morphNormal"+y,p[P]),s[y]=T,d+=T):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let E=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(e,"morphTargetBaseInfluence",E),u.getUniforms().setValue(e,"morphTargetInfluences",s)}}return{update:c}}function r2(e,t,n,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:o}}var lc=class extends Bn{constructor(t,n,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:Xs,h!==Xs&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Xs&&(i=ls),i===void 0&&h===zr&&(i=Ws),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:Ye,this.minFilter=c!==void 0?c:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Wp=new Bn,Xp=new lc(1,1);Xp.compareFunction=kp;var qp=new tc,Yp=new _h,Zp=new oc,fp=[],dp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function Xr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=fp[s];if(r===void 0&&(r=new Float32Array(s),fp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Ze(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function $e(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function mc(e,t){let n=dp[t];n===void 0&&(n=new Int32Array(t),dp[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function o2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function a2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2fv(this.addr,t),$e(n,t)}}function c2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ze(n,t))return;e.uniform3fv(this.addr,t),$e(n,t)}}function l2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4fv(this.addr,t),$e(n,t)}}function h2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),$e(n,t)}else{if(Ze(n,i))return;gp.set(i),e.uniformMatrix2fv(this.addr,!1,gp),$e(n,i)}}function u2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),$e(n,t)}else{if(Ze(n,i))return;mp.set(i),e.uniformMatrix3fv(this.addr,!1,mp),$e(n,i)}}function f2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),$e(n,t)}else{if(Ze(n,i))return;pp.set(i),e.uniformMatrix4fv(this.addr,!1,pp),$e(n,i)}}function d2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function p2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2iv(this.addr,t),$e(n,t)}}function m2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ze(n,t))return;e.uniform3iv(this.addr,t),$e(n,t)}}function g2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4iv(this.addr,t),$e(n,t)}}function _2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function v2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2uiv(this.addr,t),$e(n,t)}}function x2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ze(n,t))return;e.uniform3uiv(this.addr,t),$e(n,t)}}function y2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4uiv(this.addr,t),$e(n,t)}}function M2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r=this.type===e.SAMPLER_2D_SHADOW?Xp:Wp;n.setTexture2D(t||r,s)}function b2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Yp,s)}function S2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||Zp,s)}function E2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||qp,s)}function w2(e){switch(e){case 5126:return o2;case 35664:return a2;case 35665:return c2;case 35666:return l2;case 35674:return h2;case 35675:return u2;case 35676:return f2;case 5124:case 35670:return d2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return _2;case 36294:return v2;case 36295:return x2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return b2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return E2}}function A2(e,t){e.uniform1fv(this.addr,t)}function T2(e,t){let n=Xr(t,this.size,2);e.uniform2fv(this.addr,n)}function R2(e,t){let n=Xr(t,this.size,3);e.uniform3fv(this.addr,n)}function C2(e,t){let n=Xr(t,this.size,4);e.uniform4fv(this.addr,n)}function P2(e,t){let n=Xr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function L2(e,t){let n=Xr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function I2(e,t){let n=Xr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function D2(e,t){e.uniform1iv(this.addr,t)}function U2(e,t){e.uniform2iv(this.addr,t)}function N2(e,t){e.uniform3iv(this.addr,t)}function F2(e,t){e.uniform4iv(this.addr,t)}function O2(e,t){e.uniform1uiv(this.addr,t)}function B2(e,t){e.uniform2uiv(this.addr,t)}function k2(e,t){e.uniform3uiv(this.addr,t)}function z2(e,t){e.uniform4uiv(this.addr,t)}function H2(e,t,n){let i=this.cache,s=t.length,r=mc(n,s);Ze(i,r)||(e.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||Wp,r[o])}function V2(e,t,n){let i=this.cache,s=t.length,r=mc(n,s);Ze(i,r)||(e.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Yp,r[o])}function G2(e,t,n){let i=this.cache,s=t.length,r=mc(n,s);Ze(i,r)||(e.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||Zp,r[o])}function W2(e,t,n){let i=this.cache,s=t.length,r=mc(n,s);Ze(i,r)||(e.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||qp,r[o])}function X2(e){switch(e){case 5126:return A2;case 35664:return T2;case 35665:return R2;case 35666:return C2;case 35674:return P2;case 35675:return L2;case 35676:return I2;case 5124:case 35670:return D2;case 35667:case 35671:return U2;case 35668:case 35672:return N2;case 35669:case 35673:return F2;case 5125:return O2;case 36294:return B2;case 36295:return k2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return V2;case 35680:case 36300:case 36308:case 36293:return G2;case 36289:case 36303:case 36311:case 36292:return W2}}var bh=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=w2(n.type)}},Sh=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=X2(n.type)}},Eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},ah=/(\w+)(\])?(\[|\.)?/g;function _p(e,t){e.seq.push(t),e.map[t.id]=t}function q2(e,t,n){let i=e.name,s=i.length;for(ah.lastIndex=0;;){let r=ah.exec(i),o=ah.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_p(n,l===void 0?new bh(a,e,t):new Sh(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new Eh(a),_p(n,u)),n=u}}}var Fr=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);q2(r,o,this)}}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function vp(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Y2=37297,Z2=0;function $2(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function J2(e){let t=he.getPrimaries(he.workingColorSpace),n=he.getPrimaries(e),i;switch(t===n?i="":t===Ja&&n===$a?i="LinearDisplayP3ToLinearSRGB":t===$a&&n===Ja&&(i="LinearSRGBToLinearDisplayP3"),e){case li:case pc:return[i,"LinearTransferOETF"];case nn:case Xh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[i,"LinearTransferOETF"]}}function xp(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+$2(e.getShaderSource(t),o)}else return s}function j2(e,t){let n=J2(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function K2(e,t){let n;switch(t){case m_:n="Linear";break;case g_:n="Reinhard";break;case __:n="OptimizedCineon";break;case v_:n="ACESFilmic";break;case y_:n="AgX";break;case x_:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Q2(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ir).join(`
`)}function t3(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ir).join(`
`)}function e3(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function n3(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Ir(e){return e!==""}function yp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i3=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(e){return e.replace(i3,r3)}var s3=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function r3(e,t){let n=Wt[t];if(n===void 0){let i=s3.get(t);if(i!==void 0)n=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return wh(n)}var o3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(e){return e.replace(o3,a3)}function a3(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(e){let t="precision "+e.precision+` float;
precision `+e.precision+" int;";return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function c3(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Rp?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===X1?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function l3(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Br:case kr:t="ENVMAP_TYPE_CUBE";break;case dc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h3(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===kr&&(t="ENVMAP_MODE_REFRACTION"),t}function u3(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Cp:t="ENVMAP_BLENDING_MULTIPLY";break;case d_:t="ENVMAP_BLENDING_MIX";break;case p_:t="ENVMAP_BLENDING_ADD";break}return t}function f3(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function d3(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,c=c3(n),l=l3(n),h=h3(n),u=u3(n),f=f3(n),m=n.isWebGL2?"":Q2(n),g=t3(n),_=e3(r),p=s.createProgram(),d,E,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Ir).join(`
`),d.length>0&&(d+=`
`),E=[m,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Ir).join(`
`),E.length>0&&(E+=`
`)):(d=[Sp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),E=[m,Sp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==us?"#define TONE_MAPPING":"",n.toneMapping!==us?Wt.tonemapping_pars_fragment:"",n.toneMapping!==us?K2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,j2("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ir).join(`
`)),o=wh(o),o=yp(o,n),o=Mp(o,n),a=wh(a),a=yp(a,n),a=Mp(a,n),o=bp(o),a=bp(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,E=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===Vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let A=y+d+o,P=y+E+a,T=vp(s,s.VERTEX_SHADER,A),w=vp(s,s.FRAGMENT_SHADER,P);s.attachShader(p,T),s.attachShader(p,w),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function $(j){if(e.debug.checkShaderErrors){let W=s.getProgramInfoLog(p).trim(),R=s.getShaderInfoLog(T).trim(),L=s.getShaderInfoLog(w).trim(),U=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,p,T,w);else{let X=xp(s,T,"vertex"),z=xp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+W+`
`+X+`
`+z)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(R===""||L==="")&&(G=!1);G&&(j.diagnostics={runnable:U,programLog:W,vertexShader:{log:R,prefix:d},fragmentShader:{log:L,prefix:E}})}s.deleteShader(T),s.deleteShader(w),x=new Fr(s,p),S=n3(s,p)}let x;this.getUniforms=function(){return x===void 0&&$(this),x};let S;this.getAttributes=function(){return S===void 0&&$(this),S};let O=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,Y2)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Z2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=w,this}var p3=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Th(t),n.set(t,i)),i}},Th=class{constructor(t){this.id=p3++,this.code=t,this.usedTimes=0}};function m3(e,t,n,i,s,r,o){let a=new ec,c=new Ah,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return x===0?"uv":`uv${x}`}function p(x,S,O,j,W){let R=j.fog,L=W.geometry,U=x.isMeshStandardMaterial?j.environment:null,G=(x.isMeshStandardMaterial?n:t).get(x.envMap||U),X=G&&G.mapping===dc?G.image.height:null,z=g[x.type];x.precision!==null&&(m=s.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Y=J!==void 0?J.length:0,st=0;L.morphAttributes.position!==void 0&&(st=1),L.morphAttributes.normal!==void 0&&(st=2),L.morphAttributes.color!==void 0&&(st=3);let B,F,Z,nt;if(z){let Ie=xi[z];B=Ie.vertexShader,F=Ie.fragmentShader}else B=x.vertexShader,F=x.fragmentShader,c.update(x),Z=c.getVertexShaderID(x),nt=c.getFragmentShaderID(x);let it=e.getRenderTarget(),ht=W.isInstancedMesh===!0,vt=W.isBatchedMesh===!0,pt=!!x.map,Rt=!!x.matcap,I=!!G,Ht=!!x.aoMap,ft=!!x.lightMap,Ct=!!x.bumpMap,mt=!!x.normalMap,ae=!!x.displacementMap,Ft=!!x.emissiveMap,b=!!x.metalnessMap,v=!!x.roughnessMap,k=x.anisotropy>0,tt=x.clearcoat>0,Q=x.iridescence>0,et=x.sheen>0,Mt=x.transmission>0,lt=k&&!!x.anisotropyMap,gt=tt&&!!x.clearcoatMap,Pt=tt&&!!x.clearcoatNormalMap,Ot=tt&&!!x.clearcoatRoughnessMap,K=Q&&!!x.iridescenceMap,ie=Q&&!!x.iridescenceThicknessMap,Dt=et&&!!x.sheenColorMap,Bt=et&&!!x.sheenRoughnessMap,wt=!!x.specularMap,_t=!!x.specularColorMap,kt=!!x.specularIntensityMap,Kt=Mt&&!!x.transmissionMap,ge=Mt&&!!x.thicknessMap,Gt=!!x.gradientMap,rt=!!x.alphaMap,C=x.alphaTest>0,ct=!!x.alphaHash,at=!!x.extensions,Lt=!!L.attributes.uv1,Tt=!!L.attributes.uv2,ce=!!L.attributes.uv3,St=us;return x.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(St=e.toneMapping),{isWebGL2:h,shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:B,fragmentShader:F,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:nt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:vt,instancing:ht,instancingColor:ht&&W.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:it===null?e.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:li,map:pt,matcap:Rt,envMap:I,envMapMode:I&&G.mapping,envMapCubeUVHeight:X,aoMap:Ht,lightMap:ft,bumpMap:Ct,normalMap:mt,displacementMap:f&&ae,emissiveMap:Ft,normalMapObjectSpace:mt&&x.normalMapType===D_,normalMapTangentSpace:mt&&x.normalMapType===I_,metalnessMap:b,roughnessMap:v,anisotropy:k,anisotropyMap:lt,clearcoat:tt,clearcoatMap:gt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Ot,iridescence:Q,iridescenceMap:K,iridescenceThicknessMap:ie,sheen:et,sheenColorMap:Dt,sheenRoughnessMap:Bt,specularMap:wt,specularColorMap:_t,specularIntensityMap:kt,transmission:Mt,transmissionMap:Kt,thicknessMap:ge,gradientMap:Gt,opaque:x.transparent===!1&&x.blending===Ur,alphaMap:rt,alphaTest:C,alphaHash:ct,combine:x.combine,mapUv:pt&&_(x.map.channel),aoMapUv:Ht&&_(x.aoMap.channel),lightMapUv:ft&&_(x.lightMap.channel),bumpMapUv:Ct&&_(x.bumpMap.channel),normalMapUv:mt&&_(x.normalMap.channel),displacementMapUv:ae&&_(x.displacementMap.channel),emissiveMapUv:Ft&&_(x.emissiveMap.channel),metalnessMapUv:b&&_(x.metalnessMap.channel),roughnessMapUv:v&&_(x.roughnessMap.channel),anisotropyMapUv:lt&&_(x.anisotropyMap.channel),clearcoatMapUv:gt&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&_(x.sheenRoughnessMap.channel),specularMapUv:wt&&_(x.specularMap.channel),specularColorMapUv:_t&&_(x.specularColorMap.channel),specularIntensityMapUv:kt&&_(x.specularIntensityMap.channel),transmissionMapUv:Kt&&_(x.transmissionMap.channel),thicknessMapUv:ge&&_(x.thicknessMap.channel),alphaMapUv:rt&&_(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(mt||k),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:Lt,vertexUv2s:Tt,vertexUv3s:ce,pointsUvs:W.isPoints===!0&&!!L.attributes.uv&&(pt||rt),fog:!!R,useFog:x.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:W.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:st,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&O.length>0,shadowMapType:e.shadowMap.type,toneMapping:St,useLegacyLights:e._useLegacyLights,decodeVideoTexture:pt&&x.map.isVideoTexture===!0&&he.getTransfer(x.map.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mn,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:at&&x.extensions.derivatives===!0,extensionFragDepth:at&&x.extensions.fragDepth===!0,extensionDrawBuffers:at&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:at&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:at&&x.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function d(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)S.push(O),S.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(E(S,x),y(S,x),S.push(e.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function E(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function y(x,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),x.push(a.mask)}function A(x){let S=g[x.type],O;if(S){let j=xi[S];O=sv.clone(j.uniforms)}else O=x.uniforms;return O}function P(x,S){let O;for(let j=0,W=l.length;j<W;j++){let R=l[j];if(R.cacheKey===S){O=R,++O.usedTimes;break}}return O===void 0&&(O=new d3(e,S,x,r),l.push(O)),O}function T(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),x.destroy()}}function w(x){c.remove(x)}function $(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:A,acquireProgram:P,releaseProgram:T,releaseShaderCache:w,programs:l,dispose:$}}function g3(){let e=new WeakMap;function t(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function n(r){e.delete(r)}function i(r,o,a){e.get(r)[o]=a}function s(){e=new WeakMap}return{get:t,remove:n,update:i,dispose:s}}function _3(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Ep(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function wp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,f,m,g,_,p){let d=e[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},e[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=p),t++,d}function a(u,f,m,g,_,p){let d=o(u,f,m,g,_,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):n.push(d)}function c(u,f,m,g,_,p){let d=o(u,f,m,g,_,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):n.unshift(d)}function l(u,f){n.length>1&&n.sort(u||_3),i.length>1&&i.sort(f||Ep),s.length>1&&s.sort(f||Ep)}function h(){for(let u=t,f=e.length;u<f;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function v3(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new wp,e.set(i,[o])):s>=r.length?(o=new wp,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function x3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new N,color:new re};break;case"SpotLight":n={position:new N,direction:new N,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new re,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new re,groundColor:new re};break;case"RectAreaLight":n={color:new re,position:new N,halfWidth:new N,halfHeight:new N};break}return e[t.id]=n,n}}}function y3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var M3=0;function b3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function S3(e,t){let n=new x3,i=y3(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new N);let r=new N,o=new ve,a=new ve;function c(h,u){let f=0,m=0,g=0;for(let j=0;j<9;j++)s.probe[j].set(0,0,0);let _=0,p=0,d=0,E=0,y=0,A=0,P=0,T=0,w=0,$=0,x=0;h.sort(b3);let S=u===!0?Math.PI:1;for(let j=0,W=h.length;j<W;j++){let R=h[j],L=R.color,U=R.intensity,G=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=L.r*U*S,m+=L.g*U*S,g+=L.b*U*S;else if(R.isLightProbe){for(let z=0;z<9;z++)s.probe[z].addScaledVector(R.sh.coefficients[z],U);x++}else if(R.isDirectionalLight){let z=n.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity*S),R.castShadow){let J=R.shadow,Y=i.get(R);Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,s.directionalShadow[_]=Y,s.directionalShadowMap[_]=X,s.directionalShadowMatrix[_]=R.shadow.matrix,A++}s.directional[_]=z,_++}else if(R.isSpotLight){let z=n.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(L).multiplyScalar(U*S),z.distance=G,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,s.spot[d]=z;let J=R.shadow;if(R.map&&(s.spotLightMap[w]=R.map,w++,J.updateMatrices(R),R.castShadow&&$++),s.spotLightMatrix[d]=J.matrix,R.castShadow){let Y=i.get(R);Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,s.spotShadow[d]=Y,s.spotShadowMap[d]=X,T++}d++}else if(R.isRectAreaLight){let z=n.get(R);z.color.copy(L).multiplyScalar(U),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),s.rectArea[E]=z,E++}else if(R.isPointLight){let z=n.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity*S),z.distance=R.distance,z.decay=R.decay,R.castShadow){let J=R.shadow,Y=i.get(R);Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,Y.shadowCameraNear=J.camera.near,Y.shadowCameraFar=J.camera.far,s.pointShadow[p]=Y,s.pointShadowMap[p]=X,s.pointShadowMatrix[p]=R.shadow.matrix,P++}s.point[p]=z,p++}else if(R.isHemisphereLight){let z=n.get(R);z.skyColor.copy(R.color).multiplyScalar(U*S),z.groundColor.copy(R.groundColor).multiplyScalar(U*S),s.hemi[y]=z,y++}}E>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let O=s.hash;(O.directionalLength!==_||O.pointLength!==p||O.spotLength!==d||O.rectAreaLength!==E||O.hemiLength!==y||O.numDirectionalShadows!==A||O.numPointShadows!==P||O.numSpotShadows!==T||O.numSpotMaps!==w||O.numLightProbes!==x)&&(s.directional.length=_,s.spot.length=d,s.rectArea.length=E,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=T+w-$,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=$,s.numLightProbes=x,O.directionalLength=_,O.pointLength=p,O.spotLength=d,O.rectAreaLength=E,O.hemiLength=y,O.numDirectionalShadows=A,O.numPointShadows=P,O.numSpotShadows=T,O.numSpotMaps=w,O.numLightProbes=x,s.version=M3++)}function l(h,u){let f=0,m=0,g=0,_=0,p=0,d=u.matrixWorldInverse;for(let E=0,y=h.length;E<y;E++){let A=h[E];if(A.isDirectionalLight){let P=s.directional[f];P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(d),f++}else if(A.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(d),g++}else if(A.isRectAreaLight){let P=s.rectArea[_];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(d),a.identity(),o.copy(A.matrixWorld),o.premultiply(d),a.extractRotation(o),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let P=s.point[m];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(d),m++}else if(A.isHemisphereLight){let P=s.hemi[p];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(d),p++}}}return{setup:c,setupView:l,state:s}}function Ap(e,t){let n=new S3(e,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function c(u){n.setup(i,u)}function l(u){n.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:n},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function E3(e,t){let n=new WeakMap;function i(r,o=0){let a=n.get(r),c;return a===void 0?(c=new Ap(e,t),n.set(r,[c])):o>=a.length?(c=new Ap(e,t),a.push(c)):c=a[o],c}function s(){n=new WeakMap}return{get:i,dispose:s}}var Rh=class extends Hr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ch=class extends Hr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},w3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A3=`uniform sampler2D shadow_pass;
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
}`;function T3(e,t,n){let i=new ac,s=new $t,r=new $t,o=new jt,a=new Rh({depthPacking:L_}),c=new Ch,l={},h=n.maxTextureSize,u={[ds]:ln,[ln]:ds,[mn]:mn},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:w3,fragmentShader:A3}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new _n;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new cn(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rp;let d=this.type;this.render=function(T,w,$){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let x=e.getRenderTarget(),S=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),j=e.state;j.setBlending(hs),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let W=d!==qi&&this.type===qi,R=d===qi&&this.type!==qi;for(let L=0,U=T.length;L<U;L++){let G=T[L],X=G.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let z=X.getFrameExtents();if(s.multiply(z),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,X.mapSize.y=r.y)),X.map===null||W===!0||R===!0){let Y=this.type!==qi?{minFilter:Ye,magFilter:Ye}:{};X.map!==null&&X.map.dispose(),X.map=new $i(s.x,s.y,Y),X.map.texture.name=G.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let J=X.getViewportCount();for(let Y=0;Y<J;Y++){let st=X.getViewport(Y);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),j.viewport(o),X.updateMatrices(G,Y),i=X.getFrustum(),A(w,$,X.camera,G,this.type)}X.isPointLightShadow!==!0&&this.type===qi&&E(X,$),X.needsUpdate=!1}d=this.type,p.needsUpdate=!1,e.setRenderTarget(x,S,O)};function E(T,w){let $=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new $i(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(w,null,$,f,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(w,null,$,m,_,null)}function y(T,w,$,x){let S=null,O=$.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)S=O;else if(S=$.isPointLight===!0?c:a,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let j=S.uuid,W=w.uuid,R=l[j];R===void 0&&(R={},l[j]=R);let L=R[W];L===void 0&&(L=S.clone(),R[W]=L,w.addEventListener("dispose",P)),S=L}if(S.visible=w.visible,S.wireframe=w.wireframe,x===qi?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:u[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,$.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let j=e.properties.get(S);j.light=$}return S}function A(T,w,$,x,S){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===qi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld);let W=t.update(T),R=T.material;if(Array.isArray(R)){let L=W.groups;for(let U=0,G=L.length;U<G;U++){let X=L[U],z=R[X.materialIndex];if(z&&z.visible){let J=y(T,z,x,S);T.onBeforeShadow(e,T,w,$,W,J,X),e.renderBufferDirect($,null,W,J,T,X),T.onAfterShadow(e,T,w,$,W,J,X)}}}else if(R.visible){let L=y(T,R,x,S);T.onBeforeShadow(e,T,w,$,W,L,null),e.renderBufferDirect($,null,W,L,T,null),T.onAfterShadow(e,T,w,$,W,L,null)}}let j=T.children;for(let W=0,R=j.length;W<R;W++)A(j[W],w,$,x,S)}function P(T){T.target.removeEventListener("dispose",P);for(let $ in l){let x=l[$],S=T.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function R3(e,t,n){let i=n.isWebGL2;function s(){let C=!1,ct=new jt,at=null,Lt=new jt(0,0,0,0);return{setMask:function(Tt){at!==Tt&&!C&&(e.colorMask(Tt,Tt,Tt,Tt),at=Tt)},setLocked:function(Tt){C=Tt},setClear:function(Tt,ce,St,le,Ie){Ie===!0&&(Tt*=le,ce*=le,St*=le),ct.set(Tt,ce,St,le),Lt.equals(ct)===!1&&(e.clearColor(Tt,ce,St,le),Lt.copy(ct))},reset:function(){C=!1,at=null,Lt.set(-1,0,0,0)}}}function r(){let C=!1,ct=null,at=null,Lt=null;return{setTest:function(Tt){Tt?vt(e.DEPTH_TEST):pt(e.DEPTH_TEST)},setMask:function(Tt){ct!==Tt&&!C&&(e.depthMask(Tt),ct=Tt)},setFunc:function(Tt){if(at!==Tt){switch(Tt){case o_:e.depthFunc(e.NEVER);break;case a_:e.depthFunc(e.ALWAYS);break;case c_:e.depthFunc(e.LESS);break;case Xa:e.depthFunc(e.LEQUAL);break;case l_:e.depthFunc(e.EQUAL);break;case h_:e.depthFunc(e.GEQUAL);break;case u_:e.depthFunc(e.GREATER);break;case f_:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}at=Tt}},setLocked:function(Tt){C=Tt},setClear:function(Tt){Lt!==Tt&&(e.clearDepth(Tt),Lt=Tt)},reset:function(){C=!1,ct=null,at=null,Lt=null}}}function o(){let C=!1,ct=null,at=null,Lt=null,Tt=null,ce=null,St=null,le=null,Ie=null;return{setTest:function(se){C||(se?vt(e.STENCIL_TEST):pt(e.STENCIL_TEST))},setMask:function(se){ct!==se&&!C&&(e.stencilMask(se),ct=se)},setFunc:function(se,Oe,Ve){(at!==se||Lt!==Oe||Tt!==Ve)&&(e.stencilFunc(se,Oe,Ve),at=se,Lt=Oe,Tt=Ve)},setOp:function(se,Oe,Ve){(ce!==se||St!==Oe||le!==Ve)&&(e.stencilOp(se,Oe,Ve),ce=se,St=Oe,le=Ve)},setLocked:function(se){C=se},setClear:function(se){Ie!==se&&(e.clearStencil(se),Ie=se)},reset:function(){C=!1,ct=null,at=null,Lt=null,Tt=null,ce=null,St=null,le=null,Ie=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},m={},g=new WeakMap,_=[],p=null,d=!1,E=null,y=null,A=null,P=null,T=null,w=null,$=null,x=new re(0,0,0),S=0,O=!1,j=null,W=null,R=null,L=null,U=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,z=0,J=e.getParameter(e.VERSION);J.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=z>=1):J.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=z>=2);let Y=null,st={},B=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),Z=new jt().fromArray(B),nt=new jt().fromArray(F);function it(C,ct,at,Lt){let Tt=new Uint8Array(4),ce=e.createTexture();e.bindTexture(C,ce),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let St=0;St<at;St++)i&&(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)?e.texImage3D(ct,0,e.RGBA,1,1,Lt,0,e.RGBA,e.UNSIGNED_BYTE,Tt):e.texImage2D(ct+St,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Tt);return ce}let ht={};ht[e.TEXTURE_2D]=it(e.TEXTURE_2D,e.TEXTURE_2D,1),ht[e.TEXTURE_CUBE_MAP]=it(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ht[e.TEXTURE_2D_ARRAY]=it(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ht[e.TEXTURE_3D]=it(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),vt(e.DEPTH_TEST),c.setFunc(Xa),Ft(!1),b(rd),vt(e.CULL_FACE),mt(hs);function vt(C){f[C]!==!0&&(e.enable(C),f[C]=!0)}function pt(C){f[C]!==!1&&(e.disable(C),f[C]=!1)}function Rt(C,ct){return m[C]!==ct?(e.bindFramebuffer(C,ct),m[C]=ct,i&&(C===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=ct),C===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=ct)),!0):!1}function I(C,ct){let at=_,Lt=!1;if(C)if(at=g.get(ct),at===void 0&&(at=[],g.set(ct,at)),C.isWebGLMultipleRenderTargets){let Tt=C.texture;if(at.length!==Tt.length||at[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,St=Tt.length;ce<St;ce++)at[ce]=e.COLOR_ATTACHMENT0+ce;at.length=Tt.length,Lt=!0}}else at[0]!==e.COLOR_ATTACHMENT0&&(at[0]=e.COLOR_ATTACHMENT0,Lt=!0);else at[0]!==e.BACK&&(at[0]=e.BACK,Lt=!0);Lt&&(n.isWebGL2?e.drawBuffers(at):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(at))}function Ht(C){return p!==C?(e.useProgram(C),p=C,!0):!1}let ft={[Vs]:e.FUNC_ADD,[q1]:e.FUNC_SUBTRACT,[Y1]:e.FUNC_REVERSE_SUBTRACT};if(i)ft[ld]=e.MIN,ft[hd]=e.MAX;else{let C=t.get("EXT_blend_minmax");C!==null&&(ft[ld]=C.MIN_EXT,ft[hd]=C.MAX_EXT)}let Ct={[Z1]:e.ZERO,[fc]:e.ONE,[$1]:e.SRC_COLOR,[ch]:e.SRC_ALPHA,[e_]:e.SRC_ALPHA_SATURATE,[Q1]:e.DST_COLOR,[j1]:e.DST_ALPHA,[J1]:e.ONE_MINUS_SRC_COLOR,[Or]:e.ONE_MINUS_SRC_ALPHA,[t_]:e.ONE_MINUS_DST_COLOR,[K1]:e.ONE_MINUS_DST_ALPHA,[n_]:e.CONSTANT_COLOR,[i_]:e.ONE_MINUS_CONSTANT_COLOR,[s_]:e.CONSTANT_ALPHA,[r_]:e.ONE_MINUS_CONSTANT_ALPHA};function mt(C,ct,at,Lt,Tt,ce,St,le,Ie,se){if(C===hs){d===!0&&(pt(e.BLEND),d=!1);return}if(d===!1&&(vt(e.BLEND),d=!0),C!==Gh){if(C!==E||se!==O){if((y!==Vs||T!==Vs)&&(e.blendEquation(e.FUNC_ADD),y=Vs,T=Vs),se)switch(C){case Ur:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case od:e.blendFunc(e.ONE,e.ONE);break;case ad:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case cd:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Ur:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case od:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case ad:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case cd:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}A=null,P=null,w=null,$=null,x.set(0,0,0),S=0,E=C,O=se}return}Tt=Tt||ct,ce=ce||at,St=St||Lt,(ct!==y||Tt!==T)&&(e.blendEquationSeparate(ft[ct],ft[Tt]),y=ct,T=Tt),(at!==A||Lt!==P||ce!==w||St!==$)&&(e.blendFuncSeparate(Ct[at],Ct[Lt],Ct[ce],Ct[St]),A=at,P=Lt,w=ce,$=St),(le.equals(x)===!1||Ie!==S)&&(e.blendColor(le.r,le.g,le.b,Ie),x.copy(le),S=Ie),E=C,O=!1}function ae(C,ct){C.side===mn?pt(e.CULL_FACE):vt(e.CULL_FACE);let at=C.side===ln;ct&&(at=!at),Ft(at),C.blending===Ur&&C.transparent===!1?mt(hs):mt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),c.setFunc(C.depthFunc),c.setTest(C.depthTest),c.setMask(C.depthWrite),a.setMask(C.colorWrite);let Lt=C.stencilWrite;l.setTest(Lt),Lt&&(l.setMask(C.stencilWriteMask),l.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),l.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),k(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?vt(e.SAMPLE_ALPHA_TO_COVERAGE):pt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(C){j!==C&&(C?e.frontFace(e.CW):e.frontFace(e.CCW),j=C)}function b(C){C!==G1?(vt(e.CULL_FACE),C!==W&&(C===rd?e.cullFace(e.BACK):C===W1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):pt(e.CULL_FACE),W=C}function v(C){C!==R&&(X&&e.lineWidth(C),R=C)}function k(C,ct,at){C?(vt(e.POLYGON_OFFSET_FILL),(L!==ct||U!==at)&&(e.polygonOffset(ct,at),L=ct,U=at)):pt(e.POLYGON_OFFSET_FILL)}function tt(C){C?vt(e.SCISSOR_TEST):pt(e.SCISSOR_TEST)}function Q(C){C===void 0&&(C=e.TEXTURE0+G-1),Y!==C&&(e.activeTexture(C),Y=C)}function et(C,ct,at){at===void 0&&(Y===null?at=e.TEXTURE0+G-1:at=Y);let Lt=st[at];Lt===void 0&&(Lt={type:void 0,texture:void 0},st[at]=Lt),(Lt.type!==C||Lt.texture!==ct)&&(Y!==at&&(e.activeTexture(at),Y=at),e.bindTexture(C,ct||ht[C]),Lt.type=C,Lt.texture=ct)}function Mt(){let C=st[Y];C!==void 0&&C.type!==void 0&&(e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function lt(){try{e.compressedTexImage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function gt(){try{e.compressedTexImage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Pt(){try{e.texSubImage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ot(){try{e.texSubImage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function K(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ie(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Dt(){try{e.texStorage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Bt(){try{e.texStorage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function wt(){try{e.texImage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function _t(){try{e.texImage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function kt(C){Z.equals(C)===!1&&(e.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function Kt(C){nt.equals(C)===!1&&(e.viewport(C.x,C.y,C.z,C.w),nt.copy(C))}function ge(C,ct){let at=u.get(ct);at===void 0&&(at=new WeakMap,u.set(ct,at));let Lt=at.get(C);Lt===void 0&&(Lt=e.getUniformBlockIndex(ct,C.name),at.set(C,Lt))}function Gt(C,ct){let Lt=u.get(ct).get(C);h.get(ct)!==Lt&&(e.uniformBlockBinding(ct,Lt,C.__bindingPointIndex),h.set(ct,Lt))}function rt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),i===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},Y=null,st={},m={},g=new WeakMap,_=[],p=null,d=!1,E=null,y=null,A=null,P=null,T=null,w=null,$=null,x=new re(0,0,0),S=0,O=!1,j=null,W=null,R=null,L=null,U=null,Z.set(0,0,e.canvas.width,e.canvas.height),nt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:vt,disable:pt,bindFramebuffer:Rt,drawBuffers:I,useProgram:Ht,setBlending:mt,setMaterial:ae,setFlipSided:Ft,setCullFace:b,setLineWidth:v,setPolygonOffset:k,setScissorTest:tt,activeTexture:Q,bindTexture:et,unbindTexture:Mt,compressedTexImage2D:lt,compressedTexImage3D:gt,texImage2D:wt,texImage3D:_t,updateUBOMapping:ge,uniformBlockBinding:Gt,texStorage2D:Dt,texStorage3D:Bt,texSubImage2D:Pt,texSubImage3D:Ot,compressedTexSubImage2D:K,compressedTexSubImage3D:ie,scissor:kt,viewport:Kt,reset:rt}}function C3(e,t,n,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,v){return m?new OffscreenCanvas(b,v):Po("canvas")}function _(b,v,k,tt){let Q=1;if((b.width>tt||b.height>tt)&&(Q=tt/Math.max(b.width,b.height)),Q<1||v===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let et=v?mh:Math.floor,Mt=et(Q*b.width),lt=et(Q*b.height);u===void 0&&(u=g(Mt,lt));let gt=k?g(Mt,lt):u;return gt.width=Mt,gt.height=lt,gt.getContext("2d").drawImage(b,0,0,Mt,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+Mt+"x"+lt+")."),gt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function p(b){return Gd(b.width)&&Gd(b.height)}function d(b){return a?!1:b.wrapS!==ci||b.wrapT!==ci||b.minFilter!==Ye&&b.minFilter!==tn}function E(b,v){return b.generateMipmaps&&v&&b.minFilter!==Ye&&b.minFilter!==tn}function y(b){e.generateMipmap(b)}function A(b,v,k,tt,Q=!1){if(a===!1)return v;if(b!==null){if(e[b]!==void 0)return e[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let et=v;if(v===e.RED&&(k===e.FLOAT&&(et=e.R32F),k===e.HALF_FLOAT&&(et=e.R16F),k===e.UNSIGNED_BYTE&&(et=e.R8)),v===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(et=e.R8UI),k===e.UNSIGNED_SHORT&&(et=e.R16UI),k===e.UNSIGNED_INT&&(et=e.R32UI),k===e.BYTE&&(et=e.R8I),k===e.SHORT&&(et=e.R16I),k===e.INT&&(et=e.R32I)),v===e.RG&&(k===e.FLOAT&&(et=e.RG32F),k===e.HALF_FLOAT&&(et=e.RG16F),k===e.UNSIGNED_BYTE&&(et=e.RG8)),v===e.RGBA){let Mt=Q?Za:he.getTransfer(tt);k===e.FLOAT&&(et=e.RGBA32F),k===e.HALF_FLOAT&&(et=e.RGBA16F),k===e.UNSIGNED_BYTE&&(et=Mt===_e?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT_4_4_4_4&&(et=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(et=e.RGB5_A1)}return(et===e.R16F||et===e.R32F||et===e.RG16F||et===e.RG32F||et===e.RGBA16F||et===e.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function P(b,v,k){return E(b,k)===!0||b.isFramebufferTexture&&b.minFilter!==Ye&&b.minFilter!==tn?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function T(b){return b===Ye||b===ud||b===Ll?e.NEAREST:e.LINEAR}function w(b){let v=b.target;v.removeEventListener("dispose",w),x(v),v.isVideoTexture&&h.delete(v)}function $(b){let v=b.target;v.removeEventListener("dispose",$),O(v)}function x(b){let v=i.get(b);if(v.__webglInit===void 0)return;let k=b.source,tt=f.get(k);if(tt){let Q=tt[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(b),Object.keys(tt).length===0&&f.delete(k)}i.remove(b)}function S(b){let v=i.get(b);e.deleteTexture(v.__webglTexture);let k=b.source,tt=f.get(k);delete tt[v.__cacheKey],o.memory.textures--}function O(b){let v=b.texture,k=i.get(b),tt=i.get(v);if(tt.__webglTexture!==void 0&&(e.deleteTexture(tt.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(k.__webglFramebuffer[Q]))for(let et=0;et<k.__webglFramebuffer[Q].length;et++)e.deleteFramebuffer(k.__webglFramebuffer[Q][et]);else e.deleteFramebuffer(k.__webglFramebuffer[Q]);k.__webglDepthbuffer&&e.deleteRenderbuffer(k.__webglDepthbuffer[Q])}else{if(Array.isArray(k.__webglFramebuffer))for(let Q=0;Q<k.__webglFramebuffer.length;Q++)e.deleteFramebuffer(k.__webglFramebuffer[Q]);else e.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&e.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&e.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let Q=0;Q<k.__webglColorRenderbuffer.length;Q++)k.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(k.__webglColorRenderbuffer[Q]);k.__webglDepthRenderbuffer&&e.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let Q=0,et=v.length;Q<et;Q++){let Mt=i.get(v[Q]);Mt.__webglTexture&&(e.deleteTexture(Mt.__webglTexture),o.memory.textures--),i.remove(v[Q])}i.remove(v),i.remove(b)}let j=0;function W(){j=0}function R(){let b=j;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),j+=1,b}function L(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function U(b,v){let k=i.get(b);if(b.isVideoTexture&&ae(b),b.isRenderTargetTexture===!1&&b.version>0&&k.__version!==b.version){let tt=b.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,b,v);return}}n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+v)}function G(b,v){let k=i.get(b);if(b.version>0&&k.__version!==b.version){Z(k,b,v);return}n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+v)}function X(b,v){let k=i.get(b);if(b.version>0&&k.__version!==b.version){Z(k,b,v);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+v)}function z(b,v){let k=i.get(b);if(b.version>0&&k.__version!==b.version){nt(k,b,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+v)}let J={[uh]:e.REPEAT,[ci]:e.CLAMP_TO_EDGE,[fh]:e.MIRRORED_REPEAT},Y={[Ye]:e.NEAREST,[ud]:e.NEAREST_MIPMAP_NEAREST,[Ll]:e.NEAREST_MIPMAP_LINEAR,[tn]:e.LINEAR,[M_]:e.LINEAR_MIPMAP_NEAREST,[ps]:e.LINEAR_MIPMAP_LINEAR},st={[U_]:e.NEVER,[z_]:e.ALWAYS,[N_]:e.LESS,[kp]:e.LEQUAL,[F_]:e.EQUAL,[k_]:e.GEQUAL,[O_]:e.GREATER,[B_]:e.NOTEQUAL};function B(b,v,k){if(k?(e.texParameteri(b,e.TEXTURE_WRAP_S,J[v.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,J[v.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,J[v.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,Y[v.magFilter]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,Y[v.minFilter])):(e.texParameteri(b,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(b,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(v.wrapS!==ci||v.wrapT!==ci)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(b,e.TEXTURE_MAG_FILTER,T(v.magFilter)),e.texParameteri(b,e.TEXTURE_MIN_FILTER,T(v.minFilter)),v.minFilter!==Ye&&v.minFilter!==tn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,st[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let tt=t.get("EXT_texture_filter_anisotropic");if(v.magFilter===Ye||v.minFilter!==Ll&&v.minFilter!==ps||v.type===yi&&t.has("OES_texture_float_linear")===!1||a===!1&&v.type===Co&&t.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||i.get(v).__currentAnisotropy)&&(e.texParameterf(b,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy)}}function F(b,v){let k=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",w));let tt=v.source,Q=f.get(tt);Q===void 0&&(Q={},f.set(tt,Q));let et=L(v);if(et!==b.__cacheKey){Q[et]===void 0&&(Q[et]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[et].usedTimes++;let Mt=Q[b.__cacheKey];Mt!==void 0&&(Q[b.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(v)),b.__cacheKey=et,b.__webglTexture=Q[et].texture}return k}function Z(b,v,k){let tt=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(tt=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(tt=e.TEXTURE_3D);let Q=F(b,v),et=v.source;n.bindTexture(tt,b.__webglTexture,e.TEXTURE0+k);let Mt=i.get(et);if(et.version!==Mt.__version||Q===!0){n.activeTexture(e.TEXTURE0+k);let lt=he.getPrimaries(he.workingColorSpace),gt=v.colorSpace===Pe?null:he.getPrimaries(v.colorSpace),Pt=v.colorSpace===Pe||lt===gt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Ot=d(v)&&p(v.image)===!1,K=_(v.image,Ot,!1,s.maxTextureSize);K=Ft(v,K);let ie=p(K)||a,Dt=r.convert(v.format,v.colorSpace),Bt=r.convert(v.type),wt=A(v.internalFormat,Dt,Bt,v.colorSpace,v.isVideoTexture);B(tt,v,ie);let _t,kt=v.mipmaps,Kt=a&&v.isVideoTexture!==!0&&wt!==Op,ge=Mt.__version===void 0||Q===!0,Gt=P(v,K,ie);if(v.isDepthTexture)wt=e.DEPTH_COMPONENT,a?v.type===yi?wt=e.DEPTH_COMPONENT32F:v.type===ls?wt=e.DEPTH_COMPONENT24:v.type===Ws?wt=e.DEPTH24_STENCIL8:wt=e.DEPTH_COMPONENT16:v.type===yi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===Xs&&wt===e.DEPTH_COMPONENT&&v.type!==Wh&&v.type!==ls&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=ls,Bt=r.convert(v.type)),v.format===zr&&wt===e.DEPTH_COMPONENT&&(wt=e.DEPTH_STENCIL,v.type!==Ws&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=Ws,Bt=r.convert(v.type))),ge&&(Kt?n.texStorage2D(e.TEXTURE_2D,1,wt,K.width,K.height):n.texImage2D(e.TEXTURE_2D,0,wt,K.width,K.height,0,Dt,Bt,null));else if(v.isDataTexture)if(kt.length>0&&ie){Kt&&ge&&n.texStorage2D(e.TEXTURE_2D,Gt,wt,kt[0].width,kt[0].height);for(let rt=0,C=kt.length;rt<C;rt++)_t=kt[rt],Kt?n.texSubImage2D(e.TEXTURE_2D,rt,0,0,_t.width,_t.height,Dt,Bt,_t.data):n.texImage2D(e.TEXTURE_2D,rt,wt,_t.width,_t.height,0,Dt,Bt,_t.data);v.generateMipmaps=!1}else Kt?(ge&&n.texStorage2D(e.TEXTURE_2D,Gt,wt,K.width,K.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,K.width,K.height,Dt,Bt,K.data)):n.texImage2D(e.TEXTURE_2D,0,wt,K.width,K.height,0,Dt,Bt,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Kt&&ge&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Gt,wt,kt[0].width,kt[0].height,K.depth);for(let rt=0,C=kt.length;rt<C;rt++)_t=kt[rt],v.format!==On?Dt!==null?Kt?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,_t.width,_t.height,K.depth,Dt,_t.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,rt,wt,_t.width,_t.height,K.depth,0,_t.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?n.texSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,_t.width,_t.height,K.depth,Dt,Bt,_t.data):n.texImage3D(e.TEXTURE_2D_ARRAY,rt,wt,_t.width,_t.height,K.depth,0,Dt,Bt,_t.data)}else{Kt&&ge&&n.texStorage2D(e.TEXTURE_2D,Gt,wt,kt[0].width,kt[0].height);for(let rt=0,C=kt.length;rt<C;rt++)_t=kt[rt],v.format!==On?Dt!==null?Kt?n.compressedTexSubImage2D(e.TEXTURE_2D,rt,0,0,_t.width,_t.height,Dt,_t.data):n.compressedTexImage2D(e.TEXTURE_2D,rt,wt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?n.texSubImage2D(e.TEXTURE_2D,rt,0,0,_t.width,_t.height,Dt,Bt,_t.data):n.texImage2D(e.TEXTURE_2D,rt,wt,_t.width,_t.height,0,Dt,Bt,_t.data)}else if(v.isDataArrayTexture)Kt?(ge&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Gt,wt,K.width,K.height,K.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Dt,Bt,K.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,wt,K.width,K.height,K.depth,0,Dt,Bt,K.data);else if(v.isData3DTexture)Kt?(ge&&n.texStorage3D(e.TEXTURE_3D,Gt,wt,K.width,K.height,K.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Dt,Bt,K.data)):n.texImage3D(e.TEXTURE_3D,0,wt,K.width,K.height,K.depth,0,Dt,Bt,K.data);else if(v.isFramebufferTexture){if(ge)if(Kt)n.texStorage2D(e.TEXTURE_2D,Gt,wt,K.width,K.height);else{let rt=K.width,C=K.height;for(let ct=0;ct<Gt;ct++)n.texImage2D(e.TEXTURE_2D,ct,wt,rt,C,0,Dt,Bt,null),rt>>=1,C>>=1}}else if(kt.length>0&&ie){Kt&&ge&&n.texStorage2D(e.TEXTURE_2D,Gt,wt,kt[0].width,kt[0].height);for(let rt=0,C=kt.length;rt<C;rt++)_t=kt[rt],Kt?n.texSubImage2D(e.TEXTURE_2D,rt,0,0,Dt,Bt,_t):n.texImage2D(e.TEXTURE_2D,rt,wt,Dt,Bt,_t);v.generateMipmaps=!1}else Kt?(ge&&n.texStorage2D(e.TEXTURE_2D,Gt,wt,K.width,K.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,Dt,Bt,K)):n.texImage2D(e.TEXTURE_2D,0,wt,Dt,Bt,K);E(v,ie)&&y(tt),Mt.__version=et.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function nt(b,v,k){if(v.image.length!==6)return;let tt=F(b,v),Q=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+k);let et=i.get(Q);if(Q.version!==et.__version||tt===!0){n.activeTexture(e.TEXTURE0+k);let Mt=he.getPrimaries(he.workingColorSpace),lt=v.colorSpace===Pe?null:he.getPrimaries(v.colorSpace),gt=v.colorSpace===Pe||Mt===lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Pt=v.isCompressedTexture||v.image[0].isCompressedTexture,Ot=v.image[0]&&v.image[0].isDataTexture,K=[];for(let rt=0;rt<6;rt++)!Pt&&!Ot?K[rt]=_(v.image[rt],!1,!0,s.maxCubemapSize):K[rt]=Ot?v.image[rt].image:v.image[rt],K[rt]=Ft(v,K[rt]);let ie=K[0],Dt=p(ie)||a,Bt=r.convert(v.format,v.colorSpace),wt=r.convert(v.type),_t=A(v.internalFormat,Bt,wt,v.colorSpace),kt=a&&v.isVideoTexture!==!0,Kt=et.__version===void 0||tt===!0,ge=P(v,ie,Dt);B(e.TEXTURE_CUBE_MAP,v,Dt);let Gt;if(Pt){kt&&Kt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,ge,_t,ie.width,ie.height);for(let rt=0;rt<6;rt++){Gt=K[rt].mipmaps;for(let C=0;C<Gt.length;C++){let ct=Gt[C];v.format!==On?Bt!==null?kt?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C,0,0,ct.width,ct.height,Bt,ct.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C,_t,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C,0,0,ct.width,ct.height,Bt,wt,ct.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C,_t,ct.width,ct.height,0,Bt,wt,ct.data)}}}else{Gt=v.mipmaps,kt&&Kt&&(Gt.length>0&&ge++,n.texStorage2D(e.TEXTURE_CUBE_MAP,ge,_t,K[0].width,K[0].height));for(let rt=0;rt<6;rt++)if(Ot){kt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,K[rt].width,K[rt].height,Bt,wt,K[rt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,_t,K[rt].width,K[rt].height,0,Bt,wt,K[rt].data);for(let C=0;C<Gt.length;C++){let at=Gt[C].image[rt].image;kt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C+1,0,0,at.width,at.height,Bt,wt,at.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C+1,_t,at.width,at.height,0,Bt,wt,at.data)}}else{kt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Bt,wt,K[rt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,_t,Bt,wt,K[rt]);for(let C=0;C<Gt.length;C++){let ct=Gt[C];kt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C+1,0,0,Bt,wt,ct.image[rt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C+1,_t,Bt,wt,ct.image[rt])}}}E(v,Dt)&&y(e.TEXTURE_CUBE_MAP),et.__version=Q.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function it(b,v,k,tt,Q,et){let Mt=r.convert(k.format,k.colorSpace),lt=r.convert(k.type),gt=A(k.internalFormat,Mt,lt,k.colorSpace);if(!i.get(v).__hasExternalTextures){let Ot=Math.max(1,v.width>>et),K=Math.max(1,v.height>>et);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?n.texImage3D(Q,et,gt,Ot,K,v.depth,0,Mt,lt,null):n.texImage2D(Q,et,gt,Ot,K,0,Mt,lt,null)}n.bindFramebuffer(e.FRAMEBUFFER,b),mt(v)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,tt,Q,i.get(k).__webglTexture,0,Ct(v)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,tt,Q,i.get(k).__webglTexture,et),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ht(b,v,k){if(e.bindRenderbuffer(e.RENDERBUFFER,b),v.depthBuffer&&!v.stencilBuffer){let tt=a===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(k||mt(v)){let Q=v.depthTexture;Q&&Q.isDepthTexture&&(Q.type===yi?tt=e.DEPTH_COMPONENT32F:Q.type===ls&&(tt=e.DEPTH_COMPONENT24));let et=Ct(v);mt(v)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et,tt,v.width,v.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,et,tt,v.width,v.height)}else e.renderbufferStorage(e.RENDERBUFFER,tt,v.width,v.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,b)}else if(v.depthBuffer&&v.stencilBuffer){let tt=Ct(v);k&&mt(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt,e.DEPTH24_STENCIL8,v.width,v.height):mt(v)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt,e.DEPTH24_STENCIL8,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,b)}else{let tt=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let Q=0;Q<tt.length;Q++){let et=tt[Q],Mt=r.convert(et.format,et.colorSpace),lt=r.convert(et.type),gt=A(et.internalFormat,Mt,lt,et.colorSpace),Pt=Ct(v);k&&mt(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pt,gt,v.width,v.height):mt(v)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pt,gt,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,gt,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function vt(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),U(v.depthTexture,0);let tt=i.get(v.depthTexture).__webglTexture,Q=Ct(v);if(v.depthTexture.format===Xs)mt(v)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,tt,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,tt,0);else if(v.depthTexture.format===zr)mt(v)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,tt,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function pt(b){let v=i.get(b),k=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");vt(v.__webglFramebuffer,b)}else if(k){v.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[tt]),v.__webglDepthbuffer[tt]=e.createRenderbuffer(),ht(v.__webglDepthbuffer[tt],b,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=e.createRenderbuffer(),ht(v.__webglDepthbuffer,b,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Rt(b,v,k){let tt=i.get(b);v!==void 0&&it(tt.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&pt(b)}function I(b){let v=b.texture,k=i.get(b),tt=i.get(v);b.addEventListener("dispose",$),b.isWebGLMultipleRenderTargets!==!0&&(tt.__webglTexture===void 0&&(tt.__webglTexture=e.createTexture()),tt.__version=v.version,o.memory.textures++);let Q=b.isWebGLCubeRenderTarget===!0,et=b.isWebGLMultipleRenderTargets===!0,Mt=p(b)||a;if(Q){k.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(a&&v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[lt]=[];for(let gt=0;gt<v.mipmaps.length;gt++)k.__webglFramebuffer[lt][gt]=e.createFramebuffer()}else k.__webglFramebuffer[lt]=e.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let lt=0;lt<v.mipmaps.length;lt++)k.__webglFramebuffer[lt]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(et)if(s.drawBuffers){let lt=b.texture;for(let gt=0,Pt=lt.length;gt<Pt;gt++){let Ot=i.get(lt[gt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&mt(b)===!1){let lt=et?v:[v];k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let gt=0;gt<lt.length;gt++){let Pt=lt[gt];k.__webglColorRenderbuffer[gt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[gt]);let Ot=r.convert(Pt.format,Pt.colorSpace),K=r.convert(Pt.type),ie=A(Pt.internalFormat,Ot,K,Pt.colorSpace,b.isXRRenderTarget===!0),Dt=Ct(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,Dt,ie,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+gt,e.RENDERBUFFER,k.__webglColorRenderbuffer[gt])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),ht(k.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Q){n.bindTexture(e.TEXTURE_CUBE_MAP,tt.__webglTexture),B(e.TEXTURE_CUBE_MAP,v,Mt);for(let lt=0;lt<6;lt++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let gt=0;gt<v.mipmaps.length;gt++)it(k.__webglFramebuffer[lt][gt],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,gt);else it(k.__webglFramebuffer[lt],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);E(v,Mt)&&y(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(et){let lt=b.texture;for(let gt=0,Pt=lt.length;gt<Pt;gt++){let Ot=lt[gt],K=i.get(Ot);n.bindTexture(e.TEXTURE_2D,K.__webglTexture),B(e.TEXTURE_2D,Ot,Mt),it(k.__webglFramebuffer,b,Ot,e.COLOR_ATTACHMENT0+gt,e.TEXTURE_2D,0),E(Ot,Mt)&&y(e.TEXTURE_2D)}n.unbindTexture()}else{let lt=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?lt=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(lt,tt.__webglTexture),B(lt,v,Mt),a&&v.mipmaps&&v.mipmaps.length>0)for(let gt=0;gt<v.mipmaps.length;gt++)it(k.__webglFramebuffer[gt],b,v,e.COLOR_ATTACHMENT0,lt,gt);else it(k.__webglFramebuffer,b,v,e.COLOR_ATTACHMENT0,lt,0);E(v,Mt)&&y(lt),n.unbindTexture()}b.depthBuffer&&pt(b)}function Ht(b){let v=p(b)||a,k=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let tt=0,Q=k.length;tt<Q;tt++){let et=k[tt];if(E(et,v)){let Mt=b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,lt=i.get(et).__webglTexture;n.bindTexture(Mt,lt),y(Mt),n.unbindTexture()}}}function ft(b){if(a&&b.samples>0&&mt(b)===!1){let v=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],k=b.width,tt=b.height,Q=e.COLOR_BUFFER_BIT,et=[],Mt=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=i.get(b),gt=b.isWebGLMultipleRenderTargets===!0;if(gt)for(let Pt=0;Pt<v.length;Pt++)n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let Pt=0;Pt<v.length;Pt++){et.push(e.COLOR_ATTACHMENT0+Pt),b.depthBuffer&&et.push(Mt);let Ot=lt.__ignoreDepthValues!==void 0?lt.__ignoreDepthValues:!1;if(Ot===!1&&(b.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),gt&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,lt.__webglColorRenderbuffer[Pt]),Ot===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[Mt]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[Mt])),gt){let K=i.get(v[Pt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,K,0)}e.blitFramebuffer(0,0,k,tt,0,0,k,tt,Q,e.NEAREST),l&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),gt)for(let Pt=0;Pt<v.length;Pt++){n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pt,e.RENDERBUFFER,lt.__webglColorRenderbuffer[Pt]);let Ot=i.get(v[Pt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pt,e.TEXTURE_2D,Ot,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}}function Ct(b){return Math.min(s.maxSamples,b.samples)}function mt(b){let v=i.get(b);return a&&b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ae(b){let v=o.render.frame;h.get(b)!==v&&(h.set(b,v),b.update())}function Ft(b,v){let k=b.colorSpace,tt=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===dh||k!==li&&k!==Pe&&(he.getTransfer(k)===_e?a===!1?t.has("EXT_sRGB")===!0&&tt===On?(b.format=dh,b.minFilter=tn,b.generateMipmaps=!1):v=Ka.sRGBToLinear(v):(tt!==On||Q!==fs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}this.allocateTextureUnit=R,this.resetTextureUnits=W,this.setTexture2D=U,this.setTexture2DArray=G,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=Rt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=mt}function P3(e,t,n){let i=n.isWebGL2;function s(r,o=Pe){let a,c=he.getTransfer(o);if(r===fs)return e.UNSIGNED_BYTE;if(r===Ip)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Dp)return e.UNSIGNED_SHORT_5_5_5_1;if(r===b_)return e.BYTE;if(r===S_)return e.SHORT;if(r===Wh)return e.UNSIGNED_SHORT;if(r===Lp)return e.INT;if(r===ls)return e.UNSIGNED_INT;if(r===yi)return e.FLOAT;if(r===Co)return i?e.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===E_)return e.ALPHA;if(r===On)return e.RGBA;if(r===w_)return e.LUMINANCE;if(r===A_)return e.LUMINANCE_ALPHA;if(r===Xs)return e.DEPTH_COMPONENT;if(r===zr)return e.DEPTH_STENCIL;if(r===dh)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===T_)return e.RED;if(r===Up)return e.RED_INTEGER;if(r===R_)return e.RG;if(r===Np)return e.RG_INTEGER;if(r===Fp)return e.RGBA_INTEGER;if(r===Il||r===Dl||r===Ul||r===Nl)if(c===_e)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Il)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Dl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ul)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Nl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Il)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Dl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ul)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Nl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===fd||r===dd||r===pd||r===md)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===fd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===dd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===md)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Op)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===gd||r===_d)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===gd)return c===_e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===_d)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===vd||r===xd||r===yd||r===Md||r===bd||r===Sd||r===Ed||r===wd||r===Ad||r===Td||r===Rd||r===Cd||r===Pd||r===Ld)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===vd)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xd)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yd)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Md)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===bd)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Sd)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ed)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wd)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ad)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Td)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Rd)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cd)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Pd)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ld)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Fl||r===Id||r===Dd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Fl)return c===_e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Id)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Dd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===C_||r===Ud||r===Nd||r===Fd)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Fl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ud)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Nd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Fd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ws?i?e.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):e[r]!==void 0?e[r]:null}return{convert:s}}var Ph=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Dr=class extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},L3={type:"move"},Ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=n.getJointPose(_,i),d=this._getHandJoint(l,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L3)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Dr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},Lh=class extends ms{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,g=null,_=n.getContextAttributes(),p=null,d=null,E=[],y=[],A=new $t,P=null,T=new Fn;T.layers.enable(1),T.viewport=new jt;let w=new Fn;w.layers.enable(2),w.viewport=new jt;let $=[T,w],x=new Ph;x.layers.enable(1),x.layers.enable(2);let S=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let F=E[B];return F===void 0&&(F=new Ro,E[B]=F),F.getTargetRaySpace()},this.getControllerGrip=function(B){let F=E[B];return F===void 0&&(F=new Ro,E[B]=F),F.getGripSpace()},this.getHand=function(B){let F=E[B];return F===void 0&&(F=new Ro,E[B]=F),F.getHandSpace()};function j(B){let F=y.indexOf(B.inputSource);if(F===-1)return;let Z=E[F];Z!==void 0&&(Z.update(B.inputSource,B.frame,l||o),Z.dispatchEvent({type:B.type,data:B.inputSource}))}function W(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",R);for(let B=0;B<E.length;B++){let F=y[B];F!==null&&(y[B]=null,E[B].disconnect(F))}S=null,O=null,t.setRenderTarget(p),m=null,f=null,u=null,s=null,d=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",W),s.addEventListener("inputsourceschange",R),_.xrCompatible!==!0&&await n.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let F={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,n,F),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new $i(m.framebufferWidth,m.framebufferHeight,{format:On,type:fs,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let F=null,Z=null,nt=null;_.depth&&(nt=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,F=_.stencil?zr:Xs,Z=_.stencil?Ws:ls);let it={colorFormat:n.RGBA8,depthFormat:nt,scaleFactor:r};u=new XRWebGLBinding(s,n),f=u.createProjectionLayer(it),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new $i(f.textureWidth,f.textureHeight,{format:On,type:fs,depthTexture:new lc(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let ht=t.properties.get(d);ht.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function R(B){for(let F=0;F<B.removed.length;F++){let Z=B.removed[F],nt=y.indexOf(Z);nt>=0&&(y[nt]=null,E[nt].disconnect(Z))}for(let F=0;F<B.added.length;F++){let Z=B.added[F],nt=y.indexOf(Z);if(nt===-1){for(let ht=0;ht<E.length;ht++)if(ht>=y.length){y.push(Z),nt=ht;break}else if(y[ht]===null){y[ht]=Z,nt=ht;break}if(nt===-1)break}let it=E[nt];it&&it.connect(Z)}}let L=new N,U=new N;function G(B,F,Z){L.setFromMatrixPosition(F.matrixWorld),U.setFromMatrixPosition(Z.matrixWorld);let nt=L.distanceTo(U),it=F.projectionMatrix.elements,ht=Z.projectionMatrix.elements,vt=it[14]/(it[10]-1),pt=it[14]/(it[10]+1),Rt=(it[9]+1)/it[5],I=(it[9]-1)/it[5],Ht=(it[8]-1)/it[0],ft=(ht[8]+1)/ht[0],Ct=vt*Ht,mt=vt*ft,ae=nt/(-Ht+ft),Ft=ae*-Ht;F.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ft),B.translateZ(ae),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();let b=vt+ae,v=pt+ae,k=Ct-Ft,tt=mt+(nt-Ft),Q=Rt*pt/v*b,et=I*pt/v*b;B.projectionMatrix.makePerspective(k,tt,Q,et,b,v),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function X(B,F){F===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(F.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;x.near=w.near=T.near=B.near,x.far=w.far=T.far=B.far,(S!==x.near||O!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),S=x.near,O=x.far);let F=B.parent,Z=x.cameras;X(x,F);for(let nt=0;nt<Z.length;nt++)X(Z[nt],F);Z.length===2?G(x,T,w):x.projectionMatrix.copy(T.projectionMatrix),z(B,x,F)};function z(B,F,Z){Z===null?B.matrix.copy(F.matrixWorld):(B.matrix.copy(Z.matrixWorld),B.matrix.invert(),B.matrix.multiply(F.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(F.projectionMatrix),B.projectionMatrixInverse.copy(F.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ph*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)};let J=null;function Y(B,F){if(h=F.getViewerPose(l||o),g=F,h!==null){let Z=h.views;m!==null&&(t.setRenderTargetFramebuffer(d,m.framebuffer),t.setRenderTarget(d));let nt=!1;Z.length!==x.cameras.length&&(x.cameras.length=0,nt=!0);for(let it=0;it<Z.length;it++){let ht=Z[it],vt=null;if(m!==null)vt=m.getViewport(ht);else{let Rt=u.getViewSubImage(f,ht);vt=Rt.viewport,it===0&&(t.setRenderTargetTextures(d,Rt.colorTexture,f.ignoreDepthValues?void 0:Rt.depthStencilTexture),t.setRenderTarget(d))}let pt=$[it];pt===void 0&&(pt=new Fn,pt.layers.enable(it),pt.viewport=new jt,$[it]=pt),pt.matrix.fromArray(ht.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(ht.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(vt.x,vt.y,vt.width,vt.height),it===0&&(x.matrix.copy(pt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),nt===!0&&x.cameras.push(pt)}}for(let Z=0;Z<E.length;Z++){let nt=y[Z],it=E[Z];nt!==null&&it!==void 0&&it.update(nt,F,l||o)}J&&J(B,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),g=null}let st=new Gp;st.setAnimationLoop(Y),this.setAnimationLoop=function(B){J=B},this.dispose=function(){}}};function I3(e,t){function n(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Vp(e)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,E,y,A){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,A)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,E,y):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,n(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,n(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===ln&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,n(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===ln&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,n(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,n(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let E=t.get(d).envMap;if(E&&(p.envMap.value=E,p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap){p.lightMap.value=d.lightMap;let y=e._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=d.lightMapIntensity*y,n(d.lightMap,p.lightMapTransform)}d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,n(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,E,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*E,p.scale.value=y*.5,d.map&&(p.map.value=d.map,n(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,n(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,p.roughnessMapTransform)),t.get(d).envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,E){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&p.clearcoatNormalScale.value.negate())),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){let E=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function D3(e,t,n,i){let s={},r={},o=[],a=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,y){let A=y.program;i.uniformBlockBinding(E,A)}function l(E,y){let A=s[E.id];A===void 0&&(g(E),A=h(E),s[E.id]=A,E.addEventListener("dispose",p));let P=y.program;i.updateUBOMapping(E,P);let T=t.render.frame;r[E.id]!==T&&(f(E),r[E.id]=T)}function h(E){let y=u();E.__bindingPointIndex=y;let A=e.createBuffer(),P=E.__size,T=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,P,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,A),A}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let y=s[E.id],A=E.uniforms,P=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let T=0,w=A.length;T<w;T++){let $=Array.isArray(A[T])?A[T]:[A[T]];for(let x=0,S=$.length;x<S;x++){let O=$[x];if(m(O,T,x,P)===!0){let j=O.__offset,W=Array.isArray(O.value)?O.value:[O.value],R=0;for(let L=0;L<W.length;L++){let U=W[L],G=_(U);typeof U=="number"||typeof U=="boolean"?(O.__data[0]=U,e.bufferSubData(e.UNIFORM_BUFFER,j+R,O.__data)):U.isMatrix3?(O.__data[0]=U.elements[0],O.__data[1]=U.elements[1],O.__data[2]=U.elements[2],O.__data[3]=0,O.__data[4]=U.elements[3],O.__data[5]=U.elements[4],O.__data[6]=U.elements[5],O.__data[7]=0,O.__data[8]=U.elements[6],O.__data[9]=U.elements[7],O.__data[10]=U.elements[8],O.__data[11]=0):(U.toArray(O.__data,R),R+=G.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,j,O.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(E,y,A,P){let T=E.value,w=y+"_"+A;if(P[w]===void 0)return typeof T=="number"||typeof T=="boolean"?P[w]=T:P[w]=T.clone(),!0;{let $=P[w];if(typeof T=="number"||typeof T=="boolean"){if($!==T)return P[w]=T,!0}else if($.equals(T)===!1)return $.copy(T),!0}return!1}function g(E){let y=E.uniforms,A=0,P=16;for(let w=0,$=y.length;w<$;w++){let x=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,O=x.length;S<O;S++){let j=x[S],W=Array.isArray(j.value)?j.value:[j.value];for(let R=0,L=W.length;R<L;R++){let U=W[R],G=_(U),X=A%P;X!==0&&P-X<G.boundary&&(A+=P-X),j.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=A,A+=G.storage}}}let T=A%P;return T>0&&(A+=P-T),E.__size=A,E.__cache={},this}function _(E){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function p(E){let y=E.target;y.removeEventListener("dispose",p);let A=o.indexOf(y.__bindingPointIndex);o.splice(A,1),e.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let E in s)e.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Uo=class{constructor(t={}){let{canvas:n=V_(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let m=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,d=[],E=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this._useLegacyLights=!1,this.toneMapping=us,this.toneMappingExposure=1;let y=this,A=!1,P=0,T=0,w=null,$=-1,x=null,S=new jt,O=new jt,j=null,W=new re(0),R=0,L=n.width,U=n.height,G=1,X=null,z=null,J=new jt(0,0,L,U),Y=new jt(0,0,L,U),st=!1,B=new ac,F=!1,Z=!1,nt=null,it=new ve,ht=new $t,vt=new N,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Rt(){return w===null?G:1}let I=i;function Ht(M,D){for(let V=0;V<M.length;V++){let q=M[V],H=n.getContext(q,D);if(H!==null)return H}return null}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",rt,!1),n.addEventListener("webglcontextrestored",C,!1),n.addEventListener("webglcontextcreationerror",ct,!1),I===null){let D=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&D.shift(),I=Ht(D,M),I===null)throw Ht(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ft,Ct,mt,ae,Ft,b,v,k,tt,Q,et,Mt,lt,gt,Pt,Ot,K,ie,Dt,Bt,wt,_t,kt,Kt;function ge(){ft=new Ky(I),Ct=new qy(I,ft,t),ft.init(Ct),_t=new P3(I,ft,Ct),mt=new R3(I,ft,Ct),ae=new e2(I),Ft=new g3,b=new C3(I,ft,mt,Ft,Ct,_t,ae),v=new Zy(y),k=new jy(y),tt=new lv(I,Ct),kt=new Wy(I,ft,tt,Ct),Q=new Qy(I,tt,ae,kt),et=new r2(I,Q,tt,ae),Dt=new s2(I,Ct,b),Ot=new Yy(Ft),Mt=new m3(y,v,k,ft,Ct,kt,Ot),lt=new I3(y,Ft),gt=new v3,Pt=new E3(ft,Ct),ie=new Gy(y,v,k,mt,et,f,c),K=new T3(y,et,Ct),Kt=new D3(I,ae,Ct,mt),Bt=new Xy(I,ft,ae,Ct),wt=new t2(I,ft,ae,Ct),ae.programs=Mt.programs,y.capabilities=Ct,y.extensions=ft,y.properties=Ft,y.renderLists=gt,y.shadowMap=K,y.state=mt,y.info=ae}ge();let Gt=new Lh(y,I);this.xr=Gt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=ft.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ft.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(L,U,!1))},this.getSize=function(M){return M.set(L,U)},this.setSize=function(M,D,V=!0){if(Gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=M,U=D,n.width=Math.floor(M*G),n.height=Math.floor(D*G),V===!0&&(n.style.width=M+"px",n.style.height=D+"px"),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(L*G,U*G).floor()},this.setDrawingBufferSize=function(M,D,V){L=M,U=D,G=V,n.width=Math.floor(M*V),n.height=Math.floor(D*V),this.setViewport(0,0,M,D)},this.getCurrentViewport=function(M){return M.copy(S)},this.getViewport=function(M){return M.copy(J)},this.setViewport=function(M,D,V,q){M.isVector4?J.set(M.x,M.y,M.z,M.w):J.set(M,D,V,q),mt.viewport(S.copy(J).multiplyScalar(G).floor())},this.getScissor=function(M){return M.copy(Y)},this.setScissor=function(M,D,V,q){M.isVector4?Y.set(M.x,M.y,M.z,M.w):Y.set(M,D,V,q),mt.scissor(O.copy(Y).multiplyScalar(G).floor())},this.getScissorTest=function(){return st},this.setScissorTest=function(M){mt.setScissorTest(st=M)},this.setOpaqueSort=function(M){X=M},this.setTransparentSort=function(M){z=M},this.getClearColor=function(M){return M.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(M=!0,D=!0,V=!0){let q=0;if(M){let H=!1;if(w!==null){let ut=w.texture.format;H=ut===Fp||ut===Np||ut===Up}if(H){let ut=w.texture.type,Et=ut===fs||ut===ls||ut===Wh||ut===Ws||ut===Ip||ut===Dp,It=ie.getClearColor(),Ut=ie.getClearAlpha(),Xt=It.r,zt=It.g,Vt=It.b;Et?(m[0]=Xt,m[1]=zt,m[2]=Vt,m[3]=Ut,I.clearBufferuiv(I.COLOR,0,m)):(g[0]=Xt,g[1]=zt,g[2]=Vt,g[3]=Ut,I.clearBufferiv(I.COLOR,0,g))}else q|=I.COLOR_BUFFER_BIT}D&&(q|=I.DEPTH_BUFFER_BIT),V&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",rt,!1),n.removeEventListener("webglcontextrestored",C,!1),n.removeEventListener("webglcontextcreationerror",ct,!1),gt.dispose(),Pt.dispose(),Ft.dispose(),v.dispose(),k.dispose(),et.dispose(),kt.dispose(),Kt.dispose(),Mt.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",Ie),Gt.removeEventListener("sessionend",se),nt&&(nt.dispose(),nt=null),Oe.stop()};function rt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function C(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let M=ae.autoReset,D=K.enabled,V=K.autoUpdate,q=K.needsUpdate,H=K.type;ge(),ae.autoReset=M,K.enabled=D,K.autoUpdate=V,K.needsUpdate=q,K.type=H}function ct(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function at(M){let D=M.target;D.removeEventListener("dispose",at),Lt(D)}function Lt(M){Tt(M),Ft.remove(M)}function Tt(M){let D=Ft.get(M).programs;D!==void 0&&(D.forEach(function(V){Mt.releaseProgram(V)}),M.isShaderMaterial&&Mt.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,V,q,H,ut){D===null&&(D=pt);let Et=H.isMesh&&H.matrixWorld.determinant()<0,It=k1(M,D,V,q,H);mt.setMaterial(q,Et);let Ut=V.index,Xt=1;if(q.wireframe===!0){if(Ut=Q.getWireframeAttribute(V),Ut===void 0)return;Xt=2}let zt=V.drawRange,Vt=V.attributes.position,Be=zt.start*Xt,Dn=(zt.start+zt.count)*Xt;ut!==null&&(Be=Math.max(Be,ut.start*Xt),Dn=Math.min(Dn,(ut.start+ut.count)*Xt)),Ut!==null?(Be=Math.max(Be,0),Dn=Math.min(Dn,Ut.count)):Vt!=null&&(Be=Math.max(Be,0),Dn=Math.min(Dn,Vt.count));let Ke=Dn-Be;if(Ke<0||Ke===1/0)return;kt.setup(H,q,It,V,Ut);let zi,Ce=Bt;if(Ut!==null&&(zi=tt.get(Ut),Ce=wt,Ce.setIndex(zi)),H.isMesh)q.wireframe===!0?(mt.setLineWidth(q.wireframeLinewidth*Rt()),Ce.setMode(I.LINES)):Ce.setMode(I.TRIANGLES);else if(H.isLine){let qt=q.linewidth;qt===void 0&&(qt=1),mt.setLineWidth(qt*Rt()),H.isLineSegments?Ce.setMode(I.LINES):H.isLineLoop?Ce.setMode(I.LINE_LOOP):Ce.setMode(I.LINE_STRIP)}else H.isPoints?Ce.setMode(I.POINTS):H.isSprite&&Ce.setMode(I.TRIANGLES);if(H.isBatchedMesh)Ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)Ce.renderInstances(Be,Ke,H.count);else if(V.isInstancedBufferGeometry){let qt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Tl=Math.min(V.instanceCount,qt);Ce.renderInstances(Be,Ke,Tl)}else Ce.render(Be,Ke)};function ce(M,D,V){M.transparent===!0&&M.side===mn&&M.forceSinglePass===!1?(M.side=ln,M.needsUpdate=!0,Ma(M,D,V),M.side=ds,M.needsUpdate=!0,Ma(M,D,V),M.side=mn):Ma(M,D,V)}this.compile=function(M,D,V=null){V===null&&(V=M),p=Pt.get(V),p.init(),E.push(p),V.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),M!==V&&M.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights(y._useLegacyLights);let q=new Set;return M.traverse(function(H){let ut=H.material;if(ut)if(Array.isArray(ut))for(let Et=0;Et<ut.length;Et++){let It=ut[Et];ce(It,V,H),q.add(It)}else ce(ut,V,H),q.add(ut)}),E.pop(),p=null,q},this.compileAsync=function(M,D,V=null){let q=this.compile(M,D,V);return new Promise(H=>{function ut(){if(q.forEach(function(Et){Ft.get(Et).currentProgram.isReady()&&q.delete(Et)}),q.size===0){H(M);return}setTimeout(ut,10)}ft.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let St=null;function le(M){St&&St(M)}function Ie(){Oe.stop()}function se(){Oe.start()}let Oe=new Gp;Oe.setAnimationLoop(le),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(M){St=M,Gt.setAnimationLoop(M),M===null?Oe.stop():Oe.start()},Gt.addEventListener("sessionstart",Ie),Gt.addEventListener("sessionend",se),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(D),D=Gt.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,D,w),p=Pt.get(M,E.length),p.init(),E.push(p),it.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),B.setFromProjectionMatrix(it),Z=this.localClippingEnabled,F=Ot.init(this.clippingPlanes,Z),_=gt.get(M,d.length),_.init(),d.push(_),Ve(M,D,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(X,z),this.info.render.frame++,F===!0&&Ot.beginShadows();let V=p.state.shadowsArray;if(K.render(V,M,D),F===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(_,M),p.setupLights(y._useLegacyLights),D.isArrayCamera){let q=D.cameras;for(let H=0,ut=q.length;H<ut;H++){let Et=q[H];Us(_,M,Et,Et.viewport)}}else Us(_,M,D);w!==null&&(b.updateMultisampleRenderTarget(w),b.updateRenderTargetMipmap(w)),M.isScene===!0&&M.onAfterRender(y,M,D),kt.resetDefaultState(),$=-1,x=null,E.pop(),E.length>0?p=E[E.length-1]:p=null,d.pop(),d.length>0?_=d[d.length-1]:_=null};function Ve(M,D,V,q){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||B.intersectsSprite(M)){q&&vt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(it);let Et=et.update(M),It=M.material;It.visible&&_.push(M,Et,It,V,vt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||B.intersectsObject(M))){let Et=et.update(M),It=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),vt.copy(M.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),vt.copy(Et.boundingSphere.center)),vt.applyMatrix4(M.matrixWorld).applyMatrix4(it)),Array.isArray(It)){let Ut=Et.groups;for(let Xt=0,zt=Ut.length;Xt<zt;Xt++){let Vt=Ut[Xt],Be=It[Vt.materialIndex];Be&&Be.visible&&_.push(M,Et,Be,V,vt.z,Vt)}}else It.visible&&_.push(M,Et,It,V,vt.z,null)}}let ut=M.children;for(let Et=0,It=ut.length;Et<It;Et++)Ve(ut[Et],D,V,q)}function Us(M,D,V,q){let H=M.opaque,ut=M.transmissive,Et=M.transparent;p.setupLightsView(V),F===!0&&Ot.setGlobalState(y.clippingPlanes,V),ut.length>0&&ki(H,ut,D,V),q&&mt.viewport(S.copy(q)),H.length>0&&dr(H,D,V),ut.length>0&&dr(ut,D,V),Et.length>0&&dr(Et,D,V),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function ki(M,D,V,q){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let ut=Ct.isWebGL2;nt===null&&(nt=new $i(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")?Co:fs,minFilter:ps,samples:ut?4:0})),y.getDrawingBufferSize(ht),ut?nt.setSize(ht.x,ht.y):nt.setSize(mh(ht.x),mh(ht.y));let Et=y.getRenderTarget();y.setRenderTarget(nt),y.getClearColor(W),R=y.getClearAlpha(),R<1&&y.setClearColor(16777215,.5),y.clear();let It=y.toneMapping;y.toneMapping=us,dr(M,V,q),b.updateMultisampleRenderTarget(nt),b.updateRenderTargetMipmap(nt);let Ut=!1;for(let Xt=0,zt=D.length;Xt<zt;Xt++){let Vt=D[Xt],Be=Vt.object,Dn=Vt.geometry,Ke=Vt.material,zi=Vt.group;if(Ke.side===mn&&Be.layers.test(q.layers)){let Ce=Ke.side;Ke.side=ln,Ke.needsUpdate=!0,yo(Be,V,q,Dn,Ke,zi),Ke.side=Ce,Ke.needsUpdate=!0,Ut=!0}}Ut===!0&&(b.updateMultisampleRenderTarget(nt),b.updateRenderTargetMipmap(nt)),y.setRenderTarget(Et),y.setClearColor(W,R),y.toneMapping=It}function dr(M,D,V){let q=D.isScene===!0?D.overrideMaterial:null;for(let H=0,ut=M.length;H<ut;H++){let Et=M[H],It=Et.object,Ut=Et.geometry,Xt=q===null?Et.material:q,zt=Et.group;It.layers.test(V.layers)&&yo(It,D,V,Ut,Xt,zt)}}function yo(M,D,V,q,H,ut){M.onBeforeRender(y,D,V,q,H,ut),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(y,D,V,q,M,ut),H.transparent===!0&&H.side===mn&&H.forceSinglePass===!1?(H.side=ln,H.needsUpdate=!0,y.renderBufferDirect(V,D,q,H,M,ut),H.side=ds,H.needsUpdate=!0,y.renderBufferDirect(V,D,q,H,M,ut),H.side=mn):y.renderBufferDirect(V,D,q,H,M,ut),M.onAfterRender(y,D,V,q,H,ut)}function Ma(M,D,V){D.isScene!==!0&&(D=pt);let q=Ft.get(M),H=p.state.lights,ut=p.state.shadowsArray,Et=H.state.version,It=Mt.getParameters(M,H.state,ut,D,V),Ut=Mt.getProgramCacheKey(It),Xt=q.programs;q.environment=M.isMeshStandardMaterial?D.environment:null,q.fog=D.fog,q.envMap=(M.isMeshStandardMaterial?k:v).get(M.envMap||q.environment),Xt===void 0&&(M.addEventListener("dispose",at),Xt=new Map,q.programs=Xt);let zt=Xt.get(Ut);if(zt!==void 0){if(q.currentProgram===zt&&q.lightsStateVersion===Et)return nd(M,It),zt}else It.uniforms=Mt.getUniforms(M),M.onBuild(V,It,y),M.onBeforeCompile(It,y),zt=Mt.acquireProgram(It,Ut),Xt.set(Ut,zt),q.uniforms=It.uniforms;let Vt=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Vt.clippingPlanes=Ot.uniform),nd(M,It),q.needsLights=H1(M),q.lightsStateVersion=Et,q.needsLights&&(Vt.ambientLightColor.value=H.state.ambient,Vt.lightProbe.value=H.state.probe,Vt.directionalLights.value=H.state.directional,Vt.directionalLightShadows.value=H.state.directionalShadow,Vt.spotLights.value=H.state.spot,Vt.spotLightShadows.value=H.state.spotShadow,Vt.rectAreaLights.value=H.state.rectArea,Vt.ltc_1.value=H.state.rectAreaLTC1,Vt.ltc_2.value=H.state.rectAreaLTC2,Vt.pointLights.value=H.state.point,Vt.pointLightShadows.value=H.state.pointShadow,Vt.hemisphereLights.value=H.state.hemi,Vt.directionalShadowMap.value=H.state.directionalShadowMap,Vt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Vt.spotShadowMap.value=H.state.spotShadowMap,Vt.spotLightMatrix.value=H.state.spotLightMatrix,Vt.spotLightMap.value=H.state.spotLightMap,Vt.pointShadowMap.value=H.state.pointShadowMap,Vt.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=zt,q.uniformsList=null,zt}function ed(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Fr.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function nd(M,D){let V=Ft.get(M);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function k1(M,D,V,q,H){D.isScene!==!0&&(D=pt),b.resetTextureUnits();let ut=D.fog,Et=q.isMeshStandardMaterial?D.environment:null,It=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:li,Ut=(q.isMeshStandardMaterial?k:v).get(q.envMap||Et),Xt=q.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,zt=!!V.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Vt=!!V.morphAttributes.position,Be=!!V.morphAttributes.normal,Dn=!!V.morphAttributes.color,Ke=us;q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ke=y.toneMapping);let zi=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ce=zi!==void 0?zi.length:0,qt=Ft.get(q),Tl=p.state.lights;if(F===!0&&(Z===!0||M!==x)){let Yn=M===x&&q.id===$;Ot.setState(q,M,Yn)}let De=!1;q.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Tl.state.version||qt.outputColorSpace!==It||H.isBatchedMesh&&qt.batching===!1||!H.isBatchedMesh&&qt.batching===!0||H.isInstancedMesh&&qt.instancing===!1||!H.isInstancedMesh&&qt.instancing===!0||H.isSkinnedMesh&&qt.skinning===!1||!H.isSkinnedMesh&&qt.skinning===!0||H.isInstancedMesh&&qt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&qt.instancingColor===!1&&H.instanceColor!==null||qt.envMap!==Ut||q.fog===!0&&qt.fog!==ut||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Ot.numPlanes||qt.numIntersection!==Ot.numIntersection)||qt.vertexAlphas!==Xt||qt.vertexTangents!==zt||qt.morphTargets!==Vt||qt.morphNormals!==Be||qt.morphColors!==Dn||qt.toneMapping!==Ke||Ct.isWebGL2===!0&&qt.morphTargetsCount!==Ce)&&(De=!0):(De=!0,qt.__version=q.version);let Ns=qt.currentProgram;De===!0&&(Ns=Ma(q,D,H));let id=!1,Mo=!1,Rl=!1,rn=Ns.getUniforms(),Fs=qt.uniforms;if(mt.useProgram(Ns.program)&&(id=!0,Mo=!0,Rl=!0),q.id!==$&&($=q.id,Mo=!0),id||x!==M){rn.setValue(I,"projectionMatrix",M.projectionMatrix),rn.setValue(I,"viewMatrix",M.matrixWorldInverse);let Yn=rn.map.cameraPosition;Yn!==void 0&&Yn.setValue(I,vt.setFromMatrixPosition(M.matrixWorld)),Ct.logarithmicDepthBuffer&&rn.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&rn.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,Mo=!0,Rl=!0)}if(H.isSkinnedMesh){rn.setOptional(I,H,"bindMatrix"),rn.setOptional(I,H,"bindMatrixInverse");let Yn=H.skeleton;Yn&&(Ct.floatVertexTextures?(Yn.boneTexture===null&&Yn.computeBoneTexture(),rn.setValue(I,"boneTexture",Yn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}H.isBatchedMesh&&(rn.setOptional(I,H,"batchingTexture"),rn.setValue(I,"batchingTexture",H._matricesTexture,b));let Cl=V.morphAttributes;if((Cl.position!==void 0||Cl.normal!==void 0||Cl.color!==void 0&&Ct.isWebGL2===!0)&&Dt.update(H,V,Ns),(Mo||qt.receiveShadow!==H.receiveShadow)&&(qt.receiveShadow=H.receiveShadow,rn.setValue(I,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Fs.envMap.value=Ut,Fs.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),Mo&&(rn.setValue(I,"toneMappingExposure",y.toneMappingExposure),qt.needsLights&&z1(Fs,Rl),ut&&q.fog===!0&&lt.refreshFogUniforms(Fs,ut),lt.refreshMaterialUniforms(Fs,q,G,U,nt),Fr.upload(I,ed(qt),Fs,b)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Fr.upload(I,ed(qt),Fs,b),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&rn.setValue(I,"center",H.center),rn.setValue(I,"modelViewMatrix",H.modelViewMatrix),rn.setValue(I,"normalMatrix",H.normalMatrix),rn.setValue(I,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Yn=q.uniformsGroups;for(let Pl=0,V1=Yn.length;Pl<V1;Pl++)if(Ct.isWebGL2){let sd=Yn[Pl];Kt.update(sd,Ns),Kt.bind(sd,Ns)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ns}function z1(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function H1(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(M,D,V){Ft.get(M.texture).__webglTexture=D,Ft.get(M.depthTexture).__webglTexture=V;let q=Ft.get(M);q.__hasExternalTextures=!0,q.__hasExternalTextures&&(q.__autoAllocateDepthBuffer=V===void 0,q.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(M,D){let V=Ft.get(M);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,V=0){w=M,P=D,T=V;let q=!0,H=null,ut=!1,Et=!1;if(M){let Ut=Ft.get(M);Ut.__useDefaultFramebuffer!==void 0?(mt.bindFramebuffer(I.FRAMEBUFFER,null),q=!1):Ut.__webglFramebuffer===void 0?b.setupRenderTarget(M):Ut.__hasExternalTextures&&b.rebindTextures(M,Ft.get(M.texture).__webglTexture,Ft.get(M.depthTexture).__webglTexture);let Xt=M.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Et=!0);let zt=Ft.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(zt[D])?H=zt[D][V]:H=zt[D],ut=!0):Ct.isWebGL2&&M.samples>0&&b.useMultisampledRTT(M)===!1?H=Ft.get(M).__webglMultisampledFramebuffer:Array.isArray(zt)?H=zt[V]:H=zt,S.copy(M.viewport),O.copy(M.scissor),j=M.scissorTest}else S.copy(J).multiplyScalar(G).floor(),O.copy(Y).multiplyScalar(G).floor(),j=st;if(mt.bindFramebuffer(I.FRAMEBUFFER,H)&&Ct.drawBuffers&&q&&mt.drawBuffers(M,H),mt.viewport(S),mt.scissor(O),mt.setScissorTest(j),ut){let Ut=Ft.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ut.__webglTexture,V)}else if(Et){let Ut=Ft.get(M.texture),Xt=D||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.__webglTexture,V||0,Xt)}$=-1},this.readRenderTargetPixels=function(M,D,V,q,H,ut,Et){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Ft.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(It=It[Et]),It){mt.bindFramebuffer(I.FRAMEBUFFER,It);try{let Ut=M.texture,Xt=Ut.format,zt=Ut.type;if(Xt!==On&&_t.convert(Xt)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Vt=zt===Co&&(ft.has("EXT_color_buffer_half_float")||Ct.isWebGL2&&ft.has("EXT_color_buffer_float"));if(zt!==fs&&_t.convert(zt)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(zt===yi&&(Ct.isWebGL2||ft.has("OES_texture_float")||ft.has("WEBGL_color_buffer_float")))&&!Vt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-q&&V>=0&&V<=M.height-H&&I.readPixels(D,V,q,H,_t.convert(Xt),_t.convert(zt),ut)}finally{let Ut=w!==null?Ft.get(w).__webglFramebuffer:null;mt.bindFramebuffer(I.FRAMEBUFFER,Ut)}}},this.copyFramebufferToTexture=function(M,D,V=0){let q=Math.pow(2,-V),H=Math.floor(D.image.width*q),ut=Math.floor(D.image.height*q);b.setTexture2D(D,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,M.x,M.y,H,ut),mt.unbindTexture()},this.copyTextureToTexture=function(M,D,V,q=0){let H=D.image.width,ut=D.image.height,Et=_t.convert(V.format),It=_t.convert(V.type);b.setTexture2D(V,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment),D.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,q,M.x,M.y,H,ut,Et,It,D.image.data):D.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,q,M.x,M.y,D.mipmaps[0].width,D.mipmaps[0].height,Et,D.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,q,M.x,M.y,Et,It,D.image),q===0&&V.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),mt.unbindTexture()},this.copyTextureToTexture3D=function(M,D,V,q,H=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ut=M.max.x-M.min.x+1,Et=M.max.y-M.min.y+1,It=M.max.z-M.min.z+1,Ut=_t.convert(q.format),Xt=_t.convert(q.type),zt;if(q.isData3DTexture)b.setTexture3D(q,0),zt=I.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)b.setTexture2DArray(q,0),zt=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,q.unpackAlignment);let Vt=I.getParameter(I.UNPACK_ROW_LENGTH),Be=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Dn=I.getParameter(I.UNPACK_SKIP_PIXELS),Ke=I.getParameter(I.UNPACK_SKIP_ROWS),zi=I.getParameter(I.UNPACK_SKIP_IMAGES),Ce=V.isCompressedTexture?V.mipmaps[H]:V.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,Ce.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ce.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,M.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,M.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,M.min.z),V.isDataTexture||V.isData3DTexture?I.texSubImage3D(zt,H,D.x,D.y,D.z,ut,Et,It,Ut,Xt,Ce.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(zt,H,D.x,D.y,D.z,ut,Et,It,Ut,Ce.data)):I.texSubImage3D(zt,H,D.x,D.y,D.z,ut,Et,It,Ut,Xt,Ce),I.pixelStorei(I.UNPACK_ROW_LENGTH,Vt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Be),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Dn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,zi),H===0&&q.generateMipmaps&&I.generateMipmap(zt),mt.unbindTexture()},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),mt.unbindTexture()},this.resetState=function(){P=0,T=0,w=null,mt.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=t===Xh?"display-p3":"srgb",n.unpackColorSpace=he.workingColorSpace===pc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===nn?qs:Bp}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===qs?nn:li}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ih=class extends Uo{};Ih.prototype.isWebGL1Renderer=!0;var hc=class extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}};var Gr=class extends Bn{constructor(t=null,n=1,i=1,s,r,o,a,c,l=Ye,h=Ye,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uc=class e extends _n{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new N,u=new N,f=new N;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){let _=g/s*r,p=m/i*Math.PI*2;u.x=(t+n*Math.cos(p))*Math.cos(_),u.y=(t+n*Math.cos(p))*Math.sin(_),u.z=n*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){let _=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,E=(s+1)*m+g;o.push(_,p,E),o.push(p,d,E)}this.setIndex(o),this.setAttribute("position",new sn(a,3)),this.setAttribute("normal",new sn(c,3)),this.setAttribute("uv",new sn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function Wa(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function U3(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Wr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break e}o=n.length;break n}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=n[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dh=class extends Wr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Od,endingEnd:Od}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bd:r=t,a=2*n-i;break;case kd:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Bd:o=t,c=2*i-n;break;case kd:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=n}let l=(i-n)*.5,h=this.valueSize;this._weightPrev=l/(n-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-n)/(s-n),_=g*g,p=_*g,d=-f*p+2*f*_-f*g,E=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-m)*p+(1.5+m)*_+.5*g,A=m*p-m*_;for(let P=0;P!==a;++P)r[P]=d*o[h+P]+E*o[l+P]+y*o[c+P]+A*o[u+P];return r}},Uh=class extends Wr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-n)/(s-n),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Nh=class extends Wr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ui=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wa(n,this.TimeBufferType),this.values=Wa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Wa(t.times,Array),values:Wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case qa:n=this.InterpolantFactoryMethodDiscrete;break;case Ya:n=this.InterpolantFactoryMethodLinear;break;case Ol:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Ol}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&U3(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ol,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,m=u+i;for(let g=0;g!==i;++g){let _=n[u+g];if(_!==n[f+g]||_!==n[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let m=0;m!==i;++m)n[f+m]=n[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)n[c+l]=n[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Ya;var Zs=class extends ui{};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=qa;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fh=class extends ui{};Fh.prototype.ValueTypeName="color";var Oh=class extends ui{};Oh.prototype.ValueTypeName="number";var Bh=class extends Wr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-n)/(s-n),l=t*a;for(let h=l+a;l!==h;l+=4)gn.slerpFlat(r,0,o,l-a,o,l,c);return r}},No=class extends ui{InterpolantFactoryMethodLinear(t){return new Bh(this.times,this.values,this.getValueSize(),t)}};No.prototype.ValueTypeName="quaternion";No.prototype.DefaultInterpolation=Ya;No.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends ui{};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=qa;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends ui{};kh.prototype.ValueTypeName="vector";var Tp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},zh=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},N3=new zh,Fo=class{constructor(t){this.manager=t!==void 0?t:N3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hh=class extends Fo{constructor(t){super(t)}load(t,n,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Tp.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){n&&n(o),r.manager.itemEnd(t)},0),o;let a=Po("img");function c(){h(),Tp.add(t,this),n&&n(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var $n=class extends Fo{constructor(t){super(t)}load(t,n,i,s){let r=new Bn,o=new Hh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}};var Yh="\\[\\]\\.:\\/",F3=new RegExp("["+Yh+"]","g"),Zh="[^"+Yh+"]",O3="[^"+Yh.replace("\\.","")+"]",B3=/((?:WC+[\/:])*)/.source.replace("WC",Zh),k3=/(WCOD+)?/.source.replace("WCOD",O3),z3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),H3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),V3=new RegExp("^"+B3+k3+z3+H3+"$"),G3=["material","materials","bones","map"],Vh=class{constructor(t,n,i){let s=i||Ee.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ee=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F3,"")}static parseTrackName(t){let n=V3.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);G3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Vh;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LS=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var $p=`uniform vec4 xw,xbA,xbB; uniform sampler2D xA,xB; uniform float xk,xc; uniform vec2 xo; uniform vec4 iA[2],iB[2]; // xw \u7709\u9AD8,\u7709\u50BE,\u773C\u50BE,\u775C\u773C ; xo \u53EF\u7728\u773C,\u53EF\u8B1B\u8A71
void eyes2(vec4 a,vec4 b,out vec4 A,out vec4 B){ A=a; B=b; if(a.z<.001){ A=b; B=vec4(0.); } else if(b.z>.001&&abs(a.x-b.x)<.7*(a.z+b.z)){ A=vec4((a.xy*a.z+b.xy*b.z)/(a.z+b.z),max(a.z,b.z),max(a.w,b.w)); B=vec4(0.); } }
vec2 warpEye(vec2 q,vec4 e,float mx){ if(e.z<.001) return vec2(0.); float s=mx>e.x?1.:-1.; vec2 d=(q-e.xy)/e.zw; vec2 o=vec2(0.); vec2 bd=(q-vec2(e.x,e.y-.112))/vec2(e.z*1.45,.050); float wb=exp(-pow(dot(bd,bd),2.)); float ix=clamp(d.x*s,-1.2,1.2); o.y+=wb*(xw.x*.020-xw.y*.021*ix);
  vec2 ed=d*vec2(.74,.70); float we=exp(-pow(dot(ed,ed),2.)); o.y-=we*xw.z*.019*ix; float k=1.+xw.w*.10; o.y+=we*(q.y-e.y)*(1./k-1.); return o; }
vec4 drawn(vec4 c,sampler2D X,vec4 bx,vec2 q,vec4 a,vec4 b,vec4 m){ vec2 p=(q-bx.xy)/bx.zw; if(xk<.004||p.x<0.||p.y<0.||p.x>1.||p.y>1.) return c; float h=.5-.002; vec4 P=texture2D(X,vec2(p.x,p.y*h+.0005)); float k=texture2D(X,vec2(p.x,.5025+p.y*(h-.002))).r*xk;
  float th=0.; for(int i=0;i<2;i++){ vec4 e=i==0?a:b; if(e.z<.001) continue; vec2 d=(q-e.xy-vec2(0.,.004))/(e.zw*vec2(1.32,1.45)); th=max(th,(1.-smoothstep(.80,1.05,length(d)))*smoothstep(.04,.42,i==0?bl.x:bl.y)); } k*=1.-th*xo.x;
  vec2 d=(q-m.xy-vec2(0.,.012))/vec2(.106,.070); k*=1.-(1.-smoothstep(.75,1.05,length(d)))*smoothstep(.10,.30,mo)*xo.y; return mix(c,P,k); }
`,$h={none:{n:"\u4E00\u822C"},grin:{n:"\u958B\u5FC3",eye:1},laugh:{n:"\u5927\u7B11"},wink:{n:"\u7728\u773C"},star:{n:"\u661F\u661F\u773C",eye:1},love:{n:"\u611B\u5FC3\u773C",eye:1},smug:{n:"\u5F97\u610F",eye:1,talk:1},shy:{n:"\u5BB3\u7F9E",eye:1,talk:1},pout:{n:"\u9F13\u81C9",eye:1,talk:1},angry:{n:"\u751F\u6C23",eye:1},shock:{n:"\u9A5A\u5687",eye:1},cry:{n:"\u5927\u54ED",eye:1},jito:{n:"\u6B7B\u9B5A\u773C",eye:1,talk:1},dark:{n:"\u75C5\u5B0C",eye:1,talk:1},squee:{n:"\uFF1E\uFF1C"}},Js=()=>new jt,Jp=()=>({xw:{value:Js()},xA:{value:null},xB:{value:null},xbA:{value:Js()},xbB:{value:Js()},xk:{value:0},xc:{value:0},xo:{value:new $t},iA:{value:[Js(),Js()]},iB:{value:[Js(),Js()]}}),W3=e=>Math.min(Math.max(e,0),1),jp="?x2",Jh="head/x/",gs=null,Ji={},ko=[],X3=new $n;async function Kp(e){Jh=e,gs=await(await fetch(Jh+"x.json"+jp)).json()}var q3=3;function Y3(e){if(!gs||e==="none"||!gs[e])return;let t=ko.indexOf(e);if(t>=0&&ko.splice(t,1),ko.push(e),Ji[e])return;let n=Ji[e]={t:[],n:0,ok:!1},i=gs[e].length;for(;ko.length>q3;){let o=ko.shift(),a=Ji[o];delete Ji[o],a&&(a.dead=1,a.t.forEach(c=>c&&c.dispose()))}let s=0,r=()=>{if(s>=i||n.dead)return;let o=s++,a=c=>X3.load(Jh+e+"/"+String(o).padStart(2,"0")+".webp"+jp,l=>{if(n.dead){l.dispose();return}l.colorSpace=Pe,l.premultiplyAlpha=!0,l.flipY=!1,l.generateMipmaps=!1,l.minFilter=tn,n.t[o]=l,++n.n===i&&(n.ok=!0),r()},void 0,()=>{c?a(c-1):(n.fail=1,r())});a(2)};for(let o=0;o<8;o++)r()}var kn="none",wn=0,qr="none",gc=0,Z3=1,$3=()=>({cur:kn,k:wn,ok:!!Ji[kn]?.ok,sel:qr});function Qp(e,t,n){let i=Ji[kn];i?.ok&&(e.xA.value=i.t[t],e.xB.value=i.t[n],e.xc.value=gs.src[t]!==gs.src[n]?1:0,e.xbA.value.set(...gs[kn][t]),e.xbB.value.set(...gs[kn][n]))}function J3(e){let t=(n,i)=>qr===n?i*.72:i;return e.wideEye>t("shock",.55)&&e.jaw>t("shock",.3)&&e.smile<.4?"shock":e.browDn>t("angry",.62)&&e.smile<.35?e.jaw>.22?"angry":"pout":e.smile>t("laugh",.62)&&e.jaw>t("laugh",.34)?(e.blinkL+e.blinkR)/2>.42?"laugh":"grin":"none"}function tm(e,t,n,i,s,r,o,a){t={...t};let c=n&&n!=="none"?n:"none";if(c==="none"&&a){let _=J3(t);_===qr?gc=0:(gc+=s)>(_==="none"?.28:.12)&&(qr=_,gc=0),c=qr}else qr="none",gc=0;Y3(c);let l=c==="none"||Ji[c]?.ok,h=kn===c&&c!=="none"&&Ji[kn]?.ok;wn+=((h?1:0)-wn)*(1-Math.exp(-s*(h?17:26))),kn!==c&&wn<.03&&l&&(kn=c,wn=0),kn!==c&&!l&&(wn=Math.max(wn,Ji[kn]?.ok&&kn!=="none"?.999:0));let u=$h[kn]||{};e.xk.value=(wn<.01?0:wn>.985?1:wn)*Z3,e.xo.value.set(u.eye?1:0,u.talk?1:0);let f=1-wn;wn>.01&&!u.eye&&(t.blinkL*=f,t.blinkR*=f),wn>.01&&!u.talk&&(t.jaw*=f),wn>.01&&(t.smile*=f);let m=W3(t.browUp*.5+t.frown*.9)*(t.frown>.25?1:0),g=(_,p)=>i("x_"+_,p*f,s,11);return e.xw.value.set(g("bu",a?t.browUp*(1-m)*.8-t.browDn*.4:0),g("bt",a?t.browDn*.9-m*.8:0),g("et",a?t.browDn*.5-m*.45:0),g("eo",a?t.wideEye*.7:0)),t}function em(e,t,n){for(let i in $h){let s=document.createElement("button");s.textContent=$h[i].n,s.dataset.ex=i,s.setAttribute("aria-pressed",i==="none"),s.onclick=()=>{n(t()===i?"none":i),e.querySelectorAll("button").forEach(r=>r.setAttribute("aria-pressed",r.dataset.ex===t()))},e.append(s)}}function nm(e,t,n){let i=e["i"+t].value;["iL","iR"].forEach((s,r)=>n[s]?i[r].set(...n[s]):i[r].set(0,0,.01,.01))}window.__fs=$3;var im=()=>({value:new jt(0,0,0,0)}),fi={hcA:im(),hcB:im(),hm:{value:null}},zo={A:_c(),B:_c(),C:_c(),D:_c()};function _c(){return{wc:{value:[0,1,2,3,4].map(()=>new jt(0,0,0,0))}}}var Yr=`uniform vec4 hcA,hcB; uniform sampler2D hm;
vec3 rampH(vec3 T,float k){ vec3 lo=T*(.26+.10*T)+vec3(.01,.005,.03), hi=mix(T+vec3(.19,.20,.26),1.-(1.-T)*.30,smoothstep(.10,.34,max(T.r,max(T.g,T.b)))); return k<.5?mix(lo,T,k*2.):mix(T,hi,k*2.-1.); }
float seg(float x,float a,float b,float u,float v){ return mix(u,v,clamp((x-a)/(b-a),0.,1.)); }
vec3 hairC(vec3 c,vec2 E2,float sure){ float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),L=dot(c,vec3(.30,.45,.25)); float tip=smoothstep(.52,1.02,c.r/max(c.b,.02)); float cool=smoothstep(.02+.012*tip,.10-.02*tip,c.b-c.g)*smoothstep(.05,.13,mx-mn); float E=mix(E2.x,E2.y,tip);
  float dark=(1.-smoothstep(.10,.20,mx))*(smoothstep(.012,.05,c.b-c.g)*.8+.2); float wt=smoothstep(.55,.70,mn)*smoothstep(-.13,-.08,c.b-c.r)*(1.-smoothstep(.14,.32,max(hcA.r,max(hcA.g,hcA.b))))*hcA.a; float w=max(max(max(cool,dark),wt)*(1.-E),sure);
  float kb=L<.04?seg(L,0.,.04,0.,.10):L<.095?seg(L,.04,.095,.10,.39):L<.20?seg(L,.095,.20,.39,.54):L<.34?seg(L,.20,.34,.54,.80):L<.70?seg(L,.34,.70,.80,.97):seg(L,.70,1.,.97,1.);
  float kt=L<.10?seg(L,0.,.10,0.,.05):L<.30?seg(L,.10,.30,.05,.24):L<.62?seg(L,.30,.62,.24,.50):L<.74?seg(L,.62,.74,.50,.60):seg(L,.74,1.,.60,1.);
  vec3 a=mix(c,rampH(hcA.rgb,kb),hcA.a), b=mix(c,rampH(hcB.rgb,kt),hcB.a); tip=mix(tip,max(tip,step(L,1.)*smoothstep(.30,.55,L)),sure); return mix(c,mix(a,b,tip),w); }
vec3 hairC(vec3 c,vec2 E2){ return hairC(c,E2,0.); }
vec4 hairA(vec4 c,float cell,vec2 q){ if(hcA.a+hcB.a<.5||c.a<.004) return c; vec2 g=vec2(mod(cell,10.),floor(cell/10.)); vec3 m=texture2D(hm,(g+clamp(q,.004,.996))/vec2(10.,9.)).rgb; return vec4(hairC(clamp(c.rgb/c.a,0.,1.),m.rg,m.b)*c.a,c.a); }
`,yc=`uniform vec4 wc[5];
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
vec3 keyC(vec3 o,vec3 c,float w,vec4 t,float kv,float ks,float mx,float sat){ if(t.a<.5||w<.002) return o; vec3 n; if(kv<0.) n=t.rgb*min(c*1.04,vec3(1.)); else { float v=mx/kv; float h=clamp((ks-sat)/ks,0.,1.)*sst(.75,1.05,v); n=t.rgb*min(v,1.); n+=(1.-n)*h*.85; } return mix(o,n,w); }
vec3 wearC(vec3 c,int S){ float r=c.r,g=c.g,b=c.b,mx=max(r,max(g,b)),mn=min(r,min(g,b)),sat=1.-mn/max(mx,.02); vec3 o=c;
  if(S==3){ float w=(1.-sst(.44,.56,mx))*(1.-sst(.34,.46,sat)); return keyC(o,c,w,wc[0],.225,.5,mx,.5); }
  if(S!=1){ bool C=S==2; float bl=sst(.06,.16,b-max(r,g*.96)), hi=C?sst(.58,.70,sat)*sst(.24,.36,mx):sst(.40,.55,sat)*sst(.18,.30,mx);
    o=keyC(o,c,bl*hi,wc[0],C?.82:.90,.90,mx,sat); o=keyC(o,c,(1.-sst(.20,.30,sat))*sst(.38,.55,mx)*sst(-.045,-.005,b-r),wc[1],-1.,1.,mx,sat); o=keyC(o,c,sst(C?.07:.18,C?.18:.34,min(r,g)-b)*sst(-.12,.02,g-r+.10),wc[2],.92,.95,mx,sat); o=keyC(o,c,sst(.46,.58,sat)*sst(.22,.34,r-g)*sst(.10,.25,r-b),wc[3],.98,.62,mx,sat);
    if(C) o=keyC(o,c,(1.-hi)*(1.-sst(.50,.62,mx))*sst(.02,.07,b-r)*sst(.22,.34,sat),wc[4],.36,.56,mx,sat);
  } else { float lb=sst(.012,.045,g-r)*sst(.03,.08,b-g); o=keyC(o,c,(1.-sst(.17,.25,sat))*sst(.40,.6,mx)*sst(-.042,-.018,b-r)*(1.-lb),wc[0],-1.,1.,mx,sat); o=keyC(o,c,lb,wc[1],.97,.36,mx,sat); }
  return o; }
`,jh=(e,t)=>{if(!e){t.w=0;return}t.set(parseInt(e.slice(1,3),16)/255,parseInt(e.slice(3,5),16)/255,parseInt(e.slice(5,7),16)/255,1)},sm={hair:[["a","\u9AEE\u8272","#121a4a"],["b","\u9AEE\u5C3E","#fc9db1"]],A:[[0,"\u85CD\u8272","#1c3cf0"],[1,"\u767D\u5E95","#f1eefb"],[2,"\u4EAE\u9EC3","#e6f20a"],[3,"\u73CA\u745A","#fb5a66"]],B:[[0,"\u4E0A\u8863","#f7f3fb"],[1,"\u77ED\u8932","#a8c6f8"]],C:[[4,"\u5E95\u8863","#26284f"],[1,"\u767D\u7532","#ece6f0"],[0,"\u85CD\u7532","#2f5bdc"],[2,"\u80FD\u91CF\u7DDA","#c6f21a"],[3,"\u98FE\u689D","#ff6a5e"]],D:[[0,"\u5E03\u6599","#26252c"]]},vc="#0f0e16",j3=["\u539F\u672C","\u9732\u9838\u77ED\u9AEE","\u9577\u9AEE"],K3=[["\u5168\u9ED1",vc,vc],["\u85CD\u9ED1",null,vc],["\u7C89\u5C3E",null,null],["\u5976\u91D1","#f2d99a","#ffa9c6"],["\u9280\u767D","#eceaf6","#9ad8ff"],["\u9152\u7D05","#b8203a","#ffb36b"],["\u6817\u68D5","#6b3f2a","#e8b98c"],["\u8584\u8377","#3fb79c","#e9ffd0"],["\u6AFB\u7C89","#f79ab8","#fff0f4"],["\u7D2B\u7F85\u862D","#6a49c8","#6fd8ff"],["\u58A8\u9ED1","#23222c","#ff4f5e"]],Q3={A:[["\u539F\u8272"],["\u68EE\u6797",["#12a67a","#fff3d6","#ff7a1a","#7a4be0"]],["\u9713\u8679\u7C89",["#ff3f8e","#ffffff","#39d6ff","#ffb300"]],["\u9ED1\u6A58",["#1b1d2a","#f3ede2","#ff7a00","#e02b2b"]]],B:[["\u539F\u8272"],["\u6AFB\u82B1",["#ffd9e4","#ff9fb8"]],["\u6A44\u6B16",["#fff6df","#5f7d4e"]],["\u591C\u8272",["#2a2b45","#f0c75a"]]],C:[["\u539F\u8272"],["\u7DCB\u7D05",["#d81e3a","#f3ece6","#ffb000","#ffd400","#2a1520"]],["\u7D2B\u96FB",["#8b5cf6","#f6efff","#ff4fc3","#39d6ff","#2b1f4f"]],["\u9ED1\u91D1",["#d9a520","#2b2d3a","#ffcf3a","#ff5a1f","#14151d"]],["\u6975\u5730",["#38bdf8","#ffffff","#7dfcff","#a78bfa","#dbe6f5"]]],D:[["\u539F\u8272"],["\u70AD\u7070",["#5b5d66","#3a3c44"]],["\u6DF1\u85CD",["#24305e","#141b38"]],["\u9152\u7D05",["#6e1f33","#3c0f1c"]],["\u7070\u8910",["#7d7268","#4d453e"]],["\u8ECD\u7DA0",["#4e5a3c","#2d3524"]]]},rm="sumi-look-v1",Yt={hair:{},A:{},B:{},C:{},D:{},acc:{}};try{let e=JSON.parse(localStorage.getItem(rm)||"{}");for(let t in Yt)e[t]&&Object.assign(Yt[t],e[t]);Yt.fit=e.fit|0,Yt.v=e.v|0}catch{}(Yt.v|0)<3&&(Yt.v=3,Yt.hair.a=Yt.hair.b=vc,Yt.fit=3);var xc=()=>{try{localStorage.setItem(rm,JSON.stringify(Yt))}catch{}};function Kh(){jh(Yt.hair.a,fi.hcA.value),jh(Yt.hair.b,fi.hcB.value);for(let e of"ABCD")for(let t=0;t<5;t++)jh(Yt[e][t],zo[e].wc.value[t])}Kh();var Qh=(e,t=!0)=>new Promise((n,i)=>new $n().load(e+"hm.webp?h4",s=>{s.colorSpace=Pe,s.flipY=!1,s.generateMipmaps=!1,s.minFilter=tn,t&&(fi.hm.value=s),n(s)},void 0,()=>i(new Error("\u9AEE\u8272\u906E\u7F69\u8B80\u53D6\u5931\u6557"))));function om(e,t){let n=(o,a,c,l)=>{let h=document.createElement("button");if(h.className="sw",l!=null&&h.setAttribute("aria-pressed",l),c){let u=document.createElement("i");u.style.background=c,h.append(u)}return h.append(o),h.onclick=()=>{a(),Kh(),xc(),r()},h},i=(o,a)=>{let c=document.createElement("div");c.className="crow";let l=document.createElement("span");return l.textContent=o,c.append(l,...a),c},s=(o,a,c,l)=>{let h=document.createElement("label");h.className="pk";let u=document.createElement("input");return u.type="color",u.value=o[a]||l,u.oninput=()=>{o[a]=u.value,Kh(),xc()},h.append(u,c),h},r=()=>{let o=[...e.querySelectorAll(".crow")].map(l=>l.scrollLeft);e.innerHTML="";let a="ABCD"[t.fit()],c=Yt.hair;e.append(i("\u670D\u88DD",t.fits.map((l,h)=>n(l,()=>t.setFit(h),null,t.fit()===h)))),t.acc&&e.append(i("\u914D\u4EF6",t.acc.map(([l,h])=>n(h,()=>t.toggle(l),null,!!Yt.acc[l])))),e.append(i("\u982D\u9AEE",[...sm.hair.map(([l,h,u])=>s(c,l,h,u)),...K3.map(([l,h,u])=>n(l,()=>{h?c.a=h:delete c.a,u?c.b=u:delete c.b},`linear-gradient(${h||"#121a4a"} 45%,${u||"#fc9db1"})`))])),e.append(i("\u9AEE\u578B",j3.map((l,h)=>n(l,()=>{h?c.s=h:delete c.s,t.style&&t.style(h)},null,(c.s|0)===h)))),e.append(i("\u8863\u8272",[...sm[a].map(([l,h,u])=>s(Yt[a],l,h,u)),...Q3[a].map(([l,h])=>n(l,()=>{for(let u=0;u<5;u++)h&&h[u]?Yt[a][u]=h[u]:delete Yt[a][u]},h?`linear-gradient(135deg,${h[0]} 50%,${h[1]} 50%)`:{A:"linear-gradient(135deg,#1c36f2 50%,#fff 50%)",B:"linear-gradient(135deg,#f7f3fb 50%,#a8c6f8 50%)",C:"linear-gradient(135deg,#26284f 50%,#ece6f0 50%)",D:"linear-gradient(135deg,#15141a 50%,#34323b 50%)"}[a]))])),[...e.querySelectorAll(".crow")].forEach((l,h)=>l.scrollLeft=o[h]||0)};return r(),r}var nu=[["hp","\u8C93\u8033\u8033\u6A5F"],["ear","\u7378\u8033"],["go","\u8B77\u76EE\u93E1"],["halo","\u5149\u74B0"],["mw","\u6A5F\u68B0\u7FFC"],["fw","\u7FBD\u7FFC"],["tail","\u5C3E\u5DF4"]],tM=[["hp","ear"],["mw","fw"]],am={ear:1,tail:1},tu={hp:1,ear:1,go:1,halo:1},Ho=(e=0,t=0,n=0)=>new N(e,t,n),eM=`attribute vec3 nrm; uniform mat4 G; uniform mat3 NV; uniform float grow,bias,typ,flap,cz; uniform vec3 cen,toC; uniform vec4 bend; varying vec2 u; varying vec3 vn; varying float fz; varying vec3 lp;
void main(){ u=uv; vec3 p=position, n=nrm; lp=position;
  if(typ>1.5&&typ<2.5){ float s=sign(p.x), x=abs(p.x), k=smoothstep(.035,.30,x); float a=flap*(.35+.65*k)*step(.03,x)+bend.w*s*k*.5; float l=max(x-.045,0.); float c=cos(a),d=sin(a); float nx=.045*step(.045,x)+min(x,.045)*(1.-step(.045,x))+l*c+p.z*d*.0, nz=p.z-l*d; p=vec3(s*nx+bend.x*k*k*.5,p.y+bend.y*k*k,nz); vec3 m=vec3(n.x*c-s*n.z*d*-1.,n.y,n.z*c-abs(n.x)*0.); n=normalize(mix(n,m,.6)); }
  if(typ>2.5){ float s=clamp(length(p.yz)/.55,0.,1.); p.x+=bend.x*s*s*.5+bend.y*s*s*s*.45; p.y+=bend.z*s*s*.3; p.z+=bend.w*s*s*.25; }
  p+=n*grow; vec4 w=G*vec4(p,1.); fz=dot(w.xyz-cen,toC)*cz; vn=NV*n; gl_Position=projectionMatrix*viewMatrix*w; if(bias>0.){ vec4 q=projectionMatrix*viewMatrix*vec4(w.xyz+toC*bias*smoothstep(-.014,.004,fz),1.); gl_Position.z=q.z/q.w*gl_Position.w; } }`,nM=`precision highp float; varying vec2 u; varying vec3 vn; varying float fz; varying vec3 lp; uniform sampler2D map; uniform float side,line,hairy,glowy; uniform vec3 lc; uniform sampler2D hm_; ${Yr} ${yc}
void main(){ if(side>.5&&fz<-.004) discard; if(side<-.5&&fz>=-.004) discard; if(line>.5){ gl_FragColor=vec4(lc,1.); return; } vec3 c=texture2D(map,u).rgb; if(glowy>.5){ gl_FragColor=vec4(wearC(c,2),1.); return; } if(hairy>.5) c=hairC(c,vec2(0.)); else c=wearC(c,2); vec3 n=normalize(vn); float d=dot(n,normalize(vec3(-.50,.62,.62))); float k=smoothstep(-.16,-.08,d); c=mix(c*vec3(.70,.68,.92),c,k); gl_FragColor=vec4(c,1.); }`,eu=null,iM=new $n,Mc=class{constructor(t,n,i){this.s=t,this.flat=n,this.base=i,this.it={},this.t=0,this.sp={x:0,vx:0,y:0,vy:0,z:0,vz:0,f:0}}async load(t){if(this.it[t])return this.it[t].p;let n=this.it[t]={m:[]};return n.p=(async()=>{let i=new _n,s;if(t==="halo"){let a=new uc(.098,.0085,10,64);a.rotateX(Math.PI/2),i=a,i.setAttribute("nrm",i.attributes.normal),s=new Gr(new Uint8Array([214,246,60,255]),1,1),s.needsUpdate=!0}else{eu=eu||fetch(this.base+"gear.json?g1").then(u=>u.json());let a=(await eu)[t],[c,l]=await Promise.all([fetch(this.base+t+".bin?g1").then(u=>{if(!u.ok)throw new Error("\u914D\u4EF6\u8B80\u53D6\u5931\u6557");return u.arrayBuffer()}),new Promise((u,f)=>iM.load(this.base+t+".webp?g1",u,void 0,()=>f(new Error("\u914D\u4EF6\u8CBC\u5716\u8B80\u53D6\u5931\u6557"))))]),h=a.v;i.setAttribute("position",new xe(new Float32Array(c,0,h*3),3)),i.setAttribute("nrm",new xe(new Float32Array(c,h*12,h*3),3)),i.setAttribute("uv",new xe(new Float32Array(c,h*24,h*2),2)),i.setIndex(new xe(new Uint32Array(c,h*32,a.i),1)),s=l,l.colorSpace=Pe,l.anisotropy=4}let r=n.U={map:{value:s},G:{value:new ve},NV:{value:new Nt},cen:{value:Ho()},toC:{value:Ho(0,0,1)},cz:{value:1},flap:{value:0},bend:{value:new jt},typ:{value:t==="mw"||t==="fw"?2:t==="tail"?3:1},hairy:{value:am[t]?1:0},glowy:{value:t==="halo"?1:0},lc:{value:am[t]?Ho(.07,.05,.16):Ho(.08,.06,.2)},...fi,...zo.C},o=(a,c,l)=>{let h=new vn({vertexShader:eM,fragmentShader:nM,side:a?ln:mn,uniforms:{...r,line:{value:a?1:0},side:{value:c},grow:{value:a?this.flat?.0017:.0016:0},bias:{value:!this.flat&&tu[t]?.085:0}}});h.userData.outlineParameters={visible:!1},h.transparent=!!this.flat;let u=new cn(i,h);u.frustumCulled=!1,u.renderOrder=l,u.visible=!1,this.s.add(u),n.m.push(u)};if(!this.flat)o(1,0,3),o(0,0,3);else if(tu[t]){let a=this.headOrder();o(1,-1,a-.4),o(0,-1,a-.4),o(1,1,a+.4),o(0,1,a+.4)}else o(1,0,-3),o(0,0,-3);n.ok=1})().catch(i=>{throw delete this.it[t],delete Yt.acc[t],i}),n.p}toggle(t){if(Yt.acc[t])delete Yt.acc[t];else{Yt.acc[t]=1;for(let n of tM)if(n.includes(t))for(let i of n)i!==t&&delete Yt.acc[i];this.load(t).catch(()=>{})}xc()}step(t,n){this.t+=t;let i=Math.max(1,Math.ceil(t/.012)),s=t/i,r=this.sp;for(let o=0;o<i;o++)for(let[a,c,l,h]of[["x",-n.x*.1,11,.32],["y",-n.y*.09,12,.35],["z",-n.z*.07,9,.35]])r["v"+a]+=(l*l*(c-r[a])-2*h*l*r["v"+a])*s,r[a]+=r["v"+a]*s;r.f+=((n.fly?1:0)-r.f)*(1-Math.exp(-t*7))}place(t,n,i){let s=this.t,r=this.sp;for(let[o]of nu){let a=this.it[o],c=!!Yt.acc[o];if(c&&!a&&this.load(o).catch(()=>{}),!a||!a.ok||(a.m.forEach(m=>m.visible=c&&!!t),!c||!t))continue;let l=a.U,h=tu[o]?t.head:o==="tail"?t.hip:t.back,u=new ve().compose(h.p,h.q,Ho(1,1,1));o==="halo"&&u.multiply(new ve().makeTranslation(0,.405+Math.sin(s*1.8)*.006,-.03)).multiply(new ve().makeRotationFromEuler(new Mi(-.2+Math.sin(s*1.1)*.03,0,.06)));let f=new Nt().setFromMatrix4(u);l.G.value.copy(i?i.clone().multiply(u):u),l.NV.value.copy(n.r).multiply(f),i?(l.toC.value.set(0,0,1),l.cz.value=100/1,l.cen.value.set(0,0,0)):(l.toC.value.copy(n.toC),l.cen.value.copy(t.head.c),l.cz.value=1),o==="mw"&&(l.flap.value=.05*Math.sin(s*1.4)-r.f*(.3+.28*Math.sin(s*15))+r.y*.6),o==="fw"&&(l.flap.value=.1*Math.sin(s*1.6)-r.f*(.25+.42*Math.sin(s*13))+r.y*.8),(o==="mw"||o==="fw")&&l.bend.value.set(r.x*.4,r.y*.5+.008*Math.sin(s*1.6-.8),0,r.x*.8),o==="tail"&&l.bend.value.set(r.x*1.6+.16*Math.sin(s*1.7),.18*Math.sin(s*1.7-1)+.05*Math.sin(s*3.9),r.y*1.2,r.z*1.2)}}};var _s=(e=0,t=0,n=0)=>new N(e,t,n),iu=(e,t,n)=>(n=Math.min(Math.max((n-e)/(t-e),0),1),n*n*(3-2*n)),sM=`precision highp float; attribute vec4 sk; attribute vec2 sq; uniform sampler2D nd; uniform vec2 ns; uniform mat4 G; uniform vec3 P0,D0; uniform float bias,flat_; varying vec2 u; varying float vl,vz,vq,vy; varying vec3 vr;
vec3 rot(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
vec3 one(float c,float s){ s=clamp(s,0.,ns.y-1.); float i=min(floor(s),ns.y-2.), f=s-i; vec3 r=vec3(0.); for(int k=0;k<2;k++){ float j=i+float(k); vec2 a=vec2((j*3.+.5)/(ns.y*3.),(c+.5)/ns.x), d=vec2(1./(ns.y*3.),0.); vec3 p=texture2D(nd,a).xyz, r0=texture2D(nd,a+d*2.).xyz; vec4 q=texture2D(nd,a+d); r+=(k==0?1.-f:f)*(p+rot(q,position-r0)); } return r; }
void main(){ u=uv; vl=sk.w; vec3 A=one(sk.x*255.,sq.x*12.); vec3 B=sk.z>.002?one(sk.y*255.,sq.y*12.):A; vec3 p=mix(A,B,sk.z); vy=position.y; vr=position;
  vq=.85+dot(p-P0,D0); float b=bias*(1.-(sk.w>.5?smoothstep(.60,.67,vq):smoothstep(.505,.54,vq)));
  if(flat_>.5){ vec4 w=G*vec4(p.xy,0.,1.); gl_Position=projectionMatrix*viewMatrix*w; vz=p.z-P0.z; gl_Position.z=-vz*.9*gl_Position.w; }
  else { vec4 w=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*w; vz=0.; if(b>0.){ vec4 z=projectionMatrix*(w-vec4(0.,0.,b,0.)); gl_Position.z=z.z/z.w*gl_Position.w; } } }`,rM=`precision highp float; varying vec2 u; varying float vl,vz,vq,vy; varying vec3 vr; uniform sampler2D map; uniform float pass_; ${Yr}
void main(){ if(vr.y<.26){ float a=degrees(atan(abs(vr.x),-(vr.z+.045))), t=clamp((.17-vr.y)/.5,0.,1.); if(a>mix(104.,84.,t)+70.*smoothstep(.13,.26,vr.y)+3.*sin(vr.y*38.+vr.x*9.)+1.5*sin(vr.y*91.)) discard; }
  if(pass_>-.5){ float lim=vl>.5?smoothstep(.60,.67,vq):smoothstep(.505,.54,vq); bool near=vl>.5?lim>.5:(vz>.012&&lim>.5&&vy>-.045); if((pass_>.5)!=near) discard; }
  vec3 c=texture2D(map,u).rgb; c=hairC(c,vec2(0.),1.); if(!gl_FrontFacing) c*=vec3(.62,.60,.70); gl_FragColor=vec4(c,1.); }`,bc=class{constructor(t,n,i,s,r){Object.assign(this,{scene:t,flat:n,dir:i,order:s,HU:r}),this.on=!1,this.q=new gn,this.e=new Mi,this.first=!0}load(){return this.ld||(this.ld=(async()=>{let[t,n,i]=await Promise.all([fetch(this.dir+"long.json?g6").then(g=>g.json()),fetch(this.dir+"long.bin?g6").then(g=>{if(!g.ok)throw new Error("\u9577\u9AEE\u8B80\u53D6\u5931\u6557");return g.arrayBuffer()}),new Promise((g,_)=>new $n().load(this.dir+"long.webp?g6",g,void 0,()=>_(new Error("\u9577\u9AEE\u8CBC\u5716\u8B80\u53D6\u5931\u6557"))))]);i.colorSpace=Pe,i.anisotropy=4;let s=t.n,r=0,o=new Uint16Array(n,r,s*3);r+=s*6,r+=(4-r%4)%4;let a=new Uint16Array(n,r,s*2);r+=s*4;let c=new Uint8Array(n,r,s*4);r+=s*4;let l=new Uint16Array(n,r,s*2);r+=s*4;let h=new Uint16Array(n,r,t.f*3),u=new Float32Array(s*3);for(let g=0;g<s*3;g++)u[g]=t.lo[g%3]+o[g]/65535*(t.hi[g%3]-t.lo[g%3]);let f=new _n;f.setAttribute("position",new xe(u,3)),f.setAttribute("uv",new xe(a,2,!0)),f.setAttribute("sk",new xe(c,4,!0)),f.setAttribute("sq",new xe(l,2,!0)),f.setIndex(new xe(h,1)),this.R=t.rest,this.n=t.rest.length,this.NN=t.NN;let m=this.NN;this.D=new Float32Array(this.n*m*3*4),this.P=new Float32Array(this.n*m*3),this.O=new Float32Array(this.n*m*3),this.tx=new Gr(this.D,m*3,this.n,On,yi),this.tx.minFilter=this.tx.magFilter=Ye;for(let g=0;g<this.n;g++)for(let _=0;_<m;_++){let p=(g*m+_)*12;this.D.set(t.rest[g][_],p+8)}this.U={map:{value:i},nd:{value:this.tx},ns:{value:new $t(this.n,m)},G:{value:new ve},P0:{value:_s()},D0:{value:_s()},bias:{value:this.flat?0:.3},flat_:{value:this.flat?1:0},...fi},this.ms=(this.flat?[0,1]:[-1]).map(g=>{let _=new vn({vertexShader:sM,fragmentShader:rM,side:mn,uniforms:{...this.U,pass_:{value:g}},transparent:this.flat});_.userData.outlineParameters={visible:!1};let p=new cn(f,_);return p.frustumCulled=!1,p.renderOrder=this.flat?g?this.order()+.2:-3.5:4,this.flat&&(p.onBeforeRender=d=>d.clearDepth()),p.visible=!1,this.scene.add(p),p}),this.ready=!0,this.first=!0})().catch(t=>{throw this.ld=null,t}))}show(t){t&&!this.on&&(this.first=!0),this.on=t,t&&!this.ready&&this.load().catch(()=>{}),this.ms&&this.ms.forEach(n=>n.visible=t&&this.ready)}step(t,n,i,s,r,o=0,a=-1e9){if(!this.on||!this.ready)return;let{P:c,O:l,D:h,R:u,NN:f}=this,m=s.clone().invert(),g=1/60,_=this.first?1:Math.max(1,Math.min(5,Math.ceil(Math.min(t,.05)/.012))),p=Math.min(t,.05)/_;this.lp&&this.lp.distanceTo(n)>.6&&(this.first=!0),this.lp=n.clone(),this.T=(this.T||0)+t;let d=this.first,E=[[0,-.155,.002,.168,.165,.118],[0,-.36,.012,.15,.22,.128]];this.col&&E.push([0,-.05,.004,.112,.105,.112]);let y=_s(0,1,0).applyQuaternion(s).y,A=(1-iu(.2,.95,y))*.9,P=_s(),T=_s(),w=_s(),$=this.q,x=this.gd||(this.gd=new Float32Array(f*3)),S=this.qq||(this.qq=Array.from({length:f},()=>new gn)),O=_s(),j=_s(),W=new gn;for(let U=0;U<this.n;U++){let G=u[U],X=!1,z=[];w.set(...G[0]).applyQuaternion(i).add(n),x[0]=w.x,x[1]=w.y,x[2]=w.z;let J=w.x,Y=w.y,st=w.z;S[0].copy(i);for(let F=1;F<f;F++){let Z=iu(0,.55,F/(f-1));S[F].copy(i).slerp(s,Z),T.set(G[F][0]-G[F-1][0],G[F][1]-G[F-1][1],G[F][2]-G[F-1][2]);let nt=z[F]=T.length();T.applyQuaternion(S[F]),T.multiplyScalar(1-A),T.y-=nt*A,T.setLength(nt),J+=T.x,Y+=T.y,st+=T.z,x[F*3]=J,x[F*3+1]=Y,x[F*3+2]=st}for(let F=3;F<f;F++){P.set(x[F*3]-n.x,x[F*3+1]-n.y,x[F*3+2]-n.z).applyQuaternion(m);for(let[Z,nt,it,ht,vt,pt]of E){let Rt=(P.x-Z)/ht,I=(P.y-nt)/vt,Ht=(P.z-it)/pt,ft=Rt*Rt+I*I+Ht*Ht;if(ft<1){let Ct=1/Math.sqrt(ft||1e-6);P.x=Z+Rt*Ct*ht,P.z=it+Ht*Ct*pt}}P.applyQuaternion(s).add(n),x[F*3]=P.x,x[F*3+1]=P.y,x[F*3+2]=P.z}let B=U*f*3;if(d)for(let F=0;F<f*3;F++)c[B+F]=l[B+F]=x[F];for(let F=0;F<_;F++){c[B]=w.x,c[B+1]=w.y,c[B+2]=w.z;for(let Z=1;Z<f;Z++){let nt=B+Z*3,it=Z/(f-1),ht=21-10*it,vt=ht*ht*p*p,pt=Math.exp(-p*(6.2-1.6*it)),Rt=o*it*(.6+.4*Math.sin(this.T*1.7+U*.6+Z*.3))*p*p;for(let I=0;I<3;I++){let Ht=c[nt+I],ft=(Ht-l[nt+I])*pt;l[nt+I]=Ht,c[nt+I]=Ht+ft+(x[Z*3+I]-Ht)*vt}c[nt]+=Rt}for(let Z=0;Z<3;Z++)for(let nt=1;nt<f;nt++){let it=B+nt*3,ht=c[it]-c[it-3],vt=c[it+1]-c[it-2],pt=c[it+2]-c[it-1],Rt=Math.hypot(ht,vt,pt)||1e-6,I=(Rt-z[nt])/Rt,Ht=nt===1?0:.5,ft=1-Ht;c[it]-=ht*I*ft,c[it+1]-=vt*I*ft,c[it+2]-=pt*I*ft,Ht&&(c[it-3]+=ht*I*Ht,c[it-2]+=vt*I*Ht,c[it-1]+=pt*I*Ht)}for(let Z=1;Z<f;Z++){let nt=B+Z*3,it=Z/(f-1),ht=.006+.13*it*it,vt=c[nt]-x[Z*3],pt=c[nt+1]-x[Z*3+1],Rt=c[nt+2]-x[Z*3+2],I=Math.hypot(vt,pt,Rt);if(I>ht){let Ht=(ht+(I-ht)*.15)/I;c[nt]=x[Z*3]+vt*Ht,c[nt+1]=x[Z*3+1]+pt*Ht,c[nt+2]=x[Z*3+2]+Rt*Ht}}for(let Z=2;Z<f;Z++){let nt=B+Z*3;P.set(c[nt]-n.x,c[nt+1]-n.y,c[nt+2]-n.z).applyQuaternion(m);let it=0;for(let[ht,vt,pt,Rt,I,Ht]of E){let ft=(P.x-ht)/Rt,Ct=(P.y-vt)/I,mt=(P.z-pt)/Ht,ae=ft*ft+Ct*Ct+mt*mt;if(ae<1){let Ft=1/Math.sqrt(ae||1e-6),b=1+(Ft-1)*.6;P.set(ht+ft*b*Rt,vt+Ct*(1+(Ft-1)*.1)*I,pt+mt*b*Ht+(X?1:-1)*.002),it=1}}it&&(P.applyQuaternion(s).add(n),c[nt]=P.x,c[nt+1]=P.y,c[nt+2]=P.z),c[nt+1]<a+.012&&(c[nt+1]=a+.012)}}}if(!d)for(let U=1;U<this.n-1;U++)for(let G=2;G<f;G++){let X=(U*f+G)*3;for(let z=0;z<3;z++){let J=c[X-f*3+z]-l[X-f*3+z],Y=c[X+f*3+z]-l[X+f*3+z],st=c[X+z]-l[X+z];l[X+z]=c[X+z]-(st*.7+(J+Y)*.15)}}this.first=!1;for(let U=0;U<this.n;U++){let G=u[U],X=U*f*3;for(let z=0;z<f;z++){let J=Math.max(z-1,0),Y=Math.min(z+1,f-1),st=(U*f+z)*12;z===0?$.copy(i):(W.copy(i).slerp(s,iu(0,.55,z/(f-1))),O.set(G[Y][0]-G[J][0],G[Y][1]-G[J][1],G[Y][2]-G[J][2]).applyQuaternion(W).normalize(),j.set(c[X+Y*3]-c[X+J*3],c[X+Y*3+1]-c[X+J*3+1],c[X+Y*3+2]-c[X+J*3+2]).normalize(),$.setFromUnitVectors(O,j).multiply(W)),h[st]=c[X+z*3],h[st+1]=c[X+z*3+1],h[st+2]=c[X+z*3+2],h[st+3]=1,h[st+4]=$.x,h[st+5]=$.y,h[st+6]=$.z,h[st+7]=$.w}}this.tx.needsUpdate=!0;let R=this.U,L=this.HU;if(r&&R.G.value.copy(r),this.flat)R.P0.value.copy(n),R.D0.value.set(0,-1/.362,0).applyQuaternion(i);else{let U=L.roll.value+L.tilt.value;R.P0.value.copy(L.pos.value),R.D0.value.copy(L.rt.value).multiplyScalar(-Math.sin(U)).addScaledVector(L.upv.value,-Math.cos(U)).multiplyScalar(1/L.size.value)}}};var ia=typeof self<"u"?self:{};function h0(e){t:{for(var t=["CLOSURE_FLAGS"],n=ia,i=0;i<t.length;i++)if((n=n[t[i]])==null){t=null;break t}t=n}return(e=t&&t[e])!=null&&e}function js(){throw Error("Invalid UTF8")}function cm(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var Sc,su,oM=typeof TextDecoder<"u",aM,cM=typeof TextEncoder<"u";function u0(e){if(cM)e=(aM||=new TextEncoder).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(128>t)i[n++]=t;else{if(2048>t)i[n++]=t>>6|192;else{if(55296<=t&&57343>=t){if(56319>=t&&s<e.length){let r=e.charCodeAt(++s);if(56320<=r&&57343>=r){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}var Qo,f0=h0(610401301),lM=h0(188588736),lm=ia.navigator;function pu(e){return!!f0&&!!Qo&&Qo.brands.some((({brand:t})=>t&&t.indexOf(e)!=-1))}function Qn(e){var t;return(t=ia.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(e)!=-1}function ys(){return!!f0&&!!Qo&&0<Qo.brands.length}function ru(){return ys()?pu("Chromium"):(Qn("Chrome")||Qn("CriOS"))&&!(!ys()&&Qn("Edge"))||Qn("Silk")}function Ou(e){return Ou[" "](e),e}Qo=lm&&lm.userAgentData||null,Ou[" "]=function(){};var hM=!ys()&&(Qn("Trident")||Qn("MSIE"));!Qn("Android")||ru(),ru(),Qn("Safari")&&(ru()||!ys()&&Qn("Coast")||!ys()&&Qn("Opera")||!ys()&&Qn("Edge")||(ys()?pu("Microsoft Edge"):Qn("Edg/"))||ys()&&pu("Opera"));var d0={},Wo=null;function uM(e){var t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,o){function a(m){for(;c<r.length;){var g=r.charAt(c++),_=Wo[g];if(_!=null)return _;if(!/^[\s\xa0]*$/.test(g))throw Error("Unknown base64 encoding at char: "+g)}return m}p0();for(var c=0;;){var l=a(-1),h=a(0),u=a(64),f=a(64);if(f===64&&l===-1)break;o(l<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),f!=64&&o(u<<6&192|f))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function p0(){if(!Wo){Wo={};for(var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"],n=0;5>n;n++){var i=e.concat(t[n].split(""));d0[n]=i;for(var s=0;s<i.length;s++){var r=i[s];Wo[r]===void 0&&(Wo[r]=s)}}}}var m0=typeof Uint8Array<"u",g0=!hM&&typeof btoa=="function";function hm(e){if(!g0){var t;t===void 0&&(t=0),p0(),t=d0[t];var n=Array(Math.floor(e.length/3)),i=t[64]||"";let c=0,l=0;for(;c<e.length-2;c+=3){var s=e[c],r=e[c+1],o=e[c+2],a=t[s>>2];s=t[(3&s)<<4|r>>4],r=t[(15&r)<<2|o>>6],o=t[63&o],n[l++]=a+s+r+o}switch(a=0,o=i,e.length-c){case 2:o=t[(15&(a=e[c+1]))<<2]||i;case 1:e=e[c],n[l]=t[e>>2]+t[(3&e)<<4|a>>4]+o+i}return n.join("")}for(t="",n=0,i=e.length-10240;n<i;)t+=String.fromCharCode.apply(null,e.subarray(n,n+=10240));return t+=String.fromCharCode.apply(null,n?e.subarray(n):e),btoa(t)}var um=/[-_.]/g,fM={"-":"+",_:"/",".":"="};function dM(e){return fM[e]||""}function _0(e){if(!g0)return uM(e);um.test(e)&&(e=e.replace(um,dM)),e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function sa(e){return m0&&e!=null&&e instanceof Uint8Array}var pM;function Yc(){return pM||=new Uint8Array(0)}var jr={},mM;function v0(e){if(e!==jr)throw Error("illegal external caller")}function nr(){return mM||=new Qi(null,jr)}function Bu(e){v0(jr);var t=e.g;return(t=t==null||sa(t)?t:typeof t=="string"?_0(t):null)==null?t:e.g=t}var Qi=class{constructor(e,t){if(v0(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}h(){let e=Bu(this);return e?new Uint8Array(e):Yc()}};function x0(e,t){return Error(`Invalid wire type: ${e} (at position ${t})`)}function ku(){return Error("Failed to read varint, encoding is invalid.")}function y0(e,t){return Error(`Tried to read past the end of the data ${t} > ${e}`)}function zu(e){if(typeof e=="string")return{buffer:_0(e),P:!1};if(Array.isArray(e))return{buffer:new Uint8Array(e),P:!1};if(e.constructor===Uint8Array)return{buffer:e,P:!1};if(e.constructor===ArrayBuffer)return{buffer:new Uint8Array(e),P:!1};if(e.constructor===Qi)return{buffer:Bu(e)||Yc(),P:!0};if(e instanceof Uint8Array)return{buffer:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),P:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function Hu(){return typeof BigInt=="function"}var gM=typeof Uint8Array.prototype.slice=="function",M0,ye=0,We=0;function Ks(e){let t=0>e,n=(e=Math.abs(e))>>>0;if(e=Math.floor((e-n)/4294967296),t){let[i,s]=Wu(n,e);e=s,n=i}ye=n>>>0,We=e>>>0}function Vu(e){let t=M0||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+e,!0),We=0,ye=t.getUint32(0,!0)}function mu(e,t){return 4294967296*t+(e>>>0)}function Gu(e,t){let n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),e=mu(e,t),n?-e:e}function Fc(e,t){if(e>>>=0,2097151>=(t>>>=0))var n=""+(4294967296*t+e);else Hu()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,1e7<=e&&(n+=Math.floor(e/1e7),e%=1e7),1e7<=n&&(t+=Math.floor(n/1e7),n%=1e7),n=t+fm(n)+fm(e));return n}function fm(e){return e=String(e),"0000000".slice(e.length)+e}function b0(){var e=ye,t=We;if(2147483648&t)if(Hu())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=Wu(e,t);e="-"+Fc(n,i)}else e=Fc(e,t);return e}function Zc(e){if(16>e.length)Ks(Number(e));else if(Hu())e=BigInt(e),ye=Number(e&BigInt(4294967295))>>>0,We=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");We=ye=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));We*=1e6,ye=1e6*ye+r,4294967296<=ye&&(We+=Math.trunc(ye/4294967296),We>>>=0,ye>>>=0)}if(t){let[i,s]=Wu(ye,We);ye=i,We=s}}}function Wu(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function Xu(e,t){let n,i=0,s=0,r=0,o=e.h,a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(32>r&&128&n);for(32<r&&(s|=(127&n)>>4),r=3;32>r&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(Qs(e,a),128>n)return t(i>>>0,s>>>0);throw ku()}function qu(e){let t=0,n=e.g,i=n+10,s=e.h;for(;n<i;){let r=s[n++];if(t|=r,(128&r)==0)return Qs(e,n),!!(127&t)}throw ku()}function bs(e){let t=e.h,n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw ku();return Qs(e,n),s}function Ss(e){return bs(e)>>>0}function gu(e){var t=e.h;let n=e.g,i=t[n],s=t[n+1],r=t[n+2];return t=t[n+3],Qs(e,e.g+4),(i<<0|s<<8|r<<16|t<<24)>>>0}function _u(e){var t=gu(e);e=2*(t>>31)+1;let n=t>>>23&255;return t&=8388607,n==255?t?NaN:1/0*e:n==0?e*Math.pow(2,-149)*t:e*Math.pow(2,n-150)*(t+Math.pow(2,23))}function _M(e){return bs(e)}function ou(e,t,{ca:n=!1}={}){e.ca=n,t&&(t=zu(t),e.h=t.buffer,e.m=t.P,e.j=0,e.l=e.h.length,e.g=e.j)}function Qs(e,t){if(e.g=t,t>e.l)throw y0(e.l,t)}function S0(e,t){if(0>t)throw Error(`Tried to read a negative byte length: ${t}`);let n=e.g,i=n+t;if(i>e.l)throw y0(t,e.l-n);return e.g=i,n}function E0(e,t){if(t==0)return nr();var n=S0(e,t);return e.ca&&e.m?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?Yc():gM?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?nr():new Qi(n,jr)}var dm=[];function w0(e){var t=e.g;if(t.g==t.l)return!1;e.l=e.g.g;var n=Ss(e.g);if(t=n>>>3,!(0<=(n&=7)&&5>=n))throw x0(n,e.l);if(1>t)throw Error(`Invalid field number: ${t} (at position ${e.l})`);return e.m=t,e.h=n,!0}function Rc(e){switch(e.h){case 0:e.h!=0?Rc(e):qu(e.g);break;case 1:Qs(e=e.g,e.g+8);break;case 2:if(e.h!=2)Rc(e);else{var t=Ss(e.g);Qs(e=e.g,e.g+t)}break;case 5:Qs(e=e.g,e.g+4);break;case 3:for(t=e.m;;){if(!w0(e))throw Error("Unmatched start-group tag: stream EOF");if(e.h==4){if(e.m!=t)throw Error("Unmatched end-group tag");break}Rc(e)}break;default:throw x0(e.h,e.l)}}function ra(e,t,n){let i=e.g.l,s=Ss(e.g),r=e.g.g+s,o=r-i;if(0>=o&&(e.g.l=r,n(t,e,void 0,void 0,void 0),o=r-e.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return e.g.g=r,e.g.l=i,t}function Yu(e){var t=Ss(e.g),n=S0(e=e.g,t);if(e=e.h,oM){var i,s=e;(i=su)||(i=su=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(Sc===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Sc=!0}catch{Sc=!1}}throw!Sc&&(su=void 0),a}}else{t=(r=n)+t,n=[];let a,c=null;for(;r<t;){var o=e[r++];128>o?n.push(o):224>o?r>=t?js():(a=e[r++],194>o||(192&a)!=128?(r--,js()):n.push((31&o)<<6|63&a)):240>o?r>=t-1?js():(a=e[r++],(192&a)!=128||o===224&&160>a||o===237&&160<=a||(192&(i=e[r++]))!=128?(r--,js()):n.push((15&o)<<12|(63&a)<<6|63&i)):244>=o?r>=t-2?js():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,js()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):js(),8192<=n.length&&(c=cm(c,n),n.length=0)}r=cm(c,n)}return r}function A0(e){let t=Ss(e.g);return E0(e.g,t)}function $c(e,t,n){var i=Ss(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var Ec=[];function pm(e){return e?/^\d+$/.test(e)?(Zc(e),new mm(ye,We)):null:vM||=new mm(0,0)}var mm=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},vM;function gm(e){return e?/^-?\d+$/.test(e)?(Zc(e),new _m(ye,We)):null:xM||=new _m(0,0)}var _m=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},xM;function Oc(e,t,n){for(;0<n||127<t;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function oa(e,t){for(;127<t;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function Jc(e,t){if(0<=t)oa(e,t);else{for(let n=0;9>n;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function ta(e,t){e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Kr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function ni(e,t,n){oa(e.g,8*t+n)}function Zu(e,t){return ni(e,t,2),t=e.g.end(),Kr(e,t),t.push(e.h),t}function $u(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;127<n;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function jc(e,t,n){ni(e,t,2),oa(e.g,n.length),Kr(e,e.g.end()),Kr(e,n)}function vu(e,t,n,i){n!=null&&(t=Zu(e,t),i(n,e),$u(e,t))}var Es=class{constructor(t,n,i,s){this.g=t,this.h=n,this.l=i,this.pa=s}};function Vn(e){return Array.prototype.slice.call(e)}function Kc(e){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?Symbol():e}var Ai=Kc(),vm=Kc("0di"),au=Kc("2ex"),xm=Kc("0dg"),Ju=Ai?(e,t)=>{e[Ai]|=t}:(e,t)=>{e.g!==void 0?e.g|=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}})},Bc=Ai?(e,t)=>{e[Ai]&=~t}:(e,t)=>{e.g!==void 0&&(e.g&=~t)};function hn(e,t,n){return n?e|t:e&~t}var Ne=Ai?e=>0|e[Ai]:e=>0|e.g,oe=Ai?e=>e[Ai]:e=>e.g,Ue=Ai?(e,t)=>(e[Ai]=t,e):(e,t)=>(e.g!==void 0?e.g=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}}),e);function oo(e){return Ju(e,34),e}function yM(e,t){Ue(t,-14591&(0|e))}function xu(e,t){Ue(t,-14557&(34|e))}function T0(e){return(e=e>>14&1023)===0?536870912:e}var ju,aa={},R0={};function ym(e){return!(!e||typeof e!="object"||e.Ja!==R0)}function Ku(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&e.constructor===Object}function Qu(e,t,n){if(e!=null){if(typeof e=="string")e=e?new Qi(e,jr):nr();else if(e.constructor!==Qi)if(sa(e))e=e.length?new Qi(n?e:new Uint8Array(e),jr):nr();else{if(!t)throw Error();e=void 0}}return e}function kc(e,t,n){if(!Array.isArray(e)||e.length)return!1;let i=Ne(e);return!!(1&i)||!(!t||!(Array.isArray(t)?t.includes(n):t.has(n)))&&(Ue(e,1|i),!0)}var Mm=[];function Pi(e){if(2&e)throw Error()}Ue(Mm,55),ju=Object.freeze(Mm);var zc=class e{constructor(t,n,i){this.l=0,this.g=t,this.h=n,this.m=i}next(){if(this.l<this.g.length){let t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new e(this.g,this.h,this.m)}},Ms,MM,bM;function C0(e,t){(t=Ms?t[Ms]:void 0)&&(e[Ms]=Vn(t))}function P0(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function L0(){let e=Error();P0(e,"incident"),(function(t){ia.setTimeout((()=>{throw t}),0)})(e)}function yu(e){return P0(e=Error(e),"warning"),e}function Cs(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function I0(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}Object.freeze(new class{}),Object.freeze(new class{});var SM=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Qc(e){let t=typeof e;return t==="number"?Number.isFinite(e):t==="string"&&SM.test(e)}function ao(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?0|e:void 0}function EM(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?e>>>0:void 0}function bm(e){return e[0]!=="-"&&(20>e.length||e.length===20&&184467>Number(e.substring(0,6)))}function D0(e){return e[0]==="-"?20>e.length||e.length===20&&-922337<Number(e.substring(0,7)):19>e.length||e.length===19&&922337>Number(e.substring(0,6))}function tf(e){return e=Math.trunc(e),Number.isSafeInteger(e)||(Ks(e),e=Gu(ye,We)),e}function ef(e){var t=Math.trunc(Number(e));return Number.isSafeInteger(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),D0(e)||(Zc(e),e=b0()),e)}function Hc(e){return e==null?e:Qc(e)?typeof e=="number"?tf(e):ef(e):void 0}function ca(e){if(typeof e!="string")throw Error();return e}function co(e){if(e!=null&&typeof e!="string")throw Error();return e}function tr(e){return e==null||typeof e=="string"?e:void 0}function nf(e,t,n,i){if(e!=null&&typeof e=="object"&&e.X===aa)return e;if(!Array.isArray(e))return n?2&i?(e=t[vm])?t=e:(oo((e=new t).s),t=t[vm]=e):t=new t:t=void 0,t;let s=n=Ne(e);return s===0&&(s|=32&i),s|=2&i,s!==n&&Ue(e,s),new t(e)}function wM(e,t,n){if(t){var i=!!i;if(!Qc(t=e))throw yu("int64");typeof t=="string"?i=ef(t):i?(i=Math.trunc(t),Number.isSafeInteger(i)?i=String(i):D0(t=String(i))?i=t:(Ks(i),i=b0())):i=tf(t)}else i=Hc(e);return typeof(n=(e=i)==null?n?0:void 0:e)=="string"&&(i=+n,Number.isSafeInteger(i))?i:n}var Vc,sf,AM;function Gc(e){switch(typeof e){case"boolean":return sf||=[0,void 0,!0];case"number":return 0<e?void 0:e===0?AM||=[0,void 0]:[-e,void 0];case"string":return[0,e];case"object":return e}}function er(e,t){return U0(e,t[0],t[1])}function U0(e,t,n){if(e==null&&(e=Vc),Vc=void 0,e==null){var i=96;n?(e=[n],i|=512):e=[],t&&(i=-16760833&i|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(2048&(i=Ne(e)))throw Error("farr");if(64&i)return e;if(i|=64,n&&(i|=512,n!==e[0]))throw Error("mid");t:{let s=(n=e).length;if(s){let r=s-1;if(Ku(n[r])){if(1024<=(t=r-(+!!(512&(i|=256))-1)))throw Error("pvtlmt");i=-16760833&i|(1023&t)<<14;break t}}if(t){if(1024<(t=Math.max(t,s-(+!!(512&i)-1))))throw Error("spvt");i=-16760833&i|(1023&t)<<14}}}return Ue(e,i),e}var TM={},RM=(function(){try{return Ou(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),qo=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}},CM=RM?(Object.setPrototypeOf(qo.prototype,Map.prototype),Object.defineProperties(qo.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),qo):class extends Map{constructor(){super()}};function Sm(e){return e}function cu(e){if(2&e.N)throw Error("Cannot mutate an immutable Map")}var ei=class extends CM{constructor(e,t,n=Sm,i=Sm){super();let s=Ne(e);s|=64,Ue(e,s),this.N=s,this.U=t,this.S=n,this.Z=this.U?PM:i;for(let r=0;r<e.length;r++){let o=e[r],a=n(o[0],!1,!0),c=o[1];t?c===void 0&&(c=null):c=i(o[1],!1,!0,void 0,void 0,s),super.set(a,c)}}oa(e=Em){if(this.size!==0)return this.Y(e)}Y(e=Em){let t=[],n=super.entries();for(var i;!(i=n.next()).done;)(i=i.value)[0]=e(i[0]),i[1]=e(i[1]),t.push(i);return t}clear(){cu(this),super.clear()}delete(e){return cu(this),super.delete(this.S(e,!0,!1))}entries(){var e=this.na();return new zc(e,LM,this)}keys(){return this.Ia()}values(){var e=this.na();return new zc(e,ei.prototype.get,this)}forEach(e,t){super.forEach(((n,i)=>{e.call(t,this.get(i),i,this)}))}set(e,t){return cu(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.Z(t,!0,!0,this.U,!1,this.N))}Oa(e){let t=this.S(e[0],!1,!0);e=e[1],e=this.U?e===void 0?null:e:this.Z(e,!1,!0,void 0,!1,this.N),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.U;return n?((n=this.Z(t,!1,!0,n,this.ta,this.N))!==t&&super.set(e,n),n):t}}na(){return Array.from(super.keys())}Ia(){return super.keys()}[Symbol.iterator](){return this.entries()}};function PM(e,t,n,i,s,r){return e=nf(e,i,n,r),s&&(e=el(e)),e}function Em(e){return e}function LM(e){return[e,this.get(e)]}var IM;function wm(){return IM||=new ei(oo([]),void 0,void 0,void 0,TM)}function rf(e,t,n,i,s){if(e!=null){if(Array.isArray(e))e=kc(e,void 0,0)?void 0:s&&2&Ne(e)?e:tl(e,t,n,i!==void 0,s);else if(Ku(e)){let r={};for(let o in e)r[o]=rf(e[o],t,n,i,s);e=r}else e=t(e,i);return e}}function tl(e,t,n,i,s){let r=i||n?Ne(e):0;i=i?!!(32&r):void 0;let o=Vn(e);for(let a=0;a<o.length;a++)o[a]=rf(o[a],t,n,i,s);return n&&(C0(o,e),n(r,o)),o}function DM(e){return rf(e,of,void 0,void 0,!1)}function of(e){return e.X===aa?e.toJSON():e instanceof ei?e.oa(DM):(function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(kc(t,void 0,0))return}else{if(sa(t))return hm(t);if(t instanceof Qi){let n=t.g;return n==null?"":typeof n=="string"?n:t.g=hm(n)}if(t instanceof ei)return t.oa()}}return t})(e)}function Mu(e,t,n=xu){if(e!=null){if(m0&&e instanceof Uint8Array)return t?e:new Uint8Array(e);if(Array.isArray(e)){var i=Ne(e);return 2&i||(t&&=i===0||!!(32&i)&&!(64&i||!(16&i)),e=t?Ue(e,-12293&(34|i)):tl(e,Mu,4&i?xu:n,!0,!0)),e}return e.X===aa?(n=e.s,e=2&(i=oe(n))?e:af(e,n,i,!0)):e instanceof ei&&!(2&e.N)&&(n=oo(e.Y(Mu)),e=new ei(n,e.U,e.S,e.Z)),e}}function af(e,t,n,i){return e=e.constructor,Vc=t=N0(t,n,i),t=new e(t),Vc=void 0,t}function N0(e,t,n){let i=n||2&t?xu:yM,s=!!(32&t);return e=(function(r,o,a){let c=Vn(r);var l=c.length;let h=256&o?c[l-1]:void 0;for(l+=h?-1:0,o=512&o?1:0;o<l;o++)c[o]=a(c[o]);if(h){o=c[o]={};for(let u in h)o[u]=a(h[u])}return C0(c,r),c})(e,t,(r=>Mu(r,s,i))),Ju(e,32|(n?2:0)),e}function el(e){let t=e.s,n=oe(t);return 2&n?af(e,t,n,!1):e}function F0(e,t,n,i){return!(4&t)||n!=null&&(!i&&n===0&&(4096&t||8192&t)&&5>(e.constructor[xm]=1+(0|e.constructor[xm]))&&L0(),n!==0&&!(n&t))}function ws(e,t){return Li(e=e.s,oe(e),t)}function Am(e,t,n,i){if(!(0>(t=i+(+!!(512&t)-1))||t>=e.length||t>=n))return e[t]}function Li(e,t,n,i){if(n===-1)return null;let s=T0(t);if(!(n>=s)){var r=e.length;return i&&256&t&&(i=e[r-1][n])!=null?(Am(e,t,s,n)&&au!=null&&(4<=(t=(e=bM??={})[au]||0)||(e[au]=t+1,L0())),i):Am(e,t,s,n)}return 256&t?e[e.length-1][n]:void 0}function pe(e,t,n,i){let s=e.s,r=oe(s);return Pi(r),Me(s,r,t,n,i),e}function Me(e,t,n,i,s){let r=T0(t);if(n>=r||s){let o=t;if(256&t)s=e[e.length-1];else{if(i==null)return o;s=e[r+(+!!(512&t)-1)]={},o|=256}return s[n]=i,n<r&&(e[n+(+!!(512&t)-1)]=void 0),o!==t&&Ue(e,o),o}return e[n+(+!!(512&t)-1)]=i,256&t&&n in(e=e[e.length-1])&&delete e[n],t}function lo(e,t,n,i,s){var r=2&t;let o=Li(e,t,n,s);Array.isArray(o)||(o=ju);let a=!(2&i);i=!(1&i);let c=!!(32&t),l=Ne(o);return l!==0||!c||r||a?1&l||(l|=1,Ue(o,l)):(l|=33,Ue(o,l)),r?(e=!1,2&l||(oo(o),e=!!(4&l)),(i||e)&&Object.freeze(o)):(r=!!(2&l)||!!(2048&l),i&&r?(o=Vn(o),i=1,c&&!a&&(i|=32),Ue(o,i),Me(e,t,n,o,s)):a&&32&l&&!r&&Bc(o,32)),o}function Cc(e,t){e=e.s;let n=oe(e),i=Li(e,n,t),s=Cs(i);return s!=null&&s!==i&&Me(e,n,t,s),s}function O0(e){e=e.s;let t=oe(e),n=Li(e,t,1),i=Qu(n,!0,!!(34&t));return i!=null&&i!==n&&Me(e,t,1,i),i}function $r(e,t,n){let i=e.s,s=oe(i),r=2&s?1:2,o=B0(i,s,t);var a=Ne(o);if(F0(e,a,void 0,!1)){(4&a||Object.isFrozen(o))&&(o=Vn(o),a=ir(a,s),s=Me(i,s,t,o));let c=e=0;for(;e<o.length;e++){let l=n(o[e]);l!=null&&(o[c++]=l)}c<e&&(o.length=c),a=hn(a=k0(a,s),20,!0),a=hn(a,4096,!1),a=hn(a,8192,!1),Ue(o,a),2&a&&Object.freeze(o)}return Yo(a)||(n=a,(a=(e=r===1||r===4&&!!(32&a))?hn(a,2,!0):Qr(a,s,!1))!==n&&Ue(o,a),e&&Object.freeze(o)),r===2&&Yo(a)&&(o=Vn(o),a=Qr(a=ir(a,s),s,!1),Ue(o,a),Me(i,s,t,o)),o}function B0(e,t,n){return e=Li(e,t,n),Array.isArray(e)?e:ju}function k0(e,t){return e===0&&(e=ir(e,t)),hn(e,1,!0)}function Yo(e){return!!(2&e)&&!!(4&e)||!!(2048&e)}function z0(e){e=Vn(e);for(let t=0;t<e.length;t++){let n=e[t]=Vn(e[t]);Array.isArray(n[1])&&(n[1]=oo(n[1]))}return e}function Wc(e,t,n){{let a=e.s,c=oe(a);if(Pi(c),n==null)Me(a,c,t);else{var i,s=Ne(n),r=s,o=!!(2&s)||Object.isFrozen(n);if((i=!o)&&(i=!1),F0(e,s))for(s=21,o&&(n=Vn(n),r=0,s=Qr(s=ir(s,c),c,!0)),e=0;e<n.length;e++)n[e]=ca(n[e]);i&&(n=Vn(n),r=0,s=Qr(s=ir(s,c),c,!0)),s!==r&&Ue(n,s),Me(a,c,t,n)}}}function bu(e,t,n,i){e=e.s;let s=oe(e);Pi(s),Me(e,s,t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function la(e,t,n,i){let s=oe(e);Pi(s),e=lo(e,s,t,2),i=n(i,!!(4&(t=Ne(e)))&&!!(4096&t)),e.push(i)}function UM(e){return e}function lu(e,t){return cf(e=e.s,oe(e),Eg)===t?t:-1}function cf(e,t,n){let i=0;for(let s=0;s<n.length;s++){let r=n[s];Li(e,t,r)!=null&&(i!==0&&(t=Me(e,t,i)),i=r)}return i}function lf(e,t,n,i){let s=oe(e);Pi(s);let r=Li(e,s,n,i),o;if(r!=null&&r.X===aa)return(t=el(r))!==r&&Me(e,s,n,t,i),t.s;if(Array.isArray(r)){let a=Ne(r);o=2&a?N0(r,a,!1):r,o=er(o,t)}else o=er(void 0,t);return o!==r&&Me(e,s,n,o,i),o}function H0(e,t,n,i){e=e.s;let s=oe(e),r=Li(e,s,n,i);return(t=nf(r,t,!1,s))!==r&&t!=null&&Me(e,s,n,t,i),t}function Qt(e,t,n,i=!1){if((t=H0(e,t,n,i))==null)return t;e=e.s;let s=oe(e);if(!(2&s)){let r=el(t);r!==t&&Me(e,s,n,t=r,i)}return t}function V0(e,t,n,i,s,r){var o=2,a=!!(2&t);o=a?1:o,s=!!s,r&&=!a,a=B0(e,t,i);var c=Ne(a);let l=!!(4&c);if(!l){var h=a,u=t;let f=!!(2&(c=k0(c,t)));f&&(u=hn(u,2,!0));let m=!f,g=!0,_=0,p=0;for(;_<h.length;_++){let d=nf(h[_],n,!1,u);if(d instanceof n){if(!f){let E=!!(2&Ne(d.s));m&&=!E,g&&=E}h[p++]=d}}p<_&&(h.length=p),c=hn(c,4,!0),c=hn(c,16,g),c=hn(c,8,m),Ue(h,c),f&&Object.freeze(h)}if(r&&!(8&c||!a.length&&(o===1||o===4&&32&c))){for(Yo(c)&&(a=Vn(a),c=ir(c,t),t=Me(e,t,i,a)),n=a,r=c,h=0;h<n.length;h++)(c=n[h])!==(u=el(c))&&(n[h]=u);r=hn(r,8,!0),r=hn(r,16,!n.length),Ue(n,r),c=r}return Yo(c)||(n=c,(c=(r=o===1||o===4&&!!(32&c))?hn(c,!a.length||16&c&&(!l||32&c)?2:2048,!0):Qr(c,t,s))!==n&&Ue(a,c),r&&Object.freeze(a)),o===2&&Yo(c)&&(a=Vn(a),c=Qr(c=ir(c,t),t,s),Ue(a,c),Me(e,t,i,a)),a}function es(e,t,n){e=e.s;let i=oe(e);return V0(e,i,t,n,!1,!(2&i))}function At(e,t,n,i,s){return i==null&&(i=void 0),pe(e,n,i,s)}function Zo(e,t,n,i){i==null&&(i=void 0),e=e.s;let s=oe(e);Pi(s),(n=cf(e,s,n))&&n!==t&&i!=null&&(s=Me(e,s,n)),Me(e,s,t,i)}function ir(e,t){return e=hn(e,2,!!(2&t)),e=hn(e,32,!0),hn(e,2048,!1)}function Qr(e,t,n){return 32&t&&n||(e=hn(e,32,!1)),e}function Xc(e,t,n,i){e=e.s;let s=oe(e);Pi(s),t=V0(e,s,n,t,!0),n=i??new n,t.push(n),2&Ne(n.s)?Bc(t,8):Bc(t,16)}function ti(e,t){return ao(ws(e,t))}function di(e,t){return e??t}function ke(e,t){return di(Cc(e,t),0)}function Ti(e,t){return di(tr(ws(e,t)),"")}function ea(e,t,n){if(n!=null&&typeof n!="boolean")throw e=typeof n,Error(`Expected boolean but got ${e!="object"?e:n?Array.isArray(n)?"array":e:"null"}: ${n}`);pe(e,t,n)}function Ri(e,t,n){if(n!=null){if(typeof n!="number"||!Number.isFinite(n))throw yu("int32");n|=0}pe(e,t,n)}function yt(e,t,n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);pe(e,t,n)}function pi(e,t,n){t.g?t.m(e,t.g,t.h,n,!0):t.m(e,t.h,n,!0)}ei.prototype.toJSON=void 0,ei.prototype.Ja=R0;var xt=class{constructor(e,t){this.s=U0(e,t)}toJSON(){return G0(this,tl(this.s,of,void 0,void 0,!1),!0)}l(){var e=kb;return e.g?e.l(this,e.g,e.h,!0):e.l(this,e.h,e.defaultValue,!0)}clone(){let e=this.s;return af(this,e,oe(e),!1)}P(){return!!(2&Ne(this.s))}};function G0(e,t,n){var i=lM?void 0:e.constructor.B;let s=oe(n?e.s:t);if(!(e=t.length))return t;let r,o;if(Ku(n=t[e-1])){t:{var a=n;let h={},u=!1;for(var c in a){let f=a[c];if(Array.isArray(f)){let m=f;(kc(f,i,+c)||ym(f)&&f.size===0)&&(f=null),f!=m&&(u=!0)}f!=null?h[c]=f:u=!0}if(u){for(var l in h){a=h;break t}a=null}}a!=n&&(r=!0),e--}for(c=+!!(512&s)-1;0<e&&(n=t[l=e-1],l-=c,n==null||kc(n,i,l)||ym(n)&&n.size===0);e--)o=!0;return(r||o)&&(t=Array.prototype.slice.call(t,0,e),a&&t.push(a)),t}function W0(e){return Array.isArray(e)?e[0]instanceof Es?e:[XM,e]:[e,void 0]}function ho(e,t){if(Array.isArray(t)){var n=Ne(t);if(4&n)return t;for(var i=0,s=0;i<t.length;i++){let r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),Ue(t,-12289&(5|n)),2&n&&Object.freeze(t),t}}xt.prototype.X=aa,xt.prototype.toString=function(){return G0(this,this.s,!1).toString()};var Tm=Symbol();function hf(e){let t=e[Tm];if(!t){let n=q0(e),i=ff(e),s=i.l;t=s?(r,o)=>s(r,o,i):(r,o)=>{for(;w0(o)&&o.h!=4;){var a=o.m,c=i[a];if(!c){var l=i.ea;l&&(l=l[a])&&(c=i[a]=NM(l))}c&&c(o,r,a)||(a=(c=o).l,Rc(c),c.ia?c=void 0:(l=c.g.g-a,c.g.g=a,c=E0(c.g,l)),a=r,c&&(Ms||=Symbol(),(l=a[Ms])?l.push(c):a[Ms]=[c]))}n===X0||n===Pc||n.j||(r[MM||=Symbol()]=n)},e[Tm]=t}return t}function NM(e){let t=(e=W0(e))[0].g;if(e=e[1]){let n=hf(e),i=ff(e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}var $o=class{},X0,Pc,Jo=Symbol();function FM(e,t,n){let i=n[1],s;if(i){let r=i[Jo];s=r?r.T:Gc(i[0]),e[t]=r??i}s&&s===sf?(e.g||(e.g=new Set)).add(t):n[0]&&(e.h||(e.h=new Set)).add(t)}function Rm(e,t){return[e.l,!t||0<t[0]?void 0:t]}function q0(e){var t=e[Jo];if(t)return t;if(!(t=uf(e,e[Jo]=new $o,Rm,Rm,FM)).ea&&!t.h&&!t.g){let n=!0;for(let i in t)isNaN(i)||(n=!1);n?(Gc(e[0])===sf?Pc?t=Pc:((t=new $o).T=Gc(!0),t=Pc=t):t=X0||=new $o,t=e[Jo]=t):t.j=!0}return t}function OM(e,t,n){e[t]=n}function uf(e,t,n,i,s=OM){t.T=Gc(e[0]);let r=0;var o=e[++r];o&&o.constructor===Object&&(t.ea=o,typeof(o=e[++r])=="function"&&(t.l=o,t.m=e[++r],o=e[++r]));let a={};for(;Array.isArray(o)&&typeof o[0]=="number"&&0<o[0];){for(var c=0;c<o.length;c++)a[o[c]]=o;o=e[++r]}for(c=1;o!==void 0;){let u;typeof o=="number"&&(c+=o,o=e[++r]);var l=void 0;if(o instanceof Es?u=o:(u=qM,r--),u.pa){o=e[++r],l=e;var h=r;typeof o=="function"&&(o=o(),l[h]=o),l=o}for(h=c+1,typeof(o=e[++r])=="number"&&0>o&&(h-=o,o=e[++r]);c<h;c++){let f=a[c];s(t,c,l?i(u,l,f):n(u,f))}}return t}var Cm=Symbol();function Y0(e){let t=e[Cm];if(!t){let n=nl(e);t=(i,s)=>$0(i,s,n),e[Cm]=t}return t}var Su=Symbol();function BM(e){return e.h}function kM(e,t){let n,i,s=e.h;return(r,o,a)=>s(r,o,a,i||=nl(t).T,n||=Y0(t))}function nl(e){let t=e[Su];return t||(t=uf(e,e[Su]={},BM,kM),Z0(e),t)}var Eu=Symbol();function zM(e,t){let n=e.g;return t?(i,s,r)=>n(i,s,r,t):n}function HM(e,t,n){let i=e.g,s,r;return(o,a,c)=>i(o,a,c,r||=ff(t).T,s||=hf(t),n)}function ff(e){let t=e[Eu];return t||(q0(e),t=uf(e,e[Eu]={},zM,HM),Z0(e),t)}function Z0(e){Eu in e&&Jo in e&&Su in e&&(e.length=0)}function Pm(e,t){var n=e[t];if(n)return n;if((n=e.ea)&&(n=n[t])){var i=(n=W0(n))[0].h;if(n=n[1]){let s=Y0(n),r=nl(n).T;n=(n=e.m)?n(r,s):(o,a,c)=>i(o,a,c,r,s)}else n=i;return e[t]=n}}function $0(e,t,n){for(var i=oe(e),s=+!!(512&i)-1,r=e.length,o=512&i?1:0,a=r+(256&i?-1:0);o<a;o++){let c=e[o];if(c==null)continue;let l=o-s,h=Pm(n,l);h&&h(t,c,l)}if(256&i){i=e[r-1];for(let c in i)s=+c,Number.isNaN(s)||(r=i[c])!=null&&(a=Pm(n,s))&&a(t,r,s)}if(e=Ms?e[Ms]:void 0)for(Kr(t,t.g.end()),n=0;n<e.length;n++)Kr(t,Bu(e[n])||Yc())}function Cn(e,t){return new Es(e,t,!1,!1)}function uo(e,t){return new Es(e,t,!0,!1)}function il(e,t){return new Es(e,t,!1,!0)}function Pn(e,t,n){Me(e,oe(e),t,n)}var VM=il((function(e,t,n,i,s){return e.h===2&&(e=ra(e,er([void 0,void 0],i),s),Pi(i=oe(t)),(s=Li(t,i,n))instanceof ei?(2&s.N)!=0?((s=s.Y()).push(e),Me(t,i,n,s)):s.Oa(e):Array.isArray(s)?(2&Ne(s)&&Me(t,i,n,s=z0(s)),s.push(e)):Me(t,i,n,[e]),!0)}),(function(e,t,n,i,s){if(t instanceof ei)t.forEach(((r,o)=>{vu(e,n,er([o,r],i),s)}));else if(Array.isArray(t))for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&vu(e,n,er(o,i),s)}}));function J0(e,t,n){t:if(t!=null){if(Qc(t)){if(typeof t=="string"){t=ef(t);break t}if(typeof t=="number"){t=tf(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&gm(t),t!=null&&(ni(e,n,0),typeof t=="number"?(e=e.g,Ks(t),Oc(e,ye,We)):(n=gm(t),Oc(e.g,n.h,n.g))))}function j0(e,t,n){(t=ao(t))!=null&&t!=null&&(ni(e,n,0),Jc(e.g,t))}function K0(e,t,n){(t=I0(t))!=null&&(ni(e,n,0),e.g.g.push(t?1:0))}function Q0(e,t,n){(t=tr(t))!=null&&jc(e,n,u0(t))}function sl(e,t,n,i,s){vu(e,n,t instanceof xt?t.s:Array.isArray(t)?er(t,i):void 0,s)}function tg(e,t,n){(t=t==null||typeof t=="string"||sa(t)||t instanceof Qi?t:void 0)!=null&&jc(e,n,zu(t).buffer)}function eg(e,t,n){return(e.h===5||e.h===2)&&(t=lo(t,oe(t),n,2,!1),e.h==2?$c(e,_u,t):t.push(_u(e.g)),!0)}var Xe,ts=Cn((function(e,t,n){if(e.h!==1)return!1;var i=e.g;e=gu(i);let s=gu(i);i=2*(s>>31)+1;let r=s>>>20&2047;return e=4294967296*(1048575&s)+e,Pn(t,n,r==2047?e?NaN:1/0*i:r==0?i*Math.pow(2,-1074)*e:i*Math.pow(2,r-1075)*(e+4503599627370496)),!0}),(function(e,t,n){(t=Cs(t))!=null&&(ni(e,n,1),e=e.g,(n=M0||=new DataView(new ArrayBuffer(8))).setFloat64(0,+t,!0),ye=n.getUint32(0,!0),We=n.getUint32(4,!0),ta(e,ye),ta(e,We))})),je=Cn((function(e,t,n){return e.h===5&&(Pn(t,n,_u(e.g)),!0)}),(function(e,t,n){(t=Cs(t))!=null&&(ni(e,n,5),e=e.g,Vu(t),ta(e,ye))})),GM=uo(eg,(function(e,t,n){if((t=ho(Cs,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ni(i,s,5),i=i.g,Vu(r),ta(i,ye))}})),df=uo(eg,(function(e,t,n){if((t=ho(Cs,t))!=null&&t.length){ni(e,n,2),oa(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Vu(t[i]),ta(n,ye)}})),As=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,Xu(e.g,Gu)),!0)}),J0),hu=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,(e=Xu(e.g,Gu))===0?void 0:e),!0)}),J0),WM=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,Xu(e.g,mu)),!0)}),(function(e,t,n){t:if(t!=null){if(Qc(t)){if(typeof t=="string"){var i=Math.trunc(Number(t));Number.isSafeInteger(i)&&0<=i?t=String(i):((i=t.indexOf("."))!==-1&&(t=t.substring(0,i)),bm(t)||(Zc(t),t=Fc(ye,We)));break t}if(typeof t=="number"){t=0<=(t=Math.trunc(t))&&Number.isSafeInteger(t)?t:(function(s){if(0>s){Ks(s);let r=Fc(ye,We);return s=Number(r),Number.isSafeInteger(s)?s:r}return bm(String(s))?s:(Ks(s),mu(ye,We))})(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&pm(t),t!=null&&(ni(e,n,0),typeof t=="number"?(e=e.g,Ks(t),Oc(e,ye,We)):(n=pm(t),Oc(e.g,n.h,n.g))))})),Fe=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,bs(e.g)),!0)}),j0),rl=uo((function(e,t,n){return(e.h===0||e.h===2)&&(t=lo(t,oe(t),n,2,!1),e.h==2?$c(e,bs,t):t.push(bs(e.g)),!0)}),(function(e,t,n){if((t=ho(ao,t))!=null&&t.length){n=Zu(e,n);for(let i=0;i<t.length;i++)Jc(e.g,t[i]);$u(e,n)}})),to=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,(e=bs(e.g))===0?void 0:e),!0)}),j0),ze=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,qu(e.g)),!0)}),K0),jo=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,(e=qu(e.g))===!1?void 0:e),!0)}),K0),un=uo((function(e,t,n){return e.h===2&&(la(t,n,UM,e=Yu(e)),!0)}),(function(e,t,n){if((t=ho(tr,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&jc(i,s,u0(r))}})),Ts=Cn((function(e,t,n){return e.h===2&&(Pn(t,n,(e=Yu(e))===""?void 0:e),!0)}),Q0),ue=Cn((function(e,t,n){return e.h===2&&(Pn(t,n,Yu(e)),!0)}),Q0),XM=il((function(e,t,n,i,s){return e.h===2&&(ra(e,lf(t,i,n,!0),s),!0)}),sl),qM=il((function(e,t,n,i,s){return e.h===2&&(ra(e,lf(t,i,n),s),!0)}),sl);Xe=new Es((function(e,t,n,i,s){if(e.h!==2)return!1;i=er(void 0,i);let r=oe(t);Pi(r);let o=lo(t,r,n,3);return r=oe(t),4&Ne(o)&&(o=Vn(o),Ue(o,-2079&(1|Ne(o))),Me(t,r,n,o)),o.push(i),ra(e,i,s),!0}),(function(e,t,n,i,s){if(Array.isArray(t))for(let r=0;r<t.length;r++)sl(e,t[r],n,i,s)}),!0,!0);var fe=il((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=oe(t);return Pi(o),(r=cf(t,o,r))&&n!==r&&Me(t,o,r),ra(e,t=lf(t,i,n),s),!0}),sl),ng=Cn((function(e,t,n){return e.h===2&&(Pn(t,n,A0(e)),!0)}),tg),YM=uo((function(e,t,n){return(e.h===0||e.h===2)&&(t=lo(t,oe(t),n,2,!1),e.h==2?$c(e,Ss,t):t.push(Ss(e.g)),!0)}),(function(e,t,n){if((t=ho(EM,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ni(i,s,0),oa(i.g,r))}})),Ci=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,bs(e.g)),!0)}),(function(e,t,n){(t=ao(t))!=null&&(t=parseInt(t,10),ni(e,n,0),Jc(e.g,t))})),ZM=uo((function(e,t,n){return(e.h===0||e.h===2)&&(t=lo(t,oe(t),n,2,!1),e.h==2?$c(e,_M,t):t.push(bs(e.g)),!0)}),(function(e,t,n){if((t=ho(ao,t))!=null&&t.length){n=Zu(e,n);for(let i=0;i<t.length;i++)Jc(e.g,t[i]);$u(e,n)}})),wu=class{constructor(t,n){this.h=t,this.g=n,this.l=Qt,this.m=At,this.defaultValue=void 0}};function mi(e,t){return new wu(e,t)}function Ps(e,t){return(n,i)=>{if(Ec.length){let r=Ec.pop();r.o(i),ou(r.g,n,i),n=r}else n=new class{constructor(r,o){if(dm.length){let a=dm.pop();ou(a,r,o),r=a}else r=new class{constructor(a,c){this.h=null,this.m=!1,this.g=this.l=this.j=0,ou(this,a,c)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ca=!1}}(r,o);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({ia:r=!1}={}){this.ia=r}}(n,i);try{let r=new e,o=r.s;hf(t)(o,n);var s=r}finally{n.g.clear(),n.m=-1,n.h=-1,100>Ec.length&&Ec.push(n)}return s}}function ol(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};$0(this.s,t,nl(e)),Kr(t,t.g.end());let n=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var Lm=class extends xt{constructor(e){super(e)}},ig=[0,Ts,Cn((function(e,t,n){return e.h===2&&(Pn(t,n,(e=A0(e))===nr()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof xt){let i=t.Qa;return void(i&&(t=i(t),t!=null&&jc(e,n,zu(t).buffer)))}if(Array.isArray(t))return}tg(e,t,n)}))],$M=[0,ue],sg=[0,Fe,Ci,ze,-1,rl,Ci,-1],JM=[0,ze,-1],rg=class extends xt{constructor(){super()}};rg.B=[6];var og=[0,ze,ue,ze,Ci,-1,ZM,ue,-1,JM,Ci],ag=[0,ue,-2],Im=class extends xt{constructor(){super()}},cg=[0],lg=[0,Fe,ze,-4],Gn=class extends xt{constructor(e){super(e,2)}},Te={},jM=[-2,Te,ze];Te[336783863]=[0,ue,ze,-1,Fe,[0,[1,2,3,4,5,6],fe,cg,fe,og,fe,ag,fe,lg,fe,sg,fe,[0,ue]],$M,ze,[0,[1,3],[2,4],fe,[0,rl],-1,fe,[0,un],-1,Xe,[0,ue,-1]],ue];var KM=[0,Ts,jo],hg=[0,hu,-1,jo,-3,hu,rl,Ts,to,hu,-1,jo,to,jo,-2,Ts],ha=[-1,{}],ug=[0,ue,1,ha],fg=[0,ue,un,ha];function Wn(e,t){bu(e,2,co(t),"")}function me(e,t){la(e.s,3,ca,t)}function Jt(e,t){la(e.s,4,ca,t)}var fn=class extends xt{constructor(e){super(e,500)}o(e){return At(this,0,7,e)}};fn.B=[3,4,5,6,8,13,17,1005];var QM=[-500,Ts,-1,un,-3,jM,Xe,ig,to,-1,ug,fg,Xe,KM,Ts,hg,to,un,987,un],tb=[0,Ts,-1,ha],eb=[-500,ue,-1,[-1,{}],998,ue],nb=[-500,ue,un,-1,[-2,{},ze],997,un,-1],ib=[-500,ue,un,ha,998,un];function Xn(e,t){Xc(e,1,fn,t)}function be(e,t){la(e.s,10,ca,t)}function ee(e,t){la(e.s,15,ca,t)}var bn=class extends xt{constructor(e){super(e,500)}o(e){return At(this,0,1001,e)}};bn.B=[1,6,7,9,10,15,16,17,14,1002];var dg=[-500,Xe,QM,4,Xe,eb,Xe,nb,to,Xe,ib,un,to,ug,fg,Xe,tb,un,-2,hg,Ts,-1,jo,979,ha,Xe,ig],sb=Ps(bn,dg);bn.prototype.g=ol(dg);var rb=[0,Xe,[0,Fe,-2]],ob=class extends xt{constructor(e){super(e)}},ab=[0,Fe,je,ue,-1],pf=class extends xt{constructor(e){super(e)}g(){return es(this,ob,1)}};pf.B=[1];var pg=[0,Xe,ab],al=Ps(pf,pg),cb=[0,Fe,je],lb=[0,Fe,-1,rb],hb=class extends xt{constructor(e){super(e)}},ub=[0,Fe,-3],fb=[0,je,-3],db=class extends xt{constructor(e){super(e)}},pb=[0,je,-1,ue,je],Lc=class extends xt{constructor(e){super(e)}h(){return Qt(this,hb,2)}g(){return es(this,db,5)}};Lc.B=[5];var mb=[0,Ci,ub,fb,lb,Xe,pb],mg=class extends xt{constructor(e){super(e)}};mg.B=[1,2,3,8,9];var gg=Ps(mg,[0,un,rl,df,mb,ue,-1,As,Xe,cb,un,As]),_g=class extends xt{constructor(e){super(e)}},gb=[0,je,-4],vg=class extends xt{constructor(e){super(e)}};vg.B=[1];var Jr=Ps(vg,[0,Xe,gb]),xg=class extends xt{constructor(e){super(e)}},_b=[0,je,-4],yg=class extends xt{constructor(e){super(e)}};yg.B=[1];var ua=Ps(yg,[0,Xe,_b]),Mg=class extends xt{constructor(e){super(e)}};Mg.B=[3];var vb=[0,Fe,-1,df,Ci],bg=class extends xt{constructor(){super()}};bg.prototype.g=ol([0,je,-4,As]);var xb=class extends xt{constructor(e){super(e)}},yb=[0,1,Fe,ue,pg],Sg=class extends xt{constructor(e){super(e)}};Sg.B=[1];var Mb=Ps(Sg,[0,Xe,yb,As]),Au=class extends xt{constructor(e){super(e)}};Au.B=[1];var bb=class extends xt{constructor(e){super(e)}qa(){let e=O0(this);return e??nr()}},Sb=class extends xt{constructor(e){super(e)}},Eg=[1,2],Eb=[0,Eg,fe,[0,df],fe,[0,ng],Fe,ue],wg=class extends xt{constructor(e){super(e)}};wg.B=[1];var wb=Ps(wg,[0,Xe,Eb,As]),cl=class extends xt{constructor(e){super(e)}};cl.B=[4,5];var Ag=[0,ue,Fe,je,un,-1],Dm=class extends xt{constructor(e){super(e)}},Ab=[0,ze,-1],Um=class extends xt{constructor(e){super(e)}},Ic=[1,2,3,4,5],qc=class extends xt{constructor(e){super(e)}g(){return O0(this)!=null}h(){return tr(ws(this,2))!=null}},Tg=[0,ng,ue,[0,Fe,As,-1],[0,WM,As]],Re=class extends xt{constructor(e){super(e)}g(){return I0(ws(this,2))??!1}},He=[0,Tg,ze,[0,Ic,fe,lg,fe,og,fe,sg,fe,cg,fe,ag],Ci],ll=class extends xt{constructor(e){super(e)}},mf=[0,He,je,-1,Fe],Tb=mi(502141897,ll);Te[502141897]=mf;var Rg=[0,Tg];Te[512499200]=Rg;var Cg=[0,Rg];Te[515723506]=Cg;var Rb=Ps(class extends xt{constructor(e){super(e)}},[0,[0,Ci,-1,GM,YM],vb]),Pg=[0,He];Te[508981768]=Pg;var Lg=class extends xt{constructor(e){super(e)}},gf=[0,He,je,Pg,ze],Ig=class extends xt{constructor(e){super(e)}},Dg=[0,He,mf,gf,je,Cg];Te[508968149]=gf;var Cb=mi(508968150,Ig);Te[508968150]=Dg;var Ug=class extends xt{constructor(e){super(e)}},Pb=mi(513916220,Ug);Te[513916220]=[0,He,Dg,Fe];var Zr=class extends xt{constructor(e){super(e)}h(){return Qt(this,cl,2)}g(){pe(this,2)}},Ng=[0,He,Ag];Te[478825465]=Ng;var Fg=[0,He];Te[478825422]=Fg;var Lb=class extends xt{constructor(e){super(e)}},Og=[0,He,Fg,Ng,-1],Bg=class extends xt{constructor(e){super(e)}},kg=[0,He,je,Fe],_f=class extends xt{constructor(e){super(e)}},vf=[0,He,je],xf=class extends xt{constructor(e){super(e)}},zg=[0,He,kg,vf,je],Hg=class extends xt{constructor(e){super(e)}},Ib=[0,He,zg,Og];Te[463370452]=Og,Te[464864288]=kg,Te[474472470]=vf;var Db=mi(462713202,xf);Te[462713202]=zg;var Ub=mi(479097054,Hg);Te[479097054]=Ib;var Nb=class extends xt{constructor(e){super(e)}},Fb=[0,He],Vg=class extends xt{constructor(e){super(e)}},yf=[0,He,je,-1,Fe];Te[514774813]=yf;var Gg=class extends xt{constructor(e){super(e)}},Mf=[0,He,je,ze];Te[518928384]=Mf;var Wg=class extends xt{constructor(){super()}};Wg.prototype.g=ol([0,He,vf,Fb,mf,gf,yf,Mf]);var Xg=class extends xt{constructor(e){super(e)}},Ob=mi(456383383,Xg);Te[456383383]=[0,He,Ag];var qg=class extends xt{constructor(e){super(e)}},Bb=mi(476348187,qg);Te[476348187]=[0,He,Ab];var Yg=class extends xt{constructor(e){super(e)}},Zg=[0,Ci,-1],Tu=class extends xt{constructor(e){super(e)}};Tu.B=[3];var kb=mi(458105876,class extends xt{constructor(e){super(e)}g(){var e=this.s;let t=oe(e);var n=2&t;return e=(function(i,s,r){var o=Tu;let a=2&s,c=!1;if(r==null){if(a)return wm();r=[]}else if(r.constructor===ei){if((2&r.N)==0||a)return r;r=r.Y()}else Array.isArray(r)?c=!!(2&Ne(r)):r=[];if(a){if(!r.length)return wm();c||(c=!0,oo(r))}else c&&(c=!1,r=z0(r));return c||(64&Ne(r)?Bc(r,32):32&s&&Ju(r,32)),Me(i,s,2,o=new ei(r,o,wM,void 0),!1),o})(e,t,Li(e,t,2)),e==null||!n&&Tu&&(e.ta=!0),n=e}});Te[458105876]=[0,Zg,VM,[!0,As,[0,ue,-1,un]]];var bf=class extends xt{constructor(e){super(e)}},$g=mi(458105758,bf);Te[458105758]=[0,He,ue,Zg];var Sf=class extends xt{constructor(e){super(e)}};Sf.B=[5,6];var zb=mi(443442058,Sf);Te[443442058]=[0,He,ue,Fe,je,un,-1];var Jg=class extends xt{constructor(e){super(e)}},Hb=mi(516587230,Jg);function Ru(e,t){return t=t?t.clone():new cl,e.displayNamesLocale!==void 0?pe(t,1,co(e.displayNamesLocale)):e.displayNamesLocale===void 0&&pe(t,1),e.maxResults!==void 0?Ri(t,2,e.maxResults):"maxResults"in e&&pe(t,2),e.scoreThreshold!==void 0?yt(t,3,e.scoreThreshold):"scoreThreshold"in e&&pe(t,3),e.categoryAllowlist!==void 0?Wc(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&pe(t,4),e.categoryDenylist!==void 0?Wc(t,5,e.categoryDenylist):"categoryDenylist"in e&&pe(t,5),t}function Ef(e,t=-1,n=""){return{categories:e.map((i=>({index:di(ti(i,1),0)??-1,score:ke(i,2)??0,categoryName:Ti(i,3)??"",displayName:Ti(i,4)??""}))),headIndex:t,headName:n}}function jg(e){var t=$r(e,3,Cs),n=$r(e,2,ao),i=$r(e,1,tr),s=$r(e,9,tr);let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=Qt(e,Lc,4)?.h())&&(r.boundingBox={originX:ti(t,1)??0,originY:ti(t,2)??0,width:ti(t,3)??0,height:ti(t,4)??0,angle:0}),Qt(e,Lc,4)?.g().length)for(let o of Qt(e,Lc,4).g())r.keypoints.push({x:Cc(o,1)??0,y:Cc(o,2)??0,score:Cc(o,4)??0,label:tr(ws(o,3))??""});return r}function hl(e){let t=[];for(let n of es(e,xg,1))t.push({x:ke(n,1)??0,y:ke(n,2)??0,z:ke(n,3)??0,visibility:ke(n,4)??0});return t}function Ko(e){let t=[];for(let n of es(e,_g,1))t.push({x:ke(n,1)??0,y:ke(n,2)??0,z:ke(n,3)??0,visibility:ke(n,4)??0});return t}function Nm(e){return Array.from(e,(t=>127<t?t-256:t))}function Fm(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(0>=i||0>=s)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}var wc;Te[516587230]=[0,He,yf,Mf,je];var Vb=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function Kg(){if(wc===void 0)try{await WebAssembly.instantiate(Vb),wc=!0}catch{wc=!1}return wc}async function Vo(e,t=""){let n=await Kg()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var xs=class{};function Qg(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&1<=e.length&&17<=Number(e[1])))}async function Om(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}importScripts(e.toString())}function t1(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function bt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Bm(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=t1(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function km(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.i._free(s);e.i._free(t)}function bi(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function vs(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}xs.forVisionTasks=function(e){return Vo("vision",e)},xs.forTextTasks=function(e){return Vo("text",e)},xs.forGenAiExperimentalTasks=function(e){return Vo("genai_experimental",e)},xs.forGenAiTasks=function(e){return Vo("genai",e)},xs.forAudioTasks=function(e){return Vo("audio",e)},xs.isSimdSupported=function(){return Kg()};async function Gb(e,t,n,i){return e=await(async(s,r,o,a,c)=>{if(r&&await Om(r),!self.ModuleFactory||o&&(await Om(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function uu(e,t){let n=Qt(e.baseOptions,qc,1)||new qc;typeof t=="string"?(pe(n,2,co(t)),pe(n,1)):t instanceof Uint8Array&&(pe(n,1,Qu(t,!1,!1)),pe(n,2)),At(e.baseOptions,0,1,n)}function zm(e){try{let t=e.K.length;if(t===1)throw Error(e.K[0].message);if(1<t)throw Error("Encountered multiple errors: "+e.K.map((n=>n.message)).join(", "))}finally{e.K=[]}}function dt(e,t){e.J=Math.max(e.J,t)}function ul(e,t){e.C=new fn,Wn(e.C,"PassThroughCalculator"),me(e.C,"free_memory"),Jt(e.C,"free_memory_unused_out"),be(t,"free_memory"),Xn(t,e.C)}function eo(e,t){me(e.C,t),Jt(e.C,t+"_unused_out")}function fl(e){e.g.addBoolToStream(!0,"free_memory",e.J)}var Dc=class{constructor(e){this.g=e,this.K=[],this.J=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Qt(this.baseOptions,qc,1)?.g()||Qt(this.baseOptions,qc,1)?.h()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=Qt(i.baseOptions,Um,3);if(!r){var o=r=new Um,a=new Im;Zo(o,4,Ic,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new rg,Zo(s,2,Ic,o)):(s=r,o=new Im,Zo(s,4,Ic,o))),At(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),uu(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)uu(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{uu(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}fa(){let e;if(this.g.fa((t=>{e=sb(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.K.push(Error(i))})),this.g.Ma(),this.g.setGraph(e,t),this.C=void 0,zm(this)}finishProcessing(){this.g.finishProcessing(),zm(this)}close(){this.C=void 0,this.g.closeGraph()}};function Mn(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}Dc.prototype.close=Dc.prototype.close,(function(e,t){e=e.split(".");var n,i=ia;for((e[0]in i)||i.execScript===void 0||i.execScript("var "+e[0]);e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t})("TaskRunner",Dc);var Cu=class{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function Hm(e,t,n){let i=e.g;if(n=Mn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Vm(e,t){let n=e.g,i=Mn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=Mn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.K),n.vertexAttribPointer(e.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=Mn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.J),n.vertexAttribPointer(e.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Cu(n,i,s,r)}function wf(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function fa(e,t,n,i){return wf(e,t),e.h||(e.m(),e.D()),n?(e.v||(e.v=Vm(e,!0)),n=e.v):(e.A||(e.A=Vm(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function Rs(e,t,n){return wf(e,t),e=Mn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function dl(e,t,n){wf(e,t),e.u||(e.u=Mn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.u),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function Af(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var fo=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=Mn(e.createProgram(),"Failed to create WebGL program"),this.ba=Hm(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.aa=Hm(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.K=e.getAttribLocation(this.h,"aVertex"),this.J=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.ba),e.deleteShader(this.aa)}this.u&&this.g.deleteFramebuffer(this.u),this.A&&this.A.close(),this.v&&this.v.close()}},Wb=class extends fo{H(){return`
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
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.C=Rs(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=Rs(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.M=Mn(e.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.V=Mn(e.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.L=Mn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.L,0),e.uniform1i(this.M,1),e.uniform1i(this.V,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},Xb=class extends fo{H(){return`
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
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=Rs(this,e),e.activeTexture(e.TEXTURE2),this.C=Rs(this,e)}m(){super.m();let e=this.g;this.L=Mn(e.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.M=Mn(e.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=Mn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.I,0),e.uniform1i(this.L,1),e.uniform1i(this.M,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};function Ki(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Pu(e){var t=Ki(e,1);if(!t){if(t=Ki(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);let i=no(e);var n=Tf(e);if(dl(n,i,e1(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function e1(e){let t=Ki(e,2);if(!t){let n=no(e);t=i1(e);let i=Pu(e),s=n1(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),Lu(e)}return t}function no(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Mn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function n1(e){if(e=no(e),!Ac)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Ac=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ac=e.R16F}return Ac}function Tf(e){return e.l||(e.l=new fo),e.l}function i1(e){let t=no(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Ki(e,2);return n||(n=Rs(Tf(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Lu(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Ac,Je=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Gm===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ha(){return!!Ki(this,0)}la(){return!!Ki(this,1)}R(){return!!Ki(this,2)}ka(){return(t=Ki(e=this,0))||(t=Pu(e),t=new Uint8Array(t.map((n=>255*n))),e.g.push(t)),t;var e,t}ja(){return Pu(this)}O(){return e1(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=no(this),s=Tf(this);i.activeTexture(i.TEXTURE1),n=Rs(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=n1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),dl(s,i,n),fa(s,i,!1,(()=>{i1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Lu(this)})),Af(s),Lu(this)}}e.push(n)}return new Je(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&no(this).deleteTexture(Ki(this,2)),Gm=-1}};Je.prototype.close=Je.prototype.close,Je.prototype.clone=Je.prototype.clone,Je.prototype.getAsWebGLTexture=Je.prototype.O,Je.prototype.getAsFloat32Array=Je.prototype.ja,Je.prototype.getAsUint8Array=Je.prototype.ka,Je.prototype.hasWebGLTexture=Je.prototype.R,Je.prototype.hasFloat32Array=Je.prototype.la,Je.prototype.hasUint8Array=Je.prototype.Ha;var Gm=250,qb={color:"white",lineWidth:4,radius:6};function fu(e){return{...qb,fillColor:(e=e||{}).color,...e}}function ji(e,t){return e instanceof Function?e(t):e}function Wm(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function Go(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function na(e){if(!e.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.j}function Xm(e,t,n){if(t.R())n(t.O());else{let i=t.la()?t.ja():t.ka();e.m=e.m??new fo;let s=na(e);n((e=new Je([i],t.m,!1,s.canvas,e.m,t.width,t.height)).O()),e.close()}}function qm(e,t,n,i){let s=(function(a){return a.g||(a.g=new Wb),a.g})(e),r=na(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;fa(s,r,!0,(()=>{(function(c,l,h,u){let f=c.g;if(f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D,l),f.activeTexture(f.TEXTURE1),f.bindTexture(f.TEXTURE_2D,c.C),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,f.RGBA,f.UNSIGNED_BYTE,h),c.I&&(function(m,g){if(m!==g)return!1;m=m.entries(),g=g.entries();for(let[p,d]of m){m=p;let E=d;var _=g.next();if(_.done)return!1;let[y,A]=_.value;if(_=A,m!==y||E[0]!==_[0]||E[1]!==_[1]||E[2]!==_[2]||E[3]!==_[3])return!1}return!!g.next().done})(c.I,u))f.activeTexture(f.TEXTURE2),f.bindTexture(f.TEXTURE_2D,c.j);else{c.I=u;let m=Array(1024).fill(0);u.forEach(((g,_)=>{if(g.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);m[4*_]=g[0],m[4*_+1]=g[1],m[4*_+2]=g[2],m[4*_+3]=g[3]})),f.activeTexture(f.TEXTURE2),f.bindTexture(f.TEXTURE_2D,c.j),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,256,1,0,f.RGBA,f.UNSIGNED_BYTE,new Uint8Array(m))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function Ym(e,t,n,i){let s=na(e),r=(function(c){return c.h||(c.h=new Xb),c.h})(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;fa(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,t),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}var An=class{constructor(e,t){e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}Aa(e,t){if(e){var n=Go(this);t=fu(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=ji(t.fillColor,{index:s,from:r}),n.strokeStyle=ji(t.color,{index:s,from:r}),n.lineWidth=ji(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,ji(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}za(e,t,n){if(e&&t){var i=Go(this);n=fu(n),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=e[o.start];let a=e[o.end];t&&a&&(i.strokeStyle=ji(n.color,{index:r,from:t,to:a}),i.lineWidth=ji(n.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}wa(e,t){let n=Go(this);t=fu(t),n.save(),n.beginPath(),n.lineWidth=ji(t.lineWidth,{}),n.strokeStyle=ji(t.color,{}),n.fillStyle=ji(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}xa(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,o){let a=na(i);Xm(i,s,(c=>{qm(i,c,r,o),(c=Go(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,n,t):qm(this,e.O(),n,t)}ya(e,t,n){this.l?(function(i,s,r,o){let a=na(i);Xm(i,s,(c=>{Ym(i,c,r,o),(c=Go(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,t,n):Ym(this,e.O(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function wi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function s1(e){var t=wi(e,0);if(!t){t=io(e);let n=pl(e),i=new Uint8Array(e.width*e.height*4);dl(n,t,Uc(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),Af(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function Uc(e){let t=wi(e,2);if(!t){let n=io(e);t=Nc(e);let i=wi(e,1)||s1(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Xo(e)}return t}function io(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when iniitializing the image.");return e.h||(e.h=Mn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function pl(e){return e.l||(e.l=new fo),e.l}function Nc(e){let t=io(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=wi(e,2);return n||(n=Rs(pl(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Xo(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function Zm(e){let t=io(e);return fa(pl(e),t,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}An.prototype.close=An.prototype.close,An.prototype.drawConfidenceMask=An.prototype.ya,An.prototype.drawCategoryMask=An.prototype.xa,An.prototype.drawBoundingBox=An.prototype.wa,An.prototype.drawConnectors=An.prototype.za,An.prototype.drawLandmarks=An.prototype.Aa,An.lerp=function(e,t,n,i,s){return Wm(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},An.clamp=Wm;var en=class{constructor(e,t,n,i,s,r,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--$m===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ga(){return!!wi(this,0)}ma(){return!!wi(this,1)}R(){return!!wi(this,2)}Ea(){return s1(this)}Da(){var e=wi(this,1);return e||(Uc(this),Nc(this),e=Zm(this),Xo(this),this.g.push(e),this.j=!0),e}O(){return Uc(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=io(this),s=pl(this);i.activeTexture(i.TEXTURE1),n=Rs(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),dl(s,i,n),fa(s,i,!1,(()=>{Nc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Xo(this)})),Af(s),Xo(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Uc(this),Nc(this),n=Zm(this),Xo(this)}e.push(n)}return new en(e,this.ma(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&wi(this,1).close(),this.m&&io(this).deleteTexture(wi(this,2)),$m=-1}};en.prototype.close=en.prototype.close,en.prototype.clone=en.prototype.clone,en.prototype.getAsWebGLTexture=en.prototype.O,en.prototype.getAsImageBitmap=en.prototype.Da,en.prototype.getAsImageData=en.prototype.Ea,en.prototype.hasWebGLTexture=en.prototype.R,en.prototype.hasImageBitmap=en.prototype.ma,en.prototype.hasImageData=en.prototype.Ga;var $m=250;function gi(...e){return e.map((([t,n])=>({start:t,end:n})))}var Yb=(function(e){return class extends e{Ma(){this.i._registerModelResourcesGraphService()}}})((Jm=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:Qg()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),bt(this,i||"input_audio",(r=>{bt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}fa(e){bi(this,"__graph_config__",(t=>{e(t)})),bt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){let r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),bt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){bt(this,t,(i=>{let[s,r]=Bm(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){bt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){bt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){bt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){bt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){bt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){bt(this,t,(i=>{bt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){bt(this,t,(i=>{km(this,Object.keys(e),(s=>{km(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){bt(this,n,(s=>{bt(this,t,(r=>{let o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){bt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){bt(this,t,(i=>{let s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){bt(this,t,(i=>{let s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){bt(this,t,(i=>{let s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){bt(this,t,(i=>{let s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){bt(this,t,(i=>{let s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){bt(this,t,(i=>{let s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)bt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){bt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){bt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){bt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){bt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){bt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){bt(this,t,(n=>{bt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){bt(this,n,(i=>{bt(this,t,(s=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){bt(this,t,(n=>{let i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){bt(this,t,(n=>{let i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){bt(this,t,(n=>{let i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){bt(this,t,(n=>{let i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){bt(this,t,(n=>{let i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){bt(this,t,(n=>{let i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)bt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){bi(this,e,t),bt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){vs(this,e,t),bt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){bi(this,e,t),bt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){vs(this,e,t),bt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){bi(this,e,t),bt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){vs(this,e,t),bt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){bi(this,e,t),bt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){vs(this,e,t),bt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){bi(this,e,t),bt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){vs(this,e,t),bt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){bi(this,e,t),bt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){vs(this,e,t),bt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){bi(this,e,t),bt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){vs(this,e,t),bt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),bi(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),bt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Jm{get ha(){return this.i}sa(e,t,n){bt(this,t,(i=>{let[s,r]=Bm(this,e,i);this.ha._addBoundTextureAsImageToStream(i,s,r,n)}))}W(e,t){bi(this,e,t),bt(this,e,(n=>{this.ha._attachImageListener(n)}))}da(e,t){vs(this,e,t),bt(this,e,(n=>{this.ha._attachImageVectorListener(n)}))}})),Jm,ii=class extends Yb{};async function Zt(e,t,n){return(async function(i,s,r,o){return Gb(i,s,r,o)})(e,n.canvas??(Qg()?void 0:document.createElement("canvas")),t,n)}function r1(e,t,n,i){if(e.V){let r=new bg;if(n?.regionOfInterest){if(!e.ra)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(0>s.left||0>s.top||1<s.right||1<s.bottom)throw Error("Expected RectF values to be in [0,1].");yt(r,1,(s.left+s.right)/2),yt(r,2,(s.top+s.bottom)/2),yt(r,4,s.right-s.left),yt(r,3,s.bottom-s.top)}else yt(r,1,.5),yt(r,2,.5),yt(r,4,1),yt(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(yt(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[o,a]=t1(t);n=ke(r,3)*a/o,s=ke(r,4)*o/a,yt(r,4,n),yt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.V,i)}e.g.sa(t,e.ba,i??performance.now()),e.finishProcessing()}function si(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");r1(e,t,n,e.J+1)}function Ii(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");r1(e,t,n,i)}function so(e,t,n,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new Je([s],n,!1,e.g.i.canvas,e.M,r,t),i?e.clone():e}var Rn=class extends Dc{constructor(e,t,n,i){super(e),this.g=e,this.ba=t,this.V=n,this.ra=i,this.M=new fo}l(e,t=!0){if("runningMode"in e&&ea(this.baseOptions,2,!!e.runningMode&&e.runningMode!=="IMAGE"),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.M.close(),super.close()}};Rn.prototype.close=Rn.prototype.close;var Jn=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},At(e=this.h=new ll,0,1,t=new Re),yt(this.h,2,.5),yt(this.h,3,.3)}get baseOptions(){return Qt(this.h,Re,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&yt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&yt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},si(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Ii(this,e,n,t),this.j}m(){var e=new bn;be(e,"image_in"),be(e,"norm_rect_in"),ee(e,"detections");let t=new Gn;pi(t,Tb,this.h);let n=new fn;Wn(n,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect_in"),Jt(n,"DETECTIONS:detections"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=gg(r),this.j.detections.push(jg(i));dt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Jn.prototype.detectForVideo=Jn.prototype.G,Jn.prototype.detect=Jn.prototype.F,Jn.prototype.setOptions=Jn.prototype.o,Jn.createFromModelPath=async function(e,t){return Zt(Jn,e,{baseOptions:{modelAssetPath:t}})},Jn.createFromModelBuffer=function(e,t){return Zt(Jn,e,{baseOptions:{modelAssetBuffer:t}})},Jn.createFromOptions=function(e,t){return Zt(Jn,e,t)};var Rf=gi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Cf=gi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Pf=gi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),o1=gi([474,475],[475,476],[476,477],[477,474]),Lf=gi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),If=gi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),a1=gi([469,470],[470,471],[471,472],[472,469]),Df=gi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),c1=[...Rf,...Cf,...Pf,...Lf,...If,...Df],l1=gi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function jm(e){e.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Ae=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,At(e=this.h=new Ig,0,1,t=new Re),this.H=new Lg,At(this.h,0,3,this.H),this.j=new ll,At(this.h,0,2,this.j),Ri(this.j,4,1),yt(this.j,2,.5),yt(this.H,2,.5),yt(this.h,4,.5)}get baseOptions(){return Qt(this.h,Re,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"numFaces"in e&&Ri(this.j,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&yt(this.j,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&yt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&yt(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return jm(this),si(this,e,t),this.u}G(e,t,n){return jm(this),Ii(this,e,n,t),this.u}m(){var e=new bn;be(e,"image_in"),be(e,"norm_rect"),ee(e,"face_landmarks");let t=new Gn;pi(t,Cb,this.h);let n=new fn;Wn(n,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),Jt(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=ua(r),this.u.faceLandmarks.push(hl(i));dt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{dt(this,i)})),this.outputFaceBlendshapes&&(ee(e,"blendshapes"),Jt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=al(r),this.u.faceBlendshapes.push(Ef(i.g()??[]));dt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{dt(this,i)}))),this.outputFacialTransformationMatrixes&&(ee(e,"face_geometry"),Jt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=Qt(Rb(r),Mg,2))&&this.u.facialTransformationMatrixes.push({rows:di(ti(i,1),0)??0,columns:di(ti(i,2),0)??0,data:$r(i,3,Cs).slice()??[]});dt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{dt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ae.prototype.detectForVideo=Ae.prototype.G,Ae.prototype.detect=Ae.prototype.F,Ae.prototype.setOptions=Ae.prototype.o,Ae.createFromModelPath=function(e,t){return Zt(Ae,e,{baseOptions:{modelAssetPath:t}})},Ae.createFromModelBuffer=function(e,t){return Zt(Ae,e,{baseOptions:{modelAssetBuffer:t}})},Ae.createFromOptions=function(e,t){return Zt(Ae,e,t)},Ae.FACE_LANDMARKS_LIPS=Rf,Ae.FACE_LANDMARKS_LEFT_EYE=Cf,Ae.FACE_LANDMARKS_LEFT_EYEBROW=Pf,Ae.FACE_LANDMARKS_LEFT_IRIS=o1,Ae.FACE_LANDMARKS_RIGHT_EYE=Lf,Ae.FACE_LANDMARKS_RIGHT_EYEBROW=If,Ae.FACE_LANDMARKS_RIGHT_IRIS=a1,Ae.FACE_LANDMARKS_FACE_OVAL=Df,Ae.FACE_LANDMARKS_CONTOURS=c1,Ae.FACE_LANDMARKS_TESSELATION=l1;var Si=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!0),At(e=this.j=new Ug,0,1,t=new Re)}get baseOptions(){return Qt(this.j,Re,1)}set baseOptions(e){At(this.j,0,1,e)}o(e){return super.l(e)}Pa(e,t,n){let i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:n,si(this,e,i??{}),!this.h)return this.u}m(){var e=new bn;be(e,"image_in"),be(e,"norm_rect"),ee(e,"stylized_image");let t=new Gn;pi(t,Pb,this.j);let n=new fn;Wn(n,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),Jt(n,"STYLIZED_IMAGE:stylized_image"),n.o(t),Xn(e,n),this.g.W("stylized_image",((i,s)=>{var r=!this.h,o=i.data,a=i.width;let c=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*c){let l=new Uint8ClampedArray(4*c);for(let h=0;h<c;++h)l[4*h]=o[3*h],l[4*h+1]=o[3*h+1],l[4*h+2]=o[3*h+2],l[4*h+3]=255;o=new ImageData(l,a,i)}else{if(o.length!==4*c)throw Error("Unsupported channel count: "+o.length/c);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new en([o],!1,!1,this.g.i.canvas,this.M,a,i),this.u=r=r?a.clone():a,this.h&&this.h(r),dt(this,s)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.u=null,this.h&&this.h(null),dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Si.prototype.stylize=Si.prototype.Pa,Si.prototype.setOptions=Si.prototype.o,Si.createFromModelPath=function(e,t){return Zt(Si,e,{baseOptions:{modelAssetPath:t}})},Si.createFromModelBuffer=function(e,t){return Zt(Si,e,{baseOptions:{modelAssetBuffer:t}})},Si.createFromOptions=function(e,t){return Zt(Si,e,t)};var Uf=gi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Km(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Qm(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function t0(e,t=!0){let n=[];for(let s of e){var i=al(s);e=[];for(let r of i.g())i=t&&ti(r,1)!=null?di(ti(r,1),0):-1,e.push({score:ke(r,2)??0,index:i,categoryName:Ti(r,3)??"",displayName:Ti(r,4)??""});n.push(e)}return n}var zn=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],At(e=this.v=new Hg,0,1,t=new Re),this.A=new xf,At(this.v,0,2,this.A),this.u=new _f,At(this.A,0,3,this.u),this.h=new Bg,At(this.A,0,2,this.h),this.j=new Lb,At(this.v,0,3,this.j),yt(this.h,2,.5),yt(this.A,4,.5),yt(this.u,2,.5)}get baseOptions(){return Qt(this.v,Re,1)}set baseOptions(e){At(this.v,0,1,e)}o(e){if(Ri(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&yt(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&yt(this.A,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&yt(this.u,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new Zr,n=t,i=Ru(e.cannedGesturesClassifierOptions,Qt(this.j,Zr,3)?.h());At(n,0,2,i),At(this.j,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&Qt(this.j,Zr,3)?.g();return e.customGesturesClassifierOptions?(At(n=t=new Zr,0,2,i=Ru(e.customGesturesClassifierOptions,Qt(this.j,Zr,4)?.h())),At(this.j,0,4,t)):e.customGesturesClassifierOptions===void 0&&Qt(this.j,Zr,4)?.g(),this.l(e)}Ka(e,t){return Km(this),si(this,e,t),Qm(this)}La(e,t,n){return Km(this),Ii(this,e,n,t),Qm(this)}m(){var e=new bn;be(e,"image_in"),be(e,"norm_rect"),ee(e,"hand_gestures"),ee(e,"hand_landmarks"),ee(e,"world_hand_landmarks"),ee(e,"handedness");let t=new Gn;pi(t,Ub,this.v);let n=new fn;Wn(n,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),Jt(n,"HAND_GESTURES:hand_gestures"),Jt(n,"LANDMARKS:hand_landmarks"),Jt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Jt(n,"HANDEDNESS:handedness"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=ua(r);let o=[];for(let a of es(i,xg,1))o.push({x:ke(a,1)??0,y:ke(a,2)??0,z:ke(a,3)??0,visibility:ke(a,4)??0});this.landmarks.push(o)}dt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=Jr(r);let o=[];for(let a of es(i,_g,1))o.push({x:ke(a,1)??0,y:ke(a,2)??0,z:ke(a,3)??0,visibility:ke(a,4)??0});this.worldLandmarks.push(o)}dt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...t0(i,!1)),dt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...t0(i)),dt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function e0(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}zn.prototype.recognizeForVideo=zn.prototype.La,zn.prototype.recognize=zn.prototype.Ka,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(e,t){return Zt(zn,e,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(e,t){return Zt(zn,e,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(e,t){return Zt(zn,e,t)},zn.HAND_CONNECTIONS=Uf;var xn=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],At(e=this.j=new xf,0,1,t=new Re),this.u=new _f,At(this.j,0,3,this.u),this.h=new Bg,At(this.j,0,2,this.h),Ri(this.h,3,1),yt(this.h,2,.5),yt(this.u,2,.5),yt(this.j,4,.5)}get baseOptions(){return Qt(this.j,Re,1)}set baseOptions(e){At(this.j,0,1,e)}o(e){return"numHands"in e&&Ri(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&yt(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&yt(this.j,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&yt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],si(this,e,t),e0(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ii(this,e,n,t),e0(this)}m(){var e=new bn;be(e,"image_in"),be(e,"norm_rect"),ee(e,"hand_landmarks"),ee(e,"world_hand_landmarks"),ee(e,"handedness");let t=new Gn;pi(t,Db,this.j);let n=new fn;Wn(n,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),Jt(n,"LANDMARKS:hand_landmarks"),Jt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Jt(n,"HANDEDNESS:handedness"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=ua(r),this.landmarks.push(hl(i));dt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=Jr(r),this.worldLandmarks.push(Ko(i));dt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let c of i){i=al(c);let l=[];for(let h of i.g())l.push({score:ke(h,2)??0,index:di(ti(h,1),0)??-1,categoryName:Ti(h,3)??"",displayName:Ti(h,4)??""});a.push(l)}o.call(r,...a),dt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};xn.prototype.detectForVideo=xn.prototype.G,xn.prototype.detect=xn.prototype.F,xn.prototype.setOptions=xn.prototype.o,xn.createFromModelPath=function(e,t){return Zt(xn,e,{baseOptions:{modelAssetPath:t}})},xn.createFromModelBuffer=function(e,t){return Zt(xn,e,{baseOptions:{modelAssetBuffer:t}})},xn.createFromOptions=function(e,t){return Zt(xn,e,t)},xn.HAND_CONNECTIONS=Uf;var h1=gi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function n0(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function i0(e){try{if(!e.I)return e.h;e.I(e.h)}finally{fl(e)}}function Tc(e,t){e=ua(e),t.push(hl(e))}var we=class extends Rn{constructor(e,t){super(new ii(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,At(e=this.A=new Wg,0,1,t=new Re),this.u=new _f,At(this.A,0,2,this.u),this.aa=new Nb,At(this.A,0,3,this.aa),this.j=new ll,At(this.A,0,4,this.j),this.H=new Lg,At(this.A,0,5,this.H),this.v=new Vg,At(this.A,0,6,this.v),this.D=new Gg,At(this.A,0,7,this.D),yt(this.j,2,.5),yt(this.j,3,.3),yt(this.H,2,.5),yt(this.v,2,.5),yt(this.v,3,.3),yt(this.D,2,.5),yt(this.u,2,.5)}get baseOptions(){return Qt(this.A,Re,1)}set baseOptions(e){At(this.A,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&yt(this.j,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&yt(this.j,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&yt(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&yt(this.v,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&yt(this.v,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&yt(this.D,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&yt(this.u,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.I=typeof t=="function"?t:n,n0(this),si(this,e,i),i0(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.I=typeof n=="function"?n:i,n0(this),Ii(this,e,s,t),i0(this)}m(){var e=new bn;be(e,"input_frames_image"),ee(e,"pose_landmarks"),ee(e,"pose_world_landmarks"),ee(e,"face_landmarks"),ee(e,"left_hand_landmarks"),ee(e,"left_hand_world_landmarks"),ee(e,"right_hand_landmarks"),ee(e,"right_hand_world_landmarks");let t=new Gn,n=new Lm;bu(n,1,co("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(s,r){if(r!=null)if(Array.isArray(r))pe(s,2,tl(r,of,void 0,void 0,!1));else{if(!(typeof r=="string"||r instanceof Qi||sa(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");bu(s,2,Qu(r,!1,!1),nr())}})(n,this.A.g());let i=new fn;Wn(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Xc(i,8,Lm,n),me(i,"IMAGE:input_frames_image"),Jt(i,"POSE_LANDMARKS:pose_landmarks"),Jt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Jt(i,"FACE_LANDMARKS:face_landmarks"),Jt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Jt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Jt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Jt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Xn(e,i),ul(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Tc(s,this.h.poseLandmarks),dt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{dt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Jr(s),o.push(Ko(s)),dt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{dt(this,s)})),this.outputPoseSegmentationMasks&&(Jt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),eo(this,"pose_segmentation_mask"),this.g.W("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[so(this,s,!0,!this.I)],dt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],dt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Tc(s,this.h.faceLandmarks),dt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{dt(this,s)})),this.outputFaceBlendshapes&&(ee(e,"extra_blendshapes"),Jt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=al(s),o.push(Ef(s.g()??[]))),dt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{dt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Tc(s,this.h.leftHandLandmarks),dt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{dt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Jr(s),o.push(Ko(s)),dt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{dt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Tc(s,this.h.rightHandLandmarks),dt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{dt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Jr(s),o.push(Ko(s)),dt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{dt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};we.prototype.detectForVideo=we.prototype.G,we.prototype.detect=we.prototype.F,we.prototype.setOptions=we.prototype.o,we.createFromModelPath=function(e,t){return Zt(we,e,{baseOptions:{modelAssetPath:t}})},we.createFromModelBuffer=function(e,t){return Zt(we,e,{baseOptions:{modelAssetBuffer:t}})},we.createFromOptions=function(e,t){return Zt(we,e,t)},we.HAND_CONNECTIONS=Uf,we.POSE_CONNECTIONS=h1,we.FACE_LANDMARKS_LIPS=Rf,we.FACE_LANDMARKS_LEFT_EYE=Cf,we.FACE_LANDMARKS_LEFT_EYEBROW=Pf,we.FACE_LANDMARKS_LEFT_IRIS=o1,we.FACE_LANDMARKS_RIGHT_EYE=Lf,we.FACE_LANDMARKS_RIGHT_EYEBROW=If,we.FACE_LANDMARKS_RIGHT_IRIS=a1,we.FACE_LANDMARKS_FACE_OVAL=Df,we.FACE_LANDMARKS_CONTOURS=c1,we.FACE_LANDMARKS_TESSELATION=l1;var jn=class extends Rn{constructor(e,t){super(new ii(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},At(e=this.h=new Xg,0,1,t=new Re)}get baseOptions(){return Qt(this.h,Re,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return At(this.h,0,2,Ru(e,Qt(this.h,cl,2))),this.l(e)}ua(e,t){return this.j={classifications:[]},si(this,e,t),this.j}va(e,t,n){return this.j={classifications:[]},Ii(this,e,n,t),this.j}m(){var e=new bn;be(e,"input_image"),be(e,"norm_rect"),ee(e,"classifications");let t=new Gn;pi(t,Ob,this.h);let n=new fn;Wn(n,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),me(n,"IMAGE:input_image"),me(n,"NORM_RECT:norm_rect"),Jt(n,"CLASSIFICATIONS:classifications"),n.o(t),Xn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=(function(r){let o={classifications:es(r,xb,1).map((a=>Ef(Qt(a,pf,4)?.g()??[],di(ti(a,2),0),Ti(a,3))))};return Hc(ws(r,2))!=null&&(o.timestampMs=di(Hc(ws(r,2)),0)),o})(Mb(i)),dt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};jn.prototype.classifyForVideo=jn.prototype.va,jn.prototype.classify=jn.prototype.ua,jn.prototype.setOptions=jn.prototype.o,jn.createFromModelPath=function(e,t){return Zt(jn,e,{baseOptions:{modelAssetPath:t}})},jn.createFromModelBuffer=function(e,t){return Zt(jn,e,{baseOptions:{modelAssetBuffer:t}})},jn.createFromOptions=function(e,t){return Zt(jn,e,t)};var Hn=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!0),this.h=new qg,this.embeddings={embeddings:[]},At(e=this.h,0,1,t=new Re)}get baseOptions(){return Qt(this.h,Re,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){var t=this.h,n=Qt(this.h,Dm,2);return n=n?n.clone():new Dm,e.l2Normalize!==void 0?ea(n,1,e.l2Normalize):"l2Normalize"in e&&pe(n,1),e.quantize!==void 0?ea(n,2,e.quantize):"quantize"in e&&pe(n,2),At(t,0,2,n),this.l(e)}Ba(e,t){return si(this,e,t),this.embeddings}Ca(e,t,n){return Ii(this,e,n,t),this.embeddings}m(){var e=new bn;be(e,"image_in"),be(e,"norm_rect"),ee(e,"embeddings_out");let t=new Gn;pi(t,Bb,this.h);let n=new fn;Wn(n,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),Jt(n,"EMBEDDINGS:embeddings_out"),n.o(t),Xn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=wb(i),this.embeddings=(function(r){return{embeddings:es(r,Sb,1).map((o=>{let a={headIndex:di(ti(o,3),0)??-1,headName:Ti(o,4)??""};if(H0(o,Au,lu(o,1))!==void 0)o=$r(o=Qt(o,Au,lu(o,1)),1,Cs),a.floatEmbedding=o.slice();else{let c=new Uint8Array(0);a.quantizedEmbedding=Qt(o,bb,lu(o,2))?.qa()?.h()??c}return a})),timestampMs:di(Hc(ws(r,2)),0)}})(i),dt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Hn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Fm(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Fm(Nm(e.quantizedEmbedding),Nm(t.quantizedEmbedding))}return e},Hn.prototype.embedForVideo=Hn.prototype.Ca,Hn.prototype.embed=Hn.prototype.Ba,Hn.prototype.setOptions=Hn.prototype.o,Hn.createFromModelPath=function(e,t){return Zt(Hn,e,{baseOptions:{modelAssetPath:t}})},Hn.createFromModelBuffer=function(e,t){return Zt(Hn,e,{baseOptions:{modelAssetBuffer:t}})},Hn.createFromOptions=function(e,t){return Zt(Hn,e,t)};var Iu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function s0(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function r0(e){try{let t=new Iu(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{fl(e)}}Iu.prototype.close=Iu.prototype.close;var Tn=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new bf,this.v=new Yg,At(this.h,0,3,this.v),At(e=this.h,0,1,t=new Re)}get baseOptions(){return Qt(this.h,Re,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?pe(this.h,2,co(e.displayNamesLocale)):"displayNamesLocale"in e&&pe(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){(function(e){let t=es(e.fa(),fn,1).filter((n=>Ti(n,1).includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],1<t.length)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(Qt(t[0],Gn,7)?.l()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=Ti(n,1)}))})(this)}ga(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,s0(this),si(this,e,i),r0(this)}Na(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,s0(this),Ii(this,e,s,t),r0(this)}Fa(){return this.u}m(){var e=new bn;be(e,"image_in"),be(e,"norm_rect");let t=new Gn;pi(t,$g,this.h);let n=new fn;Wn(n,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),n.o(t),Xn(e,n),ul(this,e),this.outputConfidenceMasks&&(ee(e,"confidence_masks"),Jt(n,"CONFIDENCE_MASKS:confidence_masks"),eo(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>so(this,r,!0,!this.j))),dt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],dt(this,i)}))),this.outputCategoryMask&&(ee(e,"category_mask"),Jt(n,"CATEGORY_MASK:category_mask"),eo(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=so(this,i,!1,!this.j),dt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,dt(this,i)}))),ee(e,"quality_scores"),Jt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,dt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Tn.prototype.getLabels=Tn.prototype.Fa,Tn.prototype.segmentForVideo=Tn.prototype.Na,Tn.prototype.segment=Tn.prototype.ga,Tn.prototype.setOptions=Tn.prototype.o,Tn.createFromModelPath=function(e,t){return Zt(Tn,e,{baseOptions:{modelAssetPath:t}})},Tn.createFromModelBuffer=function(e,t){return Zt(Tn,e,{baseOptions:{modelAssetBuffer:t}})},Tn.createFromOptions=function(e,t){return Zt(Tn,e,t)};var Du=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Du.prototype.close=Du.prototype.close;var Zb=class extends xt{constructor(e){super(e)}},ro=[0,Fe,-2],$b=[0,ts,-3,ze],ml=[0,ts,-3,ze,ts,-1],u1=[0,ml],Jb=[0,u1,ro],jb=[0,ml,ro],f1=[0,ml,Fe,-1],Kb=[0,f1,ro],Qb=[0,ts,-3,ze,ro,-1],tS=[0,ts,-3,ze,Ci],du=class extends xt{constructor(e){super(e)}},o0=[0,ts,-1,ze],d1=class extends xt{constructor(){super()}};d1.B=[1];var a0=class extends xt{constructor(e){super(e)}},Uu=[1,2,3,4,5,6,7,8,9,10,14,15],eS=[0,Uu,fe,ml,fe,jb,fe,u1,fe,Jb,fe,o0,fe,tS,fe,$b,fe,[0,ue,ts,-2,ze,Fe,ze,-1,2,ts,ro],fe,f1,fe,Kb,ts,ro,ue,fe,Qb,fe,[0,Xe,o0]],nS=[0,ue,Fe,-1,ze],Nu=class extends xt{constructor(){super()}};Nu.B=[1],Nu.prototype.g=ol([0,Xe,eS,ue,nS]);var Ei=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new bf,this.v=new Yg,At(this.h,0,3,this.v),At(e=this.h,0,1,t=new Re)}get baseOptions(){return Qt(this.h,Re,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}ga(e,t,n,i){let s=typeof n!="function"?n:{};this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.J+1,i=new Nu;let r=new a0;var o=new Zb;if(Ri(o,1,255),At(r,0,12,o),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var a=new du;ea(a,3,!0),yt(a,1,t.keypoint.x),yt(a,2,t.keypoint.y),Zo(r,5,Uu,a)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new d1,t.scribble))ea(t=new du,3,!0),yt(t,1,a.x),yt(t,2,a.y),Xc(o,1,du,t);Zo(r,15,Uu,o)}Xc(i,1,a0,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",n),si(this,e,s);t:{try{let l=new Du(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var c=l;break t}this.j(l)}finally{fl(this)}c=void 0}return c}m(){var e=new bn;be(e,"image_in"),be(e,"roi_in"),be(e,"norm_rect_in");let t=new Gn;pi(t,$g,this.h);let n=new fn;Wn(n,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),me(n,"IMAGE:image_in"),me(n,"ROI:roi_in"),me(n,"NORM_RECT:norm_rect_in"),n.o(t),Xn(e,n),ul(this,e),this.outputConfidenceMasks&&(ee(e,"confidence_masks"),Jt(n,"CONFIDENCE_MASKS:confidence_masks"),eo(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>so(this,r,!0,!this.j))),dt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],dt(this,i)}))),this.outputCategoryMask&&(ee(e,"category_mask"),Jt(n,"CATEGORY_MASK:category_mask"),eo(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=so(this,i,!1,!this.j),dt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,dt(this,i)}))),ee(e,"quality_scores"),Jt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,dt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ei.prototype.segment=Ei.prototype.ga,Ei.prototype.setOptions=Ei.prototype.o,Ei.createFromModelPath=function(e,t){return Zt(Ei,e,{baseOptions:{modelAssetPath:t}})},Ei.createFromModelBuffer=function(e,t){return Zt(Ei,e,{baseOptions:{modelAssetBuffer:t}})},Ei.createFromOptions=function(e,t){return Zt(Ei,e,t)};var Kn=class extends Rn{constructor(e,t){super(new ii(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},At(e=this.h=new Sf,0,1,t=new Re)}get baseOptions(){return Qt(this.h,Re,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?pe(this.h,2,co(e.displayNamesLocale)):"displayNamesLocale"in e&&pe(this.h,2),e.maxResults!==void 0?Ri(this.h,3,e.maxResults):"maxResults"in e&&pe(this.h,3),e.scoreThreshold!==void 0?yt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&pe(this.h,4),e.categoryAllowlist!==void 0?Wc(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&pe(this.h,5),e.categoryDenylist!==void 0?Wc(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&pe(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},si(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Ii(this,e,n,t),this.j}m(){var e=new bn;be(e,"input_frame_gpu"),be(e,"norm_rect"),ee(e,"detections");let t=new Gn;pi(t,zb,this.h);let n=new fn;Wn(n,"mediapipe.tasks.vision.ObjectDetectorGraph"),me(n,"IMAGE:input_frame_gpu"),me(n,"NORM_RECT:norm_rect"),Jt(n,"DETECTIONS:detections"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=gg(r),this.j.detections.push(jg(i));dt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Kn.prototype.detectForVideo=Kn.prototype.G,Kn.prototype.detect=Kn.prototype.F,Kn.prototype.setOptions=Kn.prototype.o,Kn.createFromModelPath=async function(e,t){return Zt(Kn,e,{baseOptions:{modelAssetPath:t}})},Kn.createFromModelBuffer=function(e,t){return Zt(Kn,e,{baseOptions:{modelAssetBuffer:t}})},Kn.createFromOptions=function(e,t){return Zt(Kn,e,t)};var Fu=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function c0(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function l0(e){try{let t=new Fu(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.j)return t;e.j(t)}finally{fl(e)}}Fu.prototype.close=Fu.prototype.close;var yn=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,At(e=this.h=new Jg,0,1,t=new Re),this.D=new Gg,At(this.h,0,3,this.D),this.v=new Vg,At(this.h,0,2,this.v),Ri(this.v,4,1),yt(this.v,2,.5),yt(this.D,2,.5),yt(this.h,4,.5)}get baseOptions(){return Qt(this.h,Re,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"numPoses"in e&&Ri(this.v,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&yt(this.v,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&yt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&yt(this.D,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,c0(this),si(this,e,i),l0(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,c0(this),Ii(this,e,s,t),l0(this)}m(){var e=new bn;be(e,"image_in"),be(e,"norm_rect"),ee(e,"normalized_landmarks"),ee(e,"world_landmarks"),ee(e,"segmentation_masks");let t=new Gn;pi(t,Hb,this.h);let n=new fn;Wn(n,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),Jt(n,"NORM_LANDMARKS:normalized_landmarks"),Jt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Xn(e,n),ul(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=ua(r),this.landmarks.push(hl(i));dt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],dt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=Jr(r),this.worldLandmarks.push(Ko(i));dt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],dt(this,i)})),this.outputSegmentationMasks&&(Jt(n,"SEGMENTATION_MASK:segmentation_masks"),eo(this,"segmentation_masks"),this.g.da("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>so(this,r,!0,!this.j))),dt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],dt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};yn.prototype.detectForVideo=yn.prototype.G,yn.prototype.detect=yn.prototype.F,yn.prototype.setOptions=yn.prototype.o,yn.createFromModelPath=function(e,t){return Zt(yn,e,{baseOptions:{modelAssetPath:t}})},yn.createFromModelBuffer=function(e,t){return Zt(yn,e,{baseOptions:{modelAssetBuffer:t}})},yn.createFromOptions=function(e,t){return Zt(yn,e,t)},yn.POSE_CONNECTIONS=h1;var iS=Math.PI,qe=(e,t,n)=>Math.min(Math.max(e,t),n),Nf=class{constructor(t=1.4,n=.25){this.mc=t,this.b=n,this.x=null,this.dx=0}f(t,n){if(this.x===null)return this.x=t,t;let i=r=>1/(1+1/(2*iS*r*n)),s=(t-this.x)/n;return this.dx+=(s-this.dx)*i(1),this.x+=(t-this.x)*i(this.mc+this.b*Math.abs(this.dx)),this.x}reset(){this.x=null,this.dx=0}},qn=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],sS=e=>Math.hypot(...e),pa=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],rS=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Di=e=>{let t=sS(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},da=(e,t)=>Math.acos(qe(pa(Di(e),Di(t)),-1,1)),gl=class{constructor(t){this.base=t,this.F=new Map,this.st={face:null,hands:{L:null,R:null},pose:null,t:0},this.n=0}flt(t,n,i,s,r){let o=this.F.get(t);return o||(o=new Nf(s,r),this.F.set(t,o)),o.f(n,i)}async start(t,n,i={}){if(!navigator.mediaDevices?.getUserMedia)throw new Error("\u9019\u500B\u700F\u89BD\u5668\u4E0D\u80FD\u958B\u651D\u5F71\u6A5F\u3002\u8ACB\u7528 Chrome \u6216 Safari \u958B\u555F\u7DB2\u5740\uFF08\u4E0D\u8981\u7528 App \u5167\u5EFA\u700F\u89BD\u5668\uFF09");if(n("\u8ACB\u5141\u8A31\u4F7F\u7528\u651D\u5F71\u6A5F\u2026"),this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1}),t.srcObject=this.stream,await t.play(),!this.face){n("\u8F09\u5165\u52D5\u4F5C\u8FA8\u8B58\uFF08\u7B2C\u4E00\u6B21\u7D04 25 MB\uFF09\u2026");let s=await xs.forVisionTasks(this.base+"tasks-vision/0.10.14/wasm"),r=async(o,a,c)=>{for(let l of["GPU","CPU"])try{return await o.createFromOptions(s,{baseOptions:{modelAssetPath:this.base+a,delegate:l},runningMode:"VIDEO",...c})}catch(h){if(l==="CPU")throw h}};this.face=await r(Ae,"face_landmarker/float16/1/face_landmarker.task",{numFaces:1,outputFaceBlendshapes:!0,outputFacialTransformationMatrixes:!0}),n("\u81C9\u90E8\u5C31\u7DD2\uFF0C\u8F09\u5165\u624B\u90E8\u2026"),this.hand=await r(xn,"hand_landmarker/hand_landmarker.task",{numHands:2,minHandDetectionConfidence:.5,minTrackingConfidence:.5}).catch(()=>null),n("\u624B\u90E8\u5C31\u7DD2\uFF0C\u8F09\u5165\u8EAB\u9AD4\u2026"),this.poseM=await r(yn,"pose_landmarker/pose_landmarker_lite.task",{numPoses:1,minPoseDetectionConfidence:.5}).catch(()=>null)}this.video=t,this.on=!0,this.last=-1,n("")}stop(){this.on=!1,this.stream?.getTracks().forEach(t=>t.stop()),this.st.face=this.st.pose=null,this.st.hands={L:null,R:null}}step(t){if(!this.on||this.video.readyState<2||this.video.currentTime===this.last)return!1;let n=this.video;this.last=n.currentTime;let i=qe((t-(this.tp||t-33))/1e3,.008,.12);this.tp=t,this.n++;let s=n.videoWidth/n.videoHeight,r=this.face.detectForVideo(n,t);this.readFace(r,i,s);let o=this.poseM&&this.hand;return this.hand&&(!o||this.n%2===0)&&this.readHands(this.hand.detectForVideo(n,t),i*(o?2:1),s,t),this.poseM&&(!o||this.n%2===1)&&this.readPose(this.poseM.detectForVideo(n,t),i*(o?2:1),s,t),this.st.t=t,!0}readFace(t,n,i){if(!t.faceLandmarks?.length){this.st.face=null;return}let s=t.facialTransformationMatrixes?.[0]?.data,r={};for(let m of t.faceBlendshapes[0].categories)r[m.categoryName]=m.score;let o=0,a=0,c=0;if(s){let m=s[8],g=s[9],_=s[10],p=s[1],d=s[5];a=Math.asin(qe(g,-1,1)),o=Math.atan2(m,_),c=Math.atan2(p,d)}let l=t.faceLandmarks[0],h=l[1],u=(m,g,_=1.6,p=.6)=>this.flt("f"+m,g,n,_,p),f={yaw:u("y",-o),pitch:u("p",a),roll:u("r",-c),x:u("x",(.5-h.x)*i),y:u("yy",.5-h.y),z:u("z",s?-s[14]:40),B:{}};for(let m in r)f.B[m]=this.flt("b"+m,r[m],n,/Blink/.test(m)?6:3.2,2);this.st.face=f}readHands(t,n,i,s){let r={L:null,R:null},o=t.landmarks?.length||0,a=this.st.face?.x,c=o===2&&Math.abs(t.landmarks[0][0].x-t.landmarks[1][0].x)>.08?t.landmarks[0][0].x<t.landmarks[1][0].x?["R","L"]:["L","R"]:null;for(let l=0;l<o;l++){let u=(t.handednesses||t.handedness)[l][0].categoryName==="Left"?"R":"L",f=t.landmarks[l],m=this.st.pose;if(m){let S=f[0],O=Math.hypot(S.x-m.raw[15].x,S.y-m.raw[15].y),j=Math.hypot(S.x-m.raw[16].x,S.y-m.raw[16].y);Math.abs(O-j)>.06&&m.raw[15].visibility>.4&&m.raw[16].visibility>.4&&(u=O<j?"L":"R")}if(c)u=c[l];else if(o===1&&a!=null){let S=(.5-f[0].x)*i-a;Math.abs(S)>.3&&(u=S>0?"R":"L")}let g=u==="L"?"R":"L";if(r[g])continue;let _=t.worldLandmarks[l].map((S,O)=>[this.flt(g+O+"x",-S.x,n,2.2,8),this.flt(g+O+"y",-S.y,n,2.2,8),this.flt(g+O+"z",-S.z,n,1.6,6)]),p=g==="L"?1:-1,d=Di(qn(_[9],_[0])),E=Di(rS(d,qn(_[5],_[17])).map(S=>S*p)),y=Di(qn(_[5],_[17])),A=[];for(let S=1;S<5;S++){let O=1+S*4,j=qn(_[O+1],_[O]),W=qn(_[O+2],_[O+1]),R=qn(_[O+3],_[O+2]),L=Math.atan2(pa(Di(j),E),pa(Di(j),d));A.push({c:[qe(L,-.35,1.6),qe(da(j,W),0,1.85),qe(da(W,R)*.9,0,1.2)],sp:qe(-Math.asin(qe(pa(Di(j),y),-1,1))*.9*Math.cos(qe(L,0,1.4))*-1,-.35,.35)})}let P=qn(_[2],_[1]),T=qn(_[3],_[2]),w=qn(_[4],_[3]),$=qe(Math.asin(qe(pa(Di(qn(_[4],_[1])),E),-1,1)),-.2,1),x=qe(da(qn(_[4],_[2]),y)-.75,0,1.4);A.unshift({c:[qe($*.9,0,.9),qe(da(P,T),0,.9),qe(da(T,w),0,1.2)],sp:-qe(x*.55,0,.6)}),r[g]={u:d,pn:E,flex:A,img:[(.5-f[0].x)*i,.5-f[0].y],size:Math.hypot((f[0].x-f[9].x)*i,f[0].y-f[9].y),t:s}}for(let l of"LR")if(!r[l])for(let h=0;h<21;h++)for(let u of"xyz")this.F.get(l+h+u)?.reset();this.st.hands=r}readPose(t,n,i,s){if(!t.worldLandmarks?.length){this.st.pose=null;return}let r=t.landmarks[0],o=t.worldLandmarks[0].map((f,m)=>[this.flt("p"+m+"x",-f.x,n,1.8,2.2),this.flt("p"+m+"y",-f.y,n,1.8,2.2),this.flt("p"+m+"z",-f.z,n,1,1.2)]),a=f=>f.x>-.02&&f.x<1.02&&f.y>-.02&&f.y<1.03,c=r.map((f,m)=>this.flt("v"+m,(f.visibility??1)*(a(f)?1:.1),n,1.2,0)),l={raw:r,W:o,vis:c,t:s,A:i},h=qn(o[11],o[12]),u=Di(qn(o[12],o[11]));l.twist=Math.atan2(-u[2],u[0]),l.tilt=Math.asin(qe(u[1],-1,1)),l.sx=(.5-(r[11].x+r[12].x)/2)*i,l.sy=.5-(r[11].y+r[12].y)/2,l.sw=Math.hypot((r[11].x-r[12].x)*i,r[11].y-r[12].y),l.legs=Math.min(c[25],c[26],c[27],c[28])>.55,this.st.pose=l}};function p1(e){let t=h=>e[h]||0,n=(h,u,f)=>qe((h-u)/(f-u),0,1),i=n(t("eyeBlinkRight"),.12,.62),s=n(t("eyeBlinkLeft"),.12,.62),r=n((t("mouthSmileLeft")+t("mouthSmileRight"))/2,.12,.75),o=n(t("jawOpen"),.03,.55),a=n(t("mouthPucker"),.25,.85),c=n(t("mouthFunnel"),.08,.55),l=n((t("mouthStretchLeft")+t("mouthStretchRight"))/2,.12,.6);return{blinkL:Math.abs(i-s)<.28?(i+s)/2:i,blinkR:Math.abs(i-s)<.28?(i+s)/2:s,smile:r,jaw:o,puck:a,fun:c,wide:l,browUp:n(t("browInnerUp"),.12,.7),browDn:n((t("browDownLeft")+t("browDownRight"))/2,.12,.7),wideEye:n((t("eyeWideLeft")+t("eyeWideRight"))/2,.12,.6),frown:n((t("mouthFrownLeft")+t("mouthFrownRight"))/2,.1,.5),gx:qe((t("eyeLookInLeft")-t("eyeLookOutLeft")+(t("eyeLookOutRight")-t("eyeLookInRight")))/2,-1,1),gy:qe((t("eyeLookUpLeft")+t("eyeLookUpRight")-(t("eyeLookDownLeft")+t("eyeLookDownRight")))/2,-1,1)}}var m1=(e,t,n)=>Math.min(Math.max(e,t),n),sr={room:{n:"\u76F4\u64AD\u623F",w:{src:"room",box:[.2,.145,.815,.583],vp:[.5,.45]},t:{src:"room_v",box:[.2,.2,.8,.6],vp:[.5,.45]},tint:"linear-gradient(105deg,rgba(255,176,96,.20),rgba(70,60,230,.10) 45%,rgba(255,150,90,.14))",sh:.5,fg:1},loft:{n:"\u767D\u5929\u5DE5\u4F5C\u5BA4",w:{src:"loft",box:[.314,.076,.835,.609],vp:[.5,.45]},t:{src:"loft_v",box:[.2,.12,.8,.6],vp:[.5,.45]},tint:"linear-gradient(120deg,rgba(255,240,205,.30),rgba(255,255,255,0) 55%,rgba(120,120,220,.10))",sh:.34,fg:1},roof:{n:"\u5C4B\u9802\u8857\u982D",w:{src:"roof",box:[.246,-3,.778,.538],vp:[.5,.44]},t:{src:"roof_v",box:[.18,-3,.82,.56],vp:[.5,.45]},tint:"linear-gradient(180deg,rgba(255,120,150,.16),rgba(255,170,120,.12) 40%,rgba(60,60,210,.16))",sh:.46,fg:0},white:{n:"\u7D14\u767D",css:"#f4f3fb",sh:.18},green:{n:"\u7DA0\u5E55",css:"#00b140",sh:0}},oS=`precision highp float; varying vec2 v; uniform sampler2D t,o,tb,ob; uniform vec4 box,boxO; uniform vec2 vp,vpO; uniform vec3 cam; uniform vec2 at; uniform float sc,asp,ia,iaO,mixv,blur,px; 
vec3 one(sampler2D s,sampler2D sb,vec4 b,vec2 p0,float a){ vec2 q=(v-at)/sc; q.x*=asp/a; vec2 L=(b.xy-p0),R=(b.zw-p0); vec3 d=vec3(q,1.); vec3 c=vec3(cam.xy*vec2(1./a,1.),cam.z); float tt=(1.-c.z)/d.z; 
  if(d.x<-1e-5) tt=min(tt,(L.x-c.x)/d.x); if(d.x>1e-5) tt=min(tt,(R.x-c.x)/d.x); if(d.y<-1e-5) tt=min(tt,(L.y-c.y)/d.y); if(d.y>1e-5) tt=min(tt,(R.y-c.y)/d.y); vec3 h=c+d*tt; vec2 uv=clamp(p0+h.xy/max(h.z,.05),.002,.998); float far=smoothstep(.15,1.,h.z); return mix(texture2D(s,uv).rgb,texture2D(sb,uv).rgb,clamp(px*(.45+.75*far),0.,1.)); }
void main(){ vec3 a=one(t,tb,box,vp,ia); if(mixv<1.) a=mix(one(o,ob,boxO,vpO,iaO),a,mixv); gl_FragColor=vec4(a,1.); }`,_l=class{constructor(t){this.base=t,this.c=document.getElementById("bgc"),this.fg=document.getElementById("fg"),this.tint=document.getElementById("tint"),this.g=this.c.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"low-power"}),this.tx={},this.k=null,this.m=1,this.cam=[0,0,0];let n=this.g;if(!n)return;let i=(o,a)=>{let c=n.createShader(o);return n.shaderSource(c,a),n.compileShader(c),n.getShaderParameter(c,n.COMPILE_STATUS)||console.error(n.getShaderInfoLog(c)),c},s=this.p=n.createProgram();n.attachShader(s,i(n.VERTEX_SHADER,"attribute vec2 a; varying vec2 v; void main(){ v=vec2(a.x*.5+.5,.5-a.y*.5); gl_Position=vec4(a,0.,1.); }")),n.attachShader(s,i(n.FRAGMENT_SHADER,oS)),n.linkProgram(s),n.useProgram(s),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let r=n.getAttribLocation(s,"a");n.enableVertexAttribArray(r),n.vertexAttribPointer(r,2,n.FLOAT,!1,0,0),this.u=o=>n.getUniformLocation(s,o)}one(t){return new Promise((n,i)=>{let s=new Image;s.onload=()=>{let r=this.g,o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGB,r.RGB,r.UNSIGNED_BYTE,s);for(let[a,c]of[[r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE],[r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE],[r.TEXTURE_MIN_FILTER,r.LINEAR],[r.TEXTURE_MAG_FILTER,r.LINEAR]])r.texParameteri(r.TEXTURE_2D,a,c);n({t:o,a:s.width/s.height})},s.onerror=()=>i(new Error("\u80CC\u666F\u8B80\u53D6\u5931\u6557")),s.src=this.base+t+".webp"})}async load(t){if(this.tx[t])return this.tx[t];let[n,i]=await Promise.all([this.one(t),this.one(t+"_b")]);return this.tx[t]={t:n.t,b:i.t,a:n.a}}variant(t){let n=sr[t];return n.css?null:innerWidth/innerHeight<1?n.t:n.w}async set(t){let n=sr[t];this.want=t;let i=this.variant(t);if(i){let s=await this.load(i.src);if(this.want!==t)return;this.prev=this.cur,this.cur={v:i,x:s},this.m=this.prev?0:1}else this.cur=null,this.m=1;this.k=t,this.c.hidden=!i,document.body.style.background=n.css||"#17163a",document.body.dataset.scene=t,this.fg.hidden=!n.fg,this.tint.style.background=n.tint||"none",this.dirty=9}draw(t,n,i,s){if(!this.cur||!this.g)return;let r=this.g,o=Math.min(devicePixelRatio,1.5)*(s>1.4?.6:.85),a=Math.round(innerWidth*o),c=Math.round(innerHeight*o);(this.c.width!==a||this.c.height!==c)&&(this.c.width=a,this.c.height=c);let l=this.variant(this.k);l&&l!==this.cur.v&&!this.sw&&(this.sw=1,this.set(this.k).finally(()=>this.sw=0)),this.m=Math.min(1,this.m+t*2.2);let{v:h,x:u}=this.cur,f=innerWidth/innerHeight,m=[.5,m1(.315+.1*(s-1),0,.46)],_=Math.max((1-m[1])/(1-h.vp[1]),m[1]/h.vp[1],f/u.a*Math.max(.5/h.vp[0],.5/(1-h.vp[0])))*(1.03+.17*Math.sqrt(Math.max(s-1,0)));r.viewport(0,0,a,c);let p=this.u;r.useProgram(this.p);let d=(y,A,P)=>{r.activeTexture(r.TEXTURE0+A),r.bindTexture(r.TEXTURE_2D,P),r.uniform1i(p(y),A)},E=this.m<1&&this.prev?this.prev:this.cur;d("t",0,u.t),d("o",1,E.x.t),d("tb",2,u.b),d("ob",3,E.x.b),r.uniform4fv(p("box"),h.box),r.uniform2fv(p("vp"),h.vp),r.uniform4fv(p("boxO"),E.v.box),r.uniform2fv(p("vpO"),E.v.vp),r.uniform1f(p("ia"),u.a),r.uniform1f(p("iaO"),E.x.a),r.uniform3f(p("cam"),n*.075,i*.04,.02+.06*Math.min(Math.max(s-1,0),1.5)),r.uniform2fv(p("at"),m),r.uniform1f(p("sc"),_),r.uniform1f(p("asp"),f),r.uniform1f(p("mixv"),this.m),r.uniform1f(p("blur"),1),r.uniform1f(p("px"),.12+.8*m1((s-1)/1.6,0,1)),r.drawArrays(r.TRIANGLES,0,3),this.fg.style.transform=`translate(${(-n*5.5).toFixed(2)}vmax,${(-i*3+(s-1)*3).toFixed(2)}vmax) scale(${(1.08+.12*(s-1)).toFixed(3)})`}};var Se=e=>document.getElementById(e),Is=new URLSearchParams(location.search),ne=(e,t,n)=>Math.min(Math.max(e,t),n),Bi=(e,t,n)=>e+(t-e)*n,Ln=(e,t,n)=>(n=ne((n-e)/(t-e),0,1),n*n*(3-2*n)),In=e=>{Se("status").textContent=e||"",Se("status").hidden=!e},Hf=class{constructor(t,n){this.x=t,this.v=0,this.hz=n}to(t,n,i=this.hz,s=1){let r=6.283*i,o=Math.max(1,Math.ceil(n*r*2)),a=n/o;for(let c=0;c<o;c++)this.v+=(r*r*(t-this.x)-2*s*r*this.v)*a,this.x+=this.v*a;return this.x}},g1={},Le=(e,t,n,i=2.2,s=1)=>(g1[e]||(g1[e]=new Hf(t,i))).to(t,n,i,s),ns=(e,t)=>Math.sin(e*.73+t)*.5+Math.sin(e*1.31+t*2.1)*.3+Math.sin(e*2.17+t*.7)*.2,fr=new Uo({canvas:Se("view"),alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:Is.has("shot")});fr.outputColorSpace=li;fr.autoClear=!1;fr.setClearColor(0,0);var El=new hc,rr=new Do(0,1,0,1,-10,10),qf=470,aS=[784,404],Yf=`precision highp float; varying vec2 vU; uniform sampler2D map; uniform float op; uniform int ws; ${yc} vec4 W(vec4 c){ return c.a<.004?c:vec4(wearC(clamp(c.rgb/c.a,0.,1.),ws)*c.a,c.a); } `,Zf=e=>({ws:{value:/[A-D]$/.test(e)?"ABCD".indexOf(e.slice(-1)):0},...zo[/[A-D]$/.test(e)?e.slice(-1):"A"]}),wl={},Ds,A1=new $n,cS=e=>new Promise((t,n)=>A1.load("parts/"+e+".webp?v7",i=>{i.colorSpace=Pe,i.premultiplyAlpha=!0,i.flipY=!1,i.generateMipmaps=!0,i.minFilter=ps,i.anisotropy=4,wl[e]=i,t()},void 0,()=>n(new Error("\u5716\u5C64 "+e+" \u8B80\u53D6\u5931\u6557")))),$f={rot:{value:new N}};function Jf(e,t,n,i,s,r){let o=new _n,a=[],c=[],l=[];for(let h=0;h<=r;h++)for(let u=0;u<=s;u++)a.push(e+n*u/s,t+i*h/r,0),c.push(u/s,h/r);for(let h=0;h<r;h++)for(let u=0;u<s;u++){let f=h*(s+1)+u;l.push(f,f+1,f+s+1,f+1,f+s+2,f+s+1)}return o.setAttribute("position",new sn(a,3)),o.setAttribute("uv",new sn(c,2)),o.setIndex(l),o}var lS=0,Fi={};function Al(e,t,n,i,s){let r=new vn({vertexShader:n,fragmentShader:i,uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,side:mn,blending:Gh,blendSrc:fc,blendDst:Or,blendSrcAlpha:fc,blendDstAlpha:Or}),o=new cn(t,r);return o.frustumCulled=!1,o.renderOrder=lS++,El.add(o),Fi[e]=o}var T1=Yf+"void main(){ gl_FragColor=W(texture2D(map,vU))*op; }",Ni,Oi={f:[],p:[],d:[]},te={},hS="uniform vec4 pl; uniform vec3 sway; uniform float roll,HFs; uniform vec2 nk; varying vec2 vU; void main(){ vU=uv; vec2 d=uv-nk; d.x*=1.; float w=smoothstep(.015,.10,length(d*vec2(1.,1.15))); float a=roll*w; vec2 q=vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a)); float c=cos(pl.w),s=sin(pl.w); q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*HFs+pl.xy; gl_Position=projectionMatrix*viewMatrix*vec4(q,0.,1.); }",uS=`precision highp float; varying vec2 vU; uniform sampler2D fA,fB,pA,pB,dA; uniform float t,op,pitch,smile,mo,mw,wide; uniform vec2 bl,gz; uniform vec4 bA,bB,s0,s1; uniform vec4 eA[2],eB[2],mA,mB; uniform vec3 lA,lB; uniform vec2 fc; uniform vec4 hs[3]; uniform float cA,cB;
${Yr}
vec4 T(sampler2D m,vec2 p){ vec2 k=step(vec2(0.),p)*step(p,vec2(1.)); return texture2D(m,p)*k.x*k.y; }
float ell(vec2 p,vec4 e,float s){ vec2 d=(p-e.xy)/(e.zw*s); return dot(d,d); }
${$p}
vec4 base(sampler2D f,vec2 q,vec4 a,vec4 b,vec4 m){ vec2 o=vec2(0.); o+=gz*.8*exp(-ell(q,vec4(a.xy,a.zw),.62)*1.4)*step(.001,a.z); o+=gz*.8*exp(-ell(q,vec4(b.xy,b.zw),.62)*1.4)*step(.001,b.z); vec2 d=(q-m.xy)/(m.zw*vec2(1.7,2.4)); float r=exp(-dot(d,d)*1.1); o.y+=smile*.014*(d.x*d.x*3.-.22)*r; o.x-=smile*.006*d.x*r*2.; return T(f,q+o); }
vec4 look(sampler2D f,sampler2D p,sampler2D X,vec4 xb,vec2 q,vec4 bx,vec4 a,vec4 b,vec4 m,vec3 l,vec4 i0,vec4 i1){ vec2 q00=q; vec4 XA,XB; eyes2(a,b,XA,XB); if(b.z+a.z>.001) q+=warpEye(q,XA,m.x)+warpEye(q,XB,m.x); vec4 c=base(f,q,a,b,m); float ys=mix(max(l.x,l.y),l.z,.55); 
  for(int i=0;i<2;i++){ vec4 e=i==0?a:b; float k=i==0?bl.x:bl.y, yl=i==0?l.x:l.y; if(e.z<.001||k<.01) continue; vec4 P=T(p,(q-bx.xy)/bx.zw)*step(q.y,ys)*smoothstep(1.45,1.15,sqrt(ell(q,e,1.))); { float lu=dot(P.rgb,vec3(.33))/max(P.a,.01), hk=(1.-smoothstep(.50,.62,k))*smoothstep(yl-.030,yl-.018,q.y); vec4 ck=T(f,vec2(mix(q.x,e.x,.6),e.y+e.w+.030)); P=mix(P,vec4(ck.rgb,1.)*P.a*(1.-smoothstep(.62,.84,abs(q.x-e.x)/e.z)),hk*(1.-smoothstep(.50,.72,lu))*step(.9,ck.a)); } vec4 cc=c*(1.-P.a)+P; float sq=max(1.-k*1.12,.04), yc=mix(e.y,yl,.75); vec2 q2=vec2(q.x,yc+(q.y-yc)/sq); vec4 op=T(f,q2); float em=(1.-smoothstep(.80,1.02,sqrt(ell(q2,e,1.))))*(1.-smoothstep(.54,.64,k)); vec4 cl=c*(1.-P.a)+P; /* \u534A\u9589\uFF1A\u5148\u628A\u773C\u775B\u5340\u63DB\u6210\u4E7E\u6DE8\u7684\u773C\u76AE\uFF0C\u518D\u758A\u4E0A\u58D3\u6241\u7684\u773C\u775B */ vec2 qs=vec2(q.x,yl+(q.y-yl)*1.); float lid=smoothstep(0.,.10,k); vec4 r=mix(c,cl,lid*max(smoothstep(.28,.36,k),em)); r=mix(r,op,em); c=r; }
  if(mo>.01){ float s=mix(.30,1.,mo); vec2 q2=vec2(m.x+(q.x-m.x)/mw,l.z+(q.y-l.z)/(q.y>l.z?s:1.)); vec4 P=T(p,(q2-bx.xy)/bx.zw)*step(ys,q2.y); c=mix(c,c*(1.-P.a)+P,smoothstep(.02,.16,mo)); } if(xk>.004) c=drawn(c,X,xb,q00,a,b,m); return c; }
vec4 mx4(vec4 a,vec4 b){ return a.z<.001?b:b.z<.001?a:mix(a,b,t); }
void main(){ vec2 q=vU; vec4 d0=texture2D(dA,q); 
  // \u9AEE\u5C3E\uFF1A\u8D8A\u4E0B\u9762\u64FA\u8D8A\u591A\uFF0C\u4E94\u6BB5\u5F48\u7C27
  float w=d0.b; float u=clamp((q.x-.12)/.76,0.,1.)*2.; vec4 h=u<1.?mix(hs[0],hs[1],u):mix(hs[1],hs[2],u-1.); float dx=h.x*w+h.y*w*w; q.x-=dx; q.y+=abs(dx)*.12;
  // \u9EDE\u982D\uFF1A\u4F9D\u7403\u9762\u6DF1\u5EA6\u4E0A\u4E0B\u79FB\uFF0C\u524D\u9762\u52D5\u5F97\u591A\u3001\u8F2A\u5ED3\u52D5\u5F97\u5C11
  vec2 g=(q-fc)/vec2(.40,.46); float z=sqrt(max(0.,1.-min(dot(g,g),1.))); float fz=z*smoothstep(.93,.74,q.y); q.y-=pitch*.115*fz; q.y=fc.y+(q.y-fc.y)*(1.+abs(pitch)*.05*fz); q.y-=pitch*(q.y-fc.y)*g.x*g.x*.0;
  vec4 dd=texture2D(dA,q); vec2 fl=(dd.rg*255.-128.)/1700.; vec4 A=look(fA,pA,xA,xbA,q-t*fl,bA,eA[0],eA[1],mA,lA,iA[0],iA[1]); A=hairA(A,cA,q-t*fl); if(t>.004){ vec4 B=look(fB,pB,xB,xbB,q+(1.-t)*fl,bB,eB[0],eB[1],mB,lB,iB[0],iB[1]); B=hairA(B,cB,q+(1.-t)*fl); A=mix(A,B,mix(t,smoothstep(mix(.36,.47,xc),mix(.64,.53,xc),t),xk)); } gl_FragColor=A*op; }`,_a=(e,t,n)=>new Promise((i,s)=>A1.load(va+e,r=>{r.colorSpace=Pe,r.premultiplyAlpha=!n,r.flipY=!1,r.generateMipmaps=!!t,r.minFilter=t?ps:tn,i(r)},void 0,()=>s(new Error("\u982D\u90E8 "+e+" \u8B80\u53D6\u5931\u6557")))),va=Is.get("hd")?Is.get("hd")+"/":"head/";async function fS(){Ni=await(await fetch(va+"m.json?v15")).json();let e=Ni.n,t=e>>1,n=[...Array(e).keys()].sort((r,o)=>Math.abs(r-t)-Math.abs(o-t)),i=0,s=async()=>{for(;i<n.length;){let r=n[i++],o=String(r).padStart(2,"0");[Oi.f[r],Oi.p[r],Oi.d[r]]=await Promise.all([_a("f"+o+".webp?v15",1),_a("p"+o+".webp?v15",0),_a("d"+o+".png?v15",0,1)])}};await Promise.all([s(),s(),s(),s(),Kp(va+"x/"),Qh(va)])}var vl={},Ff=null;async function R1(e){let t=["","../headS/","../headL/"][e|0];e&&!vl[e]&&(vl[e]=(async()=>{let i=Ni.n,s=[],r=[],o=0,a=async()=>{for(;o<i;){let l=o++,h=String(l).padStart(2,"0");[s[l],r[l]]=await Promise.all([_a(t+"f"+h+".webp?s2",1),_a(t+"d"+h+".png?s2",0,1)])}},[c]=await Promise.all([Qh(va+t,!1),a(),a(),a(),a()]);return{f:s,d:r,hm:c}})().catch(i=>{throw vl[e]=null,i})),Ff=Ff||{f:Oi.f,d:Oi.d,hm:fi.hm.value};let n=e?await vl[e]:Ff;(Yt.hair.s|0)===(e|0)&&(Oi.f=n.f,Oi.d=n.d,fi.hm.value=n.hm)}var or=()=>({value:new jt}),Of=()=>({value:new N}),Bf=()=>({value:new $t}),dn=e=>({value:e||0});function dS(){return Object.assign(te,{fA:dn(null),fB:dn(null),pA:dn(null),pB:dn(null),dA:dn(null),t:dn(),op:dn(1),pitch:dn(),smile:dn(),mo:dn(),mw:dn(1),wide:dn(),bl:Bf(),gz:Bf(),bA:or(),bB:or(),s0:or(),s1:or(),eA:{value:[new jt,new jt]},eB:{value:[new jt,new jt]},mA:or(),mB:or(),lA:Of(),lB:Of(),fc:Bf(),hs:{value:[0,1,2].map(()=>new jt)},...Jp(),...fi,cA:dn(),cB:dn(),pl:or(),sway:Of(),roll:dn(),HFs:dn(qf),nk:{value:new $t(...Ni.neck)}}),Al("head",Jf(0,0,1,1,36,36),hS,uS,te)}function C1(e){let t=Ni.yaw,n=ne(e*57.2958,t[0],t[Ni.n-1]),i=0;for(;i<Ni.n-2&&t[i+1]<=n;)i++;let s=(n-t[i])/(t[i+1]-t[i]),r=(a,c)=>{te["f"+c].value=Oi.f[a],te["p"+c].value=Oi.p[a],te["b"+c].value.set(...Ni.box[a]);let l=Ni.pts[a],h=te["e"+c].value;nm(te,c,l),["eL","eR"].forEach((u,f)=>l[u]?h[f].set(...l[u].slice(0,4)):h[f].set(0,0,0,0)),te["m"+c].value.set(...l.m.slice(0,4)),te["l"+c].value.set(l.eL?l.eL[4]:l.eR[4],l.eR?l.eR[4]:l.eL[4],l.m[4])};r(i,"A"),r(i+1,"B"),te.cA.value=i,te.cB.value=i+1,te.dA.value=Oi.d[i],te.t.value=s,Qp(te,i,i+1);let o=Ni.pts[i];te.fc.value.set(.5+(o.m[0]-.5)*.35,.44)}var is={b0:{value:new jt},b1:{value:new jt}},pS=`uniform vec4 b0,b1; vec2 bodyP(vec2 p){ float leg=1.-smoothstep(860.,2230.,p.y); vec2 q=p; float up=1.-smoothstep(700.,1010.,p.y);
  float hipw=clamp(leg,0.,1.); float e=(p.x-784.)/270.; float z=150.*sqrt(max(0.,1.-e*e)); 
  q.x=784.+(q.x-784.)*mix(1.,cos(b0.w),up)+z*sin(b0.w)*up*.55; q.x+=(q.x-784.)*b1.x*.010*(1.-smoothstep(640.,860.,p.y))*smoothstep(420.,560.,p.y); q.y-=b1.x*3.2*up;
  float a=b0.z*up+b1.y*(1.-smoothstep(420.,900.,p.y)); vec2 c=vec2(784.,900.); vec2 d=q-c; q=c+vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a));
  q.x+=b0.x*hipw; q.y+=b0.y*hipw; float knee=exp(-pow((p.y-1560.)/330.,2.)); q.x+=(p.x>784.?1.:-1.)*b0.y*.35*knee; return q; }`;function kf(e,t,n,i="",s={}){let r=Ds.parts[t];return Al(e,Jf(...r.slice(0,4),...n),pS+`uniform vec4 sp; varying vec2 vU; void main(){ vU=uv; vec2 p=position.xy; vec2 o=vec2(0.); ${i} vec2 q=bodyP(p)+o; gl_Position=projectionMatrix*viewMatrix*vec4(q,0.,1.); }`,T1,{map:{value:wl[t]},...Zf(t),op:{value:1},sp:{value:new jt},...is,...s})}function Ml(e,t){let{b0:n,b1:i}={b0:is.b0.value,b1:is.b1.value},s=(g,_,p)=>Ln(g,_,p),r=1-s(860,2230,t),o=1-s(700,1010,t),a=(e-784)/270,c=150*Math.sqrt(Math.max(0,1-a*a)),l=784+(e-784)*Bi(1,Math.cos(n.w),o)+c*Math.sin(n.w)*o*.55,h=t;l+=(l-784)*i.x*.01*(1-s(640,860,t))*s(420,560,t),h-=i.x*3.2*o;let u=n.z*o+i.y*(1-s(420,900,t)),f=l-784,m=h-900;return l=784+f*Math.cos(u)-m*Math.sin(u),h=900+f*Math.sin(u)+m*Math.cos(u),[l+n.x*r,h+n.y*r,u]}function mS(e,t,n){let i=Ds.parts[t];return Al(e,Jf(...i.slice(0,4),1,1),"uniform mat3 M; varying vec2 vU; void main(){ vU=uv; vec3 q=M*vec3(position.xy,1.); gl_Position=projectionMatrix*viewMatrix*vec4(q.xy,0.,1.); }",n||T1,{map:{value:wl[t]},...Zf("C"),op:{value:1},M:{value:new Nt}})}var Vf=.57,mo=54,vi=9;function _1(e,t,n){let i=new _n,s=Ds.arms[t],r=[],o=[],a=[],c=s.L+s.m0+s.m1;for(let l=0;l<=mo;l++)for(let h=0;h<vi;h++)r.push(h/(vi-1),l/mo),a.push(l/mo*c-s.m0);for(let l=0;l<mo;l++)for(let h=0;h<vi-1;h++){let u=l*vi+h;o.push(u,u+1,u+vi,u+1,u+vi+1,u+vi)}return i.setAttribute("position",new xe(new Float32Array((mo+1)*vi*3),3)),i.setAttribute("uv",new sn(r,2)),i.setAttribute("len",new sn(a,1)),i.setIndex(o),Al(e,i,"attribute float len; varying vec2 vU; varying float vL; void main(){ vU=uv; vL=len; gl_Position=projectionMatrix*viewMatrix*vec4(position.xy,0.,1.); }",Yf+`varying float vL; uniform float s0; void main(){ float w=smoothstep(s0,s0+${t==="armB"?"5.":t==="armC"||t==="armD"?"40.":"70."},vL); vec2 dx=dFdx(vU)*.33,dy=dFdy(vU)*.33; gl_FragColor=W((texture2D(map,vU+dx+dy)+texture2D(map,vU-dx+dy)+texture2D(map,vU+dx-dy)+texture2D(map,vU-dx-dy))*.25)*op*${n?"w":"(w<1.?1.:0.)"}; }`,{map:{value:wl[t]},...Zf(t),op:{value:1},s0:{value:s.L*({armB:.34,armC:.02,armD:.02}[t]||.3)}})}function gS(e,t,n,i,s,r,o,a,c,l,h,u,f){let m=t.L,g=m*Vf,_=mo,p=m+t.m0+t.m1,d=t.R,E=L=>r+(o-r)*Ln(g-d,g+d,L)+(a-o)*Ln(m-70,m+14,L),y=[],A=[],P=[],T=0,w=0,$=4,x=[[0,0]];for(let L=0;L<m+20;L+=$){let U=L<g?c:l,G=E(L+$/2);T+=Math.cos(G)*$*U,w+=Math.sin(G)*$*U,x.push([T,w])}let S=L=>{let U=ne(L/$,0,x.length-1.001),G=Math.floor(U),X=U-G;return[Bi(x[G][0],x[G+1][0],X),Bi(x[G][1],x[G+1][1],X)]},[O,j]=S(m),W=h-O,R=u-j;for(let L=0;L<=_;L++){let U=L/_*p-t.m0,G;if(U<0)G=[Math.cos(r)*U,Math.sin(r)*U];else{G=S(Math.min(U,m+18));let B=Ln(0,m,U);G=[G[0]+W*B,G[1]+R*B]}let X=E(U),z=Math.sin(X),J=-Math.cos(X),Y=(E(U+10)-E(U-10))/20/(U<g?c:l),st=Bi(1,f/t.endw,Ln(m-95,m-4,U));for(let B=0;B<vi;B++){let F=(B/(vi-1)*2-1)*t.hw*st,Z=Math.abs(Y)>1e-5?.82/Math.abs(Y):1e9;if(F*Y>0||Z>1e8,-F*Y<0,F*Y<0){let vt=Math.abs(F);vt>Z*.5&&(F=Math.sign(F)*(Z*.5+Z*.5*(1-Math.exp(-(vt-Z*.5)/(Z*.5)))))}let it=i+G[0]+z*F,ht=s+G[1]+J*F;for(let vt of e)vt.geometry.attributes.position.setXYZ(L*vi+B,784+n*it,ht,0)}}for(let L of e)L.geometry.attributes.position.needsUpdate=!0}var v1={},P1={value:0},go=[[],[],[],[]],xl="ABCD",_S=["\u6F51\u6F06\u8857\u982D","\u590F\u65E5\u7D04\u6703","\u6A5F\u7532\u6230\u8863","\u5168\u9ED1\u526A\u88C1"],_o=0,jf=e=>{_o=e,P1.value=e,go.forEach((t,n)=>t.forEach(i=>i.visible=n===e)),Yt.fit=e};function vS(){te.bk=null;for(let e of"LR")go.forEach((t,n)=>t.push(_1("a"+n+"b"+e,"arm"+xl[n],0)));go.forEach((e,t)=>e.push(kf("body"+t,"body"+xl[t],[30,60]))),dS(),ya.headOrder=()=>Fi.head.renderOrder;{let e=kf("collar","collarC",[8,4]);e.renderOrder=Fi.head.renderOrder+.5,go[2].push(e);let t=kf("collarD","collarD",[8,4]);t.renderOrder=e.renderOrder,go[3].push(t)}for(let e of"LR"){go.forEach((t,n)=>t.push(_1("a"+n+"f"+e,"arm"+xl[n],1)));for(let t of L1)(v1[t+e]=mS("h_"+t+e,"h_"+t,Yf+"uniform float cuff; void main(){ vec4 c=texture2D(map,vU); vec3 k=c.rgb/max(c.a,.01); float l=dot(k,vec3(.25,.45,.3)); if(cuff>2.5){ float b=smoothstep(.10,.30,k.b-max(k.r,k.g*.9)); gl_FragColor=vec4(mix(k,vec3(.10,.10,.12)+l*.12,b)*c.a,c.a)*op; return; } if(cuff>1.5){ float d=smoothstep(.30,.62,l); vec3 n=mix(vec3(.045,.045,.12),mix(vec3(.125,.130,.29),vec3(.24,.26,.50),smoothstep(.74,.97,l)),d); gl_FragColor=vec4(wearC(n,2)*c.a,c.a)*op; return; } float b=smoothstep(.10,.30,k.b-max(k.r,k.g*.9))*cuff; vec3 t=mix(vec3(.80,.36,.42),vec3(1.,.74,.74),smoothstep(.12,.42,l)); gl_FragColor=vec4(mix(k,t,b)*c.a,c.a)*op; }")).visible=!1,v1[t+e].material.uniforms.cuff=P1}jf(Is.has("fit")?+Is.get("fit")-1:Yt.fit||0)}var lr=null,L1=["open","wave","v","fist","heart","thumb","point","rest"],Kf=(e,t,n,i,s,r)=>new Nt().set(e,t,n,i,s,r,0,0,1),zf=(e,t)=>Kf(1,0,e,0,1,t),xS=e=>Kf(Math.cos(e),-Math.sin(e),0,Math.sin(e),Math.cos(e),0),x1=(e,t)=>Kf(e,0,0,0,t,0),y1=(...e)=>e.reduce((t,n)=>t.clone().multiply(n)),ma={h:"rest",th:1.4,k:1,fx:.14,fy:.985,a:.03},hr={idle:{},wave:{n:"\u63EE\u624B",L:{h:"wave",th:1.34,k:.95,fx:.25,fy:-.93,a:.05,wv:1},smile:.7,roll:.05,t:3.8},v:{n:"\u6BD4\u8036",L:{h:"v",th:1.42,k:.94,fx:-.06,fy:-.94,a:-.06},smile:.9,roll:-.07,wink:"L",t:3.6,hip:-5},heart:{n:"\u624B\u6307\u611B\u5FC3",L:{h:"heart",th:1.42,k:.94,fx:-.14,fy:-.9,a:-.05},smile:.85,roll:-.06,t:3.6,hip:4},both:{n:"\u96D9\u624B\u611B\u5FC3",L:{h:"heart",th:1.4,k:.94,fx:-.1,fy:-.9,a:.03},R:1,smile:1,roll:.04,t:3.6},cheer:{n:"\u52A0\u6CB9",L:{h:"fist",th:1.38,k:.94,fx:.02,fy:-.86,a:.03,pump:1},R:1,smile:.8,jaw:.4,t:3.4},thumb:{n:"\u8B9A",L:{h:"thumb",th:1.42,k:.94,fx:-.1,fy:-.74,a:-.06},smile:.7,wink:"R",roll:.05,t:3.4},point:{n:"\u6CE8\u610F",L:{h:"point",th:1.4,k:.94,fx:.05,fy:-.92,a:-.04},brow:.5,roll:.04,t:3.4},side:{n:"\u770B\u53F3\u908A",yaw:.74,roll:-.03,smile:.3,t:2.8},prof:{n:"\u5074\u81C9",yaw:1.33,smile:.2,t:3.2},sideL:{n:"\u770B\u5DE6\u908A",yaw:-.74,roll:.03,smile:.3,t:2.8},profL:{n:"\u5DE6\u5074\u81C9",yaw:-1.33,smile:.2,t:3.2},hair:{n:"\u64A5\u982D\u9AEE",L:{h:"open",th:1.02,k:.92,fx:-.24,fy:-.95,a:-.26},roll:.08,yaw:-.2,smile:.2,t:3.8,hip:5}},M1=["side","wave","sideL","prof","heart","side","v","sideL","point","prof","both","side","thumb"],de={mode:"auto",pose:"idle",t0:0,i:0,hold:!1},vo={t:0},ur=(e,t)=>{de.pose=e,de.t0=vo.t,de.hold=!!t},Ls=new gl(new URL("../vendor/mediapipe/",location.href).href),Ui=null,b1=1.4,yS=()=>{let e=vo.t-b1;return e>.32&&(b1=vo.t+1.7+Math.random()*3.2*(Math.random()<.18?.07:1)),e<0?0:e<.08?e/.08:e<.12?1:ne(1-(e-.12)/.18,0,1)},MS={L:{h:"rest"},R:{h:"rest"}},S1={L:["rest",0],R:["rest",0]};function bS(e){let t=e.flex.map((r,o)=>o?ne(r.c[0],0,2)+r.c[1]+r.c[2]:0),n=r=>t[r]<1.35,i=r=>t[r]>2,s=e.flex[0];return n(1)&&n(2)&&i(3)&&i(4)?"v":n(1)&&i(2)&&i(3)?"point":i(2)&&i(3)&&i(4)&&t[1]>1.2&&t[1]<2.6&&s.c[0]>.25?"heart":i(1)&&i(2)&&i(3)&&i(4)?s.c[1]<.35&&s.sp>-.15?"thumb":"fist":n(1)&&n(2)&&n(3)&&n(4)&&t[1]+t[2]+t[3]+t[4]<2?"wave":"open"}var ga={},E1={};function SS(e,t,n,i,s,r,o){let a=E1[e]||(E1[e]={th:1.2,k:1});{let y=Math.hypot(t,n),A=(i+s)*.985;y>A&&(t*=A/y,n*=A/y)}let c=Bi(1.2,ne(1.3+Math.min(n,0)*.0035,-.5,1.34),r),l=Bi(1,.86,r),h=1e9,u=a.th,f=a.k;for(let y=0;y<=50;y++){let A=-.95+y*.05;for(let P=0;P<=8;P++){let T=.64+P*.045,w=Math.cos(A)*i*T,$=Math.sin(A)*i*T,x=Math.hypot(t-w,n-$)/s,S=Math.max(0,x-1),O=Math.max(0,Bi(.9,.7,r)-x),j=Math.abs(Math.atan2(Math.sin(Math.atan2(n-$,t-w)-A),Math.cos(Math.atan2(n-$,t-w)-A))),W=S*S*90+O*O*30+(A-c)**2*.7+(l-T)**2*1.6+Math.max(0,j-2.45)**2*6+(A-a.th)**2*.2;W<h&&(h=W,u=A,f=T)}}let m=1-Math.exp(-o*13);a.th+=(u-a.th)*m,a.k+=(f-a.k)*m;let g=i*a.k,_=Math.cos(a.th)*g,p=Math.sin(a.th)*g,d=Math.hypot(t-_,n-p)||1,E=ne(d,s*.55,s*1.06);return{up:a.th,a1:g,ex:_,ey:p,wx:_+(t-_)/d*E,wy:p+(n-p)/d*E}}function ES(e){let t=vo.t,n=de.mode==="cam"&&Ls.st.t&&performance.now()-Ls.st.t<900,i=n?Ls.st.face:null,s=hr[de.pose]||{},r=t-de.t0;if(!de.hold&&de.pose!=="idle"&&r>(s.t||3)&&(ur("idle"),s={}),de.mode==="auto"&&de.pose==="idle"&&r>(de.wt||(de.wt=6+Math.random()*9))){let W=window.__talk&&performance.now()-window.__talk.t<900;if(de.wt=W?3+Math.random()*4:0,W){let R=["point","side","sideL","thumb","side","point","sideL"].filter(L=>L!==de.lk);ur(de.lk=R[Math.floor(Math.random()*R.length)])}else ur(M1[de.i]),de.i=(de.i+1)%M1.length;s=hr[de.pose]}let o=n?{}:s,a=(o.yaw||0)+ns(t*.6,1)*.16,c=ns(t*.5,4)*.07,l=(o.roll||0)+ns(t*.5,7)*.045,h=ns(t*.55,2)*7+(o.hip||0),u=null,f=0;if(i){Ui||(Ui={pitch:i.pitch,x:i.x,y:i.y}),Ui.pitch+=(i.pitch-Ui.pitch)*e*.02;{let W=i.yaw,R=Math.abs(W);a=Math.sign(W)*ne(R*1.05+Math.max(0,R-.38)*1.1,0,1.36)}c=ne(-(i.pitch-Ui.pitch)*1.05,-.42,.42)*-1,l=ne(-i.roll,-.42,.42),u=p1(i.B),h=ne((i.x-Ui.x)*170,-60,60),f=ne(-(i.y-Ui.y)*120,-10,42)}let m=i?5:1.15;a=Le("y",a,e,m),c=Le("p",c,e,m),l=Le("r",l,e,m),h=Le("hx",h,e,2.2),f=Le("dy",f,e,2.2);let g=Le("by",ne(a*.5,-.34,.34),e,1.6),_=Math.sin(t*1.5)*.5+.5;is.b0.value.set(h,Math.abs(h)*.1+Math.max(f,0)+2,Le("ba",h*8e-4+l*.1,e,1.8),g),is.b1.value.set(_,l*.1,0,0);let[p,d,E]=Ml(...aS),y=l*.92;$f.rot.value.set(a,c,0),C1(a),te.pitch.value=-c,te.roll.value=y,te.pl.value.set(p,d,0,E*.8);let A=p/qf+a*.16+l*.42,P=(Math.max(0,ns(t*.45,11))*16+Math.sin(t*2.6)*2)/900,T=-y*.16;for(let W=0;W<3;W++){let R=Le("f"+W,A,e,1.45-.12*W,.32)-A,L=Le("g"+W,A,e,.95-.06*W,.26)-A,U=P*(.8+.35*Math.sin(t*1.7+W));te.hs.value[W].set(ne(R*.36,-.034,.034)+T*.5-U*.5,ne(L*.36,-.046,.046)+T*.55-U*.8,0,0)}{let W=is.b0.value.x;for(let R of"LR")if(Fi["strap"+R]){let L=Le("st"+R,W*6+ns(t*.7,R==="L"?1:4)*24,e,.8,.18)-W*6;Fi["strap"+R].material.uniforms.sp.value.set(ne(-L*.35,-60,60)-P*400,ne(-L*.2,-40,40)-P*500,0,0)}}let w=u;if(!w){let W=yS(),R=o.wink&&r>.7&&r<2.3;w={blinkL:R&&o.wink==="L"?1:W,blinkR:R&&o.wink==="R"?1:W,smile:o.smile??.18,jaw:o.jaw?o.jaw*(.5+.5*Math.sin(r*7)):0,puck:0,fun:0,wide:0,browUp:o.brow||(o.smile>.6?.4:0),browDn:0,wideEye:0,frown:0,gx:Math.round(ns(t*.45,9)*1.6)*.22,gy:0}}{let W=window.__talk;W&&performance.now()-W.t<400&&(w={...w,jaw:W.jaw,wide:W.wide||0,puck:W.puck||0,fun:0,smile:Math.max(w.smile||0,.22)})}w=tm(te,w,de.ex,Le,e,t,a,!!u);let $=Le("smi",w.smile,e,4),x=Le("gx",ne(w.gx+a*.25,-1,1),e,6),S=Le("gy",ne(w.gy,-1,1),e,6),O=Le("jaw",w.jaw,e,9),j=(W,R)=>ne(Le("o"+W,R,e,14),0,1);te.bl.value.set(j("L",w.blinkR),j("R",w.blinkL)),te.gz.value.set(-x*.011,S*.007),te.smile.value=$*(1-ne(O*3,0,1)*.6)-w.frown*.5,te.mo.value=ne(Ln(.03,.62,O),0,1),te.mw.value=Le("mw",1+w.wide*.18+$*.1-w.puck*.32-w.fun*.2,e,9);for(let W of"LR"){let R=W==="R",L=R?1:-1,U=Ds.arms["arm"+xl[_o]],G=[166,172,158,150][_o],X=[470,474,468,489][_o],z=U.L*Vf,J=U.L*(1-Vf),Y=ma;o.L&&(W==="L"||o.R)&&(Y=o.L);let st=Y.th,B=Y.k,F=Y.fx,Z=Y.fy,nt=Y.a,it=Y.h,ht=1,vt=Ml(784+L*G,X),pt=(vt[0]-784)*L,Rt=vt[1];if(Y===ma&&(st+=ns(t*.45,R?3:5)*.012),Y.wv){let St=Math.sin((r-.9)*7.2)*Ln(.8,1.2,r)*(1-Ln(2.5,3.1,r));nt+=St*.17,F+=St*.035}if(Y.pump&&(Z+=Math.sin(r*6.5)*.035*Ln(.8,1.2,r)),n){let St=Ls.st.hands[R?"L":"R"];if(Y=ma,{th:st,k:B,fx:F,fy:Z}=ma,nt=ma.a,it="rest",St&&i){ht=3;let le=560*i.z/40,Ie=(dr,yo)=>yo*Math.tanh(dr/yo),se=p+Ie((St.img[0]-i.x)*le,600),Oe=d-60-Ie((St.img[1]-i.y)*le,760)+70,Ve=SS(W,Math.max((se-(784+L*G))*L,-170),Oe-X,z,J,Ln(430,230,Oe-X),e);st=Ve.up,B=Ve.a1/z,F=(Ve.wx-Ve.ex)/J,Z=(Ve.wy-Ve.ey)/J;let Us=bS(St),ki=S1[W];Us===ki[0]?ki[1]=0:(ki[1]+=e)>.1&&(ki[0]=Us,ki[1]=0),it=ki[0]==="rest"?"open":ki[0],nt=Math.atan2(St.u[0]*L,St.u[1]),St.u[1]<-.35&&(it="rest",nt=Math.atan2(-St.u[0]*L,-St.u[1]))}else S1[W][0]="rest"}let I=Math.hypot(F,Z);I>1&&(F/=I,Z/=I);let Ht=Math.sqrt(Math.max(0,1-F*F-Z*Z)),ft=ga[W]||(ga[W]=[F,Z,Ht]),Ct=Math.acos(ne(ft[0]*F+ft[1]*Z+ft[2]*Ht,-1,1)),mt=Ln(.6,2.2,Ct)*2,ae=[Le("fx"+W,F*(1-mt*.35),e,ht),Le("fy"+W,Z,e,ht),Le("fz"+W,Ht+mt,e,ht)],Ft=Math.hypot(...ae)||1;ga[W]=ae.map(St=>St/Ft);let b=Le("th"+W,st-mt*.05,e,ht*1.25),v=Le("uk"+W,B,e,ht*1.25),k=ga[W][0],tt=ga[W][1],Q=Math.hypot(k,tt)||.001,et=Math.sqrt(Q*Q*.96+.04);k*=et/Q,tt*=et/Q;let Mt=Math.cos(b)*z*v,lt=Math.sin(b)*z*v,gt=Mt+k*J,Pt=lt+tt*J,Ot=Math.atan2(tt,k),K=MS[W],ie=tt>.12,Dt=it;it!=="rest"&&ie&&Z<.12&&(Dt="rest"),it==="rest"&&!ie&&K.h!=="rest"&&(Dt=K.h),Dt!==K.h&&(K.o=K.h,K.f=0),K.f=Math.min(1,(K.f??1)+e/.11),K.h=Dt;let Bt=Ds.parts["h_"+Dt],wt=Dt==="rest",_t=St=>{for(;St>Math.PI;)St-=2*Math.PI;for(;St<-Math.PI;)St+=2*Math.PI;return St},kt=1-Ln(.34,.8,et),Kt=St=>{let le=St?Math.PI/2:-Math.PI/2;return Ot+_t(le-Ot)*kt},ge=Kt(wt),Gt=wt?ge-Math.PI/2:ge+Math.PI/2,rt=Dt===it,C=Le("wo"+W,rt?ne(_t(nt-Gt),-.34,.34)*Ln(.55,.9,et):0,e,ht*2.6),ct=Ot+C*.8,at=.57,Lt=at*Bi(.6,1,Ln(.22,.88,et)),Tt="a"+_o;gS([Fi[Tt+"b"+W],Fi[Tt+"f"+W]],U,L,pt,Rt,b,Ot,ct,v,et,gt,Pt,87*at);let ce=y1(zf(784,0),x1(L,1));for(let St of L1){let le=Fi["h_"+St+W],Ie=St===Dt,se=K.f<1&&St===K.o;if(le.visible=Ie||se,!le.visible)continue;let Oe=St==="rest",Ve=Ds.parts["h_"+St],Us=(Oe?Kt(1)-Math.PI/2:Kt(0)+Math.PI/2)+C;le.material.uniforms.op.value=Ie?1:1-K.f,le.material.uniforms.M.value.copy(y1(ce,zf(pt+gt,Rt+Pt),xS(Us),x1(Oe?at:-at,Lt*(Ie?Bi(.86,1,K.f):1)),zf(-Ve[4],-Ve[5])))}}}var wS={full:[784,1300,3020],half:[784,640,1330],face:[784,275,640]},xa="full",_i=[784,1300,3020],xo=1,cr=[0,0];function Gf(e,t){xa=e,xo=1,cr=[0,0],t&&(_i=bl()),document.querySelectorAll("[data-view]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.view===e))}function bl(){let[e,t,n]=wS[xa],i=innerWidth/innerHeight,s={full:1150,half:1e3,face:560}[xa];return[e+cr[0],t+cr[1],Math.max(n,s/i)*xo]}var ya=new Mc(El,!0,"../gear/"),Sl=qf/.362,w1=new ve().makeScale(Sl,-Sl,1),po={v:new N},AS=new Nt;window.__GEAR=ya;window.__look=Yt;function TS(e){let t=(a,c,l)=>new gn().setFromAxisAngle(new N(0,0,1),l).multiply(new gn().setFromEuler(new Mi(a,c,0,"YXZ"))),n=(a,c)=>new N(a/Sl,-c/Sl,0),i=Ml(784,672),s=Ml(784,1001),r=is.b0.value.w,o={head:{p:n(te.pl.value.x,te.pl.value.y),q:t(te.pitch.value,$f.rot.value.x,-(te.roll.value+te.pl.value.w)),c:n(0,0)},back:{p:n(i[0],i[1]),q:t(0,r*1.5,-i[2])},hip:{p:n(s[0],s[1]),q:t(0,r*1.1+.5,-s[2]*.5)}};if(e>1e-4){let a=po.p?o.back.p.clone().sub(po.p).multiplyScalar(1/e).clampLength(0,4):new N;po.p=o.back.p.clone(),po.v.lerp(a,1-Math.exp(-e*10)),ya.step(Math.min(e,.06),{x:po.v.x*2.2,y:po.v.y*2.2,z:0})}ya.place(o,{r:AS,toC:new N(0,0,1)},w1),lr&&(lr.show((Yt.hair.s|0)===2),lr.step(Math.min(e,.05),o.head.p,o.head.q,o.back.q,w1,Math.max(0,ns(vo.t*.45,11))*1.2))}function I1(e){TS(e>1?1/30:e);let t=bl(),n=1-Math.exp(-e*8);_i=_i.map((c,l)=>Bi(c,t[l],n));let i=_i[2],s=i*innerWidth/innerHeight;rr.left=-s/2,rr.right=s/2,rr.top=-i/2,rr.bottom=i/2,rr.position.set(_i[0],_i[1],5),rr.updateProjectionMatrix(),fr.clear(),fr.render(El,rr);let r=Math.max(1,bl.full()/i);td.draw(e,ne(-(_i[0]-784)/500,-1,1)*-1,ne((_i[1]-1370)/1100*.35,-1,1),Math.min(r,4.4));let o=Se("gsh"),a=(2262-(_i[1]-i/2))/i;o.style.cssText=`left:${50+(784+is.b0.value.x*.35-_i[0])/s*100}%;top:${a*100}%;width:${760/s*100}%;opacity:${sr[O1].sh}`}bl.full=()=>Math.max(3020,1150/(innerWidth/innerHeight));function D1(){fr.setPixelRatio(Math.min(devicePixelRatio,2)),fr.setSize(innerWidth,innerHeight,!1)}function Wf(e){e=ne(e,.001,.06),vo.t+=e,de.mode==="cam"&&Ls.step(performance.now()),ES(e)}var Xf=0,U1=!0;function N1(e){if(!U1)return;requestAnimationFrame(N1);let t=(e-Xf)/1e3;Xf=e,Wf(t),I1(ne(t,0,.06))}var ar=new Map,yl=0;Se("view").addEventListener("pointerdown",e=>{ar.set(e.pointerId,[e.clientX,e.clientY]),Se("view").setPointerCapture(e.pointerId)});var F1=e=>{ar.delete(e.pointerId),yl=0};Se("view").addEventListener("pointerup",F1);Se("view").addEventListener("pointercancel",F1);Se("view").addEventListener("pointermove",e=>{let t=ar.get(e.pointerId);if(!t||window.__app&&xa!=="full")return;let n=_i[2]/innerHeight;if(ar.size===1&&(cr[0]=ne(cr[0]-(e.clientX-t[0])*n,-600,600),cr[1]=ne(cr[1]-(e.clientY-t[1])*n,-1100,1100)),ar.set(e.pointerId,[e.clientX,e.clientY]),ar.size===2){let[i,s]=[...ar.values()],r=Math.hypot(i[0]-s[0],i[1]-s[1]);yl&&(xo=ne(xo*yl/r,.25,1.6)),yl=r}});Se("view").addEventListener("wheel",e=>{e.preventDefault(),!(window.__app&&xa!=="full")&&(xo=ne(xo*Math.exp(e.deltaY*.0012),.25,1.6))},{passive:!1});var Qf=async e=>{if(de.mode==="cam"&&e!=="cam"&&Ls.stop(),de.mode=e,document.body.dataset.mode=e,document.querySelectorAll("[data-mode-btn]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.modeBtn===e)),Se("cam").hidden=e!=="cam",ur("idle"),Ui=null,In(""),e==="cam")try{await Ls.start(Se("cam"),In),Ui=null,In("\u8ACB\u6B63\u5C0D\u93E1\u982D\u5750\u597D\uFF0C\u8209\u624B\u4E5F\u6293\u5F97\u5230"),setTimeout(()=>In(""),3500)}catch(t){let n=t.name==="NotAllowedError";await Qf("auto"),In(n?"\u651D\u5F71\u6A5F\u88AB\u64CB\u4F4F\u4E86\uFF1A\u9EDE\u7DB2\u5740\u5217\u5DE6\u908A\u7684\u9396\u982D \u2192 \u6B0A\u9650 \u2192 \u651D\u5F71\u6A5F\u6539\u6210\u5141\u8A31\uFF0C\u518D\u6309\u4E00\u6B21":t.name==="NotFoundError"?"\u627E\u4E0D\u5230\u651D\u5F71\u6A5F":"\u958B\u4E0D\u8D77\u4F86\uFF1A"+t.message)}};document.querySelectorAll("[data-mode-btn]").forEach(e=>e.onclick=()=>Qf(e.dataset.modeBtn));document.querySelectorAll("[data-view]").forEach(e=>e.onclick=()=>Gf(e.dataset.view));for(let e in hr)if(hr[e].n){let t=document.createElement("button");t.textContent=hr[e].n,t.onclick=()=>{de.mode!=="pose"&&Qf("pose"),ur(e,!0),document.querySelectorAll("#poses button").forEach(n=>n.setAttribute("aria-pressed",n===t))},Se("poses").append(t)}var td=new _l("../bg/"),O1="room",RS=Object.keys(sr),B1=async e=>{sr[e]||(e="room"),O1=e,await td.set(e),document.querySelectorAll("[data-scene-btn]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.sceneBtn===e))};for(let e of RS){let t=document.createElement("button");t.textContent=sr[e].n,t.dataset.sceneBtn=e,t.onclick=()=>B1(e).catch(n=>In(n.message)),Se("scenes").append(t)}Se("bgb").onclick=()=>{let e=document.body.classList.toggle("scenes");Se("bgb").setAttribute("aria-pressed",e)};var CS=async e=>{try{e&&In("\u8F09\u5165\u9AEE\u578B\u2026"),e===2&&lr&&await lr.load(),await R1(e),In("")}catch(t){Yt.hair.s=0,In("\u9AEE\u578B\u8F09\u5165\u5931\u6557\uFF1A"+t.message),PS()}},PS=om(Se("looks"),{style:CS,fit:()=>_o,setFit:jf,fits:_S,acc:nu,toggle:e=>ya.toggle(e)});Se("lkb").onclick=()=>{let e=document.body.classList.toggle("looks");Se("lkb").setAttribute("aria-pressed",e)};em(Se("exps"),()=>de.ex||"none",e=>de.ex=e);Se("exb").onclick=()=>{let e=document.body.classList.toggle("exps");Se("exb").setAttribute("aria-pressed",e)};Se("recal").onclick=()=>{Ui=null,In("\u5DF2\u91CD\u65B0\u6821\u6B63\u6B63\u9762"),setTimeout(()=>In(""),1500)};Se("hide").onclick=()=>document.body.classList.add("clean");Se("show").onclick=()=>document.body.classList.remove("clean");addEventListener("resize",D1);(async()=>{try{In("\u8F09\u5165\u5716\u5C64\u2026"),Ds=await(await fetch("parts/meta.json?v8")).json();let e=await Promise.all([fS(),...Object.keys(Ds.parts).filter(t=>/^(h_|strap|body)/.test(t)).concat(["armA","armB","armC","armD","collarC","collarD"]).map(cS)]);vS(),lr=new bc(El,!0,"../gear/",()=>Fi.head.renderOrder,te),Is.has("hair")&&(Yt.hair.s=+Is.get("hair")),Yt.hair.s|0&&await Promise.all([R1(Yt.hair.s|0),(Yt.hair.s|0)===2&&lr.load()]).catch(()=>{Yt.hair.s=0}),await B1(Is.get("bg")||"room"),D1(),Gf("full",!0);for(let t=0;t<40;t++)Wf(1/30);In(""),document.body.classList.add("ready"),window.__gest=t=>{hr[t]&&ur(t)},window.__poses=Object.entries(hr).filter(t=>t[1].n).map(([t,n])=>[t,n.n]),window.__s={HU:te,setHead:C1,tick:Wf,draw:I1,setView:Gf,st:de,play:t=>ur(t,!0),U:$f,MESH:Fi,tr:Ls,BU:is,setFit:jf,bg:td},requestAnimationFrame(t=>{Xf=t,N1(t)})}catch(e){In("\u8F09\u5165\u5931\u6557\uFF1A"+e.message)}})();window.__stop=()=>U1=!1;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
