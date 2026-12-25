(()=>{var X1=0,od=1,q1=2;var Cp=1,Y1=2,Yi=3,gs=0,hn=1,gn=2;var ds=0,Dr=1,ad=2,cd=3,ld=4,Xh=5,Ws=100,Z1=101,$1=102,hd=103,ud=104,J1=200,pc=201,j1=202,K1=203,hh=204,Or=205,Q1=206,t_=207,e_=208,n_=209,i_=210,s_=211,r_=212,o_=213,a_=214,c_=0,l_=1,h_=2,qa=3,u_=4,f_=5,d_=6,p_=7,Pp=0,m_=1,g_=2,ps=0,__=1,v_=2,x_=3,y_=4,M_=5,b_=6;var Lp=300,Br=301,kr=302,uh=303,fh=304,mc=306,dh=1e3,ci=1001,ph=1002,sn=1003,fd=1004;var Ul=1005;var en=1006,S_=1007;var _s=1008;var ms=1009,E_=1010,w_=1011,qh=1012,Ip=1013,us=1014,fs=1015,Po=1016,Up=1017,Dp=1018,qs=1020,A_=1021,li=1023,T_=1024,R_=1025,Ys=1026,zr=1027,C_=1028,Np=1029,P_=1030,Fp=1031,Op=1033,Dl=33776,Nl=33777,Fl=33778,Ol=33779,dd=35840,pd=35841,md=35842,gd=35843,Bp=36196,_d=37492,vd=37496,xd=37808,yd=37809,Md=37810,bd=37811,Sd=37812,Ed=37813,wd=37814,Ad=37815,Td=37816,Rd=37817,Cd=37818,Pd=37819,Ld=37820,Id=37821,Bl=36492,Ud=36494,Dd=36495,L_=36283,Nd=36284,Fd=36285,Od=36286;var Ya=2300,Za=2301,kl=2302,Bd=2400,kd=2401,zd=2402;var kp=3e3,Zs=3001,I_=3200,U_=3201,D_=0,N_=1,Re="",rn="srgb",hi="srgb-linear",Yh="display-p3",gc="display-p3-linear",$a="linear",ge="srgb",Ja="rec709",ja="p3";var pr=7680;var Hd=519,F_=512,O_=513,B_=514,zp=515,k_=516,z_=517,H_=518,V_=519,Vd=35044;var Gd="300 es",mh=1035,$i=2e3,Ka=2001,vs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,gh=180/Math.PI;function Bo(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[n&63|128]+an[n>>8&255]+"-"+an[n>>16&255]+an[n>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function En(e,t,n){return Math.max(t,Math.min(n,e))}function G_(e,t){return(e%t+t)%t}function Hl(e,t,n){return(1-n)*e+n*t}function Wd(e){return(e&e-1)===0&&e!==0}function _h(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function So(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Sn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Qt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(En(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class e{constructor(t,n,i,s,r,o,a,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l)}set(t,n,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],m=i[5],_=i[8],g=s[0],p=s[3],d=s[6],E=s[1],x=s[4],w=s[7],L=s[2],R=s[5],A=s[8];return r[0]=o*g+a*E+c*L,r[3]=o*p+a*x+c*R,r[6]=o*d+a*w+c*A,r[1]=l*g+h*E+u*L,r[4]=l*p+h*x+u*R,r[7]=l*d+h*w+u*A,r[2]=f*g+m*E+_*L,r[5]=f*p+m*x+_*R,r[8]=f*d+m*w+_*A,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return n*o*h-n*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,m=l*r-o*c,_=n*u+i*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(h*n-s*c)*g,t[5]=(s*r-a*n)*g,t[6]=m*g,t[7]=(i*c-l*n)*g,t[8]=(o*n-i*r)*g,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Vl.makeScale(t,n)),this}rotate(t){return this.premultiply(Vl.makeRotation(-t)),this}translate(t,n){return this.premultiply(Vl.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vl=new Ft;function Hp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Lo(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function W_(){let e=Lo("canvas");return e.style.display="block",e}var Xd={};function Ro(e){e in Xd||(Xd[e]=!0,console.warn(e))}var qd=new Ft().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Yd=new Ft().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Sa={[hi]:{transfer:$a,primaries:Ja,toReference:e=>e,fromReference:e=>e},[rn]:{transfer:ge,primaries:Ja,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[gc]:{transfer:$a,primaries:ja,toReference:e=>e.applyMatrix3(Yd),fromReference:e=>e.applyMatrix3(qd)},[Yh]:{transfer:ge,primaries:ja,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Yd),fromReference:e=>e.applyMatrix3(qd).convertLinearToSRGB()}},X_=new Set([hi,gc]),he={enabled:!0,_workingColorSpace:hi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!X_.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let i=Sa[t].toReference,s=Sa[n].fromReference;return s(i(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return Sa[e].primaries},getTransfer:function(e){return e===Re?$a:Sa[e].transfer}};function Nr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Gl(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var mr,Qa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{mr===void 0&&(mr=Lo("canvas")),mr.width=t.width,mr.height=t.height;let i=mr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=mr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Lo("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nr(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Nr(n[i]/255)*255):n[i]=Nr(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},q_=0,tc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=Bo(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wl(s[o].image)):r.push(Wl(s[o]))}else r=Wl(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Wl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Qa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Y_=0,On=class e extends vs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ci,s=ci,r=en,o=_s,a=li,c=ms,l=e.DEFAULT_ANISOTROPY,h=Re){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=Bo(),this.name="",this.source=new tc(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ro("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Zs?rn:Re),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dh:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case ph:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dh:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case ph:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ro("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===rn?Zs:kp}set encoding(t){Ro("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Zs?rn:Re}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Lp;On.DEFAULT_ANISOTROPY=1;var Jt=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],_=c[9],g=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(l+1)/2,w=(m+1)/2,L=(d+1)/2,R=(h+f)/4,A=(u+g)/4,Z=(_+p)/4;return x>w&&x>L?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=R/i,r=A/i):w>L?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=R/s,r=Z/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=A/r,s=Z/r),this.set(i,s,r,n),this}let E=Math.sqrt((p-_)*(p-_)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(p-_)/E,this.y=(u-g)/E,this.z=(f-h)/E,this.w=Math.acos((l+m+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vh=class extends vs{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Jt(0,0,t,n),this.scissorTest=!1,this.viewport=new Jt(0,0,t,n);let s={width:t,height:n,depth:1};i.encoding!==void 0&&(Ro("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Zs?rn:Re),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new On(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,n,i=1){(this.width!==t||this.height!==n||this.depth!==i)&&(this.width=t,this.height=n,this.depth=i,this.texture.image.width=t,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);return this.texture.source=new tc(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ji=class extends vh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},ec=class extends On{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xh=class extends On{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],m=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[n+0]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=f,t[n+1]=m,t[n+2]=_,t[n+3]=g;return}if(u!==g||c!==f||l!==m||h!==_){let p=1-a,d=c*f+l*m+h*_+u*g,E=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let L=Math.sqrt(x),R=Math.atan2(L,d*E);p=Math.sin(p*R)/L,a=Math.sin(a*R)/L}let w=a*E;if(c=c*p+f*w,l=l*p+m*w,h=h*p+_*w,u=u*p+g*w,p===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[n]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],m=r[o+2],_=r[o+3];return t[n]=a*_+h*u+c*m-l*f,t[n+1]=c*_+h*f+l*u-a*m,t[n+2]=l*_+h*m+a*f-c*u,t[n+3]=h*_-a*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),m=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*m*_,this._y=l*m*u-f*h*_,this._z=l*h*_+f*m*u,this._w=l*h*u-f*m*_;break;case"YXZ":this._x=f*h*u+l*m*_,this._y=l*m*u-f*h*_,this._z=l*h*_-f*m*u,this._w=l*h*u+f*m*_;break;case"ZXY":this._x=f*h*u-l*m*_,this._y=l*m*u+f*h*_,this._z=l*h*_+f*m*u,this._w=l*h*u-f*m*_;break;case"ZYX":this._x=f*h*u-l*m*_,this._y=l*m*u+f*h*_,this._z=l*h*_-f*m*u,this._w=l*h*u+f*m*_;break;case"YZX":this._x=f*h*u+l*m*_,this._y=l*m*u+f*h*_,this._z=l*h*_-f*m*u,this._w=l*h*u-f*m*_;break;case"XZY":this._x=f*h*u-l*m*_,this._y=l*m*u-f*h*_,this._z=l*h*_+f*m*u,this._w=l*h*u+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],h=n[6],u=n[10],f=i+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(En(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-n;return this._w=m*o+n*this._w,this._x=m*i+n*this._x,this._y=m*s+n*this._y,this._z=m*r+n*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-n)*h)/l,f=Math.sin(n*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=Math.random(),n=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(n*Math.cos(s),i*Math.sin(r),i*Math.cos(r),n*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Zd.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Zd.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(En(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new F,Zd=new Bn,$s=class{constructor(t=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ri.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ri.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ri.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ea.copy(i.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Eo),wa.subVectors(this.max,Eo),gr.subVectors(t.a,Eo),_r.subVectors(t.b,Eo),vr.subVectors(t.c,Eo),os.subVectors(_r,gr),as.subVectors(vr,_r),ks.subVectors(gr,vr);let n=[0,-os.z,os.y,0,-as.z,as.y,0,-ks.z,ks.y,os.z,0,-os.x,as.z,0,-as.x,ks.z,0,-ks.x,-os.y,os.x,0,-as.y,as.x,0,-ks.y,ks.x,0];return!ql(n,gr,_r,vr,wa)||(n=[1,0,0,0,1,0,0,0,1],!ql(n,gr,_r,vr,wa))?!1:(Aa.crossVectors(os,as),n=[Aa.x,Aa.y,Aa.z],ql(n,gr,_r,vr,wa))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Vi=[new F,new F,new F,new F,new F,new F,new F,new F],ri=new F,Ea=new $s,gr=new F,_r=new F,vr=new F,os=new F,as=new F,ks=new F,Eo=new F,wa=new F,Aa=new F,zs=new F;function ql(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){zs.fromArray(e,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=t.dot(zs),l=n.dot(zs),h=i.dot(zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Z_=new $s,wo=new F,Yl=new F,Io=class{constructor(t=new F,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):Z_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);let n=wo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(wo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(Yl)),this.expandByPoint(wo.copy(t.center).sub(Yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gi=new F,Zl=new F,Ta=new F,cs=new F,$l=new F,Ra=new F,Jl=new F,yh=class{constructor(t=new F,n=new F(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Gi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,n),Gi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Zl.copy(t).add(n).multiplyScalar(.5),Ta.copy(n).sub(t).normalize(),cs.copy(this.origin).sub(Zl);let r=t.distanceTo(n)*.5,o=-this.direction.dot(Ta),a=cs.dot(this.direction),c=-cs.dot(Ta),l=cs.lengthSq(),h=Math.abs(1-o*o),u,f,m,_;if(h>0)if(u=o*c-a,f=o*a-c,_=r*h,u>=0)if(f>=-_)if(f<=_){let g=1/h;u*=g,f*=g,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f<=-_?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=_?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zl).addScaledVector(Ta,f),m}intersectSphere(t,n){Gi.subVectors(t.center,this.origin);let i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,n,i,s,r){$l.subVectors(n,t),Ra.subVectors(i,t),Jl.crossVectors($l,Ra);let o=this.direction.dot(Jl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cs.subVectors(this.origin,t);let c=a*this.direction.dot(Ra.crossVectors(cs,Ra));if(c<0)return null;let l=a*this.direction.dot($l.cross(cs));if(l<0||c+l>o)return null;let h=-a*cs.dot(Jl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class e{constructor(t,n,i,s,r,o,a,c,l,h,u,f,m,_,g,p){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l,h,u,f,m,_,g,p)}set(t,n,i,s,r,o,a,c,l,h,u,f,m,_,g,p){let d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=_,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,_=a*h,g=a*u;n[0]=c*h,n[4]=-c*u,n[8]=l,n[1]=m+_*l,n[5]=f-g*l,n[9]=-a*c,n[2]=g-f*l,n[6]=_+m*l,n[10]=o*c}else if(t.order==="YXZ"){let f=c*h,m=c*u,_=l*h,g=l*u;n[0]=f+g*a,n[4]=_*a-m,n[8]=o*l,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=m*a-_,n[6]=g+f*a,n[10]=o*c}else if(t.order==="ZXY"){let f=c*h,m=c*u,_=l*h,g=l*u;n[0]=f-g*a,n[4]=-o*u,n[8]=_+m*a,n[1]=m+_*a,n[5]=o*h,n[9]=g-f*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){let f=o*h,m=o*u,_=a*h,g=a*u;n[0]=c*h,n[4]=_*l-m,n[8]=f*l+g,n[1]=c*u,n[5]=g*l+f,n[9]=m*l-_,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*l,_=a*c,g=a*l;n[0]=c*h,n[4]=g-f*u,n[8]=_*u+m,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-l*h,n[6]=m*u+_,n[10]=f-g*u}else if(t.order==="XZY"){let f=o*c,m=o*l,_=a*c,g=a*l;n[0]=c*h,n[4]=-u,n[8]=l*h,n[1]=f*u+g,n[5]=o*h,n[9]=m*u-_,n[2]=_*u-m,n[6]=a*h,n[10]=g*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose($_,t,J_)}lookAt(t,n,i){let s=this.elements;return Dn.subVectors(t,n),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ls.crossVectors(i,Dn),ls.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ls.crossVectors(i,Dn)),ls.normalize(),Ca.crossVectors(Dn,ls),s[0]=ls.x,s[4]=Ca.x,s[8]=Dn.x,s[1]=ls.y,s[5]=Ca.y,s[9]=Dn.y,s[2]=ls.z,s[6]=Ca.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],m=i[13],_=i[2],g=i[6],p=i[10],d=i[14],E=i[3],x=i[7],w=i[11],L=i[15],R=s[0],A=s[4],Z=s[8],y=s[12],S=s[1],D=s[5],Y=s[9],H=s[13],T=s[2],P=s[6],O=s[10],G=s[14],W=s[3],X=s[7],J=s[11],$=s[15];return r[0]=o*R+a*S+c*T+l*W,r[4]=o*A+a*D+c*P+l*X,r[8]=o*Z+a*Y+c*O+l*J,r[12]=o*y+a*H+c*G+l*$,r[1]=h*R+u*S+f*T+m*W,r[5]=h*A+u*D+f*P+m*X,r[9]=h*Z+u*Y+f*O+m*J,r[13]=h*y+u*H+f*G+m*$,r[2]=_*R+g*S+p*T+d*W,r[6]=_*A+g*D+p*P+d*X,r[10]=_*Z+g*Y+p*O+d*J,r[14]=_*y+g*H+p*G+d*$,r[3]=E*R+x*S+w*T+L*W,r[7]=E*A+x*D+w*P+L*X,r[11]=E*Z+x*Y+w*O+L*J,r[15]=E*y+x*H+w*G+L*$,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],_=t[3],g=t[7],p=t[11],d=t[15];return _*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*m-i*c*m)+g*(+n*c*m-n*l*f+r*o*f-s*o*m+s*l*h-r*c*h)+p*(+n*l*u-n*a*m-r*o*u+i*o*m+r*a*h-i*l*h)+d*(-s*a*h-n*c*u+n*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],_=t[12],g=t[13],p=t[14],d=t[15],E=u*p*l-g*f*l+g*c*m-a*p*m-u*c*d+a*f*d,x=_*f*l-h*p*l-_*c*m+o*p*m+h*c*d-o*f*d,w=h*g*l-_*u*l+_*a*m-o*g*m-h*a*d+o*u*d,L=_*u*c-h*g*c-_*a*f+o*g*f+h*a*p-o*u*p,R=n*E+i*x+s*w+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/R;return t[0]=E*A,t[1]=(g*f*r-u*p*r-g*s*m+i*p*m+u*s*d-i*f*d)*A,t[2]=(a*p*r-g*c*r+g*s*l-i*p*l-a*s*d+i*c*d)*A,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*m-i*c*m)*A,t[4]=x*A,t[5]=(h*p*r-_*f*r+_*s*m-n*p*m-h*s*d+n*f*d)*A,t[6]=(_*c*r-o*p*r-_*s*l+n*p*l+o*s*d-n*c*d)*A,t[7]=(o*f*r-h*c*r+h*s*l-n*f*l-o*s*m+n*c*m)*A,t[8]=w*A,t[9]=(_*u*r-h*g*r-_*i*m+n*g*m+h*i*d-n*u*d)*A,t[10]=(o*g*r-_*a*r+_*i*l-n*g*l-o*i*d+n*a*d)*A,t[11]=(h*a*r-o*u*r-h*i*l+n*u*l+o*i*m-n*a*m)*A,t[12]=L*A,t[13]=(h*g*s-_*u*s+_*i*f-n*g*f-h*i*p+n*u*p)*A,t[14]=(_*a*s-o*g*s-_*i*c+n*g*c+o*i*p-n*a*p)*A,t[15]=(o*u*s-h*a*s+h*i*c-n*u*c-o*i*f+n*a*f)*A,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,h=o+o,u=a+a,f=r*l,m=r*h,_=r*u,g=o*h,p=o*u,d=a*u,E=c*l,x=c*h,w=c*u,L=i.x,R=i.y,A=i.z;return s[0]=(1-(g+d))*L,s[1]=(m+w)*L,s[2]=(_-x)*L,s[3]=0,s[4]=(m-w)*R,s[5]=(1-(f+d))*R,s[6]=(p+E)*R,s[7]=0,s[8]=(_+x)*A,s[9]=(p-E)*A,s[10]=(1-(f+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);let l=1/r,h=1/o,u=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,n.setFromRotationMatrix(oi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=$i){let c=this.elements,l=2*r/(n-t),h=2*r/(i-s),u=(n+t)/(n-t),f=(i+s)/(i-s),m,_;if(a===$i)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ka)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=$i){let c=this.elements,l=1/(n-t),h=1/(i-s),u=1/(o-r),f=(n+t)*l,m=(i+s)*h,_,g;if(a===$i)_=(o+r)*u,g=-2*u;else if(a===Ka)_=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},xr=new F,oi=new _e,$_=new F(0,0,0),J_=new F(1,1,1),ls=new F,Ca=new F,Dn=new F,$d=new _e,Jd=new Bn,Mi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(n){case"XYZ":this._y=Math.asin(En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-En(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(En(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(En(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var nc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},j_=0,jd=new F,yr=new Bn,Wi=new _e,Pa=new F,Ao=new F,K_=new F,Q_=new Bn,Kd=new F(1,0,0),Qd=new F(0,1,0),tp=new F(0,0,1),tv={type:"added"},ev={type:"removed"},ui=class e extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=Bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new Mi,i=new Bn,s=new F(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Ft}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return yr.setFromAxisAngle(t,n),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,n){return yr.setFromAxisAngle(t,n),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Kd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(tp,t)}translateOnAxis(t,n){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Kd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Pa.copy(t):Pa.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Ao,Pa,this.up):Wi.lookAt(Pa,Ao,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Wi),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(tv)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(ev)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,K_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,Q_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++){let r=n[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(n){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ui.DEFAULT_UP=new F(0,1,0);ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new F,Xi=new F,jl=new F,qi=new F,Mr=new F,br=new F,ep=new F,Kl=new F,Ql=new F,th=new F,La=!1,Pr=class e{constructor(t=new F,n=new F,i=new F){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),ai.subVectors(t,n),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){ai.subVectors(s,n),Xi.subVectors(i,n),jl.subVectors(t,n);let o=ai.dot(ai),a=ai.dot(Xi),c=ai.dot(jl),l=Xi.dot(Xi),h=Xi.dot(jl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-a*h)*f,_=(o*h-a*c)*f;return r.set(1-m-_,_,m)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getUV(t,n,i,s,r,o,a,c){return La===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),La=!0),this.getInterpolation(t,n,i,s,r,o,a,c)}static getInterpolation(t,n,i,s,r,o,a,c){return this.getBarycoord(t,n,i,s,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(o,qi.y),c.addScaledVector(a,qi.z),c)}static isFrontFacing(t,n,i,s){return ai.subVectors(i,n),Xi.subVectors(t,n),ai.cross(Xi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),ai.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,i,s,r){return La===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),La=!0),e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,i),br.subVectors(r,i),Kl.subVectors(t,i);let c=Mr.dot(Kl),l=br.dot(Kl);if(c<=0&&l<=0)return n.copy(i);Ql.subVectors(t,s);let h=Mr.dot(Ql),u=br.dot(Ql);if(h>=0&&u<=h)return n.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),n.copy(i).addScaledVector(Mr,o);th.subVectors(t,r);let m=Mr.dot(th),_=br.dot(th);if(_>=0&&m<=_)return n.copy(r);let g=m*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),n.copy(i).addScaledVector(br,a);let p=h*_-m*u;if(p<=0&&u-h>=0&&m-_>=0)return ep.subVectors(r,s),a=(u-h)/(u-h+(m-_)),n.copy(s).addScaledVector(ep,a);let d=1/(p+g+f);return o=g*d,a=f*d,n.copy(i).addScaledVector(Mr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function eh(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var oe=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=he.workingColorSpace){return this.r=t,this.g=n,this.b=i,he.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=he.workingColorSpace){if(t=G_(t,1),n=En(n,0,1),i=En(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=eh(o,r,t+1/3),this.g=eh(o,r,t),this.b=eh(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,n=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=rn){let i=Vp[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}copyLinearToSRGB(t){return this.r=Gl(t.r),this.g=Gl(t.g),this.b=Gl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return he.fromWorkingColorSpace(cn.copy(this),t),Math.round(En(cn.r*255,0,255))*65536+Math.round(En(cn.g*255,0,255))*256+Math.round(En(cn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=he.workingColorSpace){he.fromWorkingColorSpace(cn.copy(this),n);let i=cn.r,s=cn.g,r=cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,n=he.workingColorSpace){return he.fromWorkingColorSpace(cn.copy(this),n),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=rn){he.fromWorkingColorSpace(cn.copy(this),t);let n=cn.r,i=cn.g,s=cn.b;return t!==rn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+n,hs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(hs),t.getHSL(Ia);let i=Hl(hs.h,Ia.h,n),s=Hl(hs.s,Ia.s,n),r=Hl(hs.l,Ia.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new oe;oe.NAMES=Vp;var nv=0,Hr=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Bo(),this.name="",this.type="Material",this.blending=Dr,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=Or,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(i.blending=this.blending),this.side!==gs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hh&&(i.blendSrc=this.blendSrc),this.blendDst!==Or&&(i.blendDst=this.blendDst),this.blendEquation!==Ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ic=class extends Hr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Pp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new F,Ua=new Qt,Be=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Vd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=fs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ua.fromBufferAttribute(this,n),Ua.applyMatrix3(t),this.setXY(n,Ua.x,Ua.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix3(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix4(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyNormalMatrix(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.transformDirection(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=So(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Sn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=So(n,this.array)),n}setX(t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=So(n,this.array)),n}setY(t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=So(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=So(n,this.array)),n}setW(t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array),s=Sn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vd&&(t.usage=this.usage),t}};var sc=class extends Be{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var rc=class extends Be{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var We=class extends Be{constructor(t,n,i){super(new Float32Array(t),n,i)}};var iv=0,Zn=new _e,nh=new ui,Sr=new F,Nn=new $s,To=new $s,tn=new F,_n=class e extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=Bo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hp(t)?rc:sc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,n,i){return Zn.makeTranslation(t,n,i),this.applyMatrix4(Zn),this}scale(t,n,i){return Zn.makeScale(t,n,i),this.applyMatrix4(Zn),this}lookAt(t){return nh.lookAt(t),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new We(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $s);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Io);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Nn.min,To.min),Nn.expandByPoint(tn),tn.addVectors(Nn.max,To.max),Nn.expandByPoint(tn)):(Nn.expandByPoint(To.min),Nn.expandByPoint(To.max))}Nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(tn));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(Sr.fromBufferAttribute(t,l),tn.add(Sr)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=n.position.array,r=n.normal.array,o=n.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let S=0;S<a;S++)l[S]=new F,h[S]=new F;let u=new F,f=new F,m=new F,_=new Qt,g=new Qt,p=new Qt,d=new F,E=new F;function x(S,D,Y){u.fromArray(s,S*3),f.fromArray(s,D*3),m.fromArray(s,Y*3),_.fromArray(o,S*2),g.fromArray(o,D*2),p.fromArray(o,Y*2),f.sub(u),m.sub(u),g.sub(_),p.sub(_);let H=1/(g.x*p.y-p.x*g.y);isFinite(H)&&(d.copy(f).multiplyScalar(p.y).addScaledVector(m,-g.y).multiplyScalar(H),E.copy(m).multiplyScalar(g.x).addScaledVector(f,-p.x).multiplyScalar(H),l[S].add(d),l[D].add(d),l[Y].add(d),h[S].add(E),h[D].add(E),h[Y].add(E))}let w=this.groups;w.length===0&&(w=[{start:0,count:i.length}]);for(let S=0,D=w.length;S<D;++S){let Y=w[S],H=Y.start,T=Y.count;for(let P=H,O=H+T;P<O;P+=3)x(i[P+0],i[P+1],i[P+2])}let L=new F,R=new F,A=new F,Z=new F;function y(S){A.fromArray(r,S*3),Z.copy(A);let D=l[S];L.copy(D),L.sub(A.multiplyScalar(A.dot(D))).normalize(),R.crossVectors(Z,D);let H=R.dot(h[S])<0?-1:1;c[S*4]=L.x,c[S*4+1]=L.y,c[S*4+2]=L.z,c[S*4+3]=H}for(let S=0,D=w.length;S<D;++S){let Y=w[S],H=Y.start,T=Y.count;for(let P=H,O=H+T;P<O;P+=3)y(i[P+0]),y(i[P+1]),y(i[P+2])}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Be(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(t)for(let f=0,m=t.count;f<m;f+=3){let _=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(n,_),r.fromBufferAttribute(n,g),o.fromBufferAttribute(n,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=n.count;f<m;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)tn.fromBufferAttribute(t,n),tn.normalize(),t.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),m=0,_=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?m=c[g]*a.data.stride+a.offset:m=c[g]*h;for(let d=0;d<h;d++)f[_++]=l[m++]}return new Be(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);n.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=t(f,i);c.push(m)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(n));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(n))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},np=new _e,Hs=new yh,Da=new Io,ip=new F,Er=new F,wr=new F,Ar=new F,ih=new F,Na=new F,Fa=new Qt,Oa=new Qt,Ba=new Qt,sp=new F,rp=new F,op=new F,ka=new F,za=new F,ln=class extends ui{constructor(t=new _n,n=new ic){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ih.fromBufferAttribute(u,t),o?Na.addScaledVector(ih,h):Na.addScaledVector(ih.sub(n),h))}n.add(Na)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(Da.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Da,ip)===null||Hs.origin.distanceToSquared(ip)>(t.far-t.near)**2))&&(np.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(np),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Hs)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){let p=f[_],d=o[p.materialIndex],E=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let w=E,L=x;w<L;w+=3){let R=a.getX(w),A=a.getX(w+1),Z=a.getX(w+2);s=Ha(this,d,t,i,l,h,u,R,A,Z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,n.push(s))}}else{let _=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){let E=a.getX(p),x=a.getX(p+1),w=a.getX(p+2);s=Ha(this,o,t,i,l,h,u,E,x,w),s&&(s.faceIndex=Math.floor(p/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){let p=f[_],d=o[p.materialIndex],E=Math.max(p.start,m.start),x=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let w=E,L=x;w<L;w+=3){let R=w,A=w+1,Z=w+2;s=Ha(this,d,t,i,l,h,u,R,A,Z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,n.push(s))}}else{let _=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){let E=p,x=p+1,w=p+2;s=Ha(this,o,t,i,l,h,u,E,x,w),s&&(s.faceIndex=Math.floor(p/3),n.push(s))}}}};function sv(e,t,n,i,s,r,o,a){let c;if(t.side===hn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===gs,a),c===null)return null;za.copy(a),za.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(za);return l<n.near||l>n.far?null:{distance:l,point:za.clone(),object:e}}function Ha(e,t,n,i,s,r,o,a,c,l){e.getVertexPosition(a,Er),e.getVertexPosition(c,wr),e.getVertexPosition(l,Ar);let h=sv(e,t,n,i,Er,wr,Ar,ka);if(h){s&&(Fa.fromBufferAttribute(s,a),Oa.fromBufferAttribute(s,c),Ba.fromBufferAttribute(s,l),h.uv=Pr.getInterpolation(ka,Er,wr,Ar,Fa,Oa,Ba,new Qt)),r&&(Fa.fromBufferAttribute(r,a),Oa.fromBufferAttribute(r,c),Ba.fromBufferAttribute(r,l),h.uv1=Pr.getInterpolation(ka,Er,wr,Ar,Fa,Oa,Ba,new Qt),h.uv2=h.uv1),o&&(sp.fromBufferAttribute(o,a),rp.fromBufferAttribute(o,c),op.fromBufferAttribute(o,l),h.normal=Pr.getInterpolation(ka,Er,wr,Ar,sp,rp,op,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new F,materialIndex:0};Pr.getNormal(Er,wr,Ar,u.normal),h.face=u}return h}var Uo=class e extends _n{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,m=0;_("z","y","x",-1,-1,i,n,t,o,r,0),_("z","y","x",1,-1,i,n,-t,o,r,1),_("x","z","y",1,1,t,i,n,s,o,2),_("x","z","y",1,-1,t,i,-n,s,o,3),_("x","y","z",1,-1,t,n,i,s,r,4),_("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function _(g,p,d,E,x,w,L,R,A,Z,y){let S=w/A,D=L/Z,Y=w/2,H=L/2,T=R/2,P=A+1,O=Z+1,G=0,W=0,X=new F;for(let J=0;J<O;J++){let $=J*D-H;for(let it=0;it<P;it++){let B=it*S-Y;X[g]=B*E,X[p]=$*x,X[d]=T,l.push(X.x,X.y,X.z),X[g]=0,X[p]=0,X[d]=R>0?1:-1,h.push(X.x,X.y,X.z),u.push(it/A),u.push(1-J/Z),G+=1}}for(let J=0;J<Z;J++)for(let $=0;$<A;$++){let it=f+$+P*J,B=f+$+P*(J+1),q=f+($+1)+P*(J+1),Q=f+($+1)+P*J;c.push(it,B,Q),c.push(B,q,Q),W+=6}a.addGroup(m,W,y),m+=W,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function mn(e){let t={};for(let n=0;n<e.length;n++){let i=Vr(e[n]);for(let s in i)t[s]=i[s]}return t}function rv(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Gp(e){return e.getRenderTarget()===null?e.outputColorSpace:he.workingColorSpace}var ov={clone:Vr,merge:mn},av=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Hr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=av,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=rv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},oc=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=$i}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fn=class extends oc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=gh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gh*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(zl*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Tr=-90,Rr=1,Mh=class extends ui{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(Tr,Rr,t,n);s.layers=this.layers,this.add(s);let r=new Fn(Tr,Rr,t,n);r.layers=this.layers,this.add(r);let o=new Fn(Tr,Rr,t,n);o.layers=this.layers,this.add(o);let a=new Fn(Tr,Rr,t,n);a.layers=this.layers,this.add(a);let c=new Fn(Tr,Rr,t,n);c.layers=this.layers,this.add(c);let l=new Fn(Tr,Rr,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(let l of n)this.remove(l);if(t===$i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,c),t.setRenderTarget(i,4,s),t.render(n,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,f,m),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},ac=class extends On{constructor(t,n,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],n=n!==void 0?n:Br,super(t,n,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bh=class extends Ji{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];n.encoding!==void 0&&(Ro("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Zs?rn:Re),this.texture=new ac(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:en}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Uo(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:ds});r.uniforms.tEquirect.value=n;let o=new ln(s,r),a=n.minFilter;return n.minFilter===_s&&(n.minFilter=en),new Mh(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}},sh=new F,lv=new F,hv=new Ft,Zi=class{constructor(t=new F(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=sh.subVectors(i,n).cross(lv.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(sh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||hv.getNormalMatrix(t),s=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new Io,Va=new F,cc=class{constructor(t=new Zi,n=new Zi,i=new Zi,s=new Zi,r=new Zi,o=new Zi){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=$i){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],m=s[8],_=s[9],g=s[10],p=s[11],d=s[12],E=s[13],x=s[14],w=s[15];if(i[0].setComponents(c-r,f-l,p-m,w-d).normalize(),i[1].setComponents(c+r,f+l,p+m,w+d).normalize(),i[2].setComponents(c+o,f+h,p+_,w+E).normalize(),i[3].setComponents(c-o,f-h,p-_,w-E).normalize(),i[4].setComponents(c-a,f-u,p-g,w-x).normalize(),n===$i)i[5].setComponents(c+a,f+u,p+g,w+x).normalize();else if(n===Ka)i[5].setComponents(a,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){return Vs.center.set(0,0,0),Vs.radius=.7071067811865476,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Va.x=s.normal.x>0?t.max.x:t.min.x,Va.y=s.normal.y>0?t.max.y:t.min.y,Va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wp(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function uv(e,t){let n=t.isWebGL2,i=new WeakMap;function s(l,h){let u=l.array,f=l.usage,m=u.byteLength,_=e.createBuffer();e.bindBuffer(h,_),e.bufferData(h,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=e.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(n)g=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=e.SHORT;else if(u instanceof Uint32Array)g=e.UNSIGNED_INT;else if(u instanceof Int32Array)g=e.INT;else if(u instanceof Int8Array)g=e.BYTE;else if(u instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,u){let f=h.array,m=h._updateRange,_=h.updateRanges;if(e.bindBuffer(u,l),m.count===-1&&_.length===0&&e.bufferSubData(u,0,f),_.length!==0){for(let g=0,p=_.length;g<p;g++){let d=_[g];n?e.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):e.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}m.count!==-1&&(n?e.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):e.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(e.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var Sh=class e extends _n{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=n/c,m=[],_=[],g=[],p=[];for(let d=0;d<h;d++){let E=d*f-o;for(let x=0;x<l;x++){let w=x*u-r;_.push(w,-E,0),g.push(0,0,1),p.push(x/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){let x=E+l*d,w=E+l*(d+1),L=E+1+l*(d+1),R=E+1+l*d;m.push(x,w,R),m.push(w,L,R)}this.setIndex(m),this.setAttribute("position",new We(_,3)),this.setAttribute("normal",new We(g,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dv=`#ifdef USE_ALPHAHASH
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
#endif`,pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gv=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,_v=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vv=`#ifdef USE_AOMAP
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
#endif`,xv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yv=`#ifdef USE_BATCHING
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
#endif`,Mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,bv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ev=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wv=`#ifdef USE_IRIDESCENCE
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
#endif`,Av=`#ifdef USE_BUMPMAP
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
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Dv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Nv=`#define PI 3.141592653589793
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
} // validated`,Fv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ov=`vec3 transformedNormal = objectNormal;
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
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gv=`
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
}`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qv=`#ifdef USE_GRADIENTMAP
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
}`,tx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sx=`uniform bool receiveShadow;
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
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hx=`PhysicalMaterial material;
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
#endif`,ux=`struct PhysicalMaterial {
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
}`,fx=`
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,vx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bx=`#if defined( USE_POINTS_UV )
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
#endif`,Sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ax=`#ifdef USE_MORPHNORMALS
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
#endif`,Tx=`#ifdef USE_MORPHTARGETS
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
#endif`,Rx=`#ifdef USE_MORPHTARGETS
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
#endif`,Cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dx=`#ifdef USE_NORMALMAP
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
#endif`,Nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jx=`float getShadowMask() {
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
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,Qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ry=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`#ifdef ENVMAP_TYPE_CUBE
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`#include <common>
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
}`,vy=`#if DEPTH_PACKING == 3200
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
}`,xy=`#define DISTANCE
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
}`,yy=`#define DISTANCE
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,by=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`uniform float scale;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ty=`#define LAMBERT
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
}`,Ry=`#define LAMBERT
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
}`,Cy=`#define MATCAP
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
}`,Py=`#define MATCAP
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
}`,Ly=`#define NORMAL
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
}`,Iy=`#define NORMAL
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
}`,Uy=`#define PHONG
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
}`,Dy=`#define PHONG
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
}`,Ny=`#define STANDARD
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
}`,Fy=`#define STANDARD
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
}`,Oy=`#define TOON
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
}`,By=`#define TOON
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
}`,ky=`uniform float size;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Vy=`uniform vec3 color;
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
}`,Gy=`uniform float rotation;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:fv,alphahash_pars_fragment:dv,alphamap_fragment:pv,alphamap_pars_fragment:mv,alphatest_fragment:gv,alphatest_pars_fragment:_v,aomap_fragment:vv,aomap_pars_fragment:xv,batching_pars_vertex:yv,batching_vertex:Mv,begin_vertex:bv,beginnormal_vertex:Sv,bsdfs:Ev,iridescence_fragment:wv,bumpmap_pars_fragment:Av,clipping_planes_fragment:Tv,clipping_planes_pars_fragment:Rv,clipping_planes_pars_vertex:Cv,clipping_planes_vertex:Pv,color_fragment:Lv,color_pars_fragment:Iv,color_pars_vertex:Uv,color_vertex:Dv,common:Nv,cube_uv_reflection_fragment:Fv,defaultnormal_vertex:Ov,displacementmap_pars_vertex:Bv,displacementmap_vertex:kv,emissivemap_fragment:zv,emissivemap_pars_fragment:Hv,colorspace_fragment:Vv,colorspace_pars_fragment:Gv,envmap_fragment:Wv,envmap_common_pars_fragment:Xv,envmap_pars_fragment:qv,envmap_pars_vertex:Yv,envmap_physical_pars_fragment:rx,envmap_vertex:Zv,fog_vertex:$v,fog_pars_vertex:Jv,fog_fragment:jv,fog_pars_fragment:Kv,gradientmap_pars_fragment:Qv,lightmap_fragment:tx,lightmap_pars_fragment:ex,lights_lambert_fragment:nx,lights_lambert_pars_fragment:ix,lights_pars_begin:sx,lights_toon_fragment:ox,lights_toon_pars_fragment:ax,lights_phong_fragment:cx,lights_phong_pars_fragment:lx,lights_physical_fragment:hx,lights_physical_pars_fragment:ux,lights_fragment_begin:fx,lights_fragment_maps:dx,lights_fragment_end:px,logdepthbuf_fragment:mx,logdepthbuf_pars_fragment:gx,logdepthbuf_pars_vertex:_x,logdepthbuf_vertex:vx,map_fragment:xx,map_pars_fragment:yx,map_particle_fragment:Mx,map_particle_pars_fragment:bx,metalnessmap_fragment:Sx,metalnessmap_pars_fragment:Ex,morphcolor_vertex:wx,morphnormal_vertex:Ax,morphtarget_pars_vertex:Tx,morphtarget_vertex:Rx,normal_fragment_begin:Cx,normal_fragment_maps:Px,normal_pars_fragment:Lx,normal_pars_vertex:Ix,normal_vertex:Ux,normalmap_pars_fragment:Dx,clearcoat_normal_fragment_begin:Nx,clearcoat_normal_fragment_maps:Fx,clearcoat_pars_fragment:Ox,iridescence_pars_fragment:Bx,opaque_fragment:kx,packing:zx,premultiplied_alpha_fragment:Hx,project_vertex:Vx,dithering_fragment:Gx,dithering_pars_fragment:Wx,roughnessmap_fragment:Xx,roughnessmap_pars_fragment:qx,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:Zx,shadowmap_vertex:$x,shadowmask_pars_fragment:Jx,skinbase_vertex:jx,skinning_pars_vertex:Kx,skinning_vertex:Qx,skinnormal_vertex:ty,specularmap_fragment:ey,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:sy,transmission_fragment:ry,transmission_pars_fragment:oy,uv_pars_fragment:ay,uv_pars_vertex:cy,uv_vertex:ly,worldpos_vertex:hy,background_vert:uy,background_frag:fy,backgroundCube_vert:dy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:_y,depth_frag:vy,distanceRGBA_vert:xy,distanceRGBA_frag:yy,equirect_vert:My,equirect_frag:by,linedashed_vert:Sy,linedashed_frag:Ey,meshbasic_vert:wy,meshbasic_frag:Ay,meshlambert_vert:Ty,meshlambert_frag:Ry,meshmatcap_vert:Cy,meshmatcap_frag:Py,meshnormal_vert:Ly,meshnormal_frag:Iy,meshphong_vert:Uy,meshphong_frag:Dy,meshphysical_vert:Ny,meshphysical_frag:Fy,meshtoon_vert:Oy,meshtoon_frag:By,points_vert:ky,points_frag:zy,shadow_vert:Hy,shadow_frag:Vy,sprite_vert:Gy,sprite_frag:Wy},ct={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},yi={basic:{uniforms:mn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:mn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new oe(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:mn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:mn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:mn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new oe(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:mn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:mn([ct.points,ct.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:mn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:mn([ct.common,ct.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:mn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:mn([ct.sprite,ct.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:mn([ct.common,ct.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:mn([ct.lights,ct.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};yi.physical={uniforms:mn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Ga={r:0,b:0,g:0};function Xy(e,t,n,i,s,r,o){let a=new oe(0),c=r===!0?0:1,l,h,u=null,f=0,m=null;function _(p,d){let E=!1,x=d.isScene===!0?d.background:null;x&&x.isTexture&&(x=(d.backgroundBlurriness>0?n:t).get(x)),x===null?g(a,c):x&&x.isColor&&(g(x,1),E=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||E)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),x&&(x.isCubeTexture||x.mapping===mc)?(h===void 0&&(h=new ln(new Uo(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Vr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=he.getTransfer(x.colorSpace)!==ge,(u!==x||f!==x.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,m=e.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ln(new Sh(2,2),new vn({name:"BackgroundMaterial",uniforms:Vr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=he.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,m=e.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function g(p,d){p.getRGB(Ga,Gp(e)),i.buffers.color.setClear(Ga.r,Ga.g,Ga.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(p,d=1){a.set(p),c=d,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,g(a,c)},render:_}}function qy(e,t,n,i){let s=e.getParameter(e.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function u(T,P,O,G,W){let X=!1;if(o){let J=g(G,O,P);l!==J&&(l=J,m(l.object)),X=d(T,G,O,W),X&&E(T,G,O,W)}else{let J=P.wireframe===!0;(l.geometry!==G.id||l.program!==O.id||l.wireframe!==J)&&(l.geometry=G.id,l.program=O.id,l.wireframe=J,X=!0)}W!==null&&n.update(W,e.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,Z(T,P,O,G),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(W).buffer))}function f(){return i.isWebGL2?e.createVertexArray():r.createVertexArrayOES()}function m(T){return i.isWebGL2?e.bindVertexArray(T):r.bindVertexArrayOES(T)}function _(T){return i.isWebGL2?e.deleteVertexArray(T):r.deleteVertexArrayOES(T)}function g(T,P,O){let G=O.wireframe===!0,W=a[T.id];W===void 0&&(W={},a[T.id]=W);let X=W[P.id];X===void 0&&(X={},W[P.id]=X);let J=X[G];return J===void 0&&(J=p(f()),X[G]=J),J}function p(T){let P=[],O=[],G=[];for(let W=0;W<s;W++)P[W]=0,O[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:G,object:T,attributes:{},index:null}}function d(T,P,O,G){let W=l.attributes,X=P.attributes,J=0,$=O.getAttributes();for(let it in $)if($[it].location>=0){let q=W[it],Q=X[it];if(Q===void 0&&(it==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),it==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;J++}return l.attributesNum!==J||l.index!==G}function E(T,P,O,G){let W={},X=P.attributes,J=0,$=O.getAttributes();for(let it in $)if($[it].location>=0){let q=X[it];q===void 0&&(it==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),it==="instanceColor"&&T.instanceColor&&(q=T.instanceColor));let Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),W[it]=Q,J++}l.attributes=W,l.attributesNum=J,l.index=G}function x(){let T=l.newAttributes;for(let P=0,O=T.length;P<O;P++)T[P]=0}function w(T){L(T,0)}function L(T,P){let O=l.newAttributes,G=l.enabledAttributes,W=l.attributeDivisors;O[T]=1,G[T]===0&&(e.enableVertexAttribArray(T),G[T]=1),W[T]!==P&&((i.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](T,P),W[T]=P)}function R(){let T=l.newAttributes,P=l.enabledAttributes;for(let O=0,G=P.length;O<G;O++)P[O]!==T[O]&&(e.disableVertexAttribArray(O),P[O]=0)}function A(T,P,O,G,W,X,J){J===!0?e.vertexAttribIPointer(T,P,O,W,X):e.vertexAttribPointer(T,P,O,G,W,X)}function Z(T,P,O,G){if(i.isWebGL2===!1&&(T.isInstancedMesh||G.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let W=G.attributes,X=O.getAttributes(),J=P.defaultAttributeValues;for(let $ in X){let it=X[$];if(it.location>=0){let B=W[$];if(B===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(B=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(B=T.instanceColor)),B!==void 0){let q=B.normalized,Q=B.itemSize,st=n.get(B);if(st===void 0)continue;let nt=st.buffer,ot=st.type,ht=st.bytesPerElement,mt=i.isWebGL2===!0&&(ot===e.INT||ot===e.UNSIGNED_INT||B.gpuType===Ip);if(B.isInterleavedBufferAttribute){let bt=B.data,I=bt.stride,Yt=B.offset;if(bt.isInstancedInterleavedBuffer){for(let at=0;at<it.locationSize;at++)L(it.location+at,bt.meshPerAttribute);T.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let at=0;at<it.locationSize;at++)w(it.location+at);e.bindBuffer(e.ARRAY_BUFFER,nt);for(let at=0;at<it.locationSize;at++)A(it.location+at,Q/it.locationSize,ot,q,I*ht,(Yt+Q/it.locationSize*at)*ht,mt)}else{if(B.isInstancedBufferAttribute){for(let bt=0;bt<it.locationSize;bt++)L(it.location+bt,B.meshPerAttribute);T.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let bt=0;bt<it.locationSize;bt++)w(it.location+bt);e.bindBuffer(e.ARRAY_BUFFER,nt);for(let bt=0;bt<it.locationSize;bt++)A(it.location+bt,Q/it.locationSize,ot,q,Q*ht,Q/it.locationSize*bt*ht,mt)}}else if(J!==void 0){let q=J[$];if(q!==void 0)switch(q.length){case 2:e.vertexAttrib2fv(it.location,q);break;case 3:e.vertexAttrib3fv(it.location,q);break;case 4:e.vertexAttrib4fv(it.location,q);break;default:e.vertexAttrib1fv(it.location,q)}}}}R()}function y(){Y();for(let T in a){let P=a[T];for(let O in P){let G=P[O];for(let W in G)_(G[W].object),delete G[W];delete P[O]}delete a[T]}}function S(T){if(a[T.id]===void 0)return;let P=a[T.id];for(let O in P){let G=P[O];for(let W in G)_(G[W].object),delete G[W];delete P[O]}delete a[T.id]}function D(T){for(let P in a){let O=a[P];if(O[T.id]===void 0)continue;let G=O[T.id];for(let W in G)_(G[W].object),delete G[W];delete O[T.id]}}function Y(){H(),h=!0,l!==c&&(l=c,m(l.object))}function H(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:Y,resetDefaultState:H,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:w,disableUnusedAttributes:R}}function Yy(e,t,n,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){e.drawArrays(r,h,u),n.update(u,r,1)}function c(h,u,f){if(f===0)return;let m,_;if(s)m=e,_="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[_](r,h,u,f),n.update(u,r,f)}function l(h,u,f){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<f;_++)this.render(h[_],u[_]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];n.update(_,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Zy(e,t,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext",a=n.precision!==void 0?n.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),p=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),d=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,w=o||t.has("OES_texture_float"),L=x&&w,R=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:p,maxVaryings:d,maxFragmentUniforms:E,vertexTextures:x,floatFragmentTextures:w,floatVertexTextures:L,maxSamples:R}}function $y(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Zi,a=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){n=h(u,f,0)},this.setState=function(u,f,m){let _=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,d=e.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):l();else{let E=r?0:i,x=E*4,w=d.clippingState||null;c.value=w,w=h(_,f,x,m);for(let L=0;L!==x;++L)w[L]=n[L];d.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,m,_){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=c.value,_!==!0||p===null){let d=m+g*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<d)&&(p=new Float32Array(d));for(let x=0,w=m;x!==g;++x,w+=4)o.copy(u[x]).applyMatrix4(E,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function Jy(e){let t=new WeakMap;function n(o,a){return a===uh?o.mapping=Br:a===fh&&(o.mapping=kr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===uh||a===fh)if(t.has(o)){let c=t.get(o).texture;return n(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new bh(c.height/2);return l.fromEquirectangularTexture(e,o),t.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Do=class extends oc{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Lr=4,ap=[.125,.215,.35,.446,.526,.582],Xs=20,rh=new Do,cp=new oe,oh=null,ah=0,ch=0,Gs=(1+Math.sqrt(5))/2,Cr=1/Gs,lp=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Gs,Cr),new F(0,Gs,-Cr),new F(Cr,0,Gs),new F(-Cr,0,Gs),new F(Gs,Cr,0),new F(-Gs,Cr,0)],lc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){oh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oh,ah,ch),t.scissorTest=!1,Wa(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Br||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:Po,format:li,colorSpace:hi,depthBuffer:!1},s=hp(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hp(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jy(r)),this._blurMaterial=Ky(r,t,n)}return s}_compileMaterial(t){let n=new ln(this._lodPlanes[0],t);this._renderer.compile(n,rh)}_sceneToCubeUV(t,n,i,s){let a=new Fn(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(cp),h.toneMapping=ps,h.autoClear=!1;let m=new ic({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),_=new ln(new Uo,m),g=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(cp),g=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):E===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let x=this._cubeSize;Wa(s,E*x,d>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Br||t.mapping===kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=up());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ln(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Wa(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,rh)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=lp[(s-1)%lp.length];this._blur(t,s-1,s,r,o)}n.autoClear=i}_blur(t,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ln(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Xs-1),g=r/_,p=isFinite(r)?1+Math.floor(h*g):Xs;p>Xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xs}`);let d=[],E=0;for(let A=0;A<Xs;++A){let Z=A/g,y=Math.exp(-Z*Z/2);d.push(y),A===0?E+=y:A<p&&(E+=2*y)}for(let A=0;A<d.length;A++)d[A]=d[A]/E;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=_,f.mipInt.value=x-i;let w=this._sizeLods[s],L=3*w*(s>x-Lr?s-x+Lr:0),R=4*(this._cubeSize-w);Wa(n,L,R,3*w,2*w),c.setRenderTarget(n),c.render(u,rh)}};function jy(e){let t=[],n=[],i=[],s=e,r=e-Lr+1+ap.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let c=1/a;o>e-Lr?c=ap[o-e+Lr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,_=6,g=3,p=2,d=1,E=new Float32Array(g*_*m),x=new Float32Array(p*_*m),w=new Float32Array(d*_*m);for(let R=0;R<m;R++){let A=R%3*2/3-1,Z=R>2?0:-1,y=[A,Z,0,A+2/3,Z,0,A+2/3,Z+1,0,A,Z,0,A+2/3,Z+1,0,A,Z+1,0];E.set(y,g*_*R),x.set(f,p*_*R);let S=[R,R,R,R,R,R];w.set(S,d*_*R)}let L=new _n;L.setAttribute("position",new Be(E,g)),L.setAttribute("uv",new Be(x,p)),L.setAttribute("faceIndex",new Be(w,d)),t.push(L),s>Lr&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function hp(e,t,n){let i=new Ji(e,t,n);return i.texture.mapping=mc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wa(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Ky(e,t,n){let i=new Float32Array(Xs),s=new F(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function up(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function fp(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Zh(){return`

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
	`}function Qy(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===uh||c===fh,h=c===Br||c===kr;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return n===null&&(n=new lc(e)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){n===null&&(n=new lc(e));let f=l?n.fromEquirectangular(a):n.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function t2(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let s=n(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function e2(e,t,n,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);for(let _ in f.morphAttributes){let g=f.morphAttributes[_];for(let p=0,d=g.length;p<d;p++)t.remove(g[p])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,n.memory.geometries++),f}function c(u){let f=u.attributes;for(let _ in f)t.update(f[_],e.ARRAY_BUFFER);let m=u.morphAttributes;for(let _ in m){let g=m[_];for(let p=0,d=g.length;p<d;p++)t.update(g[p],e.ARRAY_BUFFER)}}function l(u){let f=[],m=u.index,_=u.attributes.position,g=0;if(m!==null){let E=m.array;g=m.version;for(let x=0,w=E.length;x<w;x+=3){let L=E[x+0],R=E[x+1],A=E[x+2];f.push(L,R,R,A,A,L)}}else if(_!==void 0){let E=_.array;g=_.version;for(let x=0,w=E.length/3-1;x<w;x+=3){let L=x+0,R=x+1,A=x+2;f.push(L,R,R,A,A,L)}}else return;let p=new(Hp(f)?rc:sc)(f,1);p.version=g;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function n2(e,t,n,i){let s=i.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,_){e.drawElements(r,_,a,m*c),n.update(_,r,1)}function u(m,_,g){if(g===0)return;let p,d;if(s)p=e,d="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[d](r,_,a,m*c,g),n.update(_,r,g)}function f(m,_,g){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<g;d++)this.render(m[d]/c,_[d]);else{p.multiDrawElementsWEBGL(r,_,0,a,m,0,g);let d=0;for(let E=0;E<g;E++)d+=_[E];n.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function i2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function s2(e,t){return e[0]-t[0]}function r2(e,t){return Math.abs(t[1])-Math.abs(e[1])}function o2(e,t,n){let i={},s=new Float32Array(8),r=new WeakMap,o=new Jt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=m!==void 0?m.length:0,g=r.get(h);if(g===void 0||g.count!==_){let T=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",T)};g!==void 0&&g.texture.dispose();let E=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,L=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],Z=0;E===!0&&(Z=1),x===!0&&(Z=2),w===!0&&(Z=3);let y=h.attributes.position.count*Z,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let D=new Float32Array(y*S*4*_),Y=new ec(D,y,S,_);Y.type=fs,Y.needsUpdate=!0;let H=Z*4;for(let P=0;P<_;P++){let O=L[P],G=R[P],W=A[P],X=y*S*4*P;for(let J=0;J<O.count;J++){let $=J*H;E===!0&&(o.fromBufferAttribute(O,J),D[X+$+0]=o.x,D[X+$+1]=o.y,D[X+$+2]=o.z,D[X+$+3]=0),x===!0&&(o.fromBufferAttribute(G,J),D[X+$+4]=o.x,D[X+$+5]=o.y,D[X+$+6]=o.z,D[X+$+7]=0),w===!0&&(o.fromBufferAttribute(W,J),D[X+$+8]=o.x,D[X+$+9]=o.y,D[X+$+10]=o.z,D[X+$+11]=W.itemSize===4?o.w:1)}}g={count:_,texture:Y,size:new Qt(y,S)},r.set(h,g),h.addEventListener("dispose",T)}let p=0;for(let E=0;E<f.length;E++)p+=f[E];let d=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(e,"morphTargetBaseInfluence",d),u.getUniforms().setValue(e,"morphTargetInfluences",f),u.getUniforms().setValue(e,"morphTargetsTexture",g.texture,n),u.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}else{let m=f===void 0?0:f.length,_=i[h.id];if(_===void 0||_.length!==m){_=[];for(let x=0;x<m;x++)_[x]=[x,0];i[h.id]=_}for(let x=0;x<m;x++){let w=_[x];w[0]=x,w[1]=f[x]}_.sort(r2);for(let x=0;x<8;x++)x<m&&_[x][1]?(a[x][0]=_[x][0],a[x][1]=_[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(s2);let g=h.morphAttributes.position,p=h.morphAttributes.normal,d=0;for(let x=0;x<8;x++){let w=a[x],L=w[0],R=w[1];L!==Number.MAX_SAFE_INTEGER&&R?(g&&h.getAttribute("morphTarget"+x)!==g[L]&&h.setAttribute("morphTarget"+x,g[L]),p&&h.getAttribute("morphNormal"+x)!==p[L]&&h.setAttribute("morphNormal"+x,p[L]),s[x]=R,d+=R):(g&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let E=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(e,"morphTargetBaseInfluence",E),u.getUniforms().setValue(e,"morphTargetInfluences",s)}}return{update:c}}function a2(e,t,n,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:o}}var hc=class extends On{constructor(t,n,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:Ys,h!==Ys&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ys&&(i=us),i===void 0&&h===zr&&(i=qs),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Xp=new On,qp=new hc(1,1);qp.compareFunction=zp;var Yp=new ec,Zp=new xh,$p=new ac,dp=[],pp=[],mp=new Float32Array(16),gp=new Float32Array(9),_p=new Float32Array(4);function Wr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=dp[s];if(r===void 0&&(r=new Float32Array(s),dp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Ze(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function $e(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function _c(e,t){let n=pp[t];n===void 0&&(n=new Int32Array(t),pp[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function c2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function l2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2fv(this.addr,t),$e(n,t)}}function h2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ze(n,t))return;e.uniform3fv(this.addr,t),$e(n,t)}}function u2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4fv(this.addr,t),$e(n,t)}}function f2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),$e(n,t)}else{if(Ze(n,i))return;_p.set(i),e.uniformMatrix2fv(this.addr,!1,_p),$e(n,i)}}function d2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),$e(n,t)}else{if(Ze(n,i))return;gp.set(i),e.uniformMatrix3fv(this.addr,!1,gp),$e(n,i)}}function p2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),$e(n,t)}else{if(Ze(n,i))return;mp.set(i),e.uniformMatrix4fv(this.addr,!1,mp),$e(n,i)}}function m2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function g2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2iv(this.addr,t),$e(n,t)}}function _2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ze(n,t))return;e.uniform3iv(this.addr,t),$e(n,t)}}function v2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4iv(this.addr,t),$e(n,t)}}function x2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function y2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2uiv(this.addr,t),$e(n,t)}}function M2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ze(n,t))return;e.uniform3uiv(this.addr,t),$e(n,t)}}function b2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4uiv(this.addr,t),$e(n,t)}}function S2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r=this.type===e.SAMPLER_2D_SHADOW?qp:Xp;n.setTexture2D(t||r,s)}function E2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Zp,s)}function w2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||$p,s)}function A2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||Yp,s)}function T2(e){switch(e){case 5126:return c2;case 35664:return l2;case 35665:return h2;case 35666:return u2;case 35674:return f2;case 35675:return d2;case 35676:return p2;case 5124:case 35670:return m2;case 35667:case 35671:return g2;case 35668:case 35672:return _2;case 35669:case 35673:return v2;case 5125:return x2;case 36294:return y2;case 36295:return M2;case 36296:return b2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return A2}}function R2(e,t){e.uniform1fv(this.addr,t)}function C2(e,t){let n=Wr(t,this.size,2);e.uniform2fv(this.addr,n)}function P2(e,t){let n=Wr(t,this.size,3);e.uniform3fv(this.addr,n)}function L2(e,t){let n=Wr(t,this.size,4);e.uniform4fv(this.addr,n)}function I2(e,t){let n=Wr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function U2(e,t){let n=Wr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function D2(e,t){let n=Wr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function N2(e,t){e.uniform1iv(this.addr,t)}function F2(e,t){e.uniform2iv(this.addr,t)}function O2(e,t){e.uniform3iv(this.addr,t)}function B2(e,t){e.uniform4iv(this.addr,t)}function k2(e,t){e.uniform1uiv(this.addr,t)}function z2(e,t){e.uniform2uiv(this.addr,t)}function H2(e,t){e.uniform3uiv(this.addr,t)}function V2(e,t){e.uniform4uiv(this.addr,t)}function G2(e,t,n){let i=this.cache,s=t.length,r=_c(n,s);Ze(i,r)||(e.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||Xp,r[o])}function W2(e,t,n){let i=this.cache,s=t.length,r=_c(n,s);Ze(i,r)||(e.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Zp,r[o])}function X2(e,t,n){let i=this.cache,s=t.length,r=_c(n,s);Ze(i,r)||(e.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||$p,r[o])}function q2(e,t,n){let i=this.cache,s=t.length,r=_c(n,s);Ze(i,r)||(e.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Yp,r[o])}function Y2(e){switch(e){case 5126:return R2;case 35664:return C2;case 35665:return P2;case 35666:return L2;case 35674:return I2;case 35675:return U2;case 35676:return D2;case 5124:case 35670:return N2;case 35667:case 35671:return F2;case 35668:case 35672:return O2;case 35669:case 35673:return B2;case 5125:return k2;case 36294:return z2;case 36295:return H2;case 36296:return V2;case 35678:case 36198:case 36298:case 36306:case 35682:return G2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return q2}}var Eh=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=T2(n.type)}},wh=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Y2(n.type)}},Ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},lh=/(\w+)(\])?(\[|\.)?/g;function vp(e,t){e.seq.push(t),e.map[t.id]=t}function Z2(e,t,n){let i=e.name,s=i.length;for(lh.lastIndex=0;;){let r=lh.exec(i),o=lh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){vp(n,l===void 0?new Eh(a,e,t):new wh(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new Ah(a),vp(n,u)),n=u}}}var Fr=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);Z2(r,o,this)}}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function xp(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var $2=37297,J2=0;function j2(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function K2(e){let t=he.getPrimaries(he.workingColorSpace),n=he.getPrimaries(e),i;switch(t===n?i="":t===ja&&n===Ja?i="LinearDisplayP3ToLinearSRGB":t===Ja&&n===ja&&(i="LinearSRGBToLinearDisplayP3"),e){case hi:case gc:return[i,"LinearTransferOETF"];case rn:case Yh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[i,"LinearTransferOETF"]}}function yp(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+j2(e.getShaderSource(t),o)}else return s}function Q2(e,t){let n=K2(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function t3(e,t){let n;switch(t){case __:n="Linear";break;case v_:n="Reinhard";break;case x_:n="OptimizedCineon";break;case y_:n="ACESFilmic";break;case b_:n="AgX";break;case M_:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function e3(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ir).join(`
`)}function n3(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ir).join(`
`)}function i3(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function s3(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Ir(e){return e!==""}function Mp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(e){return e.replace(r3,a3)}var o3=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function a3(e,t){let n=Gt[t];if(n===void 0){let i=o3.get(t);if(i!==void 0)n=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Th(n)}var c3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sp(e){return e.replace(c3,l3)}function l3(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ep(e){let t="precision "+e.precision+` float;
precision `+e.precision+" int;";return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function h3(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Cp?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Y1?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function u3(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Br:case kr:t="ENVMAP_TYPE_CUBE";break;case mc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f3(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===kr&&(t="ENVMAP_MODE_REFRACTION"),t}function d3(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Pp:t="ENVMAP_BLENDING_MULTIPLY";break;case m_:t="ENVMAP_BLENDING_MIX";break;case g_:t="ENVMAP_BLENDING_ADD";break}return t}function p3(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function m3(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,c=h3(n),l=u3(n),h=f3(n),u=d3(n),f=p3(n),m=n.isWebGL2?"":e3(n),_=n3(n),g=i3(r),p=s.createProgram(),d,E,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ir).join(`
`),d.length>0&&(d+=`
`),E=[m,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ir).join(`
`),E.length>0&&(E+=`
`)):(d=[Ep(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),E=[m,Ep(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ps?"#define TONE_MAPPING":"",n.toneMapping!==ps?Gt.tonemapping_pars_fragment:"",n.toneMapping!==ps?t3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Q2("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ir).join(`
`)),o=Th(o),o=Mp(o,n),o=bp(o,n),a=Th(a),a=Mp(a,n),a=bp(a,n),o=Sp(o),a=Sp(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,E=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===Gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let w=x+d+o,L=x+E+a,R=xp(s,s.VERTEX_SHADER,w),A=xp(s,s.FRAGMENT_SHADER,L);s.attachShader(p,R),s.attachShader(p,A),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function Z(Y){if(e.debug.checkShaderErrors){let H=s.getProgramInfoLog(p).trim(),T=s.getShaderInfoLog(R).trim(),P=s.getShaderInfoLog(A).trim(),O=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,p,R,A);else{let W=yp(s,R,"vertex"),X=yp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+W+`
`+X)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(T===""||P==="")&&(G=!1);G&&(Y.diagnostics={runnable:O,programLog:H,vertexShader:{log:T,prefix:d},fragmentShader:{log:P,prefix:E}})}s.deleteShader(R),s.deleteShader(A),y=new Fr(s,p),S=s3(s,p)}let y;this.getUniforms=function(){return y===void 0&&Z(this),y};let S;this.getAttributes=function(){return S===void 0&&Z(this),S};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,$2)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=J2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=A,this}var g3=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Ch(t),n.set(t,i)),i}},Ch=class{constructor(t){this.id=g3++,this.code=t,this.usedTimes=0}};function _3(e,t,n,i,s,r,o){let a=new nc,c=new Rh,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return y===0?"uv":`uv${y}`}function p(y,S,D,Y,H){let T=Y.fog,P=H.geometry,O=y.isMeshStandardMaterial?Y.environment:null,G=(y.isMeshStandardMaterial?n:t).get(y.envMap||O),W=G&&G.mapping===mc?G.image.height:null,X=_[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let J=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=J!==void 0?J.length:0,it=0;P.morphAttributes.position!==void 0&&(it=1),P.morphAttributes.normal!==void 0&&(it=2),P.morphAttributes.color!==void 0&&(it=3);let B,q,Q,st;if(X){let Pe=yi[X];B=Pe.vertexShader,q=Pe.fragmentShader}else B=y.vertexShader,q=y.fragmentShader,c.update(y),Q=c.getVertexShaderID(y),st=c.getFragmentShaderID(y);let nt=e.getRenderTarget(),ot=H.isInstancedMesh===!0,ht=H.isBatchedMesh===!0,mt=!!y.map,bt=!!y.matcap,I=!!G,Yt=!!y.aoMap,at=!!y.lightMap,xt=!!y.bumpMap,ut=!!y.normalMap,Zt=!!y.displacementMap,Pt=!!y.emissiveMap,b=!!y.metalnessMap,v=!!y.roughnessMap,N=y.anisotropy>0,tt=y.clearcoat>0,K=y.iridescence>0,et=y.sheen>0,St=y.transmission>0,dt=N&&!!y.anisotropyMap,_t=tt&&!!y.clearcoatMap,Lt=tt&&!!y.clearcoatNormalMap,Ot=tt&&!!y.clearcoatRoughnessMap,j=K&&!!y.iridescenceMap,se=K&&!!y.iridescenceThicknessMap,Dt=et&&!!y.sheenColorMap,Bt=et&&!!y.sheenRoughnessMap,Tt=!!y.specularMap,vt=!!y.specularColorMap,kt=!!y.specularIntensityMap,Kt=St&&!!y.transmissionMap,me=St&&!!y.thicknessMap,Vt=!!y.gradientMap,rt=!!y.alphaMap,C=y.alphaTest>0,ft=!!y.alphaHash,lt=!!y.extensions,It=!!P.attributes.uv1,Ct=!!P.attributes.uv2,ce=!!P.attributes.uv3,wt=ps;return y.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(wt=e.toneMapping),{isWebGL2:h,shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:B,fragmentShader:q,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:st,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:ht,instancing:ot,instancingColor:ot&&H.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:nt===null?e.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:hi,map:mt,matcap:bt,envMap:I,envMapMode:I&&G.mapping,envMapCubeUVHeight:W,aoMap:Yt,lightMap:at,bumpMap:xt,normalMap:ut,displacementMap:f&&Zt,emissiveMap:Pt,normalMapObjectSpace:ut&&y.normalMapType===N_,normalMapTangentSpace:ut&&y.normalMapType===D_,metalnessMap:b,roughnessMap:v,anisotropy:N,anisotropyMap:dt,clearcoat:tt,clearcoatMap:_t,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Ot,iridescence:K,iridescenceMap:j,iridescenceThicknessMap:se,sheen:et,sheenColorMap:Dt,sheenRoughnessMap:Bt,specularMap:Tt,specularColorMap:vt,specularIntensityMap:kt,transmission:St,transmissionMap:Kt,thicknessMap:me,gradientMap:Vt,opaque:y.transparent===!1&&y.blending===Dr,alphaMap:rt,alphaTest:C,alphaHash:ft,combine:y.combine,mapUv:mt&&g(y.map.channel),aoMapUv:Yt&&g(y.aoMap.channel),lightMapUv:at&&g(y.lightMap.channel),bumpMapUv:xt&&g(y.bumpMap.channel),normalMapUv:ut&&g(y.normalMap.channel),displacementMapUv:Zt&&g(y.displacementMap.channel),emissiveMapUv:Pt&&g(y.emissiveMap.channel),metalnessMapUv:b&&g(y.metalnessMap.channel),roughnessMapUv:v&&g(y.roughnessMap.channel),anisotropyMapUv:dt&&g(y.anisotropyMap.channel),clearcoatMapUv:_t&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&g(y.sheenRoughnessMap.channel),specularMapUv:Tt&&g(y.specularMap.channel),specularColorMapUv:vt&&g(y.specularColorMap.channel),specularIntensityMapUv:kt&&g(y.specularIntensityMap.channel),transmissionMapUv:Kt&&g(y.transmissionMap.channel),thicknessMapUv:me&&g(y.thicknessMap.channel),alphaMapUv:rt&&g(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ut||N),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:It,vertexUv2s:Ct,vertexUv3s:ce,pointsUvs:H.isPoints===!0&&!!P.attributes.uv&&(mt||rt),fog:!!T,useFog:y.fog===!0,fogExp2:T&&T.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:H.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:it,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:wt,useLegacyLights:e._useLegacyLights,decodeVideoTexture:mt&&y.map.isVideoTexture===!0&&he.getTransfer(y.map.colorSpace)===ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===gn,flipSided:y.side===hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:lt&&y.extensions.derivatives===!0,extensionFragDepth:lt&&y.extensions.fragDepth===!0,extensionDrawBuffers:lt&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:lt&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:lt&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function d(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)S.push(D),S.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(E(S,y),x(S,y),S.push(e.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function E(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function w(y){let S=_[y.type],D;if(S){let Y=yi[S];D=ov.clone(Y.uniforms)}else D=y.uniforms;return D}function L(y,S){let D;for(let Y=0,H=l.length;Y<H;Y++){let T=l[Y];if(T.cacheKey===S){D=T,++D.usedTimes;break}}return D===void 0&&(D=new m3(e,S,y,r),l.push(D)),D}function R(y){if(--y.usedTimes===0){let S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),y.destroy()}}function A(y){c.remove(y)}function Z(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:w,acquireProgram:L,releaseProgram:R,releaseShaderCache:A,programs:l,dispose:Z}}function v3(){let e=new WeakMap;function t(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function n(r){e.delete(r)}function i(r,o,a){e.get(r)[o]=a}function s(){e=new WeakMap}return{get:t,remove:n,update:i,dispose:s}}function x3(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function wp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ap(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,f,m,_,g,p){let d=e[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},e[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=g,d.group=p),t++,d}function a(u,f,m,_,g,p){let d=o(u,f,m,_,g,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):n.push(d)}function c(u,f,m,_,g,p){let d=o(u,f,m,_,g,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):n.unshift(d)}function l(u,f){n.length>1&&n.sort(u||x3),i.length>1&&i.sort(f||wp),s.length>1&&s.sort(f||wp)}function h(){for(let u=t,f=e.length;u<f;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function y3(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new Ap,e.set(i,[o])):s>=r.length?(o=new Ap,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function M3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new F,color:new oe};break;case"SpotLight":n={position:new F,direction:new F,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new oe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":n={color:new oe,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function b3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var S3=0;function E3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function w3(e,t){let n=new M3,i=b3(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new F);let r=new F,o=new _e,a=new _e;function c(h,u){let f=0,m=0,_=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let g=0,p=0,d=0,E=0,x=0,w=0,L=0,R=0,A=0,Z=0,y=0;h.sort(E3);let S=u===!0?Math.PI:1;for(let Y=0,H=h.length;Y<H;Y++){let T=h[Y],P=T.color,O=T.intensity,G=T.distance,W=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)f+=P.r*O*S,m+=P.g*O*S,_+=P.b*O*S;else if(T.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(T.sh.coefficients[X],O);y++}else if(T.isDirectionalLight){let X=n.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity*S),T.castShadow){let J=T.shadow,$=i.get(T);$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,s.directionalShadow[g]=$,s.directionalShadowMap[g]=W,s.directionalShadowMatrix[g]=T.shadow.matrix,w++}s.directional[g]=X,g++}else if(T.isSpotLight){let X=n.get(T);X.position.setFromMatrixPosition(T.matrixWorld),X.color.copy(P).multiplyScalar(O*S),X.distance=G,X.coneCos=Math.cos(T.angle),X.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),X.decay=T.decay,s.spot[d]=X;let J=T.shadow;if(T.map&&(s.spotLightMap[A]=T.map,A++,J.updateMatrices(T),T.castShadow&&Z++),s.spotLightMatrix[d]=J.matrix,T.castShadow){let $=i.get(T);$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,s.spotShadow[d]=$,s.spotShadowMap[d]=W,R++}d++}else if(T.isRectAreaLight){let X=n.get(T);X.color.copy(P).multiplyScalar(O),X.halfWidth.set(T.width*.5,0,0),X.halfHeight.set(0,T.height*.5,0),s.rectArea[E]=X,E++}else if(T.isPointLight){let X=n.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity*S),X.distance=T.distance,X.decay=T.decay,T.castShadow){let J=T.shadow,$=i.get(T);$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,$.shadowCameraNear=J.camera.near,$.shadowCameraFar=J.camera.far,s.pointShadow[p]=$,s.pointShadowMap[p]=W,s.pointShadowMatrix[p]=T.shadow.matrix,L++}s.point[p]=X,p++}else if(T.isHemisphereLight){let X=n.get(T);X.skyColor.copy(T.color).multiplyScalar(O*S),X.groundColor.copy(T.groundColor).multiplyScalar(O*S),s.hemi[x]=X,x++}}E>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ct.LTC_FLOAT_1,s.rectAreaLTC2=ct.LTC_FLOAT_2):(s.rectAreaLTC1=ct.LTC_HALF_1,s.rectAreaLTC2=ct.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ct.LTC_FLOAT_1,s.rectAreaLTC2=ct.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ct.LTC_HALF_1,s.rectAreaLTC2=ct.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=_;let D=s.hash;(D.directionalLength!==g||D.pointLength!==p||D.spotLength!==d||D.rectAreaLength!==E||D.hemiLength!==x||D.numDirectionalShadows!==w||D.numPointShadows!==L||D.numSpotShadows!==R||D.numSpotMaps!==A||D.numLightProbes!==y)&&(s.directional.length=g,s.spot.length=d,s.rectArea.length=E,s.point.length=p,s.hemi.length=x,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=R+A-Z,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=Z,s.numLightProbes=y,D.directionalLength=g,D.pointLength=p,D.spotLength=d,D.rectAreaLength=E,D.hemiLength=x,D.numDirectionalShadows=w,D.numPointShadows=L,D.numSpotShadows=R,D.numSpotMaps=A,D.numLightProbes=y,s.version=S3++)}function l(h,u){let f=0,m=0,_=0,g=0,p=0,d=u.matrixWorldInverse;for(let E=0,x=h.length;E<x;E++){let w=h[E];if(w.isDirectionalLight){let L=s.directional[f];L.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(d),f++}else if(w.isSpotLight){let L=s.spot[_];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(d),L.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(d),_++}else if(w.isRectAreaLight){let L=s.rectArea[g];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(d),a.identity(),o.copy(w.matrixWorld),o.premultiply(d),a.extractRotation(o),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let L=s.point[m];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(d),m++}else if(w.isHemisphereLight){let L=s.hemi[p];L.direction.setFromMatrixPosition(w.matrixWorld),L.direction.transformDirection(d),p++}}}return{setup:c,setupView:l,state:s}}function Tp(e,t){let n=new w3(e,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function c(u){n.setup(i,u)}function l(u){n.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:n},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function A3(e,t){let n=new WeakMap;function i(r,o=0){let a=n.get(r),c;return a===void 0?(c=new Tp(e,t),n.set(r,[c])):o>=a.length?(c=new Tp(e,t),a.push(c)):c=a[o],c}function s(){n=new WeakMap}return{get:i,dispose:s}}var Ph=class extends Hr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=I_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lh=class extends Hr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},T3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R3=`uniform sampler2D shadow_pass;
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
}`;function C3(e,t,n){let i=new cc,s=new Qt,r=new Qt,o=new Jt,a=new Ph({depthPacking:U_}),c=new Lh,l={},h=n.maxTextureSize,u={[gs]:hn,[hn]:gs,[gn]:gn},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:T3,fragmentShader:R3}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new _n;_.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ln(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cp;let d=this.type;this.render=function(R,A,Z){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let y=e.getRenderTarget(),S=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),Y=e.state;Y.setBlending(ds),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let H=d!==Yi&&this.type===Yi,T=d===Yi&&this.type!==Yi;for(let P=0,O=R.length;P<O;P++){let G=R[P],W=G.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let X=W.getFrameExtents();if(s.multiply(X),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,W.mapSize.y=r.y)),W.map===null||H===!0||T===!0){let $=this.type!==Yi?{minFilter:sn,magFilter:sn}:{};W.map!==null&&W.map.dispose(),W.map=new Ji(s.x,s.y,$),W.map.texture.name=G.name+".shadowMap",W.camera.updateProjectionMatrix()}e.setRenderTarget(W.map),e.clear();let J=W.getViewportCount();for(let $=0;$<J;$++){let it=W.getViewport($);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),Y.viewport(o),W.updateMatrices(G,$),i=W.getFrustum(),w(A,Z,W.camera,G,this.type)}W.isPointLightShadow!==!0&&this.type===Yi&&E(W,Z),W.needsUpdate=!1}d=this.type,p.needsUpdate=!1,e.setRenderTarget(y,S,D)};function E(R,A){let Z=t.update(g);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ji(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(A,null,Z,f,g,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(A,null,Z,m,g,null)}function x(R,A,Z,y){let S=null,D=Z.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)S=D;else if(S=Z.isPointLight===!0?c:a,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let Y=S.uuid,H=A.uuid,T=l[Y];T===void 0&&(T={},l[Y]=T);let P=T[H];P===void 0&&(P=S.clone(),T[H]=P,A.addEventListener("dispose",L)),S=P}if(S.visible=A.visible,S.wireframe=A.wireframe,y===Yi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,Z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let Y=e.properties.get(S);Y.light=Z}return S}function w(R,A,Z,y,S){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Yi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld);let H=t.update(R),T=R.material;if(Array.isArray(T)){let P=H.groups;for(let O=0,G=P.length;O<G;O++){let W=P[O],X=T[W.materialIndex];if(X&&X.visible){let J=x(R,X,y,S);R.onBeforeShadow(e,R,A,Z,H,J,W),e.renderBufferDirect(Z,null,H,J,R,W),R.onAfterShadow(e,R,A,Z,H,J,W)}}}else if(T.visible){let P=x(R,T,y,S);R.onBeforeShadow(e,R,A,Z,H,P,null),e.renderBufferDirect(Z,null,H,P,R,null),R.onAfterShadow(e,R,A,Z,H,P,null)}}let Y=R.children;for(let H=0,T=Y.length;H<T;H++)w(Y[H],A,Z,y,S)}function L(R){R.target.removeEventListener("dispose",L);for(let Z in l){let y=l[Z],S=R.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}function P3(e,t,n){let i=n.isWebGL2;function s(){let C=!1,ft=new Jt,lt=null,It=new Jt(0,0,0,0);return{setMask:function(Ct){lt!==Ct&&!C&&(e.colorMask(Ct,Ct,Ct,Ct),lt=Ct)},setLocked:function(Ct){C=Ct},setClear:function(Ct,ce,wt,le,Pe){Pe===!0&&(Ct*=le,ce*=le,wt*=le),ft.set(Ct,ce,wt,le),It.equals(ft)===!1&&(e.clearColor(Ct,ce,wt,le),It.copy(ft))},reset:function(){C=!1,lt=null,It.set(-1,0,0,0)}}}function r(){let C=!1,ft=null,lt=null,It=null;return{setTest:function(Ct){Ct?ht(e.DEPTH_TEST):mt(e.DEPTH_TEST)},setMask:function(Ct){ft!==Ct&&!C&&(e.depthMask(Ct),ft=Ct)},setFunc:function(Ct){if(lt!==Ct){switch(Ct){case c_:e.depthFunc(e.NEVER);break;case l_:e.depthFunc(e.ALWAYS);break;case h_:e.depthFunc(e.LESS);break;case qa:e.depthFunc(e.LEQUAL);break;case u_:e.depthFunc(e.EQUAL);break;case f_:e.depthFunc(e.GEQUAL);break;case d_:e.depthFunc(e.GREATER);break;case p_:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}lt=Ct}},setLocked:function(Ct){C=Ct},setClear:function(Ct){It!==Ct&&(e.clearDepth(Ct),It=Ct)},reset:function(){C=!1,ft=null,lt=null,It=null}}}function o(){let C=!1,ft=null,lt=null,It=null,Ct=null,ce=null,wt=null,le=null,Pe=null;return{setTest:function(re){C||(re?ht(e.STENCIL_TEST):mt(e.STENCIL_TEST))},setMask:function(re){ft!==re&&!C&&(e.stencilMask(re),ft=re)},setFunc:function(re,Fe,Ve){(lt!==re||It!==Fe||Ct!==Ve)&&(e.stencilFunc(re,Fe,Ve),lt=re,It=Fe,Ct=Ve)},setOp:function(re,Fe,Ve){(ce!==re||wt!==Fe||le!==Ve)&&(e.stencilOp(re,Fe,Ve),ce=re,wt=Fe,le=Ve)},setLocked:function(re){C=re},setClear:function(re){Pe!==re&&(e.clearStencil(re),Pe=re)},reset:function(){C=!1,ft=null,lt=null,It=null,Ct=null,ce=null,wt=null,le=null,Pe=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},m={},_=new WeakMap,g=[],p=null,d=!1,E=null,x=null,w=null,L=null,R=null,A=null,Z=null,y=new oe(0,0,0),S=0,D=!1,Y=null,H=null,T=null,P=null,O=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,X=0,J=e.getParameter(e.VERSION);J.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(J)[1]),W=X>=1):J.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),W=X>=2);let $=null,it={},B=e.getParameter(e.SCISSOR_BOX),q=e.getParameter(e.VIEWPORT),Q=new Jt().fromArray(B),st=new Jt().fromArray(q);function nt(C,ft,lt,It){let Ct=new Uint8Array(4),ce=e.createTexture();e.bindTexture(C,ce),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let wt=0;wt<lt;wt++)i&&(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)?e.texImage3D(ft,0,e.RGBA,1,1,It,0,e.RGBA,e.UNSIGNED_BYTE,Ct):e.texImage2D(ft+wt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ct);return ce}let ot={};ot[e.TEXTURE_2D]=nt(e.TEXTURE_2D,e.TEXTURE_2D,1),ot[e.TEXTURE_CUBE_MAP]=nt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ot[e.TEXTURE_2D_ARRAY]=nt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ot[e.TEXTURE_3D]=nt(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ht(e.DEPTH_TEST),c.setFunc(qa),Pt(!1),b(od),ht(e.CULL_FACE),ut(ds);function ht(C){f[C]!==!0&&(e.enable(C),f[C]=!0)}function mt(C){f[C]!==!1&&(e.disable(C),f[C]=!1)}function bt(C,ft){return m[C]!==ft?(e.bindFramebuffer(C,ft),m[C]=ft,i&&(C===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=ft),C===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=ft)),!0):!1}function I(C,ft){let lt=g,It=!1;if(C)if(lt=_.get(ft),lt===void 0&&(lt=[],_.set(ft,lt)),C.isWebGLMultipleRenderTargets){let Ct=C.texture;if(lt.length!==Ct.length||lt[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,wt=Ct.length;ce<wt;ce++)lt[ce]=e.COLOR_ATTACHMENT0+ce;lt.length=Ct.length,It=!0}}else lt[0]!==e.COLOR_ATTACHMENT0&&(lt[0]=e.COLOR_ATTACHMENT0,It=!0);else lt[0]!==e.BACK&&(lt[0]=e.BACK,It=!0);It&&(n.isWebGL2?e.drawBuffers(lt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(lt))}function Yt(C){return p!==C?(e.useProgram(C),p=C,!0):!1}let at={[Ws]:e.FUNC_ADD,[Z1]:e.FUNC_SUBTRACT,[$1]:e.FUNC_REVERSE_SUBTRACT};if(i)at[hd]=e.MIN,at[ud]=e.MAX;else{let C=t.get("EXT_blend_minmax");C!==null&&(at[hd]=C.MIN_EXT,at[ud]=C.MAX_EXT)}let xt={[J1]:e.ZERO,[pc]:e.ONE,[j1]:e.SRC_COLOR,[hh]:e.SRC_ALPHA,[i_]:e.SRC_ALPHA_SATURATE,[e_]:e.DST_COLOR,[Q1]:e.DST_ALPHA,[K1]:e.ONE_MINUS_SRC_COLOR,[Or]:e.ONE_MINUS_SRC_ALPHA,[n_]:e.ONE_MINUS_DST_COLOR,[t_]:e.ONE_MINUS_DST_ALPHA,[s_]:e.CONSTANT_COLOR,[r_]:e.ONE_MINUS_CONSTANT_COLOR,[o_]:e.CONSTANT_ALPHA,[a_]:e.ONE_MINUS_CONSTANT_ALPHA};function ut(C,ft,lt,It,Ct,ce,wt,le,Pe,re){if(C===ds){d===!0&&(mt(e.BLEND),d=!1);return}if(d===!1&&(ht(e.BLEND),d=!0),C!==Xh){if(C!==E||re!==D){if((x!==Ws||R!==Ws)&&(e.blendEquation(e.FUNC_ADD),x=Ws,R=Ws),re)switch(C){case Dr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ad:e.blendFunc(e.ONE,e.ONE);break;case cd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ld:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Dr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ad:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case cd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ld:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}w=null,L=null,A=null,Z=null,y.set(0,0,0),S=0,E=C,D=re}return}Ct=Ct||ft,ce=ce||lt,wt=wt||It,(ft!==x||Ct!==R)&&(e.blendEquationSeparate(at[ft],at[Ct]),x=ft,R=Ct),(lt!==w||It!==L||ce!==A||wt!==Z)&&(e.blendFuncSeparate(xt[lt],xt[It],xt[ce],xt[wt]),w=lt,L=It,A=ce,Z=wt),(le.equals(y)===!1||Pe!==S)&&(e.blendColor(le.r,le.g,le.b,Pe),y.copy(le),S=Pe),E=C,D=!1}function Zt(C,ft){C.side===gn?mt(e.CULL_FACE):ht(e.CULL_FACE);let lt=C.side===hn;ft&&(lt=!lt),Pt(lt),C.blending===Dr&&C.transparent===!1?ut(ds):ut(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),c.setFunc(C.depthFunc),c.setTest(C.depthTest),c.setMask(C.depthWrite),a.setMask(C.colorWrite);let It=C.stencilWrite;l.setTest(It),It&&(l.setMask(C.stencilWriteMask),l.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),l.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),N(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ht(e.SAMPLE_ALPHA_TO_COVERAGE):mt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(C){Y!==C&&(C?e.frontFace(e.CW):e.frontFace(e.CCW),Y=C)}function b(C){C!==X1?(ht(e.CULL_FACE),C!==H&&(C===od?e.cullFace(e.BACK):C===q1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):mt(e.CULL_FACE),H=C}function v(C){C!==T&&(W&&e.lineWidth(C),T=C)}function N(C,ft,lt){C?(ht(e.POLYGON_OFFSET_FILL),(P!==ft||O!==lt)&&(e.polygonOffset(ft,lt),P=ft,O=lt)):mt(e.POLYGON_OFFSET_FILL)}function tt(C){C?ht(e.SCISSOR_TEST):mt(e.SCISSOR_TEST)}function K(C){C===void 0&&(C=e.TEXTURE0+G-1),$!==C&&(e.activeTexture(C),$=C)}function et(C,ft,lt){lt===void 0&&($===null?lt=e.TEXTURE0+G-1:lt=$);let It=it[lt];It===void 0&&(It={type:void 0,texture:void 0},it[lt]=It),(It.type!==C||It.texture!==ft)&&($!==lt&&(e.activeTexture(lt),$=lt),e.bindTexture(C,ft||ot[C]),It.type=C,It.texture=ft)}function St(){let C=it[$];C!==void 0&&C.type!==void 0&&(e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function dt(){try{e.compressedTexImage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function _t(){try{e.compressedTexImage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Lt(){try{e.texSubImage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ot(){try{e.texSubImage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function j(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function se(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Dt(){try{e.texStorage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Bt(){try{e.texStorage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Tt(){try{e.texImage2D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function vt(){try{e.texImage3D.apply(e,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function kt(C){Q.equals(C)===!1&&(e.scissor(C.x,C.y,C.z,C.w),Q.copy(C))}function Kt(C){st.equals(C)===!1&&(e.viewport(C.x,C.y,C.z,C.w),st.copy(C))}function me(C,ft){let lt=u.get(ft);lt===void 0&&(lt=new WeakMap,u.set(ft,lt));let It=lt.get(C);It===void 0&&(It=e.getUniformBlockIndex(ft,C.name),lt.set(C,It))}function Vt(C,ft){let It=u.get(ft).get(C);h.get(ft)!==It&&(e.uniformBlockBinding(ft,It,C.__bindingPointIndex),h.set(ft,It))}function rt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),i===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},$=null,it={},m={},_=new WeakMap,g=[],p=null,d=!1,E=null,x=null,w=null,L=null,R=null,A=null,Z=null,y=new oe(0,0,0),S=0,D=!1,Y=null,H=null,T=null,P=null,O=null,Q.set(0,0,e.canvas.width,e.canvas.height),st.set(0,0,e.canvas.width,e.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ht,disable:mt,bindFramebuffer:bt,drawBuffers:I,useProgram:Yt,setBlending:ut,setMaterial:Zt,setFlipSided:Pt,setCullFace:b,setLineWidth:v,setPolygonOffset:N,setScissorTest:tt,activeTexture:K,bindTexture:et,unbindTexture:St,compressedTexImage2D:dt,compressedTexImage3D:_t,texImage2D:Tt,texImage3D:vt,updateUBOMapping:me,uniformBlockBinding:Vt,texStorage2D:Dt,texStorage3D:Bt,texSubImage2D:Lt,texSubImage3D:Ot,compressedTexSubImage2D:j,compressedTexSubImage3D:se,scissor:kt,viewport:Kt,reset:rt}}function L3(e,t,n,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,v){return m?new OffscreenCanvas(b,v):Lo("canvas")}function g(b,v,N,tt){let K=1;if((b.width>tt||b.height>tt)&&(K=tt/Math.max(b.width,b.height)),K<1||v===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let et=v?_h:Math.floor,St=et(K*b.width),dt=et(K*b.height);u===void 0&&(u=_(St,dt));let _t=N?_(St,dt):u;return _t.width=St,_t.height=dt,_t.getContext("2d").drawImage(b,0,0,St,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+St+"x"+dt+")."),_t}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function p(b){return Wd(b.width)&&Wd(b.height)}function d(b){return a?!1:b.wrapS!==ci||b.wrapT!==ci||b.minFilter!==sn&&b.minFilter!==en}function E(b,v){return b.generateMipmaps&&v&&b.minFilter!==sn&&b.minFilter!==en}function x(b){e.generateMipmap(b)}function w(b,v,N,tt,K=!1){if(a===!1)return v;if(b!==null){if(e[b]!==void 0)return e[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let et=v;if(v===e.RED&&(N===e.FLOAT&&(et=e.R32F),N===e.HALF_FLOAT&&(et=e.R16F),N===e.UNSIGNED_BYTE&&(et=e.R8)),v===e.RED_INTEGER&&(N===e.UNSIGNED_BYTE&&(et=e.R8UI),N===e.UNSIGNED_SHORT&&(et=e.R16UI),N===e.UNSIGNED_INT&&(et=e.R32UI),N===e.BYTE&&(et=e.R8I),N===e.SHORT&&(et=e.R16I),N===e.INT&&(et=e.R32I)),v===e.RG&&(N===e.FLOAT&&(et=e.RG32F),N===e.HALF_FLOAT&&(et=e.RG16F),N===e.UNSIGNED_BYTE&&(et=e.RG8)),v===e.RGBA){let St=K?$a:he.getTransfer(tt);N===e.FLOAT&&(et=e.RGBA32F),N===e.HALF_FLOAT&&(et=e.RGBA16F),N===e.UNSIGNED_BYTE&&(et=St===ge?e.SRGB8_ALPHA8:e.RGBA8),N===e.UNSIGNED_SHORT_4_4_4_4&&(et=e.RGBA4),N===e.UNSIGNED_SHORT_5_5_5_1&&(et=e.RGB5_A1)}return(et===e.R16F||et===e.R32F||et===e.RG16F||et===e.RG32F||et===e.RGBA16F||et===e.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function L(b,v,N){return E(b,N)===!0||b.isFramebufferTexture&&b.minFilter!==sn&&b.minFilter!==en?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function R(b){return b===sn||b===fd||b===Ul?e.NEAREST:e.LINEAR}function A(b){let v=b.target;v.removeEventListener("dispose",A),y(v),v.isVideoTexture&&h.delete(v)}function Z(b){let v=b.target;v.removeEventListener("dispose",Z),D(v)}function y(b){let v=i.get(b);if(v.__webglInit===void 0)return;let N=b.source,tt=f.get(N);if(tt){let K=tt[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(b),Object.keys(tt).length===0&&f.delete(N)}i.remove(b)}function S(b){let v=i.get(b);e.deleteTexture(v.__webglTexture);let N=b.source,tt=f.get(N);delete tt[v.__cacheKey],o.memory.textures--}function D(b){let v=b.texture,N=i.get(b),tt=i.get(v);if(tt.__webglTexture!==void 0&&(e.deleteTexture(tt.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(N.__webglFramebuffer[K]))for(let et=0;et<N.__webglFramebuffer[K].length;et++)e.deleteFramebuffer(N.__webglFramebuffer[K][et]);else e.deleteFramebuffer(N.__webglFramebuffer[K]);N.__webglDepthbuffer&&e.deleteRenderbuffer(N.__webglDepthbuffer[K])}else{if(Array.isArray(N.__webglFramebuffer))for(let K=0;K<N.__webglFramebuffer.length;K++)e.deleteFramebuffer(N.__webglFramebuffer[K]);else e.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&e.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&e.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let K=0;K<N.__webglColorRenderbuffer.length;K++)N.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(N.__webglColorRenderbuffer[K]);N.__webglDepthRenderbuffer&&e.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let K=0,et=v.length;K<et;K++){let St=i.get(v[K]);St.__webglTexture&&(e.deleteTexture(St.__webglTexture),o.memory.textures--),i.remove(v[K])}i.remove(v),i.remove(b)}let Y=0;function H(){Y=0}function T(){let b=Y;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),Y+=1,b}function P(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function O(b,v){let N=i.get(b);if(b.isVideoTexture&&Zt(b),b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){let tt=b.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(N,b,v);return}}n.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+v)}function G(b,v){let N=i.get(b);if(b.version>0&&N.__version!==b.version){Q(N,b,v);return}n.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+v)}function W(b,v){let N=i.get(b);if(b.version>0&&N.__version!==b.version){Q(N,b,v);return}n.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+v)}function X(b,v){let N=i.get(b);if(b.version>0&&N.__version!==b.version){st(N,b,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+v)}let J={[dh]:e.REPEAT,[ci]:e.CLAMP_TO_EDGE,[ph]:e.MIRRORED_REPEAT},$={[sn]:e.NEAREST,[fd]:e.NEAREST_MIPMAP_NEAREST,[Ul]:e.NEAREST_MIPMAP_LINEAR,[en]:e.LINEAR,[S_]:e.LINEAR_MIPMAP_NEAREST,[_s]:e.LINEAR_MIPMAP_LINEAR},it={[F_]:e.NEVER,[V_]:e.ALWAYS,[O_]:e.LESS,[zp]:e.LEQUAL,[B_]:e.EQUAL,[H_]:e.GEQUAL,[k_]:e.GREATER,[z_]:e.NOTEQUAL};function B(b,v,N){if(N?(e.texParameteri(b,e.TEXTURE_WRAP_S,J[v.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,J[v.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,J[v.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,$[v.magFilter]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,$[v.minFilter])):(e.texParameteri(b,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(b,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(v.wrapS!==ci||v.wrapT!==ci)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(b,e.TEXTURE_MAG_FILTER,R(v.magFilter)),e.texParameteri(b,e.TEXTURE_MIN_FILTER,R(v.minFilter)),v.minFilter!==sn&&v.minFilter!==en&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,it[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let tt=t.get("EXT_texture_filter_anisotropic");if(v.magFilter===sn||v.minFilter!==Ul&&v.minFilter!==_s||v.type===fs&&t.has("OES_texture_float_linear")===!1||a===!1&&v.type===Po&&t.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||i.get(v).__currentAnisotropy)&&(e.texParameterf(b,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy)}}function q(b,v){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",A));let tt=v.source,K=f.get(tt);K===void 0&&(K={},f.set(tt,K));let et=P(v);if(et!==b.__cacheKey){K[et]===void 0&&(K[et]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,N=!0),K[et].usedTimes++;let St=K[b.__cacheKey];St!==void 0&&(K[b.__cacheKey].usedTimes--,St.usedTimes===0&&S(v)),b.__cacheKey=et,b.__webglTexture=K[et].texture}return N}function Q(b,v,N){let tt=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(tt=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(tt=e.TEXTURE_3D);let K=q(b,v),et=v.source;n.bindTexture(tt,b.__webglTexture,e.TEXTURE0+N);let St=i.get(et);if(et.version!==St.__version||K===!0){n.activeTexture(e.TEXTURE0+N);let dt=he.getPrimaries(he.workingColorSpace),_t=v.colorSpace===Re?null:he.getPrimaries(v.colorSpace),Lt=v.colorSpace===Re||dt===_t?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Ot=d(v)&&p(v.image)===!1,j=g(v.image,Ot,!1,s.maxTextureSize);j=Pt(v,j);let se=p(j)||a,Dt=r.convert(v.format,v.colorSpace),Bt=r.convert(v.type),Tt=w(v.internalFormat,Dt,Bt,v.colorSpace,v.isVideoTexture);B(tt,v,se);let vt,kt=v.mipmaps,Kt=a&&v.isVideoTexture!==!0&&Tt!==Bp,me=St.__version===void 0||K===!0,Vt=L(v,j,se);if(v.isDepthTexture)Tt=e.DEPTH_COMPONENT,a?v.type===fs?Tt=e.DEPTH_COMPONENT32F:v.type===us?Tt=e.DEPTH_COMPONENT24:v.type===qs?Tt=e.DEPTH24_STENCIL8:Tt=e.DEPTH_COMPONENT16:v.type===fs&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===Ys&&Tt===e.DEPTH_COMPONENT&&v.type!==qh&&v.type!==us&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=us,Bt=r.convert(v.type)),v.format===zr&&Tt===e.DEPTH_COMPONENT&&(Tt=e.DEPTH_STENCIL,v.type!==qs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=qs,Bt=r.convert(v.type))),me&&(Kt?n.texStorage2D(e.TEXTURE_2D,1,Tt,j.width,j.height):n.texImage2D(e.TEXTURE_2D,0,Tt,j.width,j.height,0,Dt,Bt,null));else if(v.isDataTexture)if(kt.length>0&&se){Kt&&me&&n.texStorage2D(e.TEXTURE_2D,Vt,Tt,kt[0].width,kt[0].height);for(let rt=0,C=kt.length;rt<C;rt++)vt=kt[rt],Kt?n.texSubImage2D(e.TEXTURE_2D,rt,0,0,vt.width,vt.height,Dt,Bt,vt.data):n.texImage2D(e.TEXTURE_2D,rt,Tt,vt.width,vt.height,0,Dt,Bt,vt.data);v.generateMipmaps=!1}else Kt?(me&&n.texStorage2D(e.TEXTURE_2D,Vt,Tt,j.width,j.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,j.width,j.height,Dt,Bt,j.data)):n.texImage2D(e.TEXTURE_2D,0,Tt,j.width,j.height,0,Dt,Bt,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Kt&&me&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Vt,Tt,kt[0].width,kt[0].height,j.depth);for(let rt=0,C=kt.length;rt<C;rt++)vt=kt[rt],v.format!==li?Dt!==null?Kt?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,vt.width,vt.height,j.depth,Dt,vt.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,rt,Tt,vt.width,vt.height,j.depth,0,vt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?n.texSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,vt.width,vt.height,j.depth,Dt,Bt,vt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,rt,Tt,vt.width,vt.height,j.depth,0,Dt,Bt,vt.data)}else{Kt&&me&&n.texStorage2D(e.TEXTURE_2D,Vt,Tt,kt[0].width,kt[0].height);for(let rt=0,C=kt.length;rt<C;rt++)vt=kt[rt],v.format!==li?Dt!==null?Kt?n.compressedTexSubImage2D(e.TEXTURE_2D,rt,0,0,vt.width,vt.height,Dt,vt.data):n.compressedTexImage2D(e.TEXTURE_2D,rt,Tt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?n.texSubImage2D(e.TEXTURE_2D,rt,0,0,vt.width,vt.height,Dt,Bt,vt.data):n.texImage2D(e.TEXTURE_2D,rt,Tt,vt.width,vt.height,0,Dt,Bt,vt.data)}else if(v.isDataArrayTexture)Kt?(me&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Vt,Tt,j.width,j.height,j.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Dt,Bt,j.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,Tt,j.width,j.height,j.depth,0,Dt,Bt,j.data);else if(v.isData3DTexture)Kt?(me&&n.texStorage3D(e.TEXTURE_3D,Vt,Tt,j.width,j.height,j.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Dt,Bt,j.data)):n.texImage3D(e.TEXTURE_3D,0,Tt,j.width,j.height,j.depth,0,Dt,Bt,j.data);else if(v.isFramebufferTexture){if(me)if(Kt)n.texStorage2D(e.TEXTURE_2D,Vt,Tt,j.width,j.height);else{let rt=j.width,C=j.height;for(let ft=0;ft<Vt;ft++)n.texImage2D(e.TEXTURE_2D,ft,Tt,rt,C,0,Dt,Bt,null),rt>>=1,C>>=1}}else if(kt.length>0&&se){Kt&&me&&n.texStorage2D(e.TEXTURE_2D,Vt,Tt,kt[0].width,kt[0].height);for(let rt=0,C=kt.length;rt<C;rt++)vt=kt[rt],Kt?n.texSubImage2D(e.TEXTURE_2D,rt,0,0,Dt,Bt,vt):n.texImage2D(e.TEXTURE_2D,rt,Tt,Dt,Bt,vt);v.generateMipmaps=!1}else Kt?(me&&n.texStorage2D(e.TEXTURE_2D,Vt,Tt,j.width,j.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,Dt,Bt,j)):n.texImage2D(e.TEXTURE_2D,0,Tt,Dt,Bt,j);E(v,se)&&x(tt),St.__version=et.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function st(b,v,N){if(v.image.length!==6)return;let tt=q(b,v),K=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+N);let et=i.get(K);if(K.version!==et.__version||tt===!0){n.activeTexture(e.TEXTURE0+N);let St=he.getPrimaries(he.workingColorSpace),dt=v.colorSpace===Re?null:he.getPrimaries(v.colorSpace),_t=v.colorSpace===Re||St===dt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Lt=v.isCompressedTexture||v.image[0].isCompressedTexture,Ot=v.image[0]&&v.image[0].isDataTexture,j=[];for(let rt=0;rt<6;rt++)!Lt&&!Ot?j[rt]=g(v.image[rt],!1,!0,s.maxCubemapSize):j[rt]=Ot?v.image[rt].image:v.image[rt],j[rt]=Pt(v,j[rt]);let se=j[0],Dt=p(se)||a,Bt=r.convert(v.format,v.colorSpace),Tt=r.convert(v.type),vt=w(v.internalFormat,Bt,Tt,v.colorSpace),kt=a&&v.isVideoTexture!==!0,Kt=et.__version===void 0||tt===!0,me=L(v,se,Dt);B(e.TEXTURE_CUBE_MAP,v,Dt);let Vt;if(Lt){kt&&Kt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,me,vt,se.width,se.height);for(let rt=0;rt<6;rt++){Vt=j[rt].mipmaps;for(let C=0;C<Vt.length;C++){let ft=Vt[C];v.format!==li?Bt!==null?kt?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C,0,0,ft.width,ft.height,Bt,ft.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C,vt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C,0,0,ft.width,ft.height,Bt,Tt,ft.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C,vt,ft.width,ft.height,0,Bt,Tt,ft.data)}}}else{Vt=v.mipmaps,kt&&Kt&&(Vt.length>0&&me++,n.texStorage2D(e.TEXTURE_CUBE_MAP,me,vt,j[0].width,j[0].height));for(let rt=0;rt<6;rt++)if(Ot){kt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,j[rt].width,j[rt].height,Bt,Tt,j[rt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,vt,j[rt].width,j[rt].height,0,Bt,Tt,j[rt].data);for(let C=0;C<Vt.length;C++){let lt=Vt[C].image[rt].image;kt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C+1,0,0,lt.width,lt.height,Bt,Tt,lt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C+1,vt,lt.width,lt.height,0,Bt,Tt,lt.data)}}else{kt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Bt,Tt,j[rt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,vt,Bt,Tt,j[rt]);for(let C=0;C<Vt.length;C++){let ft=Vt[C];kt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C+1,0,0,Bt,Tt,ft.image[rt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C+1,vt,Bt,Tt,ft.image[rt])}}}E(v,Dt)&&x(e.TEXTURE_CUBE_MAP),et.__version=K.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function nt(b,v,N,tt,K,et){let St=r.convert(N.format,N.colorSpace),dt=r.convert(N.type),_t=w(N.internalFormat,St,dt,N.colorSpace);if(!i.get(v).__hasExternalTextures){let Ot=Math.max(1,v.width>>et),j=Math.max(1,v.height>>et);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?n.texImage3D(K,et,_t,Ot,j,v.depth,0,St,dt,null):n.texImage2D(K,et,_t,Ot,j,0,St,dt,null)}n.bindFramebuffer(e.FRAMEBUFFER,b),ut(v)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,tt,K,i.get(N).__webglTexture,0,xt(v)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,tt,K,i.get(N).__webglTexture,et),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ot(b,v,N){if(e.bindRenderbuffer(e.RENDERBUFFER,b),v.depthBuffer&&!v.stencilBuffer){let tt=a===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(N||ut(v)){let K=v.depthTexture;K&&K.isDepthTexture&&(K.type===fs?tt=e.DEPTH_COMPONENT32F:K.type===us&&(tt=e.DEPTH_COMPONENT24));let et=xt(v);ut(v)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et,tt,v.width,v.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,et,tt,v.width,v.height)}else e.renderbufferStorage(e.RENDERBUFFER,tt,v.width,v.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,b)}else if(v.depthBuffer&&v.stencilBuffer){let tt=xt(v);N&&ut(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt,e.DEPTH24_STENCIL8,v.width,v.height):ut(v)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt,e.DEPTH24_STENCIL8,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,b)}else{let tt=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let K=0;K<tt.length;K++){let et=tt[K],St=r.convert(et.format,et.colorSpace),dt=r.convert(et.type),_t=w(et.internalFormat,St,dt,et.colorSpace),Lt=xt(v);N&&ut(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Lt,_t,v.width,v.height):ut(v)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Lt,_t,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,_t,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ht(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),O(v.depthTexture,0);let tt=i.get(v.depthTexture).__webglTexture,K=xt(v);if(v.depthTexture.format===Ys)ut(v)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,tt,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,tt,0);else if(v.depthTexture.format===zr)ut(v)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,tt,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function mt(b){let v=i.get(b),N=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");ht(v.__webglFramebuffer,b)}else if(N){v.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[tt]),v.__webglDepthbuffer[tt]=e.createRenderbuffer(),ot(v.__webglDepthbuffer[tt],b,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=e.createRenderbuffer(),ot(v.__webglDepthbuffer,b,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function bt(b,v,N){let tt=i.get(b);v!==void 0&&nt(tt.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),N!==void 0&&mt(b)}function I(b){let v=b.texture,N=i.get(b),tt=i.get(v);b.addEventListener("dispose",Z),b.isWebGLMultipleRenderTargets!==!0&&(tt.__webglTexture===void 0&&(tt.__webglTexture=e.createTexture()),tt.__version=v.version,o.memory.textures++);let K=b.isWebGLCubeRenderTarget===!0,et=b.isWebGLMultipleRenderTargets===!0,St=p(b)||a;if(K){N.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(a&&v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[dt]=[];for(let _t=0;_t<v.mipmaps.length;_t++)N.__webglFramebuffer[dt][_t]=e.createFramebuffer()}else N.__webglFramebuffer[dt]=e.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let dt=0;dt<v.mipmaps.length;dt++)N.__webglFramebuffer[dt]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(et)if(s.drawBuffers){let dt=b.texture;for(let _t=0,Lt=dt.length;_t<Lt;_t++){let Ot=i.get(dt[_t]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&ut(b)===!1){let dt=et?v:[v];N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let _t=0;_t<dt.length;_t++){let Lt=dt[_t];N.__webglColorRenderbuffer[_t]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[_t]);let Ot=r.convert(Lt.format,Lt.colorSpace),j=r.convert(Lt.type),se=w(Lt.internalFormat,Ot,j,Lt.colorSpace,b.isXRRenderTarget===!0),Dt=xt(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,Dt,se,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_t,e.RENDERBUFFER,N.__webglColorRenderbuffer[_t])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=e.createRenderbuffer(),ot(N.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){n.bindTexture(e.TEXTURE_CUBE_MAP,tt.__webglTexture),B(e.TEXTURE_CUBE_MAP,v,St);for(let dt=0;dt<6;dt++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let _t=0;_t<v.mipmaps.length;_t++)nt(N.__webglFramebuffer[dt][_t],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else nt(N.__webglFramebuffer[dt],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);E(v,St)&&x(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(et){let dt=b.texture;for(let _t=0,Lt=dt.length;_t<Lt;_t++){let Ot=dt[_t],j=i.get(Ot);n.bindTexture(e.TEXTURE_2D,j.__webglTexture),B(e.TEXTURE_2D,Ot,St),nt(N.__webglFramebuffer,b,Ot,e.COLOR_ATTACHMENT0+_t,e.TEXTURE_2D,0),E(Ot,St)&&x(e.TEXTURE_2D)}n.unbindTexture()}else{let dt=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?dt=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(dt,tt.__webglTexture),B(dt,v,St),a&&v.mipmaps&&v.mipmaps.length>0)for(let _t=0;_t<v.mipmaps.length;_t++)nt(N.__webglFramebuffer[_t],b,v,e.COLOR_ATTACHMENT0,dt,_t);else nt(N.__webglFramebuffer,b,v,e.COLOR_ATTACHMENT0,dt,0);E(v,St)&&x(dt),n.unbindTexture()}b.depthBuffer&&mt(b)}function Yt(b){let v=p(b)||a,N=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let tt=0,K=N.length;tt<K;tt++){let et=N[tt];if(E(et,v)){let St=b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,dt=i.get(et).__webglTexture;n.bindTexture(St,dt),x(St),n.unbindTexture()}}}function at(b){if(a&&b.samples>0&&ut(b)===!1){let v=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],N=b.width,tt=b.height,K=e.COLOR_BUFFER_BIT,et=[],St=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,dt=i.get(b),_t=b.isWebGLMultipleRenderTargets===!0;if(_t)for(let Lt=0;Lt<v.length;Lt++)n.bindFramebuffer(e.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,dt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Lt=0;Lt<v.length;Lt++){et.push(e.COLOR_ATTACHMENT0+Lt),b.depthBuffer&&et.push(St);let Ot=dt.__ignoreDepthValues!==void 0?dt.__ignoreDepthValues:!1;if(Ot===!1&&(b.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),_t&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,dt.__webglColorRenderbuffer[Lt]),Ot===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[St]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[St])),_t){let j=i.get(v[Lt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,j,0)}e.blitFramebuffer(0,0,N,tt,0,0,N,tt,K,e.NEAREST),l&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),_t)for(let Lt=0;Lt<v.length;Lt++){n.bindFramebuffer(e.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.RENDERBUFFER,dt.__webglColorRenderbuffer[Lt]);let Ot=i.get(v[Lt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,dt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.TEXTURE_2D,Ot,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}}function xt(b){return Math.min(s.maxSamples,b.samples)}function ut(b){let v=i.get(b);return a&&b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Zt(b){let v=o.render.frame;h.get(b)!==v&&(h.set(b,v),b.update())}function Pt(b,v){let N=b.colorSpace,tt=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===mh||N!==hi&&N!==Re&&(he.getTransfer(N)===ge?a===!1?t.has("EXT_sRGB")===!0&&tt===li?(b.format=mh,b.minFilter=en,b.generateMipmaps=!1):v=Qa.sRGBToLinear(v):(tt!==li||K!==ms)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),v}this.allocateTextureUnit=T,this.resetTextureUnits=H,this.setTexture2D=O,this.setTexture2DArray=G,this.setTexture3D=W,this.setTextureCube=X,this.rebindTextures=bt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=ut}function I3(e,t,n){let i=n.isWebGL2;function s(r,o=Re){let a,c=he.getTransfer(o);if(r===ms)return e.UNSIGNED_BYTE;if(r===Up)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Dp)return e.UNSIGNED_SHORT_5_5_5_1;if(r===E_)return e.BYTE;if(r===w_)return e.SHORT;if(r===qh)return e.UNSIGNED_SHORT;if(r===Ip)return e.INT;if(r===us)return e.UNSIGNED_INT;if(r===fs)return e.FLOAT;if(r===Po)return i?e.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===A_)return e.ALPHA;if(r===li)return e.RGBA;if(r===T_)return e.LUMINANCE;if(r===R_)return e.LUMINANCE_ALPHA;if(r===Ys)return e.DEPTH_COMPONENT;if(r===zr)return e.DEPTH_STENCIL;if(r===mh)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===C_)return e.RED;if(r===Np)return e.RED_INTEGER;if(r===P_)return e.RG;if(r===Fp)return e.RG_INTEGER;if(r===Op)return e.RGBA_INTEGER;if(r===Dl||r===Nl||r===Fl||r===Ol)if(c===ge)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Dl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Nl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Fl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ol)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Dl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Nl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Fl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ol)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===dd||r===pd||r===md||r===gd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===dd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===pd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===md)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===gd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Bp)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===_d||r===vd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===_d)return c===ge?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===vd)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xd||r===yd||r===Md||r===bd||r===Sd||r===Ed||r===wd||r===Ad||r===Td||r===Rd||r===Cd||r===Pd||r===Ld||r===Id)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===xd)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===yd)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Md)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===bd)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Sd)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ed)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wd)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ad)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Td)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Rd)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Cd)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Pd)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ld)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Id)return c===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Bl||r===Ud||r===Dd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Bl)return c===ge?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ud)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Dd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===L_||r===Nd||r===Fd||r===Od)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Bl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Nd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Fd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Od)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===qs?i?e.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):e[r]!==void 0?e[r]:null}return{convert:s}}var Ih=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ur=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},U3={type:"move"},Co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ur,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ur,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ur,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=n.getJointPose(g,i),d=this._getHandJoint(l,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,_=.005;l.inputState.pinching&&f>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U3)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Ur;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},Uh=class extends vs{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,_=null,g=n.getContextAttributes(),p=null,d=null,E=[],x=[],w=new Qt,L=null,R=new Fn;R.layers.enable(1),R.viewport=new Jt;let A=new Fn;A.layers.enable(2),A.viewport=new Jt;let Z=[R,A],y=new Ih;y.layers.enable(1),y.layers.enable(2);let S=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let q=E[B];return q===void 0&&(q=new Co,E[B]=q),q.getTargetRaySpace()},this.getControllerGrip=function(B){let q=E[B];return q===void 0&&(q=new Co,E[B]=q),q.getGripSpace()},this.getHand=function(B){let q=E[B];return q===void 0&&(q=new Co,E[B]=q),q.getHandSpace()};function Y(B){let q=x.indexOf(B.inputSource);if(q===-1)return;let Q=E[q];Q!==void 0&&(Q.update(B.inputSource,B.frame,l||o),Q.dispatchEvent({type:B.type,data:B.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",T);for(let B=0;B<E.length;B++){let q=x[B];q!==null&&(x[B]=null,E[B].disconnect(q))}S=null,D=null,t.setRenderTarget(p),m=null,f=null,u=null,s=null,d=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",T),g.xrCompatible!==!0&&await n.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let q={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,n,q),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new Ji(m.framebufferWidth,m.framebufferHeight,{format:li,type:ms,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let q=null,Q=null,st=null;g.depth&&(st=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,q=g.stencil?zr:Ys,Q=g.stencil?qs:us);let nt={colorFormat:n.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,n),f=u.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new Ji(f.textureWidth,f.textureHeight,{format:li,type:ms,depthTexture:new hc(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let ot=t.properties.get(d);ot.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function T(B){for(let q=0;q<B.removed.length;q++){let Q=B.removed[q],st=x.indexOf(Q);st>=0&&(x[st]=null,E[st].disconnect(Q))}for(let q=0;q<B.added.length;q++){let Q=B.added[q],st=x.indexOf(Q);if(st===-1){for(let ot=0;ot<E.length;ot++)if(ot>=x.length){x.push(Q),st=ot;break}else if(x[ot]===null){x[ot]=Q,st=ot;break}if(st===-1)break}let nt=E[st];nt&&nt.connect(Q)}}let P=new F,O=new F;function G(B,q,Q){P.setFromMatrixPosition(q.matrixWorld),O.setFromMatrixPosition(Q.matrixWorld);let st=P.distanceTo(O),nt=q.projectionMatrix.elements,ot=Q.projectionMatrix.elements,ht=nt[14]/(nt[10]-1),mt=nt[14]/(nt[10]+1),bt=(nt[9]+1)/nt[5],I=(nt[9]-1)/nt[5],Yt=(nt[8]-1)/nt[0],at=(ot[8]+1)/ot[0],xt=ht*Yt,ut=ht*at,Zt=st/(-Yt+at),Pt=Zt*-Yt;q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Pt),B.translateZ(Zt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();let b=ht+Zt,v=mt+Zt,N=xt-Pt,tt=ut+(st-Pt),K=bt*mt/v*b,et=I*mt/v*b;B.projectionMatrix.makePerspective(N,tt,K,et,b,v),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function W(B,q){q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;y.near=A.near=R.near=B.near,y.far=A.far=R.far=B.far,(S!==y.near||D!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,D=y.far);let q=B.parent,Q=y.cameras;W(y,q);for(let st=0;st<Q.length;st++)W(Q[st],q);Q.length===2?G(y,R,A):y.projectionMatrix.copy(R.projectionMatrix),X(B,y,q)};function X(B,q,Q){Q===null?B.matrix.copy(q.matrixWorld):(B.matrix.copy(Q.matrixWorld),B.matrix.invert(),B.matrix.multiply(q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=gh*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)};let J=null;function $(B,q){if(h=q.getViewerPose(l||o),_=q,h!==null){let Q=h.views;m!==null&&(t.setRenderTargetFramebuffer(d,m.framebuffer),t.setRenderTarget(d));let st=!1;Q.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let nt=0;nt<Q.length;nt++){let ot=Q[nt],ht=null;if(m!==null)ht=m.getViewport(ot);else{let bt=u.getViewSubImage(f,ot);ht=bt.viewport,nt===0&&(t.setRenderTargetTextures(d,bt.colorTexture,f.ignoreDepthValues?void 0:bt.depthStencilTexture),t.setRenderTarget(d))}let mt=Z[nt];mt===void 0&&(mt=new Fn,mt.layers.enable(nt),mt.viewport=new Jt,Z[nt]=mt),mt.matrix.fromArray(ot.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(ot.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(ht.x,ht.y,ht.width,ht.height),nt===0&&(y.matrix.copy(mt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(mt)}}for(let Q=0;Q<E.length;Q++){let st=x[Q],nt=E[Q];st!==null&&nt!==void 0&&nt.update(st,q,l||o)}J&&J(B,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),_=null}let it=new Wp;it.setAnimationLoop($),this.setAnimationLoop=function(B){J=B},this.dispose=function(){}}};function D3(e,t){function n(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Gp(e)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,E,x,w){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,w)):d.isMeshMatcapMaterial?(r(p,d),_(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),g(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,E,x):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,n(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,n(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===hn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,n(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===hn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,n(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,n(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let E=t.get(d).envMap;if(E&&(p.envMap.value=E,p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap){p.lightMap.value=d.lightMap;let x=e._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=d.lightMapIntensity*x,n(d.lightMap,p.lightMapTransform)}d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,n(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,E,x){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*E,p.scale.value=x*.5,d.map&&(p.map.value=d.map,n(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,n(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,p.roughnessMapTransform)),t.get(d).envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,E){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===hn&&p.clearcoatNormalScale.value.negate())),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){let E=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N3(e,t,n,i){let s={},r={},o=[],a=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,x){let w=x.program;i.uniformBlockBinding(E,w)}function l(E,x){let w=s[E.id];w===void 0&&(_(E),w=h(E),s[E.id]=w,E.addEventListener("dispose",p));let L=x.program;i.updateUBOMapping(E,L);let R=t.render.frame;r[E.id]!==R&&(f(E),r[E.id]=R)}function h(E){let x=u();E.__bindingPointIndex=x;let w=e.createBuffer(),L=E.__size,R=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,L,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,w),w}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let x=s[E.id],w=E.uniforms,L=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let R=0,A=w.length;R<A;R++){let Z=Array.isArray(w[R])?w[R]:[w[R]];for(let y=0,S=Z.length;y<S;y++){let D=Z[y];if(m(D,R,y,L)===!0){let Y=D.__offset,H=Array.isArray(D.value)?D.value:[D.value],T=0;for(let P=0;P<H.length;P++){let O=H[P],G=g(O);typeof O=="number"||typeof O=="boolean"?(D.__data[0]=O,e.bufferSubData(e.UNIFORM_BUFFER,Y+T,D.__data)):O.isMatrix3?(D.__data[0]=O.elements[0],D.__data[1]=O.elements[1],D.__data[2]=O.elements[2],D.__data[3]=0,D.__data[4]=O.elements[3],D.__data[5]=O.elements[4],D.__data[6]=O.elements[5],D.__data[7]=0,D.__data[8]=O.elements[6],D.__data[9]=O.elements[7],D.__data[10]=O.elements[8],D.__data[11]=0):(O.toArray(D.__data,T),T+=G.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,Y,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(E,x,w,L){let R=E.value,A=x+"_"+w;if(L[A]===void 0)return typeof R=="number"||typeof R=="boolean"?L[A]=R:L[A]=R.clone(),!0;{let Z=L[A];if(typeof R=="number"||typeof R=="boolean"){if(Z!==R)return L[A]=R,!0}else if(Z.equals(R)===!1)return Z.copy(R),!0}return!1}function _(E){let x=E.uniforms,w=0,L=16;for(let A=0,Z=x.length;A<Z;A++){let y=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,D=y.length;S<D;S++){let Y=y[S],H=Array.isArray(Y.value)?Y.value:[Y.value];for(let T=0,P=H.length;T<P;T++){let O=H[T],G=g(O),W=w%L;W!==0&&L-W<G.boundary&&(w+=L-W),Y.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=w,w+=G.storage}}}let R=w%L;return R>0&&(w+=L-R),E.__size=w,E.__cache={},this}function g(E){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function p(E){let x=E.target;x.removeEventListener("dispose",p);let w=o.indexOf(x.__bindingPointIndex);o.splice(w,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let E in s)e.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var No=class{constructor(t={}){let{canvas:n=W_(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,d=[],E=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this._useLegacyLights=!1,this.toneMapping=ps,this.toneMappingExposure=1;let x=this,w=!1,L=0,R=0,A=null,Z=-1,y=null,S=new Jt,D=new Jt,Y=null,H=new oe(0),T=0,P=n.width,O=n.height,G=1,W=null,X=null,J=new Jt(0,0,P,O),$=new Jt(0,0,P,O),it=!1,B=new cc,q=!1,Q=!1,st=null,nt=new _e,ot=new Qt,ht=new F,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function bt(){return A===null?G:1}let I=i;function Yt(M,U){for(let z=0;z<M.length;z++){let V=M[z],k=n.getContext(V,U);if(k!==null)return k}return null}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",rt,!1),n.addEventListener("webglcontextrestored",C,!1),n.addEventListener("webglcontextcreationerror",ft,!1),I===null){let U=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&U.shift(),I=Yt(U,M),I===null)throw Yt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let at,xt,ut,Zt,Pt,b,v,N,tt,K,et,St,dt,_t,Lt,Ot,j,se,Dt,Bt,Tt,vt,kt,Kt;function me(){at=new t2(I),xt=new Zy(I,at,t),at.init(xt),vt=new I3(I,at,xt),ut=new P3(I,at,xt),Zt=new i2(I),Pt=new v3,b=new L3(I,at,ut,Pt,xt,vt,Zt),v=new Jy(x),N=new Qy(x),tt=new uv(I,xt),kt=new qy(I,at,tt,xt),K=new e2(I,tt,Zt,kt),et=new a2(I,K,tt,Zt),Dt=new o2(I,xt,b),Ot=new $y(Pt),St=new _3(x,v,N,at,xt,kt,Ot),dt=new D3(x,Pt),_t=new y3,Lt=new A3(at,xt),se=new Xy(x,v,N,ut,et,f,c),j=new C3(x,et,xt),Kt=new N3(I,Zt,xt,ut),Bt=new Yy(I,at,Zt,xt),Tt=new n2(I,at,Zt,xt),Zt.programs=St.programs,x.capabilities=xt,x.extensions=at,x.properties=Pt,x.renderLists=_t,x.shadowMap=j,x.state=ut,x.info=Zt}me();let Vt=new Uh(x,I);this.xr=Vt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=at.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=at.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(P,O,!1))},this.getSize=function(M){return M.set(P,O)},this.setSize=function(M,U,z=!0){if(Vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=M,O=U,n.width=Math.floor(M*G),n.height=Math.floor(U*G),z===!0&&(n.style.width=M+"px",n.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(P*G,O*G).floor()},this.setDrawingBufferSize=function(M,U,z){P=M,O=U,G=z,n.width=Math.floor(M*z),n.height=Math.floor(U*z),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(S)},this.getViewport=function(M){return M.copy(J)},this.setViewport=function(M,U,z,V){M.isVector4?J.set(M.x,M.y,M.z,M.w):J.set(M,U,z,V),ut.viewport(S.copy(J).multiplyScalar(G).floor())},this.getScissor=function(M){return M.copy($)},this.setScissor=function(M,U,z,V){M.isVector4?$.set(M.x,M.y,M.z,M.w):$.set(M,U,z,V),ut.scissor(D.copy($).multiplyScalar(G).floor())},this.getScissorTest=function(){return it},this.setScissorTest=function(M){ut.setScissorTest(it=M)},this.setOpaqueSort=function(M){W=M},this.setTransparentSort=function(M){X=M},this.getClearColor=function(M){return M.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor.apply(se,arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha.apply(se,arguments)},this.clear=function(M=!0,U=!0,z=!0){let V=0;if(M){let k=!1;if(A!==null){let pt=A.texture.format;k=pt===Op||pt===Fp||pt===Np}if(k){let pt=A.texture.type,At=pt===ms||pt===us||pt===qh||pt===qs||pt===Up||pt===Dp,Ut=se.getClearColor(),Nt=se.getClearAlpha(),Wt=Ut.r,zt=Ut.g,Ht=Ut.b;At?(m[0]=Wt,m[1]=zt,m[2]=Ht,m[3]=Nt,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=Wt,_[1]=zt,_[2]=Ht,_[3]=Nt,I.clearBufferiv(I.COLOR,0,_))}else V|=I.COLOR_BUFFER_BIT}U&&(V|=I.DEPTH_BUFFER_BIT),z&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",rt,!1),n.removeEventListener("webglcontextrestored",C,!1),n.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),Lt.dispose(),Pt.dispose(),v.dispose(),N.dispose(),et.dispose(),kt.dispose(),Kt.dispose(),St.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",Pe),Vt.removeEventListener("sessionend",re),st&&(st.dispose(),st=null),Fe.stop()};function rt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function C(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let M=Zt.autoReset,U=j.enabled,z=j.autoUpdate,V=j.needsUpdate,k=j.type;me(),Zt.autoReset=M,j.enabled=U,j.autoUpdate=z,j.needsUpdate=V,j.type=k}function ft(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function lt(M){let U=M.target;U.removeEventListener("dispose",lt),It(U)}function It(M){Ct(M),Pt.remove(M)}function Ct(M){let U=Pt.get(M).programs;U!==void 0&&(U.forEach(function(z){St.releaseProgram(z)}),M.isShaderMaterial&&St.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,z,V,k,pt){U===null&&(U=mt);let At=k.isMesh&&k.matrixWorld.determinant()<0,Ut=H1(M,U,z,V,k);ut.setMaterial(V,At);let Nt=z.index,Wt=1;if(V.wireframe===!0){if(Nt=K.getWireframeAttribute(z),Nt===void 0)return;Wt=2}let zt=z.drawRange,Ht=z.attributes.position,Oe=zt.start*Wt,Un=(zt.start+zt.count)*Wt;pt!==null&&(Oe=Math.max(Oe,pt.start*Wt),Un=Math.min(Un,(pt.start+pt.count)*Wt)),Nt!==null?(Oe=Math.max(Oe,0),Un=Math.min(Un,Nt.count)):Ht!=null&&(Oe=Math.max(Oe,0),Un=Math.min(Un,Ht.count));let Qe=Un-Oe;if(Qe<0||Qe===1/0)return;kt.setup(k,V,Ut,z,Nt);let Hi,Te=Bt;if(Nt!==null&&(Hi=tt.get(Nt),Te=Tt,Te.setIndex(Hi)),k.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*bt()),Te.setMode(I.LINES)):Te.setMode(I.TRIANGLES);else if(k.isLine){let Xt=V.linewidth;Xt===void 0&&(Xt=1),ut.setLineWidth(Xt*bt()),k.isLineSegments?Te.setMode(I.LINES):k.isLineLoop?Te.setMode(I.LINE_LOOP):Te.setMode(I.LINE_STRIP)}else k.isPoints?Te.setMode(I.POINTS):k.isSprite&&Te.setMode(I.TRIANGLES);if(k.isBatchedMesh)Te.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)Te.renderInstances(Oe,Qe,k.count);else if(z.isInstancedBufferGeometry){let Xt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Cl=Math.min(z.instanceCount,Xt);Te.renderInstances(Oe,Qe,Cl)}else Te.render(Oe,Qe)};function ce(M,U,z){M.transparent===!0&&M.side===gn&&M.forceSinglePass===!1?(M.side=hn,M.needsUpdate=!0,ba(M,U,z),M.side=gs,M.needsUpdate=!0,ba(M,U,z),M.side=gn):ba(M,U,z)}this.compile=function(M,U,z=null){z===null&&(z=M),p=Lt.get(z),p.init(),E.push(p),z.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),M!==z&&M.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights(x._useLegacyLights);let V=new Set;return M.traverse(function(k){let pt=k.material;if(pt)if(Array.isArray(pt))for(let At=0;At<pt.length;At++){let Ut=pt[At];ce(Ut,z,k),V.add(Ut)}else ce(pt,z,k),V.add(pt)}),E.pop(),p=null,V},this.compileAsync=function(M,U,z=null){let V=this.compile(M,U,z);return new Promise(k=>{function pt(){if(V.forEach(function(At){Pt.get(At).currentProgram.isReady()&&V.delete(At)}),V.size===0){k(M);return}setTimeout(pt,10)}at.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let wt=null;function le(M){wt&&wt(M)}function Pe(){Fe.stop()}function re(){Fe.start()}let Fe=new Wp;Fe.setAnimationLoop(le),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(M){wt=M,Vt.setAnimationLoop(M),M===null?Fe.stop():Fe.start()},Vt.addEventListener("sessionstart",Pe),Vt.addEventListener("sessionend",re),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera(U),U=Vt.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,U,A),p=Lt.get(M,E.length),p.init(),E.push(p),nt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),B.setFromProjectionMatrix(nt),Q=this.localClippingEnabled,q=Ot.init(this.clippingPlanes,Q),g=_t.get(M,d.length),g.init(),d.push(g),Ve(M,U,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(W,X),this.info.render.frame++,q===!0&&Ot.beginShadows();let z=p.state.shadowsArray;if(j.render(z,M,U),q===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),se.render(g,M),p.setupLights(x._useLegacyLights),U.isArrayCamera){let V=U.cameras;for(let k=0,pt=V.length;k<pt;k++){let At=V[k];Fs(g,M,At,At.viewport)}}else Fs(g,M,U);A!==null&&(b.updateMultisampleRenderTarget(A),b.updateRenderTargetMipmap(A)),M.isScene===!0&&M.onAfterRender(x,M,U),kt.resetDefaultState(),Z=-1,y=null,E.pop(),E.length>0?p=E[E.length-1]:p=null,d.pop(),d.length>0?g=d[d.length-1]:g=null};function Ve(M,U,z,V){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||B.intersectsSprite(M)){V&&ht.setFromMatrixPosition(M.matrixWorld).applyMatrix4(nt);let At=et.update(M),Ut=M.material;Ut.visible&&g.push(M,At,Ut,z,ht.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||B.intersectsObject(M))){let At=et.update(M),Ut=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ht.copy(M.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),ht.copy(At.boundingSphere.center)),ht.applyMatrix4(M.matrixWorld).applyMatrix4(nt)),Array.isArray(Ut)){let Nt=At.groups;for(let Wt=0,zt=Nt.length;Wt<zt;Wt++){let Ht=Nt[Wt],Oe=Ut[Ht.materialIndex];Oe&&Oe.visible&&g.push(M,At,Oe,z,ht.z,Ht)}}else Ut.visible&&g.push(M,At,Ut,z,ht.z,null)}}let pt=M.children;for(let At=0,Ut=pt.length;At<Ut;At++)Ve(pt[At],U,z,V)}function Fs(M,U,z,V){let k=M.opaque,pt=M.transmissive,At=M.transparent;p.setupLightsView(z),q===!0&&Ot.setGlobalState(x.clippingPlanes,z),pt.length>0&&zi(k,pt,U,z),V&&ut.viewport(S.copy(V)),k.length>0&&dr(k,U,z),pt.length>0&&dr(pt,U,z),At.length>0&&dr(At,U,z),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function zi(M,U,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;let pt=xt.isWebGL2;st===null&&(st=new Ji(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")?Po:ms,minFilter:_s,samples:pt?4:0})),x.getDrawingBufferSize(ot),pt?st.setSize(ot.x,ot.y):st.setSize(_h(ot.x),_h(ot.y));let At=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(H),T=x.getClearAlpha(),T<1&&x.setClearColor(16777215,.5),x.clear();let Ut=x.toneMapping;x.toneMapping=ps,dr(M,z,V),b.updateMultisampleRenderTarget(st),b.updateRenderTargetMipmap(st);let Nt=!1;for(let Wt=0,zt=U.length;Wt<zt;Wt++){let Ht=U[Wt],Oe=Ht.object,Un=Ht.geometry,Qe=Ht.material,Hi=Ht.group;if(Qe.side===gn&&Oe.layers.test(V.layers)){let Te=Qe.side;Qe.side=hn,Qe.needsUpdate=!0,Mo(Oe,z,V,Un,Qe,Hi),Qe.side=Te,Qe.needsUpdate=!0,Nt=!0}}Nt===!0&&(b.updateMultisampleRenderTarget(st),b.updateRenderTargetMipmap(st)),x.setRenderTarget(At),x.setClearColor(H,T),x.toneMapping=Ut}function dr(M,U,z){let V=U.isScene===!0?U.overrideMaterial:null;for(let k=0,pt=M.length;k<pt;k++){let At=M[k],Ut=At.object,Nt=At.geometry,Wt=V===null?At.material:V,zt=At.group;Ut.layers.test(z.layers)&&Mo(Ut,U,z,Nt,Wt,zt)}}function Mo(M,U,z,V,k,pt){M.onBeforeRender(x,U,z,V,k,pt),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(x,U,z,V,M,pt),k.transparent===!0&&k.side===gn&&k.forceSinglePass===!1?(k.side=hn,k.needsUpdate=!0,x.renderBufferDirect(z,U,V,k,M,pt),k.side=gs,k.needsUpdate=!0,x.renderBufferDirect(z,U,V,k,M,pt),k.side=gn):x.renderBufferDirect(z,U,V,k,M,pt),M.onAfterRender(x,U,z,V,k,pt)}function ba(M,U,z){U.isScene!==!0&&(U=mt);let V=Pt.get(M),k=p.state.lights,pt=p.state.shadowsArray,At=k.state.version,Ut=St.getParameters(M,k.state,pt,U,z),Nt=St.getProgramCacheKey(Ut),Wt=V.programs;V.environment=M.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(M.isMeshStandardMaterial?N:v).get(M.envMap||V.environment),Wt===void 0&&(M.addEventListener("dispose",lt),Wt=new Map,V.programs=Wt);let zt=Wt.get(Nt);if(zt!==void 0){if(V.currentProgram===zt&&V.lightsStateVersion===At)return id(M,Ut),zt}else Ut.uniforms=St.getUniforms(M),M.onBuild(z,Ut,x),M.onBeforeCompile(Ut,x),zt=St.acquireProgram(Ut,Nt),Wt.set(Nt,zt),V.uniforms=Ut.uniforms;let Ht=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ht.clippingPlanes=Ot.uniform),id(M,Ut),V.needsLights=G1(M),V.lightsStateVersion=At,V.needsLights&&(Ht.ambientLightColor.value=k.state.ambient,Ht.lightProbe.value=k.state.probe,Ht.directionalLights.value=k.state.directional,Ht.directionalLightShadows.value=k.state.directionalShadow,Ht.spotLights.value=k.state.spot,Ht.spotLightShadows.value=k.state.spotShadow,Ht.rectAreaLights.value=k.state.rectArea,Ht.ltc_1.value=k.state.rectAreaLTC1,Ht.ltc_2.value=k.state.rectAreaLTC2,Ht.pointLights.value=k.state.point,Ht.pointLightShadows.value=k.state.pointShadow,Ht.hemisphereLights.value=k.state.hemi,Ht.directionalShadowMap.value=k.state.directionalShadowMap,Ht.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ht.spotShadowMap.value=k.state.spotShadowMap,Ht.spotLightMatrix.value=k.state.spotLightMatrix,Ht.spotLightMap.value=k.state.spotLightMap,Ht.pointShadowMap.value=k.state.pointShadowMap,Ht.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=zt,V.uniformsList=null,zt}function nd(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=Fr.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function id(M,U){let z=Pt.get(M);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function H1(M,U,z,V,k){U.isScene!==!0&&(U=mt),b.resetTextureUnits();let pt=U.fog,At=V.isMeshStandardMaterial?U.environment:null,Ut=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:hi,Nt=(V.isMeshStandardMaterial?N:v).get(V.envMap||At),Wt=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,zt=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ht=!!z.morphAttributes.position,Oe=!!z.morphAttributes.normal,Un=!!z.morphAttributes.color,Qe=ps;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Qe=x.toneMapping);let Hi=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Te=Hi!==void 0?Hi.length:0,Xt=Pt.get(V),Cl=p.state.lights;if(q===!0&&(Q===!0||M!==y)){let Yn=M===y&&V.id===Z;Ot.setState(V,M,Yn)}let Le=!1;V.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Cl.state.version||Xt.outputColorSpace!==Ut||k.isBatchedMesh&&Xt.batching===!1||!k.isBatchedMesh&&Xt.batching===!0||k.isInstancedMesh&&Xt.instancing===!1||!k.isInstancedMesh&&Xt.instancing===!0||k.isSkinnedMesh&&Xt.skinning===!1||!k.isSkinnedMesh&&Xt.skinning===!0||k.isInstancedMesh&&Xt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Xt.instancingColor===!1&&k.instanceColor!==null||Xt.envMap!==Nt||V.fog===!0&&Xt.fog!==pt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Ot.numPlanes||Xt.numIntersection!==Ot.numIntersection)||Xt.vertexAlphas!==Wt||Xt.vertexTangents!==zt||Xt.morphTargets!==Ht||Xt.morphNormals!==Oe||Xt.morphColors!==Un||Xt.toneMapping!==Qe||xt.isWebGL2===!0&&Xt.morphTargetsCount!==Te)&&(Le=!0):(Le=!0,Xt.__version=V.version);let Os=Xt.currentProgram;Le===!0&&(Os=ba(V,U,k));let sd=!1,bo=!1,Pl=!1,on=Os.getUniforms(),Bs=Xt.uniforms;if(ut.useProgram(Os.program)&&(sd=!0,bo=!0,Pl=!0),V.id!==Z&&(Z=V.id,bo=!0),sd||y!==M){on.setValue(I,"projectionMatrix",M.projectionMatrix),on.setValue(I,"viewMatrix",M.matrixWorldInverse);let Yn=on.map.cameraPosition;Yn!==void 0&&Yn.setValue(I,ht.setFromMatrixPosition(M.matrixWorld)),xt.logarithmicDepthBuffer&&on.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&on.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,bo=!0,Pl=!0)}if(k.isSkinnedMesh){on.setOptional(I,k,"bindMatrix"),on.setOptional(I,k,"bindMatrixInverse");let Yn=k.skeleton;Yn&&(xt.floatVertexTextures?(Yn.boneTexture===null&&Yn.computeBoneTexture(),on.setValue(I,"boneTexture",Yn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(on.setOptional(I,k,"batchingTexture"),on.setValue(I,"batchingTexture",k._matricesTexture,b));let Ll=z.morphAttributes;if((Ll.position!==void 0||Ll.normal!==void 0||Ll.color!==void 0&&xt.isWebGL2===!0)&&Dt.update(k,z,Os),(bo||Xt.receiveShadow!==k.receiveShadow)&&(Xt.receiveShadow=k.receiveShadow,on.setValue(I,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Bs.envMap.value=Nt,Bs.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),bo&&(on.setValue(I,"toneMappingExposure",x.toneMappingExposure),Xt.needsLights&&V1(Bs,Pl),pt&&V.fog===!0&&dt.refreshFogUniforms(Bs,pt),dt.refreshMaterialUniforms(Bs,V,G,O,st),Fr.upload(I,nd(Xt),Bs,b)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Fr.upload(I,nd(Xt),Bs,b),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&on.setValue(I,"center",k.center),on.setValue(I,"modelViewMatrix",k.modelViewMatrix),on.setValue(I,"normalMatrix",k.normalMatrix),on.setValue(I,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Yn=V.uniformsGroups;for(let Il=0,W1=Yn.length;Il<W1;Il++)if(xt.isWebGL2){let rd=Yn[Il];Kt.update(rd,Os),Kt.bind(rd,Os)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Os}function V1(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function G1(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(M,U,z){Pt.get(M.texture).__webglTexture=U,Pt.get(M.depthTexture).__webglTexture=z;let V=Pt.get(M);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(M,U){let z=Pt.get(M);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,z=0){A=M,L=U,R=z;let V=!0,k=null,pt=!1,At=!1;if(M){let Nt=Pt.get(M);Nt.__useDefaultFramebuffer!==void 0?(ut.bindFramebuffer(I.FRAMEBUFFER,null),V=!1):Nt.__webglFramebuffer===void 0?b.setupRenderTarget(M):Nt.__hasExternalTextures&&b.rebindTextures(M,Pt.get(M.texture).__webglTexture,Pt.get(M.depthTexture).__webglTexture);let Wt=M.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(At=!0);let zt=Pt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(zt[U])?k=zt[U][z]:k=zt[U],pt=!0):xt.isWebGL2&&M.samples>0&&b.useMultisampledRTT(M)===!1?k=Pt.get(M).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[z]:k=zt,S.copy(M.viewport),D.copy(M.scissor),Y=M.scissorTest}else S.copy(J).multiplyScalar(G).floor(),D.copy($).multiplyScalar(G).floor(),Y=it;if(ut.bindFramebuffer(I.FRAMEBUFFER,k)&&xt.drawBuffers&&V&&ut.drawBuffers(M,k),ut.viewport(S),ut.scissor(D),ut.setScissorTest(Y),pt){let Nt=Pt.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Nt.__webglTexture,z)}else if(At){let Nt=Pt.get(M.texture),Wt=U||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Nt.__webglTexture,z||0,Wt)}Z=-1},this.readRenderTargetPixels=function(M,U,z,V,k,pt,At){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Pt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&At!==void 0&&(Ut=Ut[At]),Ut){ut.bindFramebuffer(I.FRAMEBUFFER,Ut);try{let Nt=M.texture,Wt=Nt.format,zt=Nt.type;if(Wt!==li&&vt.convert(Wt)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ht=zt===Po&&(at.has("EXT_color_buffer_half_float")||xt.isWebGL2&&at.has("EXT_color_buffer_float"));if(zt!==ms&&vt.convert(zt)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(zt===fs&&(xt.isWebGL2||at.has("OES_texture_float")||at.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-V&&z>=0&&z<=M.height-k&&I.readPixels(U,z,V,k,vt.convert(Wt),vt.convert(zt),pt)}finally{let Nt=A!==null?Pt.get(A).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,Nt)}}},this.copyFramebufferToTexture=function(M,U,z=0){let V=Math.pow(2,-z),k=Math.floor(U.image.width*V),pt=Math.floor(U.image.height*V);b.setTexture2D(U,0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,M.x,M.y,k,pt),ut.unbindTexture()},this.copyTextureToTexture=function(M,U,z,V=0){let k=U.image.width,pt=U.image.height,At=vt.convert(z.format),Ut=vt.convert(z.type);b.setTexture2D(z,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment),U.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,V,M.x,M.y,k,pt,At,Ut,U.image.data):U.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,V,M.x,M.y,U.mipmaps[0].width,U.mipmaps[0].height,At,U.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,V,M.x,M.y,At,Ut,U.image),V===0&&z.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),ut.unbindTexture()},this.copyTextureToTexture3D=function(M,U,z,V,k=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let pt=M.max.x-M.min.x+1,At=M.max.y-M.min.y+1,Ut=M.max.z-M.min.z+1,Nt=vt.convert(V.format),Wt=vt.convert(V.type),zt;if(V.isData3DTexture)b.setTexture3D(V,0),zt=I.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)b.setTexture2DArray(V,0),zt=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);let Ht=I.getParameter(I.UNPACK_ROW_LENGTH),Oe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Un=I.getParameter(I.UNPACK_SKIP_PIXELS),Qe=I.getParameter(I.UNPACK_SKIP_ROWS),Hi=I.getParameter(I.UNPACK_SKIP_IMAGES),Te=z.isCompressedTexture?z.mipmaps[k]:z.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,Te.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Te.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,M.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,M.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,M.min.z),z.isDataTexture||z.isData3DTexture?I.texSubImage3D(zt,k,U.x,U.y,U.z,pt,At,Ut,Nt,Wt,Te.data):z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(zt,k,U.x,U.y,U.z,pt,At,Ut,Nt,Te.data)):I.texSubImage3D(zt,k,U.x,U.y,U.z,pt,At,Ut,Nt,Wt,Te),I.pixelStorei(I.UNPACK_ROW_LENGTH,Ht),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Oe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Un),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Hi),k===0&&V.generateMipmaps&&I.generateMipmap(zt),ut.unbindTexture()},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),ut.unbindTexture()},this.resetState=function(){L=0,R=0,A=null,ut.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=t===Yh?"display-p3":"srgb",n.unpackColorSpace=he.workingColorSpace===gc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===rn?Zs:kp}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Zs?rn:hi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Dh=class extends No{};Dh.prototype.isWebGL1Renderer=!0;var uc=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}};var fc=class extends On{constructor(t=null,n=1,i=1,s,r,o,a,c,l=sn,h=sn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dc=class e extends _n{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new F,u=new F,f=new F;for(let m=0;m<=i;m++)for(let _=0;_<=s;_++){let g=_/s*r,p=m/i*Math.PI*2;u.x=(t+n*Math.cos(p))*Math.cos(g),u.y=(t+n*Math.cos(p))*Math.sin(g),u.z=n*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(_/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let _=1;_<=s;_++){let g=(s+1)*m+_-1,p=(s+1)*(m-1)+_-1,d=(s+1)*(m-1)+_,E=(s+1)*m+_;o.push(g,p,E),o.push(p,d,E)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function Xa(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function F3(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Gr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break e}o=n.length;break n}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=n[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nh=class extends Gr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bd,endingEnd:Bd}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kd:r=t,a=2*n-i;break;case zd:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case kd:o=t,c=2*i-n;break;case zd:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=n}let l=(i-n)*.5,h=this.valueSize;this._weightPrev=l/(n-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(i-n)/(s-n),g=_*_,p=g*_,d=-f*p+2*f*g-f*_,E=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*_+1,x=(-1-m)*p+(1.5+m)*g+.5*_,w=m*p-m*g;for(let L=0;L!==a;++L)r[L]=d*o[h+L]+E*o[l+L]+x*o[c+L]+w*o[u+L];return r}},Fh=class extends Gr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-n)/(s-n),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Oh=class extends Gr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xa(n,this.TimeBufferType),this.values=Xa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Xa(t.times,Array),values:Xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Ya:n=this.InterpolantFactoryMethodDiscrete;break;case Za:n=this.InterpolantFactoryMethodLinear;break;case kl:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&F3(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,m=u+i;for(let _=0;_!==i;++_){let g=n[u+_];if(g!==n[f+_]||g!==n[m+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let m=0;m!==i;++m)n[f+m]=n[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)n[c+l]=n[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Za;var Js=class extends fi{};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Ya;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Bh=class extends fi{};Bh.prototype.ValueTypeName="color";var kh=class extends fi{};kh.prototype.ValueTypeName="number";var zh=class extends Gr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-n)/(s-n),l=t*a;for(let h=l+a;l!==h;l+=4)Bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Fo=class extends fi{InterpolantFactoryMethodLinear(t){return new zh(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.DefaultInterpolation=Za;Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends fi{};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Ya;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Hh=class extends fi{};Hh.prototype.ValueTypeName="vector";var Rp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},Vh=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],_=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}},O3=new Vh,Oo=class{constructor(t){this.manager=t!==void 0?t:O3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gh=class extends Oo{constructor(t){super(t)}load(t,n,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Rp.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){n&&n(o),r.manager.itemEnd(t)},0),o;let a=Lo("img");function c(){h(),Rp.add(t,this),n&&n(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var $n=class extends Oo{constructor(t){super(t)}load(t,n,i,s){let r=new On,o=new Gh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}};var $h="\\[\\]\\.:\\/",B3=new RegExp("["+$h+"]","g"),Jh="[^"+$h+"]",k3="[^"+$h.replace("\\.","")+"]",z3=/((?:WC+[\/:])*)/.source.replace("WC",Jh),H3=/(WCOD+)?/.source.replace("WCOD",k3),V3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),G3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),W3=new RegExp("^"+z3+H3+V3+G3+"$"),X3=["material","materials","bones","map"],Wh=class{constructor(t,n,i){let s=i||be.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},be=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(B3,"")}static parseTrackName(t){let n=W3.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);X3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Wh;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var US=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Jp=`uniform vec4 xw,xbA,xbB; uniform sampler2D xA,xB; uniform float xk,xc; uniform vec2 xo; uniform vec4 iA[2],iB[2]; // xw \u7709\u9AD8,\u7709\u50BE,\u773C\u50BE,\u775C\u773C ; xo \u53EF\u7728\u773C,\u53EF\u8B1B\u8A71
void eyes2(vec4 a,vec4 b,out vec4 A,out vec4 B){ A=a; B=b; if(a.z<.001){ A=b; B=vec4(0.); } else if(b.z>.001&&abs(a.x-b.x)<.7*(a.z+b.z)){ A=vec4((a.xy*a.z+b.xy*b.z)/(a.z+b.z),max(a.z,b.z),max(a.w,b.w)); B=vec4(0.); } }
vec2 warpEye(vec2 q,vec4 e,float mx){ if(e.z<.001) return vec2(0.); float s=mx>e.x?1.:-1.; vec2 d=(q-e.xy)/e.zw; vec2 o=vec2(0.); vec2 bd=(q-vec2(e.x,e.y-.112))/vec2(e.z*1.45,.050); float wb=exp(-pow(dot(bd,bd),2.)); float ix=clamp(d.x*s,-1.2,1.2); o.y+=wb*(xw.x*.020-xw.y*.021*ix);
  vec2 ed=d*vec2(.74,.70); float we=exp(-pow(dot(ed,ed),2.)); o.y-=we*xw.z*.019*ix; float k=1.+xw.w*.10; o.y+=we*(q.y-e.y)*(1./k-1.); return o; }
vec4 drawn(vec4 c,sampler2D X,vec4 bx,vec2 q,vec4 a,vec4 b,vec4 m){ vec2 p=(q-bx.xy)/bx.zw; if(xk<.004||p.x<0.||p.y<0.||p.x>1.||p.y>1.) return c; float h=.5-.002; vec4 P=texture2D(X,vec2(p.x,p.y*h+.0005)); float k=texture2D(X,vec2(p.x,.5025+p.y*(h-.002))).r*xk;
  float th=0.; for(int i=0;i<2;i++){ vec4 e=i==0?a:b; if(e.z<.001) continue; vec2 d=(q-e.xy-vec2(0.,.004))/(e.zw*vec2(1.32,1.45)); th=max(th,(1.-smoothstep(.80,1.05,length(d)))*smoothstep(.04,.42,i==0?bl.x:bl.y)); } k*=1.-th*xo.x;
  vec2 d=(q-m.xy-vec2(0.,.012))/vec2(.106,.070); k*=1.-(1.-smoothstep(.75,1.05,length(d)))*smoothstep(.10,.30,mo)*xo.y; return mix(c,P,k); }
`,jh={none:{n:"\u4E00\u822C"},grin:{n:"\u958B\u5FC3",eye:1},laugh:{n:"\u5927\u7B11"},wink:{n:"\u7728\u773C"},star:{n:"\u661F\u661F\u773C",eye:1},love:{n:"\u611B\u5FC3\u773C",eye:1},smug:{n:"\u5F97\u610F",eye:1,talk:1},shy:{n:"\u5BB3\u7F9E",eye:1,talk:1},pout:{n:"\u9F13\u81C9",eye:1,talk:1},angry:{n:"\u751F\u6C23",eye:1},shock:{n:"\u9A5A\u5687",eye:1},cry:{n:"\u5927\u54ED",eye:1},jito:{n:"\u6B7B\u9B5A\u773C",eye:1,talk:1},dark:{n:"\u75C5\u5B0C",eye:1,talk:1},squee:{n:"\uFF1E\uFF1C"}},Ks=()=>new Jt,jp=()=>({xw:{value:Ks()},xA:{value:null},xB:{value:null},xbA:{value:Ks()},xbB:{value:Ks()},xk:{value:0},xc:{value:0},xo:{value:new Qt},iA:{value:[Ks(),Ks()]},iB:{value:[Ks(),Ks()]}}),q3=e=>Math.min(Math.max(e,0),1),Kp="?x2",Kh="head/x/",xs=null,ji={},zo=[],Y3=new $n;async function Qp(e){Kh=e,xs=await(await fetch(Kh+"x.json"+Kp)).json()}var Z3=3;function $3(e){if(!xs||e==="none"||!xs[e])return;let t=zo.indexOf(e);if(t>=0&&zo.splice(t,1),zo.push(e),ji[e])return;let n=ji[e]={t:[],n:0,ok:!1},i=xs[e].length;for(;zo.length>Z3;){let o=zo.shift(),a=ji[o];delete ji[o],a&&(a.dead=1,a.t.forEach(c=>c&&c.dispose()))}let s=0,r=()=>{if(s>=i||n.dead)return;let o=s++,a=c=>Y3.load(Kh+e+"/"+String(o).padStart(2,"0")+".webp"+Kp,l=>{if(n.dead){l.dispose();return}l.colorSpace=Re,l.premultiplyAlpha=!0,l.flipY=!1,l.generateMipmaps=!1,l.minFilter=en,n.t[o]=l,++n.n===i&&(n.ok=!0),r()},void 0,()=>{c?a(c-1):(n.fail=1,r())});a(2)};for(let o=0;o<8;o++)r()}var kn="none",wn=0,Xr="none",vc=0,J3=1,j3=()=>({cur:kn,k:wn,ok:!!ji[kn]?.ok,sel:Xr});function tm(e,t,n){let i=ji[kn];i?.ok&&(e.xA.value=i.t[t],e.xB.value=i.t[n],e.xc.value=xs.src[t]!==xs.src[n]?1:0,e.xbA.value.set(...xs[kn][t]),e.xbB.value.set(...xs[kn][n]))}function K3(e){let t=(n,i)=>Xr===n?i*.72:i;return e.wideEye>t("shock",.55)&&e.jaw>t("shock",.3)&&e.smile<.4?"shock":e.browDn>t("angry",.62)&&e.smile<.35?e.jaw>.22?"angry":"pout":e.smile>t("laugh",.62)&&e.jaw>t("laugh",.34)?(e.blinkL+e.blinkR)/2>.42?"laugh":"grin":"none"}function em(e,t,n,i,s,r,o,a){t={...t};let c=n&&n!=="none"?n:"none";if(c==="none"&&a){let g=K3(t);g===Xr?vc=0:(vc+=s)>(g==="none"?.28:.12)&&(Xr=g,vc=0),c=Xr}else Xr="none",vc=0;$3(c);let l=c==="none"||ji[c]?.ok,h=kn===c&&c!=="none"&&ji[kn]?.ok;wn+=((h?1:0)-wn)*(1-Math.exp(-s*(h?17:26))),kn!==c&&wn<.03&&l&&(kn=c,wn=0),kn!==c&&!l&&(wn=Math.max(wn,ji[kn]?.ok&&kn!=="none"?.999:0));let u=jh[kn]||{};e.xk.value=(wn<.01?0:wn>.985?1:wn)*J3,e.xo.value.set(u.eye?1:0,u.talk?1:0);let f=1-wn;wn>.01&&!u.eye&&(t.blinkL*=f,t.blinkR*=f),wn>.01&&!u.talk&&(t.jaw*=f),wn>.01&&(t.smile*=f);let m=q3(t.browUp*.5+t.frown*.9)*(t.frown>.25?1:0),_=(g,p)=>i("x_"+g,p*f,s,11);return e.xw.value.set(_("bu",a?t.browUp*(1-m)*.8-t.browDn*.4:0),_("bt",a?t.browDn*.9-m*.8:0),_("et",a?t.browDn*.5-m*.45:0),_("eo",a?t.wideEye*.7:0)),t}function nm(e,t,n){for(let i in jh){let s=document.createElement("button");s.textContent=jh[i].n,s.dataset.ex=i,s.setAttribute("aria-pressed",i==="none"),s.onclick=()=>{n(t()===i?"none":i),e.querySelectorAll("button").forEach(r=>r.setAttribute("aria-pressed",r.dataset.ex===t()))},e.append(s)}}function im(e,t,n){let i=e["i"+t].value;["iL","iR"].forEach((s,r)=>n[s]?i[r].set(...n[s]):i[r].set(0,0,.01,.01))}window.__fs=j3;var sm=()=>({value:new Jt(0,0,0,0)}),di={hcA:sm(),hcB:sm(),hm:{value:null}},Ho={A:xc(),B:xc(),C:xc(),D:xc()};function xc(){return{wc:{value:[0,1,2,3,4].map(()=>new Jt(0,0,0,0))}}}var qr=`uniform vec4 hcA,hcB; uniform sampler2D hm;
vec3 rampH(vec3 T,float k){ vec3 lo=T*(.26+.10*T)+vec3(.01,.005,.03), hi=1.-(1.-T)*.30; return k<.5?mix(lo,T,k*2.):mix(T,hi,k*2.-1.); }
float seg(float x,float a,float b,float u,float v){ return mix(u,v,clamp((x-a)/(b-a),0.,1.)); }
vec3 hairC(vec3 c,vec2 E2,float sure){ float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),L=dot(c,vec3(.30,.45,.25)); float tip=smoothstep(.52,1.02,c.r/max(c.b,.02)); float cool=smoothstep(.02+.012*tip,.10-.02*tip,c.b-c.g)*smoothstep(.05,.13,mx-mn); float E=mix(E2.x,E2.y,tip);
  float dark=(1.-smoothstep(.10,.20,mx))*(smoothstep(.012,.05,c.b-c.g)*.8+.2); float w=max(max(cool,dark)*(1.-E),sure);
  float kb=L<.04?seg(L,0.,.04,0.,.10):L<.095?seg(L,.04,.095,.10,.39):L<.20?seg(L,.095,.20,.39,.54):L<.34?seg(L,.20,.34,.54,.80):L<.70?seg(L,.34,.70,.80,.97):seg(L,.70,1.,.97,1.);
  float kt=L<.10?seg(L,0.,.10,0.,.05):L<.30?seg(L,.10,.30,.05,.24):L<.62?seg(L,.30,.62,.24,.50):L<.74?seg(L,.62,.74,.50,.60):seg(L,.74,1.,.60,1.);
  vec3 a=mix(c,rampH(hcA.rgb,kb),hcA.a), b=mix(c,rampH(hcB.rgb,kt),hcB.a); tip=mix(tip,max(tip,step(L,1.)*smoothstep(.30,.55,L)),sure); return mix(c,mix(a,b,tip),w); }
vec3 hairC(vec3 c,vec2 E2){ return hairC(c,E2,0.); }
vec4 hairA(vec4 c,float cell,vec2 q){ if(hcA.a+hcB.a<.5||c.a<.004) return c; vec2 g=vec2(mod(cell,10.),floor(cell/10.)); vec3 m=texture2D(hm,(g+clamp(q,.004,.996))/vec2(10.,9.)).rgb; return vec4(hairC(clamp(c.rgb/c.a,0.,1.),m.rg,m.b)*c.a,c.a); }
`,Mc=`uniform vec4 wc[5];
float sst(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
vec3 keyC(vec3 o,vec3 c,float w,vec4 t,float kv,float ks,float mx,float sat){ if(t.a<.5||w<.002) return o; vec3 n; if(kv<0.) n=t.rgb*min(c*1.04,vec3(1.)); else { float v=mx/kv; float h=clamp((ks-sat)/ks,0.,1.)*sst(.75,1.05,v); n=t.rgb*min(v,1.); n+=(1.-n)*h*.85; } return mix(o,n,w); }
vec3 wearC(vec3 c,int S){ float r=c.r,g=c.g,b=c.b,mx=max(r,max(g,b)),mn=min(r,min(g,b)),sat=1.-mn/max(mx,.02); vec3 o=c;
  if(S==3){ float w=(1.-sst(.44,.56,mx))*(1.-sst(.34,.46,sat)); return keyC(o,c,w,wc[0],.225,.5,mx,.5); }
  if(S!=1){ bool C=S==2; float bl=sst(.06,.16,b-max(r,g*.96)), hi=C?sst(.58,.70,sat)*sst(.24,.36,mx):sst(.40,.55,sat)*sst(.18,.30,mx);
    o=keyC(o,c,bl*hi,wc[0],C?.82:.90,.90,mx,sat); o=keyC(o,c,(1.-sst(.20,.30,sat))*sst(.38,.55,mx)*sst(-.045,-.005,b-r),wc[1],-1.,1.,mx,sat); o=keyC(o,c,sst(C?.07:.18,C?.18:.34,min(r,g)-b)*sst(-.12,.02,g-r+.10),wc[2],.92,.95,mx,sat); o=keyC(o,c,sst(.46,.58,sat)*sst(.22,.34,r-g)*sst(.10,.25,r-b),wc[3],.98,.62,mx,sat);
    if(C) o=keyC(o,c,(1.-hi)*(1.-sst(.50,.62,mx))*sst(.02,.07,b-r)*sst(.22,.34,sat),wc[4],.36,.56,mx,sat);
  } else { float lb=sst(.012,.045,g-r)*sst(.03,.08,b-g); o=keyC(o,c,(1.-sst(.17,.25,sat))*sst(.40,.6,mx)*sst(-.042,-.018,b-r)*(1.-lb),wc[0],-1.,1.,mx,sat); o=keyC(o,c,lb,wc[1],.97,.36,mx,sat); }
  return o; }
`,Qh=(e,t)=>{if(!e){t.w=0;return}t.set(parseInt(e.slice(1,3),16)/255,parseInt(e.slice(3,5),16)/255,parseInt(e.slice(5,7),16)/255,1)},rm={hair:[["a","\u9AEE\u8272","#121a4a"],["b","\u9AEE\u5C3E","#fc9db1"]],A:[[0,"\u85CD\u8272","#1c3cf0"],[1,"\u767D\u5E95","#f1eefb"],[2,"\u4EAE\u9EC3","#e6f20a"],[3,"\u73CA\u745A","#fb5a66"]],B:[[0,"\u4E0A\u8863","#f7f3fb"],[1,"\u77ED\u8932","#a8c6f8"]],C:[[4,"\u5E95\u8863","#26284f"],[1,"\u767D\u7532","#ece6f0"],[0,"\u85CD\u7532","#2f5bdc"],[2,"\u80FD\u91CF\u7DDA","#c6f21a"],[3,"\u98FE\u689D","#ff6a5e"]],D:[[0,"\u5E03\u6599","#26252c"]]},om="#0f0e16",Q3=["\u539F\u672C","\u9732\u9838\u77ED\u9AEE","\u9577\u9AEE"],tM=[["\u9ED1\u5C3E",null,om],["\u7C89\u5C3E",null,null],["\u5976\u91D1","#f2d99a","#ffa9c6"],["\u9280\u767D","#eceaf6","#9ad8ff"],["\u9152\u7D05","#b8203a","#ffb36b"],["\u6817\u68D5","#6b3f2a","#e8b98c"],["\u8584\u8377","#3fb79c","#e9ffd0"],["\u6AFB\u7C89","#f79ab8","#fff0f4"],["\u7D2B\u7F85\u862D","#6a49c8","#6fd8ff"],["\u58A8\u9ED1","#23222c","#ff4f5e"]],eM={A:[["\u539F\u8272"],["\u68EE\u6797",["#12a67a","#fff3d6","#ff7a1a","#7a4be0"]],["\u9713\u8679\u7C89",["#ff3f8e","#ffffff","#39d6ff","#ffb300"]],["\u9ED1\u6A58",["#1b1d2a","#f3ede2","#ff7a00","#e02b2b"]]],B:[["\u539F\u8272"],["\u6AFB\u82B1",["#ffd9e4","#ff9fb8"]],["\u6A44\u6B16",["#fff6df","#5f7d4e"]],["\u591C\u8272",["#2a2b45","#f0c75a"]]],C:[["\u539F\u8272"],["\u7DCB\u7D05",["#d81e3a","#f3ece6","#ffb000","#ffd400","#2a1520"]],["\u7D2B\u96FB",["#8b5cf6","#f6efff","#ff4fc3","#39d6ff","#2b1f4f"]],["\u9ED1\u91D1",["#d9a520","#2b2d3a","#ffcf3a","#ff5a1f","#14151d"]],["\u6975\u5730",["#38bdf8","#ffffff","#7dfcff","#a78bfa","#dbe6f5"]]],D:[["\u539F\u8272"],["\u70AD\u7070",["#5b5d66","#3a3c44"]],["\u6DF1\u85CD",["#24305e","#141b38"]],["\u9152\u7D05",["#6e1f33","#3c0f1c"]],["\u7070\u8910",["#7d7268","#4d453e"]],["\u8ECD\u7DA0",["#4e5a3c","#2d3524"]]]},am="sumi-look-v1",jt={hair:{},A:{},B:{},C:{},D:{},acc:{}};try{let e=JSON.parse(localStorage.getItem(am)||"{}");for(let t in jt)e[t]&&Object.assign(jt[t],e[t]);jt.fit=e.fit|0,jt.v=e.v|0}catch{}jt.v||(jt.v=2,jt.hair.b||(jt.hair.b=om));var yc=()=>{try{localStorage.setItem(am,JSON.stringify(jt))}catch{}};function tu(){Qh(jt.hair.a,di.hcA.value),Qh(jt.hair.b,di.hcB.value);for(let e of"ABCD")for(let t=0;t<5;t++)Qh(jt[e][t],Ho[e].wc.value[t])}tu();var eu=(e,t=!0)=>new Promise((n,i)=>new $n().load(e+"hm.webp?h2",s=>{s.colorSpace=Re,s.flipY=!1,s.generateMipmaps=!1,s.minFilter=en,t&&(di.hm.value=s),n(s)},void 0,()=>i(new Error("\u9AEE\u8272\u906E\u7F69\u8B80\u53D6\u5931\u6557"))));function cm(e,t){let n=(o,a,c,l)=>{let h=document.createElement("button");if(h.className="sw",l!=null&&h.setAttribute("aria-pressed",l),c){let u=document.createElement("i");u.style.background=c,h.append(u)}return h.append(o),h.onclick=()=>{a(),tu(),yc(),r()},h},i=(o,a)=>{let c=document.createElement("div");c.className="crow";let l=document.createElement("span");return l.textContent=o,c.append(l,...a),c},s=(o,a,c,l)=>{let h=document.createElement("label");h.className="pk";let u=document.createElement("input");return u.type="color",u.value=o[a]||l,u.oninput=()=>{o[a]=u.value,tu(),yc()},h.append(u,c),h},r=()=>{let o=[...e.querySelectorAll(".crow")].map(l=>l.scrollLeft);e.innerHTML="";let a="ABCD"[t.fit()],c=jt.hair;e.append(i("\u670D\u88DD",t.fits.map((l,h)=>n(l,()=>t.setFit(h),null,t.fit()===h)))),t.acc&&e.append(i("\u914D\u4EF6",t.acc.map(([l,h])=>n(h,()=>t.toggle(l),null,!!jt.acc[l])))),e.append(i("\u982D\u9AEE",[...rm.hair.map(([l,h,u])=>s(c,l,h,u)),...tM.map(([l,h,u])=>n(l,()=>{h?c.a=h:delete c.a,u?c.b=u:delete c.b},`linear-gradient(${h||"#121a4a"} 45%,${u||"#fc9db1"})`))])),e.append(i("\u9AEE\u578B",Q3.map((l,h)=>n(l,()=>{h?c.s=h:delete c.s,t.style&&t.style(h)},null,(c.s|0)===h)))),e.append(i("\u8863\u8272",[...rm[a].map(([l,h,u])=>s(jt[a],l,h,u)),...eM[a].map(([l,h])=>n(l,()=>{for(let u=0;u<5;u++)h&&h[u]?jt[a][u]=h[u]:delete jt[a][u]},h?`linear-gradient(135deg,${h[0]} 50%,${h[1]} 50%)`:{A:"linear-gradient(135deg,#1c36f2 50%,#fff 50%)",B:"linear-gradient(135deg,#f7f3fb 50%,#a8c6f8 50%)",C:"linear-gradient(135deg,#26284f 50%,#ece6f0 50%)",D:"linear-gradient(135deg,#15141a 50%,#34323b 50%)"}[a]))])),[...e.querySelectorAll(".crow")].forEach((l,h)=>l.scrollLeft=o[h]||0)};return r(),r}var su=[["hp","\u8C93\u8033\u8033\u6A5F"],["ear","\u7378\u8033"],["go","\u8B77\u76EE\u93E1"],["halo","\u5149\u74B0"],["mw","\u6A5F\u68B0\u7FFC"],["fw","\u7FBD\u7FFC"],["tail","\u5C3E\u5DF4"]],nM=[["hp","ear"],["mw","fw"]],lm={ear:1,tail:1},nu={hp:1,ear:1,go:1,halo:1},Vo=(e=0,t=0,n=0)=>new F(e,t,n),iM=`attribute vec3 nrm; uniform mat4 G; uniform mat3 NV; uniform float grow,bias,typ,flap,cz; uniform vec3 cen,toC; uniform vec4 bend; varying vec2 u; varying vec3 vn; varying float fz; varying vec3 lp;
void main(){ u=uv; vec3 p=position, n=nrm; lp=position;
  if(typ>1.5&&typ<2.5){ float s=sign(p.x), x=abs(p.x), k=smoothstep(.035,.30,x); float a=flap*(.35+.65*k)*step(.03,x)+bend.w*s*k*.5; float l=max(x-.045,0.); float c=cos(a),d=sin(a); float nx=.045*step(.045,x)+min(x,.045)*(1.-step(.045,x))+l*c+p.z*d*.0, nz=p.z-l*d; p=vec3(s*nx+bend.x*k*k*.5,p.y+bend.y*k*k,nz); vec3 m=vec3(n.x*c-s*n.z*d*-1.,n.y,n.z*c-abs(n.x)*0.); n=normalize(mix(n,m,.6)); }
  if(typ>2.5){ float s=clamp(length(p.yz)/.55,0.,1.); p.x+=bend.x*s*s*.5+bend.y*s*s*s*.45; p.y+=bend.z*s*s*.3; p.z+=bend.w*s*s*.25; }
  p+=n*grow; vec4 w=G*vec4(p,1.); fz=dot(w.xyz-cen,toC)*cz; vn=NV*n; gl_Position=projectionMatrix*viewMatrix*w; if(bias>0.){ vec4 q=projectionMatrix*viewMatrix*vec4(w.xyz+toC*bias*smoothstep(-.014,.004,fz),1.); gl_Position.z=q.z/q.w*gl_Position.w; } }`,sM=`precision highp float; varying vec2 u; varying vec3 vn; varying float fz; varying vec3 lp; uniform sampler2D map; uniform float side,line,hairy,glowy; uniform vec3 lc; uniform sampler2D hm_; ${qr} ${Mc}
void main(){ if(side>.5&&fz<-.004) discard; if(side<-.5&&fz>=-.004) discard; if(line>.5){ gl_FragColor=vec4(lc,1.); return; } vec3 c=texture2D(map,u).rgb; if(glowy>.5){ gl_FragColor=vec4(wearC(c,2),1.); return; } if(hairy>.5) c=hairC(c,vec2(0.)); else c=wearC(c,2); vec3 n=normalize(vn); float d=dot(n,normalize(vec3(-.50,.62,.62))); float k=smoothstep(-.16,-.08,d); c=mix(c*vec3(.70,.68,.92),c,k); gl_FragColor=vec4(c,1.); }`,iu=null,rM=new $n,bc=class{constructor(t,n,i){this.s=t,this.flat=n,this.base=i,this.it={},this.t=0,this.sp={x:0,vx:0,y:0,vy:0,z:0,vz:0,f:0}}async load(t){if(this.it[t])return this.it[t].p;let n=this.it[t]={m:[]};return n.p=(async()=>{let i=new _n,s;if(t==="halo"){let a=new dc(.098,.0085,10,64);a.rotateX(Math.PI/2),i=a,i.setAttribute("nrm",i.attributes.normal),s=new fc(new Uint8Array([214,246,60,255]),1,1),s.needsUpdate=!0}else{iu=iu||fetch(this.base+"gear.json?g1").then(u=>u.json());let a=(await iu)[t],[c,l]=await Promise.all([fetch(this.base+t+".bin?g1").then(u=>{if(!u.ok)throw new Error("\u914D\u4EF6\u8B80\u53D6\u5931\u6557");return u.arrayBuffer()}),new Promise((u,f)=>rM.load(this.base+t+".webp?g1",u,void 0,()=>f(new Error("\u914D\u4EF6\u8CBC\u5716\u8B80\u53D6\u5931\u6557"))))]),h=a.v;i.setAttribute("position",new Be(new Float32Array(c,0,h*3),3)),i.setAttribute("nrm",new Be(new Float32Array(c,h*12,h*3),3)),i.setAttribute("uv",new Be(new Float32Array(c,h*24,h*2),2)),i.setIndex(new Be(new Uint32Array(c,h*32,a.i),1)),s=l,l.colorSpace=Re,l.anisotropy=4}let r=n.U={map:{value:s},G:{value:new _e},NV:{value:new Ft},cen:{value:Vo()},toC:{value:Vo(0,0,1)},cz:{value:1},flap:{value:0},bend:{value:new Jt},typ:{value:t==="mw"||t==="fw"?2:t==="tail"?3:1},hairy:{value:lm[t]?1:0},glowy:{value:t==="halo"?1:0},lc:{value:lm[t]?Vo(.07,.05,.16):Vo(.08,.06,.2)},...di,...Ho.C},o=(a,c,l)=>{let h=new vn({vertexShader:iM,fragmentShader:sM,side:a?hn:gn,uniforms:{...r,line:{value:a?1:0},side:{value:c},grow:{value:a?this.flat?.0017:.0016:0},bias:{value:!this.flat&&nu[t]?.085:0}}});h.userData.outlineParameters={visible:!1},h.transparent=!!this.flat;let u=new ln(i,h);u.frustumCulled=!1,u.renderOrder=l,u.visible=!1,this.s.add(u),n.m.push(u)};if(!this.flat)o(1,0,3),o(0,0,3);else if(nu[t]){let a=this.headOrder();o(1,-1,a-.4),o(0,-1,a-.4),o(1,1,a+.4),o(0,1,a+.4)}else o(1,0,-3),o(0,0,-3);n.ok=1})().catch(i=>{throw delete this.it[t],delete jt.acc[t],i}),n.p}toggle(t){if(jt.acc[t])delete jt.acc[t];else{jt.acc[t]=1;for(let n of nM)if(n.includes(t))for(let i of n)i!==t&&delete jt.acc[i];this.load(t).catch(()=>{})}yc()}step(t,n){this.t+=t;let i=Math.max(1,Math.ceil(t/.012)),s=t/i,r=this.sp;for(let o=0;o<i;o++)for(let[a,c,l,h]of[["x",-n.x*.1,11,.32],["y",-n.y*.09,12,.35],["z",-n.z*.07,9,.35]])r["v"+a]+=(l*l*(c-r[a])-2*h*l*r["v"+a])*s,r[a]+=r["v"+a]*s;r.f+=((n.fly?1:0)-r.f)*(1-Math.exp(-t*7))}place(t,n,i){let s=this.t,r=this.sp;for(let[o]of su){let a=this.it[o],c=!!jt.acc[o];if(c&&!a&&this.load(o).catch(()=>{}),!a||!a.ok||(a.m.forEach(m=>m.visible=c&&!!t),!c||!t))continue;let l=a.U,h=nu[o]?t.head:o==="tail"?t.hip:t.back,u=new _e().compose(h.p,h.q,Vo(1,1,1));o==="halo"&&u.multiply(new _e().makeTranslation(0,.405+Math.sin(s*1.8)*.006,-.03)).multiply(new _e().makeRotationFromEuler(new Mi(-.2+Math.sin(s*1.1)*.03,0,.06)));let f=new Ft().setFromMatrix4(u);l.G.value.copy(i?i.clone().multiply(u):u),l.NV.value.copy(n.r).multiply(f),i?(l.toC.value.set(0,0,1),l.cz.value=100/1,l.cen.value.set(0,0,0)):(l.toC.value.copy(n.toC),l.cen.value.copy(t.head.c),l.cz.value=1),o==="mw"&&(l.flap.value=.05*Math.sin(s*1.4)-r.f*(.3+.28*Math.sin(s*15))+r.y*.6),o==="fw"&&(l.flap.value=.1*Math.sin(s*1.6)-r.f*(.25+.42*Math.sin(s*13))+r.y*.8),(o==="mw"||o==="fw")&&l.bend.value.set(r.x*.4,r.y*.5+.008*Math.sin(s*1.6-.8),0,r.x*.8),o==="tail"&&l.bend.value.set(r.x*1.6+.16*Math.sin(s*1.7),.18*Math.sin(s*1.7-1)+.05*Math.sin(s*3.9),r.y*1.2,r.z*1.2)}}};var Je=11,Ki=(e=0,t=0,n=0)=>new F(e,t,n),Yr=(e,t,n)=>(n=Math.min(Math.max((n-e)/(t-e),0),1),n*n*(3-2*n)),bi=[];{let e=n=>{let i=Math.sin(n*127.1+3.7)*43758.5;return i-Math.floor(i)},t=0;for(let n=0;n<13;n++){let i=98+n*13.666666666666666;bi.push([i,.108,.12,.5+.055*e(t)-.1*Math.abs(i-180)/82*.5,.088,t++%4,0])}for(let n=0;n<10;n++){let i=104+n*16.88888888888889;bi.push([i,.086,.112,.56+.05*e(t+9),.078,t++%4,1])}for(let n of[1,-1])bi.push([n*60,.112,.118,.4+.03*e(t),.05,t++%4,2]),bi.push([n*74,.118,.125,.455+.03*e(t),.056,t++%4,2])}var oM="attribute vec4 a; uniform mat4 G; uniform float bias; varying vec2 u; varying vec2 q; void main(){ u=uv; q=a.xy; vec4 w=viewMatrix*G*vec4(position,1.); gl_Position=projectionMatrix*w; float b=bias*(1.-smoothstep(.10,.25,a.x)); if(b>0.){ vec4 z=projectionMatrix*(w-vec4(0.,0.,b,0.)); gl_Position.z=z.z/z.w*gl_Position.w; } }",aM=`precision highp float; varying vec2 u; varying vec2 q; uniform sampler2D map; ${qr}
vec3 g0(float k){ return k<.42?mix(vec3(.040,.030,.115),vec3(.095,.095,.30),k/.42):k<.70?mix(vec3(.095,.095,.30),vec3(.13,.22,.90),(k-.42)/.28):mix(vec3(.13,.22,.90),vec3(.62,.82,1.),(k-.70)/.30); }
vec3 g1(float k){ return k<.35?mix(vec3(.30,.16,.42),vec3(.93,.52,.66),k/.35):mix(vec3(.93,.52,.66),vec3(1.,.80,.86),(k-.35)/.65); }
void main(){ vec4 t=texture2D(map,u); if(t.g<.42) discard; float k=t.r*mix(1.,.70,q.y); vec3 A=hcA.a>.5?rampH(hcA.rgb,k):g0(k), B=hcB.a>.5?rampH(hcB.rgb,k):g1(k); float w=smoothstep(.62,.99,q.x+(t.b-.5)*.24); vec3 c=mix(A,B,w); c=mix(c,vec3(.05,.03,.10),(1.-smoothstep(.02,.10,t.r))*.85); gl_FragColor=vec4(c,1.); }`,Sc=class{constructor(t,n,i,s){this.flat=n,this.on=!1;let r=new $n().load(i);r.colorSpace=Re,r.flipY=!1,r.anisotropy=4,this.n=bi.length,this.P=new Float32Array(this.n*Je*3),this.O=new Float32Array(this.n*Je*3),this.g=[],this.G={value:new _e};for(let o of n?[0,1]:[0]){let a=bi.map((g,p)=>p).filter(g=>!n||bi[g][6]===2==(o===1)),c=a.length*Je*3,l=new _n,h=[],u=[],f=[];a.forEach((g,p)=>{let d=bi[g];for(let E=0;E<Je;E++)for(let x=0;x<3;x++)h.push((d[5]+.02+.96*x/2)/4,.004+.992*E/(Je-1)),u.push(E/(Je-1),d[6]===1?1:0,0,0);for(let E=0;E<Je-1;E++)for(let x=0;x<2;x++){let w=(p*Je+E)*3+x;f.push(w,w+1,w+3,w+1,w+4,w+3)}}),l.setAttribute("position",new Be(new Float32Array(c*3),3)),l.setAttribute("uv",new We(h,2)),l.setAttribute("a",new We(u,4)),l.setIndex(f);let m=new vn({vertexShader:oM,fragmentShader:aM,side:gn,uniforms:{map:{value:r},G:this.G,bias:{value:n?0:.24},...di}});m.userData.outlineParameters={visible:!1},m.transparent=!!n;let _=new ln(l,m);_.frustumCulled=!1,_.renderOrder=n?o?s()-.3:-3.5:4,_.visible=!1,_.castShadow=!1,t.add(_),this.g.push([_,a])}this.q=new Bn,this.e=new Mi}show(t){t&&!this.on&&(this.first=!0),this.on=t,this.g.forEach(n=>n[0].visible=t)}step(t,n,i,s,r,o=0,a=-1e9){if(!this.on)return;let{P:c,O:l}=this,h=Ki(),u=Ki(),f=Ki(),m=s.clone().invert(),_=this.e.setFromQuaternion(this.q.copy(m).multiply(i),"YXZ").y;this.lp&&this.lp.distanceTo(n)>.6&&(this.first=!0),this.lp=n.clone(),this.T=(this.T||0)+t;let g=Ki(1,0,0).applyQuaternion(s),p=Ki(0,1,0).applyQuaternion(s),d=Ki(0,0,1).applyQuaternion(s),E=p.y,x=1/(Je-1),w=this.first,L=w?1:Math.max(1,Math.min(4,Math.ceil(t/.012))),R=Math.min(t,.05)/L,A=[[0,-.155,0,.172,.165,.128],[0,-.36,.012,.158,.22,.14]];this.col&&A.push([0,-.055,.004,.122,.105,.122]);for(let D=0;D<this.n;D++){let Y=bi[D],H=Y[3],T=H*x,P=Y[0]*Math.PI/180;h.set(Math.sin(P)*Y[1],Y[2]-0,Math.cos(P)*Y[1]-.004).applyQuaternion(i).add(n);let O=Y[6]===2,G=this.gd||(this.gd=new Float32Array(Je*3));G[0]=h.x,G[1]=h.y,G[2]=h.z,f.copy(h).sub(n).applyQuaternion(m);let W=f.x,X=f.y,J=f.z,$=h.x,it=h.y,B=h.z,q=X;for(let st=1;st<Je;st++){let nt=st*T,ot=Yr(.03,.26,nt),ht=P+_*(1-.55*ot),mt=Math.sin(ht)*(O?.112:.16-.012*Yr(.25,.5,nt)),bt=O?.15+.012*Yr(.2,.4,nt):Math.cos(ht)*(Y[6]?.128:.146)-.012,I=W+(mt-W)*Math.min(1,.1+.3*ot),Yt=J+(bt-J)*Math.min(1,.1+.3*ot),at=Math.min(Math.hypot(I-W,Yt-J),T*.8),xt=Math.hypot(I-W,Yt-J)||1,ut=(I-W)/xt*at,Zt=(Yt-J)/xt*at,Pt=-Math.sqrt(T*T-at*at);W+=ut,X+=Pt,J+=Zt;let b=g.x*ut+p.x*Pt+d.x*Zt,v=g.y*ut+p.y*Pt+d.y*Zt,N=g.z*ut+p.z*Pt+d.z*Zt,tt=(1-Yr(.2,.95,E))*.9;b*=1-tt,N*=1-tt,v=v*(1-tt)-T*tt;let K=T/(Math.hypot(b,v,N)||1);$+=b*K,it+=v*K,B+=N*K,G[st*3]=$,G[st*3+1]=it,G[st*3+2]=B}let Q=D*Je*3;if(w)for(let st=0;st<Je*3;st++)c[Q+st]=l[Q+st]=G[st];for(let st=0;st<L;st++){c[Q]=h.x,c[Q+1]=h.y,c[Q+2]=h.z;for(let nt=1;nt<Je;nt++){let ot=Q+nt*3,ht=nt*x,mt=20-9*ht,bt=mt*mt*R*R,I=Math.exp(-R*(6.5-1.5*ht)),Yt=o*ht*(.6+.4*Math.sin(this.T*1.7+D*.5+nt*.3))*R*R;for(let at=0;at<3;at++){let xt=c[ot+at],ut=(xt-l[ot+at])*I;l[ot+at]=xt,c[ot+at]=xt+ut+(G[nt*3+at]-xt)*bt}c[ot]+=Yt,c[ot+1]-=1.2*R*R*ht}for(let nt=0;nt<3;nt++)for(let ot=1;ot<Je;ot++){let ht=Q+ot*3,mt=c[ht]-c[ht-3],bt=c[ht+1]-c[ht-2],I=c[ht+2]-c[ht-1],Yt=Math.hypot(mt,bt,I)||1e-6,at=(Yt-T)/Yt,xt=ot===1?0:.5,ut=1-xt;c[ht]-=mt*at*ut,c[ht+1]-=bt*at*ut,c[ht+2]-=I*at*ut,xt&&(c[ht-3]+=mt*at*xt,c[ht-2]+=bt*at*xt,c[ht-1]+=I*at*xt)}for(let nt=this.col?2:3;nt<Je;nt++){let ot=Q+nt*3;u.set(c[ot]-n.x,c[ot+1]-n.y,c[ot+2]-n.z).applyQuaternion(m);let ht=0;for(let[mt,bt,I,Yt,at,xt]of A){let ut=(u.x-mt)/Yt,Zt=(u.y-bt)/at,Pt=(u.z-I)/xt,b=ut*ut+Zt*Zt+Pt*Pt;if(b<1){let v=1/Math.sqrt(b||1e-6),N=1+(v-1)*.6;u.set(mt+ut*N*Yt,bt+Zt*(1+(v-1)*.1)*at,I+Pt*N*xt+(O?1:-1)*.002),ht=1}}ht&&(u.applyQuaternion(s).add(n),c[ot]=u.x,c[ot+1]=u.y,c[ot+2]=u.z),c[ot+1]<a+.012&&(c[ot+1]=a+.012)}}}this.first=!1,r&&this.G.value.copy(r);let Z=Ki(),y=Ki(),S=Ki();for(let[D,Y]of this.g){let H=D.geometry.attributes.position,T=H.array,P=0;for(let O of Y){let G=bi[O],W=G[0]*Math.PI/180,X=O*Je*3;Z.set(Math.cos(W),0,-Math.sin(W)).applyQuaternion(i);let J=W+_*.45;y.copy(g).multiplyScalar(Math.cos(J)).addScaledVector(d,-Math.sin(J)),G[6]===2&&y.copy(g);for(let $=0;$<Je;$++){let it=$*x,B=Yr(.05,.5,it),q=G[4]*.5*(1+.1*Math.sin(it*3)),Q=(Z.x+(y.x-Z.x)*B)*q,st=(Z.y+(y.y-Z.y)*B)*q,nt=(Z.z+(y.z-Z.z)*B)*q,ot=Math.max($-1,0)*3+X,ht=Math.min($+1,Je-1)*3+X;S.set(c[ht]-c[ot],c[ht+1]-c[ot+1],c[ht+2]-c[ot+2]).cross(u.set(Q,st,nt)).normalize().multiplyScalar(-.01);let mt=Math.sin(it*5.2+O*1.9)*.013*Yr(.05,.4,it),bt=X+$*3,I=Q/q*mt,Yt=st/q*mt,at=nt/q*mt;T[P++]=c[bt]-Q+I,T[P++]=c[bt+1]-st+Yt,T[P++]=c[bt+2]-nt+at,T[P++]=c[bt]+S.x+I,T[P++]=c[bt+1]+S.y+Yt,T[P++]=c[bt+2]+S.z+at,T[P++]=c[bt]+Q+I,T[P++]=c[bt+1]+st+Yt,T[P++]=c[bt+2]+nt+at}}H.needsUpdate=!0}}};var sa=typeof self<"u"?self:{};function f0(e){t:{for(var t=["CLOSURE_FLAGS"],n=sa,i=0;i<t.length;i++)if((n=n[t[i]])==null){t=null;break t}t=n}return(e=t&&t[e])!=null&&e}function Qs(){throw Error("Invalid UTF8")}function hm(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var Ec,ru,cM=typeof TextDecoder<"u",lM,hM=typeof TextEncoder<"u";function d0(e){if(hM)e=(lM||=new TextEncoder).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(128>t)i[n++]=t;else{if(2048>t)i[n++]=t>>6|192;else{if(55296<=t&&57343>=t){if(56319>=t&&s<e.length){let r=e.charCodeAt(++s);if(56320<=r&&57343>=r){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}var ta,p0=f0(610401301),uM=f0(188588736),um=sa.navigator;function mu(e){return!!p0&&!!ta&&ta.brands.some((({brand:t})=>t&&t.indexOf(e)!=-1))}function Qn(e){var t;return(t=sa.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(e)!=-1}function bs(){return!!p0&&!!ta&&0<ta.brands.length}function ou(){return bs()?mu("Chromium"):(Qn("Chrome")||Qn("CriOS"))&&!(!bs()&&Qn("Edge"))||Qn("Silk")}function Bu(e){return Bu[" "](e),e}ta=um&&um.userAgentData||null,Bu[" "]=function(){};var fM=!bs()&&(Qn("Trident")||Qn("MSIE"));!Qn("Android")||ou(),ou(),Qn("Safari")&&(ou()||!bs()&&Qn("Coast")||!bs()&&Qn("Opera")||!bs()&&Qn("Edge")||(bs()?mu("Microsoft Edge"):Qn("Edg/"))||bs()&&mu("Opera"));var m0={},Xo=null;function dM(e){var t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,o){function a(m){for(;c<r.length;){var _=r.charAt(c++),g=Xo[_];if(g!=null)return g;if(!/^[\s\xa0]*$/.test(_))throw Error("Unknown base64 encoding at char: "+_)}return m}g0();for(var c=0;;){var l=a(-1),h=a(0),u=a(64),f=a(64);if(f===64&&l===-1)break;o(l<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),f!=64&&o(u<<6&192|f))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function g0(){if(!Xo){Xo={};for(var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"],n=0;5>n;n++){var i=e.concat(t[n].split(""));m0[n]=i;for(var s=0;s<i.length;s++){var r=i[s];Xo[r]===void 0&&(Xo[r]=s)}}}}var _0=typeof Uint8Array<"u",v0=!fM&&typeof btoa=="function";function fm(e){if(!v0){var t;t===void 0&&(t=0),g0(),t=m0[t];var n=Array(Math.floor(e.length/3)),i=t[64]||"";let c=0,l=0;for(;c<e.length-2;c+=3){var s=e[c],r=e[c+1],o=e[c+2],a=t[s>>2];s=t[(3&s)<<4|r>>4],r=t[(15&r)<<2|o>>6],o=t[63&o],n[l++]=a+s+r+o}switch(a=0,o=i,e.length-c){case 2:o=t[(15&(a=e[c+1]))<<2]||i;case 1:e=e[c],n[l]=t[e>>2]+t[(3&e)<<4|a>>4]+o+i}return n.join("")}for(t="",n=0,i=e.length-10240;n<i;)t+=String.fromCharCode.apply(null,e.subarray(n,n+=10240));return t+=String.fromCharCode.apply(null,n?e.subarray(n):e),btoa(t)}var dm=/[-_.]/g,pM={"-":"+",_:"/",".":"="};function mM(e){return pM[e]||""}function x0(e){if(!v0)return dM(e);dm.test(e)&&(e=e.replace(dm,mM)),e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function ra(e){return _0&&e!=null&&e instanceof Uint8Array}var gM;function Zc(){return gM||=new Uint8Array(0)}var jr={},_M;function y0(e){if(e!==jr)throw Error("illegal external caller")}function sr(){return _M||=new es(null,jr)}function ku(e){y0(jr);var t=e.g;return(t=t==null||ra(t)?t:typeof t=="string"?x0(t):null)==null?t:e.g=t}var es=class{constructor(e,t){if(y0(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}h(){let e=ku(this);return e?new Uint8Array(e):Zc()}};function M0(e,t){return Error(`Invalid wire type: ${e} (at position ${t})`)}function zu(){return Error("Failed to read varint, encoding is invalid.")}function b0(e,t){return Error(`Tried to read past the end of the data ${t} > ${e}`)}function Hu(e){if(typeof e=="string")return{buffer:x0(e),P:!1};if(Array.isArray(e))return{buffer:new Uint8Array(e),P:!1};if(e.constructor===Uint8Array)return{buffer:e,P:!1};if(e.constructor===ArrayBuffer)return{buffer:new Uint8Array(e),P:!1};if(e.constructor===es)return{buffer:ku(e)||Zc(),P:!0};if(e instanceof Uint8Array)return{buffer:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),P:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function Vu(){return typeof BigInt=="function"}var vM=typeof Uint8Array.prototype.slice=="function",S0,ve=0,Xe=0;function tr(e){let t=0>e,n=(e=Math.abs(e))>>>0;if(e=Math.floor((e-n)/4294967296),t){let[i,s]=Xu(n,e);e=s,n=i}ve=n>>>0,Xe=e>>>0}function Gu(e){let t=S0||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+e,!0),Xe=0,ve=t.getUint32(0,!0)}function gu(e,t){return 4294967296*t+(e>>>0)}function Wu(e,t){let n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),e=gu(e,t),n?-e:e}function Oc(e,t){if(e>>>=0,2097151>=(t>>>=0))var n=""+(4294967296*t+e);else Vu()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,1e7<=e&&(n+=Math.floor(e/1e7),e%=1e7),1e7<=n&&(t+=Math.floor(n/1e7),n%=1e7),n=t+pm(n)+pm(e));return n}function pm(e){return e=String(e),"0000000".slice(e.length)+e}function E0(){var e=ve,t=Xe;if(2147483648&t)if(Vu())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=Xu(e,t);e="-"+Oc(n,i)}else e=Oc(e,t);return e}function $c(e){if(16>e.length)tr(Number(e));else if(Vu())e=BigInt(e),ve=Number(e&BigInt(4294967295))>>>0,Xe=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");Xe=ve=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));Xe*=1e6,ve=1e6*ve+r,4294967296<=ve&&(Xe+=Math.trunc(ve/4294967296),Xe>>>=0,ve>>>=0)}if(t){let[i,s]=Xu(ve,Xe);ve=i,Xe=s}}}function Xu(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function qu(e,t){let n,i=0,s=0,r=0,o=e.h,a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(32>r&&128&n);for(32<r&&(s|=(127&n)>>4),r=3;32>r&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(er(e,a),128>n)return t(i>>>0,s>>>0);throw zu()}function Yu(e){let t=0,n=e.g,i=n+10,s=e.h;for(;n<i;){let r=s[n++];if(t|=r,(128&r)==0)return er(e,n),!!(127&t)}throw zu()}function Es(e){let t=e.h,n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw zu();return er(e,n),s}function ws(e){return Es(e)>>>0}function _u(e){var t=e.h;let n=e.g,i=t[n],s=t[n+1],r=t[n+2];return t=t[n+3],er(e,e.g+4),(i<<0|s<<8|r<<16|t<<24)>>>0}function vu(e){var t=_u(e);e=2*(t>>31)+1;let n=t>>>23&255;return t&=8388607,n==255?t?NaN:1/0*e:n==0?e*Math.pow(2,-149)*t:e*Math.pow(2,n-150)*(t+Math.pow(2,23))}function xM(e){return Es(e)}function au(e,t,{ca:n=!1}={}){e.ca=n,t&&(t=Hu(t),e.h=t.buffer,e.m=t.P,e.j=0,e.l=e.h.length,e.g=e.j)}function er(e,t){if(e.g=t,t>e.l)throw b0(e.l,t)}function w0(e,t){if(0>t)throw Error(`Tried to read a negative byte length: ${t}`);let n=e.g,i=n+t;if(i>e.l)throw b0(t,e.l-n);return e.g=i,n}function A0(e,t){if(t==0)return sr();var n=w0(e,t);return e.ca&&e.m?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?Zc():vM?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?sr():new es(n,jr)}var mm=[];function T0(e){var t=e.g;if(t.g==t.l)return!1;e.l=e.g.g;var n=ws(e.g);if(t=n>>>3,!(0<=(n&=7)&&5>=n))throw M0(n,e.l);if(1>t)throw Error(`Invalid field number: ${t} (at position ${e.l})`);return e.m=t,e.h=n,!0}function Cc(e){switch(e.h){case 0:e.h!=0?Cc(e):Yu(e.g);break;case 1:er(e=e.g,e.g+8);break;case 2:if(e.h!=2)Cc(e);else{var t=ws(e.g);er(e=e.g,e.g+t)}break;case 5:er(e=e.g,e.g+4);break;case 3:for(t=e.m;;){if(!T0(e))throw Error("Unmatched start-group tag: stream EOF");if(e.h==4){if(e.m!=t)throw Error("Unmatched end-group tag");break}Cc(e)}break;default:throw M0(e.h,e.l)}}function oa(e,t,n){let i=e.g.l,s=ws(e.g),r=e.g.g+s,o=r-i;if(0>=o&&(e.g.l=r,n(t,e,void 0,void 0,void 0),o=r-e.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return e.g.g=r,e.g.l=i,t}function Zu(e){var t=ws(e.g),n=w0(e=e.g,t);if(e=e.h,cM){var i,s=e;(i=ru)||(i=ru=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(Ec===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Ec=!0}catch{Ec=!1}}throw!Ec&&(ru=void 0),a}}else{t=(r=n)+t,n=[];let a,c=null;for(;r<t;){var o=e[r++];128>o?n.push(o):224>o?r>=t?Qs():(a=e[r++],194>o||(192&a)!=128?(r--,Qs()):n.push((31&o)<<6|63&a)):240>o?r>=t-1?Qs():(a=e[r++],(192&a)!=128||o===224&&160>a||o===237&&160<=a||(192&(i=e[r++]))!=128?(r--,Qs()):n.push((15&o)<<12|(63&a)<<6|63&i)):244>=o?r>=t-2?Qs():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,Qs()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):Qs(),8192<=n.length&&(c=hm(c,n),n.length=0)}r=hm(c,n)}return r}function R0(e){let t=ws(e.g);return A0(e.g,t)}function Jc(e,t,n){var i=ws(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var wc=[];function gm(e){return e?/^\d+$/.test(e)?($c(e),new _m(ve,Xe)):null:yM||=new _m(0,0)}var _m=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},yM;function vm(e){return e?/^-?\d+$/.test(e)?($c(e),new xm(ve,Xe)):null:MM||=new xm(0,0)}var xm=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},MM;function Bc(e,t,n){for(;0<n||127<t;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function aa(e,t){for(;127<t;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function jc(e,t){if(0<=t)aa(e,t);else{for(let n=0;9>n;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function ea(e,t){e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Kr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function ni(e,t,n){aa(e.g,8*t+n)}function $u(e,t){return ni(e,t,2),t=e.g.end(),Kr(e,t),t.push(e.h),t}function Ju(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;127<n;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function Kc(e,t,n){ni(e,t,2),aa(e.g,n.length),Kr(e,e.g.end()),Kr(e,n)}function xu(e,t,n,i){n!=null&&(t=$u(e,t),i(n,e),Ju(e,t))}var As=class{constructor(t,n,i,s){this.g=t,this.h=n,this.l=i,this.pa=s}};function Vn(e){return Array.prototype.slice.call(e)}function Qc(e){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?Symbol():e}var Ti=Qc(),ym=Qc("0di"),cu=Qc("2ex"),Mm=Qc("0dg"),ju=Ti?(e,t)=>{e[Ti]|=t}:(e,t)=>{e.g!==void 0?e.g|=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}})},kc=Ti?(e,t)=>{e[Ti]&=~t}:(e,t)=>{e.g!==void 0&&(e.g&=~t)};function un(e,t,n){return n?e|t:e&~t}var Ue=Ti?e=>0|e[Ti]:e=>0|e.g,ae=Ti?e=>e[Ti]:e=>e.g,Ie=Ti?(e,t)=>(e[Ti]=t,e):(e,t)=>(e.g!==void 0?e.g=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}}),e);function oo(e){return ju(e,34),e}function bM(e,t){Ie(t,-14591&(0|e))}function yu(e,t){Ie(t,-14557&(34|e))}function C0(e){return(e=e>>14&1023)===0?536870912:e}var Ku,ca={},P0={};function bm(e){return!(!e||typeof e!="object"||e.Ja!==P0)}function Qu(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&e.constructor===Object}function tf(e,t,n){if(e!=null){if(typeof e=="string")e=e?new es(e,jr):sr();else if(e.constructor!==es)if(ra(e))e=e.length?new es(n?e:new Uint8Array(e),jr):sr();else{if(!t)throw Error();e=void 0}}return e}function zc(e,t,n){if(!Array.isArray(e)||e.length)return!1;let i=Ue(e);return!!(1&i)||!(!t||!(Array.isArray(t)?t.includes(n):t.has(n)))&&(Ie(e,1|i),!0)}var Sm=[];function Li(e){if(2&e)throw Error()}Ie(Sm,55),Ku=Object.freeze(Sm);var Hc=class e{constructor(t,n,i){this.l=0,this.g=t,this.h=n,this.m=i}next(){if(this.l<this.g.length){let t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new e(this.g,this.h,this.m)}},Ss,SM,EM;function L0(e,t){(t=Ss?t[Ss]:void 0)&&(e[Ss]=Vn(t))}function I0(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function U0(){let e=Error();I0(e,"incident"),(function(t){sa.setTimeout((()=>{throw t}),0)})(e)}function Mu(e){return I0(e=Error(e),"warning"),e}function Ls(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function D0(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}Object.freeze(new class{}),Object.freeze(new class{});var wM=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function tl(e){let t=typeof e;return t==="number"?Number.isFinite(e):t==="string"&&wM.test(e)}function ao(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?0|e:void 0}function AM(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?e>>>0:void 0}function Em(e){return e[0]!=="-"&&(20>e.length||e.length===20&&184467>Number(e.substring(0,6)))}function N0(e){return e[0]==="-"?20>e.length||e.length===20&&-922337<Number(e.substring(0,7)):19>e.length||e.length===19&&922337>Number(e.substring(0,6))}function ef(e){return e=Math.trunc(e),Number.isSafeInteger(e)||(tr(e),e=Wu(ve,Xe)),e}function nf(e){var t=Math.trunc(Number(e));return Number.isSafeInteger(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),N0(e)||($c(e),e=E0()),e)}function Vc(e){return e==null?e:tl(e)?typeof e=="number"?ef(e):nf(e):void 0}function la(e){if(typeof e!="string")throw Error();return e}function co(e){if(e!=null&&typeof e!="string")throw Error();return e}function nr(e){return e==null||typeof e=="string"?e:void 0}function sf(e,t,n,i){if(e!=null&&typeof e=="object"&&e.X===ca)return e;if(!Array.isArray(e))return n?2&i?(e=t[ym])?t=e:(oo((e=new t).s),t=t[ym]=e):t=new t:t=void 0,t;let s=n=Ue(e);return s===0&&(s|=32&i),s|=2&i,s!==n&&Ie(e,s),new t(e)}function TM(e,t,n){if(t){var i=!!i;if(!tl(t=e))throw Mu("int64");typeof t=="string"?i=nf(t):i?(i=Math.trunc(t),Number.isSafeInteger(i)?i=String(i):N0(t=String(i))?i=t:(tr(i),i=E0())):i=ef(t)}else i=Vc(e);return typeof(n=(e=i)==null?n?0:void 0:e)=="string"&&(i=+n,Number.isSafeInteger(i))?i:n}var Gc,rf,RM;function Wc(e){switch(typeof e){case"boolean":return rf||=[0,void 0,!0];case"number":return 0<e?void 0:e===0?RM||=[0,void 0]:[-e,void 0];case"string":return[0,e];case"object":return e}}function ir(e,t){return F0(e,t[0],t[1])}function F0(e,t,n){if(e==null&&(e=Gc),Gc=void 0,e==null){var i=96;n?(e=[n],i|=512):e=[],t&&(i=-16760833&i|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(2048&(i=Ue(e)))throw Error("farr");if(64&i)return e;if(i|=64,n&&(i|=512,n!==e[0]))throw Error("mid");t:{let s=(n=e).length;if(s){let r=s-1;if(Qu(n[r])){if(1024<=(t=r-(+!!(512&(i|=256))-1)))throw Error("pvtlmt");i=-16760833&i|(1023&t)<<14;break t}}if(t){if(1024<(t=Math.max(t,s-(+!!(512&i)-1))))throw Error("spvt");i=-16760833&i|(1023&t)<<14}}}return Ie(e,i),e}var CM={},PM=(function(){try{return Bu(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Yo=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}},LM=PM?(Object.setPrototypeOf(Yo.prototype,Map.prototype),Object.defineProperties(Yo.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Yo):class extends Map{constructor(){super()}};function wm(e){return e}function lu(e){if(2&e.N)throw Error("Cannot mutate an immutable Map")}var ei=class extends LM{constructor(e,t,n=wm,i=wm){super();let s=Ue(e);s|=64,Ie(e,s),this.N=s,this.U=t,this.S=n,this.Z=this.U?IM:i;for(let r=0;r<e.length;r++){let o=e[r],a=n(o[0],!1,!0),c=o[1];t?c===void 0&&(c=null):c=i(o[1],!1,!0,void 0,void 0,s),super.set(a,c)}}oa(e=Am){if(this.size!==0)return this.Y(e)}Y(e=Am){let t=[],n=super.entries();for(var i;!(i=n.next()).done;)(i=i.value)[0]=e(i[0]),i[1]=e(i[1]),t.push(i);return t}clear(){lu(this),super.clear()}delete(e){return lu(this),super.delete(this.S(e,!0,!1))}entries(){var e=this.na();return new Hc(e,UM,this)}keys(){return this.Ia()}values(){var e=this.na();return new Hc(e,ei.prototype.get,this)}forEach(e,t){super.forEach(((n,i)=>{e.call(t,this.get(i),i,this)}))}set(e,t){return lu(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.Z(t,!0,!0,this.U,!1,this.N))}Oa(e){let t=this.S(e[0],!1,!0);e=e[1],e=this.U?e===void 0?null:e:this.Z(e,!1,!0,void 0,!1,this.N),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.U;return n?((n=this.Z(t,!1,!0,n,this.ta,this.N))!==t&&super.set(e,n),n):t}}na(){return Array.from(super.keys())}Ia(){return super.keys()}[Symbol.iterator](){return this.entries()}};function IM(e,t,n,i,s,r){return e=sf(e,i,n,r),s&&(e=nl(e)),e}function Am(e){return e}function UM(e){return[e,this.get(e)]}var DM;function Tm(){return DM||=new ei(oo([]),void 0,void 0,void 0,CM)}function of(e,t,n,i,s){if(e!=null){if(Array.isArray(e))e=zc(e,void 0,0)?void 0:s&&2&Ue(e)?e:el(e,t,n,i!==void 0,s);else if(Qu(e)){let r={};for(let o in e)r[o]=of(e[o],t,n,i,s);e=r}else e=t(e,i);return e}}function el(e,t,n,i,s){let r=i||n?Ue(e):0;i=i?!!(32&r):void 0;let o=Vn(e);for(let a=0;a<o.length;a++)o[a]=of(o[a],t,n,i,s);return n&&(L0(o,e),n(r,o)),o}function NM(e){return of(e,af,void 0,void 0,!1)}function af(e){return e.X===ca?e.toJSON():e instanceof ei?e.oa(NM):(function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(zc(t,void 0,0))return}else{if(ra(t))return fm(t);if(t instanceof es){let n=t.g;return n==null?"":typeof n=="string"?n:t.g=fm(n)}if(t instanceof ei)return t.oa()}}return t})(e)}function bu(e,t,n=yu){if(e!=null){if(_0&&e instanceof Uint8Array)return t?e:new Uint8Array(e);if(Array.isArray(e)){var i=Ue(e);return 2&i||(t&&=i===0||!!(32&i)&&!(64&i||!(16&i)),e=t?Ie(e,-12293&(34|i)):el(e,bu,4&i?yu:n,!0,!0)),e}return e.X===ca?(n=e.s,e=2&(i=ae(n))?e:cf(e,n,i,!0)):e instanceof ei&&!(2&e.N)&&(n=oo(e.Y(bu)),e=new ei(n,e.U,e.S,e.Z)),e}}function cf(e,t,n,i){return e=e.constructor,Gc=t=O0(t,n,i),t=new e(t),Gc=void 0,t}function O0(e,t,n){let i=n||2&t?yu:bM,s=!!(32&t);return e=(function(r,o,a){let c=Vn(r);var l=c.length;let h=256&o?c[l-1]:void 0;for(l+=h?-1:0,o=512&o?1:0;o<l;o++)c[o]=a(c[o]);if(h){o=c[o]={};for(let u in h)o[u]=a(h[u])}return L0(c,r),c})(e,t,(r=>bu(r,s,i))),ju(e,32|(n?2:0)),e}function nl(e){let t=e.s,n=ae(t);return 2&n?cf(e,t,n,!1):e}function B0(e,t,n,i){return!(4&t)||n!=null&&(!i&&n===0&&(4096&t||8192&t)&&5>(e.constructor[Mm]=1+(0|e.constructor[Mm]))&&U0(),n!==0&&!(n&t))}function Ts(e,t){return Ii(e=e.s,ae(e),t)}function Rm(e,t,n,i){if(!(0>(t=i+(+!!(512&t)-1))||t>=e.length||t>=n))return e[t]}function Ii(e,t,n,i){if(n===-1)return null;let s=C0(t);if(!(n>=s)){var r=e.length;return i&&256&t&&(i=e[r-1][n])!=null?(Rm(e,t,s,n)&&cu!=null&&(4<=(t=(e=EM??={})[cu]||0)||(e[cu]=t+1,U0())),i):Rm(e,t,s,n)}return 256&t?e[e.length-1][n]:void 0}function de(e,t,n,i){let s=e.s,r=ae(s);return Li(r),xe(s,r,t,n,i),e}function xe(e,t,n,i,s){let r=C0(t);if(n>=r||s){let o=t;if(256&t)s=e[e.length-1];else{if(i==null)return o;s=e[r+(+!!(512&t)-1)]={},o|=256}return s[n]=i,n<r&&(e[n+(+!!(512&t)-1)]=void 0),o!==t&&Ie(e,o),o}return e[n+(+!!(512&t)-1)]=i,256&t&&n in(e=e[e.length-1])&&delete e[n],t}function lo(e,t,n,i,s){var r=2&t;let o=Ii(e,t,n,s);Array.isArray(o)||(o=Ku);let a=!(2&i);i=!(1&i);let c=!!(32&t),l=Ue(o);return l!==0||!c||r||a?1&l||(l|=1,Ie(o,l)):(l|=33,Ie(o,l)),r?(e=!1,2&l||(oo(o),e=!!(4&l)),(i||e)&&Object.freeze(o)):(r=!!(2&l)||!!(2048&l),i&&r?(o=Vn(o),i=1,c&&!a&&(i|=32),Ie(o,i),xe(e,t,n,o,s)):a&&32&l&&!r&&kc(o,32)),o}function Pc(e,t){e=e.s;let n=ae(e),i=Ii(e,n,t),s=Ls(i);return s!=null&&s!==i&&xe(e,n,t,s),s}function k0(e){e=e.s;let t=ae(e),n=Ii(e,t,1),i=tf(n,!0,!!(34&t));return i!=null&&i!==n&&xe(e,t,1,i),i}function $r(e,t,n){let i=e.s,s=ae(i),r=2&s?1:2,o=z0(i,s,t);var a=Ue(o);if(B0(e,a,void 0,!1)){(4&a||Object.isFrozen(o))&&(o=Vn(o),a=rr(a,s),s=xe(i,s,t,o));let c=e=0;for(;e<o.length;e++){let l=n(o[e]);l!=null&&(o[c++]=l)}c<e&&(o.length=c),a=un(a=H0(a,s),20,!0),a=un(a,4096,!1),a=un(a,8192,!1),Ie(o,a),2&a&&Object.freeze(o)}return Zo(a)||(n=a,(a=(e=r===1||r===4&&!!(32&a))?un(a,2,!0):Qr(a,s,!1))!==n&&Ie(o,a),e&&Object.freeze(o)),r===2&&Zo(a)&&(o=Vn(o),a=Qr(a=rr(a,s),s,!1),Ie(o,a),xe(i,s,t,o)),o}function z0(e,t,n){return e=Ii(e,t,n),Array.isArray(e)?e:Ku}function H0(e,t){return e===0&&(e=rr(e,t)),un(e,1,!0)}function Zo(e){return!!(2&e)&&!!(4&e)||!!(2048&e)}function V0(e){e=Vn(e);for(let t=0;t<e.length;t++){let n=e[t]=Vn(e[t]);Array.isArray(n[1])&&(n[1]=oo(n[1]))}return e}function Xc(e,t,n){{let a=e.s,c=ae(a);if(Li(c),n==null)xe(a,c,t);else{var i,s=Ue(n),r=s,o=!!(2&s)||Object.isFrozen(n);if((i=!o)&&(i=!1),B0(e,s))for(s=21,o&&(n=Vn(n),r=0,s=Qr(s=rr(s,c),c,!0)),e=0;e<n.length;e++)n[e]=la(n[e]);i&&(n=Vn(n),r=0,s=Qr(s=rr(s,c),c,!0)),s!==r&&Ie(n,s),xe(a,c,t,n)}}}function Su(e,t,n,i){e=e.s;let s=ae(e);Li(s),xe(e,s,t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function ha(e,t,n,i){let s=ae(e);Li(s),e=lo(e,s,t,2),i=n(i,!!(4&(t=Ue(e)))&&!!(4096&t)),e.push(i)}function FM(e){return e}function hu(e,t){return lf(e=e.s,ae(e),Ag)===t?t:-1}function lf(e,t,n){let i=0;for(let s=0;s<n.length;s++){let r=n[s];Ii(e,t,r)!=null&&(i!==0&&(t=xe(e,t,i)),i=r)}return i}function hf(e,t,n,i){let s=ae(e);Li(s);let r=Ii(e,s,n,i),o;if(r!=null&&r.X===ca)return(t=nl(r))!==r&&xe(e,s,n,t,i),t.s;if(Array.isArray(r)){let a=Ue(r);o=2&a?O0(r,a,!1):r,o=ir(o,t)}else o=ir(void 0,t);return o!==r&&xe(e,s,n,o,i),o}function G0(e,t,n,i){e=e.s;let s=ae(e),r=Ii(e,s,n,i);return(t=sf(r,t,!1,s))!==r&&t!=null&&xe(e,s,n,t,i),t}function te(e,t,n,i=!1){if((t=G0(e,t,n,i))==null)return t;e=e.s;let s=ae(e);if(!(2&s)){let r=nl(t);r!==t&&xe(e,s,n,t=r,i)}return t}function W0(e,t,n,i,s,r){var o=2,a=!!(2&t);o=a?1:o,s=!!s,r&&=!a,a=z0(e,t,i);var c=Ue(a);let l=!!(4&c);if(!l){var h=a,u=t;let f=!!(2&(c=H0(c,t)));f&&(u=un(u,2,!0));let m=!f,_=!0,g=0,p=0;for(;g<h.length;g++){let d=sf(h[g],n,!1,u);if(d instanceof n){if(!f){let E=!!(2&Ue(d.s));m&&=!E,_&&=E}h[p++]=d}}p<g&&(h.length=p),c=un(c,4,!0),c=un(c,16,_),c=un(c,8,m),Ie(h,c),f&&Object.freeze(h)}if(r&&!(8&c||!a.length&&(o===1||o===4&&32&c))){for(Zo(c)&&(a=Vn(a),c=rr(c,t),t=xe(e,t,i,a)),n=a,r=c,h=0;h<n.length;h++)(c=n[h])!==(u=nl(c))&&(n[h]=u);r=un(r,8,!0),r=un(r,16,!n.length),Ie(n,r),c=r}return Zo(c)||(n=c,(c=(r=o===1||o===4&&!!(32&c))?un(c,!a.length||16&c&&(!l||32&c)?2:2048,!0):Qr(c,t,s))!==n&&Ie(a,c),r&&Object.freeze(a)),o===2&&Zo(c)&&(a=Vn(a),c=Qr(c=rr(c,t),t,s),Ie(a,c),xe(e,t,i,a)),a}function is(e,t,n){e=e.s;let i=ae(e);return W0(e,i,t,n,!1,!(2&i))}function Rt(e,t,n,i,s){return i==null&&(i=void 0),de(e,n,i,s)}function $o(e,t,n,i){i==null&&(i=void 0),e=e.s;let s=ae(e);Li(s),(n=lf(e,s,n))&&n!==t&&i!=null&&(s=xe(e,s,n)),xe(e,s,t,i)}function rr(e,t){return e=un(e,2,!!(2&t)),e=un(e,32,!0),un(e,2048,!1)}function Qr(e,t,n){return 32&t&&n||(e=un(e,32,!1)),e}function qc(e,t,n,i){e=e.s;let s=ae(e);Li(s),t=W0(e,s,n,t,!0),n=i??new n,t.push(n),2&Ue(n.s)?kc(t,8):kc(t,16)}function ti(e,t){return ao(Ts(e,t))}function pi(e,t){return e??t}function ke(e,t){return pi(Pc(e,t),0)}function Ri(e,t){return pi(nr(Ts(e,t)),"")}function na(e,t,n){if(n!=null&&typeof n!="boolean")throw e=typeof n,Error(`Expected boolean but got ${e!="object"?e:n?Array.isArray(n)?"array":e:"null"}: ${n}`);de(e,t,n)}function Ci(e,t,n){if(n!=null){if(typeof n!="number"||!Number.isFinite(n))throw Mu("int32");n|=0}de(e,t,n)}function Mt(e,t,n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);de(e,t,n)}function mi(e,t,n){t.g?t.m(e,t.g,t.h,n,!0):t.m(e,t.h,n,!0)}ei.prototype.toJSON=void 0,ei.prototype.Ja=P0;var yt=class{constructor(e,t){this.s=F0(e,t)}toJSON(){return X0(this,el(this.s,af,void 0,void 0,!1),!0)}l(){var e=Hb;return e.g?e.l(this,e.g,e.h,!0):e.l(this,e.h,e.defaultValue,!0)}clone(){let e=this.s;return cf(this,e,ae(e),!1)}P(){return!!(2&Ue(this.s))}};function X0(e,t,n){var i=uM?void 0:e.constructor.B;let s=ae(n?e.s:t);if(!(e=t.length))return t;let r,o;if(Qu(n=t[e-1])){t:{var a=n;let h={},u=!1;for(var c in a){let f=a[c];if(Array.isArray(f)){let m=f;(zc(f,i,+c)||bm(f)&&f.size===0)&&(f=null),f!=m&&(u=!0)}f!=null?h[c]=f:u=!0}if(u){for(var l in h){a=h;break t}a=null}}a!=n&&(r=!0),e--}for(c=+!!(512&s)-1;0<e&&(n=t[l=e-1],l-=c,n==null||zc(n,i,l)||bm(n)&&n.size===0);e--)o=!0;return(r||o)&&(t=Array.prototype.slice.call(t,0,e),a&&t.push(a)),t}function q0(e){return Array.isArray(e)?e[0]instanceof As?e:[YM,e]:[e,void 0]}function ho(e,t){if(Array.isArray(t)){var n=Ue(t);if(4&n)return t;for(var i=0,s=0;i<t.length;i++){let r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),Ie(t,-12289&(5|n)),2&n&&Object.freeze(t),t}}yt.prototype.X=ca,yt.prototype.toString=function(){return X0(this,this.s,!1).toString()};var Cm=Symbol();function uf(e){let t=e[Cm];if(!t){let n=Z0(e),i=df(e),s=i.l;t=s?(r,o)=>s(r,o,i):(r,o)=>{for(;T0(o)&&o.h!=4;){var a=o.m,c=i[a];if(!c){var l=i.ea;l&&(l=l[a])&&(c=i[a]=OM(l))}c&&c(o,r,a)||(a=(c=o).l,Cc(c),c.ia?c=void 0:(l=c.g.g-a,c.g.g=a,c=A0(c.g,l)),a=r,c&&(Ss||=Symbol(),(l=a[Ss])?l.push(c):a[Ss]=[c]))}n===Y0||n===Lc||n.j||(r[SM||=Symbol()]=n)},e[Cm]=t}return t}function OM(e){let t=(e=q0(e))[0].g;if(e=e[1]){let n=uf(e),i=df(e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}var Jo=class{},Y0,Lc,jo=Symbol();function BM(e,t,n){let i=n[1],s;if(i){let r=i[jo];s=r?r.T:Wc(i[0]),e[t]=r??i}s&&s===rf?(e.g||(e.g=new Set)).add(t):n[0]&&(e.h||(e.h=new Set)).add(t)}function Pm(e,t){return[e.l,!t||0<t[0]?void 0:t]}function Z0(e){var t=e[jo];if(t)return t;if(!(t=ff(e,e[jo]=new Jo,Pm,Pm,BM)).ea&&!t.h&&!t.g){let n=!0;for(let i in t)isNaN(i)||(n=!1);n?(Wc(e[0])===rf?Lc?t=Lc:((t=new Jo).T=Wc(!0),t=Lc=t):t=Y0||=new Jo,t=e[jo]=t):t.j=!0}return t}function kM(e,t,n){e[t]=n}function ff(e,t,n,i,s=kM){t.T=Wc(e[0]);let r=0;var o=e[++r];o&&o.constructor===Object&&(t.ea=o,typeof(o=e[++r])=="function"&&(t.l=o,t.m=e[++r],o=e[++r]));let a={};for(;Array.isArray(o)&&typeof o[0]=="number"&&0<o[0];){for(var c=0;c<o.length;c++)a[o[c]]=o;o=e[++r]}for(c=1;o!==void 0;){let u;typeof o=="number"&&(c+=o,o=e[++r]);var l=void 0;if(o instanceof As?u=o:(u=ZM,r--),u.pa){o=e[++r],l=e;var h=r;typeof o=="function"&&(o=o(),l[h]=o),l=o}for(h=c+1,typeof(o=e[++r])=="number"&&0>o&&(h-=o,o=e[++r]);c<h;c++){let f=a[c];s(t,c,l?i(u,l,f):n(u,f))}}return t}var Lm=Symbol();function $0(e){let t=e[Lm];if(!t){let n=il(e);t=(i,s)=>j0(i,s,n),e[Lm]=t}return t}var Eu=Symbol();function zM(e){return e.h}function HM(e,t){let n,i,s=e.h;return(r,o,a)=>s(r,o,a,i||=il(t).T,n||=$0(t))}function il(e){let t=e[Eu];return t||(t=ff(e,e[Eu]={},zM,HM),J0(e),t)}var wu=Symbol();function VM(e,t){let n=e.g;return t?(i,s,r)=>n(i,s,r,t):n}function GM(e,t,n){let i=e.g,s,r;return(o,a,c)=>i(o,a,c,r||=df(t).T,s||=uf(t),n)}function df(e){let t=e[wu];return t||(Z0(e),t=ff(e,e[wu]={},VM,GM),J0(e),t)}function J0(e){wu in e&&jo in e&&Eu in e&&(e.length=0)}function Im(e,t){var n=e[t];if(n)return n;if((n=e.ea)&&(n=n[t])){var i=(n=q0(n))[0].h;if(n=n[1]){let s=$0(n),r=il(n).T;n=(n=e.m)?n(r,s):(o,a,c)=>i(o,a,c,r,s)}else n=i;return e[t]=n}}function j0(e,t,n){for(var i=ae(e),s=+!!(512&i)-1,r=e.length,o=512&i?1:0,a=r+(256&i?-1:0);o<a;o++){let c=e[o];if(c==null)continue;let l=o-s,h=Im(n,l);h&&h(t,c,l)}if(256&i){i=e[r-1];for(let c in i)s=+c,Number.isNaN(s)||(r=i[c])!=null&&(a=Im(n,s))&&a(t,r,s)}if(e=Ss?e[Ss]:void 0)for(Kr(t,t.g.end()),n=0;n<e.length;n++)Kr(t,ku(e[n])||Zc())}function Cn(e,t){return new As(e,t,!1,!1)}function uo(e,t){return new As(e,t,!0,!1)}function sl(e,t){return new As(e,t,!1,!0)}function Pn(e,t,n){xe(e,ae(e),t,n)}var WM=sl((function(e,t,n,i,s){return e.h===2&&(e=oa(e,ir([void 0,void 0],i),s),Li(i=ae(t)),(s=Ii(t,i,n))instanceof ei?(2&s.N)!=0?((s=s.Y()).push(e),xe(t,i,n,s)):s.Oa(e):Array.isArray(s)?(2&Ue(s)&&xe(t,i,n,s=V0(s)),s.push(e)):xe(t,i,n,[e]),!0)}),(function(e,t,n,i,s){if(t instanceof ei)t.forEach(((r,o)=>{xu(e,n,ir([o,r],i),s)}));else if(Array.isArray(t))for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&xu(e,n,ir(o,i),s)}}));function K0(e,t,n){t:if(t!=null){if(tl(t)){if(typeof t=="string"){t=nf(t);break t}if(typeof t=="number"){t=ef(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&vm(t),t!=null&&(ni(e,n,0),typeof t=="number"?(e=e.g,tr(t),Bc(e,ve,Xe)):(n=vm(t),Bc(e.g,n.h,n.g))))}function Q0(e,t,n){(t=ao(t))!=null&&t!=null&&(ni(e,n,0),jc(e.g,t))}function tg(e,t,n){(t=D0(t))!=null&&(ni(e,n,0),e.g.g.push(t?1:0))}function eg(e,t,n){(t=nr(t))!=null&&Kc(e,n,d0(t))}function rl(e,t,n,i,s){xu(e,n,t instanceof yt?t.s:Array.isArray(t)?ir(t,i):void 0,s)}function ng(e,t,n){(t=t==null||typeof t=="string"||ra(t)||t instanceof es?t:void 0)!=null&&Kc(e,n,Hu(t).buffer)}function ig(e,t,n){return(e.h===5||e.h===2)&&(t=lo(t,ae(t),n,2,!1),e.h==2?Jc(e,vu,t):t.push(vu(e.g)),!0)}var qe,ns=Cn((function(e,t,n){if(e.h!==1)return!1;var i=e.g;e=_u(i);let s=_u(i);i=2*(s>>31)+1;let r=s>>>20&2047;return e=4294967296*(1048575&s)+e,Pn(t,n,r==2047?e?NaN:1/0*i:r==0?i*Math.pow(2,-1074)*e:i*Math.pow(2,r-1075)*(e+4503599627370496)),!0}),(function(e,t,n){(t=Ls(t))!=null&&(ni(e,n,1),e=e.g,(n=S0||=new DataView(new ArrayBuffer(8))).setFloat64(0,+t,!0),ve=n.getUint32(0,!0),Xe=n.getUint32(4,!0),ea(e,ve),ea(e,Xe))})),Ke=Cn((function(e,t,n){return e.h===5&&(Pn(t,n,vu(e.g)),!0)}),(function(e,t,n){(t=Ls(t))!=null&&(ni(e,n,5),e=e.g,Gu(t),ea(e,ve))})),XM=uo(ig,(function(e,t,n){if((t=ho(Ls,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ni(i,s,5),i=i.g,Gu(r),ea(i,ve))}})),pf=uo(ig,(function(e,t,n){if((t=ho(Ls,t))!=null&&t.length){ni(e,n,2),aa(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Gu(t[i]),ea(n,ve)}})),Rs=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,qu(e.g,Wu)),!0)}),K0),uu=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,(e=qu(e.g,Wu))===0?void 0:e),!0)}),K0),qM=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,qu(e.g,gu)),!0)}),(function(e,t,n){t:if(t!=null){if(tl(t)){if(typeof t=="string"){var i=Math.trunc(Number(t));Number.isSafeInteger(i)&&0<=i?t=String(i):((i=t.indexOf("."))!==-1&&(t=t.substring(0,i)),Em(t)||($c(t),t=Oc(ve,Xe)));break t}if(typeof t=="number"){t=0<=(t=Math.trunc(t))&&Number.isSafeInteger(t)?t:(function(s){if(0>s){tr(s);let r=Oc(ve,Xe);return s=Number(r),Number.isSafeInteger(s)?s:r}return Em(String(s))?s:(tr(s),gu(ve,Xe))})(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&gm(t),t!=null&&(ni(e,n,0),typeof t=="number"?(e=e.g,tr(t),Bc(e,ve,Xe)):(n=gm(t),Bc(e.g,n.h,n.g))))})),De=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,Es(e.g)),!0)}),Q0),ol=uo((function(e,t,n){return(e.h===0||e.h===2)&&(t=lo(t,ae(t),n,2,!1),e.h==2?Jc(e,Es,t):t.push(Es(e.g)),!0)}),(function(e,t,n){if((t=ho(ao,t))!=null&&t.length){n=$u(e,n);for(let i=0;i<t.length;i++)jc(e.g,t[i]);Ju(e,n)}})),to=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,(e=Es(e.g))===0?void 0:e),!0)}),Q0),ze=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,Yu(e.g)),!0)}),tg),Ko=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,(e=Yu(e.g))===!1?void 0:e),!0)}),tg),fn=uo((function(e,t,n){return e.h===2&&(ha(t,n,FM,e=Zu(e)),!0)}),(function(e,t,n){if((t=ho(nr,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&Kc(i,s,d0(r))}})),Cs=Cn((function(e,t,n){return e.h===2&&(Pn(t,n,(e=Zu(e))===""?void 0:e),!0)}),eg),ue=Cn((function(e,t,n){return e.h===2&&(Pn(t,n,Zu(e)),!0)}),eg),YM=sl((function(e,t,n,i,s){return e.h===2&&(oa(e,hf(t,i,n,!0),s),!0)}),rl),ZM=sl((function(e,t,n,i,s){return e.h===2&&(oa(e,hf(t,i,n),s),!0)}),rl);qe=new As((function(e,t,n,i,s){if(e.h!==2)return!1;i=ir(void 0,i);let r=ae(t);Li(r);let o=lo(t,r,n,3);return r=ae(t),4&Ue(o)&&(o=Vn(o),Ie(o,-2079&(1|Ue(o))),xe(t,r,n,o)),o.push(i),oa(e,i,s),!0}),(function(e,t,n,i,s){if(Array.isArray(t))for(let r=0;r<t.length;r++)rl(e,t[r],n,i,s)}),!0,!0);var fe=sl((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=ae(t);return Li(o),(r=lf(t,o,r))&&n!==r&&xe(t,o,r),oa(e,t=hf(t,i,n),s),!0}),rl),sg=Cn((function(e,t,n){return e.h===2&&(Pn(t,n,R0(e)),!0)}),ng),$M=uo((function(e,t,n){return(e.h===0||e.h===2)&&(t=lo(t,ae(t),n,2,!1),e.h==2?Jc(e,ws,t):t.push(ws(e.g)),!0)}),(function(e,t,n){if((t=ho(AM,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ni(i,s,0),aa(i.g,r))}})),Pi=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,Es(e.g)),!0)}),(function(e,t,n){(t=ao(t))!=null&&(t=parseInt(t,10),ni(e,n,0),jc(e.g,t))})),JM=uo((function(e,t,n){return(e.h===0||e.h===2)&&(t=lo(t,ae(t),n,2,!1),e.h==2?Jc(e,xM,t):t.push(Es(e.g)),!0)}),(function(e,t,n){if((t=ho(ao,t))!=null&&t.length){n=$u(e,n);for(let i=0;i<t.length;i++)jc(e.g,t[i]);Ju(e,n)}})),Au=class{constructor(t,n){this.h=t,this.g=n,this.l=te,this.m=Rt,this.defaultValue=void 0}};function gi(e,t){return new Au(e,t)}function Is(e,t){return(n,i)=>{if(wc.length){let r=wc.pop();r.o(i),au(r.g,n,i),n=r}else n=new class{constructor(r,o){if(mm.length){let a=mm.pop();au(a,r,o),r=a}else r=new class{constructor(a,c){this.h=null,this.m=!1,this.g=this.l=this.j=0,au(this,a,c)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ca=!1}}(r,o);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({ia:r=!1}={}){this.ia=r}}(n,i);try{let r=new e,o=r.s;uf(t)(o,n);var s=r}finally{n.g.clear(),n.m=-1,n.h=-1,100>wc.length&&wc.push(n)}return s}}function al(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};j0(this.s,t,il(e)),Kr(t,t.g.end());let n=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var Um=class extends yt{constructor(e){super(e)}},rg=[0,Cs,Cn((function(e,t,n){return e.h===2&&(Pn(t,n,(e=R0(e))===sr()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof yt){let i=t.Qa;return void(i&&(t=i(t),t!=null&&Kc(e,n,Hu(t).buffer)))}if(Array.isArray(t))return}ng(e,t,n)}))],jM=[0,ue],og=[0,De,Pi,ze,-1,ol,Pi,-1],KM=[0,ze,-1],ag=class extends yt{constructor(){super()}};ag.B=[6];var cg=[0,ze,ue,ze,Pi,-1,JM,ue,-1,KM,Pi],lg=[0,ue,-2],Dm=class extends yt{constructor(){super()}},hg=[0],ug=[0,De,ze,-4],Gn=class extends yt{constructor(e){super(e,2)}},we={},QM=[-2,we,ze];we[336783863]=[0,ue,ze,-1,De,[0,[1,2,3,4,5,6],fe,hg,fe,cg,fe,lg,fe,ug,fe,og,fe,[0,ue]],jM,ze,[0,[1,3],[2,4],fe,[0,ol],-1,fe,[0,fn],-1,qe,[0,ue,-1]],ue];var tb=[0,Cs,Ko],fg=[0,uu,-1,Ko,-3,uu,ol,Cs,to,uu,-1,Ko,to,Ko,-2,Cs],ua=[-1,{}],dg=[0,ue,1,ua],pg=[0,ue,fn,ua];function Wn(e,t){Su(e,2,co(t),"")}function pe(e,t){ha(e.s,3,la,t)}function $t(e,t){ha(e.s,4,la,t)}var dn=class extends yt{constructor(e){super(e,500)}o(e){return Rt(this,0,7,e)}};dn.B=[3,4,5,6,8,13,17,1005];var eb=[-500,Cs,-1,fn,-3,QM,qe,rg,to,-1,dg,pg,qe,tb,Cs,fg,to,fn,987,fn],nb=[0,Cs,-1,ua],ib=[-500,ue,-1,[-1,{}],998,ue],sb=[-500,ue,fn,-1,[-2,{},ze],997,fn,-1],rb=[-500,ue,fn,ua,998,fn];function Xn(e,t){qc(e,1,dn,t)}function ye(e,t){ha(e.s,10,la,t)}function ee(e,t){ha(e.s,15,la,t)}var bn=class extends yt{constructor(e){super(e,500)}o(e){return Rt(this,0,1001,e)}};bn.B=[1,6,7,9,10,15,16,17,14,1002];var mg=[-500,qe,eb,4,qe,ib,qe,sb,to,qe,rb,fn,to,dg,pg,qe,nb,fn,-2,fg,Cs,-1,Ko,979,ua,qe,rg],ob=Is(bn,mg);bn.prototype.g=al(mg);var ab=[0,qe,[0,De,-2]],cb=class extends yt{constructor(e){super(e)}},lb=[0,De,Ke,ue,-1],mf=class extends yt{constructor(e){super(e)}g(){return is(this,cb,1)}};mf.B=[1];var gg=[0,qe,lb],cl=Is(mf,gg),hb=[0,De,Ke],ub=[0,De,-1,ab],fb=class extends yt{constructor(e){super(e)}},db=[0,De,-3],pb=[0,Ke,-3],mb=class extends yt{constructor(e){super(e)}},gb=[0,Ke,-1,ue,Ke],Ic=class extends yt{constructor(e){super(e)}h(){return te(this,fb,2)}g(){return is(this,mb,5)}};Ic.B=[5];var _b=[0,Pi,db,pb,ub,qe,gb],_g=class extends yt{constructor(e){super(e)}};_g.B=[1,2,3,8,9];var vg=Is(_g,[0,fn,ol,pf,_b,ue,-1,Rs,qe,hb,fn,Rs]),xg=class extends yt{constructor(e){super(e)}},vb=[0,Ke,-4],yg=class extends yt{constructor(e){super(e)}};yg.B=[1];var Jr=Is(yg,[0,qe,vb]),Mg=class extends yt{constructor(e){super(e)}},xb=[0,Ke,-4],bg=class extends yt{constructor(e){super(e)}};bg.B=[1];var fa=Is(bg,[0,qe,xb]),Sg=class extends yt{constructor(e){super(e)}};Sg.B=[3];var yb=[0,De,-1,pf,Pi],Eg=class extends yt{constructor(){super()}};Eg.prototype.g=al([0,Ke,-4,Rs]);var Mb=class extends yt{constructor(e){super(e)}},bb=[0,1,De,ue,gg],wg=class extends yt{constructor(e){super(e)}};wg.B=[1];var Sb=Is(wg,[0,qe,bb,Rs]),Tu=class extends yt{constructor(e){super(e)}};Tu.B=[1];var Eb=class extends yt{constructor(e){super(e)}qa(){let e=k0(this);return e??sr()}},wb=class extends yt{constructor(e){super(e)}},Ag=[1,2],Ab=[0,Ag,fe,[0,pf],fe,[0,sg],De,ue],Tg=class extends yt{constructor(e){super(e)}};Tg.B=[1];var Tb=Is(Tg,[0,qe,Ab,Rs]),ll=class extends yt{constructor(e){super(e)}};ll.B=[4,5];var Rg=[0,ue,De,Ke,fn,-1],Nm=class extends yt{constructor(e){super(e)}},Rb=[0,ze,-1],Fm=class extends yt{constructor(e){super(e)}},Uc=[1,2,3,4,5],Yc=class extends yt{constructor(e){super(e)}g(){return k0(this)!=null}h(){return nr(Ts(this,2))!=null}},Cg=[0,sg,ue,[0,De,Rs,-1],[0,qM,Rs]],Ae=class extends yt{constructor(e){super(e)}g(){return D0(Ts(this,2))??!1}},He=[0,Cg,ze,[0,Uc,fe,ug,fe,cg,fe,og,fe,hg,fe,lg],Pi],hl=class extends yt{constructor(e){super(e)}},gf=[0,He,Ke,-1,De],Cb=gi(502141897,hl);we[502141897]=gf;var Pg=[0,Cg];we[512499200]=Pg;var Lg=[0,Pg];we[515723506]=Lg;var Pb=Is(class extends yt{constructor(e){super(e)}},[0,[0,Pi,-1,XM,$M],yb]),Ig=[0,He];we[508981768]=Ig;var Ug=class extends yt{constructor(e){super(e)}},_f=[0,He,Ke,Ig,ze],Dg=class extends yt{constructor(e){super(e)}},Ng=[0,He,gf,_f,Ke,Lg];we[508968149]=_f;var Lb=gi(508968150,Dg);we[508968150]=Ng;var Fg=class extends yt{constructor(e){super(e)}},Ib=gi(513916220,Fg);we[513916220]=[0,He,Ng,De];var Zr=class extends yt{constructor(e){super(e)}h(){return te(this,ll,2)}g(){de(this,2)}},Og=[0,He,Rg];we[478825465]=Og;var Bg=[0,He];we[478825422]=Bg;var Ub=class extends yt{constructor(e){super(e)}},kg=[0,He,Bg,Og,-1],zg=class extends yt{constructor(e){super(e)}},Hg=[0,He,Ke,De],vf=class extends yt{constructor(e){super(e)}},xf=[0,He,Ke],yf=class extends yt{constructor(e){super(e)}},Vg=[0,He,Hg,xf,Ke],Gg=class extends yt{constructor(e){super(e)}},Db=[0,He,Vg,kg];we[463370452]=kg,we[464864288]=Hg,we[474472470]=xf;var Nb=gi(462713202,yf);we[462713202]=Vg;var Fb=gi(479097054,Gg);we[479097054]=Db;var Ob=class extends yt{constructor(e){super(e)}},Bb=[0,He],Wg=class extends yt{constructor(e){super(e)}},Mf=[0,He,Ke,-1,De];we[514774813]=Mf;var Xg=class extends yt{constructor(e){super(e)}},bf=[0,He,Ke,ze];we[518928384]=bf;var qg=class extends yt{constructor(){super()}};qg.prototype.g=al([0,He,xf,Bb,gf,_f,Mf,bf]);var Yg=class extends yt{constructor(e){super(e)}},kb=gi(456383383,Yg);we[456383383]=[0,He,Rg];var Zg=class extends yt{constructor(e){super(e)}},zb=gi(476348187,Zg);we[476348187]=[0,He,Rb];var $g=class extends yt{constructor(e){super(e)}},Jg=[0,Pi,-1],Ru=class extends yt{constructor(e){super(e)}};Ru.B=[3];var Hb=gi(458105876,class extends yt{constructor(e){super(e)}g(){var e=this.s;let t=ae(e);var n=2&t;return e=(function(i,s,r){var o=Ru;let a=2&s,c=!1;if(r==null){if(a)return Tm();r=[]}else if(r.constructor===ei){if((2&r.N)==0||a)return r;r=r.Y()}else Array.isArray(r)?c=!!(2&Ue(r)):r=[];if(a){if(!r.length)return Tm();c||(c=!0,oo(r))}else c&&(c=!1,r=V0(r));return c||(64&Ue(r)?kc(r,32):32&s&&ju(r,32)),xe(i,s,2,o=new ei(r,o,TM,void 0),!1),o})(e,t,Ii(e,t,2)),e==null||!n&&Ru&&(e.ta=!0),n=e}});we[458105876]=[0,Jg,WM,[!0,Rs,[0,ue,-1,fn]]];var Sf=class extends yt{constructor(e){super(e)}},jg=gi(458105758,Sf);we[458105758]=[0,He,ue,Jg];var Ef=class extends yt{constructor(e){super(e)}};Ef.B=[5,6];var Vb=gi(443442058,Ef);we[443442058]=[0,He,ue,De,Ke,fn,-1];var Kg=class extends yt{constructor(e){super(e)}},Gb=gi(516587230,Kg);function Cu(e,t){return t=t?t.clone():new ll,e.displayNamesLocale!==void 0?de(t,1,co(e.displayNamesLocale)):e.displayNamesLocale===void 0&&de(t,1),e.maxResults!==void 0?Ci(t,2,e.maxResults):"maxResults"in e&&de(t,2),e.scoreThreshold!==void 0?Mt(t,3,e.scoreThreshold):"scoreThreshold"in e&&de(t,3),e.categoryAllowlist!==void 0?Xc(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&de(t,4),e.categoryDenylist!==void 0?Xc(t,5,e.categoryDenylist):"categoryDenylist"in e&&de(t,5),t}function wf(e,t=-1,n=""){return{categories:e.map((i=>({index:pi(ti(i,1),0)??-1,score:ke(i,2)??0,categoryName:Ri(i,3)??"",displayName:Ri(i,4)??""}))),headIndex:t,headName:n}}function Qg(e){var t=$r(e,3,Ls),n=$r(e,2,ao),i=$r(e,1,nr),s=$r(e,9,nr);let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=te(e,Ic,4)?.h())&&(r.boundingBox={originX:ti(t,1)??0,originY:ti(t,2)??0,width:ti(t,3)??0,height:ti(t,4)??0,angle:0}),te(e,Ic,4)?.g().length)for(let o of te(e,Ic,4).g())r.keypoints.push({x:Pc(o,1)??0,y:Pc(o,2)??0,score:Pc(o,4)??0,label:nr(Ts(o,3))??""});return r}function ul(e){let t=[];for(let n of is(e,Mg,1))t.push({x:ke(n,1)??0,y:ke(n,2)??0,z:ke(n,3)??0,visibility:ke(n,4)??0});return t}function Qo(e){let t=[];for(let n of is(e,xg,1))t.push({x:ke(n,1)??0,y:ke(n,2)??0,z:ke(n,3)??0,visibility:ke(n,4)??0});return t}function Om(e){return Array.from(e,(t=>127<t?t-256:t))}function Bm(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(0>=i||0>=s)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}var Ac;we[516587230]=[0,He,Mf,bf,Ke];var Wb=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function t1(){if(Ac===void 0)try{await WebAssembly.instantiate(Wb),Ac=!0}catch{Ac=!1}return Ac}async function Go(e,t=""){let n=await t1()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var Ms=class{};function e1(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&1<=e.length&&17<=Number(e[1])))}async function km(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}importScripts(e.toString())}function n1(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Et(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function zm(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=n1(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function Hm(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.i._free(s);e.i._free(t)}function Si(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function ys(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}Ms.forVisionTasks=function(e){return Go("vision",e)},Ms.forTextTasks=function(e){return Go("text",e)},Ms.forGenAiExperimentalTasks=function(e){return Go("genai_experimental",e)},Ms.forGenAiTasks=function(e){return Go("genai",e)},Ms.forAudioTasks=function(e){return Go("audio",e)},Ms.isSimdSupported=function(){return t1()};async function Xb(e,t,n,i){return e=await(async(s,r,o,a,c)=>{if(r&&await km(r),!self.ModuleFactory||o&&(await km(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function fu(e,t){let n=te(e.baseOptions,Yc,1)||new Yc;typeof t=="string"?(de(n,2,co(t)),de(n,1)):t instanceof Uint8Array&&(de(n,1,tf(t,!1,!1)),de(n,2)),Rt(e.baseOptions,0,1,n)}function Vm(e){try{let t=e.K.length;if(t===1)throw Error(e.K[0].message);if(1<t)throw Error("Encountered multiple errors: "+e.K.map((n=>n.message)).join(", "))}finally{e.K=[]}}function gt(e,t){e.J=Math.max(e.J,t)}function fl(e,t){e.C=new dn,Wn(e.C,"PassThroughCalculator"),pe(e.C,"free_memory"),$t(e.C,"free_memory_unused_out"),ye(t,"free_memory"),Xn(t,e.C)}function eo(e,t){pe(e.C,t),$t(e.C,t+"_unused_out")}function dl(e){e.g.addBoolToStream(!0,"free_memory",e.J)}var Dc=class{constructor(e){this.g=e,this.K=[],this.J=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(te(this.baseOptions,Yc,1)?.g()||te(this.baseOptions,Yc,1)?.h()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=te(i.baseOptions,Fm,3);if(!r){var o=r=new Fm,a=new Dm;$o(o,4,Uc,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new ag,$o(s,2,Uc,o)):(s=r,o=new Dm,$o(s,4,Uc,o))),Rt(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),fu(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)fu(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{fu(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}fa(){let e;if(this.g.fa((t=>{e=ob(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.K.push(Error(i))})),this.g.Ma(),this.g.setGraph(e,t),this.C=void 0,Vm(this)}finishProcessing(){this.g.finishProcessing(),Vm(this)}close(){this.C=void 0,this.g.closeGraph()}};function Mn(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}Dc.prototype.close=Dc.prototype.close,(function(e,t){e=e.split(".");var n,i=sa;for((e[0]in i)||i.execScript===void 0||i.execScript("var "+e[0]);e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t})("TaskRunner",Dc);var Pu=class{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function Gm(e,t,n){let i=e.g;if(n=Mn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Wm(e,t){let n=e.g,i=Mn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=Mn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.K),n.vertexAttribPointer(e.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=Mn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.J),n.vertexAttribPointer(e.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Pu(n,i,s,r)}function Af(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function da(e,t,n,i){return Af(e,t),e.h||(e.m(),e.D()),n?(e.v||(e.v=Wm(e,!0)),n=e.v):(e.A||(e.A=Wm(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function Ps(e,t,n){return Af(e,t),e=Mn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function pl(e,t,n){Af(e,t),e.u||(e.u=Mn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.u),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function Tf(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var fo=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=Mn(e.createProgram(),"Failed to create WebGL program"),this.ba=Gm(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.aa=Gm(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.K=e.getAttribLocation(this.h,"aVertex"),this.J=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.ba),e.deleteShader(this.aa)}this.u&&this.g.deleteFramebuffer(this.u),this.A&&this.A.close(),this.v&&this.v.close()}},qb=class extends fo{H(){return`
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
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.C=Ps(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=Ps(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.M=Mn(e.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.V=Mn(e.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.L=Mn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.L,0),e.uniform1i(this.M,1),e.uniform1i(this.V,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},Yb=class extends fo{H(){return`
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
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=Ps(this,e),e.activeTexture(e.TEXTURE2),this.C=Ps(this,e)}m(){super.m();let e=this.g;this.L=Mn(e.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.M=Mn(e.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=Mn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.I,0),e.uniform1i(this.L,1),e.uniform1i(this.M,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};function ts(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Lu(e){var t=ts(e,1);if(!t){if(t=ts(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);let i=no(e);var n=Rf(e);if(pl(n,i,i1(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function i1(e){let t=ts(e,2);if(!t){let n=no(e);t=r1(e);let i=Lu(e),s=s1(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),Iu(e)}return t}function no(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Mn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function s1(e){if(e=no(e),!Tc)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Tc=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Tc=e.R16F}return Tc}function Rf(e){return e.l||(e.l=new fo),e.l}function r1(e){let t=no(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=ts(e,2);return n||(n=Ps(Rf(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Iu(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Tc,je=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Xm===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ha(){return!!ts(this,0)}la(){return!!ts(this,1)}R(){return!!ts(this,2)}ka(){return(t=ts(e=this,0))||(t=Lu(e),t=new Uint8Array(t.map((n=>255*n))),e.g.push(t)),t;var e,t}ja(){return Lu(this)}O(){return i1(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=no(this),s=Rf(this);i.activeTexture(i.TEXTURE1),n=Ps(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=s1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),pl(s,i,n),da(s,i,!1,(()=>{r1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Iu(this)})),Tf(s),Iu(this)}}e.push(n)}return new je(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&no(this).deleteTexture(ts(this,2)),Xm=-1}};je.prototype.close=je.prototype.close,je.prototype.clone=je.prototype.clone,je.prototype.getAsWebGLTexture=je.prototype.O,je.prototype.getAsFloat32Array=je.prototype.ja,je.prototype.getAsUint8Array=je.prototype.ka,je.prototype.hasWebGLTexture=je.prototype.R,je.prototype.hasFloat32Array=je.prototype.la,je.prototype.hasUint8Array=je.prototype.Ha;var Xm=250,Zb={color:"white",lineWidth:4,radius:6};function du(e){return{...Zb,fillColor:(e=e||{}).color,...e}}function Qi(e,t){return e instanceof Function?e(t):e}function qm(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function Wo(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function ia(e){if(!e.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.j}function Ym(e,t,n){if(t.R())n(t.O());else{let i=t.la()?t.ja():t.ka();e.m=e.m??new fo;let s=ia(e);n((e=new je([i],t.m,!1,s.canvas,e.m,t.width,t.height)).O()),e.close()}}function Zm(e,t,n,i){let s=(function(a){return a.g||(a.g=new qb),a.g})(e),r=ia(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;da(s,r,!0,(()=>{(function(c,l,h,u){let f=c.g;if(f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D,l),f.activeTexture(f.TEXTURE1),f.bindTexture(f.TEXTURE_2D,c.C),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,f.RGBA,f.UNSIGNED_BYTE,h),c.I&&(function(m,_){if(m!==_)return!1;m=m.entries(),_=_.entries();for(let[p,d]of m){m=p;let E=d;var g=_.next();if(g.done)return!1;let[x,w]=g.value;if(g=w,m!==x||E[0]!==g[0]||E[1]!==g[1]||E[2]!==g[2]||E[3]!==g[3])return!1}return!!_.next().done})(c.I,u))f.activeTexture(f.TEXTURE2),f.bindTexture(f.TEXTURE_2D,c.j);else{c.I=u;let m=Array(1024).fill(0);u.forEach(((_,g)=>{if(_.length!==4)throw Error(`Color at index ${g} is not a four-channel value.`);m[4*g]=_[0],m[4*g+1]=_[1],m[4*g+2]=_[2],m[4*g+3]=_[3]})),f.activeTexture(f.TEXTURE2),f.bindTexture(f.TEXTURE_2D,c.j),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,256,1,0,f.RGBA,f.UNSIGNED_BYTE,new Uint8Array(m))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function $m(e,t,n,i){let s=ia(e),r=(function(c){return c.h||(c.h=new Yb),c.h})(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;da(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,t),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}var An=class{constructor(e,t){e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}Aa(e,t){if(e){var n=Wo(this);t=du(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=Qi(t.fillColor,{index:s,from:r}),n.strokeStyle=Qi(t.color,{index:s,from:r}),n.lineWidth=Qi(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,Qi(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}za(e,t,n){if(e&&t){var i=Wo(this);n=du(n),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=e[o.start];let a=e[o.end];t&&a&&(i.strokeStyle=Qi(n.color,{index:r,from:t,to:a}),i.lineWidth=Qi(n.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}wa(e,t){let n=Wo(this);t=du(t),n.save(),n.beginPath(),n.lineWidth=Qi(t.lineWidth,{}),n.strokeStyle=Qi(t.color,{}),n.fillStyle=Qi(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}xa(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,o){let a=ia(i);Ym(i,s,(c=>{Zm(i,c,r,o),(c=Wo(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,n,t):Zm(this,e.O(),n,t)}ya(e,t,n){this.l?(function(i,s,r,o){let a=ia(i);Ym(i,s,(c=>{$m(i,c,r,o),(c=Wo(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,t,n):$m(this,e.O(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function Ai(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function o1(e){var t=Ai(e,0);if(!t){t=io(e);let n=ml(e),i=new Uint8Array(e.width*e.height*4);pl(n,t,Nc(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),Tf(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function Nc(e){let t=Ai(e,2);if(!t){let n=io(e);t=Fc(e);let i=Ai(e,1)||o1(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),qo(e)}return t}function io(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when iniitializing the image.");return e.h||(e.h=Mn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function ml(e){return e.l||(e.l=new fo),e.l}function Fc(e){let t=io(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Ai(e,2);return n||(n=Ps(ml(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function qo(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function Jm(e){let t=io(e);return da(ml(e),t,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}An.prototype.close=An.prototype.close,An.prototype.drawConfidenceMask=An.prototype.ya,An.prototype.drawCategoryMask=An.prototype.xa,An.prototype.drawBoundingBox=An.prototype.wa,An.prototype.drawConnectors=An.prototype.za,An.prototype.drawLandmarks=An.prototype.Aa,An.lerp=function(e,t,n,i,s){return qm(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},An.clamp=qm;var nn=class{constructor(e,t,n,i,s,r,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--jm===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ga(){return!!Ai(this,0)}ma(){return!!Ai(this,1)}R(){return!!Ai(this,2)}Ea(){return o1(this)}Da(){var e=Ai(this,1);return e||(Nc(this),Fc(this),e=Jm(this),qo(this),this.g.push(e),this.j=!0),e}O(){return Nc(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=io(this),s=ml(this);i.activeTexture(i.TEXTURE1),n=Ps(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),pl(s,i,n),da(s,i,!1,(()=>{Fc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),qo(this)})),Tf(s),qo(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Nc(this),Fc(this),n=Jm(this),qo(this)}e.push(n)}return new nn(e,this.ma(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Ai(this,1).close(),this.m&&io(this).deleteTexture(Ai(this,2)),jm=-1}};nn.prototype.close=nn.prototype.close,nn.prototype.clone=nn.prototype.clone,nn.prototype.getAsWebGLTexture=nn.prototype.O,nn.prototype.getAsImageBitmap=nn.prototype.Da,nn.prototype.getAsImageData=nn.prototype.Ea,nn.prototype.hasWebGLTexture=nn.prototype.R,nn.prototype.hasImageBitmap=nn.prototype.ma,nn.prototype.hasImageData=nn.prototype.Ga;var jm=250;function _i(...e){return e.map((([t,n])=>({start:t,end:n})))}var $b=(function(e){return class extends e{Ma(){this.i._registerModelResourcesGraphService()}}})((Km=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:e1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Et(this,i||"input_audio",(r=>{Et(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}fa(e){Si(this,"__graph_config__",(t=>{e(t)})),Et(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){let r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),Et(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){Et(this,t,(i=>{let[s,r]=zm(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){Et(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Et(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Et(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Et(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Et(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Et(this,t,(i=>{Et(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){Et(this,t,(i=>{Hm(this,Object.keys(e),(s=>{Hm(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Et(this,n,(s=>{Et(this,t,(r=>{let o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Et(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Et(this,t,(i=>{let s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){Et(this,t,(i=>{let s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){Et(this,t,(i=>{let s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){Et(this,t,(i=>{let s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){Et(this,t,(i=>{let s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){Et(this,t,(i=>{let s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)Et(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){Et(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Et(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Et(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Et(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Et(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Et(this,t,(n=>{Et(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Et(this,n,(i=>{Et(this,t,(s=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){Et(this,t,(n=>{let i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Et(this,t,(n=>{let i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Et(this,t,(n=>{let i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Et(this,t,(n=>{let i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Et(this,t,(n=>{let i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Et(this,t,(n=>{let i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)Et(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Si(this,e,t),Et(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){ys(this,e,t),Et(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Si(this,e,t),Et(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){ys(this,e,t),Et(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Si(this,e,t),Et(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){ys(this,e,t),Et(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Si(this,e,t),Et(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){ys(this,e,t),Et(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Si(this,e,t),Et(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){ys(this,e,t),Et(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Si(this,e,t),Et(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){ys(this,e,t),Et(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Si(this,e,t),Et(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){ys(this,e,t),Et(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Si(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Et(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Km{get ha(){return this.i}sa(e,t,n){Et(this,t,(i=>{let[s,r]=zm(this,e,i);this.ha._addBoundTextureAsImageToStream(i,s,r,n)}))}W(e,t){Si(this,e,t),Et(this,e,(n=>{this.ha._attachImageListener(n)}))}da(e,t){ys(this,e,t),Et(this,e,(n=>{this.ha._attachImageVectorListener(n)}))}})),Km,ii=class extends $b{};async function qt(e,t,n){return(async function(i,s,r,o){return Xb(i,s,r,o)})(e,n.canvas??(e1()?void 0:document.createElement("canvas")),t,n)}function a1(e,t,n,i){if(e.V){let r=new Eg;if(n?.regionOfInterest){if(!e.ra)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(0>s.left||0>s.top||1<s.right||1<s.bottom)throw Error("Expected RectF values to be in [0,1].");Mt(r,1,(s.left+s.right)/2),Mt(r,2,(s.top+s.bottom)/2),Mt(r,4,s.right-s.left),Mt(r,3,s.bottom-s.top)}else Mt(r,1,.5),Mt(r,2,.5),Mt(r,4,1),Mt(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Mt(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[o,a]=n1(t);n=ke(r,3)*a/o,s=ke(r,4)*o/a,Mt(r,4,n),Mt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.V,i)}e.g.sa(t,e.ba,i??performance.now()),e.finishProcessing()}function si(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");a1(e,t,n,e.J+1)}function Ui(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");a1(e,t,n,i)}function so(e,t,n,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new je([s],n,!1,e.g.i.canvas,e.M,r,t),i?e.clone():e}var Rn=class extends Dc{constructor(e,t,n,i){super(e),this.g=e,this.ba=t,this.V=n,this.ra=i,this.M=new fo}l(e,t=!0){if("runningMode"in e&&na(this.baseOptions,2,!!e.runningMode&&e.runningMode!=="IMAGE"),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.M.close(),super.close()}};Rn.prototype.close=Rn.prototype.close;var Jn=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Rt(e=this.h=new hl,0,1,t=new Ae),Mt(this.h,2,.5),Mt(this.h,3,.3)}get baseOptions(){return te(this.h,Ae,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&Mt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Mt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},si(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Ui(this,e,n,t),this.j}m(){var e=new bn;ye(e,"image_in"),ye(e,"norm_rect_in"),ee(e,"detections");let t=new Gn;mi(t,Cb,this.h);let n=new dn;Wn(n,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect_in"),$t(n,"DETECTIONS:detections"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=vg(r),this.j.detections.push(Qg(i));gt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{gt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Jn.prototype.detectForVideo=Jn.prototype.G,Jn.prototype.detect=Jn.prototype.F,Jn.prototype.setOptions=Jn.prototype.o,Jn.createFromModelPath=async function(e,t){return qt(Jn,e,{baseOptions:{modelAssetPath:t}})},Jn.createFromModelBuffer=function(e,t){return qt(Jn,e,{baseOptions:{modelAssetBuffer:t}})},Jn.createFromOptions=function(e,t){return qt(Jn,e,t)};var Cf=_i([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Pf=_i([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Lf=_i([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),c1=_i([474,475],[475,476],[476,477],[477,474]),If=_i([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Uf=_i([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),l1=_i([469,470],[470,471],[471,472],[472,469]),Df=_i([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),h1=[...Cf,...Pf,...Lf,...If,...Uf,...Df],u1=_i([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Qm(e){e.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Ee=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Rt(e=this.h=new Dg,0,1,t=new Ae),this.H=new Ug,Rt(this.h,0,3,this.H),this.j=new hl,Rt(this.h,0,2,this.j),Ci(this.j,4,1),Mt(this.j,2,.5),Mt(this.H,2,.5),Mt(this.h,4,.5)}get baseOptions(){return te(this.h,Ae,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return"numFaces"in e&&Ci(this.j,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Mt(this.j,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Mt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Mt(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Qm(this),si(this,e,t),this.u}G(e,t,n){return Qm(this),Ui(this,e,n,t),this.u}m(){var e=new bn;ye(e,"image_in"),ye(e,"norm_rect"),ee(e,"face_landmarks");let t=new Gn;mi(t,Lb,this.h);let n=new dn;Wn(n,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),$t(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=fa(r),this.u.faceLandmarks.push(ul(i));gt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{gt(this,i)})),this.outputFaceBlendshapes&&(ee(e,"blendshapes"),$t(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=cl(r),this.u.faceBlendshapes.push(wf(i.g()??[]));gt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{gt(this,i)}))),this.outputFacialTransformationMatrixes&&(ee(e,"face_geometry"),$t(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=te(Pb(r),Sg,2))&&this.u.facialTransformationMatrixes.push({rows:pi(ti(i,1),0)??0,columns:pi(ti(i,2),0)??0,data:$r(i,3,Ls).slice()??[]});gt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{gt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ee.prototype.detectForVideo=Ee.prototype.G,Ee.prototype.detect=Ee.prototype.F,Ee.prototype.setOptions=Ee.prototype.o,Ee.createFromModelPath=function(e,t){return qt(Ee,e,{baseOptions:{modelAssetPath:t}})},Ee.createFromModelBuffer=function(e,t){return qt(Ee,e,{baseOptions:{modelAssetBuffer:t}})},Ee.createFromOptions=function(e,t){return qt(Ee,e,t)},Ee.FACE_LANDMARKS_LIPS=Cf,Ee.FACE_LANDMARKS_LEFT_EYE=Pf,Ee.FACE_LANDMARKS_LEFT_EYEBROW=Lf,Ee.FACE_LANDMARKS_LEFT_IRIS=c1,Ee.FACE_LANDMARKS_RIGHT_EYE=If,Ee.FACE_LANDMARKS_RIGHT_EYEBROW=Uf,Ee.FACE_LANDMARKS_RIGHT_IRIS=l1,Ee.FACE_LANDMARKS_FACE_OVAL=Df,Ee.FACE_LANDMARKS_CONTOURS=h1,Ee.FACE_LANDMARKS_TESSELATION=u1;var Ei=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!0),Rt(e=this.j=new Fg,0,1,t=new Ae)}get baseOptions(){return te(this.j,Ae,1)}set baseOptions(e){Rt(this.j,0,1,e)}o(e){return super.l(e)}Pa(e,t,n){let i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:n,si(this,e,i??{}),!this.h)return this.u}m(){var e=new bn;ye(e,"image_in"),ye(e,"norm_rect"),ee(e,"stylized_image");let t=new Gn;mi(t,Ib,this.j);let n=new dn;Wn(n,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),$t(n,"STYLIZED_IMAGE:stylized_image"),n.o(t),Xn(e,n),this.g.W("stylized_image",((i,s)=>{var r=!this.h,o=i.data,a=i.width;let c=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*c){let l=new Uint8ClampedArray(4*c);for(let h=0;h<c;++h)l[4*h]=o[3*h],l[4*h+1]=o[3*h+1],l[4*h+2]=o[3*h+2],l[4*h+3]=255;o=new ImageData(l,a,i)}else{if(o.length!==4*c)throw Error("Unsupported channel count: "+o.length/c);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new nn([o],!1,!1,this.g.i.canvas,this.M,a,i),this.u=r=r?a.clone():a,this.h&&this.h(r),gt(this,s)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.u=null,this.h&&this.h(null),gt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ei.prototype.stylize=Ei.prototype.Pa,Ei.prototype.setOptions=Ei.prototype.o,Ei.createFromModelPath=function(e,t){return qt(Ei,e,{baseOptions:{modelAssetPath:t}})},Ei.createFromModelBuffer=function(e,t){return qt(Ei,e,{baseOptions:{modelAssetBuffer:t}})},Ei.createFromOptions=function(e,t){return qt(Ei,e,t)};var Nf=_i([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function t0(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function e0(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function n0(e,t=!0){let n=[];for(let s of e){var i=cl(s);e=[];for(let r of i.g())i=t&&ti(r,1)!=null?pi(ti(r,1),0):-1,e.push({score:ke(r,2)??0,index:i,categoryName:Ri(r,3)??"",displayName:Ri(r,4)??""});n.push(e)}return n}var zn=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Rt(e=this.v=new Gg,0,1,t=new Ae),this.A=new yf,Rt(this.v,0,2,this.A),this.u=new vf,Rt(this.A,0,3,this.u),this.h=new zg,Rt(this.A,0,2,this.h),this.j=new Ub,Rt(this.v,0,3,this.j),Mt(this.h,2,.5),Mt(this.A,4,.5),Mt(this.u,2,.5)}get baseOptions(){return te(this.v,Ae,1)}set baseOptions(e){Rt(this.v,0,1,e)}o(e){if(Ci(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&Mt(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Mt(this.A,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Mt(this.u,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new Zr,n=t,i=Cu(e.cannedGesturesClassifierOptions,te(this.j,Zr,3)?.h());Rt(n,0,2,i),Rt(this.j,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&te(this.j,Zr,3)?.g();return e.customGesturesClassifierOptions?(Rt(n=t=new Zr,0,2,i=Cu(e.customGesturesClassifierOptions,te(this.j,Zr,4)?.h())),Rt(this.j,0,4,t)):e.customGesturesClassifierOptions===void 0&&te(this.j,Zr,4)?.g(),this.l(e)}Ka(e,t){return t0(this),si(this,e,t),e0(this)}La(e,t,n){return t0(this),Ui(this,e,n,t),e0(this)}m(){var e=new bn;ye(e,"image_in"),ye(e,"norm_rect"),ee(e,"hand_gestures"),ee(e,"hand_landmarks"),ee(e,"world_hand_landmarks"),ee(e,"handedness");let t=new Gn;mi(t,Fb,this.v);let n=new dn;Wn(n,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),$t(n,"HAND_GESTURES:hand_gestures"),$t(n,"LANDMARKS:hand_landmarks"),$t(n,"WORLD_LANDMARKS:world_hand_landmarks"),$t(n,"HANDEDNESS:handedness"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=fa(r);let o=[];for(let a of is(i,Mg,1))o.push({x:ke(a,1)??0,y:ke(a,2)??0,z:ke(a,3)??0,visibility:ke(a,4)??0});this.landmarks.push(o)}gt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{gt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=Jr(r);let o=[];for(let a of is(i,xg,1))o.push({x:ke(a,1)??0,y:ke(a,2)??0,z:ke(a,3)??0,visibility:ke(a,4)??0});this.worldLandmarks.push(o)}gt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{gt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...n0(i,!1)),gt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{gt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...n0(i)),gt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{gt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function i0(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}zn.prototype.recognizeForVideo=zn.prototype.La,zn.prototype.recognize=zn.prototype.Ka,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(e,t){return qt(zn,e,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(e,t){return qt(zn,e,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(e,t){return qt(zn,e,t)},zn.HAND_CONNECTIONS=Nf;var xn=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Rt(e=this.j=new yf,0,1,t=new Ae),this.u=new vf,Rt(this.j,0,3,this.u),this.h=new zg,Rt(this.j,0,2,this.h),Ci(this.h,3,1),Mt(this.h,2,.5),Mt(this.u,2,.5),Mt(this.j,4,.5)}get baseOptions(){return te(this.j,Ae,1)}set baseOptions(e){Rt(this.j,0,1,e)}o(e){return"numHands"in e&&Ci(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&Mt(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Mt(this.j,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Mt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],si(this,e,t),i0(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ui(this,e,n,t),i0(this)}m(){var e=new bn;ye(e,"image_in"),ye(e,"norm_rect"),ee(e,"hand_landmarks"),ee(e,"world_hand_landmarks"),ee(e,"handedness");let t=new Gn;mi(t,Nb,this.j);let n=new dn;Wn(n,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),$t(n,"LANDMARKS:hand_landmarks"),$t(n,"WORLD_LANDMARKS:world_hand_landmarks"),$t(n,"HANDEDNESS:handedness"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=fa(r),this.landmarks.push(ul(i));gt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{gt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=Jr(r),this.worldLandmarks.push(Qo(i));gt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{gt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let c of i){i=cl(c);let l=[];for(let h of i.g())l.push({score:ke(h,2)??0,index:pi(ti(h,1),0)??-1,categoryName:Ri(h,3)??"",displayName:Ri(h,4)??""});a.push(l)}o.call(r,...a),gt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{gt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};xn.prototype.detectForVideo=xn.prototype.G,xn.prototype.detect=xn.prototype.F,xn.prototype.setOptions=xn.prototype.o,xn.createFromModelPath=function(e,t){return qt(xn,e,{baseOptions:{modelAssetPath:t}})},xn.createFromModelBuffer=function(e,t){return qt(xn,e,{baseOptions:{modelAssetBuffer:t}})},xn.createFromOptions=function(e,t){return qt(xn,e,t)},xn.HAND_CONNECTIONS=Nf;var f1=_i([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function s0(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function r0(e){try{if(!e.I)return e.h;e.I(e.h)}finally{dl(e)}}function Rc(e,t){e=fa(e),t.push(ul(e))}var Se=class extends Rn{constructor(e,t){super(new ii(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Rt(e=this.A=new qg,0,1,t=new Ae),this.u=new vf,Rt(this.A,0,2,this.u),this.aa=new Ob,Rt(this.A,0,3,this.aa),this.j=new hl,Rt(this.A,0,4,this.j),this.H=new Ug,Rt(this.A,0,5,this.H),this.v=new Wg,Rt(this.A,0,6,this.v),this.D=new Xg,Rt(this.A,0,7,this.D),Mt(this.j,2,.5),Mt(this.j,3,.3),Mt(this.H,2,.5),Mt(this.v,2,.5),Mt(this.v,3,.3),Mt(this.D,2,.5),Mt(this.u,2,.5)}get baseOptions(){return te(this.A,Ae,1)}set baseOptions(e){Rt(this.A,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&Mt(this.j,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Mt(this.j,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Mt(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Mt(this.v,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Mt(this.v,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Mt(this.D,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Mt(this.u,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.I=typeof t=="function"?t:n,s0(this),si(this,e,i),r0(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.I=typeof n=="function"?n:i,s0(this),Ui(this,e,s,t),r0(this)}m(){var e=new bn;ye(e,"input_frames_image"),ee(e,"pose_landmarks"),ee(e,"pose_world_landmarks"),ee(e,"face_landmarks"),ee(e,"left_hand_landmarks"),ee(e,"left_hand_world_landmarks"),ee(e,"right_hand_landmarks"),ee(e,"right_hand_world_landmarks");let t=new Gn,n=new Um;Su(n,1,co("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(s,r){if(r!=null)if(Array.isArray(r))de(s,2,el(r,af,void 0,void 0,!1));else{if(!(typeof r=="string"||r instanceof es||ra(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Su(s,2,tf(r,!1,!1),sr())}})(n,this.A.g());let i=new dn;Wn(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),qc(i,8,Um,n),pe(i,"IMAGE:input_frames_image"),$t(i,"POSE_LANDMARKS:pose_landmarks"),$t(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),$t(i,"FACE_LANDMARKS:face_landmarks"),$t(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),$t(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),$t(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),$t(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Xn(e,i),fl(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Rc(s,this.h.poseLandmarks),gt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{gt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Jr(s),o.push(Qo(s)),gt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{gt(this,s)})),this.outputPoseSegmentationMasks&&($t(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),eo(this,"pose_segmentation_mask"),this.g.W("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[so(this,s,!0,!this.I)],gt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],gt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Rc(s,this.h.faceLandmarks),gt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{gt(this,s)})),this.outputFaceBlendshapes&&(ee(e,"extra_blendshapes"),$t(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=cl(s),o.push(wf(s.g()??[]))),gt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{gt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Rc(s,this.h.leftHandLandmarks),gt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{gt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Jr(s),o.push(Qo(s)),gt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{gt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Rc(s,this.h.rightHandLandmarks),gt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{gt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Jr(s),o.push(Qo(s)),gt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{gt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Se.prototype.detectForVideo=Se.prototype.G,Se.prototype.detect=Se.prototype.F,Se.prototype.setOptions=Se.prototype.o,Se.createFromModelPath=function(e,t){return qt(Se,e,{baseOptions:{modelAssetPath:t}})},Se.createFromModelBuffer=function(e,t){return qt(Se,e,{baseOptions:{modelAssetBuffer:t}})},Se.createFromOptions=function(e,t){return qt(Se,e,t)},Se.HAND_CONNECTIONS=Nf,Se.POSE_CONNECTIONS=f1,Se.FACE_LANDMARKS_LIPS=Cf,Se.FACE_LANDMARKS_LEFT_EYE=Pf,Se.FACE_LANDMARKS_LEFT_EYEBROW=Lf,Se.FACE_LANDMARKS_LEFT_IRIS=c1,Se.FACE_LANDMARKS_RIGHT_EYE=If,Se.FACE_LANDMARKS_RIGHT_EYEBROW=Uf,Se.FACE_LANDMARKS_RIGHT_IRIS=l1,Se.FACE_LANDMARKS_FACE_OVAL=Df,Se.FACE_LANDMARKS_CONTOURS=h1,Se.FACE_LANDMARKS_TESSELATION=u1;var jn=class extends Rn{constructor(e,t){super(new ii(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Rt(e=this.h=new Yg,0,1,t=new Ae)}get baseOptions(){return te(this.h,Ae,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return Rt(this.h,0,2,Cu(e,te(this.h,ll,2))),this.l(e)}ua(e,t){return this.j={classifications:[]},si(this,e,t),this.j}va(e,t,n){return this.j={classifications:[]},Ui(this,e,n,t),this.j}m(){var e=new bn;ye(e,"input_image"),ye(e,"norm_rect"),ee(e,"classifications");let t=new Gn;mi(t,kb,this.h);let n=new dn;Wn(n,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),pe(n,"IMAGE:input_image"),pe(n,"NORM_RECT:norm_rect"),$t(n,"CLASSIFICATIONS:classifications"),n.o(t),Xn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=(function(r){let o={classifications:is(r,Mb,1).map((a=>wf(te(a,mf,4)?.g()??[],pi(ti(a,2),0),Ri(a,3))))};return Vc(Ts(r,2))!=null&&(o.timestampMs=pi(Vc(Ts(r,2)),0)),o})(Sb(i)),gt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{gt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};jn.prototype.classifyForVideo=jn.prototype.va,jn.prototype.classify=jn.prototype.ua,jn.prototype.setOptions=jn.prototype.o,jn.createFromModelPath=function(e,t){return qt(jn,e,{baseOptions:{modelAssetPath:t}})},jn.createFromModelBuffer=function(e,t){return qt(jn,e,{baseOptions:{modelAssetBuffer:t}})},jn.createFromOptions=function(e,t){return qt(jn,e,t)};var Hn=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!0),this.h=new Zg,this.embeddings={embeddings:[]},Rt(e=this.h,0,1,t=new Ae)}get baseOptions(){return te(this.h,Ae,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){var t=this.h,n=te(this.h,Nm,2);return n=n?n.clone():new Nm,e.l2Normalize!==void 0?na(n,1,e.l2Normalize):"l2Normalize"in e&&de(n,1),e.quantize!==void 0?na(n,2,e.quantize):"quantize"in e&&de(n,2),Rt(t,0,2,n),this.l(e)}Ba(e,t){return si(this,e,t),this.embeddings}Ca(e,t,n){return Ui(this,e,n,t),this.embeddings}m(){var e=new bn;ye(e,"image_in"),ye(e,"norm_rect"),ee(e,"embeddings_out");let t=new Gn;mi(t,zb,this.h);let n=new dn;Wn(n,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),$t(n,"EMBEDDINGS:embeddings_out"),n.o(t),Xn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=Tb(i),this.embeddings=(function(r){return{embeddings:is(r,wb,1).map((o=>{let a={headIndex:pi(ti(o,3),0)??-1,headName:Ri(o,4)??""};if(G0(o,Tu,hu(o,1))!==void 0)o=$r(o=te(o,Tu,hu(o,1)),1,Ls),a.floatEmbedding=o.slice();else{let c=new Uint8Array(0);a.quantizedEmbedding=te(o,Eb,hu(o,2))?.qa()?.h()??c}return a})),timestampMs:pi(Vc(Ts(r,2)),0)}})(i),gt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{gt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Hn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Bm(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Bm(Om(e.quantizedEmbedding),Om(t.quantizedEmbedding))}return e},Hn.prototype.embedForVideo=Hn.prototype.Ca,Hn.prototype.embed=Hn.prototype.Ba,Hn.prototype.setOptions=Hn.prototype.o,Hn.createFromModelPath=function(e,t){return qt(Hn,e,{baseOptions:{modelAssetPath:t}})},Hn.createFromModelBuffer=function(e,t){return qt(Hn,e,{baseOptions:{modelAssetBuffer:t}})},Hn.createFromOptions=function(e,t){return qt(Hn,e,t)};var Uu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function o0(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function a0(e){try{let t=new Uu(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{dl(e)}}Uu.prototype.close=Uu.prototype.close;var Tn=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Sf,this.v=new $g,Rt(this.h,0,3,this.v),Rt(e=this.h,0,1,t=new Ae)}get baseOptions(){return te(this.h,Ae,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?de(this.h,2,co(e.displayNamesLocale)):"displayNamesLocale"in e&&de(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){(function(e){let t=is(e.fa(),dn,1).filter((n=>Ri(n,1).includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],1<t.length)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(te(t[0],Gn,7)?.l()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=Ri(n,1)}))})(this)}ga(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,o0(this),si(this,e,i),a0(this)}Na(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,o0(this),Ui(this,e,s,t),a0(this)}Fa(){return this.u}m(){var e=new bn;ye(e,"image_in"),ye(e,"norm_rect");let t=new Gn;mi(t,jg,this.h);let n=new dn;Wn(n,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),n.o(t),Xn(e,n),fl(this,e),this.outputConfidenceMasks&&(ee(e,"confidence_masks"),$t(n,"CONFIDENCE_MASKS:confidence_masks"),eo(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>so(this,r,!0,!this.j))),gt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],gt(this,i)}))),this.outputCategoryMask&&(ee(e,"category_mask"),$t(n,"CATEGORY_MASK:category_mask"),eo(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=so(this,i,!1,!this.j),gt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,gt(this,i)}))),ee(e,"quality_scores"),$t(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,gt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,gt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Tn.prototype.getLabels=Tn.prototype.Fa,Tn.prototype.segmentForVideo=Tn.prototype.Na,Tn.prototype.segment=Tn.prototype.ga,Tn.prototype.setOptions=Tn.prototype.o,Tn.createFromModelPath=function(e,t){return qt(Tn,e,{baseOptions:{modelAssetPath:t}})},Tn.createFromModelBuffer=function(e,t){return qt(Tn,e,{baseOptions:{modelAssetBuffer:t}})},Tn.createFromOptions=function(e,t){return qt(Tn,e,t)};var Du=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Du.prototype.close=Du.prototype.close;var Jb=class extends yt{constructor(e){super(e)}},ro=[0,De,-2],jb=[0,ns,-3,ze],gl=[0,ns,-3,ze,ns,-1],d1=[0,gl],Kb=[0,d1,ro],Qb=[0,gl,ro],p1=[0,gl,De,-1],tS=[0,p1,ro],eS=[0,ns,-3,ze,ro,-1],nS=[0,ns,-3,ze,Pi],pu=class extends yt{constructor(e){super(e)}},c0=[0,ns,-1,ze],m1=class extends yt{constructor(){super()}};m1.B=[1];var l0=class extends yt{constructor(e){super(e)}},Nu=[1,2,3,4,5,6,7,8,9,10,14,15],iS=[0,Nu,fe,gl,fe,Qb,fe,d1,fe,Kb,fe,c0,fe,nS,fe,jb,fe,[0,ue,ns,-2,ze,De,ze,-1,2,ns,ro],fe,p1,fe,tS,ns,ro,ue,fe,eS,fe,[0,qe,c0]],sS=[0,ue,De,-1,ze],Fu=class extends yt{constructor(){super()}};Fu.B=[1],Fu.prototype.g=al([0,qe,iS,ue,sS]);var wi=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Sf,this.v=new $g,Rt(this.h,0,3,this.v),Rt(e=this.h,0,1,t=new Ae)}get baseOptions(){return te(this.h,Ae,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}ga(e,t,n,i){let s=typeof n!="function"?n:{};this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.J+1,i=new Fu;let r=new l0;var o=new Jb;if(Ci(o,1,255),Rt(r,0,12,o),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var a=new pu;na(a,3,!0),Mt(a,1,t.keypoint.x),Mt(a,2,t.keypoint.y),$o(r,5,Nu,a)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new m1,t.scribble))na(t=new pu,3,!0),Mt(t,1,a.x),Mt(t,2,a.y),qc(o,1,pu,t);$o(r,15,Nu,o)}qc(i,1,l0,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",n),si(this,e,s);t:{try{let l=new Du(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var c=l;break t}this.j(l)}finally{dl(this)}c=void 0}return c}m(){var e=new bn;ye(e,"image_in"),ye(e,"roi_in"),ye(e,"norm_rect_in");let t=new Gn;mi(t,jg,this.h);let n=new dn;Wn(n,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),pe(n,"IMAGE:image_in"),pe(n,"ROI:roi_in"),pe(n,"NORM_RECT:norm_rect_in"),n.o(t),Xn(e,n),fl(this,e),this.outputConfidenceMasks&&(ee(e,"confidence_masks"),$t(n,"CONFIDENCE_MASKS:confidence_masks"),eo(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>so(this,r,!0,!this.j))),gt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],gt(this,i)}))),this.outputCategoryMask&&(ee(e,"category_mask"),$t(n,"CATEGORY_MASK:category_mask"),eo(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=so(this,i,!1,!this.j),gt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,gt(this,i)}))),ee(e,"quality_scores"),$t(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,gt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,gt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};wi.prototype.segment=wi.prototype.ga,wi.prototype.setOptions=wi.prototype.o,wi.createFromModelPath=function(e,t){return qt(wi,e,{baseOptions:{modelAssetPath:t}})},wi.createFromModelBuffer=function(e,t){return qt(wi,e,{baseOptions:{modelAssetBuffer:t}})},wi.createFromOptions=function(e,t){return qt(wi,e,t)};var Kn=class extends Rn{constructor(e,t){super(new ii(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Rt(e=this.h=new Ef,0,1,t=new Ae)}get baseOptions(){return te(this.h,Ae,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?de(this.h,2,co(e.displayNamesLocale)):"displayNamesLocale"in e&&de(this.h,2),e.maxResults!==void 0?Ci(this.h,3,e.maxResults):"maxResults"in e&&de(this.h,3),e.scoreThreshold!==void 0?Mt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&de(this.h,4),e.categoryAllowlist!==void 0?Xc(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&de(this.h,5),e.categoryDenylist!==void 0?Xc(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&de(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},si(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Ui(this,e,n,t),this.j}m(){var e=new bn;ye(e,"input_frame_gpu"),ye(e,"norm_rect"),ee(e,"detections");let t=new Gn;mi(t,Vb,this.h);let n=new dn;Wn(n,"mediapipe.tasks.vision.ObjectDetectorGraph"),pe(n,"IMAGE:input_frame_gpu"),pe(n,"NORM_RECT:norm_rect"),$t(n,"DETECTIONS:detections"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=vg(r),this.j.detections.push(Qg(i));gt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{gt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Kn.prototype.detectForVideo=Kn.prototype.G,Kn.prototype.detect=Kn.prototype.F,Kn.prototype.setOptions=Kn.prototype.o,Kn.createFromModelPath=async function(e,t){return qt(Kn,e,{baseOptions:{modelAssetPath:t}})},Kn.createFromModelBuffer=function(e,t){return qt(Kn,e,{baseOptions:{modelAssetBuffer:t}})},Kn.createFromOptions=function(e,t){return qt(Kn,e,t)};var Ou=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function h0(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function u0(e){try{let t=new Ou(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.j)return t;e.j(t)}finally{dl(e)}}Ou.prototype.close=Ou.prototype.close;var yn=class extends Rn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Rt(e=this.h=new Kg,0,1,t=new Ae),this.D=new Xg,Rt(this.h,0,3,this.D),this.v=new Wg,Rt(this.h,0,2,this.v),Ci(this.v,4,1),Mt(this.v,2,.5),Mt(this.D,2,.5),Mt(this.h,4,.5)}get baseOptions(){return te(this.h,Ae,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return"numPoses"in e&&Ci(this.v,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Mt(this.v,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Mt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Mt(this.D,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,h0(this),si(this,e,i),u0(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,h0(this),Ui(this,e,s,t),u0(this)}m(){var e=new bn;ye(e,"image_in"),ye(e,"norm_rect"),ee(e,"normalized_landmarks"),ee(e,"world_landmarks"),ee(e,"segmentation_masks");let t=new Gn;mi(t,Gb,this.h);let n=new dn;Wn(n,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),$t(n,"NORM_LANDMARKS:normalized_landmarks"),$t(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Xn(e,n),fl(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=fa(r),this.landmarks.push(ul(i));gt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],gt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=Jr(r),this.worldLandmarks.push(Qo(i));gt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],gt(this,i)})),this.outputSegmentationMasks&&($t(n,"SEGMENTATION_MASK:segmentation_masks"),eo(this,"segmentation_masks"),this.g.da("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>so(this,r,!0,!this.j))),gt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],gt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};yn.prototype.detectForVideo=yn.prototype.G,yn.prototype.detect=yn.prototype.F,yn.prototype.setOptions=yn.prototype.o,yn.createFromModelPath=function(e,t){return qt(yn,e,{baseOptions:{modelAssetPath:t}})},yn.createFromModelBuffer=function(e,t){return qt(yn,e,{baseOptions:{modelAssetBuffer:t}})},yn.createFromOptions=function(e,t){return qt(yn,e,t)},yn.POSE_CONNECTIONS=f1;var rS=Math.PI,Ye=(e,t,n)=>Math.min(Math.max(e,t),n),Ff=class{constructor(t=1.4,n=.25){this.mc=t,this.b=n,this.x=null,this.dx=0}f(t,n){if(this.x===null)return this.x=t,t;let i=r=>1/(1+1/(2*rS*r*n)),s=(t-this.x)/n;return this.dx+=(s-this.dx)*i(1),this.x+=(t-this.x)*i(this.mc+this.b*Math.abs(this.dx)),this.x}reset(){this.x=null,this.dx=0}},qn=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],oS=e=>Math.hypot(...e),ma=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],aS=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Di=e=>{let t=oS(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},pa=(e,t)=>Math.acos(Ye(ma(Di(e),Di(t)),-1,1)),_l=class{constructor(t){this.base=t,this.F=new Map,this.st={face:null,hands:{L:null,R:null},pose:null,t:0},this.n=0}flt(t,n,i,s,r){let o=this.F.get(t);return o||(o=new Ff(s,r),this.F.set(t,o)),o.f(n,i)}async start(t,n,i={}){if(!navigator.mediaDevices?.getUserMedia)throw new Error("\u9019\u500B\u700F\u89BD\u5668\u4E0D\u80FD\u958B\u651D\u5F71\u6A5F\u3002\u8ACB\u7528 Chrome \u6216 Safari \u958B\u555F\u7DB2\u5740\uFF08\u4E0D\u8981\u7528 App \u5167\u5EFA\u700F\u89BD\u5668\uFF09");if(n("\u8ACB\u5141\u8A31\u4F7F\u7528\u651D\u5F71\u6A5F\u2026"),this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1}),t.srcObject=this.stream,await t.play(),!this.face){n("\u8F09\u5165\u52D5\u4F5C\u8FA8\u8B58\uFF08\u7B2C\u4E00\u6B21\u7D04 25 MB\uFF09\u2026");let s=await Ms.forVisionTasks(this.base+"tasks-vision/0.10.14/wasm"),r=async(o,a,c)=>{for(let l of["GPU","CPU"])try{return await o.createFromOptions(s,{baseOptions:{modelAssetPath:this.base+a,delegate:l},runningMode:"VIDEO",...c})}catch(h){if(l==="CPU")throw h}};this.face=await r(Ee,"face_landmarker/float16/1/face_landmarker.task",{numFaces:1,outputFaceBlendshapes:!0,outputFacialTransformationMatrixes:!0}),n("\u81C9\u90E8\u5C31\u7DD2\uFF0C\u8F09\u5165\u624B\u90E8\u2026"),this.hand=await r(xn,"hand_landmarker/hand_landmarker.task",{numHands:2,minHandDetectionConfidence:.5,minTrackingConfidence:.5}).catch(()=>null),n("\u624B\u90E8\u5C31\u7DD2\uFF0C\u8F09\u5165\u8EAB\u9AD4\u2026"),this.poseM=await r(yn,"pose_landmarker/pose_landmarker_lite.task",{numPoses:1,minPoseDetectionConfidence:.5}).catch(()=>null)}this.video=t,this.on=!0,this.last=-1,n("")}stop(){this.on=!1,this.stream?.getTracks().forEach(t=>t.stop()),this.st.face=this.st.pose=null,this.st.hands={L:null,R:null}}step(t){if(!this.on||this.video.readyState<2||this.video.currentTime===this.last)return!1;let n=this.video;this.last=n.currentTime;let i=Ye((t-(this.tp||t-33))/1e3,.008,.12);this.tp=t,this.n++;let s=n.videoWidth/n.videoHeight,r=this.face.detectForVideo(n,t);this.readFace(r,i,s);let o=this.poseM&&this.hand;return this.hand&&(!o||this.n%2===0)&&this.readHands(this.hand.detectForVideo(n,t),i*(o?2:1),s,t),this.poseM&&(!o||this.n%2===1)&&this.readPose(this.poseM.detectForVideo(n,t),i*(o?2:1),s,t),this.st.t=t,!0}readFace(t,n,i){if(!t.faceLandmarks?.length){this.st.face=null;return}let s=t.facialTransformationMatrixes?.[0]?.data,r={};for(let m of t.faceBlendshapes[0].categories)r[m.categoryName]=m.score;let o=0,a=0,c=0;if(s){let m=s[8],_=s[9],g=s[10],p=s[1],d=s[5];a=Math.asin(Ye(_,-1,1)),o=Math.atan2(m,g),c=Math.atan2(p,d)}let l=t.faceLandmarks[0],h=l[1],u=(m,_,g=1.6,p=.6)=>this.flt("f"+m,_,n,g,p),f={yaw:u("y",-o),pitch:u("p",a),roll:u("r",-c),x:u("x",(.5-h.x)*i),y:u("yy",.5-h.y),z:u("z",s?-s[14]:40),B:{}};for(let m in r)f.B[m]=this.flt("b"+m,r[m],n,/Blink/.test(m)?6:3.2,2);this.st.face=f}readHands(t,n,i,s){let r={L:null,R:null},o=t.landmarks?.length||0,a=this.st.face?.x,c=o===2&&Math.abs(t.landmarks[0][0].x-t.landmarks[1][0].x)>.08?t.landmarks[0][0].x<t.landmarks[1][0].x?["R","L"]:["L","R"]:null;for(let l=0;l<o;l++){let u=(t.handednesses||t.handedness)[l][0].categoryName==="Left"?"R":"L",f=t.landmarks[l],m=this.st.pose;if(m){let S=f[0],D=Math.hypot(S.x-m.raw[15].x,S.y-m.raw[15].y),Y=Math.hypot(S.x-m.raw[16].x,S.y-m.raw[16].y);Math.abs(D-Y)>.06&&m.raw[15].visibility>.4&&m.raw[16].visibility>.4&&(u=D<Y?"L":"R")}if(c)u=c[l];else if(o===1&&a!=null){let S=(.5-f[0].x)*i-a;Math.abs(S)>.3&&(u=S>0?"R":"L")}let _=u==="L"?"R":"L";if(r[_])continue;let g=t.worldLandmarks[l].map((S,D)=>[this.flt(_+D+"x",-S.x,n,2.2,8),this.flt(_+D+"y",-S.y,n,2.2,8),this.flt(_+D+"z",-S.z,n,1.6,6)]),p=_==="L"?1:-1,d=Di(qn(g[9],g[0])),E=Di(aS(d,qn(g[5],g[17])).map(S=>S*p)),x=Di(qn(g[5],g[17])),w=[];for(let S=1;S<5;S++){let D=1+S*4,Y=qn(g[D+1],g[D]),H=qn(g[D+2],g[D+1]),T=qn(g[D+3],g[D+2]),P=Math.atan2(ma(Di(Y),E),ma(Di(Y),d));w.push({c:[Ye(P,-.35,1.6),Ye(pa(Y,H),0,1.85),Ye(pa(H,T)*.9,0,1.2)],sp:Ye(-Math.asin(Ye(ma(Di(Y),x),-1,1))*.9*Math.cos(Ye(P,0,1.4))*-1,-.35,.35)})}let L=qn(g[2],g[1]),R=qn(g[3],g[2]),A=qn(g[4],g[3]),Z=Ye(Math.asin(Ye(ma(Di(qn(g[4],g[1])),E),-1,1)),-.2,1),y=Ye(pa(qn(g[4],g[2]),x)-.75,0,1.4);w.unshift({c:[Ye(Z*.9,0,.9),Ye(pa(L,R),0,.9),Ye(pa(R,A),0,1.2)],sp:-Ye(y*.55,0,.6)}),r[_]={u:d,pn:E,flex:w,img:[(.5-f[0].x)*i,.5-f[0].y],size:Math.hypot((f[0].x-f[9].x)*i,f[0].y-f[9].y),t:s}}for(let l of"LR")if(!r[l])for(let h=0;h<21;h++)for(let u of"xyz")this.F.get(l+h+u)?.reset();this.st.hands=r}readPose(t,n,i,s){if(!t.worldLandmarks?.length){this.st.pose=null;return}let r=t.landmarks[0],o=t.worldLandmarks[0].map((f,m)=>[this.flt("p"+m+"x",-f.x,n,1.8,2.2),this.flt("p"+m+"y",-f.y,n,1.8,2.2),this.flt("p"+m+"z",-f.z,n,1,1.2)]),a=f=>f.x>-.02&&f.x<1.02&&f.y>-.02&&f.y<1.03,c=r.map((f,m)=>this.flt("v"+m,(f.visibility??1)*(a(f)?1:.1),n,1.2,0)),l={raw:r,W:o,vis:c,t:s,A:i},h=qn(o[11],o[12]),u=Di(qn(o[12],o[11]));l.twist=Math.atan2(-u[2],u[0]),l.tilt=Math.asin(Ye(u[1],-1,1)),l.sx=(.5-(r[11].x+r[12].x)/2)*i,l.sy=.5-(r[11].y+r[12].y)/2,l.sw=Math.hypot((r[11].x-r[12].x)*i,r[11].y-r[12].y),l.legs=Math.min(c[25],c[26],c[27],c[28])>.55,this.st.pose=l}};function g1(e){let t=h=>e[h]||0,n=(h,u,f)=>Ye((h-u)/(f-u),0,1),i=n(t("eyeBlinkRight"),.12,.62),s=n(t("eyeBlinkLeft"),.12,.62),r=n((t("mouthSmileLeft")+t("mouthSmileRight"))/2,.12,.75),o=n(t("jawOpen"),.03,.55),a=n(t("mouthPucker"),.25,.85),c=n(t("mouthFunnel"),.08,.55),l=n((t("mouthStretchLeft")+t("mouthStretchRight"))/2,.12,.6);return{blinkL:Math.abs(i-s)<.28?(i+s)/2:i,blinkR:Math.abs(i-s)<.28?(i+s)/2:s,smile:r,jaw:o,puck:a,fun:c,wide:l,browUp:n(t("browInnerUp"),.12,.7),browDn:n((t("browDownLeft")+t("browDownRight"))/2,.12,.7),wideEye:n((t("eyeWideLeft")+t("eyeWideRight"))/2,.12,.6),frown:n((t("mouthFrownLeft")+t("mouthFrownRight"))/2,.1,.5),gx:Ye((t("eyeLookInLeft")-t("eyeLookOutLeft")+(t("eyeLookOutRight")-t("eyeLookInRight")))/2,-1,1),gy:Ye((t("eyeLookUpLeft")+t("eyeLookUpRight")-(t("eyeLookDownLeft")+t("eyeLookDownRight")))/2,-1,1)}}var _1=(e,t,n)=>Math.min(Math.max(e,t),n),or={room:{n:"\u76F4\u64AD\u623F",w:{src:"room",box:[.2,.145,.815,.583],vp:[.5,.45]},t:{src:"room_v",box:[.2,.2,.8,.6],vp:[.5,.45]},tint:"linear-gradient(105deg,rgba(255,176,96,.20),rgba(70,60,230,.10) 45%,rgba(255,150,90,.14))",sh:.5,fg:1},loft:{n:"\u767D\u5929\u5DE5\u4F5C\u5BA4",w:{src:"loft",box:[.314,.076,.835,.609],vp:[.5,.45]},t:{src:"loft_v",box:[.2,.12,.8,.6],vp:[.5,.45]},tint:"linear-gradient(120deg,rgba(255,240,205,.30),rgba(255,255,255,0) 55%,rgba(120,120,220,.10))",sh:.34,fg:1},roof:{n:"\u5C4B\u9802\u8857\u982D",w:{src:"roof",box:[.246,-3,.778,.538],vp:[.5,.44]},t:{src:"roof_v",box:[.18,-3,.82,.56],vp:[.5,.45]},tint:"linear-gradient(180deg,rgba(255,120,150,.16),rgba(255,170,120,.12) 40%,rgba(60,60,210,.16))",sh:.46,fg:0},white:{n:"\u7D14\u767D",css:"#f4f3fb",sh:.18},green:{n:"\u7DA0\u5E55",css:"#00b140",sh:0}},cS=`precision highp float; varying vec2 v; uniform sampler2D t,o,tb,ob; uniform vec4 box,boxO; uniform vec2 vp,vpO; uniform vec3 cam; uniform vec2 at; uniform float sc,asp,ia,iaO,mixv,blur,px; 
vec3 one(sampler2D s,sampler2D sb,vec4 b,vec2 p0,float a){ vec2 q=(v-at)/sc; q.x*=asp/a; vec2 L=(b.xy-p0),R=(b.zw-p0); vec3 d=vec3(q,1.); vec3 c=vec3(cam.xy*vec2(1./a,1.),cam.z); float tt=(1.-c.z)/d.z; 
  if(d.x<-1e-5) tt=min(tt,(L.x-c.x)/d.x); if(d.x>1e-5) tt=min(tt,(R.x-c.x)/d.x); if(d.y<-1e-5) tt=min(tt,(L.y-c.y)/d.y); if(d.y>1e-5) tt=min(tt,(R.y-c.y)/d.y); vec3 h=c+d*tt; vec2 uv=clamp(p0+h.xy/max(h.z,.05),.002,.998); float far=smoothstep(.15,1.,h.z); return mix(texture2D(s,uv).rgb,texture2D(sb,uv).rgb,clamp(px*(.45+.75*far),0.,1.)); }
void main(){ vec3 a=one(t,tb,box,vp,ia); if(mixv<1.) a=mix(one(o,ob,boxO,vpO,iaO),a,mixv); gl_FragColor=vec4(a,1.); }`,vl=class{constructor(t){this.base=t,this.c=document.getElementById("bgc"),this.fg=document.getElementById("fg"),this.tint=document.getElementById("tint"),this.g=this.c.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"low-power"}),this.tx={},this.k=null,this.m=1,this.cam=[0,0,0];let n=this.g;if(!n)return;let i=(o,a)=>{let c=n.createShader(o);return n.shaderSource(c,a),n.compileShader(c),n.getShaderParameter(c,n.COMPILE_STATUS)||console.error(n.getShaderInfoLog(c)),c},s=this.p=n.createProgram();n.attachShader(s,i(n.VERTEX_SHADER,"attribute vec2 a; varying vec2 v; void main(){ v=vec2(a.x*.5+.5,.5-a.y*.5); gl_Position=vec4(a,0.,1.); }")),n.attachShader(s,i(n.FRAGMENT_SHADER,cS)),n.linkProgram(s),n.useProgram(s),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let r=n.getAttribLocation(s,"a");n.enableVertexAttribArray(r),n.vertexAttribPointer(r,2,n.FLOAT,!1,0,0),this.u=o=>n.getUniformLocation(s,o)}one(t){return new Promise((n,i)=>{let s=new Image;s.onload=()=>{let r=this.g,o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGB,r.RGB,r.UNSIGNED_BYTE,s);for(let[a,c]of[[r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE],[r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE],[r.TEXTURE_MIN_FILTER,r.LINEAR],[r.TEXTURE_MAG_FILTER,r.LINEAR]])r.texParameteri(r.TEXTURE_2D,a,c);n({t:o,a:s.width/s.height})},s.onerror=()=>i(new Error("\u80CC\u666F\u8B80\u53D6\u5931\u6557")),s.src=this.base+t+".webp"})}async load(t){if(this.tx[t])return this.tx[t];let[n,i]=await Promise.all([this.one(t),this.one(t+"_b")]);return this.tx[t]={t:n.t,b:i.t,a:n.a}}variant(t){let n=or[t];return n.css?null:innerWidth/innerHeight<1?n.t:n.w}async set(t){let n=or[t];this.want=t;let i=this.variant(t);if(i){let s=await this.load(i.src);if(this.want!==t)return;this.prev=this.cur,this.cur={v:i,x:s},this.m=this.prev?0:1}else this.cur=null,this.m=1;this.k=t,this.c.hidden=!i,document.body.style.background=n.css||"#17163a",document.body.dataset.scene=t,this.fg.hidden=!n.fg,this.tint.style.background=n.tint||"none",this.dirty=9}draw(t,n,i,s){if(!this.cur||!this.g)return;let r=this.g,o=Math.min(devicePixelRatio,1.5)*(s>1.4?.6:.85),a=Math.round(innerWidth*o),c=Math.round(innerHeight*o);(this.c.width!==a||this.c.height!==c)&&(this.c.width=a,this.c.height=c);let l=this.variant(this.k);l&&l!==this.cur.v&&!this.sw&&(this.sw=1,this.set(this.k).finally(()=>this.sw=0)),this.m=Math.min(1,this.m+t*2.2);let{v:h,x:u}=this.cur,f=innerWidth/innerHeight,m=[.5,_1(.315+.1*(s-1),0,.46)],g=Math.max((1-m[1])/(1-h.vp[1]),m[1]/h.vp[1],f/u.a*Math.max(.5/h.vp[0],.5/(1-h.vp[0])))*(1.03+.17*Math.sqrt(Math.max(s-1,0)));r.viewport(0,0,a,c);let p=this.u;r.useProgram(this.p);let d=(x,w,L)=>{r.activeTexture(r.TEXTURE0+w),r.bindTexture(r.TEXTURE_2D,L),r.uniform1i(p(x),w)},E=this.m<1&&this.prev?this.prev:this.cur;d("t",0,u.t),d("o",1,E.x.t),d("tb",2,u.b),d("ob",3,E.x.b),r.uniform4fv(p("box"),h.box),r.uniform2fv(p("vp"),h.vp),r.uniform4fv(p("boxO"),E.v.box),r.uniform2fv(p("vpO"),E.v.vp),r.uniform1f(p("ia"),u.a),r.uniform1f(p("iaO"),E.x.a),r.uniform3f(p("cam"),n*.075,i*.04,.02+.06*Math.min(Math.max(s-1,0),1.5)),r.uniform2fv(p("at"),m),r.uniform1f(p("sc"),g),r.uniform1f(p("asp"),f),r.uniform1f(p("mixv"),this.m),r.uniform1f(p("blur"),1),r.uniform1f(p("px"),.12+.8*_1((s-1)/1.6,0,1)),r.drawArrays(r.TRIANGLES,0,3),this.fg.style.transform=`translate(${(-n*5.5).toFixed(2)}vmax,${(-i*3+(s-1)*3).toFixed(2)}vmax) scale(${(1.08+.12*(s-1)).toFixed(3)})`}};var Me=e=>document.getElementById(e),Ds=new URLSearchParams(location.search),ne=(e,t,n)=>Math.min(Math.max(e,t),n),ki=(e,t,n)=>e+(t-e)*n,Ln=(e,t,n)=>(n=ne((n-e)/(t-e),0,1),n*n*(3-2*n)),In=e=>{Me("status").textContent=e||"",Me("status").hidden=!e},Vf=class{constructor(t,n){this.x=t,this.v=0,this.hz=n}to(t,n,i=this.hz,s=1){let r=6.283*i,o=Math.max(1,Math.ceil(n*r*2)),a=n/o;for(let c=0;c<o;c++)this.v+=(r*r*(t-this.x)-2*s*r*this.v)*a,this.x+=this.v*a;return this.x}},v1={},Ce=(e,t,n,i=2.2,s=1)=>(v1[e]||(v1[e]=new Vf(t,i))).to(t,n,i,s),ss=(e,t)=>Math.sin(e*.73+t)*.5+Math.sin(e*1.31+t*2.1)*.3+Math.sin(e*2.17+t*.7)*.2,fr=new No({canvas:Me("view"),alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:Ds.has("shot")});fr.outputColorSpace=hi;fr.autoClear=!1;fr.setClearColor(0,0);var Al=new uc,ar=new Do(0,1,0,1,-10,10),Yf=470,lS=[784,404],Zf=`precision highp float; varying vec2 vU; uniform sampler2D map; uniform float op; uniform int ws; ${Mc} vec4 W(vec4 c){ return c.a<.004?c:vec4(wearC(clamp(c.rgb/c.a,0.,1.),ws)*c.a,c.a); } `,$f=e=>({ws:{value:/[A-D]$/.test(e)?"ABCD".indexOf(e.slice(-1)):0},...Ho[/[A-D]$/.test(e)?e.slice(-1):"A"]}),Tl={},Ns,R1=new $n,hS=e=>new Promise((t,n)=>R1.load("parts/"+e+".webp?v7",i=>{i.colorSpace=Re,i.premultiplyAlpha=!0,i.flipY=!1,i.generateMipmaps=!0,i.minFilter=_s,i.anisotropy=4,Tl[e]=i,t()},void 0,()=>n(new Error("\u5716\u5C64 "+e+" \u8B80\u53D6\u5931\u6557")))),Jf={rot:{value:new F}};function jf(e,t,n,i,s,r){let o=new _n,a=[],c=[],l=[];for(let h=0;h<=r;h++)for(let u=0;u<=s;u++)a.push(e+n*u/s,t+i*h/r,0),c.push(u/s,h/r);for(let h=0;h<r;h++)for(let u=0;u<s;u++){let f=h*(s+1)+u;l.push(f,f+1,f+s+1,f+1,f+s+2,f+s+1)}return o.setAttribute("position",new We(a,3)),o.setAttribute("uv",new We(c,2)),o.setIndex(l),o}var uS=0,Oi={};function Rl(e,t,n,i,s){let r=new vn({vertexShader:n,fragmentShader:i,uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,side:gn,blending:Xh,blendSrc:pc,blendDst:Or,blendSrcAlpha:pc,blendDstAlpha:Or}),o=new ln(t,r);return o.frustumCulled=!1,o.renderOrder=uS++,Al.add(o),Oi[e]=o}var C1=Zf+"void main(){ gl_FragColor=W(texture2D(map,vU))*op; }",Fi,Bi={f:[],p:[],d:[]},ie={},fS="uniform vec4 pl; uniform vec3 sway; uniform float roll,HFs; uniform vec2 nk; varying vec2 vU; void main(){ vU=uv; vec2 d=uv-nk; d.x*=1.; float w=smoothstep(.015,.10,length(d*vec2(1.,1.15))); float a=roll*w; vec2 q=vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a)); float c=cos(pl.w),s=sin(pl.w); q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*HFs+pl.xy; gl_Position=projectionMatrix*viewMatrix*vec4(q,0.,1.); }",dS=`precision highp float; varying vec2 vU; uniform sampler2D fA,fB,pA,pB,dA; uniform float t,op,pitch,smile,mo,mw,wide; uniform vec2 bl,gz; uniform vec4 bA,bB,s0,s1; uniform vec4 eA[2],eB[2],mA,mB; uniform vec3 lA,lB; uniform vec2 fc; uniform vec4 hs[3]; uniform float cA,cB;
${qr}
vec4 T(sampler2D m,vec2 p){ vec2 k=step(vec2(0.),p)*step(p,vec2(1.)); return texture2D(m,p)*k.x*k.y; }
float ell(vec2 p,vec4 e,float s){ vec2 d=(p-e.xy)/(e.zw*s); return dot(d,d); }
${Jp}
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
  vec4 dd=texture2D(dA,q); vec2 fl=(dd.rg*255.-128.)/1700.; vec4 A=look(fA,pA,xA,xbA,q-t*fl,bA,eA[0],eA[1],mA,lA,iA[0],iA[1]); A=hairA(A,cA,q-t*fl); if(t>.004){ vec4 B=look(fB,pB,xB,xbB,q+(1.-t)*fl,bB,eB[0],eB[1],mB,lB,iB[0],iB[1]); B=hairA(B,cB,q+(1.-t)*fl); A=mix(A,B,mix(t,smoothstep(mix(.36,.47,xc),mix(.64,.53,xc),t),xk)); } gl_FragColor=A*op; }`,va=(e,t,n)=>new Promise((i,s)=>R1.load(xa+e,r=>{r.colorSpace=Re,r.premultiplyAlpha=!n,r.flipY=!1,r.generateMipmaps=!!t,r.minFilter=t?_s:en,i(r)},void 0,()=>s(new Error("\u982D\u90E8 "+e+" \u8B80\u53D6\u5931\u6557")))),xa=Ds.get("hd")?Ds.get("hd")+"/":"head/";async function pS(){Fi=await(await fetch(xa+"m.json?v15")).json();let e=Fi.n,t=e>>1,n=[...Array(e).keys()].sort((r,o)=>Math.abs(r-t)-Math.abs(o-t)),i=0,s=async()=>{for(;i<n.length;){let r=n[i++],o=String(r).padStart(2,"0");[Bi.f[r],Bi.p[r],Bi.d[r]]=await Promise.all([va("f"+o+".webp?v15",1),va("p"+o+".webp?v15",0),va("d"+o+".png?v15",0,1)])}};await Promise.all([s(),s(),s(),s(),Qp(xa+"x/"),eu(xa)])}var xl=null,Of=null;async function P1(e){let t=e===1;t&&!xl&&(xl=(async()=>{let i=Fi.n,s=[],r=[],o=0,a=async()=>{for(;o<i;){let l=o++,h=String(l).padStart(2,"0");[s[l],r[l]]=await Promise.all([va("../headS/f"+h+".webp?s1",1),va("../headS/d"+h+".png?s1",0,1)])}},[c]=await Promise.all([eu(xa+"../headS/",!1),a(),a(),a(),a()]);return{f:s,d:r,hm:c}})().catch(i=>{throw xl=null,i})),Of=Of||{f:Bi.f,d:Bi.d,hm:di.hm.value};let n=t?await xl:Of;(jt.hair.s|0)===e&&(Bi.f=n.f,Bi.d=n.d,di.hm.value=n.hm)}var cr=()=>({value:new Jt}),Bf=()=>({value:new F}),kf=()=>({value:new Qt}),pn=e=>({value:e||0});function mS(){return Object.assign(ie,{fA:pn(null),fB:pn(null),pA:pn(null),pB:pn(null),dA:pn(null),t:pn(),op:pn(1),pitch:pn(),smile:pn(),mo:pn(),mw:pn(1),wide:pn(),bl:kf(),gz:kf(),bA:cr(),bB:cr(),s0:cr(),s1:cr(),eA:{value:[new Jt,new Jt]},eB:{value:[new Jt,new Jt]},mA:cr(),mB:cr(),lA:Bf(),lB:Bf(),fc:kf(),hs:{value:[0,1,2].map(()=>new Jt)},...jp(),...di,cA:pn(),cB:pn(),pl:cr(),sway:Bf(),roll:pn(),HFs:pn(Yf),nk:{value:new Qt(...Fi.neck)}}),Rl("head",jf(0,0,1,1,36,36),fS,dS,ie)}function L1(e){let t=Fi.yaw,n=ne(e*57.2958,t[0],t[Fi.n-1]),i=0;for(;i<Fi.n-2&&t[i+1]<=n;)i++;let s=(n-t[i])/(t[i+1]-t[i]),r=(a,c)=>{ie["f"+c].value=Bi.f[a],ie["p"+c].value=Bi.p[a],ie["b"+c].value.set(...Fi.box[a]);let l=Fi.pts[a],h=ie["e"+c].value;im(ie,c,l),["eL","eR"].forEach((u,f)=>l[u]?h[f].set(...l[u].slice(0,4)):h[f].set(0,0,0,0)),ie["m"+c].value.set(...l.m.slice(0,4)),ie["l"+c].value.set(l.eL?l.eL[4]:l.eR[4],l.eR?l.eR[4]:l.eL[4],l.m[4])};r(i,"A"),r(i+1,"B"),ie.cA.value=i,ie.cB.value=i+1,ie.dA.value=Bi.d[i],ie.t.value=s,tm(ie,i,i+1);let o=Fi.pts[i];ie.fc.value.set(.5+(o.m[0]-.5)*.35,.44)}var rs={b0:{value:new Jt},b1:{value:new Jt}},gS=`uniform vec4 b0,b1; vec2 bodyP(vec2 p){ float leg=1.-smoothstep(860.,2230.,p.y); vec2 q=p; float up=1.-smoothstep(700.,1010.,p.y);
  float hipw=clamp(leg,0.,1.); float e=(p.x-784.)/270.; float z=150.*sqrt(max(0.,1.-e*e)); 
  q.x=784.+(q.x-784.)*mix(1.,cos(b0.w),up)+z*sin(b0.w)*up*.55; q.x+=(q.x-784.)*b1.x*.010*(1.-smoothstep(640.,860.,p.y))*smoothstep(420.,560.,p.y); q.y-=b1.x*3.2*up;
  float a=b0.z*up+b1.y*(1.-smoothstep(420.,900.,p.y)); vec2 c=vec2(784.,900.); vec2 d=q-c; q=c+vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a));
  q.x+=b0.x*hipw; q.y+=b0.y*hipw; float knee=exp(-pow((p.y-1560.)/330.,2.)); q.x+=(p.x>784.?1.:-1.)*b0.y*.35*knee; return q; }`;function zf(e,t,n,i="",s={}){let r=Ns.parts[t];return Rl(e,jf(...r.slice(0,4),...n),gS+`uniform vec4 sp; varying vec2 vU; void main(){ vU=uv; vec2 p=position.xy; vec2 o=vec2(0.); ${i} vec2 q=bodyP(p)+o; gl_Position=projectionMatrix*viewMatrix*vec4(q,0.,1.); }`,C1,{map:{value:Tl[t]},...$f(t),op:{value:1},sp:{value:new Jt},...rs,...s})}function Sl(e,t){let{b0:n,b1:i}={b0:rs.b0.value,b1:rs.b1.value},s=(_,g,p)=>Ln(_,g,p),r=1-s(860,2230,t),o=1-s(700,1010,t),a=(e-784)/270,c=150*Math.sqrt(Math.max(0,1-a*a)),l=784+(e-784)*ki(1,Math.cos(n.w),o)+c*Math.sin(n.w)*o*.55,h=t;l+=(l-784)*i.x*.01*(1-s(640,860,t))*s(420,560,t),h-=i.x*3.2*o;let u=n.z*o+i.y*(1-s(420,900,t)),f=l-784,m=h-900;return l=784+f*Math.cos(u)-m*Math.sin(u),h=900+f*Math.sin(u)+m*Math.cos(u),[l+n.x*r,h+n.y*r,u]}function _S(e,t,n){let i=Ns.parts[t];return Rl(e,jf(...i.slice(0,4),1,1),"uniform mat3 M; varying vec2 vU; void main(){ vU=uv; vec3 q=M*vec3(position.xy,1.); gl_Position=projectionMatrix*viewMatrix*vec4(q.xy,0.,1.); }",n||C1,{map:{value:Tl[t]},...$f("C"),op:{value:1},M:{value:new Ft}})}var Gf=.57,mo=54,xi=9;function x1(e,t,n){let i=new _n,s=Ns.arms[t],r=[],o=[],a=[],c=s.L+s.m0+s.m1;for(let l=0;l<=mo;l++)for(let h=0;h<xi;h++)r.push(h/(xi-1),l/mo),a.push(l/mo*c-s.m0);for(let l=0;l<mo;l++)for(let h=0;h<xi-1;h++){let u=l*xi+h;o.push(u,u+1,u+xi,u+1,u+xi+1,u+xi)}return i.setAttribute("position",new Be(new Float32Array((mo+1)*xi*3),3)),i.setAttribute("uv",new We(r,2)),i.setAttribute("len",new We(a,1)),i.setIndex(o),Rl(e,i,"attribute float len; varying vec2 vU; varying float vL; void main(){ vU=uv; vL=len; gl_Position=projectionMatrix*viewMatrix*vec4(position.xy,0.,1.); }",Zf+`varying float vL; uniform float s0; void main(){ float w=smoothstep(s0,s0+${t==="armB"?"5.":t==="armC"||t==="armD"?"40.":"70."},vL); vec2 dx=dFdx(vU)*.33,dy=dFdy(vU)*.33; gl_FragColor=W((texture2D(map,vU+dx+dy)+texture2D(map,vU-dx+dy)+texture2D(map,vU+dx-dy)+texture2D(map,vU-dx-dy))*.25)*op*${n?"w":"(w<1.?1.:0.)"}; }`,{map:{value:Tl[t]},...$f(t),op:{value:1},s0:{value:s.L*({armB:.34,armC:.02,armD:.02}[t]||.3)}})}function vS(e,t,n,i,s,r,o,a,c,l,h,u,f){let m=t.L,_=m*Gf,g=mo,p=m+t.m0+t.m1,d=t.R,E=P=>r+(o-r)*Ln(_-d,_+d,P)+(a-o)*Ln(m-70,m+14,P),x=[],w=[],L=[],R=0,A=0,Z=4,y=[[0,0]];for(let P=0;P<m+20;P+=Z){let O=P<_?c:l,G=E(P+Z/2);R+=Math.cos(G)*Z*O,A+=Math.sin(G)*Z*O,y.push([R,A])}let S=P=>{let O=ne(P/Z,0,y.length-1.001),G=Math.floor(O),W=O-G;return[ki(y[G][0],y[G+1][0],W),ki(y[G][1],y[G+1][1],W)]},[D,Y]=S(m),H=h-D,T=u-Y;for(let P=0;P<=g;P++){let O=P/g*p-t.m0,G;if(O<0)G=[Math.cos(r)*O,Math.sin(r)*O];else{G=S(Math.min(O,m+18));let B=Ln(0,m,O);G=[G[0]+H*B,G[1]+T*B]}let W=E(O),X=Math.sin(W),J=-Math.cos(W),$=(E(O+10)-E(O-10))/20/(O<_?c:l),it=ki(1,f/t.endw,Ln(m-95,m-4,O));for(let B=0;B<xi;B++){let q=(B/(xi-1)*2-1)*t.hw*it,Q=Math.abs($)>1e-5?.82/Math.abs($):1e9;if(q*$>0||Q>1e8,-q*$<0,q*$<0){let ht=Math.abs(q);ht>Q*.5&&(q=Math.sign(q)*(Q*.5+Q*.5*(1-Math.exp(-(ht-Q*.5)/(Q*.5)))))}let nt=i+G[0]+X*q,ot=s+G[1]+J*q;for(let ht of e)ht.geometry.attributes.position.setXYZ(P*xi+B,784+n*nt,ot,0)}}for(let P of e)P.geometry.attributes.position.needsUpdate=!0}var y1={},I1={value:0},go=[[],[],[],[]],yl="ABCD",xS=["\u6F51\u6F06\u8857\u982D","\u590F\u65E5\u7D04\u6703","\u6A5F\u7532\u6230\u8863","\u5168\u9ED1\u526A\u88C1"],_o=0,Kf=e=>{_o=e,I1.value=e,go.forEach((t,n)=>t.forEach(i=>i.visible=n===e)),jt.fit=e};function yS(){ie.bk=null;for(let e of"LR")go.forEach((t,n)=>t.push(x1("a"+n+"b"+e,"arm"+yl[n],0)));go.forEach((e,t)=>e.push(zf("body"+t,"body"+yl[t],[30,60]))),mS(),Ma.headOrder=()=>Oi.head.renderOrder;{let e=zf("collar","collarC",[8,4]);e.renderOrder=Oi.head.renderOrder+.5,go[2].push(e);let t=zf("collarD","collarD",[8,4]);t.renderOrder=e.renderOrder,go[3].push(t)}for(let e of"LR"){go.forEach((t,n)=>t.push(x1("a"+n+"f"+e,"arm"+yl[n],1)));for(let t of U1)(y1[t+e]=_S("h_"+t+e,"h_"+t,Zf+"uniform float cuff; void main(){ vec4 c=texture2D(map,vU); vec3 k=c.rgb/max(c.a,.01); float l=dot(k,vec3(.25,.45,.3)); if(cuff>2.5){ float b=smoothstep(.10,.30,k.b-max(k.r,k.g*.9)); gl_FragColor=vec4(mix(k,vec3(.10,.10,.12)+l*.12,b)*c.a,c.a)*op; return; } if(cuff>1.5){ float d=smoothstep(.30,.62,l); vec3 n=mix(vec3(.045,.045,.12),mix(vec3(.125,.130,.29),vec3(.24,.26,.50),smoothstep(.74,.97,l)),d); gl_FragColor=vec4(wearC(n,2)*c.a,c.a)*op; return; } float b=smoothstep(.10,.30,k.b-max(k.r,k.g*.9))*cuff; vec3 t=mix(vec3(.80,.36,.42),vec3(1.,.74,.74),smoothstep(.12,.42,l)); gl_FragColor=vec4(mix(k,t,b)*c.a,c.a)*op; }")).visible=!1,y1[t+e].material.uniforms.cuff=I1}Kf(Ds.has("fit")?+Ds.get("fit")-1:jt.fit||0)}var Ml=null,U1=["open","wave","v","fist","heart","thumb","point","rest"],Qf=(e,t,n,i,s,r)=>new Ft().set(e,t,n,i,s,r,0,0,1),Hf=(e,t)=>Qf(1,0,e,0,1,t),MS=e=>Qf(Math.cos(e),-Math.sin(e),0,Math.sin(e),Math.cos(e),0),M1=(e,t)=>Qf(e,0,0,0,t,0),b1=(...e)=>e.reduce((t,n)=>t.clone().multiply(n)),ga={h:"rest",th:1.4,k:1,fx:.14,fy:.985,a:.03},ur={idle:{},wave:{n:"\u63EE\u624B",L:{h:"wave",th:1.34,k:.95,fx:.25,fy:-.93,a:.05,wv:1},smile:.7,roll:.05,t:3.8},v:{n:"\u6BD4\u8036",L:{h:"v",th:1.42,k:.94,fx:-.06,fy:-.94,a:-.06},smile:.9,roll:-.07,wink:"L",t:3.6,hip:-5},heart:{n:"\u624B\u6307\u611B\u5FC3",L:{h:"heart",th:1.42,k:.94,fx:-.14,fy:-.9,a:-.05},smile:.85,roll:-.06,t:3.6,hip:4},both:{n:"\u96D9\u624B\u611B\u5FC3",L:{h:"heart",th:1.4,k:.94,fx:-.1,fy:-.9,a:.03},R:1,smile:1,roll:.04,t:3.6},cheer:{n:"\u52A0\u6CB9",L:{h:"fist",th:1.38,k:.94,fx:.02,fy:-.86,a:.03,pump:1},R:1,smile:.8,jaw:.4,t:3.4},thumb:{n:"\u8B9A",L:{h:"thumb",th:1.42,k:.94,fx:-.1,fy:-.74,a:-.06},smile:.7,wink:"R",roll:.05,t:3.4},point:{n:"\u6CE8\u610F",L:{h:"point",th:1.4,k:.94,fx:.05,fy:-.92,a:-.04},brow:.5,roll:.04,t:3.4},side:{n:"\u770B\u53F3\u908A",yaw:.74,roll:-.03,smile:.3,t:2.8},prof:{n:"\u5074\u81C9",yaw:1.33,smile:.2,t:3.2},sideL:{n:"\u770B\u5DE6\u908A",yaw:-.74,roll:.03,smile:.3,t:2.8},profL:{n:"\u5DE6\u5074\u81C9",yaw:-1.33,smile:.2,t:3.2},hair:{n:"\u64A5\u982D\u9AEE",L:{h:"open",th:1.02,k:.92,fx:-.24,fy:-.95,a:-.26},roll:.08,yaw:-.2,smile:.2,t:3.8,hip:5}},S1=["side","wave","sideL","prof","heart","side","v","sideL","point","prof","both","side","thumb"],Ne={mode:"auto",pose:"idle",t0:0,i:0,hold:!1},vo={t:0},xo=(e,t)=>{Ne.pose=e,Ne.t0=vo.t,Ne.hold=!!t},Us=new _l(new URL("../vendor/mediapipe/",location.href).href),Ni=null,E1=1.4,bS=()=>{let e=vo.t-E1;return e>.32&&(E1=vo.t+1.7+Math.random()*3.2*(Math.random()<.18?.07:1)),e<0?0:e<.08?e/.08:e<.12?1:ne(1-(e-.12)/.18,0,1)},SS={L:{h:"rest"},R:{h:"rest"}},w1={L:["rest",0],R:["rest",0]};function ES(e){let t=e.flex.map((r,o)=>o?ne(r.c[0],0,2)+r.c[1]+r.c[2]:0),n=r=>t[r]<1.35,i=r=>t[r]>2,s=e.flex[0];return n(1)&&n(2)&&i(3)&&i(4)?"v":n(1)&&i(2)&&i(3)?"point":i(2)&&i(3)&&i(4)&&t[1]>1.2&&t[1]<2.6&&s.c[0]>.25?"heart":i(1)&&i(2)&&i(3)&&i(4)?s.c[1]<.35&&s.sp>-.15?"thumb":"fist":n(1)&&n(2)&&n(3)&&n(4)&&t[1]+t[2]+t[3]+t[4]<2?"wave":"open"}var _a={},A1={};function wS(e,t,n,i,s,r,o){let a=A1[e]||(A1[e]={th:1.2,k:1});{let x=Math.hypot(t,n),w=(i+s)*.985;x>w&&(t*=w/x,n*=w/x)}let c=ki(1.2,ne(1.3+Math.min(n,0)*.0035,-.5,1.34),r),l=ki(1,.86,r),h=1e9,u=a.th,f=a.k;for(let x=0;x<=50;x++){let w=-.95+x*.05;for(let L=0;L<=8;L++){let R=.64+L*.045,A=Math.cos(w)*i*R,Z=Math.sin(w)*i*R,y=Math.hypot(t-A,n-Z)/s,S=Math.max(0,y-1),D=Math.max(0,ki(.9,.7,r)-y),Y=Math.abs(Math.atan2(Math.sin(Math.atan2(n-Z,t-A)-w),Math.cos(Math.atan2(n-Z,t-A)-w))),H=S*S*90+D*D*30+(w-c)**2*.7+(l-R)**2*1.6+Math.max(0,Y-2.45)**2*6+(w-a.th)**2*.2;H<h&&(h=H,u=w,f=R)}}let m=1-Math.exp(-o*13);a.th+=(u-a.th)*m,a.k+=(f-a.k)*m;let _=i*a.k,g=Math.cos(a.th)*_,p=Math.sin(a.th)*_,d=Math.hypot(t-g,n-p)||1,E=ne(d,s*.55,s*1.06);return{up:a.th,a1:_,ex:g,ey:p,wx:g+(t-g)/d*E,wy:p+(n-p)/d*E}}function AS(e){let t=vo.t,n=Ne.mode==="cam"&&Us.st.t&&performance.now()-Us.st.t<900,i=n?Us.st.face:null,s=ur[Ne.pose]||{},r=t-Ne.t0;!Ne.hold&&Ne.pose!=="idle"&&r>(s.t||3)&&(xo("idle"),s={}),Ne.mode==="auto"&&Ne.pose==="idle"&&r>4.8&&(xo(S1[Ne.i]),Ne.i=(Ne.i+1)%S1.length,s=ur[Ne.pose]);let o=n?{}:s,a=(o.yaw||0)+ss(t*.6,1)*.16,c=ss(t*.5,4)*.07,l=(o.roll||0)+ss(t*.5,7)*.045,h=ss(t*.55,2)*7+(o.hip||0),u=null,f=0;if(i){Ni||(Ni={pitch:i.pitch,x:i.x,y:i.y}),Ni.pitch+=(i.pitch-Ni.pitch)*e*.02;{let H=i.yaw,T=Math.abs(H);a=Math.sign(H)*ne(T*1.05+Math.max(0,T-.38)*1.1,0,1.36)}c=ne(-(i.pitch-Ni.pitch)*1.05,-.42,.42)*-1,l=ne(-i.roll,-.42,.42),u=g1(i.B),h=ne((i.x-Ni.x)*170,-60,60),f=ne(-(i.y-Ni.y)*120,-10,42)}let m=i?5:1.15;a=Ce("y",a,e,m),c=Ce("p",c,e,m),l=Ce("r",l,e,m),h=Ce("hx",h,e,2.2),f=Ce("dy",f,e,2.2);let _=Ce("by",ne(a*.5,-.34,.34),e,1.6),g=Math.sin(t*1.5)*.5+.5;rs.b0.value.set(h,Math.abs(h)*.1+Math.max(f,0)+2,Ce("ba",h*8e-4+l*.1,e,1.8),_),rs.b1.value.set(g,l*.1,0,0);let[p,d,E]=Sl(...lS),x=l*.92;Jf.rot.value.set(a,c,0),L1(a),ie.pitch.value=-c,ie.roll.value=x,ie.pl.value.set(p,d,0,E*.8);let w=p/Yf+a*.16+l*.42,L=(Math.max(0,ss(t*.45,11))*16+Math.sin(t*2.6)*2)/900,R=-x*.16;for(let H=0;H<3;H++){let T=Ce("f"+H,w,e,1.45-.12*H,.32)-w,P=Ce("g"+H,w,e,.95-.06*H,.26)-w,O=L*(.8+.35*Math.sin(t*1.7+H));ie.hs.value[H].set(ne(T*.36,-.034,.034)+R*.5-O*.5,ne(P*.36,-.046,.046)+R*.55-O*.8,0,0)}{let H=rs.b0.value.x;for(let T of"LR")if(Oi["strap"+T]){let P=Ce("st"+T,H*6+ss(t*.7,T==="L"?1:4)*24,e,.8,.18)-H*6;Oi["strap"+T].material.uniforms.sp.value.set(ne(-P*.35,-60,60)-L*400,ne(-P*.2,-40,40)-L*500,0,0)}}let A=u;if(!A){let H=bS(),T=o.wink&&r>.7&&r<2.3;A={blinkL:T&&o.wink==="L"?1:H,blinkR:T&&o.wink==="R"?1:H,smile:o.smile??.18,jaw:o.jaw?o.jaw*(.5+.5*Math.sin(r*7)):0,puck:0,fun:0,wide:0,browUp:o.brow||(o.smile>.6?.4:0),browDn:0,wideEye:0,frown:0,gx:Math.round(ss(t*.45,9)*1.6)*.22,gy:0}}{let H=window.__talk;H&&performance.now()-H.t<400&&(A={...A,jaw:H.jaw,wide:H.wide||0,puck:H.puck||0,fun:0,smile:Math.max(A.smile||0,.22)})}A=em(ie,A,Ne.ex,Ce,e,t,a,!!u);let Z=Ce("smi",A.smile,e,4),y=Ce("gx",ne(A.gx+a*.25,-1,1),e,6),S=Ce("gy",ne(A.gy,-1,1),e,6),D=Ce("jaw",A.jaw,e,9),Y=(H,T)=>ne(Ce("o"+H,T,e,14),0,1);ie.bl.value.set(Y("L",A.blinkR),Y("R",A.blinkL)),ie.gz.value.set(-y*.011,S*.007),ie.smile.value=Z*(1-ne(D*3,0,1)*.6)-A.frown*.5,ie.mo.value=ne(Ln(.03,.62,D),0,1),ie.mw.value=Ce("mw",1+A.wide*.18+Z*.1-A.puck*.32-A.fun*.2,e,9);for(let H of"LR"){let T=H==="R",P=T?1:-1,O=Ns.arms["arm"+yl[_o]],G=[166,172,158,150][_o],W=[470,474,468,489][_o],X=O.L*Gf,J=O.L*(1-Gf),$=ga;o.L&&(H==="L"||o.R)&&($=o.L);let it=$.th,B=$.k,q=$.fx,Q=$.fy,st=$.a,nt=$.h,ot=1,ht=Sl(784+P*G,W),mt=(ht[0]-784)*P,bt=ht[1];if($===ga&&(it+=ss(t*.45,T?3:5)*.012),$.wv){let wt=Math.sin((r-.9)*7.2)*Ln(.8,1.2,r)*(1-Ln(2.5,3.1,r));st+=wt*.17,q+=wt*.035}if($.pump&&(Q+=Math.sin(r*6.5)*.035*Ln(.8,1.2,r)),n){let wt=Us.st.hands[T?"L":"R"];if($=ga,{th:it,k:B,fx:q,fy:Q}=ga,st=ga.a,nt="rest",wt&&i){ot=3;let le=560*i.z/40,Pe=(dr,Mo)=>Mo*Math.tanh(dr/Mo),re=p+Pe((wt.img[0]-i.x)*le,600),Fe=d-60-Pe((wt.img[1]-i.y)*le,760)+70,Ve=wS(H,Math.max((re-(784+P*G))*P,-170),Fe-W,X,J,Ln(430,230,Fe-W),e);it=Ve.up,B=Ve.a1/X,q=(Ve.wx-Ve.ex)/J,Q=(Ve.wy-Ve.ey)/J;let Fs=ES(wt),zi=w1[H];Fs===zi[0]?zi[1]=0:(zi[1]+=e)>.1&&(zi[0]=Fs,zi[1]=0),nt=zi[0]==="rest"?"open":zi[0],st=Math.atan2(wt.u[0]*P,wt.u[1]),wt.u[1]<-.35&&(nt="rest",st=Math.atan2(-wt.u[0]*P,-wt.u[1]))}else w1[H][0]="rest"}let I=Math.hypot(q,Q);I>1&&(q/=I,Q/=I);let Yt=Math.sqrt(Math.max(0,1-q*q-Q*Q)),at=_a[H]||(_a[H]=[q,Q,Yt]),xt=Math.acos(ne(at[0]*q+at[1]*Q+at[2]*Yt,-1,1)),ut=Ln(.6,2.2,xt)*2,Zt=[Ce("fx"+H,q*(1-ut*.35),e,ot),Ce("fy"+H,Q,e,ot),Ce("fz"+H,Yt+ut,e,ot)],Pt=Math.hypot(...Zt)||1;_a[H]=Zt.map(wt=>wt/Pt);let b=Ce("th"+H,it-ut*.05,e,ot*1.25),v=Ce("uk"+H,B,e,ot*1.25),N=_a[H][0],tt=_a[H][1],K=Math.hypot(N,tt)||.001,et=Math.sqrt(K*K*.96+.04);N*=et/K,tt*=et/K;let St=Math.cos(b)*X*v,dt=Math.sin(b)*X*v,_t=St+N*J,Lt=dt+tt*J,Ot=Math.atan2(tt,N),j=SS[H],se=tt>.12,Dt=nt;nt!=="rest"&&se&&Q<.12&&(Dt="rest"),nt==="rest"&&!se&&j.h!=="rest"&&(Dt=j.h),Dt!==j.h&&(j.o=j.h,j.f=0),j.f=Math.min(1,(j.f??1)+e/.11),j.h=Dt;let Bt=Ns.parts["h_"+Dt],Tt=Dt==="rest",vt=wt=>{for(;wt>Math.PI;)wt-=2*Math.PI;for(;wt<-Math.PI;)wt+=2*Math.PI;return wt},kt=1-Ln(.34,.8,et),Kt=wt=>{let le=wt?Math.PI/2:-Math.PI/2;return Ot+vt(le-Ot)*kt},me=Kt(Tt),Vt=Tt?me-Math.PI/2:me+Math.PI/2,rt=Dt===nt,C=Ce("wo"+H,rt?ne(vt(st-Vt),-.34,.34)*Ln(.55,.9,et):0,e,ot*2.6),ft=Ot+C*.8,lt=.57,It=lt*ki(.6,1,Ln(.22,.88,et)),Ct="a"+_o;vS([Oi[Ct+"b"+H],Oi[Ct+"f"+H]],O,P,mt,bt,b,Ot,ft,v,et,_t,Lt,87*lt);let ce=b1(Hf(784,0),M1(P,1));for(let wt of U1){let le=Oi["h_"+wt+H],Pe=wt===Dt,re=j.f<1&&wt===j.o;if(le.visible=Pe||re,!le.visible)continue;let Fe=wt==="rest",Ve=Ns.parts["h_"+wt],Fs=(Fe?Kt(1)-Math.PI/2:Kt(0)+Math.PI/2)+C;le.material.uniforms.op.value=Pe?1:1-j.f,le.material.uniforms.M.value.copy(b1(ce,Hf(mt+_t,bt+Lt),MS(Fs),M1(Fe?lt:-lt,It*(Pe?ki(.86,1,j.f):1)),Hf(-Ve[4],-Ve[5])))}}}var TS={full:[784,1300,3020],half:[784,640,1330],face:[784,275,640]},ya="full",vi=[784,1300,3020],yo=1,hr=[0,0];function Wf(e,t){ya=e,yo=1,hr=[0,0],t&&(vi=El()),document.querySelectorAll("[data-view]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.view===e))}function El(){let[e,t,n]=TS[ya],i=innerWidth/innerHeight,s={full:1150,half:1e3,face:560}[ya];return[e+hr[0],t+hr[1],Math.max(n,s/i)*yo]}var Ma=new bc(Al,!0,"../gear/"),wl=Yf/.362,T1=new _e().makeScale(wl,-wl,1),po={v:new F},RS=new Ft;window.__GEAR=Ma;window.__look=jt;function CS(e){let t=(a,c,l)=>new Bn().setFromAxisAngle(new F(0,0,1),l).multiply(new Bn().setFromEuler(new Mi(a,c,0,"YXZ"))),n=(a,c)=>new F(a/wl,-c/wl,0),i=Sl(784,672),s=Sl(784,1001),r=rs.b0.value.w,o={head:{p:n(ie.pl.value.x,ie.pl.value.y),q:t(ie.pitch.value,Jf.rot.value.x,-(ie.roll.value+ie.pl.value.w)),c:n(0,0)},back:{p:n(i[0],i[1]),q:t(0,r*1.5,-i[2])},hip:{p:n(s[0],s[1]),q:t(0,r*1.1+.5,-s[2]*.5)}};if(e>1e-4){let a=po.p?o.back.p.clone().sub(po.p).multiplyScalar(1/e).clampLength(0,4):new F;po.p=o.back.p.clone(),po.v.lerp(a,1-Math.exp(-e*10)),Ma.step(Math.min(e,.06),{x:po.v.x*2.2,y:po.v.y*2.2,z:0})}Ma.place(o,{r:RS,toC:new F(0,0,1)},T1),Ml&&(Ml.show((jt.hair.s|0)===2),Ml.step(Math.min(e,.05),o.head.p,o.head.q,o.back.q,T1,Math.max(0,ss(vo.t*.45,11))*1.2))}function D1(e){CS(e>1?1/30:e);let t=El(),n=1-Math.exp(-e*8);vi=vi.map((c,l)=>ki(c,t[l],n));let i=vi[2],s=i*innerWidth/innerHeight;ar.left=-s/2,ar.right=s/2,ar.top=-i/2,ar.bottom=i/2,ar.position.set(vi[0],vi[1],5),ar.updateProjectionMatrix(),fr.clear(),fr.render(Al,ar);let r=Math.max(1,El.full()/i);ed.draw(e,ne(-(vi[0]-784)/500,-1,1)*-1,ne((vi[1]-1370)/1100*.35,-1,1),Math.min(r,4.4));let o=Me("gsh"),a=(2262-(vi[1]-i/2))/i;o.style.cssText=`left:${50+(784+rs.b0.value.x*.35-vi[0])/s*100}%;top:${a*100}%;width:${760/s*100}%;opacity:${or[k1].sh}`}El.full=()=>Math.max(3020,1150/(innerWidth/innerHeight));function N1(){fr.setPixelRatio(Math.min(devicePixelRatio,2)),fr.setSize(innerWidth,innerHeight,!1)}function Xf(e){e=ne(e,.001,.06),vo.t+=e,Ne.mode==="cam"&&Us.step(performance.now()),AS(e)}var qf=0,F1=!0;function O1(e){if(!F1)return;requestAnimationFrame(O1);let t=(e-qf)/1e3;qf=e,Xf(t),D1(ne(t,0,.06))}var lr=new Map,bl=0;Me("view").addEventListener("pointerdown",e=>{lr.set(e.pointerId,[e.clientX,e.clientY]),Me("view").setPointerCapture(e.pointerId)});var B1=e=>{lr.delete(e.pointerId),bl=0};Me("view").addEventListener("pointerup",B1);Me("view").addEventListener("pointercancel",B1);Me("view").addEventListener("pointermove",e=>{let t=lr.get(e.pointerId);if(!t||window.__app&&ya!=="full")return;let n=vi[2]/innerHeight;if(lr.size===1&&(hr[0]=ne(hr[0]-(e.clientX-t[0])*n,-600,600),hr[1]=ne(hr[1]-(e.clientY-t[1])*n,-1100,1100)),lr.set(e.pointerId,[e.clientX,e.clientY]),lr.size===2){let[i,s]=[...lr.values()],r=Math.hypot(i[0]-s[0],i[1]-s[1]);bl&&(yo=ne(yo*bl/r,.25,1.6)),bl=r}});Me("view").addEventListener("wheel",e=>{e.preventDefault(),!(window.__app&&ya!=="full")&&(yo=ne(yo*Math.exp(e.deltaY*.0012),.25,1.6))},{passive:!1});var td=async e=>{if(Ne.mode==="cam"&&e!=="cam"&&Us.stop(),Ne.mode=e,document.body.dataset.mode=e,document.querySelectorAll("[data-mode-btn]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.modeBtn===e)),Me("cam").hidden=e!=="cam",xo("idle"),Ni=null,In(""),e==="cam")try{await Us.start(Me("cam"),In),Ni=null,In("\u8ACB\u6B63\u5C0D\u93E1\u982D\u5750\u597D\uFF0C\u8209\u624B\u4E5F\u6293\u5F97\u5230"),setTimeout(()=>In(""),3500)}catch(t){let n=t.name==="NotAllowedError";await td("auto"),In(n?"\u651D\u5F71\u6A5F\u88AB\u64CB\u4F4F\u4E86\uFF1A\u9EDE\u7DB2\u5740\u5217\u5DE6\u908A\u7684\u9396\u982D \u2192 \u6B0A\u9650 \u2192 \u651D\u5F71\u6A5F\u6539\u6210\u5141\u8A31\uFF0C\u518D\u6309\u4E00\u6B21":t.name==="NotFoundError"?"\u627E\u4E0D\u5230\u651D\u5F71\u6A5F":"\u958B\u4E0D\u8D77\u4F86\uFF1A"+t.message)}};document.querySelectorAll("[data-mode-btn]").forEach(e=>e.onclick=()=>td(e.dataset.modeBtn));document.querySelectorAll("[data-view]").forEach(e=>e.onclick=()=>Wf(e.dataset.view));for(let e in ur)if(ur[e].n){let t=document.createElement("button");t.textContent=ur[e].n,t.onclick=()=>{Ne.mode!=="pose"&&td("pose"),xo(e,!0),document.querySelectorAll("#poses button").forEach(n=>n.setAttribute("aria-pressed",n===t))},Me("poses").append(t)}var ed=new vl("../bg/"),k1="room",PS=Object.keys(or),z1=async e=>{or[e]||(e="room"),k1=e,await ed.set(e),document.querySelectorAll("[data-scene-btn]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.sceneBtn===e))};for(let e of PS){let t=document.createElement("button");t.textContent=or[e].n,t.dataset.sceneBtn=e,t.onclick=()=>z1(e).catch(n=>In(n.message)),Me("scenes").append(t)}Me("bgb").onclick=()=>{let e=document.body.classList.toggle("scenes");Me("bgb").setAttribute("aria-pressed",e)};var LS=async e=>{try{e===1&&In("\u8F09\u5165\u9AEE\u578B\u2026"),await P1(e),In("")}catch(t){jt.hair.s=0,In("\u9AEE\u578B\u8F09\u5165\u5931\u6557\uFF1A"+t.message),IS()}},IS=cm(Me("looks"),{style:LS,fit:()=>_o,setFit:Kf,fits:xS,acc:su,toggle:e=>Ma.toggle(e)});Me("lkb").onclick=()=>{let e=document.body.classList.toggle("looks");Me("lkb").setAttribute("aria-pressed",e)};nm(Me("exps"),()=>Ne.ex||"none",e=>Ne.ex=e);Me("exb").onclick=()=>{let e=document.body.classList.toggle("exps");Me("exb").setAttribute("aria-pressed",e)};Me("recal").onclick=()=>{Ni=null,In("\u5DF2\u91CD\u65B0\u6821\u6B63\u6B63\u9762"),setTimeout(()=>In(""),1500)};Me("hide").onclick=()=>document.body.classList.add("clean");Me("show").onclick=()=>document.body.classList.remove("clean");addEventListener("resize",N1);(async()=>{try{In("\u8F09\u5165\u5716\u5C64\u2026"),Ns=await(await fetch("parts/meta.json?v8")).json();let e=await Promise.all([pS(),...Object.keys(Ns.parts).filter(t=>/^(h_|strap|body)/.test(t)).concat(["armA","armB","armC","armD","collarC","collarD"]).map(hS)]);yS(),Ml=new Sc(Al,!0,"../gear/lock.webp?l1",()=>Oi.head.renderOrder),Ds.has("hair")&&(jt.hair.s=+Ds.get("hair")),(jt.hair.s|0)===1&&await P1(1).catch(()=>{jt.hair.s=0}),await z1(Ds.get("bg")||"room"),N1(),Wf("full",!0);for(let t=0;t<40;t++)Xf(1/30);In(""),document.body.classList.add("ready"),window.__gest=t=>{ur[t]&&xo(t)},window.__poses=Object.entries(ur).filter(t=>t[1].n).map(([t,n])=>[t,n.n]),window.__s={HU:ie,setHead:L1,tick:Xf,draw:D1,setView:Wf,st:Ne,play:t=>xo(t,!0),U:Jf,MESH:Oi,tr:Us,BU:rs,setFit:Kf,bg:ed},requestAnimationFrame(t=>{qf=t,O1(t)})}catch(e){In("\u8F09\u5165\u5931\u6557\uFF1A"+e.message)}})();window.__stop=()=>F1=!1;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
