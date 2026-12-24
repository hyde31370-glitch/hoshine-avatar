(()=>{var c1=0,wd=1,l1=2;var Jf=1,h1=2,Oi=3,ss=0,mn=1,ti=2;var es=0,Er=1,Ad=2,Td=3,Rd=4,xh=5,Ds=100,u1=101,d1=102,Cd=103,Pd=104,f1=200,$a=201,p1=202,m1=203,Bl=204,Tr=205,g1=206,_1=207,v1=208,x1=209,y1=210,M1=211,b1=212,S1=213,E1=214,w1=0,A1=1,T1=2,Ca=3,R1=4,C1=5,P1=6,L1=7,$f=0,I1=1,U1=2,ns=0,D1=1,N1=2,F1=3,O1=4,B1=5,k1=6;var Kf=300,Rr=301,Cr=302,kl=303,zl=304,Ka=306,Vl=1e3,ei=1001,Hl=1002,cn=1003,Ld=1004;var al=1005;var en=1006,z1=1007;var rs=1008;var is=1009,V1=1010,H1=1011,yh=1012,jf=1013,Qi=1014,ts=1015,go=1016,Qf=1017,tp=1018,Fs=1020,G1=1021,ni=1023,W1=1024,X1=1025,Os=1026,Pr=1027,q1=1028,ep=1029,Y1=1030,np=1031,ip=1033,cl=33776,ll=33777,hl=33778,ul=33779,Id=35840,Ud=35841,Dd=35842,Nd=35843,sp=36196,Fd=37492,Od=37496,Bd=37808,kd=37809,zd=37810,Vd=37811,Hd=37812,Gd=37813,Wd=37814,Xd=37815,qd=37816,Yd=37817,Zd=37818,Jd=37819,$d=37820,Kd=37821,dl=36492,jd=36494,Qd=36495,Z1=36283,tf=36284,ef=36285,nf=36286;var Pa=2300,La=2301,fl=2302,sf=2400,rf=2401,of=2402;var rp=3e3,Bs=3001,J1=3200,$1=3201,K1=0,j1=1,Ke="",$e="srgb",ii="srgb-linear",Mh="display-p3",ja="display-p3-linear",Ia="linear",fe="srgb",Ua="rec709",Da="p3";var sr=7680;var af=519,Q1=512,t_=513,e_=514,op=515,n_=516,i_=517,s_=518,r_=519,cf=35044;var lf="300 es",Gl=1035,ki=2e3,Na=2001,os=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pl=Math.PI/180,Wl=180/Math.PI;function Eo(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[e&255]+Qe[e>>8&255]+Qe[e>>16&255]+Qe[e>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[n&63|128]+Qe[n>>8&255]+"-"+Qe[n>>16&255]+Qe[n>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function pn(e,t,n){return Math.max(t,Math.min(n,e))}function o_(e,t){return(e%t+t)%t}function ml(e,t,n){return(1-n)*e+n*t}function hf(e){return(e&e-1)===0&&e!==0}function Xl(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function co(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function fn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Jt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(pn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class e{constructor(t,n,i,s,r,o,a,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l)}set(t,n,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],m=i[5],_=i[8],g=s[0],p=s[3],f=s[6],E=s[1],x=s[4],A=s[7],P=s[2],R=s[5],w=s[8];return r[0]=o*g+a*E+c*P,r[3]=o*p+a*x+c*R,r[6]=o*f+a*A+c*w,r[1]=l*g+h*E+d*P,r[4]=l*p+h*x+d*R,r[7]=l*f+h*A+d*w,r[2]=u*g+m*E+_*P,r[5]=u*p+m*x+_*R,r[8]=u*f+m*A+_*w,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return n*o*h-n*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,m=l*r-o*c,_=n*d+i*u+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=d*g,t[1]=(s*l-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(h*n-s*c)*g,t[5]=(s*r-a*n)*g,t[6]=m*g,t[7]=(i*c-l*n)*g,t[8]=(o*n-i*r)*g,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(gl.makeScale(t,n)),this}rotate(t){return this.premultiply(gl.makeRotation(-t)),this}translate(t,n){return this.premultiply(gl.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new zt;function ap(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function _o(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function a_(){let e=_o("canvas");return e.style.display="block",e}var uf={};function po(e){e in uf||(uf[e]=!0,console.warn(e))}var df=new zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ff=new zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),oa={[ii]:{transfer:Ia,primaries:Ua,toReference:e=>e,fromReference:e=>e},[$e]:{transfer:fe,primaries:Ua,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[ja]:{transfer:Ia,primaries:Da,toReference:e=>e.applyMatrix3(ff),fromReference:e=>e.applyMatrix3(df)},[Mh]:{transfer:fe,primaries:Da,toReference:e=>e.convertSRGBToLinear().applyMatrix3(ff),fromReference:e=>e.applyMatrix3(df).convertLinearToSRGB()}},c_=new Set([ii,ja]),oe={enabled:!0,_workingColorSpace:ii,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!c_.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let i=oa[t].toReference,s=oa[n].fromReference;return s(i(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return oa[e].primaries},getTransfer:function(e){return e===Ke?Ia:oa[e].transfer}};function wr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function _l(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var rr,Fa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rr===void 0&&(rr=_o("canvas")),rr.width=t.width,rr.height=t.height;let i=rr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=rr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=_o("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wr(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(wr(n[i]/255)*255):n[i]=wr(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},l_=0,Oa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=Eo(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vl(s[o].image)):r.push(vl(s[o]))}else r=vl(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function vl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Fa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var h_=0,Vn=class e extends os{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ei,s=ei,r=en,o=rs,a=ni,c=is,l=e.DEFAULT_ANISOTROPY,h=Ke){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=Eo(),this.name="",this.source=new Oa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(po("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Bs?$e:Ke),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vl:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vl:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return po("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===$e?Bs:rp}set encoding(t){po("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Bs?$e:Ke}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Kf;Vn.DEFAULT_ANISOTROPY=1;var ie=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],m=c[5],_=c[9],g=c[2],p=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(l+1)/2,A=(m+1)/2,P=(f+1)/2,R=(h+u)/4,w=(d+g)/4,Y=(_+p)/4;return x>A&&x>P?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=R/i,r=w/i):A>P?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=R/s,r=Y/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=w/r,s=Y/r),this.set(i,s,r,n),this}let E=Math.sqrt((p-_)*(p-_)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(p-_)/E,this.y=(d-g)/E,this.z=(u-h)/E,this.w=Math.acos((l+m+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends os{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new ie(0,0,t,n),this.scissorTest=!1,this.viewport=new ie(0,0,t,n);let s={width:t,height:n,depth:1};i.encoding!==void 0&&(po("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Bs?$e:Ke),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,n,i=1){(this.width!==t||this.height!==n||this.depth!==i)&&(this.width=t,this.height=n,this.depth=i,this.texture.image.width=t,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);return this.texture.source=new Oa(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class extends ql{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ba=class extends Vn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yl=class extends Vn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],m=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[n+0]=c,t[n+1]=l,t[n+2]=h,t[n+3]=d;return}if(a===1){t[n+0]=u,t[n+1]=m,t[n+2]=_,t[n+3]=g;return}if(d!==g||c!==u||l!==m||h!==_){let p=1-a,f=c*u+l*m+h*_+d*g,E=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let P=Math.sqrt(x),R=Math.atan2(P,f*E);p=Math.sin(p*R)/P,a=Math.sin(a*R)/P}let A=a*E;if(c=c*p+u*A,l=l*p+m*A,h=h*p+_*A,d=d*p+g*A,p===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=P,l*=P,h*=P,d*=P}}t[n]=c,t[n+1]=l,t[n+2]=h,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],u=r[o+1],m=r[o+2],_=r[o+3];return t[n]=a*_+h*d+c*m-l*u,t[n+1]=c*_+h*u+l*d-a*m,t[n+2]=l*_+h*m+a*u-c*d,t[n+3]=h*_-a*d-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),u=c(i/2),m=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*m*_,this._y=l*m*d-u*h*_,this._z=l*h*_+u*m*d,this._w=l*h*d-u*m*_;break;case"YXZ":this._x=u*h*d+l*m*_,this._y=l*m*d-u*h*_,this._z=l*h*_-u*m*d,this._w=l*h*d+u*m*_;break;case"ZXY":this._x=u*h*d-l*m*_,this._y=l*m*d+u*h*_,this._z=l*h*_+u*m*d,this._w=l*h*d-u*m*_;break;case"ZYX":this._x=u*h*d-l*m*_,this._y=l*m*d+u*h*_,this._z=l*h*_-u*m*d,this._w=l*h*d+u*m*_;break;case"YZX":this._x=u*h*d+l*m*_,this._y=l*m*d+u*h*_,this._z=l*h*_-u*m*d,this._w=l*h*d-u*m*_;break;case"XZY":this._x=u*h*d-l*m*_,this._y=l*m*d-u*h*_,this._z=l*h*_+u*m*d,this._w=l*h*d+u*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],h=n[6],d=n[10],u=i+a+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-n;return this._w=m*o+n*this._w,this._x=m*i+n*this._x,this._y=m*s+n*this._y,this._z=m*r+n*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-n)*h)/l,u=Math.sin(n*h)/l;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=Math.random(),n=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(n*Math.cos(s),i*Math.sin(r),i*Math.cos(r),n*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(pf.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(pf.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*n-r*s),d=2*(r*i-o*n);return this.x=n+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xl.copy(this).projectOnVector(t),this.sub(xl)}reflect(t){return this.sub(xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(pn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new O,pf=new as,ks=class{constructor(t=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Kn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Kn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Kn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lo),ca.subVectors(this.max,lo),or.subVectors(t.a,lo),ar.subVectors(t.b,lo),cr.subVectors(t.c,lo),Zi.subVectors(ar,or),Ji.subVectors(cr,ar),Cs.subVectors(or,cr);let n=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-Cs.z,Cs.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,Cs.z,0,-Cs.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-Cs.y,Cs.x,0];return!yl(n,or,ar,cr,ca)||(n=[1,0,0,0,1,0,0,0,1],!yl(n,or,ar,cr,ca))?!1:(la.crossVectors(Zi,Ji),n=[la.x,la.y,la.z],yl(n,or,ar,cr,ca))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ii=[new O,new O,new O,new O,new O,new O,new O,new O],Kn=new O,aa=new ks,or=new O,ar=new O,cr=new O,Zi=new O,Ji=new O,Cs=new O,lo=new O,ca=new O,la=new O,Ps=new O;function yl(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Ps.fromArray(e,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),c=t.dot(Ps),l=n.dot(Ps),h=i.dot(Ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var u_=new ks,ho=new O,Ml=new O,vo=class{constructor(t=new O,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):u_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);let n=ho.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(ho,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(Ml)),this.expandByPoint(ho.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ui=new O,bl=new O,ha=new O,$i=new O,Sl=new O,ua=new O,El=new O,Zl=class{constructor(t=new O,n=new O(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ui.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,n),Ui.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){bl.copy(t).add(n).multiplyScalar(.5),ha.copy(n).sub(t).normalize(),$i.copy(this.origin).sub(bl);let r=t.distanceTo(n)*.5,o=-this.direction.dot(ha),a=$i.dot(this.direction),c=-$i.dot(ha),l=$i.lengthSq(),h=Math.abs(1-o*o),d,u,m,_;if(h>0)if(d=o*c-a,u=o*a-c,_=r*h,d>=0)if(u>=-_)if(u<=_){let g=1/h;d*=g,u*=g,m=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*c)+l;else u<=-_?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l):u<=_?(d=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bl).addScaledVector(ha,u),m}intersectSphere(t,n){Ui.subVectors(t.center,this.origin);let i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,n,i,s,r){Sl.subVectors(n,t),ua.subVectors(i,t),El.crossVectors(Sl,ua);let o=this.direction.dot(El),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,t);let c=a*this.direction.dot(ua.crossVectors($i,ua));if(c<0)return null;let l=a*this.direction.dot(Sl.cross($i));if(l<0||c+l>o)return null;let h=-a*$i.dot(El);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class e{constructor(t,n,i,s,r,o,a,c,l,h,d,u,m,_,g,p){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l,h,d,u,m,_,g,p)}set(t,n,i,s,r,o,a,c,l,h,d,u,m,_,g,p){let f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=_,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*d,_=a*h,g=a*d;n[0]=c*h,n[4]=-c*d,n[8]=l,n[1]=m+_*l,n[5]=u-g*l,n[9]=-a*c,n[2]=g-u*l,n[6]=_+m*l,n[10]=o*c}else if(t.order==="YXZ"){let u=c*h,m=c*d,_=l*h,g=l*d;n[0]=u+g*a,n[4]=_*a-m,n[8]=o*l,n[1]=o*d,n[5]=o*h,n[9]=-a,n[2]=m*a-_,n[6]=g+u*a,n[10]=o*c}else if(t.order==="ZXY"){let u=c*h,m=c*d,_=l*h,g=l*d;n[0]=u-g*a,n[4]=-o*d,n[8]=_+m*a,n[1]=m+_*a,n[5]=o*h,n[9]=g-u*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){let u=o*h,m=o*d,_=a*h,g=a*d;n[0]=c*h,n[4]=_*l-m,n[8]=u*l+g,n[1]=c*d,n[5]=g*l+u,n[9]=m*l-_,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){let u=o*c,m=o*l,_=a*c,g=a*l;n[0]=c*h,n[4]=g-u*d,n[8]=_*d+m,n[1]=d,n[5]=o*h,n[9]=-a*h,n[2]=-l*h,n[6]=m*d+_,n[10]=u-g*d}else if(t.order==="XZY"){let u=o*c,m=o*l,_=a*c,g=a*l;n[0]=c*h,n[4]=-d,n[8]=l*h,n[1]=u*d+g,n[5]=o*h,n[9]=m*d-_,n[2]=_*d-m,n[6]=a*h,n[10]=g*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(d_,t,f_)}lookAt(t,n,i){let s=this.elements;return Tn.subVectors(t,n),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ki.crossVectors(i,Tn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ki.crossVectors(i,Tn)),Ki.normalize(),da.crossVectors(Tn,Ki),s[0]=Ki.x,s[4]=da.x,s[8]=Tn.x,s[1]=Ki.y,s[5]=da.y,s[9]=Tn.y,s[2]=Ki.z,s[6]=da.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],m=i[13],_=i[2],g=i[6],p=i[10],f=i[14],E=i[3],x=i[7],A=i[11],P=i[15],R=s[0],w=s[4],Y=s[8],M=s[12],S=s[1],U=s[5],Z=s[9],H=s[13],C=s[2],L=s[6],k=s[10],G=s[14],X=s[3],W=s[7],K=s[11],$=s[15];return r[0]=o*R+a*S+c*C+l*X,r[4]=o*w+a*U+c*L+l*W,r[8]=o*Y+a*Z+c*k+l*K,r[12]=o*M+a*H+c*G+l*$,r[1]=h*R+d*S+u*C+m*X,r[5]=h*w+d*U+u*L+m*W,r[9]=h*Y+d*Z+u*k+m*K,r[13]=h*M+d*H+u*G+m*$,r[2]=_*R+g*S+p*C+f*X,r[6]=_*w+g*U+p*L+f*W,r[10]=_*Y+g*Z+p*k+f*K,r[14]=_*M+g*H+p*G+f*$,r[3]=E*R+x*S+A*C+P*X,r[7]=E*w+x*U+A*L+P*W,r[11]=E*Y+x*Z+A*k+P*K,r[15]=E*M+x*H+A*G+P*$,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],m=t[14],_=t[3],g=t[7],p=t[11],f=t[15];return _*(+r*c*d-s*l*d-r*a*u+i*l*u+s*a*m-i*c*m)+g*(+n*c*m-n*l*u+r*o*u-s*o*m+s*l*h-r*c*h)+p*(+n*l*d-n*a*m-r*o*d+i*o*m+r*a*h-i*l*h)+f*(-s*a*h-n*c*d+n*a*u+s*o*d-i*o*u+i*c*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],m=t[11],_=t[12],g=t[13],p=t[14],f=t[15],E=d*p*l-g*u*l+g*c*m-a*p*m-d*c*f+a*u*f,x=_*u*l-h*p*l-_*c*m+o*p*m+h*c*f-o*u*f,A=h*g*l-_*d*l+_*a*m-o*g*m-h*a*f+o*d*f,P=_*d*c-h*g*c-_*a*u+o*g*u+h*a*p-o*d*p,R=n*E+i*x+s*A+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/R;return t[0]=E*w,t[1]=(g*u*r-d*p*r-g*s*m+i*p*m+d*s*f-i*u*f)*w,t[2]=(a*p*r-g*c*r+g*s*l-i*p*l-a*s*f+i*c*f)*w,t[3]=(d*c*r-a*u*r-d*s*l+i*u*l+a*s*m-i*c*m)*w,t[4]=x*w,t[5]=(h*p*r-_*u*r+_*s*m-n*p*m-h*s*f+n*u*f)*w,t[6]=(_*c*r-o*p*r-_*s*l+n*p*l+o*s*f-n*c*f)*w,t[7]=(o*u*r-h*c*r+h*s*l-n*u*l-o*s*m+n*c*m)*w,t[8]=A*w,t[9]=(_*d*r-h*g*r-_*i*m+n*g*m+h*i*f-n*d*f)*w,t[10]=(o*g*r-_*a*r+_*i*l-n*g*l-o*i*f+n*a*f)*w,t[11]=(h*a*r-o*d*r-h*i*l+n*d*l+o*i*m-n*a*m)*w,t[12]=P*w,t[13]=(h*g*s-_*d*s+_*i*u-n*g*u-h*i*p+n*d*p)*w,t[14]=(_*a*s-o*g*s-_*i*c+n*g*c+o*i*p-n*a*p)*w,t[15]=(o*d*s-h*a*s+h*i*c-n*d*c-o*i*u+n*a*u)*w,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,h=o+o,d=a+a,u=r*l,m=r*h,_=r*d,g=o*h,p=o*d,f=a*d,E=c*l,x=c*h,A=c*d,P=i.x,R=i.y,w=i.z;return s[0]=(1-(g+f))*P,s[1]=(m+A)*P,s[2]=(_-x)*P,s[3]=0,s[4]=(m-A)*R,s[5]=(1-(u+f))*R,s[6]=(p+E)*R,s[7]=0,s[8]=(_+x)*w,s[9]=(p-E)*w,s[10]=(1-(u+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);let l=1/r,h=1/o,d=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,n.setFromRotationMatrix(jn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=ki){let c=this.elements,l=2*r/(n-t),h=2*r/(i-s),d=(n+t)/(n-t),u=(i+s)/(i-s),m,_;if(a===ki)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Na)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=ki){let c=this.elements,l=1/(n-t),h=1/(i-s),d=1/(o-r),u=(n+t)*l,m=(i+s)*h,_,g;if(a===ki)_=(o+r)*d,g=-2*d;else if(a===Na)_=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},lr=new O,jn=new nn,d_=new O(0,0,0),f_=new O(1,1,1),Ki=new O,da=new O,Tn=new O,mf=new nn,gf=new as,ka=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(n){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ka.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},p_=0,_f=new O,hr=new as,Di=new nn,fa=new O,uo=new O,m_=new O,g_=new as,vf=new O(1,0,0),xf=new O(0,1,0),yf=new O(0,0,1),__={type:"added"},v_={type:"removed"},si=class e extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=Eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new O,n=new ka,i=new as,s=new O(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nn},normalMatrix:{value:new zt}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return hr.setFromAxisAngle(t,n),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,n){return hr.setFromAxisAngle(t,n),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(vf,t)}rotateY(t){return this.rotateOnAxis(xf,t)}rotateZ(t){return this.rotateOnAxis(yf,t)}translateOnAxis(t,n){return _f.copy(t).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(vf,t)}translateY(t){return this.translateOnAxis(xf,t)}translateZ(t){return this.translateOnAxis(yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?fa.copy(t):fa.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(uo,fa,this.up):Di.lookAt(fa,uo,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Di),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(__)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(v_)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,m_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,g_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++){let r=n[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(n){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};si.DEFAULT_UP=new O(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new O,Ni=new O,wl=new O,Fi=new O,ur=new O,dr=new O,Mf=new O,Al=new O,Tl=new O,Rl=new O,pa=!1,yr=class e{constructor(t=new O,n=new O,i=new O){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Qn.subVectors(t,n),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Qn.subVectors(s,n),Ni.subVectors(i,n),wl.subVectors(t,n);let o=Qn.dot(Qn),a=Qn.dot(Ni),c=Qn.dot(wl),l=Ni.dot(Ni),h=Ni.dot(wl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(l*c-a*h)*u,_=(o*h-a*c)*u;return r.set(1-m-_,_,m)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getUV(t,n,i,s,r,o,a,c){return pa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),pa=!0),this.getInterpolation(t,n,i,s,r,o,a,c)}static getInterpolation(t,n,i,s,r,o,a,c){return this.getBarycoord(t,n,i,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static isFrontFacing(t,n,i,s){return Qn.subVectors(i,n),Ni.subVectors(t,n),Qn.cross(Ni).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),Qn.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,i,s,r){return pa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),pa=!0),e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,i),dr.subVectors(r,i),Al.subVectors(t,i);let c=ur.dot(Al),l=dr.dot(Al);if(c<=0&&l<=0)return n.copy(i);Tl.subVectors(t,s);let h=ur.dot(Tl),d=dr.dot(Tl);if(h>=0&&d<=h)return n.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),n.copy(i).addScaledVector(ur,o);Rl.subVectors(t,r);let m=ur.dot(Rl),_=dr.dot(Rl);if(_>=0&&m<=_)return n.copy(r);let g=m*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),n.copy(i).addScaledVector(dr,a);let p=h*_-m*d;if(p<=0&&d-h>=0&&m-_>=0)return Mf.subVectors(r,s),a=(d-h)/(d-h+(m-_)),n.copy(s).addScaledVector(Mf,a);let f=1/(p+g+u);return o=g*f,a=u*f,n.copy(i).addScaledVector(ur,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Cl(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ee=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=oe.workingColorSpace){return this.r=t,this.g=n,this.b=i,oe.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=oe.workingColorSpace){if(t=o_(t,1),n=pn(n,0,1),i=pn(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Cl(o,r,t+1/3),this.g=Cl(o,r,t),this.b=Cl(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,n=$e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=$e){let i=cp[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}copyLinearToSRGB(t){return this.r=_l(t.r),this.g=_l(t.g),this.b=_l(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return oe.fromWorkingColorSpace(tn.copy(this),t),Math.round(pn(tn.r*255,0,255))*65536+Math.round(pn(tn.g*255,0,255))*256+Math.round(pn(tn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=oe.workingColorSpace){oe.fromWorkingColorSpace(tn.copy(this),n);let i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,n=oe.workingColorSpace){return oe.fromWorkingColorSpace(tn.copy(this),n),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=$e){oe.fromWorkingColorSpace(tn.copy(this),t);let n=tn.r,i=tn.g,s=tn.b;return t!==$e?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+n,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ji),t.getHSL(ma);let i=ml(ji.h,ma.h,n),s=ml(ji.s,ma.s,n),r=ml(ji.l,ma.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new ee;ee.NAMES=cp;var x_=0,Lr=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=Eo(),this.name="",this.type="Material",this.blending=Er,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=Tr,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(i.blending=this.blending),this.side!==ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Tr&&(i.blendDst=this.blendDst),this.blendEquation!==Ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ca&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==af&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Va=class extends Lr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=$f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new O,ga=new Jt,gn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=cf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ts,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ga.fromBufferAttribute(this,n),ga.applyMatrix3(t),this.setXY(n,ga.x,ga.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Be.fromBufferAttribute(this,n),Be.applyMatrix3(t),this.setXYZ(n,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Be.fromBufferAttribute(this,n),Be.applyMatrix4(t),this.setXYZ(n,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Be.fromBufferAttribute(this,n),Be.applyNormalMatrix(t),this.setXYZ(n,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Be.fromBufferAttribute(this,n),Be.transformDirection(t),this.setXYZ(n,Be.x,Be.y,Be.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=co(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=fn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=co(n,this.array)),n}setX(t,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=co(n,this.array)),n}setY(t,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=co(n,this.array)),n}setZ(t,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=co(n,this.array)),n}setW(t,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=fn(n,this.array),i=fn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=fn(n,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=fn(n,this.array),i=fn(i,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cf&&(t.usage=this.usage),t}};var Ha=class extends gn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ga=class extends gn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var _n=class extends gn{constructor(t,n,i){super(new Float32Array(t),n,i)}};var y_=0,kn=new nn,Pl=new si,fr=new O,Rn=new ks,fo=new ks,Ze=new O,mi=class e extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=Eo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ap(t)?Ga:Ha)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,n,i){return kn.makeTranslation(t,n,i),this.applyMatrix4(kn),this}scale(t,n,i){return kn.makeScale(t,n,i),this.applyMatrix4(kn),this}lookAt(t){return Pl.lookAt(t),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new _n(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ks);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Rn.min,fo.min),Rn.expandByPoint(Ze),Ze.addVectors(Rn.max,fo.max),Rn.expandByPoint(Ze)):(Rn.expandByPoint(fo.min),Rn.expandByPoint(fo.max))}Rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ze));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ze.fromBufferAttribute(a,l),c&&(fr.fromBufferAttribute(t,l),Ze.add(fr)),s=Math.max(s,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=n.position.array,r=n.normal.array,o=n.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let S=0;S<a;S++)l[S]=new O,h[S]=new O;let d=new O,u=new O,m=new O,_=new Jt,g=new Jt,p=new Jt,f=new O,E=new O;function x(S,U,Z){d.fromArray(s,S*3),u.fromArray(s,U*3),m.fromArray(s,Z*3),_.fromArray(o,S*2),g.fromArray(o,U*2),p.fromArray(o,Z*2),u.sub(d),m.sub(d),g.sub(_),p.sub(_);let H=1/(g.x*p.y-p.x*g.y);isFinite(H)&&(f.copy(u).multiplyScalar(p.y).addScaledVector(m,-g.y).multiplyScalar(H),E.copy(m).multiplyScalar(g.x).addScaledVector(u,-p.x).multiplyScalar(H),l[S].add(f),l[U].add(f),l[Z].add(f),h[S].add(E),h[U].add(E),h[Z].add(E))}let A=this.groups;A.length===0&&(A=[{start:0,count:i.length}]);for(let S=0,U=A.length;S<U;++S){let Z=A[S],H=Z.start,C=Z.count;for(let L=H,k=H+C;L<k;L+=3)x(i[L+0],i[L+1],i[L+2])}let P=new O,R=new O,w=new O,Y=new O;function M(S){w.fromArray(r,S*3),Y.copy(w);let U=l[S];P.copy(U),P.sub(w.multiplyScalar(w.dot(U))).normalize(),R.crossVectors(Y,U);let H=R.dot(h[S])<0?-1:1;c[S*4]=P.x,c[S*4+1]=P.y,c[S*4+2]=P.z,c[S*4+3]=H}for(let S=0,U=A.length;S<U;++S){let Z=A[S],H=Z.start,C=Z.count;for(let L=H,k=H+C;L<k;L+=3)M(i[L+0]),M(i[L+1]),M(i[L+2])}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new gn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,d=new O;if(t)for(let u=0,m=t.count;u<m;u+=3){let _=t.getX(u+0),g=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(n,_),r.fromBufferAttribute(n,g),o.fromBufferAttribute(n,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=n.count;u<m;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Ze.fromBufferAttribute(t,n),Ze.normalize(),t.setXYZ(n,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),m=0,_=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?m=c[g]*a.data.stride+a.offset:m=c[g]*h;for(let f=0;f<h;f++)u[_++]=l[m++]}return new gn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);n.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],m=t(u,i);c.push(m)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(n));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(n))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bf=new nn,Ls=new Zl,_a=new vo,Sf=new O,pr=new O,mr=new O,gr=new O,Ll=new O,va=new O,xa=new Jt,ya=new Jt,Ma=new Jt,Ef=new O,wf=new O,Af=new O,ba=new O,Sa=new O,zn=class extends si{constructor(t=new mi,n=new Va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Ll.fromBufferAttribute(d,t),o?va.addScaledVector(Ll,h):va.addScaledVector(Ll.sub(n),h))}n.add(va)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(_a.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(_a,Sf)===null||Ls.origin.distanceToSquared(Sf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(bf),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Ls)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=u.length;_<g;_++){let p=u[_],f=o[p.materialIndex],E=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let A=E,P=x;A<P;A+=3){let R=a.getX(A),w=a.getX(A+1),Y=a.getX(A+2);s=Ea(this,f,t,i,l,h,d,R,w,Y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,n.push(s))}}else{let _=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let p=_,f=g;p<f;p+=3){let E=a.getX(p),x=a.getX(p+1),A=a.getX(p+2);s=Ea(this,o,t,i,l,h,d,E,x,A),s&&(s.faceIndex=Math.floor(p/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=u.length;_<g;_++){let p=u[_],f=o[p.materialIndex],E=Math.max(p.start,m.start),x=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let A=E,P=x;A<P;A+=3){let R=A,w=A+1,Y=A+2;s=Ea(this,f,t,i,l,h,d,R,w,Y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,n.push(s))}}else{let _=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let p=_,f=g;p<f;p+=3){let E=p,x=p+1,A=p+2;s=Ea(this,o,t,i,l,h,d,E,x,A),s&&(s.faceIndex=Math.floor(p/3),n.push(s))}}}};function M_(e,t,n,i,s,r,o,a){let c;if(t.side===mn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ss,a),c===null)return null;Sa.copy(a),Sa.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Sa);return l<n.near||l>n.far?null:{distance:l,point:Sa.clone(),object:e}}function Ea(e,t,n,i,s,r,o,a,c,l){e.getVertexPosition(a,pr),e.getVertexPosition(c,mr),e.getVertexPosition(l,gr);let h=M_(e,t,n,i,pr,mr,gr,ba);if(h){s&&(xa.fromBufferAttribute(s,a),ya.fromBufferAttribute(s,c),Ma.fromBufferAttribute(s,l),h.uv=yr.getInterpolation(ba,pr,mr,gr,xa,ya,Ma,new Jt)),r&&(xa.fromBufferAttribute(r,a),ya.fromBufferAttribute(r,c),Ma.fromBufferAttribute(r,l),h.uv1=yr.getInterpolation(ba,pr,mr,gr,xa,ya,Ma,new Jt),h.uv2=h.uv1),o&&(Ef.fromBufferAttribute(o,a),wf.fromBufferAttribute(o,c),Af.fromBufferAttribute(o,l),h.normal=yr.getInterpolation(ba,pr,mr,gr,Ef,wf,Af,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};yr.getNormal(pr,mr,gr,d.normal),h.face=d}return h}var xo=class e extends mi{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,m=0;_("z","y","x",-1,-1,i,n,t,o,r,0),_("z","y","x",1,-1,i,n,-t,o,r,1),_("x","z","y",1,1,t,i,n,s,o,2),_("x","z","y",1,-1,t,i,-n,s,o,3),_("x","y","z",1,-1,t,n,i,s,r,4),_("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new _n(l,3)),this.setAttribute("normal",new _n(h,3)),this.setAttribute("uv",new _n(d,2));function _(g,p,f,E,x,A,P,R,w,Y,M){let S=A/w,U=P/Y,Z=A/2,H=P/2,C=R/2,L=w+1,k=Y+1,G=0,X=0,W=new O;for(let K=0;K<k;K++){let $=K*U-H;for(let ot=0;ot<L;ot++){let z=ot*S-Z;W[g]=z*E,W[p]=$*x,W[f]=C,l.push(W.x,W.y,W.z),W[g]=0,W[p]=0,W[f]=R>0?1:-1,h.push(W.x,W.y,W.z),d.push(ot/w),d.push(1-K/Y),G+=1}}for(let K=0;K<Y;K++)for(let $=0;$<w;$++){let ot=u+$+L*K,z=u+$+L*(K+1),q=u+($+1)+L*(K+1),et=u+($+1)+L*K;c.push(ot,z,et),c.push(z,q,et),X+=6}a.addGroup(m,X,M),m+=X,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ir(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function an(e){let t={};for(let n=0;n<e.length;n++){let i=Ir(e[n]);for(let s in i)t[s]=i[s]}return t}function b_(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function lp(e){return e.getRenderTarget()===null?e.outputColorSpace:oe.workingColorSpace}var S_={clone:Ir,merge:an},E_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends Lr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E_,this.fragmentShader=w_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=b_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Wa=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=ki}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cn=class extends Wa{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Wl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wl*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(pl*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},_r=-90,vr=1,Jl=class extends si{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(_r,vr,t,n);s.layers=this.layers,this.add(s);let r=new Cn(_r,vr,t,n);r.layers=this.layers,this.add(r);let o=new Cn(_r,vr,t,n);o.layers=this.layers,this.add(o);let a=new Cn(_r,vr,t,n);a.layers=this.layers,this.add(a);let c=new Cn(_r,vr,t,n);c.layers=this.layers,this.add(c);let l=new Cn(_r,vr,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(let l of n)this.remove(l);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,c),t.setRenderTarget(i,4,s),t.render(n,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(d,u,m),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Xa=class extends Vn{constructor(t,n,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],n=n!==void 0?n:Rr,super(t,n,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$l=class extends zi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];n.encoding!==void 0&&(po("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Bs?$e:Ke),this.texture=new Xa(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:en}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xo(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:es});r.uniforms.tEquirect.value=n;let o=new zn(s,r),a=n.minFilter;return n.minFilter===rs&&(n.minFilter=en),new Jl(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}},Il=new O,A_=new O,T_=new zt,Bi=class{constructor(t=new O(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Il.subVectors(i,n).cross(A_.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Il),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||T_.getNormalMatrix(t),s=this.coplanarPoint(Il).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new vo,wa=new O,qa=class{constructor(t=new Bi,n=new Bi,i=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ki){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],m=s[8],_=s[9],g=s[10],p=s[11],f=s[12],E=s[13],x=s[14],A=s[15];if(i[0].setComponents(c-r,u-l,p-m,A-f).normalize(),i[1].setComponents(c+r,u+l,p+m,A+f).normalize(),i[2].setComponents(c+o,u+h,p+_,A+E).normalize(),i[3].setComponents(c-o,u-h,p-_,A-E).normalize(),i[4].setComponents(c-a,u-d,p-g,A-x).normalize(),n===ki)i[5].setComponents(c+a,u+d,p+g,A+x).normalize();else if(n===Na)i[5].setComponents(a,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hp(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function R_(e,t){let n=t.isWebGL2,i=new WeakMap;function s(l,h){let d=l.array,u=l.usage,m=d.byteLength,_=e.createBuffer();e.bindBuffer(h,_),e.bufferData(h,d,u),l.onUploadCallback();let g;if(d instanceof Float32Array)g=e.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(n)g=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=e.SHORT;else if(d instanceof Uint32Array)g=e.UNSIGNED_INT;else if(d instanceof Int32Array)g=e.INT;else if(d instanceof Int8Array)g=e.BYTE;else if(d instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,d){let u=h.array,m=h._updateRange,_=h.updateRanges;if(e.bindBuffer(d,l),m.count===-1&&_.length===0&&e.bufferSubData(d,0,u),_.length!==0){for(let g=0,p=_.length;g<p;g++){let f=_[g];n?e.bufferSubData(d,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count):e.bufferSubData(d,f.start*u.BYTES_PER_ELEMENT,u.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(n?e.bufferSubData(d,m.offset*u.BYTES_PER_ELEMENT,u,m.offset,m.count):e.bufferSubData(d,m.offset*u.BYTES_PER_ELEMENT,u.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(e.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=i.get(l);(!u||u.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=i.get(l);if(d===void 0)i.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var Kl=class e extends mi{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=n/c,m=[],_=[],g=[],p=[];for(let f=0;f<h;f++){let E=f*u-o;for(let x=0;x<l;x++){let A=x*d-r;_.push(A,-E,0),g.push(0,0,1),p.push(x/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<a;E++){let x=E+l*f,A=E+l*(f+1),P=E+1+l*(f+1),R=E+1+l*f;m.push(x,A,R),m.push(A,P,R)}this.setIndex(m),this.setAttribute("position",new _n(_,3)),this.setAttribute("normal",new _n(g,3)),this.setAttribute("uv",new _n(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P_=`#ifdef USE_ALPHAHASH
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
#endif`,L_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,D_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N_=`#ifdef USE_AOMAP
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
#endif`,F_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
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
#endif`,B_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,k_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H_=`#ifdef USE_IRIDESCENCE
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
#endif`,G_=`#ifdef USE_BUMPMAP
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
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,K_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,j_=`#define PI 3.141592653589793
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
} // validated`,Q_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tv=`vec3 transformedNormal = objectNormal;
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
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",ov=`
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
}`,av=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,hv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uv=`#ifdef USE_ENVMAP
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
#endif`,dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gv=`#ifdef USE_GRADIENTMAP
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
}`,_v=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,vv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mv=`uniform bool receiveShadow;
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
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tv=`PhysicalMaterial material;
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
#endif`,Rv=`struct PhysicalMaterial {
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
}`,Cv=`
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
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Nv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kv=`#if defined( USE_POINTS_UV )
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
#endif`,zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gv=`#ifdef USE_MORPHNORMALS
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
#endif`,Wv=`#ifdef USE_MORPHTARGETS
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
#endif`,Xv=`#ifdef USE_MORPHTARGETS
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
#endif`,qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kv=`#ifdef USE_NORMALMAP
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
#endif`,jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fx=`float getShadowMask() {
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
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Nx=`#if DEPTH_PACKING == 3200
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
}`,Fx=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define LAMBERT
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
}`,qx=`#define MATCAP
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
}`,Yx=`#define MATCAP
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
}`,Zx=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
}`,$x=`#define PHONG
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
}`,Kx=`#define PHONG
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
}`,jx=`#define STANDARD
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
}`,Qx=`#define STANDARD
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
}`,ty=`#define TOON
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
}`,ey=`#define TOON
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
}`,ny=`uniform float size;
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#include <common>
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
}`,ry=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ay=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:C_,alphahash_pars_fragment:P_,alphamap_fragment:L_,alphamap_pars_fragment:I_,alphatest_fragment:U_,alphatest_pars_fragment:D_,aomap_fragment:N_,aomap_pars_fragment:F_,batching_pars_vertex:O_,batching_vertex:B_,begin_vertex:k_,beginnormal_vertex:z_,bsdfs:V_,iridescence_fragment:H_,bumpmap_pars_fragment:G_,clipping_planes_fragment:W_,clipping_planes_pars_fragment:X_,clipping_planes_pars_vertex:q_,clipping_planes_vertex:Y_,color_fragment:Z_,color_pars_fragment:J_,color_pars_vertex:$_,color_vertex:K_,common:j_,cube_uv_reflection_fragment:Q_,defaultnormal_vertex:tv,displacementmap_pars_vertex:ev,displacementmap_vertex:nv,emissivemap_fragment:iv,emissivemap_pars_fragment:sv,colorspace_fragment:rv,colorspace_pars_fragment:ov,envmap_fragment:av,envmap_common_pars_fragment:cv,envmap_pars_fragment:lv,envmap_pars_vertex:hv,envmap_physical_pars_fragment:bv,envmap_vertex:uv,fog_vertex:dv,fog_pars_vertex:fv,fog_fragment:pv,fog_pars_fragment:mv,gradientmap_pars_fragment:gv,lightmap_fragment:_v,lightmap_pars_fragment:vv,lights_lambert_fragment:xv,lights_lambert_pars_fragment:yv,lights_pars_begin:Mv,lights_toon_fragment:Sv,lights_toon_pars_fragment:Ev,lights_phong_fragment:wv,lights_phong_pars_fragment:Av,lights_physical_fragment:Tv,lights_physical_pars_fragment:Rv,lights_fragment_begin:Cv,lights_fragment_maps:Pv,lights_fragment_end:Lv,logdepthbuf_fragment:Iv,logdepthbuf_pars_fragment:Uv,logdepthbuf_pars_vertex:Dv,logdepthbuf_vertex:Nv,map_fragment:Fv,map_pars_fragment:Ov,map_particle_fragment:Bv,map_particle_pars_fragment:kv,metalnessmap_fragment:zv,metalnessmap_pars_fragment:Vv,morphcolor_vertex:Hv,morphnormal_vertex:Gv,morphtarget_pars_vertex:Wv,morphtarget_vertex:Xv,normal_fragment_begin:qv,normal_fragment_maps:Yv,normal_pars_fragment:Zv,normal_pars_vertex:Jv,normal_vertex:$v,normalmap_pars_fragment:Kv,clearcoat_normal_fragment_begin:jv,clearcoat_normal_fragment_maps:Qv,clearcoat_pars_fragment:tx,iridescence_pars_fragment:ex,opaque_fragment:nx,packing:ix,premultiplied_alpha_fragment:sx,project_vertex:rx,dithering_fragment:ox,dithering_pars_fragment:ax,roughnessmap_fragment:cx,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:hx,shadowmap_pars_vertex:ux,shadowmap_vertex:dx,shadowmask_pars_fragment:fx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:_x,specularmap_fragment:vx,specularmap_pars_fragment:xx,tonemapping_fragment:yx,tonemapping_pars_fragment:Mx,transmission_fragment:bx,transmission_pars_fragment:Sx,uv_pars_fragment:Ex,uv_pars_vertex:wx,uv_vertex:Ax,worldpos_vertex:Tx,background_vert:Rx,background_frag:Cx,backgroundCube_vert:Px,backgroundCube_frag:Lx,cube_vert:Ix,cube_frag:Ux,depth_vert:Dx,depth_frag:Nx,distanceRGBA_vert:Fx,distanceRGBA_frag:Ox,equirect_vert:Bx,equirect_frag:kx,linedashed_vert:zx,linedashed_frag:Vx,meshbasic_vert:Hx,meshbasic_frag:Gx,meshlambert_vert:Wx,meshlambert_frag:Xx,meshmatcap_vert:qx,meshmatcap_frag:Yx,meshnormal_vert:Zx,meshnormal_frag:Jx,meshphong_vert:$x,meshphong_frag:Kx,meshphysical_vert:jx,meshphysical_frag:Qx,meshtoon_vert:ty,meshtoon_frag:ey,points_vert:ny,points_frag:iy,shadow_vert:sy,shadow_frag:ry,sprite_vert:oy,sprite_frag:ay},it={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},pi={basic:{uniforms:an([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:an([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new ee(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:an([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:an([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:an([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new ee(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:an([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:an([it.points,it.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:an([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:an([it.common,it.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:an([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:an([it.sprite,it.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:an([it.common,it.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:an([it.lights,it.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};pi.physical={uniforms:an([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Aa={r:0,b:0,g:0};function cy(e,t,n,i,s,r,o){let a=new ee(0),c=r===!0?0:1,l,h,d=null,u=0,m=null;function _(p,f){let E=!1,x=f.isScene===!0?f.background:null;x&&x.isTexture&&(x=(f.backgroundBlurriness>0?n:t).get(x)),x===null?g(a,c):x&&x.isColor&&(g(x,1),E=!0);let A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||E)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ka)?(h===void 0&&(h=new zn(new xo(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Ir(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=oe.getTransfer(x.colorSpace)!==fe,(d!==x||u!==x.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,m=e.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new zn(new Kl(2,2),new ri({name:"BackgroundMaterial",uniforms:Ir(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=oe.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,d=x,u=x.version,m=e.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function g(p,f){p.getRGB(Aa,lp(e)),i.buffers.color.setClear(Aa.r,Aa.g,Aa.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(p,f=1){a.set(p),c=f,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,g(a,c)},render:_}}function ly(e,t,n,i){let s=e.getParameter(e.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function d(C,L,k,G,X){let W=!1;if(o){let K=g(G,k,L);l!==K&&(l=K,m(l.object)),W=f(C,G,k,X),W&&E(C,G,k,X)}else{let K=L.wireframe===!0;(l.geometry!==G.id||l.program!==k.id||l.wireframe!==K)&&(l.geometry=G.id,l.program=k.id,l.wireframe=K,W=!0)}X!==null&&n.update(X,e.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,Y(C,L,k,G),X!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(X).buffer))}function u(){return i.isWebGL2?e.createVertexArray():r.createVertexArrayOES()}function m(C){return i.isWebGL2?e.bindVertexArray(C):r.bindVertexArrayOES(C)}function _(C){return i.isWebGL2?e.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function g(C,L,k){let G=k.wireframe===!0,X=a[C.id];X===void 0&&(X={},a[C.id]=X);let W=X[L.id];W===void 0&&(W={},X[L.id]=W);let K=W[G];return K===void 0&&(K=p(u()),W[G]=K),K}function p(C){let L=[],k=[],G=[];for(let X=0;X<s;X++)L[X]=0,k[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:G,object:C,attributes:{},index:null}}function f(C,L,k,G){let X=l.attributes,W=L.attributes,K=0,$=k.getAttributes();for(let ot in $)if($[ot].location>=0){let q=X[ot],et=W[ot];if(et===void 0&&(ot==="instanceMatrix"&&C.instanceMatrix&&(et=C.instanceMatrix),ot==="instanceColor"&&C.instanceColor&&(et=C.instanceColor)),q===void 0||q.attribute!==et||et&&q.data!==et.data)return!0;K++}return l.attributesNum!==K||l.index!==G}function E(C,L,k,G){let X={},W=L.attributes,K=0,$=k.getAttributes();for(let ot in $)if($[ot].location>=0){let q=W[ot];q===void 0&&(ot==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),ot==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));let et={};et.attribute=q,q&&q.data&&(et.data=q.data),X[ot]=et,K++}l.attributes=X,l.attributesNum=K,l.index=G}function x(){let C=l.newAttributes;for(let L=0,k=C.length;L<k;L++)C[L]=0}function A(C){P(C,0)}function P(C,L){let k=l.newAttributes,G=l.enabledAttributes,X=l.attributeDivisors;k[C]=1,G[C]===0&&(e.enableVertexAttribArray(C),G[C]=1),X[C]!==L&&((i.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,L),X[C]=L)}function R(){let C=l.newAttributes,L=l.enabledAttributes;for(let k=0,G=L.length;k<G;k++)L[k]!==C[k]&&(e.disableVertexAttribArray(k),L[k]=0)}function w(C,L,k,G,X,W,K){K===!0?e.vertexAttribIPointer(C,L,k,X,W):e.vertexAttribPointer(C,L,k,G,X,W)}function Y(C,L,k,G){if(i.isWebGL2===!1&&(C.isInstancedMesh||G.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let X=G.attributes,W=k.getAttributes(),K=L.defaultAttributeValues;for(let $ in W){let ot=W[$];if(ot.location>=0){let z=X[$];if(z===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){let q=z.normalized,et=z.itemSize,pt=n.get(z);if(pt===void 0)continue;let ht=pt.buffer,wt=pt.type,Rt=pt.bytesPerElement,At=i.isWebGL2===!0&&(wt===e.INT||wt===e.UNSIGNED_INT||z.gpuType===jf);if(z.isInterleavedBufferAttribute){let Xt=z.data,D=Xt.stride,He=z.offset;if(Xt.isInstancedInterleavedBuffer){for(let St=0;St<ot.locationSize;St++)P(ot.location+St,Xt.meshPerAttribute);C.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Xt.meshPerAttribute*Xt.count)}else for(let St=0;St<ot.locationSize;St++)A(ot.location+St);e.bindBuffer(e.ARRAY_BUFFER,ht);for(let St=0;St<ot.locationSize;St++)w(ot.location+St,et/ot.locationSize,wt,q,D*Rt,(He+et/ot.locationSize*St)*Rt,At)}else{if(z.isInstancedBufferAttribute){for(let Xt=0;Xt<ot.locationSize;Xt++)P(ot.location+Xt,z.meshPerAttribute);C.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Xt=0;Xt<ot.locationSize;Xt++)A(ot.location+Xt);e.bindBuffer(e.ARRAY_BUFFER,ht);for(let Xt=0;Xt<ot.locationSize;Xt++)w(ot.location+Xt,et/ot.locationSize,wt,q,et*Rt,et/ot.locationSize*Xt*Rt,At)}}else if(K!==void 0){let q=K[$];if(q!==void 0)switch(q.length){case 2:e.vertexAttrib2fv(ot.location,q);break;case 3:e.vertexAttrib3fv(ot.location,q);break;case 4:e.vertexAttrib4fv(ot.location,q);break;default:e.vertexAttrib1fv(ot.location,q)}}}}R()}function M(){Z();for(let C in a){let L=a[C];for(let k in L){let G=L[k];for(let X in G)_(G[X].object),delete G[X];delete L[k]}delete a[C]}}function S(C){if(a[C.id]===void 0)return;let L=a[C.id];for(let k in L){let G=L[k];for(let X in G)_(G[X].object),delete G[X];delete L[k]}delete a[C.id]}function U(C){for(let L in a){let k=a[L];if(k[C.id]===void 0)continue;let G=k[C.id];for(let X in G)_(G[X].object),delete G[X];delete k[C.id]}}function Z(){H(),h=!0,l!==c&&(l=c,m(l.object))}function H(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:Z,resetDefaultState:H,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:A,disableUnusedAttributes:R}}function hy(e,t,n,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,d){e.drawArrays(r,h,d),n.update(d,r,1)}function c(h,d,u){if(u===0)return;let m,_;if(s)m=e,_="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[_](r,h,d,u),n.update(d,r,u)}function l(h,d,u){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<u;_++)this.render(h[_],d[_]);else{m.multiDrawArraysWEBGL(r,h,0,d,0,u);let _=0;for(let g=0;g<u;g++)_+=d[g];n.update(_,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function uy(e,t,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext",a=n.precision!==void 0?n.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),u=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),p=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),f=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,A=o||t.has("OES_texture_float"),P=x&&A,R=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:m,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:E,vertexTextures:x,floatFragmentTextures:A,floatVertexTextures:P,maxSamples:R}}function dy(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Bi,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,m){let _=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,f=e.get(d);if(!s||_===null||_.length===0||r&&!p)r?h(null):l();else{let E=r?0:i,x=E*4,A=f.clippingState||null;c.value=A,A=h(_,u,x,m);for(let P=0;P!==x;++P)A[P]=n[P];f.clippingState=A,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,m,_){let g=d!==null?d.length:0,p=null;if(g!==0){if(p=c.value,_!==!0||p===null){let f=m+g*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<f)&&(p=new Float32Array(f));for(let x=0,A=m;x!==g;++x,A+=4)o.copy(d[x]).applyMatrix4(E,a),o.normal.toArray(p,A),p[A+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function fy(e){let t=new WeakMap;function n(o,a){return a===kl?o.mapping=Rr:a===zl&&(o.mapping=Cr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===kl||a===zl)if(t.has(o)){let c=t.get(o).texture;return n(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $l(c.height/2);return l.fromEquirectangularTexture(e,o),t.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var yo=class extends Wa{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Mr=4,Tf=[.125,.215,.35,.446,.526,.582],Ns=20,Ul=new yo,Rf=new ee,Dl=null,Nl=0,Fl=0,Us=(1+Math.sqrt(5))/2,xr=1/Us,Cf=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,Us,xr),new O(0,Us,-xr),new O(xr,0,Us),new O(-xr,0,Us),new O(Us,xr,0),new O(-Us,xr,0)],Ya=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dl,Nl,Fl),t.scissorTest=!1,Ta(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Rr||t.mapping===Cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:go,format:ni,colorSpace:ii,depthBuffer:!1},s=Pf(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=py(r)),this._blurMaterial=my(r,t,n)}return s}_compileMaterial(t){let n=new zn(this._lodPlanes[0],t);this._renderer.compile(n,Ul)}_sceneToCubeUV(t,n,i,s){let a=new Cn(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Rf),h.toneMapping=ns,h.autoClear=!1;let m=new Va({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),_=new zn(new xo,m),g=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Rf),g=!0);for(let f=0;f<6;f++){let E=f%3;E===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):E===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let x=this._cubeSize;Ta(s,E*x,f>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Rr||t.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new zn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ta(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,Ul)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Cf[(s-1)%Cf.length];this._blur(t,s-1,s,r,o)}n.autoClear=i}_blur(t,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new zn(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ns-1),g=r/_,p=isFinite(r)?1+Math.floor(h*g):Ns;p>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ns}`);let f=[],E=0;for(let w=0;w<Ns;++w){let Y=w/g,M=Math.exp(-Y*Y/2);f.push(M),w===0?E+=M:w<p&&(E+=2*M)}for(let w=0;w<f.length;w++)f[w]=f[w]/E;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=_,u.mipInt.value=x-i;let A=this._sizeLods[s],P=3*A*(s>x-Mr?s-x+Mr:0),R=4*(this._cubeSize-A);Ta(n,P,R,3*A,2*A),c.setRenderTarget(n),c.render(d,Ul)}};function py(e){let t=[],n=[],i=[],s=e,r=e-Mr+1+Tf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let c=1/a;o>e-Mr?c=Tf[o-e+Mr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,g=3,p=2,f=1,E=new Float32Array(g*_*m),x=new Float32Array(p*_*m),A=new Float32Array(f*_*m);for(let R=0;R<m;R++){let w=R%3*2/3-1,Y=R>2?0:-1,M=[w,Y,0,w+2/3,Y,0,w+2/3,Y+1,0,w,Y,0,w+2/3,Y+1,0,w,Y+1,0];E.set(M,g*_*R),x.set(u,p*_*R);let S=[R,R,R,R,R,R];A.set(S,f*_*R)}let P=new mi;P.setAttribute("position",new gn(E,g)),P.setAttribute("uv",new gn(x,p)),P.setAttribute("faceIndex",new gn(A,f)),t.push(P),s>Mr&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Pf(e,t,n){let i=new zi(e,t,n);return i.texture.mapping=Ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ta(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function my(e,t,n){let i=new Float32Array(Ns),s=new O(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bh(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function Lf(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function If(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function bh(){return`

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
	`}function gy(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===kl||c===zl,h=c===Rr||c===Cr;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return n===null&&(n=new Ya(e)),d=l?n.fromEquirectangular(a,d):n.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&s(d)){n===null&&(n=new Ya(e));let u=l?n.fromEquirectangular(a):n.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function _y(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let s=n(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vy(e,t,n,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let _ in u.attributes)t.remove(u.attributes[_]);for(let _ in u.morphAttributes){let g=u.morphAttributes[_];for(let p=0,f=g.length;p<f;p++)t.remove(g[p])}u.removeEventListener("dispose",o),delete s[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++),u}function c(d){let u=d.attributes;for(let _ in u)t.update(u[_],e.ARRAY_BUFFER);let m=d.morphAttributes;for(let _ in m){let g=m[_];for(let p=0,f=g.length;p<f;p++)t.update(g[p],e.ARRAY_BUFFER)}}function l(d){let u=[],m=d.index,_=d.attributes.position,g=0;if(m!==null){let E=m.array;g=m.version;for(let x=0,A=E.length;x<A;x+=3){let P=E[x+0],R=E[x+1],w=E[x+2];u.push(P,R,R,w,w,P)}}else if(_!==void 0){let E=_.array;g=_.version;for(let x=0,A=E.length/3-1;x<A;x+=3){let P=x+0,R=x+1,w=x+2;u.push(P,R,R,w,w,P)}}else return;let p=new(ap(u)?Ga:Ha)(u,1);p.version=g;let f=r.get(d);f&&t.remove(f),r.set(d,p)}function h(d){let u=r.get(d);if(u){let m=d.index;m!==null&&u.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function xy(e,t,n,i){let s=i.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,_){e.drawElements(r,_,a,m*c),n.update(_,r,1)}function d(m,_,g){if(g===0)return;let p,f;if(s)p=e,f="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,_,a,m*c,g),n.update(_,r,g)}function u(m,_,g){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<g;f++)this.render(m[f]/c,_[f]);else{p.multiDrawElementsWEBGL(r,_,0,a,m,0,g);let f=0;for(let E=0;E<g;E++)f+=_[E];n.update(f,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function yy(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function My(e,t){return e[0]-t[0]}function by(e,t){return Math.abs(t[1])-Math.abs(e[1])}function Sy(e,t,n){let i={},s=new Float32Array(8),r=new WeakMap,o=new ie,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=m!==void 0?m.length:0,g=r.get(h);if(g===void 0||g.count!==_){let C=function(){Z.dispose(),r.delete(h),h.removeEventListener("dispose",C)};g!==void 0&&g.texture.dispose();let E=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],Y=0;E===!0&&(Y=1),x===!0&&(Y=2),A===!0&&(Y=3);let M=h.attributes.position.count*Y,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let U=new Float32Array(M*S*4*_),Z=new Ba(U,M,S,_);Z.type=ts,Z.needsUpdate=!0;let H=Y*4;for(let L=0;L<_;L++){let k=P[L],G=R[L],X=w[L],W=M*S*4*L;for(let K=0;K<k.count;K++){let $=K*H;E===!0&&(o.fromBufferAttribute(k,K),U[W+$+0]=o.x,U[W+$+1]=o.y,U[W+$+2]=o.z,U[W+$+3]=0),x===!0&&(o.fromBufferAttribute(G,K),U[W+$+4]=o.x,U[W+$+5]=o.y,U[W+$+6]=o.z,U[W+$+7]=0),A===!0&&(o.fromBufferAttribute(X,K),U[W+$+8]=o.x,U[W+$+9]=o.y,U[W+$+10]=o.z,U[W+$+11]=X.itemSize===4?o.w:1)}}g={count:_,texture:Z,size:new Jt(M,S)},r.set(h,g),h.addEventListener("dispose",C)}let p=0;for(let E=0;E<u.length;E++)p+=u[E];let f=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(e,"morphTargetBaseInfluence",f),d.getUniforms().setValue(e,"morphTargetInfluences",u),d.getUniforms().setValue(e,"morphTargetsTexture",g.texture,n),d.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}else{let m=u===void 0?0:u.length,_=i[h.id];if(_===void 0||_.length!==m){_=[];for(let x=0;x<m;x++)_[x]=[x,0];i[h.id]=_}for(let x=0;x<m;x++){let A=_[x];A[0]=x,A[1]=u[x]}_.sort(by);for(let x=0;x<8;x++)x<m&&_[x][1]?(a[x][0]=_[x][0],a[x][1]=_[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(My);let g=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let x=0;x<8;x++){let A=a[x],P=A[0],R=A[1];P!==Number.MAX_SAFE_INTEGER&&R?(g&&h.getAttribute("morphTarget"+x)!==g[P]&&h.setAttribute("morphTarget"+x,g[P]),p&&h.getAttribute("morphNormal"+x)!==p[P]&&h.setAttribute("morphNormal"+x,p[P]),s[x]=R,f+=R):(g&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let E=h.morphTargetsRelative?1:1-f;d.getUniforms().setValue(e,"morphTargetBaseInfluence",E),d.getUniforms().setValue(e,"morphTargetInfluences",s)}}return{update:c}}function Ey(e,t,n,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:o}}var Za=class extends Vn{constructor(t,n,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:Os,h!==Os&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Os&&(i=Qi),i===void 0&&h===Pr&&(i=Fs),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:cn,this.minFilter=c!==void 0?c:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},up=new Vn,dp=new Za(1,1);dp.compareFunction=op;var fp=new Ba,pp=new Yl,mp=new Xa,Uf=[],Df=[],Nf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function Nr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Uf[s];if(r===void 0&&(r=new Float32Array(s),Uf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Ge(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function We(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Qa(e,t){let n=Df[t];n===void 0&&(n=new Int32Array(t),Df[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function wy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ay(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ge(n,t))return;e.uniform2fv(this.addr,t),We(n,t)}}function Ty(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ge(n,t))return;e.uniform3fv(this.addr,t),We(n,t)}}function Ry(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ge(n,t))return;e.uniform4fv(this.addr,t),We(n,t)}}function Cy(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ge(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),We(n,t)}else{if(Ge(n,i))return;Of.set(i),e.uniformMatrix2fv(this.addr,!1,Of),We(n,i)}}function Py(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ge(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),We(n,t)}else{if(Ge(n,i))return;Ff.set(i),e.uniformMatrix3fv(this.addr,!1,Ff),We(n,i)}}function Ly(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ge(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),We(n,t)}else{if(Ge(n,i))return;Nf.set(i),e.uniformMatrix4fv(this.addr,!1,Nf),We(n,i)}}function Iy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Uy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ge(n,t))return;e.uniform2iv(this.addr,t),We(n,t)}}function Dy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ge(n,t))return;e.uniform3iv(this.addr,t),We(n,t)}}function Ny(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ge(n,t))return;e.uniform4iv(this.addr,t),We(n,t)}}function Fy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Oy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ge(n,t))return;e.uniform2uiv(this.addr,t),We(n,t)}}function By(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ge(n,t))return;e.uniform3uiv(this.addr,t),We(n,t)}}function ky(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ge(n,t))return;e.uniform4uiv(this.addr,t),We(n,t)}}function zy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r=this.type===e.SAMPLER_2D_SHADOW?dp:up;n.setTexture2D(t||r,s)}function Vy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||pp,s)}function Hy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||mp,s)}function Gy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||fp,s)}function Wy(e){switch(e){case 5126:return wy;case 35664:return Ay;case 35665:return Ty;case 35666:return Ry;case 35674:return Cy;case 35675:return Py;case 35676:return Ly;case 5124:case 35670:return Iy;case 35667:case 35671:return Uy;case 35668:case 35672:return Dy;case 35669:case 35673:return Ny;case 5125:return Fy;case 36294:return Oy;case 36295:return By;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Gy}}function Xy(e,t){e.uniform1fv(this.addr,t)}function qy(e,t){let n=Nr(t,this.size,2);e.uniform2fv(this.addr,n)}function Yy(e,t){let n=Nr(t,this.size,3);e.uniform3fv(this.addr,n)}function Zy(e,t){let n=Nr(t,this.size,4);e.uniform4fv(this.addr,n)}function Jy(e,t){let n=Nr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $y(e,t){let n=Nr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ky(e,t){let n=Nr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function jy(e,t){e.uniform1iv(this.addr,t)}function Qy(e,t){e.uniform2iv(this.addr,t)}function t2(e,t){e.uniform3iv(this.addr,t)}function e2(e,t){e.uniform4iv(this.addr,t)}function n2(e,t){e.uniform1uiv(this.addr,t)}function i2(e,t){e.uniform2uiv(this.addr,t)}function s2(e,t){e.uniform3uiv(this.addr,t)}function r2(e,t){e.uniform4uiv(this.addr,t)}function o2(e,t,n){let i=this.cache,s=t.length,r=Qa(n,s);Ge(i,r)||(e.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||up,r[o])}function a2(e,t,n){let i=this.cache,s=t.length,r=Qa(n,s);Ge(i,r)||(e.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||pp,r[o])}function c2(e,t,n){let i=this.cache,s=t.length,r=Qa(n,s);Ge(i,r)||(e.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||mp,r[o])}function l2(e,t,n){let i=this.cache,s=t.length,r=Qa(n,s);Ge(i,r)||(e.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||fp,r[o])}function h2(e){switch(e){case 5126:return Xy;case 35664:return qy;case 35665:return Yy;case 35666:return Zy;case 35674:return Jy;case 35675:return $y;case 35676:return Ky;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return t2;case 35669:case 35673:return e2;case 5125:return n2;case 36294:return i2;case 36295:return s2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return c2;case 36289:case 36303:case 36311:case 36292:return l2}}var jl=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Wy(n.type)}},Ql=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=h2(n.type)}},th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function Bf(e,t){e.seq.push(t),e.map[t.id]=t}function u2(e,t,n){let i=e.name,s=i.length;for(Ol.lastIndex=0;;){let r=Ol.exec(i),o=Ol.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Bf(n,l===void 0?new jl(a,e,t):new Ql(a,e,t));break}else{let d=n.map[a];d===void 0&&(d=new th(a),Bf(n,d)),n=d}}}var Ar=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);u2(r,o,this)}}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function kf(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var d2=37297,f2=0;function p2(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function m2(e){let t=oe.getPrimaries(oe.workingColorSpace),n=oe.getPrimaries(e),i;switch(t===n?i="":t===Da&&n===Ua?i="LinearDisplayP3ToLinearSRGB":t===Ua&&n===Da&&(i="LinearSRGBToLinearDisplayP3"),e){case ii:case ja:return[i,"LinearTransferOETF"];case $e:case Mh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[i,"LinearTransferOETF"]}}function zf(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+p2(e.getShaderSource(t),o)}else return s}function g2(e,t){let n=m2(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function _2(e,t){let n;switch(t){case D1:n="Linear";break;case N1:n="Reinhard";break;case F1:n="OptimizedCineon";break;case O1:n="ACESFilmic";break;case k1:n="AgX";break;case B1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function v2(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(br).join(`
`)}function x2(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(br).join(`
`)}function y2(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function M2(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function br(e){return e!==""}function Vf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b2=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(e){return e.replace(b2,E2)}var S2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function E2(e,t){let n=Ht[t];if(n===void 0){let i=S2.get(t);if(i!==void 0)n=Ht[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return eh(n)}var w2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(e){return e.replace(w2,A2)}function A2(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(e){let t="precision "+e.precision+` float;
precision `+e.precision+" int;";return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function T2(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Jf?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===h1?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function R2(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Rr:case Cr:t="ENVMAP_TYPE_CUBE";break;case Ka:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C2(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Cr&&(t="ENVMAP_MODE_REFRACTION"),t}function P2(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case $f:t="ENVMAP_BLENDING_MULTIPLY";break;case I1:t="ENVMAP_BLENDING_MIX";break;case U1:t="ENVMAP_BLENDING_ADD";break}return t}function L2(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function I2(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,c=T2(n),l=R2(n),h=C2(n),d=P2(n),u=L2(n),m=n.isWebGL2?"":v2(n),_=x2(n),g=y2(r),p=s.createProgram(),f,E,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(br).join(`
`),f.length>0&&(f+=`
`),E=[m,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(br).join(`
`),E.length>0&&(E+=`
`)):(f=[Wf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),E=[m,Wf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ns?"#define TONE_MAPPING":"",n.toneMapping!==ns?Ht.tonemapping_pars_fragment:"",n.toneMapping!==ns?_2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,g2("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(br).join(`
`)),o=eh(o),o=Vf(o,n),o=Hf(o,n),a=eh(a),a=Vf(a,n),a=Hf(a,n),o=Gf(o),a=Gf(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,E=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let A=x+f+o,P=x+E+a,R=kf(s,s.VERTEX_SHADER,A),w=kf(s,s.FRAGMENT_SHADER,P);s.attachShader(p,R),s.attachShader(p,w),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function Y(Z){if(e.debug.checkShaderErrors){let H=s.getProgramInfoLog(p).trim(),C=s.getShaderInfoLog(R).trim(),L=s.getShaderInfoLog(w).trim(),k=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,p,R,w);else{let X=zf(s,R,"vertex"),W=zf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+X+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(C===""||L==="")&&(G=!1);G&&(Z.diagnostics={runnable:k,programLog:H,vertexShader:{log:C,prefix:f},fragmentShader:{log:L,prefix:E}})}s.deleteShader(R),s.deleteShader(w),M=new Ar(s,p),S=M2(s,p)}let M;this.getUniforms=function(){return M===void 0&&Y(this),M};let S;this.getAttributes=function(){return S===void 0&&Y(this),S};let U=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,d2)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=w,this}var U2=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new ih(t),n.set(t,i)),i}},ih=class{constructor(t){this.id=U2++,this.code=t,this.usedTimes=0}};function D2(e,t,n,i,s,r,o){let a=new za,c=new nh,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return M===0?"uv":`uv${M}`}function p(M,S,U,Z,H){let C=Z.fog,L=H.geometry,k=M.isMeshStandardMaterial?Z.environment:null,G=(M.isMeshStandardMaterial?n:t).get(M.envMap||k),X=G&&G.mapping===Ka?G.image.height:null,W=_[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=K!==void 0?K.length:0,ot=0;L.morphAttributes.position!==void 0&&(ot=1),L.morphAttributes.normal!==void 0&&(ot=2),L.morphAttributes.color!==void 0&&(ot=3);let z,q,et,pt;if(W){let Ae=pi[W];z=Ae.vertexShader,q=Ae.fragmentShader}else z=M.vertexShader,q=M.fragmentShader,c.update(M),et=c.getVertexShaderID(M),pt=c.getFragmentShaderID(M);let ht=e.getRenderTarget(),wt=H.isInstancedMesh===!0,Rt=H.isBatchedMesh===!0,At=!!M.map,Xt=!!M.matcap,D=!!G,He=!!M.aoMap,St=!!M.lightMap,Ut=!!M.bumpMap,mt=!!M.normalMap,le=!!M.displacementMap,Bt=!!M.emissiveMap,b=!!M.metalnessMap,v=!!M.roughnessMap,N=M.anisotropy>0,Q=M.clearcoat>0,j=M.iridescence>0,tt=M.sheen>0,_t=M.transmission>0,at=N&&!!M.anisotropyMap,ut=Q&&!!M.clearcoatMap,Tt=Q&&!!M.clearcoatNormalMap,Dt=Q&&!!M.clearcoatRoughnessMap,J=j&&!!M.iridescenceMap,Qt=j&&!!M.iridescenceThicknessMap,Lt=tt&&!!M.sheenColorMap,Nt=tt&&!!M.sheenRoughnessMap,Mt=!!M.specularMap,dt=!!M.specularColorMap,Ft=!!M.specularIntensityMap,Zt=_t&&!!M.transmissionMap,de=_t&&!!M.thicknessMap,Vt=!!M.gradientMap,nt=!!M.alphaMap,T=M.alphaTest>0,rt=!!M.alphaHash,st=!!M.extensions,Ct=!!L.attributes.uv1,Et=!!L.attributes.uv2,se=!!L.attributes.uv3,xt=ns;return M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(xt=e.toneMapping),{isWebGL2:h,shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:z,fragmentShader:q,defines:M.defines,customVertexShaderID:et,customFragmentShaderID:pt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Rt,instancing:wt,instancingColor:wt&&H.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:ht===null?e.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ii,map:At,matcap:Xt,envMap:D,envMapMode:D&&G.mapping,envMapCubeUVHeight:X,aoMap:He,lightMap:St,bumpMap:Ut,normalMap:mt,displacementMap:u&&le,emissiveMap:Bt,normalMapObjectSpace:mt&&M.normalMapType===j1,normalMapTangentSpace:mt&&M.normalMapType===K1,metalnessMap:b,roughnessMap:v,anisotropy:N,anisotropyMap:at,clearcoat:Q,clearcoatMap:ut,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Dt,iridescence:j,iridescenceMap:J,iridescenceThicknessMap:Qt,sheen:tt,sheenColorMap:Lt,sheenRoughnessMap:Nt,specularMap:Mt,specularColorMap:dt,specularIntensityMap:Ft,transmission:_t,transmissionMap:Zt,thicknessMap:de,gradientMap:Vt,opaque:M.transparent===!1&&M.blending===Er,alphaMap:nt,alphaTest:T,alphaHash:rt,combine:M.combine,mapUv:At&&g(M.map.channel),aoMapUv:He&&g(M.aoMap.channel),lightMapUv:St&&g(M.lightMap.channel),bumpMapUv:Ut&&g(M.bumpMap.channel),normalMapUv:mt&&g(M.normalMap.channel),displacementMapUv:le&&g(M.displacementMap.channel),emissiveMapUv:Bt&&g(M.emissiveMap.channel),metalnessMapUv:b&&g(M.metalnessMap.channel),roughnessMapUv:v&&g(M.roughnessMap.channel),anisotropyMapUv:at&&g(M.anisotropyMap.channel),clearcoatMapUv:ut&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&g(M.sheenRoughnessMap.channel),specularMapUv:Mt&&g(M.specularMap.channel),specularColorMapUv:dt&&g(M.specularColorMap.channel),specularIntensityMapUv:Ft&&g(M.specularIntensityMap.channel),transmissionMapUv:Zt&&g(M.transmissionMap.channel),thicknessMapUv:de&&g(M.thicknessMap.channel),alphaMapUv:nt&&g(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(mt||N),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:Ct,vertexUv2s:Et,vertexUv3s:se,pointsUvs:H.isPoints===!0&&!!L.attributes.uv&&(At||nt),fog:!!C,useFog:M.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:H.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:xt,useLegacyLights:e._useLegacyLights,decodeVideoTexture:At&&M.map.isVideoTexture===!0&&oe.getTransfer(M.map.colorSpace)===fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ti,flipSided:M.side===mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:st&&M.extensions.derivatives===!0,extensionFragDepth:st&&M.extensions.fragDepth===!0,extensionDrawBuffers:st&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:st&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:st&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function f(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)S.push(U),S.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(E(S,M),x(S,M),S.push(e.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function E(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function A(M){let S=_[M.type],U;if(S){let Z=pi[S];U=S_.clone(Z.uniforms)}else U=M.uniforms;return U}function P(M,S){let U;for(let Z=0,H=l.length;Z<H;Z++){let C=l[Z];if(C.cacheKey===S){U=C,++U.usedTimes;break}}return U===void 0&&(U=new I2(e,S,M,r),l.push(U)),U}function R(M){if(--M.usedTimes===0){let S=l.indexOf(M);l[S]=l[l.length-1],l.pop(),M.destroy()}}function w(M){c.remove(M)}function Y(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:A,acquireProgram:P,releaseProgram:R,releaseShaderCache:w,programs:l,dispose:Y}}function N2(){let e=new WeakMap;function t(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function n(r){e.delete(r)}function i(r,o,a){e.get(r)[o]=a}function s(){e=new WeakMap}return{get:t,remove:n,update:i,dispose:s}}function F2(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Xf(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function qf(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(d,u,m,_,g,p){let f=e[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:m,groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},e[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=m,f.groupOrder=_,f.renderOrder=d.renderOrder,f.z=g,f.group=p),t++,f}function a(d,u,m,_,g,p){let f=o(d,u,m,_,g,p);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):n.push(f)}function c(d,u,m,_,g,p){let f=o(d,u,m,_,g,p);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):n.unshift(f)}function l(d,u){n.length>1&&n.sort(d||F2),i.length>1&&i.sort(u||Xf),s.length>1&&s.sort(u||Xf)}function h(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function O2(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new qf,e.set(i,[o])):s>=r.length?(o=new qf,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function B2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new O,color:new ee};break;case"SpotLight":n={position:new O,direction:new O,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new ee,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":n={color:new ee,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function k2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var z2=0;function V2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function H2(e,t){let n=new B2,i=k2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new O);let r=new O,o=new nn,a=new nn;function c(h,d){let u=0,m=0,_=0;for(let Z=0;Z<9;Z++)s.probe[Z].set(0,0,0);let g=0,p=0,f=0,E=0,x=0,A=0,P=0,R=0,w=0,Y=0,M=0;h.sort(V2);let S=d===!0?Math.PI:1;for(let Z=0,H=h.length;Z<H;Z++){let C=h[Z],L=C.color,k=C.intensity,G=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=L.r*k*S,m+=L.g*k*S,_+=L.b*k*S;else if(C.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(C.sh.coefficients[W],k);M++}else if(C.isDirectionalLight){let W=n.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity*S),C.castShadow){let K=C.shadow,$=i.get(C);$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,s.directionalShadow[g]=$,s.directionalShadowMap[g]=X,s.directionalShadowMatrix[g]=C.shadow.matrix,A++}s.directional[g]=W,g++}else if(C.isSpotLight){let W=n.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(L).multiplyScalar(k*S),W.distance=G,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,s.spot[f]=W;let K=C.shadow;if(C.map&&(s.spotLightMap[w]=C.map,w++,K.updateMatrices(C),C.castShadow&&Y++),s.spotLightMatrix[f]=K.matrix,C.castShadow){let $=i.get(C);$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,s.spotShadow[f]=$,s.spotShadowMap[f]=X,R++}f++}else if(C.isRectAreaLight){let W=n.get(C);W.color.copy(L).multiplyScalar(k),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),s.rectArea[E]=W,E++}else if(C.isPointLight){let W=n.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity*S),W.distance=C.distance,W.decay=C.decay,C.castShadow){let K=C.shadow,$=i.get(C);$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,$.shadowCameraNear=K.camera.near,$.shadowCameraFar=K.camera.far,s.pointShadow[p]=$,s.pointShadowMap[p]=X,s.pointShadowMatrix[p]=C.shadow.matrix,P++}s.point[p]=W,p++}else if(C.isHemisphereLight){let W=n.get(C);W.skyColor.copy(C.color).multiplyScalar(k*S),W.groundColor.copy(C.groundColor).multiplyScalar(k*S),s.hemi[x]=W,x++}}E>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=it.LTC_FLOAT_1,s.rectAreaLTC2=it.LTC_FLOAT_2):(s.rectAreaLTC1=it.LTC_HALF_1,s.rectAreaLTC2=it.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=it.LTC_FLOAT_1,s.rectAreaLTC2=it.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=it.LTC_HALF_1,s.rectAreaLTC2=it.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=m,s.ambient[2]=_;let U=s.hash;(U.directionalLength!==g||U.pointLength!==p||U.spotLength!==f||U.rectAreaLength!==E||U.hemiLength!==x||U.numDirectionalShadows!==A||U.numPointShadows!==P||U.numSpotShadows!==R||U.numSpotMaps!==w||U.numLightProbes!==M)&&(s.directional.length=g,s.spot.length=f,s.rectArea.length=E,s.point.length=p,s.hemi.length=x,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=R+w-Y,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=Y,s.numLightProbes=M,U.directionalLength=g,U.pointLength=p,U.spotLength=f,U.rectAreaLength=E,U.hemiLength=x,U.numDirectionalShadows=A,U.numPointShadows=P,U.numSpotShadows=R,U.numSpotMaps=w,U.numLightProbes=M,s.version=z2++)}function l(h,d){let u=0,m=0,_=0,g=0,p=0,f=d.matrixWorldInverse;for(let E=0,x=h.length;E<x;E++){let A=h[E];if(A.isDirectionalLight){let P=s.directional[u];P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(f),u++}else if(A.isSpotLight){let P=s.spot[_];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(f),_++}else if(A.isRectAreaLight){let P=s.rectArea[g];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(f),a.identity(),o.copy(A.matrixWorld),o.premultiply(f),a.extractRotation(o),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),g++}else if(A.isPointLight){let P=s.point[m];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(f),m++}else if(A.isHemisphereLight){let P=s.hemi[p];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(f),p++}}}return{setup:c,setupView:l,state:s}}function Yf(e,t){let n=new H2(e,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(d){i.push(d)}function a(d){s.push(d)}function c(d){n.setup(i,d)}function l(d){n.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:n},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function G2(e,t){let n=new WeakMap;function i(r,o=0){let a=n.get(r),c;return a===void 0?(c=new Yf(e,t),n.set(r,[c])):o>=a.length?(c=new Yf(e,t),a.push(c)):c=a[o],c}function s(){n=new WeakMap}return{get:i,dispose:s}}var sh=class extends Lr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=J1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rh=class extends Lr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},W2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X2=`uniform sampler2D shadow_pass;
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
}`;function q2(e,t,n){let i=new qa,s=new Jt,r=new Jt,o=new ie,a=new sh({depthPacking:$1}),c=new rh,l={},h=n.maxTextureSize,d={[ss]:mn,[mn]:ss,[ti]:ti},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:W2,fragmentShader:X2}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new mi;_.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new zn(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jf;let f=this.type;this.render=function(R,w,Y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let M=e.getRenderTarget(),S=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),Z=e.state;Z.setBlending(es),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let H=f!==Oi&&this.type===Oi,C=f===Oi&&this.type!==Oi;for(let L=0,k=R.length;L<k;L++){let G=R[L],X=G.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let W=X.getFrameExtents();if(s.multiply(W),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,X.mapSize.y=r.y)),X.map===null||H===!0||C===!0){let $=this.type!==Oi?{minFilter:cn,magFilter:cn}:{};X.map!==null&&X.map.dispose(),X.map=new zi(s.x,s.y,$),X.map.texture.name=G.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let K=X.getViewportCount();for(let $=0;$<K;$++){let ot=X.getViewport($);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),Z.viewport(o),X.updateMatrices(G,$),i=X.getFrustum(),A(w,Y,X.camera,G,this.type)}X.isPointLightShadow!==!0&&this.type===Oi&&E(X,Y),X.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(M,S,U)};function E(R,w){let Y=t.update(g);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new zi(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(w,null,Y,u,g,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(w,null,Y,m,g,null)}function x(R,w,Y,M){let S=null,U=Y.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)S=U;else if(S=Y.isPointLight===!0?c:a,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let Z=S.uuid,H=w.uuid,C=l[Z];C===void 0&&(C={},l[Z]=C);let L=C[H];L===void 0&&(L=S.clone(),C[H]=L,w.addEventListener("dispose",P)),S=L}if(S.visible=w.visible,S.wireframe=w.wireframe,M===Oi?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:d[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,Y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let Z=e.properties.get(S);Z.light=Y}return S}function A(R,w,Y,M,S){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Oi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld);let H=t.update(R),C=R.material;if(Array.isArray(C)){let L=H.groups;for(let k=0,G=L.length;k<G;k++){let X=L[k],W=C[X.materialIndex];if(W&&W.visible){let K=x(R,W,M,S);R.onBeforeShadow(e,R,w,Y,H,K,X),e.renderBufferDirect(Y,null,H,K,R,X),R.onAfterShadow(e,R,w,Y,H,K,X)}}}else if(C.visible){let L=x(R,C,M,S);R.onBeforeShadow(e,R,w,Y,H,L,null),e.renderBufferDirect(Y,null,H,L,R,null),R.onAfterShadow(e,R,w,Y,H,L,null)}}let Z=R.children;for(let H=0,C=Z.length;H<C;H++)A(Z[H],w,Y,M,S)}function P(R){R.target.removeEventListener("dispose",P);for(let Y in l){let M=l[Y],S=R.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function Y2(e,t,n){let i=n.isWebGL2;function s(){let T=!1,rt=new ie,st=null,Ct=new ie(0,0,0,0);return{setMask:function(Et){st!==Et&&!T&&(e.colorMask(Et,Et,Et,Et),st=Et)},setLocked:function(Et){T=Et},setClear:function(Et,se,xt,re,Ae){Ae===!0&&(Et*=re,se*=re,xt*=re),rt.set(Et,se,xt,re),Ct.equals(rt)===!1&&(e.clearColor(Et,se,xt,re),Ct.copy(rt))},reset:function(){T=!1,st=null,Ct.set(-1,0,0,0)}}}function r(){let T=!1,rt=null,st=null,Ct=null;return{setTest:function(Et){Et?Rt(e.DEPTH_TEST):At(e.DEPTH_TEST)},setMask:function(Et){rt!==Et&&!T&&(e.depthMask(Et),rt=Et)},setFunc:function(Et){if(st!==Et){switch(Et){case w1:e.depthFunc(e.NEVER);break;case A1:e.depthFunc(e.ALWAYS);break;case T1:e.depthFunc(e.LESS);break;case Ca:e.depthFunc(e.LEQUAL);break;case R1:e.depthFunc(e.EQUAL);break;case C1:e.depthFunc(e.GEQUAL);break;case P1:e.depthFunc(e.GREATER);break;case L1:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}st=Et}},setLocked:function(Et){T=Et},setClear:function(Et){Ct!==Et&&(e.clearDepth(Et),Ct=Et)},reset:function(){T=!1,rt=null,st=null,Ct=null}}}function o(){let T=!1,rt=null,st=null,Ct=null,Et=null,se=null,xt=null,re=null,Ae=null;return{setTest:function(te){T||(te?Rt(e.STENCIL_TEST):At(e.STENCIL_TEST))},setMask:function(te){rt!==te&&!T&&(e.stencilMask(te),rt=te)},setFunc:function(te,Ie,Oe){(st!==te||Ct!==Ie||Et!==Oe)&&(e.stencilFunc(te,Ie,Oe),st=te,Ct=Ie,Et=Oe)},setOp:function(te,Ie,Oe){(se!==te||xt!==Ie||re!==Oe)&&(e.stencilOp(te,Ie,Oe),se=te,xt=Ie,re=Oe)},setLocked:function(te){T=te},setClear:function(te){Ae!==te&&(e.clearStencil(te),Ae=te)},reset:function(){T=!1,rt=null,st=null,Ct=null,Et=null,se=null,xt=null,re=null,Ae=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,d=new WeakMap,u={},m={},_=new WeakMap,g=[],p=null,f=!1,E=null,x=null,A=null,P=null,R=null,w=null,Y=null,M=new ee(0,0,0),S=0,U=!1,Z=null,H=null,C=null,L=null,k=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,W=0,K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=W>=1):K.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=W>=2);let $=null,ot={},z=e.getParameter(e.SCISSOR_BOX),q=e.getParameter(e.VIEWPORT),et=new ie().fromArray(z),pt=new ie().fromArray(q);function ht(T,rt,st,Ct){let Et=new Uint8Array(4),se=e.createTexture();e.bindTexture(T,se),e.texParameteri(T,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(T,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let xt=0;xt<st;xt++)i&&(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)?e.texImage3D(rt,0,e.RGBA,1,1,Ct,0,e.RGBA,e.UNSIGNED_BYTE,Et):e.texImage2D(rt+xt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Et);return se}let wt={};wt[e.TEXTURE_2D]=ht(e.TEXTURE_2D,e.TEXTURE_2D,1),wt[e.TEXTURE_CUBE_MAP]=ht(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(wt[e.TEXTURE_2D_ARRAY]=ht(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),wt[e.TEXTURE_3D]=ht(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Rt(e.DEPTH_TEST),c.setFunc(Ca),Bt(!1),b(wd),Rt(e.CULL_FACE),mt(es);function Rt(T){u[T]!==!0&&(e.enable(T),u[T]=!0)}function At(T){u[T]!==!1&&(e.disable(T),u[T]=!1)}function Xt(T,rt){return m[T]!==rt?(e.bindFramebuffer(T,rt),m[T]=rt,i&&(T===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=rt),T===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=rt)),!0):!1}function D(T,rt){let st=g,Ct=!1;if(T)if(st=_.get(rt),st===void 0&&(st=[],_.set(rt,st)),T.isWebGLMultipleRenderTargets){let Et=T.texture;if(st.length!==Et.length||st[0]!==e.COLOR_ATTACHMENT0){for(let se=0,xt=Et.length;se<xt;se++)st[se]=e.COLOR_ATTACHMENT0+se;st.length=Et.length,Ct=!0}}else st[0]!==e.COLOR_ATTACHMENT0&&(st[0]=e.COLOR_ATTACHMENT0,Ct=!0);else st[0]!==e.BACK&&(st[0]=e.BACK,Ct=!0);Ct&&(n.isWebGL2?e.drawBuffers(st):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(st))}function He(T){return p!==T?(e.useProgram(T),p=T,!0):!1}let St={[Ds]:e.FUNC_ADD,[u1]:e.FUNC_SUBTRACT,[d1]:e.FUNC_REVERSE_SUBTRACT};if(i)St[Cd]=e.MIN,St[Pd]=e.MAX;else{let T=t.get("EXT_blend_minmax");T!==null&&(St[Cd]=T.MIN_EXT,St[Pd]=T.MAX_EXT)}let Ut={[f1]:e.ZERO,[$a]:e.ONE,[p1]:e.SRC_COLOR,[Bl]:e.SRC_ALPHA,[y1]:e.SRC_ALPHA_SATURATE,[v1]:e.DST_COLOR,[g1]:e.DST_ALPHA,[m1]:e.ONE_MINUS_SRC_COLOR,[Tr]:e.ONE_MINUS_SRC_ALPHA,[x1]:e.ONE_MINUS_DST_COLOR,[_1]:e.ONE_MINUS_DST_ALPHA,[M1]:e.CONSTANT_COLOR,[b1]:e.ONE_MINUS_CONSTANT_COLOR,[S1]:e.CONSTANT_ALPHA,[E1]:e.ONE_MINUS_CONSTANT_ALPHA};function mt(T,rt,st,Ct,Et,se,xt,re,Ae,te){if(T===es){f===!0&&(At(e.BLEND),f=!1);return}if(f===!1&&(Rt(e.BLEND),f=!0),T!==xh){if(T!==E||te!==U){if((x!==Ds||R!==Ds)&&(e.blendEquation(e.FUNC_ADD),x=Ds,R=Ds),te)switch(T){case Er:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ad:e.blendFunc(e.ONE,e.ONE);break;case Td:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Rd:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case Er:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ad:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Td:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Rd:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}A=null,P=null,w=null,Y=null,M.set(0,0,0),S=0,E=T,U=te}return}Et=Et||rt,se=se||st,xt=xt||Ct,(rt!==x||Et!==R)&&(e.blendEquationSeparate(St[rt],St[Et]),x=rt,R=Et),(st!==A||Ct!==P||se!==w||xt!==Y)&&(e.blendFuncSeparate(Ut[st],Ut[Ct],Ut[se],Ut[xt]),A=st,P=Ct,w=se,Y=xt),(re.equals(M)===!1||Ae!==S)&&(e.blendColor(re.r,re.g,re.b,Ae),M.copy(re),S=Ae),E=T,U=!1}function le(T,rt){T.side===ti?At(e.CULL_FACE):Rt(e.CULL_FACE);let st=T.side===mn;rt&&(st=!st),Bt(st),T.blending===Er&&T.transparent===!1?mt(es):mt(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),c.setFunc(T.depthFunc),c.setTest(T.depthTest),c.setMask(T.depthWrite),a.setMask(T.colorWrite);let Ct=T.stencilWrite;l.setTest(Ct),Ct&&(l.setMask(T.stencilWriteMask),l.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),l.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),N(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?Rt(e.SAMPLE_ALPHA_TO_COVERAGE):At(e.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(T){Z!==T&&(T?e.frontFace(e.CW):e.frontFace(e.CCW),Z=T)}function b(T){T!==c1?(Rt(e.CULL_FACE),T!==H&&(T===wd?e.cullFace(e.BACK):T===l1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):At(e.CULL_FACE),H=T}function v(T){T!==C&&(X&&e.lineWidth(T),C=T)}function N(T,rt,st){T?(Rt(e.POLYGON_OFFSET_FILL),(L!==rt||k!==st)&&(e.polygonOffset(rt,st),L=rt,k=st)):At(e.POLYGON_OFFSET_FILL)}function Q(T){T?Rt(e.SCISSOR_TEST):At(e.SCISSOR_TEST)}function j(T){T===void 0&&(T=e.TEXTURE0+G-1),$!==T&&(e.activeTexture(T),$=T)}function tt(T,rt,st){st===void 0&&($===null?st=e.TEXTURE0+G-1:st=$);let Ct=ot[st];Ct===void 0&&(Ct={type:void 0,texture:void 0},ot[st]=Ct),(Ct.type!==T||Ct.texture!==rt)&&($!==st&&(e.activeTexture(st),$=st),e.bindTexture(T,rt||wt[T]),Ct.type=T,Ct.texture=rt)}function _t(){let T=ot[$];T!==void 0&&T.type!==void 0&&(e.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function at(){try{e.compressedTexImage2D.apply(e,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ut(){try{e.compressedTexImage3D.apply(e,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Tt(){try{e.texSubImage2D.apply(e,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Dt(){try{e.texSubImage3D.apply(e,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function J(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Qt(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Lt(){try{e.texStorage2D.apply(e,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Nt(){try{e.texStorage3D.apply(e,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Mt(){try{e.texImage2D.apply(e,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function dt(){try{e.texImage3D.apply(e,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ft(T){et.equals(T)===!1&&(e.scissor(T.x,T.y,T.z,T.w),et.copy(T))}function Zt(T){pt.equals(T)===!1&&(e.viewport(T.x,T.y,T.z,T.w),pt.copy(T))}function de(T,rt){let st=d.get(rt);st===void 0&&(st=new WeakMap,d.set(rt,st));let Ct=st.get(T);Ct===void 0&&(Ct=e.getUniformBlockIndex(rt,T.name),st.set(T,Ct))}function Vt(T,rt){let Ct=d.get(rt).get(T);h.get(rt)!==Ct&&(e.uniformBlockBinding(rt,Ct,T.__bindingPointIndex),h.set(rt,Ct))}function nt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),i===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},$=null,ot={},m={},_=new WeakMap,g=[],p=null,f=!1,E=null,x=null,A=null,P=null,R=null,w=null,Y=null,M=new ee(0,0,0),S=0,U=!1,Z=null,H=null,C=null,L=null,k=null,et.set(0,0,e.canvas.width,e.canvas.height),pt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Rt,disable:At,bindFramebuffer:Xt,drawBuffers:D,useProgram:He,setBlending:mt,setMaterial:le,setFlipSided:Bt,setCullFace:b,setLineWidth:v,setPolygonOffset:N,setScissorTest:Q,activeTexture:j,bindTexture:tt,unbindTexture:_t,compressedTexImage2D:at,compressedTexImage3D:ut,texImage2D:Mt,texImage3D:dt,updateUBOMapping:de,uniformBlockBinding:Vt,texStorage2D:Lt,texStorage3D:Nt,texSubImage2D:Tt,texSubImage3D:Dt,compressedTexSubImage2D:J,compressedTexSubImage3D:Qt,scissor:Ft,viewport:Zt,reset:nt}}function Z2(e,t,n,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,v){return m?new OffscreenCanvas(b,v):_o("canvas")}function g(b,v,N,Q){let j=1;if((b.width>Q||b.height>Q)&&(j=Q/Math.max(b.width,b.height)),j<1||v===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let tt=v?Xl:Math.floor,_t=tt(j*b.width),at=tt(j*b.height);d===void 0&&(d=_(_t,at));let ut=N?_(_t,at):d;return ut.width=_t,ut.height=at,ut.getContext("2d").drawImage(b,0,0,_t,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+_t+"x"+at+")."),ut}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function p(b){return hf(b.width)&&hf(b.height)}function f(b){return a?!1:b.wrapS!==ei||b.wrapT!==ei||b.minFilter!==cn&&b.minFilter!==en}function E(b,v){return b.generateMipmaps&&v&&b.minFilter!==cn&&b.minFilter!==en}function x(b){e.generateMipmap(b)}function A(b,v,N,Q,j=!1){if(a===!1)return v;if(b!==null){if(e[b]!==void 0)return e[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let tt=v;if(v===e.RED&&(N===e.FLOAT&&(tt=e.R32F),N===e.HALF_FLOAT&&(tt=e.R16F),N===e.UNSIGNED_BYTE&&(tt=e.R8)),v===e.RED_INTEGER&&(N===e.UNSIGNED_BYTE&&(tt=e.R8UI),N===e.UNSIGNED_SHORT&&(tt=e.R16UI),N===e.UNSIGNED_INT&&(tt=e.R32UI),N===e.BYTE&&(tt=e.R8I),N===e.SHORT&&(tt=e.R16I),N===e.INT&&(tt=e.R32I)),v===e.RG&&(N===e.FLOAT&&(tt=e.RG32F),N===e.HALF_FLOAT&&(tt=e.RG16F),N===e.UNSIGNED_BYTE&&(tt=e.RG8)),v===e.RGBA){let _t=j?Ia:oe.getTransfer(Q);N===e.FLOAT&&(tt=e.RGBA32F),N===e.HALF_FLOAT&&(tt=e.RGBA16F),N===e.UNSIGNED_BYTE&&(tt=_t===fe?e.SRGB8_ALPHA8:e.RGBA8),N===e.UNSIGNED_SHORT_4_4_4_4&&(tt=e.RGBA4),N===e.UNSIGNED_SHORT_5_5_5_1&&(tt=e.RGB5_A1)}return(tt===e.R16F||tt===e.R32F||tt===e.RG16F||tt===e.RG32F||tt===e.RGBA16F||tt===e.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function P(b,v,N){return E(b,N)===!0||b.isFramebufferTexture&&b.minFilter!==cn&&b.minFilter!==en?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function R(b){return b===cn||b===Ld||b===al?e.NEAREST:e.LINEAR}function w(b){let v=b.target;v.removeEventListener("dispose",w),M(v),v.isVideoTexture&&h.delete(v)}function Y(b){let v=b.target;v.removeEventListener("dispose",Y),U(v)}function M(b){let v=i.get(b);if(v.__webglInit===void 0)return;let N=b.source,Q=u.get(N);if(Q){let j=Q[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(b),Object.keys(Q).length===0&&u.delete(N)}i.remove(b)}function S(b){let v=i.get(b);e.deleteTexture(v.__webglTexture);let N=b.source,Q=u.get(N);delete Q[v.__cacheKey],o.memory.textures--}function U(b){let v=b.texture,N=i.get(b),Q=i.get(v);if(Q.__webglTexture!==void 0&&(e.deleteTexture(Q.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(N.__webglFramebuffer[j]))for(let tt=0;tt<N.__webglFramebuffer[j].length;tt++)e.deleteFramebuffer(N.__webglFramebuffer[j][tt]);else e.deleteFramebuffer(N.__webglFramebuffer[j]);N.__webglDepthbuffer&&e.deleteRenderbuffer(N.__webglDepthbuffer[j])}else{if(Array.isArray(N.__webglFramebuffer))for(let j=0;j<N.__webglFramebuffer.length;j++)e.deleteFramebuffer(N.__webglFramebuffer[j]);else e.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&e.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&e.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let j=0;j<N.__webglColorRenderbuffer.length;j++)N.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(N.__webglColorRenderbuffer[j]);N.__webglDepthRenderbuffer&&e.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let j=0,tt=v.length;j<tt;j++){let _t=i.get(v[j]);_t.__webglTexture&&(e.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(v[j])}i.remove(v),i.remove(b)}let Z=0;function H(){Z=0}function C(){let b=Z;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),Z+=1,b}function L(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function k(b,v){let N=i.get(b);if(b.isVideoTexture&&le(b),b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){let Q=b.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(N,b,v);return}}n.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+v)}function G(b,v){let N=i.get(b);if(b.version>0&&N.__version!==b.version){et(N,b,v);return}n.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+v)}function X(b,v){let N=i.get(b);if(b.version>0&&N.__version!==b.version){et(N,b,v);return}n.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+v)}function W(b,v){let N=i.get(b);if(b.version>0&&N.__version!==b.version){pt(N,b,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+v)}let K={[Vl]:e.REPEAT,[ei]:e.CLAMP_TO_EDGE,[Hl]:e.MIRRORED_REPEAT},$={[cn]:e.NEAREST,[Ld]:e.NEAREST_MIPMAP_NEAREST,[al]:e.NEAREST_MIPMAP_LINEAR,[en]:e.LINEAR,[z1]:e.LINEAR_MIPMAP_NEAREST,[rs]:e.LINEAR_MIPMAP_LINEAR},ot={[Q1]:e.NEVER,[r_]:e.ALWAYS,[t_]:e.LESS,[op]:e.LEQUAL,[e_]:e.EQUAL,[s_]:e.GEQUAL,[n_]:e.GREATER,[i_]:e.NOTEQUAL};function z(b,v,N){if(N?(e.texParameteri(b,e.TEXTURE_WRAP_S,K[v.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,K[v.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,K[v.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,$[v.magFilter]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,$[v.minFilter])):(e.texParameteri(b,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(b,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(v.wrapS!==ei||v.wrapT!==ei)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(b,e.TEXTURE_MAG_FILTER,R(v.magFilter)),e.texParameteri(b,e.TEXTURE_MIN_FILTER,R(v.minFilter)),v.minFilter!==cn&&v.minFilter!==en&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,ot[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let Q=t.get("EXT_texture_filter_anisotropic");if(v.magFilter===cn||v.minFilter!==al&&v.minFilter!==rs||v.type===ts&&t.has("OES_texture_float_linear")===!1||a===!1&&v.type===go&&t.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||i.get(v).__currentAnisotropy)&&(e.texParameterf(b,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy)}}function q(b,v){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",w));let Q=v.source,j=u.get(Q);j===void 0&&(j={},u.set(Q,j));let tt=L(v);if(tt!==b.__cacheKey){j[tt]===void 0&&(j[tt]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,N=!0),j[tt].usedTimes++;let _t=j[b.__cacheKey];_t!==void 0&&(j[b.__cacheKey].usedTimes--,_t.usedTimes===0&&S(v)),b.__cacheKey=tt,b.__webglTexture=j[tt].texture}return N}function et(b,v,N){let Q=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=e.TEXTURE_3D);let j=q(b,v),tt=v.source;n.bindTexture(Q,b.__webglTexture,e.TEXTURE0+N);let _t=i.get(tt);if(tt.version!==_t.__version||j===!0){n.activeTexture(e.TEXTURE0+N);let at=oe.getPrimaries(oe.workingColorSpace),ut=v.colorSpace===Ke?null:oe.getPrimaries(v.colorSpace),Tt=v.colorSpace===Ke||at===ut?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Dt=f(v)&&p(v.image)===!1,J=g(v.image,Dt,!1,s.maxTextureSize);J=Bt(v,J);let Qt=p(J)||a,Lt=r.convert(v.format,v.colorSpace),Nt=r.convert(v.type),Mt=A(v.internalFormat,Lt,Nt,v.colorSpace,v.isVideoTexture);z(Q,v,Qt);let dt,Ft=v.mipmaps,Zt=a&&v.isVideoTexture!==!0&&Mt!==sp,de=_t.__version===void 0||j===!0,Vt=P(v,J,Qt);if(v.isDepthTexture)Mt=e.DEPTH_COMPONENT,a?v.type===ts?Mt=e.DEPTH_COMPONENT32F:v.type===Qi?Mt=e.DEPTH_COMPONENT24:v.type===Fs?Mt=e.DEPTH24_STENCIL8:Mt=e.DEPTH_COMPONENT16:v.type===ts&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===Os&&Mt===e.DEPTH_COMPONENT&&v.type!==yh&&v.type!==Qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=Qi,Nt=r.convert(v.type)),v.format===Pr&&Mt===e.DEPTH_COMPONENT&&(Mt=e.DEPTH_STENCIL,v.type!==Fs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=Fs,Nt=r.convert(v.type))),de&&(Zt?n.texStorage2D(e.TEXTURE_2D,1,Mt,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,Mt,J.width,J.height,0,Lt,Nt,null));else if(v.isDataTexture)if(Ft.length>0&&Qt){Zt&&de&&n.texStorage2D(e.TEXTURE_2D,Vt,Mt,Ft[0].width,Ft[0].height);for(let nt=0,T=Ft.length;nt<T;nt++)dt=Ft[nt],Zt?n.texSubImage2D(e.TEXTURE_2D,nt,0,0,dt.width,dt.height,Lt,Nt,dt.data):n.texImage2D(e.TEXTURE_2D,nt,Mt,dt.width,dt.height,0,Lt,Nt,dt.data);v.generateMipmaps=!1}else Zt?(de&&n.texStorage2D(e.TEXTURE_2D,Vt,Mt,J.width,J.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,J.width,J.height,Lt,Nt,J.data)):n.texImage2D(e.TEXTURE_2D,0,Mt,J.width,J.height,0,Lt,Nt,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Zt&&de&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Vt,Mt,Ft[0].width,Ft[0].height,J.depth);for(let nt=0,T=Ft.length;nt<T;nt++)dt=Ft[nt],v.format!==ni?Lt!==null?Zt?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,J.depth,Lt,dt.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,nt,Mt,dt.width,dt.height,J.depth,0,dt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?n.texSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,J.depth,Lt,Nt,dt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,nt,Mt,dt.width,dt.height,J.depth,0,Lt,Nt,dt.data)}else{Zt&&de&&n.texStorage2D(e.TEXTURE_2D,Vt,Mt,Ft[0].width,Ft[0].height);for(let nt=0,T=Ft.length;nt<T;nt++)dt=Ft[nt],v.format!==ni?Lt!==null?Zt?n.compressedTexSubImage2D(e.TEXTURE_2D,nt,0,0,dt.width,dt.height,Lt,dt.data):n.compressedTexImage2D(e.TEXTURE_2D,nt,Mt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?n.texSubImage2D(e.TEXTURE_2D,nt,0,0,dt.width,dt.height,Lt,Nt,dt.data):n.texImage2D(e.TEXTURE_2D,nt,Mt,dt.width,dt.height,0,Lt,Nt,dt.data)}else if(v.isDataArrayTexture)Zt?(de&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Vt,Mt,J.width,J.height,J.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,Lt,Nt,J.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,Mt,J.width,J.height,J.depth,0,Lt,Nt,J.data);else if(v.isData3DTexture)Zt?(de&&n.texStorage3D(e.TEXTURE_3D,Vt,Mt,J.width,J.height,J.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,Lt,Nt,J.data)):n.texImage3D(e.TEXTURE_3D,0,Mt,J.width,J.height,J.depth,0,Lt,Nt,J.data);else if(v.isFramebufferTexture){if(de)if(Zt)n.texStorage2D(e.TEXTURE_2D,Vt,Mt,J.width,J.height);else{let nt=J.width,T=J.height;for(let rt=0;rt<Vt;rt++)n.texImage2D(e.TEXTURE_2D,rt,Mt,nt,T,0,Lt,Nt,null),nt>>=1,T>>=1}}else if(Ft.length>0&&Qt){Zt&&de&&n.texStorage2D(e.TEXTURE_2D,Vt,Mt,Ft[0].width,Ft[0].height);for(let nt=0,T=Ft.length;nt<T;nt++)dt=Ft[nt],Zt?n.texSubImage2D(e.TEXTURE_2D,nt,0,0,Lt,Nt,dt):n.texImage2D(e.TEXTURE_2D,nt,Mt,Lt,Nt,dt);v.generateMipmaps=!1}else Zt?(de&&n.texStorage2D(e.TEXTURE_2D,Vt,Mt,J.width,J.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,Lt,Nt,J)):n.texImage2D(e.TEXTURE_2D,0,Mt,Lt,Nt,J);E(v,Qt)&&x(Q),_t.__version=tt.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function pt(b,v,N){if(v.image.length!==6)return;let Q=q(b,v),j=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+N);let tt=i.get(j);if(j.version!==tt.__version||Q===!0){n.activeTexture(e.TEXTURE0+N);let _t=oe.getPrimaries(oe.workingColorSpace),at=v.colorSpace===Ke?null:oe.getPrimaries(v.colorSpace),ut=v.colorSpace===Ke||_t===at?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Tt=v.isCompressedTexture||v.image[0].isCompressedTexture,Dt=v.image[0]&&v.image[0].isDataTexture,J=[];for(let nt=0;nt<6;nt++)!Tt&&!Dt?J[nt]=g(v.image[nt],!1,!0,s.maxCubemapSize):J[nt]=Dt?v.image[nt].image:v.image[nt],J[nt]=Bt(v,J[nt]);let Qt=J[0],Lt=p(Qt)||a,Nt=r.convert(v.format,v.colorSpace),Mt=r.convert(v.type),dt=A(v.internalFormat,Nt,Mt,v.colorSpace),Ft=a&&v.isVideoTexture!==!0,Zt=tt.__version===void 0||Q===!0,de=P(v,Qt,Lt);z(e.TEXTURE_CUBE_MAP,v,Lt);let Vt;if(Tt){Ft&&Zt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,de,dt,Qt.width,Qt.height);for(let nt=0;nt<6;nt++){Vt=J[nt].mipmaps;for(let T=0;T<Vt.length;T++){let rt=Vt[T];v.format!==ni?Nt!==null?Ft?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,T,0,0,rt.width,rt.height,Nt,rt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,T,dt,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,T,0,0,rt.width,rt.height,Nt,Mt,rt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,T,dt,rt.width,rt.height,0,Nt,Mt,rt.data)}}}else{Vt=v.mipmaps,Ft&&Zt&&(Vt.length>0&&de++,n.texStorage2D(e.TEXTURE_CUBE_MAP,de,dt,J[0].width,J[0].height));for(let nt=0;nt<6;nt++)if(Dt){Ft?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,J[nt].width,J[nt].height,Nt,Mt,J[nt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,dt,J[nt].width,J[nt].height,0,Nt,Mt,J[nt].data);for(let T=0;T<Vt.length;T++){let st=Vt[T].image[nt].image;Ft?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,T+1,0,0,st.width,st.height,Nt,Mt,st.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,T+1,dt,st.width,st.height,0,Nt,Mt,st.data)}}else{Ft?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Nt,Mt,J[nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,dt,Nt,Mt,J[nt]);for(let T=0;T<Vt.length;T++){let rt=Vt[T];Ft?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,T+1,0,0,Nt,Mt,rt.image[nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,T+1,dt,Nt,Mt,rt.image[nt])}}}E(v,Lt)&&x(e.TEXTURE_CUBE_MAP),tt.__version=j.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function ht(b,v,N,Q,j,tt){let _t=r.convert(N.format,N.colorSpace),at=r.convert(N.type),ut=A(N.internalFormat,_t,at,N.colorSpace);if(!i.get(v).__hasExternalTextures){let Dt=Math.max(1,v.width>>tt),J=Math.max(1,v.height>>tt);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?n.texImage3D(j,tt,ut,Dt,J,v.depth,0,_t,at,null):n.texImage2D(j,tt,ut,Dt,J,0,_t,at,null)}n.bindFramebuffer(e.FRAMEBUFFER,b),mt(v)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,j,i.get(N).__webglTexture,0,Ut(v)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,j,i.get(N).__webglTexture,tt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function wt(b,v,N){if(e.bindRenderbuffer(e.RENDERBUFFER,b),v.depthBuffer&&!v.stencilBuffer){let Q=a===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(N||mt(v)){let j=v.depthTexture;j&&j.isDepthTexture&&(j.type===ts?Q=e.DEPTH_COMPONENT32F:j.type===Qi&&(Q=e.DEPTH_COMPONENT24));let tt=Ut(v);mt(v)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt,Q,v.width,v.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,tt,Q,v.width,v.height)}else e.renderbufferStorage(e.RENDERBUFFER,Q,v.width,v.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,b)}else if(v.depthBuffer&&v.stencilBuffer){let Q=Ut(v);N&&mt(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,e.DEPTH24_STENCIL8,v.width,v.height):mt(v)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Q,e.DEPTH24_STENCIL8,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,b)}else{let Q=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let j=0;j<Q.length;j++){let tt=Q[j],_t=r.convert(tt.format,tt.colorSpace),at=r.convert(tt.type),ut=A(tt.internalFormat,_t,at,tt.colorSpace),Tt=Ut(v);N&&mt(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Tt,ut,v.width,v.height):mt(v)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Tt,ut,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,ut,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Rt(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),k(v.depthTexture,0);let Q=i.get(v.depthTexture).__webglTexture,j=Ut(v);if(v.depthTexture.format===Os)mt(v)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Q,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Q,0);else if(v.depthTexture.format===Pr)mt(v)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Q,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function At(b){let v=i.get(b),N=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Rt(v.__webglFramebuffer,b)}else if(N){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]=e.createRenderbuffer(),wt(v.__webglDepthbuffer[Q],b,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=e.createRenderbuffer(),wt(v.__webglDepthbuffer,b,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xt(b,v,N){let Q=i.get(b);v!==void 0&&ht(Q.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),N!==void 0&&At(b)}function D(b){let v=b.texture,N=i.get(b),Q=i.get(v);b.addEventListener("dispose",Y),b.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=v.version,o.memory.textures++);let j=b.isWebGLCubeRenderTarget===!0,tt=b.isWebGLMultipleRenderTargets===!0,_t=p(b)||a;if(j){N.__webglFramebuffer=[];for(let at=0;at<6;at++)if(a&&v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[at]=[];for(let ut=0;ut<v.mipmaps.length;ut++)N.__webglFramebuffer[at][ut]=e.createFramebuffer()}else N.__webglFramebuffer[at]=e.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let at=0;at<v.mipmaps.length;at++)N.__webglFramebuffer[at]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(tt)if(s.drawBuffers){let at=b.texture;for(let ut=0,Tt=at.length;ut<Tt;ut++){let Dt=i.get(at[ut]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&mt(b)===!1){let at=tt?v:[v];N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ut=0;ut<at.length;ut++){let Tt=at[ut];N.__webglColorRenderbuffer[ut]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[ut]);let Dt=r.convert(Tt.format,Tt.colorSpace),J=r.convert(Tt.type),Qt=A(Tt.internalFormat,Dt,J,Tt.colorSpace,b.isXRRenderTarget===!0),Lt=Ut(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,Lt,Qt,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.RENDERBUFFER,N.__webglColorRenderbuffer[ut])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=e.createRenderbuffer(),wt(N.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(j){n.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),z(e.TEXTURE_CUBE_MAP,v,_t);for(let at=0;at<6;at++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let ut=0;ut<v.mipmaps.length;ut++)ht(N.__webglFramebuffer[at][ut],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+at,ut);else ht(N.__webglFramebuffer[at],b,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);E(v,_t)&&x(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(tt){let at=b.texture;for(let ut=0,Tt=at.length;ut<Tt;ut++){let Dt=at[ut],J=i.get(Dt);n.bindTexture(e.TEXTURE_2D,J.__webglTexture),z(e.TEXTURE_2D,Dt,_t),ht(N.__webglFramebuffer,b,Dt,e.COLOR_ATTACHMENT0+ut,e.TEXTURE_2D,0),E(Dt,_t)&&x(e.TEXTURE_2D)}n.unbindTexture()}else{let at=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?at=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(at,Q.__webglTexture),z(at,v,_t),a&&v.mipmaps&&v.mipmaps.length>0)for(let ut=0;ut<v.mipmaps.length;ut++)ht(N.__webglFramebuffer[ut],b,v,e.COLOR_ATTACHMENT0,at,ut);else ht(N.__webglFramebuffer,b,v,e.COLOR_ATTACHMENT0,at,0);E(v,_t)&&x(at),n.unbindTexture()}b.depthBuffer&&At(b)}function He(b){let v=p(b)||a,N=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let Q=0,j=N.length;Q<j;Q++){let tt=N[Q];if(E(tt,v)){let _t=b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,at=i.get(tt).__webglTexture;n.bindTexture(_t,at),x(_t),n.unbindTexture()}}}function St(b){if(a&&b.samples>0&&mt(b)===!1){let v=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],N=b.width,Q=b.height,j=e.COLOR_BUFFER_BIT,tt=[],_t=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,at=i.get(b),ut=b.isWebGLMultipleRenderTargets===!0;if(ut)for(let Tt=0;Tt<v.length;Tt++)n.bindFramebuffer(e.FRAMEBUFFER,at.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Tt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,at.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Tt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let Tt=0;Tt<v.length;Tt++){tt.push(e.COLOR_ATTACHMENT0+Tt),b.depthBuffer&&tt.push(_t);let Dt=at.__ignoreDepthValues!==void 0?at.__ignoreDepthValues:!1;if(Dt===!1&&(b.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),ut&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,at.__webglColorRenderbuffer[Tt]),Dt===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[_t]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_t])),ut){let J=i.get(v[Tt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0)}e.blitFramebuffer(0,0,N,Q,0,0,N,Q,j,e.NEAREST),l&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ut)for(let Tt=0;Tt<v.length;Tt++){n.bindFramebuffer(e.FRAMEBUFFER,at.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Tt,e.RENDERBUFFER,at.__webglColorRenderbuffer[Tt]);let Dt=i.get(v[Tt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,at.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Tt,e.TEXTURE_2D,Dt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}}function Ut(b){return Math.min(s.maxSamples,b.samples)}function mt(b){let v=i.get(b);return a&&b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function le(b){let v=o.render.frame;h.get(b)!==v&&(h.set(b,v),b.update())}function Bt(b,v){let N=b.colorSpace,Q=b.format,j=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Gl||N!==ii&&N!==Ke&&(oe.getTransfer(N)===fe?a===!1?t.has("EXT_sRGB")===!0&&Q===ni?(b.format=Gl,b.minFilter=en,b.generateMipmaps=!1):v=Fa.sRGBToLinear(v):(Q!==ni||j!==is)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),v}this.allocateTextureUnit=C,this.resetTextureUnits=H,this.setTexture2D=k,this.setTexture2DArray=G,this.setTexture3D=X,this.setTextureCube=W,this.rebindTextures=Xt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=mt}function J2(e,t,n){let i=n.isWebGL2;function s(r,o=Ke){let a,c=oe.getTransfer(o);if(r===is)return e.UNSIGNED_BYTE;if(r===Qf)return e.UNSIGNED_SHORT_4_4_4_4;if(r===tp)return e.UNSIGNED_SHORT_5_5_5_1;if(r===V1)return e.BYTE;if(r===H1)return e.SHORT;if(r===yh)return e.UNSIGNED_SHORT;if(r===jf)return e.INT;if(r===Qi)return e.UNSIGNED_INT;if(r===ts)return e.FLOAT;if(r===go)return i?e.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===G1)return e.ALPHA;if(r===ni)return e.RGBA;if(r===W1)return e.LUMINANCE;if(r===X1)return e.LUMINANCE_ALPHA;if(r===Os)return e.DEPTH_COMPONENT;if(r===Pr)return e.DEPTH_STENCIL;if(r===Gl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===q1)return e.RED;if(r===ep)return e.RED_INTEGER;if(r===Y1)return e.RG;if(r===np)return e.RG_INTEGER;if(r===ip)return e.RGBA_INTEGER;if(r===cl||r===ll||r===hl||r===ul)if(c===fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===cl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ll)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===hl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ul)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===cl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ll)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===hl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ul)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Id||r===Ud||r===Dd||r===Nd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Id)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ud)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Dd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Nd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===sp)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Fd||r===Od)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Fd)return c===fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Od)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Bd||r===kd||r===zd||r===Vd||r===Hd||r===Gd||r===Wd||r===Xd||r===qd||r===Yd||r===Zd||r===Jd||r===$d||r===Kd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Bd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===kd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===zd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Vd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Hd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Gd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Wd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===qd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Yd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Zd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Jd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$d)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Kd)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===dl||r===jd||r===Qd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===dl)return c===fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===jd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Qd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Z1||r===tf||r===ef||r===nf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===dl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===tf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ef)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===nf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Fs?i?e.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):e[r]!==void 0?e[r]:null}return{convert:s}}var oh=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Sr=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},$2={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=n.getJointPose(g,i),f=this._getHandJoint(l,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,_=.005;l.inputState.pinching&&u>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Sr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},ah=class extends os{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,m=null,_=null,g=n.getContextAttributes(),p=null,f=null,E=[],x=[],A=new Jt,P=null,R=new Cn;R.layers.enable(1),R.viewport=new ie;let w=new Cn;w.layers.enable(2),w.viewport=new ie;let Y=[R,w],M=new oh;M.layers.enable(1),M.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let q=E[z];return q===void 0&&(q=new mo,E[z]=q),q.getTargetRaySpace()},this.getControllerGrip=function(z){let q=E[z];return q===void 0&&(q=new mo,E[z]=q),q.getGripSpace()},this.getHand=function(z){let q=E[z];return q===void 0&&(q=new mo,E[z]=q),q.getHandSpace()};function Z(z){let q=x.indexOf(z.inputSource);if(q===-1)return;let et=E[q];et!==void 0&&(et.update(z.inputSource,z.frame,l||o),et.dispatchEvent({type:z.type,data:z.inputSource}))}function H(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",C);for(let z=0;z<E.length;z++){let q=x[z];q!==null&&(x[z]=null,E[z].disconnect(q))}S=null,U=null,t.setRenderTarget(p),m=null,u=null,d=null,s=null,f=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",C),g.xrCompatible!==!0&&await n.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let q={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,n,q),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new zi(m.framebufferWidth,m.framebufferHeight,{format:ni,type:is,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let q=null,et=null,pt=null;g.depth&&(pt=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,q=g.stencil?Pr:Os,et=g.stencil?Fs:Qi);let ht={colorFormat:n.RGBA8,depthFormat:pt,scaleFactor:r};d=new XRWebGLBinding(s,n),u=d.createProjectionLayer(ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),f=new zi(u.textureWidth,u.textureHeight,{format:ni,type:is,depthTexture:new Za(u.textureWidth,u.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let wt=t.properties.get(f);wt.__ignoreDepthValues=u.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function C(z){for(let q=0;q<z.removed.length;q++){let et=z.removed[q],pt=x.indexOf(et);pt>=0&&(x[pt]=null,E[pt].disconnect(et))}for(let q=0;q<z.added.length;q++){let et=z.added[q],pt=x.indexOf(et);if(pt===-1){for(let wt=0;wt<E.length;wt++)if(wt>=x.length){x.push(et),pt=wt;break}else if(x[wt]===null){x[wt]=et,pt=wt;break}if(pt===-1)break}let ht=E[pt];ht&&ht.connect(et)}}let L=new O,k=new O;function G(z,q,et){L.setFromMatrixPosition(q.matrixWorld),k.setFromMatrixPosition(et.matrixWorld);let pt=L.distanceTo(k),ht=q.projectionMatrix.elements,wt=et.projectionMatrix.elements,Rt=ht[14]/(ht[10]-1),At=ht[14]/(ht[10]+1),Xt=(ht[9]+1)/ht[5],D=(ht[9]-1)/ht[5],He=(ht[8]-1)/ht[0],St=(wt[8]+1)/wt[0],Ut=Rt*He,mt=Rt*St,le=pt/(-He+St),Bt=le*-He;q.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Bt),z.translateZ(le),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let b=Rt+le,v=At+le,N=Ut-Bt,Q=mt+(pt-Bt),j=Xt*At/v*b,tt=D*At/v*b;z.projectionMatrix.makePerspective(N,Q,j,tt,b,v),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function X(z,q){q===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(q.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;M.near=w.near=R.near=z.near,M.far=w.far=R.far=z.far,(S!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,U=M.far);let q=z.parent,et=M.cameras;X(M,q);for(let pt=0;pt<et.length;pt++)X(et[pt],q);et.length===2?G(M,R,w):M.projectionMatrix.copy(R.projectionMatrix),W(z,M,q)};function W(z,q,et){et===null?z.matrix.copy(q.matrixWorld):(z.matrix.copy(et.matrixWorld),z.matrix.invert(),z.matrix.multiply(q.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(q.projectionMatrix),z.projectionMatrixInverse.copy(q.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Wl*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)};let K=null;function $(z,q){if(h=q.getViewerPose(l||o),_=q,h!==null){let et=h.views;m!==null&&(t.setRenderTargetFramebuffer(f,m.framebuffer),t.setRenderTarget(f));let pt=!1;et.length!==M.cameras.length&&(M.cameras.length=0,pt=!0);for(let ht=0;ht<et.length;ht++){let wt=et[ht],Rt=null;if(m!==null)Rt=m.getViewport(wt);else{let Xt=d.getViewSubImage(u,wt);Rt=Xt.viewport,ht===0&&(t.setRenderTargetTextures(f,Xt.colorTexture,u.ignoreDepthValues?void 0:Xt.depthStencilTexture),t.setRenderTarget(f))}let At=Y[ht];At===void 0&&(At=new Cn,At.layers.enable(ht),At.viewport=new ie,Y[ht]=At),At.matrix.fromArray(wt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(wt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),ht===0&&(M.matrix.copy(At.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),pt===!0&&M.cameras.push(At)}}for(let et=0;et<E.length;et++){let pt=x[et],ht=E[et];pt!==null&&ht!==void 0&&ht.update(pt,q,l||o)}K&&K(z,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),_=null}let ot=new hp;ot.setAnimationLoop($),this.setAnimationLoop=function(z){K=z},this.dispose=function(){}}};function K2(e,t){function n(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,lp(e)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,E,x,A){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,A)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),g(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,E,x):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,n(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,n(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===mn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,n(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===mn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,n(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,n(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let E=t.get(f).envMap;if(E&&(p.envMap.value=E,p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let x=e._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*x,n(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,n(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,E,x){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*E,p.scale.value=x*.5,f.map&&(p.map.value=f.map,n(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,n(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,p.roughnessMapTransform)),t.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,E){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===mn&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let E=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j2(e,t,n,i){let s={},r={},o=[],a=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,x){let A=x.program;i.uniformBlockBinding(E,A)}function l(E,x){let A=s[E.id];A===void 0&&(_(E),A=h(E),s[E.id]=A,E.addEventListener("dispose",p));let P=x.program;i.updateUBOMapping(E,P);let R=t.render.frame;r[E.id]!==R&&(u(E),r[E.id]=R)}function h(E){let x=d();E.__bindingPointIndex=x;let A=e.createBuffer(),P=E.__size,R=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,P,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,A),A}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let x=s[E.id],A=E.uniforms,P=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let R=0,w=A.length;R<w;R++){let Y=Array.isArray(A[R])?A[R]:[A[R]];for(let M=0,S=Y.length;M<S;M++){let U=Y[M];if(m(U,R,M,P)===!0){let Z=U.__offset,H=Array.isArray(U.value)?U.value:[U.value],C=0;for(let L=0;L<H.length;L++){let k=H[L],G=g(k);typeof k=="number"||typeof k=="boolean"?(U.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,Z+C,U.__data)):k.isMatrix3?(U.__data[0]=k.elements[0],U.__data[1]=k.elements[1],U.__data[2]=k.elements[2],U.__data[3]=0,U.__data[4]=k.elements[3],U.__data[5]=k.elements[4],U.__data[6]=k.elements[5],U.__data[7]=0,U.__data[8]=k.elements[6],U.__data[9]=k.elements[7],U.__data[10]=k.elements[8],U.__data[11]=0):(k.toArray(U.__data,C),C+=G.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,Z,U.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(E,x,A,P){let R=E.value,w=x+"_"+A;if(P[w]===void 0)return typeof R=="number"||typeof R=="boolean"?P[w]=R:P[w]=R.clone(),!0;{let Y=P[w];if(typeof R=="number"||typeof R=="boolean"){if(Y!==R)return P[w]=R,!0}else if(Y.equals(R)===!1)return Y.copy(R),!0}return!1}function _(E){let x=E.uniforms,A=0,P=16;for(let w=0,Y=x.length;w<Y;w++){let M=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,U=M.length;S<U;S++){let Z=M[S],H=Array.isArray(Z.value)?Z.value:[Z.value];for(let C=0,L=H.length;C<L;C++){let k=H[C],G=g(k),X=A%P;X!==0&&P-X<G.boundary&&(A+=P-X),Z.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=A,A+=G.storage}}}let R=A%P;return R>0&&(A+=P-R),E.__size=A,E.__cache={},this}function g(E){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function p(E){let x=E.target;x.removeEventListener("dispose",p);let A=o.indexOf(x.__bindingPointIndex);o.splice(A,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let E in s)e.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Mo=class{constructor(t={}){let{canvas:n=a_(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,f=[],E=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this._useLegacyLights=!1,this.toneMapping=ns,this.toneMappingExposure=1;let x=this,A=!1,P=0,R=0,w=null,Y=-1,M=null,S=new ie,U=new ie,Z=null,H=new ee(0),C=0,L=n.width,k=n.height,G=1,X=null,W=null,K=new ie(0,0,L,k),$=new ie(0,0,L,k),ot=!1,z=new qa,q=!1,et=!1,pt=null,ht=new nn,wt=new Jt,Rt=new O,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Xt(){return w===null?G:1}let D=i;function He(y,I){for(let B=0;B<y.length;B++){let V=y[B],F=n.getContext(V,I);if(F!==null)return F}return null}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",nt,!1),n.addEventListener("webglcontextrestored",T,!1),n.addEventListener("webglcontextcreationerror",rt,!1),D===null){let I=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&I.shift(),D=He(I,y),D===null)throw He(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let St,Ut,mt,le,Bt,b,v,N,Q,j,tt,_t,at,ut,Tt,Dt,J,Qt,Lt,Nt,Mt,dt,Ft,Zt;function de(){St=new _y(D),Ut=new uy(D,St,t),St.init(Ut),dt=new J2(D,St,Ut),mt=new Y2(D,St,Ut),le=new yy(D),Bt=new N2,b=new Z2(D,St,mt,Bt,Ut,dt,le),v=new fy(x),N=new gy(x),Q=new R_(D,Ut),Ft=new ly(D,St,Q,Ut),j=new vy(D,Q,le,Ft),tt=new Ey(D,j,Q,le),Lt=new Sy(D,Ut,b),Dt=new dy(Bt),_t=new D2(x,v,N,St,Ut,Ft,Dt),at=new K2(x,Bt),ut=new O2,Tt=new G2(St,Ut),Qt=new cy(x,v,N,mt,tt,u,c),J=new q2(x,tt,Ut),Zt=new j2(D,le,Ut,mt),Nt=new hy(D,St,le,Ut),Mt=new xy(D,St,le,Ut),le.programs=_t.programs,x.capabilities=Ut,x.extensions=St,x.properties=Bt,x.renderLists=ut,x.shadowMap=J,x.state=mt,x.info=le}de();let Vt=new ah(x,D);this.xr=Vt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=St.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=St.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(y){y!==void 0&&(G=y,this.setSize(L,k,!1))},this.getSize=function(y){return y.set(L,k)},this.setSize=function(y,I,B=!0){if(Vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=y,k=I,n.width=Math.floor(y*G),n.height=Math.floor(I*G),B===!0&&(n.style.width=y+"px",n.style.height=I+"px"),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(L*G,k*G).floor()},this.setDrawingBufferSize=function(y,I,B){L=y,k=I,G=B,n.width=Math.floor(y*B),n.height=Math.floor(I*B),this.setViewport(0,0,y,I)},this.getCurrentViewport=function(y){return y.copy(S)},this.getViewport=function(y){return y.copy(K)},this.setViewport=function(y,I,B,V){y.isVector4?K.set(y.x,y.y,y.z,y.w):K.set(y,I,B,V),mt.viewport(S.copy(K).multiplyScalar(G).floor())},this.getScissor=function(y){return y.copy($)},this.setScissor=function(y,I,B,V){y.isVector4?$.set(y.x,y.y,y.z,y.w):$.set(y,I,B,V),mt.scissor(U.copy($).multiplyScalar(G).floor())},this.getScissorTest=function(){return ot},this.setScissorTest=function(y){mt.setScissorTest(ot=y)},this.setOpaqueSort=function(y){X=y},this.setTransparentSort=function(y){W=y},this.getClearColor=function(y){return y.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(y=!0,I=!0,B=!0){let V=0;if(y){let F=!1;if(w!==null){let ct=w.texture.format;F=ct===ip||ct===np||ct===ep}if(F){let ct=w.texture.type,yt=ct===is||ct===Qi||ct===yh||ct===Fs||ct===Qf||ct===tp,Pt=Qt.getClearColor(),It=Qt.getClearAlpha(),Gt=Pt.r,Ot=Pt.g,kt=Pt.b;yt?(m[0]=Gt,m[1]=Ot,m[2]=kt,m[3]=It,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Gt,_[1]=Ot,_[2]=kt,_[3]=It,D.clearBufferiv(D.COLOR,0,_))}else V|=D.COLOR_BUFFER_BIT}I&&(V|=D.DEPTH_BUFFER_BIT),B&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",nt,!1),n.removeEventListener("webglcontextrestored",T,!1),n.removeEventListener("webglcontextcreationerror",rt,!1),ut.dispose(),Tt.dispose(),Bt.dispose(),v.dispose(),N.dispose(),tt.dispose(),Ft.dispose(),Zt.dispose(),_t.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",Ae),Vt.removeEventListener("sessionend",te),pt&&(pt.dispose(),pt=null),Ie.stop()};function nt(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function T(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let y=le.autoReset,I=J.enabled,B=J.autoUpdate,V=J.needsUpdate,F=J.type;de(),le.autoReset=y,J.enabled=I,J.autoUpdate=B,J.needsUpdate=V,J.type=F}function rt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function st(y){let I=y.target;I.removeEventListener("dispose",st),Ct(I)}function Ct(y){Et(y),Bt.remove(y)}function Et(y){let I=Bt.get(y).programs;I!==void 0&&(I.forEach(function(B){_t.releaseProgram(B)}),y.isShaderMaterial&&_t.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,B,V,F,ct){I===null&&(I=At);let yt=F.isMesh&&F.matrixWorld.determinant()<0,Pt=s1(y,I,B,V,F);mt.setMaterial(V,yt);let It=B.index,Gt=1;if(V.wireframe===!0){if(It=j.getWireframeAttribute(B),It===void 0)return;Gt=2}let Ot=B.drawRange,kt=B.attributes.position,Ue=Ot.start*Gt,An=(Ot.start+Ot.count)*Gt;ct!==null&&(Ue=Math.max(Ue,ct.start*Gt),An=Math.min(An,(ct.start+ct.count)*Gt)),It!==null?(Ue=Math.max(Ue,0),An=Math.min(An,It.count)):kt!=null&&(Ue=Math.max(Ue,0),An=Math.min(An,kt.count));let Ye=An-Ue;if(Ye<0||Ye===1/0)return;Ft.setup(F,V,Pt,B,It);let Li,Ee=Nt;if(It!==null&&(Li=Q.get(It),Ee=Mt,Ee.setIndex(Li)),F.isMesh)V.wireframe===!0?(mt.setLineWidth(V.wireframeLinewidth*Xt()),Ee.setMode(D.LINES)):Ee.setMode(D.TRIANGLES);else if(F.isLine){let Wt=V.linewidth;Wt===void 0&&(Wt=1),mt.setLineWidth(Wt*Xt()),F.isLineSegments?Ee.setMode(D.LINES):F.isLineLoop?Ee.setMode(D.LINE_LOOP):Ee.setMode(D.LINE_STRIP)}else F.isPoints?Ee.setMode(D.POINTS):F.isSprite&&Ee.setMode(D.TRIANGLES);if(F.isBatchedMesh)Ee.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)Ee.renderInstances(Ue,Ye,F.count);else if(B.isInstancedBufferGeometry){let Wt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,il=Math.min(B.instanceCount,Wt);Ee.renderInstances(Ue,Ye,il)}else Ee.render(Ue,Ye)};function se(y,I,B){y.transparent===!0&&y.side===ti&&y.forceSinglePass===!1?(y.side=mn,y.needsUpdate=!0,ra(y,I,B),y.side=ss,y.needsUpdate=!0,ra(y,I,B),y.side=ti):ra(y,I,B)}this.compile=function(y,I,B=null){B===null&&(B=y),p=Tt.get(B),p.init(),E.push(p),B.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),y!==B&&y.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights(x._useLegacyLights);let V=new Set;return y.traverse(function(F){let ct=F.material;if(ct)if(Array.isArray(ct))for(let yt=0;yt<ct.length;yt++){let Pt=ct[yt];se(Pt,B,F),V.add(Pt)}else se(ct,B,F),V.add(ct)}),E.pop(),p=null,V},this.compileAsync=function(y,I,B=null){let V=this.compile(y,I,B);return new Promise(F=>{function ct(){if(V.forEach(function(yt){Bt.get(yt).currentProgram.isReady()&&V.delete(yt)}),V.size===0){F(y);return}setTimeout(ct,10)}St.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let xt=null;function re(y){xt&&xt(y)}function Ae(){Ie.stop()}function te(){Ie.start()}let Ie=new hp;Ie.setAnimationLoop(re),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(y){xt=y,Vt.setAnimationLoop(y),y===null?Ie.stop():Ie.start()},Vt.addEventListener("sessionstart",Ae),Vt.addEventListener("sessionend",te),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera(I),I=Vt.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,I,w),p=Tt.get(y,E.length),p.init(),E.push(p),ht.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),z.setFromProjectionMatrix(ht),et=this.localClippingEnabled,q=Dt.init(this.clippingPlanes,et),g=ut.get(y,f.length),g.init(),f.push(g),Oe(y,I,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(X,W),this.info.render.frame++,q===!0&&Dt.beginShadows();let B=p.state.shadowsArray;if(J.render(B,y,I),q===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Qt.render(g,y),p.setupLights(x._useLegacyLights),I.isArrayCamera){let V=I.cameras;for(let F=0,ct=V.length;F<ct;F++){let yt=V[F];As(g,y,yt,yt.viewport)}}else As(g,y,I);w!==null&&(b.updateMultisampleRenderTarget(w),b.updateRenderTargetMipmap(w)),y.isScene===!0&&y.onAfterRender(x,y,I),Ft.resetDefaultState(),Y=-1,M=null,E.pop(),E.length>0?p=E[E.length-1]:p=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function Oe(y,I,B,V){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)B=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||z.intersectsSprite(y)){V&&Rt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ht);let yt=tt.update(y),Pt=y.material;Pt.visible&&g.push(y,yt,Pt,B,Rt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||z.intersectsObject(y))){let yt=tt.update(y),Pt=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Rt.copy(y.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Rt.copy(yt.boundingSphere.center)),Rt.applyMatrix4(y.matrixWorld).applyMatrix4(ht)),Array.isArray(Pt)){let It=yt.groups;for(let Gt=0,Ot=It.length;Gt<Ot;Gt++){let kt=It[Gt],Ue=Pt[kt.materialIndex];Ue&&Ue.visible&&g.push(y,yt,Ue,B,Rt.z,kt)}}else Pt.visible&&g.push(y,yt,Pt,B,Rt.z,null)}}let ct=y.children;for(let yt=0,Pt=ct.length;yt<Pt;yt++)Oe(ct[yt],I,B,V)}function As(y,I,B,V){let F=y.opaque,ct=y.transmissive,yt=y.transparent;p.setupLightsView(B),q===!0&&Dt.setGlobalState(x.clippingPlanes,B),ct.length>0&&Pi(F,ct,I,B),V&&mt.viewport(S.copy(V)),F.length>0&&ir(F,I,B),ct.length>0&&ir(ct,I,B),yt.length>0&&ir(yt,I,B),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Pi(y,I,B,V){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;let ct=Ut.isWebGL2;pt===null&&(pt=new zi(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")?go:is,minFilter:rs,samples:ct?4:0})),x.getDrawingBufferSize(wt),ct?pt.setSize(wt.x,wt.y):pt.setSize(Xl(wt.x),Xl(wt.y));let yt=x.getRenderTarget();x.setRenderTarget(pt),x.getClearColor(H),C=x.getClearAlpha(),C<1&&x.setClearColor(16777215,.5),x.clear();let Pt=x.toneMapping;x.toneMapping=ns,ir(y,B,V),b.updateMultisampleRenderTarget(pt),b.updateRenderTargetMipmap(pt);let It=!1;for(let Gt=0,Ot=I.length;Gt<Ot;Gt++){let kt=I[Gt],Ue=kt.object,An=kt.geometry,Ye=kt.material,Li=kt.group;if(Ye.side===ti&&Ue.layers.test(V.layers)){let Ee=Ye.side;Ye.side=mn,Ye.needsUpdate=!0,oo(Ue,B,V,An,Ye,Li),Ye.side=Ee,Ye.needsUpdate=!0,It=!0}}It===!0&&(b.updateMultisampleRenderTarget(pt),b.updateRenderTargetMipmap(pt)),x.setRenderTarget(yt),x.setClearColor(H,C),x.toneMapping=Pt}function ir(y,I,B){let V=I.isScene===!0?I.overrideMaterial:null;for(let F=0,ct=y.length;F<ct;F++){let yt=y[F],Pt=yt.object,It=yt.geometry,Gt=V===null?yt.material:V,Ot=yt.group;Pt.layers.test(B.layers)&&oo(Pt,I,B,It,Gt,Ot)}}function oo(y,I,B,V,F,ct){y.onBeforeRender(x,I,B,V,F,ct),y.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),F.onBeforeRender(x,I,B,V,y,ct),F.transparent===!0&&F.side===ti&&F.forceSinglePass===!1?(F.side=mn,F.needsUpdate=!0,x.renderBufferDirect(B,I,V,F,y,ct),F.side=ss,F.needsUpdate=!0,x.renderBufferDirect(B,I,V,F,y,ct),F.side=ti):x.renderBufferDirect(B,I,V,F,y,ct),y.onAfterRender(x,I,B,V,F,ct)}function ra(y,I,B){I.isScene!==!0&&(I=At);let V=Bt.get(y),F=p.state.lights,ct=p.state.shadowsArray,yt=F.state.version,Pt=_t.getParameters(y,F.state,ct,I,B),It=_t.getProgramCacheKey(Pt),Gt=V.programs;V.environment=y.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(y.isMeshStandardMaterial?N:v).get(y.envMap||V.environment),Gt===void 0&&(y.addEventListener("dispose",st),Gt=new Map,V.programs=Gt);let Ot=Gt.get(It);if(Ot!==void 0){if(V.currentProgram===Ot&&V.lightsStateVersion===yt)return bd(y,Pt),Ot}else Pt.uniforms=_t.getUniforms(y),y.onBuild(B,Pt,x),y.onBeforeCompile(Pt,x),Ot=_t.acquireProgram(Pt,It),Gt.set(It,Ot),V.uniforms=Pt.uniforms;let kt=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(kt.clippingPlanes=Dt.uniform),bd(y,Pt),V.needsLights=o1(y),V.lightsStateVersion=yt,V.needsLights&&(kt.ambientLightColor.value=F.state.ambient,kt.lightProbe.value=F.state.probe,kt.directionalLights.value=F.state.directional,kt.directionalLightShadows.value=F.state.directionalShadow,kt.spotLights.value=F.state.spot,kt.spotLightShadows.value=F.state.spotShadow,kt.rectAreaLights.value=F.state.rectArea,kt.ltc_1.value=F.state.rectAreaLTC1,kt.ltc_2.value=F.state.rectAreaLTC2,kt.pointLights.value=F.state.point,kt.pointLightShadows.value=F.state.pointShadow,kt.hemisphereLights.value=F.state.hemi,kt.directionalShadowMap.value=F.state.directionalShadowMap,kt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,kt.spotShadowMap.value=F.state.spotShadowMap,kt.spotLightMatrix.value=F.state.spotLightMatrix,kt.spotLightMap.value=F.state.spotLightMap,kt.pointShadowMap.value=F.state.pointShadowMap,kt.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Ot,V.uniformsList=null,Ot}function Md(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=Ar.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function bd(y,I){let B=Bt.get(y);B.outputColorSpace=I.outputColorSpace,B.batching=I.batching,B.instancing=I.instancing,B.instancingColor=I.instancingColor,B.skinning=I.skinning,B.morphTargets=I.morphTargets,B.morphNormals=I.morphNormals,B.morphColors=I.morphColors,B.morphTargetsCount=I.morphTargetsCount,B.numClippingPlanes=I.numClippingPlanes,B.numIntersection=I.numClipIntersection,B.vertexAlphas=I.vertexAlphas,B.vertexTangents=I.vertexTangents,B.toneMapping=I.toneMapping}function s1(y,I,B,V,F){I.isScene!==!0&&(I=At),b.resetTextureUnits();let ct=I.fog,yt=V.isMeshStandardMaterial?I.environment:null,Pt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ii,It=(V.isMeshStandardMaterial?N:v).get(V.envMap||yt),Gt=V.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ot=!!B.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),kt=!!B.morphAttributes.position,Ue=!!B.morphAttributes.normal,An=!!B.morphAttributes.color,Ye=ns;V.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ye=x.toneMapping);let Li=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Ee=Li!==void 0?Li.length:0,Wt=Bt.get(V),il=p.state.lights;if(q===!0&&(et===!0||y!==M)){let Bn=y===M&&V.id===Y;Dt.setState(V,y,Bn)}let Te=!1;V.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==il.state.version||Wt.outputColorSpace!==Pt||F.isBatchedMesh&&Wt.batching===!1||!F.isBatchedMesh&&Wt.batching===!0||F.isInstancedMesh&&Wt.instancing===!1||!F.isInstancedMesh&&Wt.instancing===!0||F.isSkinnedMesh&&Wt.skinning===!1||!F.isSkinnedMesh&&Wt.skinning===!0||F.isInstancedMesh&&Wt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Wt.instancingColor===!1&&F.instanceColor!==null||Wt.envMap!==It||V.fog===!0&&Wt.fog!==ct||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Dt.numPlanes||Wt.numIntersection!==Dt.numIntersection)||Wt.vertexAlphas!==Gt||Wt.vertexTangents!==Ot||Wt.morphTargets!==kt||Wt.morphNormals!==Ue||Wt.morphColors!==An||Wt.toneMapping!==Ye||Ut.isWebGL2===!0&&Wt.morphTargetsCount!==Ee)&&(Te=!0):(Te=!0,Wt.__version=V.version);let Ts=Wt.currentProgram;Te===!0&&(Ts=ra(V,I,F));let Sd=!1,ao=!1,sl=!1,je=Ts.getUniforms(),Rs=Wt.uniforms;if(mt.useProgram(Ts.program)&&(Sd=!0,ao=!0,sl=!0),V.id!==Y&&(Y=V.id,ao=!0),Sd||M!==y){je.setValue(D,"projectionMatrix",y.projectionMatrix),je.setValue(D,"viewMatrix",y.matrixWorldInverse);let Bn=je.map.cameraPosition;Bn!==void 0&&Bn.setValue(D,Rt.setFromMatrixPosition(y.matrixWorld)),Ut.logarithmicDepthBuffer&&je.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&je.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,ao=!0,sl=!0)}if(F.isSkinnedMesh){je.setOptional(D,F,"bindMatrix"),je.setOptional(D,F,"bindMatrixInverse");let Bn=F.skeleton;Bn&&(Ut.floatVertexTextures?(Bn.boneTexture===null&&Bn.computeBoneTexture(),je.setValue(D,"boneTexture",Bn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}F.isBatchedMesh&&(je.setOptional(D,F,"batchingTexture"),je.setValue(D,"batchingTexture",F._matricesTexture,b));let rl=B.morphAttributes;if((rl.position!==void 0||rl.normal!==void 0||rl.color!==void 0&&Ut.isWebGL2===!0)&&Lt.update(F,B,Ts),(ao||Wt.receiveShadow!==F.receiveShadow)&&(Wt.receiveShadow=F.receiveShadow,je.setValue(D,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Rs.envMap.value=It,Rs.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),ao&&(je.setValue(D,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&r1(Rs,sl),ct&&V.fog===!0&&at.refreshFogUniforms(Rs,ct),at.refreshMaterialUniforms(Rs,V,G,k,pt),Ar.upload(D,Md(Wt),Rs,b)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ar.upload(D,Md(Wt),Rs,b),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&je.setValue(D,"center",F.center),je.setValue(D,"modelViewMatrix",F.modelViewMatrix),je.setValue(D,"normalMatrix",F.normalMatrix),je.setValue(D,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Bn=V.uniformsGroups;for(let ol=0,a1=Bn.length;ol<a1;ol++)if(Ut.isWebGL2){let Ed=Bn[ol];Zt.update(Ed,Ts),Zt.bind(Ed,Ts)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ts}function r1(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function o1(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(y,I,B){Bt.get(y.texture).__webglTexture=I,Bt.get(y.depthTexture).__webglTexture=B;let V=Bt.get(y);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=B===void 0,V.__autoAllocateDepthBuffer||St.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(y,I){let B=Bt.get(y);B.__webglFramebuffer=I,B.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,B=0){w=y,P=I,R=B;let V=!0,F=null,ct=!1,yt=!1;if(y){let It=Bt.get(y);It.__useDefaultFramebuffer!==void 0?(mt.bindFramebuffer(D.FRAMEBUFFER,null),V=!1):It.__webglFramebuffer===void 0?b.setupRenderTarget(y):It.__hasExternalTextures&&b.rebindTextures(y,Bt.get(y.texture).__webglTexture,Bt.get(y.depthTexture).__webglTexture);let Gt=y.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(yt=!0);let Ot=Bt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ot[I])?F=Ot[I][B]:F=Ot[I],ct=!0):Ut.isWebGL2&&y.samples>0&&b.useMultisampledRTT(y)===!1?F=Bt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ot)?F=Ot[B]:F=Ot,S.copy(y.viewport),U.copy(y.scissor),Z=y.scissorTest}else S.copy(K).multiplyScalar(G).floor(),U.copy($).multiplyScalar(G).floor(),Z=ot;if(mt.bindFramebuffer(D.FRAMEBUFFER,F)&&Ut.drawBuffers&&V&&mt.drawBuffers(y,F),mt.viewport(S),mt.scissor(U),mt.setScissorTest(Z),ct){let It=Bt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,It.__webglTexture,B)}else if(yt){let It=Bt.get(y.texture),Gt=I||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.__webglTexture,B||0,Gt)}Y=-1},this.readRenderTargetPixels=function(y,I,B,V,F,ct,yt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Bt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){mt.bindFramebuffer(D.FRAMEBUFFER,Pt);try{let It=y.texture,Gt=It.format,Ot=It.type;if(Gt!==ni&&dt.convert(Gt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let kt=Ot===go&&(St.has("EXT_color_buffer_half_float")||Ut.isWebGL2&&St.has("EXT_color_buffer_float"));if(Ot!==is&&dt.convert(Ot)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ot===ts&&(Ut.isWebGL2||St.has("OES_texture_float")||St.has("WEBGL_color_buffer_float")))&&!kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-V&&B>=0&&B<=y.height-F&&D.readPixels(I,B,V,F,dt.convert(Gt),dt.convert(Ot),ct)}finally{let It=w!==null?Bt.get(w).__webglFramebuffer:null;mt.bindFramebuffer(D.FRAMEBUFFER,It)}}},this.copyFramebufferToTexture=function(y,I,B=0){let V=Math.pow(2,-B),F=Math.floor(I.image.width*V),ct=Math.floor(I.image.height*V);b.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,B,0,0,y.x,y.y,F,ct),mt.unbindTexture()},this.copyTextureToTexture=function(y,I,B,V=0){let F=I.image.width,ct=I.image.height,yt=dt.convert(B.format),Pt=dt.convert(B.type);b.setTexture2D(B,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment),I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,V,y.x,y.y,F,ct,yt,Pt,I.image.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,V,y.x,y.y,I.mipmaps[0].width,I.mipmaps[0].height,yt,I.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,V,y.x,y.y,yt,Pt,I.image),V===0&&B.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),mt.unbindTexture()},this.copyTextureToTexture3D=function(y,I,B,V,F=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ct=y.max.x-y.min.x+1,yt=y.max.y-y.min.y+1,Pt=y.max.z-y.min.z+1,It=dt.convert(V.format),Gt=dt.convert(V.type),Ot;if(V.isData3DTexture)b.setTexture3D(V,0),Ot=D.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)b.setTexture2DArray(V,0),Ot=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let kt=D.getParameter(D.UNPACK_ROW_LENGTH),Ue=D.getParameter(D.UNPACK_IMAGE_HEIGHT),An=D.getParameter(D.UNPACK_SKIP_PIXELS),Ye=D.getParameter(D.UNPACK_SKIP_ROWS),Li=D.getParameter(D.UNPACK_SKIP_IMAGES),Ee=B.isCompressedTexture?B.mipmaps[F]:B.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Ee.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,y.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,y.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,y.min.z),B.isDataTexture||B.isData3DTexture?D.texSubImage3D(Ot,F,I.x,I.y,I.z,ct,yt,Pt,It,Gt,Ee.data):B.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(Ot,F,I.x,I.y,I.z,ct,yt,Pt,It,Ee.data)):D.texSubImage3D(Ot,F,I.x,I.y,I.z,ct,yt,Pt,It,Gt,Ee),D.pixelStorei(D.UNPACK_ROW_LENGTH,kt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ue),D.pixelStorei(D.UNPACK_SKIP_PIXELS,An),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ye),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Li),F===0&&V.generateMipmaps&&D.generateMipmap(Ot),mt.unbindTexture()},this.initTexture=function(y){y.isCubeTexture?b.setTextureCube(y,0):y.isData3DTexture?b.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?b.setTexture2DArray(y,0):b.setTexture2D(y,0),mt.unbindTexture()},this.resetState=function(){P=0,R=0,w=null,mt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=t===Mh?"display-p3":"srgb",n.unpackColorSpace=oe.workingColorSpace===ja?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===$e?Bs:rp}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Bs?$e:ii}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ch=class extends Mo{};ch.prototype.isWebGL1Renderer=!0;var Ja=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}};function Ra(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Q2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Ur=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break e}o=n.length;break n}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=n[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends Ur{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sf,endingEnd:sf}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rf:r=t,a=2*n-i;break;case of:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case rf:o=t,c=2*i-n;break;case of:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=n}let l=(i-n)*.5,h=this.valueSize;this._weightPrev=l/(n-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,_=(i-n)/(s-n),g=_*_,p=g*_,f=-u*p+2*u*g-u*_,E=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*_+1,x=(-1-m)*p+(1.5+m)*g+.5*_,A=m*p-m*g;for(let P=0;P!==a;++P)r[P]=f*o[h+P]+E*o[l+P]+x*o[c+P]+A*o[d+P];return r}},hh=class extends Ur{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-n)/(s-n),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},uh=class extends Ur{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ra(n,this.TimeBufferType),this.values=Ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Ra(t.times,Array),values:Ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Pa:n=this.InterpolantFactoryMethodDiscrete;break;case La:n=this.InterpolantFactoryMethodLinear;break;case fl:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Q2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*i,u=d-i,m=d+i;for(let _=0;_!==i;++_){let g=n[d+_];if(g!==n[u+_]||g!==n[m+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let m=0;m!==i;++m)n[u+m]=n[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)n[c+l]=n[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=La;var zs=class extends oi{};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Pa;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends oi{};dh.prototype.ValueTypeName="color";var fh=class extends oi{};fh.prototype.ValueTypeName="number";var ph=class extends Ur{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-n)/(s-n),l=t*a;for(let h=l+a;l!==h;l+=4)as.slerpFlat(r,0,o,l-a,o,l,c);return r}},bo=class extends oi{InterpolantFactoryMethodLinear(t){return new ph(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.DefaultInterpolation=La;bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends oi{};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Pa;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends oi{};mh.prototype.ValueTypeName="vector";var Zf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},gh=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let m=l[d],_=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}},tM=new gh,So=class{constructor(t){this.manager=t!==void 0?t:tM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";var _h=class extends So{constructor(t){super(t)}load(t,n,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Zf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){n&&n(o),r.manager.itemEnd(t)},0),o;let a=_o("img");function c(){h(),Zf.add(t,this),n&&n(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Dr=class extends So{constructor(t){super(t)}load(t,n,i,s){let r=new Vn,o=new _h(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}};var Sh="\\[\\]\\.:\\/",eM=new RegExp("["+Sh+"]","g"),Eh="[^"+Sh+"]",nM="[^"+Sh.replace("\\.","")+"]",iM=/((?:WC+[\/:])*)/.source.replace("WC",Eh),sM=/(WCOD+)?/.source.replace("WCOD",nM),rM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),oM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),aM=new RegExp("^"+iM+sM+rM+oM+"$"),cM=["material","materials","bones","map"],vh=class{constructor(t,n,i){let s=i||xe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},xe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(eM,"")}static parseTrackName(t){let n=aM.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=vh;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var _p=`uniform vec4 xw,xbA,xbB; uniform sampler2D xA,xB; uniform float xk,xc; uniform vec2 xo; uniform vec4 iA[2],iB[2]; // xw \u7709\u9AD8,\u7709\u50BE,\u773C\u50BE,\u775C\u773C ; xo \u53EF\u7728\u773C,\u53EF\u8B1B\u8A71
void eyes2(vec4 a,vec4 b,out vec4 A,out vec4 B){ A=a; B=b; if(a.z<.001){ A=b; B=vec4(0.); } else if(b.z>.001&&abs(a.x-b.x)<.7*(a.z+b.z)){ A=vec4((a.xy*a.z+b.xy*b.z)/(a.z+b.z),max(a.z,b.z),max(a.w,b.w)); B=vec4(0.); } }
vec2 warpEye(vec2 q,vec4 e,float mx){ if(e.z<.001) return vec2(0.); float s=mx>e.x?1.:-1.; vec2 d=(q-e.xy)/e.zw; vec2 o=vec2(0.); vec2 bd=(q-vec2(e.x,e.y-.112))/vec2(e.z*1.45,.050); float wb=exp(-pow(dot(bd,bd),2.)); float ix=clamp(d.x*s,-1.2,1.2); o.y+=wb*(xw.x*.020-xw.y*.021*ix);
  vec2 ed=d*vec2(.74,.70); float we=exp(-pow(dot(ed,ed),2.)); o.y-=we*xw.z*.019*ix; float k=1.+xw.w*.10; o.y+=we*(q.y-e.y)*(1./k-1.); return o; }
vec4 drawn(vec4 c,sampler2D X,vec4 bx,vec2 q,vec4 a,vec4 b,vec4 m){ vec2 p=(q-bx.xy)/bx.zw; if(xk<.004||p.x<0.||p.y<0.||p.x>1.||p.y>1.) return c; float h=.5-.002; vec4 P=texture2D(X,vec2(p.x,p.y*h+.0005)); float k=texture2D(X,vec2(p.x,.5025+p.y*(h-.002))).r*xk;
  float th=0.; for(int i=0;i<2;i++){ vec4 e=i==0?a:b; if(e.z<.001) continue; vec2 d=(q-e.xy-vec2(0.,.004))/(e.zw*vec2(1.32,1.45)); th=max(th,(1.-smoothstep(.80,1.05,length(d)))*smoothstep(.04,.42,i==0?bl.x:bl.y)); } k*=1.-th*xo.x;
  vec2 d=(q-m.xy-vec2(0.,.012))/vec2(.106,.070); k*=1.-(1.-smoothstep(.75,1.05,length(d)))*smoothstep(.10,.30,mo)*xo.y; return mix(c,P,k); }
`,wh={none:{n:"\u4E00\u822C"},grin:{n:"\u958B\u5FC3",eye:1},laugh:{n:"\u5927\u7B11"},wink:{n:"\u7728\u773C"},star:{n:"\u661F\u661F\u773C",eye:1},love:{n:"\u611B\u5FC3\u773C",eye:1},smug:{n:"\u5F97\u610F",eye:1,talk:1},shy:{n:"\u5BB3\u7F9E",eye:1,talk:1},pout:{n:"\u9F13\u81C9",eye:1,talk:1},angry:{n:"\u751F\u6C23",eye:1},shock:{n:"\u9A5A\u5687",eye:1},cry:{n:"\u5927\u54ED",eye:1},jito:{n:"\u6B7B\u9B5A\u773C",eye:1,talk:1},dark:{n:"\u75C5\u5B0C",eye:1,talk:1},squee:{n:"\uFF1E\uFF1C"}},Hs=()=>new ie,vp=()=>({xw:{value:Hs()},xA:{value:null},xB:{value:null},xbA:{value:Hs()},xbB:{value:Hs()},xk:{value:0},xc:{value:0},xo:{value:new Jt},iA:{value:[Hs(),Hs()]},iB:{value:[Hs(),Hs()]}}),lM=e=>Math.min(Math.max(e,0),1),xp="?x2",Ah="head/x/",cs=null,Vi={},wo=[],hM=new Dr;async function yp(e){Ah=e,cs=await(await fetch(Ah+"x.json"+xp)).json()}var uM=3;function dM(e){if(!cs||e==="none"||!cs[e])return;let t=wo.indexOf(e);if(t>=0&&wo.splice(t,1),wo.push(e),Vi[e])return;let n=Vi[e]={t:[],n:0,ok:!1},i=cs[e].length;for(;wo.length>uM;){let o=wo.shift(),a=Vi[o];delete Vi[o],a&&(a.dead=1,a.t.forEach(c=>c&&c.dispose()))}let s=0,r=()=>{if(s>=i||n.dead)return;let o=s++,a=c=>hM.load(Ah+e+"/"+String(o).padStart(2,"0")+".webp"+xp,l=>{if(n.dead){l.dispose();return}l.colorSpace=Ke,l.premultiplyAlpha=!0,l.flipY=!1,l.generateMipmaps=!1,l.minFilter=en,n.t[o]=l,++n.n===i&&(n.ok=!0),r()},void 0,()=>{c?a(c-1):(n.fail=1,r())});a(2)};for(let o=0;o<8;o++)r()}var Pn="none",vn=0,Fr="none",tc=0,fM=1,pM=()=>({cur:Pn,k:vn,ok:!!Vi[Pn]?.ok,sel:Fr});function Mp(e,t,n){let i=Vi[Pn];i?.ok&&(e.xA.value=i.t[t],e.xB.value=i.t[n],e.xc.value=cs.src[t]!==cs.src[n]?1:0,e.xbA.value.set(...cs[Pn][t]),e.xbB.value.set(...cs[Pn][n]))}function mM(e){let t=(n,i)=>Fr===n?i*.72:i;return e.wideEye>t("shock",.55)&&e.jaw>t("shock",.3)&&e.smile<.4?"shock":e.browDn>t("angry",.62)&&e.smile<.35?e.jaw>.22?"angry":"pout":e.smile>t("laugh",.62)&&e.jaw>t("laugh",.34)?(e.blinkL+e.blinkR)/2>.42?"laugh":"grin":"none"}function bp(e,t,n,i,s,r,o,a){t={...t};let c=n&&n!=="none"?n:"none";if(c==="none"&&a){let g=mM(t);g===Fr?tc=0:(tc+=s)>(g==="none"?.28:.12)&&(Fr=g,tc=0),c=Fr}else Fr="none",tc=0;dM(c);let l=c==="none"||Vi[c]?.ok,h=Pn===c&&c!=="none"&&Vi[Pn]?.ok;vn+=((h?1:0)-vn)*(1-Math.exp(-s*(h?17:26))),Pn!==c&&vn<.03&&l&&(Pn=c,vn=0),Pn!==c&&!l&&(vn=Math.max(vn,Vi[Pn]?.ok&&Pn!=="none"?.999:0));let d=wh[Pn]||{};e.xk.value=(vn<.01?0:vn>.985?1:vn)*fM,e.xo.value.set(d.eye?1:0,d.talk?1:0);let u=1-vn;vn>.01&&!d.eye&&(t.blinkL*=u,t.blinkR*=u),vn>.01&&!d.talk&&(t.jaw*=u),vn>.01&&(t.smile*=u);let m=lM(t.browUp*.5+t.frown*.9)*(t.frown>.25?1:0),_=(g,p)=>i("x_"+g,p*u,s,11);return e.xw.value.set(_("bu",a?t.browUp*(1-m)*.8-t.browDn*.4:0),_("bt",a?t.browDn*.9-m*.8:0),_("et",a?t.browDn*.5-m*.45:0),_("eo",a?t.wideEye*.7:0)),t}function Sp(e,t,n){for(let i in wh){let s=document.createElement("button");s.textContent=wh[i].n,s.dataset.ex=i,s.setAttribute("aria-pressed",i==="none"),s.onclick=()=>{n(t()===i?"none":i),e.querySelectorAll("button").forEach(r=>r.setAttribute("aria-pressed",r.dataset.ex===t()))},e.append(s)}}function Ep(e,t,n){let i=e["i"+t].value;["iL","iR"].forEach((s,r)=>n[s]?i[r].set(...n[s]):i[r].set(0,0,.01,.01))}window.__fs=pM;var Vo=typeof self<"u"?self:{};function Tm(e){t:{for(var t=["CLOSURE_FLAGS"],n=Vo,i=0;i<t.length;i++)if((n=n[t[i]])==null){t=null;break t}t=n}return(e=t&&t[e])!=null&&e}function Gs(){throw Error("Invalid UTF8")}function wp(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var ec,Th,gM=typeof TextDecoder<"u",_M,vM=typeof TextEncoder<"u";function Rm(e){if(vM)e=(_M||=new TextEncoder).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(128>t)i[n++]=t;else{if(2048>t)i[n++]=t>>6|192;else{if(55296<=t&&57343>=t){if(56319>=t&&s<e.length){let r=e.charCodeAt(++s);if(56320<=r&&57343>=r){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}var Oo,Cm=Tm(610401301),xM=Tm(188588736),Ap=Vo.navigator;function Oh(e){return!!Cm&&!!Oo&&Oo.brands.some((({brand:t})=>t&&t.indexOf(e)!=-1))}function Xn(e){var t;return(t=Vo.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(e)!=-1}function us(){return!!Cm&&!!Oo&&0<Oo.brands.length}function Rh(){return us()?Oh("Chromium"):(Xn("Chrome")||Xn("CriOS"))&&!(!us()&&Xn("Edge"))||Xn("Silk")}function ou(e){return ou[" "](e),e}Oo=Ap&&Ap.userAgentData||null,ou[" "]=function(){};var yM=!us()&&(Xn("Trident")||Xn("MSIE"));!Xn("Android")||Rh(),Rh(),Xn("Safari")&&(Rh()||!us()&&Xn("Coast")||!us()&&Xn("Opera")||!us()&&Xn("Edge")||(us()?Oh("Microsoft Edge"):Xn("Edg/"))||us()&&Oh("Opera"));var Pm={},Ro=null;function MM(e){var t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,o){function a(m){for(;c<r.length;){var _=r.charAt(c++),g=Ro[_];if(g!=null)return g;if(!/^[\s\xa0]*$/.test(_))throw Error("Unknown base64 encoding at char: "+_)}return m}Lm();for(var c=0;;){var l=a(-1),h=a(0),d=a(64),u=a(64);if(u===64&&l===-1)break;o(l<<2|h>>4),d!=64&&(o(h<<4&240|d>>2),u!=64&&o(d<<6&192|u))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function Lm(){if(!Ro){Ro={};for(var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"],n=0;5>n;n++){var i=e.concat(t[n].split(""));Pm[n]=i;for(var s=0;s<i.length;s++){var r=i[s];Ro[r]===void 0&&(Ro[r]=s)}}}}var Im=typeof Uint8Array<"u",Um=!yM&&typeof btoa=="function";function Tp(e){if(!Um){var t;t===void 0&&(t=0),Lm(),t=Pm[t];var n=Array(Math.floor(e.length/3)),i=t[64]||"";let c=0,l=0;for(;c<e.length-2;c+=3){var s=e[c],r=e[c+1],o=e[c+2],a=t[s>>2];s=t[(3&s)<<4|r>>4],r=t[(15&r)<<2|o>>6],o=t[63&o],n[l++]=a+s+r+o}switch(a=0,o=i,e.length-c){case 2:o=t[(15&(a=e[c+1]))<<2]||i;case 1:e=e[c],n[l]=t[e>>2]+t[(3&e)<<4|a>>4]+o+i}return n.join("")}for(t="",n=0,i=e.length-10240;n<i;)t+=String.fromCharCode.apply(null,e.subarray(n,n+=10240));return t+=String.fromCharCode.apply(null,n?e.subarray(n):e),btoa(t)}var Rp=/[-_.]/g,bM={"-":"+",_:"/",".":"="};function SM(e){return bM[e]||""}function Dm(e){if(!Um)return MM(e);Rp.test(e)&&(e=e.replace(Rp,SM)),e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Ho(e){return Im&&e!=null&&e instanceof Uint8Array}var EM;function wc(){return EM||=new Uint8Array(0)}var zr={},wM;function Nm(e){if(e!==zr)throw Error("illegal external caller")}function Zs(){return wM||=new Wi(null,zr)}function au(e){Nm(zr);var t=e.g;return(t=t==null||Ho(t)?t:typeof t=="string"?Dm(t):null)==null?t:e.g=t}var Wi=class{constructor(e,t){if(Nm(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}h(){let e=au(this);return e?new Uint8Array(e):wc()}};function Fm(e,t){return Error(`Invalid wire type: ${e} (at position ${t})`)}function cu(){return Error("Failed to read varint, encoding is invalid.")}function Om(e,t){return Error(`Tried to read past the end of the data ${t} > ${e}`)}function lu(e){if(typeof e=="string")return{buffer:Dm(e),P:!1};if(Array.isArray(e))return{buffer:new Uint8Array(e),P:!1};if(e.constructor===Uint8Array)return{buffer:e,P:!1};if(e.constructor===ArrayBuffer)return{buffer:new Uint8Array(e),P:!1};if(e.constructor===Wi)return{buffer:au(e)||wc(),P:!0};if(e instanceof Uint8Array)return{buffer:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),P:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function hu(){return typeof BigInt=="function"}var AM=typeof Uint8Array.prototype.slice=="function",Bm,pe=0,ke=0;function Ws(e){let t=0>e,n=(e=Math.abs(e))>>>0;if(e=Math.floor((e-n)/4294967296),t){let[i,s]=fu(n,e);e=s,n=i}pe=n>>>0,ke=e>>>0}function uu(e){let t=Bm||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+e,!0),ke=0,pe=t.getUint32(0,!0)}function Bh(e,t){return 4294967296*t+(e>>>0)}function du(e,t){let n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),e=Bh(e,t),n?-e:e}function pc(e,t){if(e>>>=0,2097151>=(t>>>=0))var n=""+(4294967296*t+e);else hu()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,1e7<=e&&(n+=Math.floor(e/1e7),e%=1e7),1e7<=n&&(t+=Math.floor(n/1e7),n%=1e7),n=t+Cp(n)+Cp(e));return n}function Cp(e){return e=String(e),"0000000".slice(e.length)+e}function km(){var e=pe,t=ke;if(2147483648&t)if(hu())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=fu(e,t);e="-"+pc(n,i)}else e=pc(e,t);return e}function Ac(e){if(16>e.length)Ws(Number(e));else if(hu())e=BigInt(e),pe=Number(e&BigInt(4294967295))>>>0,ke=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");ke=pe=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));ke*=1e6,pe=1e6*pe+r,4294967296<=pe&&(ke+=Math.trunc(pe/4294967296),ke>>>=0,pe>>>=0)}if(t){let[i,s]=fu(pe,ke);pe=i,ke=s}}}function fu(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function pu(e,t){let n,i=0,s=0,r=0,o=e.h,a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(32>r&&128&n);for(32<r&&(s|=(127&n)>>4),r=3;32>r&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(Xs(e,a),128>n)return t(i>>>0,s>>>0);throw cu()}function mu(e){let t=0,n=e.g,i=n+10,s=e.h;for(;n<i;){let r=s[n++];if(t|=r,(128&r)==0)return Xs(e,n),!!(127&t)}throw cu()}function fs(e){let t=e.h,n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw cu();return Xs(e,n),s}function ps(e){return fs(e)>>>0}function kh(e){var t=e.h;let n=e.g,i=t[n],s=t[n+1],r=t[n+2];return t=t[n+3],Xs(e,e.g+4),(i<<0|s<<8|r<<16|t<<24)>>>0}function zh(e){var t=kh(e);e=2*(t>>31)+1;let n=t>>>23&255;return t&=8388607,n==255?t?NaN:1/0*e:n==0?e*Math.pow(2,-149)*t:e*Math.pow(2,n-150)*(t+Math.pow(2,23))}function TM(e){return fs(e)}function Ch(e,t,{ca:n=!1}={}){e.ca=n,t&&(t=lu(t),e.h=t.buffer,e.m=t.P,e.j=0,e.l=e.h.length,e.g=e.j)}function Xs(e,t){if(e.g=t,t>e.l)throw Om(e.l,t)}function zm(e,t){if(0>t)throw Error(`Tried to read a negative byte length: ${t}`);let n=e.g,i=n+t;if(i>e.l)throw Om(t,e.l-n);return e.g=i,n}function Vm(e,t){if(t==0)return Zs();var n=zm(e,t);return e.ca&&e.m?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?wc():AM?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?Zs():new Wi(n,zr)}var Pp=[];function Hm(e){var t=e.g;if(t.g==t.l)return!1;e.l=e.g.g;var n=ps(e.g);if(t=n>>>3,!(0<=(n&=7)&&5>=n))throw Fm(n,e.l);if(1>t)throw Error(`Invalid field number: ${t} (at position ${e.l})`);return e.m=t,e.h=n,!0}function oc(e){switch(e.h){case 0:e.h!=0?oc(e):mu(e.g);break;case 1:Xs(e=e.g,e.g+8);break;case 2:if(e.h!=2)oc(e);else{var t=ps(e.g);Xs(e=e.g,e.g+t)}break;case 5:Xs(e=e.g,e.g+4);break;case 3:for(t=e.m;;){if(!Hm(e))throw Error("Unmatched start-group tag: stream EOF");if(e.h==4){if(e.m!=t)throw Error("Unmatched end-group tag");break}oc(e)}break;default:throw Fm(e.h,e.l)}}function Go(e,t,n){let i=e.g.l,s=ps(e.g),r=e.g.g+s,o=r-i;if(0>=o&&(e.g.l=r,n(t,e,void 0,void 0,void 0),o=r-e.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return e.g.g=r,e.g.l=i,t}function gu(e){var t=ps(e.g),n=zm(e=e.g,t);if(e=e.h,gM){var i,s=e;(i=Th)||(i=Th=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(ec===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),ec=!0}catch{ec=!1}}throw!ec&&(Th=void 0),a}}else{t=(r=n)+t,n=[];let a,c=null;for(;r<t;){var o=e[r++];128>o?n.push(o):224>o?r>=t?Gs():(a=e[r++],194>o||(192&a)!=128?(r--,Gs()):n.push((31&o)<<6|63&a)):240>o?r>=t-1?Gs():(a=e[r++],(192&a)!=128||o===224&&160>a||o===237&&160<=a||(192&(i=e[r++]))!=128?(r--,Gs()):n.push((15&o)<<12|(63&a)<<6|63&i)):244>=o?r>=t-2?Gs():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,Gs()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):Gs(),8192<=n.length&&(c=wp(c,n),n.length=0)}r=wp(c,n)}return r}function Gm(e){let t=ps(e.g);return Vm(e.g,t)}function Tc(e,t,n){var i=ps(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var nc=[];function Lp(e){return e?/^\d+$/.test(e)?(Ac(e),new Ip(pe,ke)):null:RM||=new Ip(0,0)}var Ip=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},RM;function Up(e){return e?/^-?\d+$/.test(e)?(Ac(e),new Dp(pe,ke)):null:CM||=new Dp(0,0)}var Dp=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},CM;function mc(e,t,n){for(;0<n||127<t;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function Wo(e,t){for(;127<t;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function Rc(e,t){if(0<=t)Wo(e,t);else{for(let n=0;9>n;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Bo(e,t){e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Vr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function Zn(e,t,n){Wo(e.g,8*t+n)}function _u(e,t){return Zn(e,t,2),t=e.g.end(),Vr(e,t),t.push(e.h),t}function vu(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;127<n;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function Cc(e,t,n){Zn(e,t,2),Wo(e.g,n.length),Vr(e,e.g.end()),Vr(e,n)}function Vh(e,t,n,i){n!=null&&(t=_u(e,t),i(n,e),vu(e,t))}var ms=class{constructor(t,n,i,s){this.g=t,this.h=n,this.l=i,this.pa=s}};function Un(e){return Array.prototype.slice.call(e)}function Pc(e){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?Symbol():e}var yi=Pc(),Np=Pc("0di"),Ph=Pc("2ex"),Fp=Pc("0dg"),xu=yi?(e,t)=>{e[yi]|=t}:(e,t)=>{e.g!==void 0?e.g|=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}})},gc=yi?(e,t)=>{e[yi]&=~t}:(e,t)=>{e.g!==void 0&&(e.g&=~t)};function sn(e,t,n){return n?e|t:e&~t}var Ce=yi?e=>0|e[yi]:e=>0|e.g,ne=yi?e=>e[yi]:e=>e.g,Re=yi?(e,t)=>(e[yi]=t,e):(e,t)=>(e.g!==void 0?e.g=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}}),e);function Jr(e){return xu(e,34),e}function PM(e,t){Re(t,-14591&(0|e))}function Hh(e,t){Re(t,-14557&(34|e))}function Wm(e){return(e=e>>14&1023)===0?536870912:e}var yu,Xo={},Xm={};function Op(e){return!(!e||typeof e!="object"||e.Ja!==Xm)}function Mu(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&e.constructor===Object}function bu(e,t,n){if(e!=null){if(typeof e=="string")e=e?new Wi(e,zr):Zs();else if(e.constructor!==Wi)if(Ho(e))e=e.length?new Wi(n?e:new Uint8Array(e),zr):Zs();else{if(!t)throw Error();e=void 0}}return e}function _c(e,t,n){if(!Array.isArray(e)||e.length)return!1;let i=Ce(e);return!!(1&i)||!(!t||!(Array.isArray(t)?t.includes(n):t.has(n)))&&(Re(e,1|i),!0)}var Bp=[];function Ei(e){if(2&e)throw Error()}Re(Bp,55),yu=Object.freeze(Bp);var vc=class e{constructor(t,n,i){this.l=0,this.g=t,this.h=n,this.m=i}next(){if(this.l<this.g.length){let t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new e(this.g,this.h,this.m)}},ds,LM,IM;function qm(e,t){(t=ds?t[ds]:void 0)&&(e[ds]=Un(t))}function Ym(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function Zm(){let e=Error();Ym(e,"incident"),(function(t){Vo.setTimeout((()=>{throw t}),0)})(e)}function Gh(e){return Ym(e=Error(e),"warning"),e}function ys(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Jm(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}Object.freeze(new class{}),Object.freeze(new class{});var UM=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Lc(e){let t=typeof e;return t==="number"?Number.isFinite(e):t==="string"&&UM.test(e)}function $r(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?0|e:void 0}function DM(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?e>>>0:void 0}function kp(e){return e[0]!=="-"&&(20>e.length||e.length===20&&184467>Number(e.substring(0,6)))}function $m(e){return e[0]==="-"?20>e.length||e.length===20&&-922337<Number(e.substring(0,7)):19>e.length||e.length===19&&922337>Number(e.substring(0,6))}function Su(e){return e=Math.trunc(e),Number.isSafeInteger(e)||(Ws(e),e=du(pe,ke)),e}function Eu(e){var t=Math.trunc(Number(e));return Number.isSafeInteger(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),$m(e)||(Ac(e),e=km()),e)}function xc(e){return e==null?e:Lc(e)?typeof e=="number"?Su(e):Eu(e):void 0}function qo(e){if(typeof e!="string")throw Error();return e}function Kr(e){if(e!=null&&typeof e!="string")throw Error();return e}function qs(e){return e==null||typeof e=="string"?e:void 0}function wu(e,t,n,i){if(e!=null&&typeof e=="object"&&e.X===Xo)return e;if(!Array.isArray(e))return n?2&i?(e=t[Np])?t=e:(Jr((e=new t).s),t=t[Np]=e):t=new t:t=void 0,t;let s=n=Ce(e);return s===0&&(s|=32&i),s|=2&i,s!==n&&Re(e,s),new t(e)}function NM(e,t,n){if(t){var i=!!i;if(!Lc(t=e))throw Gh("int64");typeof t=="string"?i=Eu(t):i?(i=Math.trunc(t),Number.isSafeInteger(i)?i=String(i):$m(t=String(i))?i=t:(Ws(i),i=km())):i=Su(t)}else i=xc(e);return typeof(n=(e=i)==null?n?0:void 0:e)=="string"&&(i=+n,Number.isSafeInteger(i))?i:n}var yc,Au,FM;function Mc(e){switch(typeof e){case"boolean":return Au||=[0,void 0,!0];case"number":return 0<e?void 0:e===0?FM||=[0,void 0]:[-e,void 0];case"string":return[0,e];case"object":return e}}function Ys(e,t){return Km(e,t[0],t[1])}function Km(e,t,n){if(e==null&&(e=yc),yc=void 0,e==null){var i=96;n?(e=[n],i|=512):e=[],t&&(i=-16760833&i|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(2048&(i=Ce(e)))throw Error("farr");if(64&i)return e;if(i|=64,n&&(i|=512,n!==e[0]))throw Error("mid");t:{let s=(n=e).length;if(s){let r=s-1;if(Mu(n[r])){if(1024<=(t=r-(+!!(512&(i|=256))-1)))throw Error("pvtlmt");i=-16760833&i|(1023&t)<<14;break t}}if(t){if(1024<(t=Math.max(t,s-(+!!(512&i)-1))))throw Error("spvt");i=-16760833&i|(1023&t)<<14}}}return Re(e,i),e}var OM={},BM=(function(){try{return ou(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Po=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}},kM=BM?(Object.setPrototypeOf(Po.prototype,Map.prototype),Object.defineProperties(Po.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Po):class extends Map{constructor(){super()}};function zp(e){return e}function Lh(e){if(2&e.N)throw Error("Cannot mutate an immutable Map")}var Yn=class extends kM{constructor(e,t,n=zp,i=zp){super();let s=Ce(e);s|=64,Re(e,s),this.N=s,this.U=t,this.S=n,this.Z=this.U?zM:i;for(let r=0;r<e.length;r++){let o=e[r],a=n(o[0],!1,!0),c=o[1];t?c===void 0&&(c=null):c=i(o[1],!1,!0,void 0,void 0,s),super.set(a,c)}}oa(e=Vp){if(this.size!==0)return this.Y(e)}Y(e=Vp){let t=[],n=super.entries();for(var i;!(i=n.next()).done;)(i=i.value)[0]=e(i[0]),i[1]=e(i[1]),t.push(i);return t}clear(){Lh(this),super.clear()}delete(e){return Lh(this),super.delete(this.S(e,!0,!1))}entries(){var e=this.na();return new vc(e,VM,this)}keys(){return this.Ia()}values(){var e=this.na();return new vc(e,Yn.prototype.get,this)}forEach(e,t){super.forEach(((n,i)=>{e.call(t,this.get(i),i,this)}))}set(e,t){return Lh(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.Z(t,!0,!0,this.U,!1,this.N))}Oa(e){let t=this.S(e[0],!1,!0);e=e[1],e=this.U?e===void 0?null:e:this.Z(e,!1,!0,void 0,!1,this.N),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.U;return n?((n=this.Z(t,!1,!0,n,this.ta,this.N))!==t&&super.set(e,n),n):t}}na(){return Array.from(super.keys())}Ia(){return super.keys()}[Symbol.iterator](){return this.entries()}};function zM(e,t,n,i,s,r){return e=wu(e,i,n,r),s&&(e=Uc(e)),e}function Vp(e){return e}function VM(e){return[e,this.get(e)]}var HM;function Hp(){return HM||=new Yn(Jr([]),void 0,void 0,void 0,OM)}function Tu(e,t,n,i,s){if(e!=null){if(Array.isArray(e))e=_c(e,void 0,0)?void 0:s&&2&Ce(e)?e:Ic(e,t,n,i!==void 0,s);else if(Mu(e)){let r={};for(let o in e)r[o]=Tu(e[o],t,n,i,s);e=r}else e=t(e,i);return e}}function Ic(e,t,n,i,s){let r=i||n?Ce(e):0;i=i?!!(32&r):void 0;let o=Un(e);for(let a=0;a<o.length;a++)o[a]=Tu(o[a],t,n,i,s);return n&&(qm(o,e),n(r,o)),o}function GM(e){return Tu(e,Ru,void 0,void 0,!1)}function Ru(e){return e.X===Xo?e.toJSON():e instanceof Yn?e.oa(GM):(function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(_c(t,void 0,0))return}else{if(Ho(t))return Tp(t);if(t instanceof Wi){let n=t.g;return n==null?"":typeof n=="string"?n:t.g=Tp(n)}if(t instanceof Yn)return t.oa()}}return t})(e)}function Wh(e,t,n=Hh){if(e!=null){if(Im&&e instanceof Uint8Array)return t?e:new Uint8Array(e);if(Array.isArray(e)){var i=Ce(e);return 2&i||(t&&=i===0||!!(32&i)&&!(64&i||!(16&i)),e=t?Re(e,-12293&(34|i)):Ic(e,Wh,4&i?Hh:n,!0,!0)),e}return e.X===Xo?(n=e.s,e=2&(i=ne(n))?e:Cu(e,n,i,!0)):e instanceof Yn&&!(2&e.N)&&(n=Jr(e.Y(Wh)),e=new Yn(n,e.U,e.S,e.Z)),e}}function Cu(e,t,n,i){return e=e.constructor,yc=t=jm(t,n,i),t=new e(t),yc=void 0,t}function jm(e,t,n){let i=n||2&t?Hh:PM,s=!!(32&t);return e=(function(r,o,a){let c=Un(r);var l=c.length;let h=256&o?c[l-1]:void 0;for(l+=h?-1:0,o=512&o?1:0;o<l;o++)c[o]=a(c[o]);if(h){o=c[o]={};for(let d in h)o[d]=a(h[d])}return qm(c,r),c})(e,t,(r=>Wh(r,s,i))),xu(e,32|(n?2:0)),e}function Uc(e){let t=e.s,n=ne(t);return 2&n?Cu(e,t,n,!1):e}function Qm(e,t,n,i){return!(4&t)||n!=null&&(!i&&n===0&&(4096&t||8192&t)&&5>(e.constructor[Fp]=1+(0|e.constructor[Fp]))&&Zm(),n!==0&&!(n&t))}function gs(e,t){return wi(e=e.s,ne(e),t)}function Gp(e,t,n,i){if(!(0>(t=i+(+!!(512&t)-1))||t>=e.length||t>=n))return e[t]}function wi(e,t,n,i){if(n===-1)return null;let s=Wm(t);if(!(n>=s)){var r=e.length;return i&&256&t&&(i=e[r-1][n])!=null?(Gp(e,t,s,n)&&Ph!=null&&(4<=(t=(e=IM??={})[Ph]||0)||(e[Ph]=t+1,Zm())),i):Gp(e,t,s,n)}return 256&t?e[e.length-1][n]:void 0}function he(e,t,n,i){let s=e.s,r=ne(s);return Ei(r),me(s,r,t,n,i),e}function me(e,t,n,i,s){let r=Wm(t);if(n>=r||s){let o=t;if(256&t)s=e[e.length-1];else{if(i==null)return o;s=e[r+(+!!(512&t)-1)]={},o|=256}return s[n]=i,n<r&&(e[n+(+!!(512&t)-1)]=void 0),o!==t&&Re(e,o),o}return e[n+(+!!(512&t)-1)]=i,256&t&&n in(e=e[e.length-1])&&delete e[n],t}function jr(e,t,n,i,s){var r=2&t;let o=wi(e,t,n,s);Array.isArray(o)||(o=yu);let a=!(2&i);i=!(1&i);let c=!!(32&t),l=Ce(o);return l!==0||!c||r||a?1&l||(l|=1,Re(o,l)):(l|=33,Re(o,l)),r?(e=!1,2&l||(Jr(o),e=!!(4&l)),(i||e)&&Object.freeze(o)):(r=!!(2&l)||!!(2048&l),i&&r?(o=Un(o),i=1,c&&!a&&(i|=32),Re(o,i),me(e,t,n,o,s)):a&&32&l&&!r&&gc(o,32)),o}function ac(e,t){e=e.s;let n=ne(e),i=wi(e,n,t),s=ys(i);return s!=null&&s!==i&&me(e,n,t,s),s}function t0(e){e=e.s;let t=ne(e),n=wi(e,t,1),i=bu(n,!0,!!(34&t));return i!=null&&i!==n&&me(e,t,1,i),i}function Br(e,t,n){let i=e.s,s=ne(i),r=2&s?1:2,o=e0(i,s,t);var a=Ce(o);if(Qm(e,a,void 0,!1)){(4&a||Object.isFrozen(o))&&(o=Un(o),a=Js(a,s),s=me(i,s,t,o));let c=e=0;for(;e<o.length;e++){let l=n(o[e]);l!=null&&(o[c++]=l)}c<e&&(o.length=c),a=sn(a=n0(a,s),20,!0),a=sn(a,4096,!1),a=sn(a,8192,!1),Re(o,a),2&a&&Object.freeze(o)}return Lo(a)||(n=a,(a=(e=r===1||r===4&&!!(32&a))?sn(a,2,!0):Hr(a,s,!1))!==n&&Re(o,a),e&&Object.freeze(o)),r===2&&Lo(a)&&(o=Un(o),a=Hr(a=Js(a,s),s,!1),Re(o,a),me(i,s,t,o)),o}function e0(e,t,n){return e=wi(e,t,n),Array.isArray(e)?e:yu}function n0(e,t){return e===0&&(e=Js(e,t)),sn(e,1,!0)}function Lo(e){return!!(2&e)&&!!(4&e)||!!(2048&e)}function i0(e){e=Un(e);for(let t=0;t<e.length;t++){let n=e[t]=Un(e[t]);Array.isArray(n[1])&&(n[1]=Jr(n[1]))}return e}function bc(e,t,n){{let a=e.s,c=ne(a);if(Ei(c),n==null)me(a,c,t);else{var i,s=Ce(n),r=s,o=!!(2&s)||Object.isFrozen(n);if((i=!o)&&(i=!1),Qm(e,s))for(s=21,o&&(n=Un(n),r=0,s=Hr(s=Js(s,c),c,!0)),e=0;e<n.length;e++)n[e]=qo(n[e]);i&&(n=Un(n),r=0,s=Hr(s=Js(s,c),c,!0)),s!==r&&Re(n,s),me(a,c,t,n)}}}function Xh(e,t,n,i){e=e.s;let s=ne(e);Ei(s),me(e,s,t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Yo(e,t,n,i){let s=ne(e);Ei(s),e=jr(e,s,t,2),i=n(i,!!(4&(t=Ce(e)))&&!!(4096&t)),e.push(i)}function WM(e){return e}function Ih(e,t){return Pu(e=e.s,ne(e),V0)===t?t:-1}function Pu(e,t,n){let i=0;for(let s=0;s<n.length;s++){let r=n[s];wi(e,t,r)!=null&&(i!==0&&(t=me(e,t,i)),i=r)}return i}function Lu(e,t,n,i){let s=ne(e);Ei(s);let r=wi(e,s,n,i),o;if(r!=null&&r.X===Xo)return(t=Uc(r))!==r&&me(e,s,n,t,i),t.s;if(Array.isArray(r)){let a=Ce(r);o=2&a?jm(r,a,!1):r,o=Ys(o,t)}else o=Ys(void 0,t);return o!==r&&me(e,s,n,o,i),o}function s0(e,t,n,i){e=e.s;let s=ne(e),r=wi(e,s,n,i);return(t=wu(r,t,!1,s))!==r&&t!=null&&me(e,s,n,t,i),t}function $t(e,t,n,i=!1){if((t=s0(e,t,n,i))==null)return t;e=e.s;let s=ne(e);if(!(2&s)){let r=Uc(t);r!==t&&me(e,s,n,t=r,i)}return t}function r0(e,t,n,i,s,r){var o=2,a=!!(2&t);o=a?1:o,s=!!s,r&&=!a,a=e0(e,t,i);var c=Ce(a);let l=!!(4&c);if(!l){var h=a,d=t;let u=!!(2&(c=n0(c,t)));u&&(d=sn(d,2,!0));let m=!u,_=!0,g=0,p=0;for(;g<h.length;g++){let f=wu(h[g],n,!1,d);if(f instanceof n){if(!u){let E=!!(2&Ce(f.s));m&&=!E,_&&=E}h[p++]=f}}p<g&&(h.length=p),c=sn(c,4,!0),c=sn(c,16,_),c=sn(c,8,m),Re(h,c),u&&Object.freeze(h)}if(r&&!(8&c||!a.length&&(o===1||o===4&&32&c))){for(Lo(c)&&(a=Un(a),c=Js(c,t),t=me(e,t,i,a)),n=a,r=c,h=0;h<n.length;h++)(c=n[h])!==(d=Uc(c))&&(n[h]=d);r=sn(r,8,!0),r=sn(r,16,!n.length),Re(n,r),c=r}return Lo(c)||(n=c,(c=(r=o===1||o===4&&!!(32&c))?sn(c,!a.length||16&c&&(!l||32&c)?2:2048,!0):Hr(c,t,s))!==n&&Re(a,c),r&&Object.freeze(a)),o===2&&Lo(c)&&(a=Un(a),c=Hr(c=Js(c,t),t,s),Re(a,c),me(e,t,i,a)),a}function qi(e,t,n){e=e.s;let i=ne(e);return r0(e,i,t,n,!1,!(2&i))}function bt(e,t,n,i,s){return i==null&&(i=void 0),he(e,n,i,s)}function Io(e,t,n,i){i==null&&(i=void 0),e=e.s;let s=ne(e);Ei(s),(n=Pu(e,s,n))&&n!==t&&i!=null&&(s=me(e,s,n)),me(e,s,t,i)}function Js(e,t){return e=sn(e,2,!!(2&t)),e=sn(e,32,!0),sn(e,2048,!1)}function Hr(e,t,n){return 32&t&&n||(e=sn(e,32,!1)),e}function Sc(e,t,n,i){e=e.s;let s=ne(e);Ei(s),t=r0(e,s,n,t,!0),n=i??new n,t.push(n),2&Ce(n.s)?gc(t,8):gc(t,16)}function qn(e,t){return $r(gs(e,t))}function ai(e,t){return e??t}function De(e,t){return ai(ac(e,t),0)}function Mi(e,t){return ai(qs(gs(e,t)),"")}function ko(e,t,n){if(n!=null&&typeof n!="boolean")throw e=typeof n,Error(`Expected boolean but got ${e!="object"?e:n?Array.isArray(n)?"array":e:"null"}: ${n}`);he(e,t,n)}function bi(e,t,n){if(n!=null){if(typeof n!="number"||!Number.isFinite(n))throw Gh("int32");n|=0}he(e,t,n)}function gt(e,t,n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);he(e,t,n)}function ci(e,t,n){t.g?t.m(e,t.g,t.h,n,!0):t.m(e,t.h,n,!0)}Yn.prototype.toJSON=void 0,Yn.prototype.Ja=Xm;var ft=class{constructor(e,t){this.s=Km(e,t)}toJSON(){return o0(this,Ic(this.s,Ru,void 0,void 0,!1),!0)}l(){var e=J3;return e.g?e.l(this,e.g,e.h,!0):e.l(this,e.h,e.defaultValue,!0)}clone(){let e=this.s;return Cu(this,e,ne(e),!1)}P(){return!!(2&Ce(this.s))}};function o0(e,t,n){var i=xM?void 0:e.constructor.B;let s=ne(n?e.s:t);if(!(e=t.length))return t;let r,o;if(Mu(n=t[e-1])){t:{var a=n;let h={},d=!1;for(var c in a){let u=a[c];if(Array.isArray(u)){let m=u;(_c(u,i,+c)||Op(u)&&u.size===0)&&(u=null),u!=m&&(d=!0)}u!=null?h[c]=u:d=!0}if(d){for(var l in h){a=h;break t}a=null}}a!=n&&(r=!0),e--}for(c=+!!(512&s)-1;0<e&&(n=t[l=e-1],l-=c,n==null||_c(n,i,l)||Op(n)&&n.size===0);e--)o=!0;return(r||o)&&(t=Array.prototype.slice.call(t,0,e),a&&t.push(a)),t}function a0(e){return Array.isArray(e)?e[0]instanceof ms?e:[e3,e]:[e,void 0]}function Qr(e,t){if(Array.isArray(t)){var n=Ce(t);if(4&n)return t;for(var i=0,s=0;i<t.length;i++){let r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),Re(t,-12289&(5|n)),2&n&&Object.freeze(t),t}}ft.prototype.X=Xo,ft.prototype.toString=function(){return o0(this,this.s,!1).toString()};var Wp=Symbol();function Iu(e){let t=e[Wp];if(!t){let n=l0(e),i=Du(e),s=i.l;t=s?(r,o)=>s(r,o,i):(r,o)=>{for(;Hm(o)&&o.h!=4;){var a=o.m,c=i[a];if(!c){var l=i.ea;l&&(l=l[a])&&(c=i[a]=XM(l))}c&&c(o,r,a)||(a=(c=o).l,oc(c),c.ia?c=void 0:(l=c.g.g-a,c.g.g=a,c=Vm(c.g,l)),a=r,c&&(ds||=Symbol(),(l=a[ds])?l.push(c):a[ds]=[c]))}n===c0||n===cc||n.j||(r[LM||=Symbol()]=n)},e[Wp]=t}return t}function XM(e){let t=(e=a0(e))[0].g;if(e=e[1]){let n=Iu(e),i=Du(e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}var Uo=class{},c0,cc,Do=Symbol();function qM(e,t,n){let i=n[1],s;if(i){let r=i[Do];s=r?r.T:Mc(i[0]),e[t]=r??i}s&&s===Au?(e.g||(e.g=new Set)).add(t):n[0]&&(e.h||(e.h=new Set)).add(t)}function Xp(e,t){return[e.l,!t||0<t[0]?void 0:t]}function l0(e){var t=e[Do];if(t)return t;if(!(t=Uu(e,e[Do]=new Uo,Xp,Xp,qM)).ea&&!t.h&&!t.g){let n=!0;for(let i in t)isNaN(i)||(n=!1);n?(Mc(e[0])===Au?cc?t=cc:((t=new Uo).T=Mc(!0),t=cc=t):t=c0||=new Uo,t=e[Do]=t):t.j=!0}return t}function YM(e,t,n){e[t]=n}function Uu(e,t,n,i,s=YM){t.T=Mc(e[0]);let r=0;var o=e[++r];o&&o.constructor===Object&&(t.ea=o,typeof(o=e[++r])=="function"&&(t.l=o,t.m=e[++r],o=e[++r]));let a={};for(;Array.isArray(o)&&typeof o[0]=="number"&&0<o[0];){for(var c=0;c<o.length;c++)a[o[c]]=o;o=e[++r]}for(c=1;o!==void 0;){let d;typeof o=="number"&&(c+=o,o=e[++r]);var l=void 0;if(o instanceof ms?d=o:(d=n3,r--),d.pa){o=e[++r],l=e;var h=r;typeof o=="function"&&(o=o(),l[h]=o),l=o}for(h=c+1,typeof(o=e[++r])=="number"&&0>o&&(h-=o,o=e[++r]);c<h;c++){let u=a[c];s(t,c,l?i(d,l,u):n(d,u))}}return t}var qp=Symbol();function h0(e){let t=e[qp];if(!t){let n=Dc(e);t=(i,s)=>d0(i,s,n),e[qp]=t}return t}var qh=Symbol();function ZM(e){return e.h}function JM(e,t){let n,i,s=e.h;return(r,o,a)=>s(r,o,a,i||=Dc(t).T,n||=h0(t))}function Dc(e){let t=e[qh];return t||(t=Uu(e,e[qh]={},ZM,JM),u0(e),t)}var Yh=Symbol();function $M(e,t){let n=e.g;return t?(i,s,r)=>n(i,s,r,t):n}function KM(e,t,n){let i=e.g,s,r;return(o,a,c)=>i(o,a,c,r||=Du(t).T,s||=Iu(t),n)}function Du(e){let t=e[Yh];return t||(l0(e),t=Uu(e,e[Yh]={},$M,KM),u0(e),t)}function u0(e){Yh in e&&Do in e&&qh in e&&(e.length=0)}function Yp(e,t){var n=e[t];if(n)return n;if((n=e.ea)&&(n=n[t])){var i=(n=a0(n))[0].h;if(n=n[1]){let s=h0(n),r=Dc(n).T;n=(n=e.m)?n(r,s):(o,a,c)=>i(o,a,c,r,s)}else n=i;return e[t]=n}}function d0(e,t,n){for(var i=ne(e),s=+!!(512&i)-1,r=e.length,o=512&i?1:0,a=r+(256&i?-1:0);o<a;o++){let c=e[o];if(c==null)continue;let l=o-s,h=Yp(n,l);h&&h(t,c,l)}if(256&i){i=e[r-1];for(let c in i)s=+c,Number.isNaN(s)||(r=i[c])!=null&&(a=Yp(n,s))&&a(t,r,s)}if(e=ds?e[ds]:void 0)for(Vr(t,t.g.end()),n=0;n<e.length;n++)Vr(t,au(e[n])||wc())}function bn(e,t){return new ms(e,t,!1,!1)}function to(e,t){return new ms(e,t,!0,!1)}function Nc(e,t){return new ms(e,t,!1,!0)}function Sn(e,t,n){me(e,ne(e),t,n)}var jM=Nc((function(e,t,n,i,s){return e.h===2&&(e=Go(e,Ys([void 0,void 0],i),s),Ei(i=ne(t)),(s=wi(t,i,n))instanceof Yn?(2&s.N)!=0?((s=s.Y()).push(e),me(t,i,n,s)):s.Oa(e):Array.isArray(s)?(2&Ce(s)&&me(t,i,n,s=i0(s)),s.push(e)):me(t,i,n,[e]),!0)}),(function(e,t,n,i,s){if(t instanceof Yn)t.forEach(((r,o)=>{Vh(e,n,Ys([o,r],i),s)}));else if(Array.isArray(t))for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&Vh(e,n,Ys(o,i),s)}}));function f0(e,t,n){t:if(t!=null){if(Lc(t)){if(typeof t=="string"){t=Eu(t);break t}if(typeof t=="number"){t=Su(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&Up(t),t!=null&&(Zn(e,n,0),typeof t=="number"?(e=e.g,Ws(t),mc(e,pe,ke)):(n=Up(t),mc(e.g,n.h,n.g))))}function p0(e,t,n){(t=$r(t))!=null&&t!=null&&(Zn(e,n,0),Rc(e.g,t))}function m0(e,t,n){(t=Jm(t))!=null&&(Zn(e,n,0),e.g.g.push(t?1:0))}function g0(e,t,n){(t=qs(t))!=null&&Cc(e,n,Rm(t))}function Fc(e,t,n,i,s){Vh(e,n,t instanceof ft?t.s:Array.isArray(t)?Ys(t,i):void 0,s)}function _0(e,t,n){(t=t==null||typeof t=="string"||Ho(t)||t instanceof Wi?t:void 0)!=null&&Cc(e,n,lu(t).buffer)}function v0(e,t,n){return(e.h===5||e.h===2)&&(t=jr(t,ne(t),n,2,!1),e.h==2?Tc(e,zh,t):t.push(zh(e.g)),!0)}var ze,Xi=bn((function(e,t,n){if(e.h!==1)return!1;var i=e.g;e=kh(i);let s=kh(i);i=2*(s>>31)+1;let r=s>>>20&2047;return e=4294967296*(1048575&s)+e,Sn(t,n,r==2047?e?NaN:1/0*i:r==0?i*Math.pow(2,-1074)*e:i*Math.pow(2,r-1075)*(e+4503599627370496)),!0}),(function(e,t,n){(t=ys(t))!=null&&(Zn(e,n,1),e=e.g,(n=Bm||=new DataView(new ArrayBuffer(8))).setFloat64(0,+t,!0),pe=n.getUint32(0,!0),ke=n.getUint32(4,!0),Bo(e,pe),Bo(e,ke))})),qe=bn((function(e,t,n){return e.h===5&&(Sn(t,n,zh(e.g)),!0)}),(function(e,t,n){(t=ys(t))!=null&&(Zn(e,n,5),e=e.g,uu(t),Bo(e,pe))})),QM=to(v0,(function(e,t,n){if((t=Qr(ys,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(Zn(i,s,5),i=i.g,uu(r),Bo(i,pe))}})),Nu=to(v0,(function(e,t,n){if((t=Qr(ys,t))!=null&&t.length){Zn(e,n,2),Wo(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,uu(t[i]),Bo(n,pe)}})),_s=bn((function(e,t,n){return e.h===0&&(Sn(t,n,pu(e.g,du)),!0)}),f0),Uh=bn((function(e,t,n){return e.h===0&&(Sn(t,n,(e=pu(e.g,du))===0?void 0:e),!0)}),f0),t3=bn((function(e,t,n){return e.h===0&&(Sn(t,n,pu(e.g,Bh)),!0)}),(function(e,t,n){t:if(t!=null){if(Lc(t)){if(typeof t=="string"){var i=Math.trunc(Number(t));Number.isSafeInteger(i)&&0<=i?t=String(i):((i=t.indexOf("."))!==-1&&(t=t.substring(0,i)),kp(t)||(Ac(t),t=pc(pe,ke)));break t}if(typeof t=="number"){t=0<=(t=Math.trunc(t))&&Number.isSafeInteger(t)?t:(function(s){if(0>s){Ws(s);let r=pc(pe,ke);return s=Number(r),Number.isSafeInteger(s)?s:r}return kp(String(s))?s:(Ws(s),Bh(pe,ke))})(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&Lp(t),t!=null&&(Zn(e,n,0),typeof t=="number"?(e=e.g,Ws(t),mc(e,pe,ke)):(n=Lp(t),mc(e.g,n.h,n.g))))})),Pe=bn((function(e,t,n){return e.h===0&&(Sn(t,n,fs(e.g)),!0)}),p0),Oc=to((function(e,t,n){return(e.h===0||e.h===2)&&(t=jr(t,ne(t),n,2,!1),e.h==2?Tc(e,fs,t):t.push(fs(e.g)),!0)}),(function(e,t,n){if((t=Qr($r,t))!=null&&t.length){n=_u(e,n);for(let i=0;i<t.length;i++)Rc(e.g,t[i]);vu(e,n)}})),Gr=bn((function(e,t,n){return e.h===0&&(Sn(t,n,(e=fs(e.g))===0?void 0:e),!0)}),p0),Ne=bn((function(e,t,n){return e.h===0&&(Sn(t,n,mu(e.g)),!0)}),m0),No=bn((function(e,t,n){return e.h===0&&(Sn(t,n,(e=mu(e.g))===!1?void 0:e),!0)}),m0),rn=to((function(e,t,n){return e.h===2&&(Yo(t,n,WM,e=gu(e)),!0)}),(function(e,t,n){if((t=Qr(qs,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&Cc(i,s,Rm(r))}})),vs=bn((function(e,t,n){return e.h===2&&(Sn(t,n,(e=gu(e))===""?void 0:e),!0)}),g0),ae=bn((function(e,t,n){return e.h===2&&(Sn(t,n,gu(e)),!0)}),g0),e3=Nc((function(e,t,n,i,s){return e.h===2&&(Go(e,Lu(t,i,n,!0),s),!0)}),Fc),n3=Nc((function(e,t,n,i,s){return e.h===2&&(Go(e,Lu(t,i,n),s),!0)}),Fc);ze=new ms((function(e,t,n,i,s){if(e.h!==2)return!1;i=Ys(void 0,i);let r=ne(t);Ei(r);let o=jr(t,r,n,3);return r=ne(t),4&Ce(o)&&(o=Un(o),Re(o,-2079&(1|Ce(o))),me(t,r,n,o)),o.push(i),Go(e,i,s),!0}),(function(e,t,n,i,s){if(Array.isArray(t))for(let r=0;r<t.length;r++)Fc(e,t[r],n,i,s)}),!0,!0);var ce=Nc((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=ne(t);return Ei(o),(r=Pu(t,o,r))&&n!==r&&me(t,o,r),Go(e,t=Lu(t,i,n),s),!0}),Fc),x0=bn((function(e,t,n){return e.h===2&&(Sn(t,n,Gm(e)),!0)}),_0),i3=to((function(e,t,n){return(e.h===0||e.h===2)&&(t=jr(t,ne(t),n,2,!1),e.h==2?Tc(e,ps,t):t.push(ps(e.g)),!0)}),(function(e,t,n){if((t=Qr(DM,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(Zn(i,s,0),Wo(i.g,r))}})),Si=bn((function(e,t,n){return e.h===0&&(Sn(t,n,fs(e.g)),!0)}),(function(e,t,n){(t=$r(t))!=null&&(t=parseInt(t,10),Zn(e,n,0),Rc(e.g,t))})),s3=to((function(e,t,n){return(e.h===0||e.h===2)&&(t=jr(t,ne(t),n,2,!1),e.h==2?Tc(e,TM,t):t.push(fs(e.g)),!0)}),(function(e,t,n){if((t=Qr($r,t))!=null&&t.length){n=_u(e,n);for(let i=0;i<t.length;i++)Rc(e.g,t[i]);vu(e,n)}})),Zh=class{constructor(t,n){this.h=t,this.g=n,this.l=$t,this.m=bt,this.defaultValue=void 0}};function li(e,t){return new Zh(e,t)}function Ms(e,t){return(n,i)=>{if(nc.length){let r=nc.pop();r.o(i),Ch(r.g,n,i),n=r}else n=new class{constructor(r,o){if(Pp.length){let a=Pp.pop();Ch(a,r,o),r=a}else r=new class{constructor(a,c){this.h=null,this.m=!1,this.g=this.l=this.j=0,Ch(this,a,c)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ca=!1}}(r,o);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({ia:r=!1}={}){this.ia=r}}(n,i);try{let r=new e,o=r.s;Iu(t)(o,n);var s=r}finally{n.g.clear(),n.m=-1,n.h=-1,100>nc.length&&nc.push(n)}return s}}function Bc(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};d0(this.s,t,Dc(e)),Vr(t,t.g.end());let n=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var Zp=class extends ft{constructor(e){super(e)}},y0=[0,vs,bn((function(e,t,n){return e.h===2&&(Sn(t,n,(e=Gm(e))===Zs()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof ft){let i=t.Qa;return void(i&&(t=i(t),t!=null&&Cc(e,n,lu(t).buffer)))}if(Array.isArray(t))return}_0(e,t,n)}))],r3=[0,ae],M0=[0,Pe,Si,Ne,-1,Oc,Si,-1],o3=[0,Ne,-1],b0=class extends ft{constructor(){super()}};b0.B=[6];var S0=[0,Ne,ae,Ne,Si,-1,s3,ae,-1,o3,Si],E0=[0,ae,-2],Jp=class extends ft{constructor(){super()}},w0=[0],A0=[0,Pe,Ne,-4],Dn=class extends ft{constructor(e){super(e,2)}},be={},a3=[-2,be,Ne];be[336783863]=[0,ae,Ne,-1,Pe,[0,[1,2,3,4,5,6],ce,w0,ce,S0,ce,E0,ce,A0,ce,M0,ce,[0,ae]],r3,Ne,[0,[1,3],[2,4],ce,[0,Oc],-1,ce,[0,rn],-1,ze,[0,ae,-1]],ae];var c3=[0,vs,No],T0=[0,Uh,-1,No,-3,Uh,Oc,vs,Gr,Uh,-1,No,Gr,No,-2,vs],Zo=[-1,{}],R0=[0,ae,1,Zo],C0=[0,ae,rn,Zo];function Nn(e,t){Xh(e,2,Kr(t),"")}function ue(e,t){Yo(e.s,3,qo,t)}function Yt(e,t){Yo(e.s,4,qo,t)}var on=class extends ft{constructor(e){super(e,500)}o(e){return bt(this,0,7,e)}};on.B=[3,4,5,6,8,13,17,1005];var l3=[-500,vs,-1,rn,-3,a3,ze,y0,Gr,-1,R0,C0,ze,c3,vs,T0,Gr,rn,987,rn],h3=[0,vs,-1,Zo],u3=[-500,ae,-1,[-1,{}],998,ae],d3=[-500,ae,rn,-1,[-2,{},Ne],997,rn,-1],f3=[-500,ae,rn,Zo,998,rn];function Fn(e,t){Sc(e,1,on,t)}function ge(e,t){Yo(e.s,10,qo,t)}function Kt(e,t){Yo(e.s,15,qo,t)}var dn=class extends ft{constructor(e){super(e,500)}o(e){return bt(this,0,1001,e)}};dn.B=[1,6,7,9,10,15,16,17,14,1002];var P0=[-500,ze,l3,4,ze,u3,ze,d3,Gr,ze,f3,rn,Gr,R0,C0,ze,h3,rn,-2,T0,vs,-1,No,979,Zo,ze,y0],p3=Ms(dn,P0);dn.prototype.g=Bc(P0);var m3=[0,ze,[0,Pe,-2]],g3=class extends ft{constructor(e){super(e)}},_3=[0,Pe,qe,ae,-1],Fu=class extends ft{constructor(e){super(e)}g(){return qi(this,g3,1)}};Fu.B=[1];var L0=[0,ze,_3],kc=Ms(Fu,L0),v3=[0,Pe,qe],x3=[0,Pe,-1,m3],y3=class extends ft{constructor(e){super(e)}},M3=[0,Pe,-3],b3=[0,qe,-3],S3=class extends ft{constructor(e){super(e)}},E3=[0,qe,-1,ae,qe],lc=class extends ft{constructor(e){super(e)}h(){return $t(this,y3,2)}g(){return qi(this,S3,5)}};lc.B=[5];var w3=[0,Si,M3,b3,x3,ze,E3],I0=class extends ft{constructor(e){super(e)}};I0.B=[1,2,3,8,9];var U0=Ms(I0,[0,rn,Oc,Nu,w3,ae,-1,_s,ze,v3,rn,_s]),D0=class extends ft{constructor(e){super(e)}},A3=[0,qe,-4],N0=class extends ft{constructor(e){super(e)}};N0.B=[1];var kr=Ms(N0,[0,ze,A3]),F0=class extends ft{constructor(e){super(e)}},T3=[0,qe,-4],O0=class extends ft{constructor(e){super(e)}};O0.B=[1];var Jo=Ms(O0,[0,ze,T3]),B0=class extends ft{constructor(e){super(e)}};B0.B=[3];var R3=[0,Pe,-1,Nu,Si],k0=class extends ft{constructor(){super()}};k0.prototype.g=Bc([0,qe,-4,_s]);var C3=class extends ft{constructor(e){super(e)}},P3=[0,1,Pe,ae,L0],z0=class extends ft{constructor(e){super(e)}};z0.B=[1];var L3=Ms(z0,[0,ze,P3,_s]),Jh=class extends ft{constructor(e){super(e)}};Jh.B=[1];var I3=class extends ft{constructor(e){super(e)}qa(){let e=t0(this);return e??Zs()}},U3=class extends ft{constructor(e){super(e)}},V0=[1,2],D3=[0,V0,ce,[0,Nu],ce,[0,x0],Pe,ae],H0=class extends ft{constructor(e){super(e)}};H0.B=[1];var N3=Ms(H0,[0,ze,D3,_s]),zc=class extends ft{constructor(e){super(e)}};zc.B=[4,5];var G0=[0,ae,Pe,qe,rn,-1],$p=class extends ft{constructor(e){super(e)}},F3=[0,Ne,-1],Kp=class extends ft{constructor(e){super(e)}},hc=[1,2,3,4,5],Ec=class extends ft{constructor(e){super(e)}g(){return t0(this)!=null}h(){return qs(gs(this,2))!=null}},W0=[0,x0,ae,[0,Pe,_s,-1],[0,t3,_s]],Se=class extends ft{constructor(e){super(e)}g(){return Jm(gs(this,2))??!1}},Fe=[0,W0,Ne,[0,hc,ce,A0,ce,S0,ce,M0,ce,w0,ce,E0],Si],Vc=class extends ft{constructor(e){super(e)}},Ou=[0,Fe,qe,-1,Pe],O3=li(502141897,Vc);be[502141897]=Ou;var X0=[0,W0];be[512499200]=X0;var q0=[0,X0];be[515723506]=q0;var B3=Ms(class extends ft{constructor(e){super(e)}},[0,[0,Si,-1,QM,i3],R3]),Y0=[0,Fe];be[508981768]=Y0;var Z0=class extends ft{constructor(e){super(e)}},Bu=[0,Fe,qe,Y0,Ne],J0=class extends ft{constructor(e){super(e)}},$0=[0,Fe,Ou,Bu,qe,q0];be[508968149]=Bu;var k3=li(508968150,J0);be[508968150]=$0;var K0=class extends ft{constructor(e){super(e)}},z3=li(513916220,K0);be[513916220]=[0,Fe,$0,Pe];var Or=class extends ft{constructor(e){super(e)}h(){return $t(this,zc,2)}g(){he(this,2)}},j0=[0,Fe,G0];be[478825465]=j0;var Q0=[0,Fe];be[478825422]=Q0;var V3=class extends ft{constructor(e){super(e)}},tg=[0,Fe,Q0,j0,-1],eg=class extends ft{constructor(e){super(e)}},ng=[0,Fe,qe,Pe],ku=class extends ft{constructor(e){super(e)}},zu=[0,Fe,qe],Vu=class extends ft{constructor(e){super(e)}},ig=[0,Fe,ng,zu,qe],sg=class extends ft{constructor(e){super(e)}},H3=[0,Fe,ig,tg];be[463370452]=tg,be[464864288]=ng,be[474472470]=zu;var G3=li(462713202,Vu);be[462713202]=ig;var W3=li(479097054,sg);be[479097054]=H3;var X3=class extends ft{constructor(e){super(e)}},q3=[0,Fe],rg=class extends ft{constructor(e){super(e)}},Hu=[0,Fe,qe,-1,Pe];be[514774813]=Hu;var og=class extends ft{constructor(e){super(e)}},Gu=[0,Fe,qe,Ne];be[518928384]=Gu;var ag=class extends ft{constructor(){super()}};ag.prototype.g=Bc([0,Fe,zu,q3,Ou,Bu,Hu,Gu]);var cg=class extends ft{constructor(e){super(e)}},Y3=li(456383383,cg);be[456383383]=[0,Fe,G0];var lg=class extends ft{constructor(e){super(e)}},Z3=li(476348187,lg);be[476348187]=[0,Fe,F3];var hg=class extends ft{constructor(e){super(e)}},ug=[0,Si,-1],$h=class extends ft{constructor(e){super(e)}};$h.B=[3];var J3=li(458105876,class extends ft{constructor(e){super(e)}g(){var e=this.s;let t=ne(e);var n=2&t;return e=(function(i,s,r){var o=$h;let a=2&s,c=!1;if(r==null){if(a)return Hp();r=[]}else if(r.constructor===Yn){if((2&r.N)==0||a)return r;r=r.Y()}else Array.isArray(r)?c=!!(2&Ce(r)):r=[];if(a){if(!r.length)return Hp();c||(c=!0,Jr(r))}else c&&(c=!1,r=i0(r));return c||(64&Ce(r)?gc(r,32):32&s&&xu(r,32)),me(i,s,2,o=new Yn(r,o,NM,void 0),!1),o})(e,t,wi(e,t,2)),e==null||!n&&$h&&(e.ta=!0),n=e}});be[458105876]=[0,ug,jM,[!0,_s,[0,ae,-1,rn]]];var Wu=class extends ft{constructor(e){super(e)}},dg=li(458105758,Wu);be[458105758]=[0,Fe,ae,ug];var Xu=class extends ft{constructor(e){super(e)}};Xu.B=[5,6];var $3=li(443442058,Xu);be[443442058]=[0,Fe,ae,Pe,qe,rn,-1];var fg=class extends ft{constructor(e){super(e)}},K3=li(516587230,fg);function Kh(e,t){return t=t?t.clone():new zc,e.displayNamesLocale!==void 0?he(t,1,Kr(e.displayNamesLocale)):e.displayNamesLocale===void 0&&he(t,1),e.maxResults!==void 0?bi(t,2,e.maxResults):"maxResults"in e&&he(t,2),e.scoreThreshold!==void 0?gt(t,3,e.scoreThreshold):"scoreThreshold"in e&&he(t,3),e.categoryAllowlist!==void 0?bc(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&he(t,4),e.categoryDenylist!==void 0?bc(t,5,e.categoryDenylist):"categoryDenylist"in e&&he(t,5),t}function qu(e,t=-1,n=""){return{categories:e.map((i=>({index:ai(qn(i,1),0)??-1,score:De(i,2)??0,categoryName:Mi(i,3)??"",displayName:Mi(i,4)??""}))),headIndex:t,headName:n}}function pg(e){var t=Br(e,3,ys),n=Br(e,2,$r),i=Br(e,1,qs),s=Br(e,9,qs);let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=$t(e,lc,4)?.h())&&(r.boundingBox={originX:qn(t,1)??0,originY:qn(t,2)??0,width:qn(t,3)??0,height:qn(t,4)??0,angle:0}),$t(e,lc,4)?.g().length)for(let o of $t(e,lc,4).g())r.keypoints.push({x:ac(o,1)??0,y:ac(o,2)??0,score:ac(o,4)??0,label:qs(gs(o,3))??""});return r}function Hc(e){let t=[];for(let n of qi(e,F0,1))t.push({x:De(n,1)??0,y:De(n,2)??0,z:De(n,3)??0,visibility:De(n,4)??0});return t}function Fo(e){let t=[];for(let n of qi(e,D0,1))t.push({x:De(n,1)??0,y:De(n,2)??0,z:De(n,3)??0,visibility:De(n,4)??0});return t}function jp(e){return Array.from(e,(t=>127<t?t-256:t))}function Qp(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(0>=i||0>=s)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}var ic;be[516587230]=[0,Fe,Hu,Gu,qe];var j3=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function mg(){if(ic===void 0)try{await WebAssembly.instantiate(j3),ic=!0}catch{ic=!1}return ic}async function Ao(e,t=""){let n=await mg()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var hs=class{};function gg(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&1<=e.length&&17<=Number(e[1])))}async function tm(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}importScripts(e.toString())}function _g(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function vt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function em(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=_g(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function nm(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.i._free(s);e.i._free(t)}function gi(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function ls(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}hs.forVisionTasks=function(e){return Ao("vision",e)},hs.forTextTasks=function(e){return Ao("text",e)},hs.forGenAiExperimentalTasks=function(e){return Ao("genai_experimental",e)},hs.forGenAiTasks=function(e){return Ao("genai",e)},hs.forAudioTasks=function(e){return Ao("audio",e)},hs.isSimdSupported=function(){return mg()};async function Q3(e,t,n,i){return e=await(async(s,r,o,a,c)=>{if(r&&await tm(r),!self.ModuleFactory||o&&(await tm(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function Dh(e,t){let n=$t(e.baseOptions,Ec,1)||new Ec;typeof t=="string"?(he(n,2,Kr(t)),he(n,1)):t instanceof Uint8Array&&(he(n,1,bu(t,!1,!1)),he(n,2)),bt(e.baseOptions,0,1,n)}function im(e){try{let t=e.K.length;if(t===1)throw Error(e.K[0].message);if(1<t)throw Error("Encountered multiple errors: "+e.K.map((n=>n.message)).join(", "))}finally{e.K=[]}}function lt(e,t){e.J=Math.max(e.J,t)}function Gc(e,t){e.C=new on,Nn(e.C,"PassThroughCalculator"),ue(e.C,"free_memory"),Yt(e.C,"free_memory_unused_out"),ge(t,"free_memory"),Fn(t,e.C)}function Wr(e,t){ue(e.C,t),Yt(e.C,t+"_unused_out")}function Wc(e){e.g.addBoolToStream(!0,"free_memory",e.J)}var uc=class{constructor(e){this.g=e,this.K=[],this.J=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!($t(this.baseOptions,Ec,1)?.g()||$t(this.baseOptions,Ec,1)?.h()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=$t(i.baseOptions,Kp,3);if(!r){var o=r=new Kp,a=new Jp;Io(o,4,hc,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new b0,Io(s,2,hc,o)):(s=r,o=new Jp,Io(s,4,hc,o))),bt(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Dh(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)Dh(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{Dh(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}fa(){let e;if(this.g.fa((t=>{e=p3(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.K.push(Error(i))})),this.g.Ma(),this.g.setGraph(e,t),this.C=void 0,im(this)}finishProcessing(){this.g.finishProcessing(),im(this)}close(){this.C=void 0,this.g.closeGraph()}};function un(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}uc.prototype.close=uc.prototype.close,(function(e,t){e=e.split(".");var n,i=Vo;for((e[0]in i)||i.execScript===void 0||i.execScript("var "+e[0]);e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t})("TaskRunner",uc);var jh=class{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function sm(e,t,n){let i=e.g;if(n=un(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function rm(e,t){let n=e.g,i=un(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=un(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.K),n.vertexAttribPointer(e.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=un(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.J),n.vertexAttribPointer(e.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new jh(n,i,s,r)}function Yu(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function $o(e,t,n,i){return Yu(e,t),e.h||(e.m(),e.D()),n?(e.v||(e.v=rm(e,!0)),n=e.v):(e.A||(e.A=rm(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function xs(e,t,n){return Yu(e,t),e=un(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function Xc(e,t,n){Yu(e,t),e.u||(e.u=un(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.u),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function Zu(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var eo=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=un(e.createProgram(),"Failed to create WebGL program"),this.ba=sm(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.aa=sm(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.K=e.getAttribLocation(this.h,"aVertex"),this.J=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.ba),e.deleteShader(this.aa)}this.u&&this.g.deleteFramebuffer(this.u),this.A&&this.A.close(),this.v&&this.v.close()}},tb=class extends eo{H(){return`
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
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.C=xs(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=xs(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.M=un(e.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.V=un(e.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.L=un(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.L,0),e.uniform1i(this.M,1),e.uniform1i(this.V,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},eb=class extends eo{H(){return`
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
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=xs(this,e),e.activeTexture(e.TEXTURE2),this.C=xs(this,e)}m(){super.m();let e=this.g;this.L=un(e.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.M=un(e.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=un(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.I,0),e.uniform1i(this.L,1),e.uniform1i(this.M,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};function Gi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Qh(e){var t=Gi(e,1);if(!t){if(t=Gi(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);let i=Xr(e);var n=Ju(e);if(Xc(n,i,vg(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function vg(e){let t=Gi(e,2);if(!t){let n=Xr(e);t=yg(e);let i=Qh(e),s=xg(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),tu(e)}return t}function Xr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=un(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function xg(e){if(e=Xr(e),!sc)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))sc=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");sc=e.R16F}return sc}function Ju(e){return e.l||(e.l=new eo),e.l}function yg(e){let t=Xr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Gi(e,2);return n||(n=xs(Ju(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function tu(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var sc,Xe=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--om===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ha(){return!!Gi(this,0)}la(){return!!Gi(this,1)}R(){return!!Gi(this,2)}ka(){return(t=Gi(e=this,0))||(t=Qh(e),t=new Uint8Array(t.map((n=>255*n))),e.g.push(t)),t;var e,t}ja(){return Qh(this)}O(){return vg(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=Xr(this),s=Ju(this);i.activeTexture(i.TEXTURE1),n=xs(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=xg(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Xc(s,i,n),$o(s,i,!1,(()=>{yg(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),tu(this)})),Zu(s),tu(this)}}e.push(n)}return new Xe(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Xr(this).deleteTexture(Gi(this,2)),om=-1}};Xe.prototype.close=Xe.prototype.close,Xe.prototype.clone=Xe.prototype.clone,Xe.prototype.getAsWebGLTexture=Xe.prototype.O,Xe.prototype.getAsFloat32Array=Xe.prototype.ja,Xe.prototype.getAsUint8Array=Xe.prototype.ka,Xe.prototype.hasWebGLTexture=Xe.prototype.R,Xe.prototype.hasFloat32Array=Xe.prototype.la,Xe.prototype.hasUint8Array=Xe.prototype.Ha;var om=250,nb={color:"white",lineWidth:4,radius:6};function Nh(e){return{...nb,fillColor:(e=e||{}).color,...e}}function Hi(e,t){return e instanceof Function?e(t):e}function am(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function To(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function zo(e){if(!e.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.j}function cm(e,t,n){if(t.R())n(t.O());else{let i=t.la()?t.ja():t.ka();e.m=e.m??new eo;let s=zo(e);n((e=new Xe([i],t.m,!1,s.canvas,e.m,t.width,t.height)).O()),e.close()}}function lm(e,t,n,i){let s=(function(a){return a.g||(a.g=new tb),a.g})(e),r=zo(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;$o(s,r,!0,(()=>{(function(c,l,h,d){let u=c.g;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,l),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,c.C),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),c.I&&(function(m,_){if(m!==_)return!1;m=m.entries(),_=_.entries();for(let[p,f]of m){m=p;let E=f;var g=_.next();if(g.done)return!1;let[x,A]=g.value;if(g=A,m!==x||E[0]!==g[0]||E[1]!==g[1]||E[2]!==g[2]||E[3]!==g[3])return!1}return!!_.next().done})(c.I,d))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,c.j);else{c.I=d;let m=Array(1024).fill(0);d.forEach(((_,g)=>{if(_.length!==4)throw Error(`Color at index ${g} is not a four-channel value.`);m[4*g]=_[0],m[4*g+1]=_[1],m[4*g+2]=_[2],m[4*g+3]=_[3]})),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,c.j),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(m))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function hm(e,t,n,i){let s=zo(e),r=(function(c){return c.h||(c.h=new eb),c.h})(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;$o(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,t),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}var xn=class{constructor(e,t){e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}Aa(e,t){if(e){var n=To(this);t=Nh(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=Hi(t.fillColor,{index:s,from:r}),n.strokeStyle=Hi(t.color,{index:s,from:r}),n.lineWidth=Hi(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,Hi(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}za(e,t,n){if(e&&t){var i=To(this);n=Nh(n),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=e[o.start];let a=e[o.end];t&&a&&(i.strokeStyle=Hi(n.color,{index:r,from:t,to:a}),i.lineWidth=Hi(n.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}wa(e,t){let n=To(this);t=Nh(t),n.save(),n.beginPath(),n.lineWidth=Hi(t.lineWidth,{}),n.strokeStyle=Hi(t.color,{}),n.fillStyle=Hi(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}xa(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,o){let a=zo(i);cm(i,s,(c=>{lm(i,c,r,o),(c=To(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,n,t):lm(this,e.O(),n,t)}ya(e,t,n){this.l?(function(i,s,r,o){let a=zo(i);cm(i,s,(c=>{hm(i,c,r,o),(c=To(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,t,n):hm(this,e.O(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function xi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Mg(e){var t=xi(e,0);if(!t){t=qr(e);let n=qc(e),i=new Uint8Array(e.width*e.height*4);Xc(n,t,dc(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),Zu(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function dc(e){let t=xi(e,2);if(!t){let n=qr(e);t=fc(e);let i=xi(e,1)||Mg(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Co(e)}return t}function qr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when iniitializing the image.");return e.h||(e.h=un(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function qc(e){return e.l||(e.l=new eo),e.l}function fc(e){let t=qr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=xi(e,2);return n||(n=xs(qc(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Co(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function um(e){let t=qr(e);return $o(qc(e),t,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}xn.prototype.close=xn.prototype.close,xn.prototype.drawConfidenceMask=xn.prototype.ya,xn.prototype.drawCategoryMask=xn.prototype.xa,xn.prototype.drawBoundingBox=xn.prototype.wa,xn.prototype.drawConnectors=xn.prototype.za,xn.prototype.drawLandmarks=xn.prototype.Aa,xn.lerp=function(e,t,n,i,s){return am(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},xn.clamp=am;var Je=class{constructor(e,t,n,i,s,r,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--dm===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ga(){return!!xi(this,0)}ma(){return!!xi(this,1)}R(){return!!xi(this,2)}Ea(){return Mg(this)}Da(){var e=xi(this,1);return e||(dc(this),fc(this),e=um(this),Co(this),this.g.push(e),this.j=!0),e}O(){return dc(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=qr(this),s=qc(this);i.activeTexture(i.TEXTURE1),n=xs(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Xc(s,i,n),$o(s,i,!1,(()=>{fc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Co(this)})),Zu(s),Co(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);dc(this),fc(this),n=um(this),Co(this)}e.push(n)}return new Je(e,this.ma(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&xi(this,1).close(),this.m&&qr(this).deleteTexture(xi(this,2)),dm=-1}};Je.prototype.close=Je.prototype.close,Je.prototype.clone=Je.prototype.clone,Je.prototype.getAsWebGLTexture=Je.prototype.O,Je.prototype.getAsImageBitmap=Je.prototype.Da,Je.prototype.getAsImageData=Je.prototype.Ea,Je.prototype.hasWebGLTexture=Je.prototype.R,Je.prototype.hasImageBitmap=Je.prototype.ma,Je.prototype.hasImageData=Je.prototype.Ga;var dm=250;function hi(...e){return e.map((([t,n])=>({start:t,end:n})))}var ib=(function(e){return class extends e{Ma(){this.i._registerModelResourcesGraphService()}}})((fm=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:gg()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),vt(this,i||"input_audio",(r=>{vt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}fa(e){gi(this,"__graph_config__",(t=>{e(t)})),vt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){let r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),vt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){vt(this,t,(i=>{let[s,r]=em(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){vt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){vt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){vt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){vt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){vt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){vt(this,t,(i=>{vt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){vt(this,t,(i=>{nm(this,Object.keys(e),(s=>{nm(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){vt(this,n,(s=>{vt(this,t,(r=>{let o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){vt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){vt(this,t,(i=>{let s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){vt(this,t,(i=>{let s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){vt(this,t,(i=>{let s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){vt(this,t,(i=>{let s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){vt(this,t,(i=>{let s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){vt(this,t,(i=>{let s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)vt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){vt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){vt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){vt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){vt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){vt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){vt(this,t,(n=>{vt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){vt(this,n,(i=>{vt(this,t,(s=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){vt(this,t,(n=>{let i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){vt(this,t,(n=>{let i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){vt(this,t,(n=>{let i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){vt(this,t,(n=>{let i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){vt(this,t,(n=>{let i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){vt(this,t,(n=>{let i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)vt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){gi(this,e,t),vt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){ls(this,e,t),vt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){gi(this,e,t),vt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){ls(this,e,t),vt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){gi(this,e,t),vt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){ls(this,e,t),vt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){gi(this,e,t),vt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){ls(this,e,t),vt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){gi(this,e,t),vt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){ls(this,e,t),vt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){gi(this,e,t),vt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){ls(this,e,t),vt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){gi(this,e,t),vt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){ls(this,e,t),vt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),gi(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),vt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends fm{get ha(){return this.i}sa(e,t,n){vt(this,t,(i=>{let[s,r]=em(this,e,i);this.ha._addBoundTextureAsImageToStream(i,s,r,n)}))}W(e,t){gi(this,e,t),vt(this,e,(n=>{this.ha._attachImageListener(n)}))}da(e,t){ls(this,e,t),vt(this,e,(n=>{this.ha._attachImageVectorListener(n)}))}})),fm,Jn=class extends ib{};async function qt(e,t,n){return(async function(i,s,r,o){return Q3(i,s,r,o)})(e,n.canvas??(gg()?void 0:document.createElement("canvas")),t,n)}function bg(e,t,n,i){if(e.V){let r=new k0;if(n?.regionOfInterest){if(!e.ra)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(0>s.left||0>s.top||1<s.right||1<s.bottom)throw Error("Expected RectF values to be in [0,1].");gt(r,1,(s.left+s.right)/2),gt(r,2,(s.top+s.bottom)/2),gt(r,4,s.right-s.left),gt(r,3,s.bottom-s.top)}else gt(r,1,.5),gt(r,2,.5),gt(r,4,1),gt(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(gt(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[o,a]=_g(t);n=De(r,3)*a/o,s=De(r,4)*o/a,gt(r,4,n),gt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.V,i)}e.g.sa(t,e.ba,i??performance.now()),e.finishProcessing()}function $n(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");bg(e,t,n,e.J+1)}function Ai(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");bg(e,t,n,i)}function Yr(e,t,n,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new Xe([s],n,!1,e.g.i.canvas,e.M,r,t),i?e.clone():e}var Mn=class extends uc{constructor(e,t,n,i){super(e),this.g=e,this.ba=t,this.V=n,this.ra=i,this.M=new eo}l(e,t=!0){if("runningMode"in e&&ko(this.baseOptions,2,!!e.runningMode&&e.runningMode!=="IMAGE"),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.M.close(),super.close()}};Mn.prototype.close=Mn.prototype.close;var Hn=class extends Mn{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},bt(e=this.h=new Vc,0,1,t=new Se),gt(this.h,2,.5),gt(this.h,3,.3)}get baseOptions(){return $t(this.h,Se,1)}set baseOptions(e){bt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&gt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&gt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},$n(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Ai(this,e,n,t),this.j}m(){var e=new dn;ge(e,"image_in"),ge(e,"norm_rect_in"),Kt(e,"detections");let t=new Dn;ci(t,O3,this.h);let n=new on;Nn(n,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect_in"),Yt(n,"DETECTIONS:detections"),n.o(t),Fn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=U0(r),this.j.detections.push(pg(i));lt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{lt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Hn.prototype.detectForVideo=Hn.prototype.G,Hn.prototype.detect=Hn.prototype.F,Hn.prototype.setOptions=Hn.prototype.o,Hn.createFromModelPath=async function(e,t){return qt(Hn,e,{baseOptions:{modelAssetPath:t}})},Hn.createFromModelBuffer=function(e,t){return qt(Hn,e,{baseOptions:{modelAssetBuffer:t}})},Hn.createFromOptions=function(e,t){return qt(Hn,e,t)};var $u=hi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Ku=hi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),ju=hi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Sg=hi([474,475],[475,476],[476,477],[477,474]),Qu=hi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),td=hi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Eg=hi([469,470],[470,471],[471,472],[472,469]),ed=hi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),wg=[...$u,...Ku,...ju,...Qu,...td,...ed],Ag=hi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function pm(e){e.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Me=class extends Mn{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!1),this.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,bt(e=this.h=new J0,0,1,t=new Se),this.H=new Z0,bt(this.h,0,3,this.H),this.j=new Vc,bt(this.h,0,2,this.j),bi(this.j,4,1),gt(this.j,2,.5),gt(this.H,2,.5),gt(this.h,4,.5)}get baseOptions(){return $t(this.h,Se,1)}set baseOptions(e){bt(this.h,0,1,e)}o(e){return"numFaces"in e&&bi(this.j,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&gt(this.j,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&gt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&gt(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return pm(this),$n(this,e,t),this.u}G(e,t,n){return pm(this),Ai(this,e,n,t),this.u}m(){var e=new dn;ge(e,"image_in"),ge(e,"norm_rect"),Kt(e,"face_landmarks");let t=new Dn;ci(t,k3,this.h);let n=new on;Nn(n,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),Yt(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Fn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=Jo(r),this.u.faceLandmarks.push(Hc(i));lt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{lt(this,i)})),this.outputFaceBlendshapes&&(Kt(e,"blendshapes"),Yt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=kc(r),this.u.faceBlendshapes.push(qu(i.g()??[]));lt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{lt(this,i)}))),this.outputFacialTransformationMatrixes&&(Kt(e,"face_geometry"),Yt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=$t(B3(r),B0,2))&&this.u.facialTransformationMatrixes.push({rows:ai(qn(i,1),0)??0,columns:ai(qn(i,2),0)??0,data:Br(i,3,ys).slice()??[]});lt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{lt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Me.prototype.detectForVideo=Me.prototype.G,Me.prototype.detect=Me.prototype.F,Me.prototype.setOptions=Me.prototype.o,Me.createFromModelPath=function(e,t){return qt(Me,e,{baseOptions:{modelAssetPath:t}})},Me.createFromModelBuffer=function(e,t){return qt(Me,e,{baseOptions:{modelAssetBuffer:t}})},Me.createFromOptions=function(e,t){return qt(Me,e,t)},Me.FACE_LANDMARKS_LIPS=$u,Me.FACE_LANDMARKS_LEFT_EYE=Ku,Me.FACE_LANDMARKS_LEFT_EYEBROW=ju,Me.FACE_LANDMARKS_LEFT_IRIS=Sg,Me.FACE_LANDMARKS_RIGHT_EYE=Qu,Me.FACE_LANDMARKS_RIGHT_EYEBROW=td,Me.FACE_LANDMARKS_RIGHT_IRIS=Eg,Me.FACE_LANDMARKS_FACE_OVAL=ed,Me.FACE_LANDMARKS_CONTOURS=wg,Me.FACE_LANDMARKS_TESSELATION=Ag;var _i=class extends Mn{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!0),bt(e=this.j=new K0,0,1,t=new Se)}get baseOptions(){return $t(this.j,Se,1)}set baseOptions(e){bt(this.j,0,1,e)}o(e){return super.l(e)}Pa(e,t,n){let i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:n,$n(this,e,i??{}),!this.h)return this.u}m(){var e=new dn;ge(e,"image_in"),ge(e,"norm_rect"),Kt(e,"stylized_image");let t=new Dn;ci(t,z3,this.j);let n=new on;Nn(n,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),Yt(n,"STYLIZED_IMAGE:stylized_image"),n.o(t),Fn(e,n),this.g.W("stylized_image",((i,s)=>{var r=!this.h,o=i.data,a=i.width;let c=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*c){let l=new Uint8ClampedArray(4*c);for(let h=0;h<c;++h)l[4*h]=o[3*h],l[4*h+1]=o[3*h+1],l[4*h+2]=o[3*h+2],l[4*h+3]=255;o=new ImageData(l,a,i)}else{if(o.length!==4*c)throw Error("Unsupported channel count: "+o.length/c);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new Je([o],!1,!1,this.g.i.canvas,this.M,a,i),this.u=r=r?a.clone():a,this.h&&this.h(r),lt(this,s)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.u=null,this.h&&this.h(null),lt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};_i.prototype.stylize=_i.prototype.Pa,_i.prototype.setOptions=_i.prototype.o,_i.createFromModelPath=function(e,t){return qt(_i,e,{baseOptions:{modelAssetPath:t}})},_i.createFromModelBuffer=function(e,t){return qt(_i,e,{baseOptions:{modelAssetBuffer:t}})},_i.createFromOptions=function(e,t){return qt(_i,e,t)};var nd=hi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function mm(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function gm(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function _m(e,t=!0){let n=[];for(let s of e){var i=kc(s);e=[];for(let r of i.g())i=t&&qn(r,1)!=null?ai(qn(r,1),0):-1,e.push({score:De(r,2)??0,index:i,categoryName:Mi(r,3)??"",displayName:Mi(r,4)??""});n.push(e)}return n}var Ln=class extends Mn{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],bt(e=this.v=new sg,0,1,t=new Se),this.A=new Vu,bt(this.v,0,2,this.A),this.u=new ku,bt(this.A,0,3,this.u),this.h=new eg,bt(this.A,0,2,this.h),this.j=new V3,bt(this.v,0,3,this.j),gt(this.h,2,.5),gt(this.A,4,.5),gt(this.u,2,.5)}get baseOptions(){return $t(this.v,Se,1)}set baseOptions(e){bt(this.v,0,1,e)}o(e){if(bi(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&gt(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&gt(this.A,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&gt(this.u,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new Or,n=t,i=Kh(e.cannedGesturesClassifierOptions,$t(this.j,Or,3)?.h());bt(n,0,2,i),bt(this.j,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&$t(this.j,Or,3)?.g();return e.customGesturesClassifierOptions?(bt(n=t=new Or,0,2,i=Kh(e.customGesturesClassifierOptions,$t(this.j,Or,4)?.h())),bt(this.j,0,4,t)):e.customGesturesClassifierOptions===void 0&&$t(this.j,Or,4)?.g(),this.l(e)}Ka(e,t){return mm(this),$n(this,e,t),gm(this)}La(e,t,n){return mm(this),Ai(this,e,n,t),gm(this)}m(){var e=new dn;ge(e,"image_in"),ge(e,"norm_rect"),Kt(e,"hand_gestures"),Kt(e,"hand_landmarks"),Kt(e,"world_hand_landmarks"),Kt(e,"handedness");let t=new Dn;ci(t,W3,this.v);let n=new on;Nn(n,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),Yt(n,"HAND_GESTURES:hand_gestures"),Yt(n,"LANDMARKS:hand_landmarks"),Yt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Yt(n,"HANDEDNESS:handedness"),n.o(t),Fn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=Jo(r);let o=[];for(let a of qi(i,F0,1))o.push({x:De(a,1)??0,y:De(a,2)??0,z:De(a,3)??0,visibility:De(a,4)??0});this.landmarks.push(o)}lt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{lt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=kr(r);let o=[];for(let a of qi(i,D0,1))o.push({x:De(a,1)??0,y:De(a,2)??0,z:De(a,3)??0,visibility:De(a,4)??0});this.worldLandmarks.push(o)}lt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{lt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(..._m(i,!1)),lt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{lt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(..._m(i)),lt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{lt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function vm(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}Ln.prototype.recognizeForVideo=Ln.prototype.La,Ln.prototype.recognize=Ln.prototype.Ka,Ln.prototype.setOptions=Ln.prototype.o,Ln.createFromModelPath=function(e,t){return qt(Ln,e,{baseOptions:{modelAssetPath:t}})},Ln.createFromModelBuffer=function(e,t){return qt(Ln,e,{baseOptions:{modelAssetBuffer:t}})},Ln.createFromOptions=function(e,t){return qt(Ln,e,t)},Ln.HAND_CONNECTIONS=nd;var ln=class extends Mn{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],bt(e=this.j=new Vu,0,1,t=new Se),this.u=new ku,bt(this.j,0,3,this.u),this.h=new eg,bt(this.j,0,2,this.h),bi(this.h,3,1),gt(this.h,2,.5),gt(this.u,2,.5),gt(this.j,4,.5)}get baseOptions(){return $t(this.j,Se,1)}set baseOptions(e){bt(this.j,0,1,e)}o(e){return"numHands"in e&&bi(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&gt(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&gt(this.j,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&gt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],$n(this,e,t),vm(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ai(this,e,n,t),vm(this)}m(){var e=new dn;ge(e,"image_in"),ge(e,"norm_rect"),Kt(e,"hand_landmarks"),Kt(e,"world_hand_landmarks"),Kt(e,"handedness");let t=new Dn;ci(t,G3,this.j);let n=new on;Nn(n,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),Yt(n,"LANDMARKS:hand_landmarks"),Yt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Yt(n,"HANDEDNESS:handedness"),n.o(t),Fn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=Jo(r),this.landmarks.push(Hc(i));lt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{lt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=kr(r),this.worldLandmarks.push(Fo(i));lt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{lt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let c of i){i=kc(c);let l=[];for(let h of i.g())l.push({score:De(h,2)??0,index:ai(qn(h,1),0)??-1,categoryName:Mi(h,3)??"",displayName:Mi(h,4)??""});a.push(l)}o.call(r,...a),lt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{lt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ln.prototype.detectForVideo=ln.prototype.G,ln.prototype.detect=ln.prototype.F,ln.prototype.setOptions=ln.prototype.o,ln.createFromModelPath=function(e,t){return qt(ln,e,{baseOptions:{modelAssetPath:t}})},ln.createFromModelBuffer=function(e,t){return qt(ln,e,{baseOptions:{modelAssetBuffer:t}})},ln.createFromOptions=function(e,t){return qt(ln,e,t)},ln.HAND_CONNECTIONS=nd;var Tg=hi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function xm(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function ym(e){try{if(!e.I)return e.h;e.I(e.h)}finally{Wc(e)}}function rc(e,t){e=Jo(e),t.push(Hc(e))}var ye=class extends Mn{constructor(e,t){super(new Jn(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,bt(e=this.A=new ag,0,1,t=new Se),this.u=new ku,bt(this.A,0,2,this.u),this.aa=new X3,bt(this.A,0,3,this.aa),this.j=new Vc,bt(this.A,0,4,this.j),this.H=new Z0,bt(this.A,0,5,this.H),this.v=new rg,bt(this.A,0,6,this.v),this.D=new og,bt(this.A,0,7,this.D),gt(this.j,2,.5),gt(this.j,3,.3),gt(this.H,2,.5),gt(this.v,2,.5),gt(this.v,3,.3),gt(this.D,2,.5),gt(this.u,2,.5)}get baseOptions(){return $t(this.A,Se,1)}set baseOptions(e){bt(this.A,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&gt(this.j,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&gt(this.j,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&gt(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&gt(this.v,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&gt(this.v,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&gt(this.D,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&gt(this.u,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.I=typeof t=="function"?t:n,xm(this),$n(this,e,i),ym(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.I=typeof n=="function"?n:i,xm(this),Ai(this,e,s,t),ym(this)}m(){var e=new dn;ge(e,"input_frames_image"),Kt(e,"pose_landmarks"),Kt(e,"pose_world_landmarks"),Kt(e,"face_landmarks"),Kt(e,"left_hand_landmarks"),Kt(e,"left_hand_world_landmarks"),Kt(e,"right_hand_landmarks"),Kt(e,"right_hand_world_landmarks");let t=new Dn,n=new Zp;Xh(n,1,Kr("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(s,r){if(r!=null)if(Array.isArray(r))he(s,2,Ic(r,Ru,void 0,void 0,!1));else{if(!(typeof r=="string"||r instanceof Wi||Ho(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Xh(s,2,bu(r,!1,!1),Zs())}})(n,this.A.g());let i=new on;Nn(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Sc(i,8,Zp,n),ue(i,"IMAGE:input_frames_image"),Yt(i,"POSE_LANDMARKS:pose_landmarks"),Yt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Yt(i,"FACE_LANDMARKS:face_landmarks"),Yt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Yt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Yt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Yt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Fn(e,i),Gc(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{rc(s,this.h.poseLandmarks),lt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{lt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=kr(s),o.push(Fo(s)),lt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{lt(this,s)})),this.outputPoseSegmentationMasks&&(Yt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Wr(this,"pose_segmentation_mask"),this.g.W("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Yr(this,s,!0,!this.I)],lt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],lt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{rc(s,this.h.faceLandmarks),lt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{lt(this,s)})),this.outputFaceBlendshapes&&(Kt(e,"extra_blendshapes"),Yt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=kc(s),o.push(qu(s.g()??[]))),lt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{lt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{rc(s,this.h.leftHandLandmarks),lt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{lt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=kr(s),o.push(Fo(s)),lt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{lt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{rc(s,this.h.rightHandLandmarks),lt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{lt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=kr(s),o.push(Fo(s)),lt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{lt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ye.prototype.detectForVideo=ye.prototype.G,ye.prototype.detect=ye.prototype.F,ye.prototype.setOptions=ye.prototype.o,ye.createFromModelPath=function(e,t){return qt(ye,e,{baseOptions:{modelAssetPath:t}})},ye.createFromModelBuffer=function(e,t){return qt(ye,e,{baseOptions:{modelAssetBuffer:t}})},ye.createFromOptions=function(e,t){return qt(ye,e,t)},ye.HAND_CONNECTIONS=nd,ye.POSE_CONNECTIONS=Tg,ye.FACE_LANDMARKS_LIPS=$u,ye.FACE_LANDMARKS_LEFT_EYE=Ku,ye.FACE_LANDMARKS_LEFT_EYEBROW=ju,ye.FACE_LANDMARKS_LEFT_IRIS=Sg,ye.FACE_LANDMARKS_RIGHT_EYE=Qu,ye.FACE_LANDMARKS_RIGHT_EYEBROW=td,ye.FACE_LANDMARKS_RIGHT_IRIS=Eg,ye.FACE_LANDMARKS_FACE_OVAL=ed,ye.FACE_LANDMARKS_CONTOURS=wg,ye.FACE_LANDMARKS_TESSELATION=Ag;var Gn=class extends Mn{constructor(e,t){super(new Jn(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},bt(e=this.h=new cg,0,1,t=new Se)}get baseOptions(){return $t(this.h,Se,1)}set baseOptions(e){bt(this.h,0,1,e)}o(e){return bt(this.h,0,2,Kh(e,$t(this.h,zc,2))),this.l(e)}ua(e,t){return this.j={classifications:[]},$n(this,e,t),this.j}va(e,t,n){return this.j={classifications:[]},Ai(this,e,n,t),this.j}m(){var e=new dn;ge(e,"input_image"),ge(e,"norm_rect"),Kt(e,"classifications");let t=new Dn;ci(t,Y3,this.h);let n=new on;Nn(n,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),ue(n,"IMAGE:input_image"),ue(n,"NORM_RECT:norm_rect"),Yt(n,"CLASSIFICATIONS:classifications"),n.o(t),Fn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=(function(r){let o={classifications:qi(r,C3,1).map((a=>qu($t(a,Fu,4)?.g()??[],ai(qn(a,2),0),Mi(a,3))))};return xc(gs(r,2))!=null&&(o.timestampMs=ai(xc(gs(r,2)),0)),o})(L3(i)),lt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{lt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Gn.prototype.classifyForVideo=Gn.prototype.va,Gn.prototype.classify=Gn.prototype.ua,Gn.prototype.setOptions=Gn.prototype.o,Gn.createFromModelPath=function(e,t){return qt(Gn,e,{baseOptions:{modelAssetPath:t}})},Gn.createFromModelBuffer=function(e,t){return qt(Gn,e,{baseOptions:{modelAssetBuffer:t}})},Gn.createFromOptions=function(e,t){return qt(Gn,e,t)};var In=class extends Mn{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!0),this.h=new lg,this.embeddings={embeddings:[]},bt(e=this.h,0,1,t=new Se)}get baseOptions(){return $t(this.h,Se,1)}set baseOptions(e){bt(this.h,0,1,e)}o(e){var t=this.h,n=$t(this.h,$p,2);return n=n?n.clone():new $p,e.l2Normalize!==void 0?ko(n,1,e.l2Normalize):"l2Normalize"in e&&he(n,1),e.quantize!==void 0?ko(n,2,e.quantize):"quantize"in e&&he(n,2),bt(t,0,2,n),this.l(e)}Ba(e,t){return $n(this,e,t),this.embeddings}Ca(e,t,n){return Ai(this,e,n,t),this.embeddings}m(){var e=new dn;ge(e,"image_in"),ge(e,"norm_rect"),Kt(e,"embeddings_out");let t=new Dn;ci(t,Z3,this.h);let n=new on;Nn(n,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),Yt(n,"EMBEDDINGS:embeddings_out"),n.o(t),Fn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=N3(i),this.embeddings=(function(r){return{embeddings:qi(r,U3,1).map((o=>{let a={headIndex:ai(qn(o,3),0)??-1,headName:Mi(o,4)??""};if(s0(o,Jh,Ih(o,1))!==void 0)o=Br(o=$t(o,Jh,Ih(o,1)),1,ys),a.floatEmbedding=o.slice();else{let c=new Uint8Array(0);a.quantizedEmbedding=$t(o,I3,Ih(o,2))?.qa()?.h()??c}return a})),timestampMs:ai(xc(gs(r,2)),0)}})(i),lt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{lt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};In.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Qp(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Qp(jp(e.quantizedEmbedding),jp(t.quantizedEmbedding))}return e},In.prototype.embedForVideo=In.prototype.Ca,In.prototype.embed=In.prototype.Ba,In.prototype.setOptions=In.prototype.o,In.createFromModelPath=function(e,t){return qt(In,e,{baseOptions:{modelAssetPath:t}})},In.createFromModelBuffer=function(e,t){return qt(In,e,{baseOptions:{modelAssetBuffer:t}})},In.createFromOptions=function(e,t){return qt(In,e,t)};var eu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function Mm(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function bm(e){try{let t=new eu(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Wc(e)}}eu.prototype.close=eu.prototype.close;var yn=class extends Mn{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Wu,this.v=new hg,bt(this.h,0,3,this.v),bt(e=this.h,0,1,t=new Se)}get baseOptions(){return $t(this.h,Se,1)}set baseOptions(e){bt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?he(this.h,2,Kr(e.displayNamesLocale)):"displayNamesLocale"in e&&he(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){(function(e){let t=qi(e.fa(),on,1).filter((n=>Mi(n,1).includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],1<t.length)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&($t(t[0],Dn,7)?.l()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=Mi(n,1)}))})(this)}ga(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Mm(this),$n(this,e,i),bm(this)}Na(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Mm(this),Ai(this,e,s,t),bm(this)}Fa(){return this.u}m(){var e=new dn;ge(e,"image_in"),ge(e,"norm_rect");let t=new Dn;ci(t,dg,this.h);let n=new on;Nn(n,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),n.o(t),Fn(e,n),Gc(this,e),this.outputConfidenceMasks&&(Kt(e,"confidence_masks"),Yt(n,"CONFIDENCE_MASKS:confidence_masks"),Wr(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Yr(this,r,!0,!this.j))),lt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],lt(this,i)}))),this.outputCategoryMask&&(Kt(e,"category_mask"),Yt(n,"CATEGORY_MASK:category_mask"),Wr(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=Yr(this,i,!1,!this.j),lt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,lt(this,i)}))),Kt(e,"quality_scores"),Yt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,lt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,lt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};yn.prototype.getLabels=yn.prototype.Fa,yn.prototype.segmentForVideo=yn.prototype.Na,yn.prototype.segment=yn.prototype.ga,yn.prototype.setOptions=yn.prototype.o,yn.createFromModelPath=function(e,t){return qt(yn,e,{baseOptions:{modelAssetPath:t}})},yn.createFromModelBuffer=function(e,t){return qt(yn,e,{baseOptions:{modelAssetBuffer:t}})},yn.createFromOptions=function(e,t){return qt(yn,e,t)};var nu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};nu.prototype.close=nu.prototype.close;var sb=class extends ft{constructor(e){super(e)}},Zr=[0,Pe,-2],rb=[0,Xi,-3,Ne],Yc=[0,Xi,-3,Ne,Xi,-1],Rg=[0,Yc],ob=[0,Rg,Zr],ab=[0,Yc,Zr],Cg=[0,Yc,Pe,-1],cb=[0,Cg,Zr],lb=[0,Xi,-3,Ne,Zr,-1],hb=[0,Xi,-3,Ne,Si],Fh=class extends ft{constructor(e){super(e)}},Sm=[0,Xi,-1,Ne],Pg=class extends ft{constructor(){super()}};Pg.B=[1];var Em=class extends ft{constructor(e){super(e)}},iu=[1,2,3,4,5,6,7,8,9,10,14,15],ub=[0,iu,ce,Yc,ce,ab,ce,Rg,ce,ob,ce,Sm,ce,hb,ce,rb,ce,[0,ae,Xi,-2,Ne,Pe,Ne,-1,2,Xi,Zr],ce,Cg,ce,cb,Xi,Zr,ae,ce,lb,ce,[0,ze,Sm]],db=[0,ae,Pe,-1,Ne],su=class extends ft{constructor(){super()}};su.B=[1],su.prototype.g=Bc([0,ze,ub,ae,db]);var vi=class extends Mn{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Wu,this.v=new hg,bt(this.h,0,3,this.v),bt(e=this.h,0,1,t=new Se)}get baseOptions(){return $t(this.h,Se,1)}set baseOptions(e){bt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}ga(e,t,n,i){let s=typeof n!="function"?n:{};this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.J+1,i=new su;let r=new Em;var o=new sb;if(bi(o,1,255),bt(r,0,12,o),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var a=new Fh;ko(a,3,!0),gt(a,1,t.keypoint.x),gt(a,2,t.keypoint.y),Io(r,5,iu,a)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new Pg,t.scribble))ko(t=new Fh,3,!0),gt(t,1,a.x),gt(t,2,a.y),Sc(o,1,Fh,t);Io(r,15,iu,o)}Sc(i,1,Em,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",n),$n(this,e,s);t:{try{let l=new nu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var c=l;break t}this.j(l)}finally{Wc(this)}c=void 0}return c}m(){var e=new dn;ge(e,"image_in"),ge(e,"roi_in"),ge(e,"norm_rect_in");let t=new Dn;ci(t,dg,this.h);let n=new on;Nn(n,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),ue(n,"IMAGE:image_in"),ue(n,"ROI:roi_in"),ue(n,"NORM_RECT:norm_rect_in"),n.o(t),Fn(e,n),Gc(this,e),this.outputConfidenceMasks&&(Kt(e,"confidence_masks"),Yt(n,"CONFIDENCE_MASKS:confidence_masks"),Wr(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Yr(this,r,!0,!this.j))),lt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],lt(this,i)}))),this.outputCategoryMask&&(Kt(e,"category_mask"),Yt(n,"CATEGORY_MASK:category_mask"),Wr(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=Yr(this,i,!1,!this.j),lt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,lt(this,i)}))),Kt(e,"quality_scores"),Yt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,lt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,lt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};vi.prototype.segment=vi.prototype.ga,vi.prototype.setOptions=vi.prototype.o,vi.createFromModelPath=function(e,t){return qt(vi,e,{baseOptions:{modelAssetPath:t}})},vi.createFromModelBuffer=function(e,t){return qt(vi,e,{baseOptions:{modelAssetBuffer:t}})},vi.createFromOptions=function(e,t){return qt(vi,e,t)};var Wn=class extends Mn{constructor(e,t){super(new Jn(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},bt(e=this.h=new Xu,0,1,t=new Se)}get baseOptions(){return $t(this.h,Se,1)}set baseOptions(e){bt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?he(this.h,2,Kr(e.displayNamesLocale)):"displayNamesLocale"in e&&he(this.h,2),e.maxResults!==void 0?bi(this.h,3,e.maxResults):"maxResults"in e&&he(this.h,3),e.scoreThreshold!==void 0?gt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&he(this.h,4),e.categoryAllowlist!==void 0?bc(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&he(this.h,5),e.categoryDenylist!==void 0?bc(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&he(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},$n(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Ai(this,e,n,t),this.j}m(){var e=new dn;ge(e,"input_frame_gpu"),ge(e,"norm_rect"),Kt(e,"detections");let t=new Dn;ci(t,$3,this.h);let n=new on;Nn(n,"mediapipe.tasks.vision.ObjectDetectorGraph"),ue(n,"IMAGE:input_frame_gpu"),ue(n,"NORM_RECT:norm_rect"),Yt(n,"DETECTIONS:detections"),n.o(t),Fn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=U0(r),this.j.detections.push(pg(i));lt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{lt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Wn.prototype.detectForVideo=Wn.prototype.G,Wn.prototype.detect=Wn.prototype.F,Wn.prototype.setOptions=Wn.prototype.o,Wn.createFromModelPath=async function(e,t){return qt(Wn,e,{baseOptions:{modelAssetPath:t}})},Wn.createFromModelBuffer=function(e,t){return qt(Wn,e,{baseOptions:{modelAssetBuffer:t}})},Wn.createFromOptions=function(e,t){return qt(Wn,e,t)};var ru=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function wm(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function Am(e){try{let t=new ru(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.j)return t;e.j(t)}finally{Wc(e)}}ru.prototype.close=ru.prototype.close;var hn=class extends Mn{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,bt(e=this.h=new fg,0,1,t=new Se),this.D=new og,bt(this.h,0,3,this.D),this.v=new rg,bt(this.h,0,2,this.v),bi(this.v,4,1),gt(this.v,2,.5),gt(this.D,2,.5),gt(this.h,4,.5)}get baseOptions(){return $t(this.h,Se,1)}set baseOptions(e){bt(this.h,0,1,e)}o(e){return"numPoses"in e&&bi(this.v,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&gt(this.v,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&gt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&gt(this.D,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,wm(this),$n(this,e,i),Am(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,wm(this),Ai(this,e,s,t),Am(this)}m(){var e=new dn;ge(e,"image_in"),ge(e,"norm_rect"),Kt(e,"normalized_landmarks"),Kt(e,"world_landmarks"),Kt(e,"segmentation_masks");let t=new Dn;ci(t,K3,this.h);let n=new on;Nn(n,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),ue(n,"IMAGE:image_in"),ue(n,"NORM_RECT:norm_rect"),Yt(n,"NORM_LANDMARKS:normalized_landmarks"),Yt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Fn(e,n),Gc(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=Jo(r),this.landmarks.push(Hc(i));lt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],lt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=kr(r),this.worldLandmarks.push(Fo(i));lt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],lt(this,i)})),this.outputSegmentationMasks&&(Yt(n,"SEGMENTATION_MASK:segmentation_masks"),Wr(this,"segmentation_masks"),this.g.da("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Yr(this,r,!0,!this.j))),lt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],lt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};hn.prototype.detectForVideo=hn.prototype.G,hn.prototype.detect=hn.prototype.F,hn.prototype.setOptions=hn.prototype.o,hn.createFromModelPath=function(e,t){return qt(hn,e,{baseOptions:{modelAssetPath:t}})},hn.createFromModelBuffer=function(e,t){return qt(hn,e,{baseOptions:{modelAssetBuffer:t}})},hn.createFromOptions=function(e,t){return qt(hn,e,t)},hn.POSE_CONNECTIONS=Tg;var fb=Math.PI,Ve=(e,t,n)=>Math.min(Math.max(e,t),n),id=class{constructor(t=1.4,n=.25){this.mc=t,this.b=n,this.x=null,this.dx=0}f(t,n){if(this.x===null)return this.x=t,t;let i=r=>1/(1+1/(2*fb*r*n)),s=(t-this.x)/n;return this.dx+=(s-this.dx)*i(1),this.x+=(t-this.x)*i(this.mc+this.b*Math.abs(this.dx)),this.x}reset(){this.x=null,this.dx=0}},On=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],pb=e=>Math.hypot(...e),jo=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],mb=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ti=e=>{let t=pb(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},Ko=(e,t)=>Math.acos(Ve(jo(Ti(e),Ti(t)),-1,1)),Zc=class{constructor(t){this.base=t,this.F=new Map,this.st={face:null,hands:{L:null,R:null},pose:null,t:0},this.n=0}flt(t,n,i,s,r){let o=this.F.get(t);return o||(o=new id(s,r),this.F.set(t,o)),o.f(n,i)}async start(t,n,i={}){if(!navigator.mediaDevices?.getUserMedia)throw new Error("\u9019\u500B\u700F\u89BD\u5668\u4E0D\u80FD\u958B\u651D\u5F71\u6A5F\u3002\u8ACB\u7528 Chrome \u6216 Safari \u958B\u555F\u7DB2\u5740\uFF08\u4E0D\u8981\u7528 App \u5167\u5EFA\u700F\u89BD\u5668\uFF09");if(n("\u8ACB\u5141\u8A31\u4F7F\u7528\u651D\u5F71\u6A5F\u2026"),this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1}),t.srcObject=this.stream,await t.play(),!this.face){n("\u8F09\u5165\u52D5\u4F5C\u8FA8\u8B58\uFF08\u7B2C\u4E00\u6B21\u7D04 25 MB\uFF09\u2026");let s=await hs.forVisionTasks(this.base+"tasks-vision/0.10.14/wasm"),r=async(o,a,c)=>{for(let l of["GPU","CPU"])try{return await o.createFromOptions(s,{baseOptions:{modelAssetPath:this.base+a,delegate:l},runningMode:"VIDEO",...c})}catch(h){if(l==="CPU")throw h}};this.face=await r(Me,"face_landmarker/float16/1/face_landmarker.task",{numFaces:1,outputFaceBlendshapes:!0,outputFacialTransformationMatrixes:!0}),n("\u81C9\u90E8\u5C31\u7DD2\uFF0C\u8F09\u5165\u624B\u90E8\u2026"),this.hand=await r(ln,"hand_landmarker/hand_landmarker.task",{numHands:2,minHandDetectionConfidence:.5,minTrackingConfidence:.5}).catch(()=>null),n("\u624B\u90E8\u5C31\u7DD2\uFF0C\u8F09\u5165\u8EAB\u9AD4\u2026"),this.poseM=await r(hn,"pose_landmarker/pose_landmarker_lite.task",{numPoses:1,minPoseDetectionConfidence:.5}).catch(()=>null)}this.video=t,this.on=!0,this.last=-1,n("")}stop(){this.on=!1,this.stream?.getTracks().forEach(t=>t.stop()),this.st.face=this.st.pose=null,this.st.hands={L:null,R:null}}step(t){if(!this.on||this.video.readyState<2||this.video.currentTime===this.last)return!1;let n=this.video;this.last=n.currentTime;let i=Ve((t-(this.tp||t-33))/1e3,.008,.12);this.tp=t,this.n++;let s=n.videoWidth/n.videoHeight,r=this.face.detectForVideo(n,t);this.readFace(r,i,s);let o=this.poseM&&this.hand;return this.hand&&(!o||this.n%2===0)&&this.readHands(this.hand.detectForVideo(n,t),i*(o?2:1),s,t),this.poseM&&(!o||this.n%2===1)&&this.readPose(this.poseM.detectForVideo(n,t),i*(o?2:1),s,t),this.st.t=t,!0}readFace(t,n,i){if(!t.faceLandmarks?.length){this.st.face=null;return}let s=t.facialTransformationMatrixes?.[0]?.data,r={};for(let m of t.faceBlendshapes[0].categories)r[m.categoryName]=m.score;let o=0,a=0,c=0;if(s){let m=s[8],_=s[9],g=s[10],p=s[1],f=s[5];a=Math.asin(Ve(_,-1,1)),o=Math.atan2(m,g),c=Math.atan2(p,f)}let l=t.faceLandmarks[0],h=l[1],d=(m,_,g=1.6,p=.6)=>this.flt("f"+m,_,n,g,p),u={yaw:d("y",-o),pitch:d("p",a),roll:d("r",-c),x:d("x",(.5-h.x)*i),y:d("yy",.5-h.y),z:d("z",s?-s[14]:40),B:{}};for(let m in r)u.B[m]=this.flt("b"+m,r[m],n,/Blink/.test(m)?6:3.2,2);this.st.face=u}readHands(t,n,i,s){let r={L:null,R:null},o=t.landmarks?.length||0,a=this.st.face?.x,c=o===2&&Math.abs(t.landmarks[0][0].x-t.landmarks[1][0].x)>.08?t.landmarks[0][0].x<t.landmarks[1][0].x?["R","L"]:["L","R"]:null;for(let l=0;l<o;l++){let d=(t.handednesses||t.handedness)[l][0].categoryName==="Left"?"R":"L",u=t.landmarks[l],m=this.st.pose;if(m){let S=u[0],U=Math.hypot(S.x-m.raw[15].x,S.y-m.raw[15].y),Z=Math.hypot(S.x-m.raw[16].x,S.y-m.raw[16].y);Math.abs(U-Z)>.06&&m.raw[15].visibility>.4&&m.raw[16].visibility>.4&&(d=U<Z?"L":"R")}if(c)d=c[l];else if(o===1&&a!=null){let S=(.5-u[0].x)*i-a;Math.abs(S)>.3&&(d=S>0?"R":"L")}let _=d==="L"?"R":"L";if(r[_])continue;let g=t.worldLandmarks[l].map((S,U)=>[this.flt(_+U+"x",-S.x,n,2.2,8),this.flt(_+U+"y",-S.y,n,2.2,8),this.flt(_+U+"z",-S.z,n,1.6,6)]),p=_==="L"?1:-1,f=Ti(On(g[9],g[0])),E=Ti(mb(f,On(g[5],g[17])).map(S=>S*p)),x=Ti(On(g[5],g[17])),A=[];for(let S=1;S<5;S++){let U=1+S*4,Z=On(g[U+1],g[U]),H=On(g[U+2],g[U+1]),C=On(g[U+3],g[U+2]),L=Math.atan2(jo(Ti(Z),E),jo(Ti(Z),f));A.push({c:[Ve(L,-.35,1.6),Ve(Ko(Z,H),0,1.85),Ve(Ko(H,C)*.9,0,1.2)],sp:Ve(-Math.asin(Ve(jo(Ti(Z),x),-1,1))*.9*Math.cos(Ve(L,0,1.4))*-1,-.35,.35)})}let P=On(g[2],g[1]),R=On(g[3],g[2]),w=On(g[4],g[3]),Y=Ve(Math.asin(Ve(jo(Ti(On(g[4],g[1])),E),-1,1)),-.2,1),M=Ve(Ko(On(g[4],g[2]),x)-.75,0,1.4);A.unshift({c:[Ve(Y*.9,0,.9),Ve(Ko(P,R),0,.9),Ve(Ko(R,w),0,1.2)],sp:-Ve(M*.55,0,.6)}),r[_]={u:f,pn:E,flex:A,img:[(.5-u[0].x)*i,.5-u[0].y],size:Math.hypot((u[0].x-u[9].x)*i,u[0].y-u[9].y),t:s}}for(let l of"LR")if(!r[l])for(let h=0;h<21;h++)for(let d of"xyz")this.F.get(l+h+d)?.reset();this.st.hands=r}readPose(t,n,i,s){if(!t.worldLandmarks?.length){this.st.pose=null;return}let r=t.landmarks[0],o=t.worldLandmarks[0].map((u,m)=>[this.flt("p"+m+"x",-u.x,n,1.8,2.2),this.flt("p"+m+"y",-u.y,n,1.8,2.2),this.flt("p"+m+"z",-u.z,n,1,1.2)]),a=u=>u.x>-.02&&u.x<1.02&&u.y>-.02&&u.y<1.03,c=r.map((u,m)=>this.flt("v"+m,(u.visibility??1)*(a(u)?1:.1),n,1.2,0)),l={raw:r,W:o,vis:c,t:s,A:i},h=On(o[11],o[12]),d=Ti(On(o[12],o[11]));l.twist=Math.atan2(-d[2],d[0]),l.tilt=Math.asin(Ve(d[1],-1,1)),l.sx=(.5-(r[11].x+r[12].x)/2)*i,l.sy=.5-(r[11].y+r[12].y)/2,l.sw=Math.hypot((r[11].x-r[12].x)*i,r[11].y-r[12].y),l.legs=Math.min(c[25],c[26],c[27],c[28])>.55,this.st.pose=l}};function Lg(e){let t=h=>e[h]||0,n=(h,d,u)=>Ve((h-d)/(u-d),0,1),i=n(t("eyeBlinkRight"),.12,.62),s=n(t("eyeBlinkLeft"),.12,.62),r=n((t("mouthSmileLeft")+t("mouthSmileRight"))/2,.12,.75),o=n(t("jawOpen"),.03,.55),a=n(t("mouthPucker"),.25,.85),c=n(t("mouthFunnel"),.08,.55),l=n((t("mouthStretchLeft")+t("mouthStretchRight"))/2,.12,.6);return{blinkL:Math.abs(i-s)<.28?(i+s)/2:i,blinkR:Math.abs(i-s)<.28?(i+s)/2:s,smile:r,jaw:o,puck:a,fun:c,wide:l,browUp:n(t("browInnerUp"),.12,.7),browDn:n((t("browDownLeft")+t("browDownRight"))/2,.12,.7),wideEye:n((t("eyeWideLeft")+t("eyeWideRight"))/2,.12,.6),frown:n((t("mouthFrownLeft")+t("mouthFrownRight"))/2,.1,.5),gx:Ve((t("eyeLookInLeft")-t("eyeLookOutLeft")+(t("eyeLookOutRight")-t("eyeLookInRight")))/2,-1,1),gy:Ve((t("eyeLookUpLeft")+t("eyeLookUpRight")-(t("eyeLookDownLeft")+t("eyeLookDownRight")))/2,-1,1)}}var Ig=(e,t,n)=>Math.min(Math.max(e,t),n),$s={room:{n:"\u76F4\u64AD\u623F",w:{src:"room",box:[.2,.145,.815,.583],vp:[.5,.45]},t:{src:"room_v",box:[.2,.2,.8,.6],vp:[.5,.45]},tint:"linear-gradient(105deg,rgba(255,176,96,.20),rgba(70,60,230,.10) 45%,rgba(255,150,90,.14))",sh:.5,fg:1},loft:{n:"\u767D\u5929\u5DE5\u4F5C\u5BA4",w:{src:"loft",box:[.314,.076,.835,.609],vp:[.5,.45]},t:{src:"loft_v",box:[.2,.12,.8,.6],vp:[.5,.45]},tint:"linear-gradient(120deg,rgba(255,240,205,.30),rgba(255,255,255,0) 55%,rgba(120,120,220,.10))",sh:.34,fg:1},roof:{n:"\u5C4B\u9802\u8857\u982D",w:{src:"roof",box:[.246,-3,.778,.538],vp:[.5,.44]},t:{src:"roof_v",box:[.18,-3,.82,.56],vp:[.5,.45]},tint:"linear-gradient(180deg,rgba(255,120,150,.16),rgba(255,170,120,.12) 40%,rgba(60,60,210,.16))",sh:.46,fg:0},white:{n:"\u7D14\u767D",css:"#f4f3fb",sh:.18},green:{n:"\u7DA0\u5E55",css:"#00b140",sh:0}},gb=`precision highp float; varying vec2 v; uniform sampler2D t,o,tb,ob; uniform vec4 box,boxO; uniform vec2 vp,vpO; uniform vec3 cam; uniform vec2 at; uniform float sc,asp,ia,iaO,mixv,blur,px; 
vec3 one(sampler2D s,sampler2D sb,vec4 b,vec2 p0,float a){ vec2 q=(v-at)/sc; q.x*=asp/a; vec2 L=(b.xy-p0),R=(b.zw-p0); vec3 d=vec3(q,1.); vec3 c=vec3(cam.xy*vec2(1./a,1.),cam.z); float tt=(1.-c.z)/d.z; 
  if(d.x<-1e-5) tt=min(tt,(L.x-c.x)/d.x); if(d.x>1e-5) tt=min(tt,(R.x-c.x)/d.x); if(d.y<-1e-5) tt=min(tt,(L.y-c.y)/d.y); if(d.y>1e-5) tt=min(tt,(R.y-c.y)/d.y); vec3 h=c+d*tt; vec2 uv=clamp(p0+h.xy/max(h.z,.05),.002,.998); float far=smoothstep(.15,1.,h.z); return mix(texture2D(s,uv).rgb,texture2D(sb,uv).rgb,clamp(px*(.45+.75*far),0.,1.)); }
void main(){ vec3 a=one(t,tb,box,vp,ia); if(mixv<1.) a=mix(one(o,ob,boxO,vpO,iaO),a,mixv); gl_FragColor=vec4(a,1.); }`,Jc=class{constructor(t){this.base=t,this.c=document.getElementById("bgc"),this.fg=document.getElementById("fg"),this.tint=document.getElementById("tint"),this.g=this.c.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"low-power"}),this.tx={},this.k=null,this.m=1,this.cam=[0,0,0];let n=this.g;if(!n)return;let i=(o,a)=>{let c=n.createShader(o);return n.shaderSource(c,a),n.compileShader(c),n.getShaderParameter(c,n.COMPILE_STATUS)||console.error(n.getShaderInfoLog(c)),c},s=this.p=n.createProgram();n.attachShader(s,i(n.VERTEX_SHADER,"attribute vec2 a; varying vec2 v; void main(){ v=vec2(a.x*.5+.5,.5-a.y*.5); gl_Position=vec4(a,0.,1.); }")),n.attachShader(s,i(n.FRAGMENT_SHADER,gb)),n.linkProgram(s),n.useProgram(s),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let r=n.getAttribLocation(s,"a");n.enableVertexAttribArray(r),n.vertexAttribPointer(r,2,n.FLOAT,!1,0,0),this.u=o=>n.getUniformLocation(s,o)}one(t){return new Promise((n,i)=>{let s=new Image;s.onload=()=>{let r=this.g,o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGB,r.RGB,r.UNSIGNED_BYTE,s);for(let[a,c]of[[r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE],[r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE],[r.TEXTURE_MIN_FILTER,r.LINEAR],[r.TEXTURE_MAG_FILTER,r.LINEAR]])r.texParameteri(r.TEXTURE_2D,a,c);n({t:o,a:s.width/s.height})},s.onerror=()=>i(new Error("\u80CC\u666F\u8B80\u53D6\u5931\u6557")),s.src=this.base+t+".webp"})}async load(t){if(this.tx[t])return this.tx[t];let[n,i]=await Promise.all([this.one(t),this.one(t+"_b")]);return this.tx[t]={t:n.t,b:i.t,a:n.a}}variant(t){let n=$s[t];return n.css?null:innerWidth/innerHeight<1?n.t:n.w}async set(t){let n=$s[t];this.want=t;let i=this.variant(t);if(i){let s=await this.load(i.src);if(this.want!==t)return;this.prev=this.cur,this.cur={v:i,x:s},this.m=this.prev?0:1}else this.cur=null,this.m=1;this.k=t,this.c.hidden=!i,document.body.style.background=n.css||"#17163a",document.body.dataset.scene=t,this.fg.hidden=!n.fg,this.tint.style.background=n.tint||"none",this.dirty=9}draw(t,n,i,s){if(!this.cur||!this.g)return;let r=this.g,o=Math.min(devicePixelRatio,1.5)*(s>1.4?.6:.85),a=Math.round(innerWidth*o),c=Math.round(innerHeight*o);(this.c.width!==a||this.c.height!==c)&&(this.c.width=a,this.c.height=c);let l=this.variant(this.k);l&&l!==this.cur.v&&!this.sw&&(this.sw=1,this.set(this.k).finally(()=>this.sw=0)),this.m=Math.min(1,this.m+t*2.2);let{v:h,x:d}=this.cur,u=innerWidth/innerHeight,m=[.5,Ig(.315+.1*(s-1),0,.46)],g=Math.max((1-m[1])/(1-h.vp[1]),m[1]/h.vp[1],u/d.a*Math.max(.5/h.vp[0],.5/(1-h.vp[0])))*(1.03+.17*Math.sqrt(Math.max(s-1,0)));r.viewport(0,0,a,c);let p=this.u;r.useProgram(this.p);let f=(x,A,P)=>{r.activeTexture(r.TEXTURE0+A),r.bindTexture(r.TEXTURE_2D,P),r.uniform1i(p(x),A)},E=this.m<1&&this.prev?this.prev:this.cur;f("t",0,d.t),f("o",1,E.x.t),f("tb",2,d.b),f("ob",3,E.x.b),r.uniform4fv(p("box"),h.box),r.uniform2fv(p("vp"),h.vp),r.uniform4fv(p("boxO"),E.v.box),r.uniform2fv(p("vpO"),E.v.vp),r.uniform1f(p("ia"),d.a),r.uniform1f(p("iaO"),E.x.a),r.uniform3f(p("cam"),n*.075,i*.04,.02+.06*Math.min(Math.max(s-1,0),1.5)),r.uniform2fv(p("at"),m),r.uniform1f(p("sc"),g),r.uniform1f(p("asp"),u),r.uniform1f(p("mixv"),this.m),r.uniform1f(p("blur"),1),r.uniform1f(p("px"),.12+.8*Ig((s-1)/1.6,0,1)),r.drawArrays(r.TRIANGLES,0,3),this.fg.style.transform=`translate(${(-n*5.5).toFixed(2)}vmax,${(-i*3+(s-1)*3).toFixed(2)}vmax) scale(${(1.08+.12*(s-1)).toFixed(3)})`}};var ve=e=>document.getElementById(e),na=new URLSearchParams(location.search),jt=(e,t,n)=>Math.min(Math.max(e,t),n),Ci=(e,t,n)=>e+(t-e)*n,wn=(e,t,n)=>(n=jt((n-e)/(t-e),0,1),n*n*(3-2*n)),fi=e=>{ve("status").textContent=e||"",ve("status").hidden=!e},cd=class{constructor(t,n){this.x=t,this.v=0,this.hz=n}to(t,n,i=this.hz,s=1){let r=6.283*i,o=Math.max(1,Math.ceil(n*r*2)),a=n/o;for(let c=0;c<o;c++)this.v+=(r*r*(t-this.x)-2*s*r*this.v)*a,this.x+=this.v*a;return this.x}},Ug={},we=(e,t,n,i=2.2,s=1)=>(Ug[e]||(Ug[e]=new cd(t,i))).to(t,n,i,s),bs=(e,t)=>Math.sin(e*.73+t)*.5+Math.sin(e*1.31+t*2.1)*.3+Math.sin(e*2.17+t*.7)*.2,nr=new Mo({canvas:ve("view"),alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:na.has("shot")});nr.outputColorSpace=ii;nr.autoClear=!1;nr.setClearColor(0,0);var Gg=new Ja,Ks=new yo(0,1,0,1,-10,10),Wg=470,_b=[784,404],md="precision highp float; varying vec2 vU; uniform sampler2D map; uniform float op; ",el={},Es,Xg=new Dr,vb=e=>new Promise((t,n)=>Xg.load("parts/"+e+".webp?v5",i=>{i.colorSpace=Ke,i.premultiplyAlpha=!0,i.flipY=!1,i.generateMipmaps=!0,i.minFilter=rs,i.anisotropy=4,el[e]=i,t()},void 0,()=>n(new Error("\u5716\u5C64 "+e+" \u8B80\u53D6\u5931\u6557")))),qg={rot:{value:new O}};function gd(e,t,n,i,s,r){let o=new mi,a=[],c=[],l=[];for(let h=0;h<=r;h++)for(let d=0;d<=s;d++)a.push(e+n*d/s,t+i*h/r,0),c.push(d/s,h/r);for(let h=0;h<r;h++)for(let d=0;d<s;d++){let u=h*(s+1)+d;l.push(u,u+1,u+s+1,u+1,u+s+2,u+s+1)}return o.setAttribute("position",new _n(a,3)),o.setAttribute("uv",new _n(c,2)),o.setIndex(l),o}var xb=0,Qs={};function nl(e,t,n,i,s){let r=new ri({vertexShader:n,fragmentShader:i,uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,side:ti,blending:xh,blendSrc:$a,blendDst:Tr,blendSrcAlpha:$a,blendDstAlpha:Tr}),o=new zn(t,r);return o.frustumCulled=!1,o.renderOrder=xb++,Gg.add(o),Qs[e]=o}var Yg=md+"void main(){ gl_FragColor=texture2D(map,vU)*op; }",Yi,so={f:[],p:[],d:[]},_e={},yb="uniform vec4 pl; uniform vec3 sway; uniform float roll,HFs; uniform vec2 nk; varying vec2 vU; void main(){ vU=uv; vec2 d=uv-nk; d.x*=1.; float w=smoothstep(.015,.10,length(d*vec2(1.,1.15))); float a=roll*w; vec2 q=vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a)); float c=cos(pl.w),s=sin(pl.w); q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*HFs+pl.xy; gl_Position=projectionMatrix*viewMatrix*vec4(q,0.,1.); }",Mb=`precision highp float; varying vec2 vU; uniform sampler2D fA,fB,pA,pB,dA; uniform float t,op,pitch,smile,mo,mw,wide; uniform vec2 bl,gz; uniform vec4 bA,bB,s0,s1; uniform vec4 eA[2],eB[2],mA,mB; uniform vec3 lA,lB; uniform vec2 fc; uniform vec4 hs[3];
vec4 T(sampler2D m,vec2 p){ vec2 k=step(vec2(0.),p)*step(p,vec2(1.)); return texture2D(m,p)*k.x*k.y; }
float ell(vec2 p,vec4 e,float s){ vec2 d=(p-e.xy)/(e.zw*s); return dot(d,d); }
${_p}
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
  vec4 dd=texture2D(dA,q); vec2 fl=(dd.rg*255.-128.)/1700.; vec4 A=look(fA,pA,xA,xbA,q-t*fl,bA,eA[0],eA[1],mA,lA,iA[0],iA[1]); if(t>.004){ vec4 B=look(fB,pB,xB,xbB,q+(1.-t)*fl,bB,eB[0],eB[1],mB,lB,iB[0],iB[1]); A=mix(A,B,mix(t,smoothstep(mix(.36,.47,xc),mix(.64,.53,xc),t),xk)); } gl_FragColor=A*op; }`,sd=(e,t,n)=>new Promise((i,s)=>Xg.load(ld+e,r=>{r.colorSpace=Ke,r.premultiplyAlpha=!n,r.flipY=!1,r.generateMipmaps=!!t,r.minFilter=t?rs:en,i(r)},void 0,()=>s(new Error("\u982D\u90E8 "+e+" \u8B80\u53D6\u5931\u6557")))),ld=na.get("hd")?na.get("hd")+"/":"head/";async function bb(){Yi=await(await fetch(ld+"m.json?v15")).json();let e=Yi.n,t=e>>1,n=[...Array(e).keys()].sort((r,o)=>Math.abs(r-t)-Math.abs(o-t)),i=0,s=async()=>{for(;i<n.length;){let r=n[i++],o=String(r).padStart(2,"0");[so.f[r],so.p[r],so.d[r]]=await Promise.all([sd("f"+o+".webp?v15",1),sd("p"+o+".webp?v15",0),sd("d"+o+".png?v15",0,1)])}};await Promise.all([s(),s(),s(),s(),yp(ld+"x/")])}var js=()=>({value:new ie}),rd=()=>({value:new O}),od=()=>({value:new Jt}),En=e=>({value:e||0});function Sb(){return Object.assign(_e,{fA:En(null),fB:En(null),pA:En(null),pB:En(null),dA:En(null),t:En(),op:En(1),pitch:En(),smile:En(),mo:En(),mw:En(1),wide:En(),bl:od(),gz:od(),bA:js(),bB:js(),s0:js(),s1:js(),eA:{value:[new ie,new ie]},eB:{value:[new ie,new ie]},mA:js(),mB:js(),lA:rd(),lB:rd(),fc:od(),hs:{value:[0,1,2].map(()=>new ie)},...vp(),pl:js(),sway:rd(),roll:En(),HFs:En(Wg),nk:{value:new Jt(...Yi.neck)}}),nl("head",gd(0,0,1,1,36,36),yb,Mb,_e)}function Zg(e){let t=Yi.yaw,n=jt(e*57.2958,t[0],t[Yi.n-1]),i=0;for(;i<Yi.n-2&&t[i+1]<=n;)i++;let s=(n-t[i])/(t[i+1]-t[i]),r=(a,c)=>{_e["f"+c].value=so.f[a],_e["p"+c].value=so.p[a],_e["b"+c].value.set(...Yi.box[a]);let l=Yi.pts[a],h=_e["e"+c].value;Ep(_e,c,l),["eL","eR"].forEach((d,u)=>l[d]?h[u].set(...l[d].slice(0,4)):h[u].set(0,0,0,0)),_e["m"+c].value.set(...l.m.slice(0,4)),_e["l"+c].value.set(l.eL?l.eL[4]:l.eR[4],l.eR?l.eR[4]:l.eL[4],l.m[4])};r(i,"A"),r(i+1,"B"),_e.dA.value=so.d[i],_e.t.value=s,Mp(_e,i,i+1);let o=Yi.pts[i];_e.fc.value.set(.5+(o.m[0]-.5)*.35,.44)}var ws={b0:{value:new ie},b1:{value:new ie}},Eb=`uniform vec4 b0,b1; vec2 bodyP(vec2 p){ float leg=1.-smoothstep(860.,2230.,p.y); vec2 q=p; float up=1.-smoothstep(700.,1010.,p.y);
  float hipw=clamp(leg,0.,1.); float e=(p.x-784.)/270.; float z=150.*sqrt(max(0.,1.-e*e)); 
  q.x=784.+(q.x-784.)*mix(1.,cos(b0.w),up)+z*sin(b0.w)*up*.55; q.x+=(q.x-784.)*b1.x*.010*(1.-smoothstep(640.,860.,p.y))*smoothstep(420.,560.,p.y); q.y-=b1.x*3.2*up;
  float a=b0.z*up+b1.y*(1.-smoothstep(420.,900.,p.y)); vec2 c=vec2(784.,900.); vec2 d=q-c; q=c+vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a));
  q.x+=b0.x*hipw; q.y+=b0.y*hipw; float knee=exp(-pow((p.y-1560.)/330.,2.)); q.x+=(p.x>784.?1.:-1.)*b0.y*.35*knee; return q; }`;function Dg(e,t,n,i="",s={}){let r=Es.parts[t];return nl(e,gd(...r.slice(0,4),...n),Eb+`uniform vec4 sp; varying vec2 vU; void main(){ vU=uv; vec2 p=position.xy; vec2 o=vec2(0.); ${i} vec2 q=bodyP(p)+o; gl_Position=projectionMatrix*viewMatrix*vec4(q,0.,1.); }`,Yg,{map:{value:el[t]},op:{value:1},sp:{value:new ie},...ws,...s})}function Ng(e,t){let{b0:n,b1:i}={b0:ws.b0.value,b1:ws.b1.value},s=(_,g,p)=>wn(_,g,p),r=1-s(860,2230,t),o=1-s(700,1010,t),a=(e-784)/270,c=150*Math.sqrt(Math.max(0,1-a*a)),l=784+(e-784)*Ci(1,Math.cos(n.w),o)+c*Math.sin(n.w)*o*.55,h=t;l+=(l-784)*i.x*.01*(1-s(640,860,t))*s(420,560,t),h-=i.x*3.2*o;let d=n.z*o+i.y*(1-s(420,900,t)),u=l-784,m=h-900;return l=784+u*Math.cos(d)-m*Math.sin(d),h=900+u*Math.sin(d)+m*Math.cos(d),[l+n.x*r,h+n.y*r,d]}function wb(e,t,n){let i=Es.parts[t];return nl(e,gd(...i.slice(0,4),1,1),"uniform mat3 M; varying vec2 vU; void main(){ vU=uv; vec3 q=M*vec3(position.xy,1.); gl_Position=projectionMatrix*viewMatrix*vec4(q.xy,0.,1.); }",n||Yg,{map:{value:el[t]},op:{value:1},M:{value:new zt}})}var hd=.57,no=54,di=9;function $c(e,t,n){let i=new mi,s=Es.arms[t],r=[],o=[],a=[],c=s.L+s.m0+s.m1;for(let l=0;l<=no;l++)for(let h=0;h<di;h++)r.push(h/(di-1),l/no),a.push(l/no*c-s.m0);for(let l=0;l<no;l++)for(let h=0;h<di-1;h++){let d=l*di+h;o.push(d,d+1,d+di,d+1,d+di+1,d+di)}return i.setAttribute("position",new gn(new Float32Array((no+1)*di*3),3)),i.setAttribute("uv",new _n(r,2)),i.setAttribute("len",new _n(a,1)),i.setIndex(o),nl(e,i,"attribute float len; varying vec2 vU; varying float vL; void main(){ vU=uv; vL=len; gl_Position=projectionMatrix*viewMatrix*vec4(position.xy,0.,1.); }",md+`varying float vL; uniform float s0; void main(){ float w=smoothstep(s0,s0+${t==="armB"?"5.":"70."},vL); vec2 dx=dFdx(vU)*.33,dy=dFdy(vU)*.33; gl_FragColor=(texture2D(map,vU+dx+dy)+texture2D(map,vU-dx+dy)+texture2D(map,vU+dx-dy)+texture2D(map,vU-dx-dy))*.25*op*${n?"w":"(w<1.?1.:0.)"}; }`,{map:{value:el[t]},op:{value:1},s0:{value:s.L*(t==="armB"?.34:.3)}})}function Ab(e,t,n,i,s,r,o,a,c,l,h,d,u){let m=t.L,_=m*hd,g=no,p=m+t.m0+t.m1,f=t.R,E=L=>r+(o-r)*wn(_-f,_+f,L)+(a-o)*wn(m-70,m+14,L),x=[],A=[],P=[],R=0,w=0,Y=4,M=[[0,0]];for(let L=0;L<m+20;L+=Y){let k=L<_?c:l,G=E(L+Y/2);R+=Math.cos(G)*Y*k,w+=Math.sin(G)*Y*k,M.push([R,w])}let S=L=>{let k=jt(L/Y,0,M.length-1.001),G=Math.floor(k),X=k-G;return[Ci(M[G][0],M[G+1][0],X),Ci(M[G][1],M[G+1][1],X)]},[U,Z]=S(m),H=h-U,C=d-Z;for(let L=0;L<=g;L++){let k=L/g*p-t.m0,G;if(k<0)G=[Math.cos(r)*k,Math.sin(r)*k];else{G=S(Math.min(k,m+18));let z=wn(0,m,k);G=[G[0]+H*z,G[1]+C*z]}let X=E(k),W=Math.sin(X),K=-Math.cos(X),$=(E(k+10)-E(k-10))/20/(k<_?c:l),ot=Ci(1,u/t.endw,wn(m-95,m-4,k));for(let z=0;z<di;z++){let q=(z/(di-1)*2-1)*t.hw*ot,et=Math.abs($)>1e-5?.82/Math.abs($):1e9;if(q*$>0||et>1e8,-q*$<0,q*$<0){let Rt=Math.abs(q);Rt>et*.5&&(q=Math.sign(q)*(et*.5+et*.5*(1-Math.exp(-(Rt-et*.5)/(et*.5)))))}let ht=i+G[0]+W*q,wt=s+G[1]+K*q;for(let Rt of e)Rt.geometry.attributes.position.setXYZ(L*di+z,784+n*ht,wt,0)}}for(let L of e)L.geometry.attributes.position.needsUpdate=!0}var Fg={},Jg={value:0},Kc=[],jc=[],io=0,_d=e=>{io=e,Jg.value=e?1:0;for(let n of Kc)n.visible=!e;for(let n of jc)n.visible=!!e;let t=ve("fit");t&&(t.textContent=e?"\u63DB\u6F51\u6F06\u8857\u982D":"\u63DB\u590F\u65E5\u7D04\u6703")};function Tb(){_e.bk=null;for(let e of"LR")Kc.push($c("a1b"+e,"armA",0)),jc.push($c("a3b"+e,"armB",0));Kc.push(Dg("body","bodyA",[30,60])),jc.push(Dg("body3","bodyB",[30,60])),Sb();for(let e of"LR"){Kc.push($c("a1f"+e,"armA",1)),jc.push($c("a3f"+e,"armB",1));for(let t of $g)(Fg[t+e]=wb("h_"+t+e,"h_"+t,md+"uniform float cuff; void main(){ vec4 c=texture2D(map,vU); vec3 k=c.rgb/max(c.a,.01); float b=smoothstep(.10,.30,k.b-max(k.r,k.g*.9))*cuff; float l=dot(k,vec3(.25,.45,.3)); vec3 t=mix(vec3(.80,.36,.42),vec3(1.,.74,.74),smoothstep(.12,.42,l)); gl_FragColor=vec4(mix(k,t,b)*c.a,c.a)*op; }")).visible=!1,Fg[t+e].material.uniforms.cuff=Jg}_d(na.get("fit")==="2"?1:0)}var $g=["open","wave","v","fist","heart","thumb","point","rest"],vd=(e,t,n,i,s,r)=>new zt().set(e,t,n,i,s,r,0,0,1),ad=(e,t)=>vd(1,0,e,0,1,t),Rb=e=>vd(Math.cos(e),-Math.sin(e),0,Math.sin(e),Math.cos(e),0),Og=(e,t)=>vd(e,0,0,0,t,0),Bg=(...e)=>e.reduce((t,n)=>t.clone().multiply(n)),Qo={h:"rest",th:1.4,k:1,fx:.14,fy:.985,a:.03},ea={idle:{},wave:{n:"\u63EE\u624B",L:{h:"wave",th:1.34,k:.95,fx:.25,fy:-.93,a:.05,wv:1},smile:.7,roll:.05,t:3.8},v:{n:"\u6BD4\u8036",L:{h:"v",th:1.42,k:.94,fx:-.06,fy:-.94,a:-.06},smile:.9,roll:-.07,wink:"L",t:3.6,hip:-5},heart:{n:"\u624B\u6307\u611B\u5FC3",L:{h:"heart",th:1.42,k:.94,fx:-.14,fy:-.9,a:-.05},smile:.85,roll:-.06,t:3.6,hip:4},both:{n:"\u96D9\u624B\u611B\u5FC3",L:{h:"heart",th:1.4,k:.94,fx:-.1,fy:-.9,a:.03},R:1,smile:1,roll:.04,t:3.6},cheer:{n:"\u52A0\u6CB9",L:{h:"fist",th:1.38,k:.94,fx:.02,fy:-.86,a:.03,pump:1},R:1,smile:.8,jaw:.4,t:3.4},thumb:{n:"\u8B9A",L:{h:"thumb",th:1.42,k:.94,fx:-.1,fy:-.74,a:-.06},smile:.7,wink:"R",roll:.05,t:3.4},point:{n:"\u6CE8\u610F",L:{h:"point",th:1.4,k:.94,fx:.05,fy:-.92,a:-.04},brow:.5,roll:.04,t:3.4},side:{n:"\u770B\u53F3\u908A",yaw:.74,roll:-.03,smile:.3,t:2.8},prof:{n:"\u5074\u81C9",yaw:1.33,smile:.2,t:3.2},sideL:{n:"\u770B\u5DE6\u908A",yaw:-.74,roll:.03,smile:.3,t:2.8},profL:{n:"\u5DE6\u5074\u81C9",yaw:-1.33,smile:.2,t:3.2},hair:{n:"\u64A5\u982D\u9AEE",L:{h:"open",th:1.02,k:.92,fx:-.24,fy:-.95,a:-.26},roll:.08,yaw:-.2,smile:.2,t:3.8,hip:5}},kg=["side","wave","sideL","prof","heart","side","v","sideL","point","prof","both","side","thumb"],Le={mode:"auto",pose:"idle",t0:0,i:0,hold:!1},ia={t:0},sa=(e,t)=>{Le.pose=e,Le.t0=ia.t,Le.hold=!!t},Ss=new Zc(new URL("../vendor/mediapipe/",location.href).href),Ri=null,zg=1.4,Cb=()=>{let e=ia.t-zg;return e>.32&&(zg=ia.t+1.7+Math.random()*3.2*(Math.random()<.18?.07:1)),e<0?0:e<.08?e/.08:e<.12?1:jt(1-(e-.12)/.18,0,1)},Pb={L:{h:"rest"},R:{h:"rest"}},Vg={L:["rest",0],R:["rest",0]};function Lb(e){let t=e.flex.map((r,o)=>o?jt(r.c[0],0,2)+r.c[1]+r.c[2]:0),n=r=>t[r]<1.35,i=r=>t[r]>2,s=e.flex[0];return n(1)&&n(2)&&i(3)&&i(4)?"v":n(1)&&i(2)&&i(3)?"point":i(2)&&i(3)&&i(4)&&t[1]>1.2&&t[1]<2.6&&s.c[0]>.25?"heart":i(1)&&i(2)&&i(3)&&i(4)?s.c[1]<.35&&s.sp>-.15?"thumb":"fist":n(1)&&n(2)&&n(3)&&n(4)&&t[1]+t[2]+t[3]+t[4]<2?"wave":"open"}var ta={},Hg={};function Ib(e,t,n,i,s,r,o){let a=Hg[e]||(Hg[e]={th:1.2,k:1});{let x=Math.hypot(t,n),A=(i+s)*.985;x>A&&(t*=A/x,n*=A/x)}let c=Ci(1.2,jt(1.3+Math.min(n,0)*.0035,-.5,1.34),r),l=Ci(1,.86,r),h=1e9,d=a.th,u=a.k;for(let x=0;x<=50;x++){let A=-.95+x*.05;for(let P=0;P<=8;P++){let R=.64+P*.045,w=Math.cos(A)*i*R,Y=Math.sin(A)*i*R,M=Math.hypot(t-w,n-Y)/s,S=Math.max(0,M-1),U=Math.max(0,Ci(.9,.7,r)-M),Z=Math.abs(Math.atan2(Math.sin(Math.atan2(n-Y,t-w)-A),Math.cos(Math.atan2(n-Y,t-w)-A))),H=S*S*90+U*U*30+(A-c)**2*.7+(l-R)**2*1.6+Math.max(0,Z-2.45)**2*6+(A-a.th)**2*.2;H<h&&(h=H,d=A,u=R)}}let m=1-Math.exp(-o*13);a.th+=(d-a.th)*m,a.k+=(u-a.k)*m;let _=i*a.k,g=Math.cos(a.th)*_,p=Math.sin(a.th)*_,f=Math.hypot(t-g,n-p)||1,E=jt(f,s*.55,s*1.06);return{up:a.th,a1:_,ex:g,ey:p,wx:g+(t-g)/f*E,wy:p+(n-p)/f*E}}function Ub(e){let t=ia.t,n=Le.mode==="cam"&&Ss.st.t&&performance.now()-Ss.st.t<900,i=n?Ss.st.face:null,s=ea[Le.pose]||{},r=t-Le.t0;!Le.hold&&Le.pose!=="idle"&&r>(s.t||3)&&(sa("idle"),s={}),Le.mode==="auto"&&Le.pose==="idle"&&r>4.8&&(sa(kg[Le.i]),Le.i=(Le.i+1)%kg.length,s=ea[Le.pose]);let o=n?{}:s,a=(o.yaw||0)+bs(t*.6,1)*.16,c=bs(t*.5,4)*.07,l=(o.roll||0)+bs(t*.5,7)*.045,h=bs(t*.55,2)*7+(o.hip||0),d=null,u=0;if(i){Ri||(Ri={pitch:i.pitch,x:i.x,y:i.y}),Ri.pitch+=(i.pitch-Ri.pitch)*e*.02;{let H=i.yaw,C=Math.abs(H);a=Math.sign(H)*jt(C*1.05+Math.max(0,C-.38)*1.1,0,1.36)}c=jt(-(i.pitch-Ri.pitch)*1.05,-.42,.42)*-1,l=jt(-i.roll,-.42,.42),d=Lg(i.B),h=jt((i.x-Ri.x)*170,-60,60),u=jt(-(i.y-Ri.y)*120,-10,42)}let m=i?5:1.15;a=we("y",a,e,m),c=we("p",c,e,m),l=we("r",l,e,m),h=we("hx",h,e,2.2),u=we("dy",u,e,2.2);let _=we("by",jt(a*.5,-.34,.34),e,1.6),g=Math.sin(t*1.5)*.5+.5;ws.b0.value.set(h,Math.abs(h)*.1+Math.max(u,0)+2,we("ba",h*8e-4+l*.1,e,1.8),_),ws.b1.value.set(g,l*.1,0,0);let[p,f,E]=Ng(..._b),x=l*.92;qg.rot.value.set(a,c,0),Zg(a),_e.pitch.value=-c,_e.roll.value=x,_e.pl.value.set(p,f,0,E*.8);let A=p/Wg+a*.16+l*.42,P=(Math.max(0,bs(t*.45,11))*16+Math.sin(t*2.6)*2)/900,R=-x*.16;for(let H=0;H<3;H++){let C=we("f"+H,A,e,1.45-.12*H,.32)-A,L=we("g"+H,A,e,.95-.06*H,.26)-A,k=P*(.8+.35*Math.sin(t*1.7+H));_e.hs.value[H].set(jt(C*.36,-.034,.034)+R*.5-k*.5,jt(L*.36,-.046,.046)+R*.55-k*.8,0,0)}{let H=ws.b0.value.x;for(let C of"LR")if(Qs["strap"+C]){let L=we("st"+C,H*6+bs(t*.7,C==="L"?1:4)*24,e,.8,.18)-H*6;Qs["strap"+C].material.uniforms.sp.value.set(jt(-L*.35,-60,60)-P*400,jt(-L*.2,-40,40)-P*500,0,0)}}let w=d;if(!w){let H=Cb(),C=o.wink&&r>.7&&r<2.3;w={blinkL:C&&o.wink==="L"?1:H,blinkR:C&&o.wink==="R"?1:H,smile:o.smile??.18,jaw:o.jaw?o.jaw*(.5+.5*Math.sin(r*7)):0,puck:0,fun:0,wide:0,browUp:o.brow||(o.smile>.6?.4:0),browDn:0,wideEye:0,frown:0,gx:Math.round(bs(t*.45,9)*1.6)*.22,gy:0}}w=bp(_e,w,Le.ex,we,e,t,a,!!d);let Y=we("smi",w.smile,e,4),M=we("gx",jt(w.gx+a*.25,-1,1),e,6),S=we("gy",jt(w.gy,-1,1),e,6),U=we("jaw",w.jaw,e,9),Z=(H,C)=>jt(we("o"+H,C,e,14),0,1);_e.bl.value.set(Z("L",w.blinkR),Z("R",w.blinkL)),_e.gz.value.set(-M*.011,S*.007),_e.smile.value=Y*(1-jt(U*3,0,1)*.6)-w.frown*.5,_e.mo.value=jt(wn(.03,.62,U),0,1),_e.mw.value=we("mw",1+w.wide*.18+Y*.1-w.puck*.32-w.fun*.2,e,9);for(let H of"LR"){let C=H==="R",L=C?1:-1,k=Es.arms[io?"armB":"armA"],G=io?172:166,X=io?474:470,W=k.L*hd,K=k.L*(1-hd),$=Qo;o.L&&(H==="L"||o.R)&&($=o.L);let ot=$.th,z=$.k,q=$.fx,et=$.fy,pt=$.a,ht=$.h,wt=1,Rt=Ng(784+L*G,X),At=(Rt[0]-784)*L,Xt=Rt[1];if($===Qo&&(ot+=bs(t*.45,C?3:5)*.012),$.wv){let xt=Math.sin((r-.9)*7.2)*wn(.8,1.2,r)*(1-wn(2.5,3.1,r));pt+=xt*.17,q+=xt*.035}if($.pump&&(et+=Math.sin(r*6.5)*.035*wn(.8,1.2,r)),n){let xt=Ss.st.hands[C?"L":"R"];if($=Qo,{th:ot,k:z,fx:q,fy:et}=Qo,pt=Qo.a,ht="rest",xt&&i){wt=3;let re=560*i.z/40,Ae=(ir,oo)=>oo*Math.tanh(ir/oo),te=p+Ae((xt.img[0]-i.x)*re,600),Ie=f-60-Ae((xt.img[1]-i.y)*re,760)+70,Oe=Ib(H,Math.max((te-(784+L*G))*L,-170),Ie-X,W,K,wn(430,230,Ie-X),e);ot=Oe.up,z=Oe.a1/W,q=(Oe.wx-Oe.ex)/K,et=(Oe.wy-Oe.ey)/K;let As=Lb(xt),Pi=Vg[H];As===Pi[0]?Pi[1]=0:(Pi[1]+=e)>.1&&(Pi[0]=As,Pi[1]=0),ht=Pi[0]==="rest"?"open":Pi[0],pt=Math.atan2(xt.u[0]*L,xt.u[1]),xt.u[1]<-.35&&(ht="rest",pt=Math.atan2(-xt.u[0]*L,-xt.u[1]))}else Vg[H][0]="rest"}let D=Math.hypot(q,et);D>1&&(q/=D,et/=D);let He=Math.sqrt(Math.max(0,1-q*q-et*et)),St=ta[H]||(ta[H]=[q,et,He]),Ut=Math.acos(jt(St[0]*q+St[1]*et+St[2]*He,-1,1)),mt=wn(.6,2.2,Ut)*2,le=[we("fx"+H,q*(1-mt*.35),e,wt),we("fy"+H,et,e,wt),we("fz"+H,He+mt,e,wt)],Bt=Math.hypot(...le)||1;ta[H]=le.map(xt=>xt/Bt);let b=we("th"+H,ot-mt*.05,e,wt*1.25),v=we("uk"+H,z,e,wt*1.25),N=ta[H][0],Q=ta[H][1],j=Math.hypot(N,Q)||.001,tt=Math.sqrt(j*j*.96+.04);N*=tt/j,Q*=tt/j;let _t=Math.cos(b)*W*v,at=Math.sin(b)*W*v,ut=_t+N*K,Tt=at+Q*K,Dt=Math.atan2(Q,N),J=Pb[H],Qt=Q>.12,Lt=ht;ht!=="rest"&&Qt&&et<.12&&(Lt="rest"),ht==="rest"&&!Qt&&J.h!=="rest"&&(Lt=J.h),Lt!==J.h&&(J.o=J.h,J.f=0),J.f=Math.min(1,(J.f??1)+e/.11),J.h=Lt;let Nt=Es.parts["h_"+Lt],Mt=Lt==="rest",dt=xt=>{for(;xt>Math.PI;)xt-=2*Math.PI;for(;xt<-Math.PI;)xt+=2*Math.PI;return xt},Ft=1-wn(.34,.8,tt),Zt=xt=>{let re=xt?Math.PI/2:-Math.PI/2;return Dt+dt(re-Dt)*Ft},de=Zt(Mt),Vt=Mt?de-Math.PI/2:de+Math.PI/2,nt=Lt===ht,T=we("wo"+H,nt?jt(dt(pt-Vt),-.34,.34)*wn(.55,.9,tt):0,e,wt*2.6),rt=Dt+T*.8,st=.57,Ct=st*Ci(.6,1,wn(.22,.88,tt)),Et=io?"a3":"a1";Ab([Qs[Et+"b"+H],Qs[Et+"f"+H]],k,L,At,Xt,b,Dt,rt,v,tt,ut,Tt,87*st);let se=Bg(ad(784,0),Og(L,1));for(let xt of $g){let re=Qs["h_"+xt+H],Ae=xt===Lt,te=J.f<1&&xt===J.o;if(re.visible=Ae||te,!re.visible)continue;let Ie=xt==="rest",Oe=Es.parts["h_"+xt],As=(Ie?Zt(1)-Math.PI/2:Zt(0)+Math.PI/2)+T;re.material.uniforms.op.value=Ae?1:1-J.f,re.material.uniforms.M.value.copy(Bg(se,ad(At+ut,Xt+Tt),Rb(As),Og(Ie?st:-st,Ct*(Ae?Ci(.86,1,J.f):1)),ad(-Oe[4],-Oe[5])))}}}var Db={full:[784,1300,3020],half:[784,640,1330],face:[784,275,640]},ud="full",ui=[784,1300,3020],ro=1,er=[0,0];function dd(e,t){ud=e,ro=1,er=[0,0],t&&(ui=tl()),document.querySelectorAll("[data-view]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.view===e))}function tl(){let[e,t,n]=Db[ud],i=innerWidth/innerHeight,s={full:1150,half:1e3,face:560}[ud];return[e+er[0],t+er[1],Math.max(n,s/i)*ro]}function Kg(e){let t=tl(),n=1-Math.exp(-e*8);ui=ui.map((c,l)=>Ci(c,t[l],n));let i=ui[2],s=i*innerWidth/innerHeight;Ks.left=-s/2,Ks.right=s/2,Ks.top=-i/2,Ks.bottom=i/2,Ks.position.set(ui[0],ui[1],5),Ks.updateProjectionMatrix(),nr.clear(),nr.render(Gg,Ks);let r=Math.max(1,tl.full()/i);yd.draw(e,jt(-(ui[0]-784)/500,-1,1)*-1,jt((ui[1]-1370)/1100*.35,-1,1),Math.min(r,4.4));let o=ve("gsh"),a=(2262-(ui[1]-i/2))/i;o.style.cssText=`left:${50+(784+ws.b0.value.x*.35-ui[0])/s*100}%;top:${a*100}%;width:${760/s*100}%;opacity:${$s[n1].sh}`}tl.full=()=>Math.max(3020,1150/(innerWidth/innerHeight));function jg(){nr.setPixelRatio(Math.min(devicePixelRatio,2)),nr.setSize(innerWidth,innerHeight,!1)}function fd(e){e=jt(e,.001,.06),ia.t+=e,Le.mode==="cam"&&Ss.step(performance.now()),Ub(e)}var pd=0,Qg=!0;function t1(e){if(!Qg)return;requestAnimationFrame(t1);let t=(e-pd)/1e3;pd=e,fd(t),Kg(jt(t,0,.06))}var tr=new Map,Qc=0;ve("view").addEventListener("pointerdown",e=>{tr.set(e.pointerId,[e.clientX,e.clientY]),ve("view").setPointerCapture(e.pointerId)});var e1=e=>{tr.delete(e.pointerId),Qc=0};ve("view").addEventListener("pointerup",e1);ve("view").addEventListener("pointercancel",e1);ve("view").addEventListener("pointermove",e=>{let t=tr.get(e.pointerId);if(!t)return;let n=ui[2]/innerHeight;if(tr.size===1&&(er[0]=jt(er[0]-(e.clientX-t[0])*n,-600,600),er[1]=jt(er[1]-(e.clientY-t[1])*n,-1100,1100)),tr.set(e.pointerId,[e.clientX,e.clientY]),tr.size===2){let[i,s]=[...tr.values()],r=Math.hypot(i[0]-s[0],i[1]-s[1]);Qc&&(ro=jt(ro*Qc/r,.25,1.6)),Qc=r}});ve("view").addEventListener("wheel",e=>{e.preventDefault(),ro=jt(ro*Math.exp(e.deltaY*.0012),.25,1.6)},{passive:!1});var xd=async e=>{if(Le.mode==="cam"&&e!=="cam"&&Ss.stop(),Le.mode=e,document.body.dataset.mode=e,document.querySelectorAll("[data-mode-btn]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.modeBtn===e)),ve("cam").hidden=e!=="cam",sa("idle"),Ri=null,fi(""),e==="cam")try{await Ss.start(ve("cam"),fi),Ri=null,fi("\u8ACB\u6B63\u5C0D\u93E1\u982D\u5750\u597D\uFF0C\u8209\u624B\u4E5F\u6293\u5F97\u5230"),setTimeout(()=>fi(""),3500)}catch(t){let n=t.name==="NotAllowedError";await xd("auto"),fi(n?"\u651D\u5F71\u6A5F\u88AB\u64CB\u4F4F\u4E86\uFF1A\u9EDE\u7DB2\u5740\u5217\u5DE6\u908A\u7684\u9396\u982D \u2192 \u6B0A\u9650 \u2192 \u651D\u5F71\u6A5F\u6539\u6210\u5141\u8A31\uFF0C\u518D\u6309\u4E00\u6B21":t.name==="NotFoundError"?"\u627E\u4E0D\u5230\u651D\u5F71\u6A5F":"\u958B\u4E0D\u8D77\u4F86\uFF1A"+t.message)}};document.querySelectorAll("[data-mode-btn]").forEach(e=>e.onclick=()=>xd(e.dataset.modeBtn));document.querySelectorAll("[data-view]").forEach(e=>e.onclick=()=>dd(e.dataset.view));for(let e in ea)if(ea[e].n){let t=document.createElement("button");t.textContent=ea[e].n,t.onclick=()=>{Le.mode!=="pose"&&xd("pose"),sa(e,!0),document.querySelectorAll("#poses button").forEach(n=>n.setAttribute("aria-pressed",n===t))},ve("poses").append(t)}var yd=new Jc("../bg/"),n1="room",Nb=Object.keys($s),i1=async e=>{$s[e]||(e="room"),n1=e,await yd.set(e),document.querySelectorAll("[data-scene-btn]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.sceneBtn===e))};for(let e of Nb){let t=document.createElement("button");t.textContent=$s[e].n,t.dataset.sceneBtn=e,t.onclick=()=>i1(e).catch(n=>fi(n.message)),ve("scenes").append(t)}ve("bgb").onclick=()=>{let e=document.body.classList.toggle("scenes");ve("bgb").setAttribute("aria-pressed",e)};ve("fit")&&(ve("fit").onclick=()=>_d(io?0:1));Sp(ve("exps"),()=>Le.ex||"none",e=>Le.ex=e);ve("exb").onclick=()=>{let e=document.body.classList.toggle("exps");ve("exb").setAttribute("aria-pressed",e)};ve("recal").onclick=()=>{Ri=null,fi("\u5DF2\u91CD\u65B0\u6821\u6B63\u6B63\u9762"),setTimeout(()=>fi(""),1500)};ve("hide").onclick=()=>document.body.classList.add("clean");ve("show").onclick=()=>document.body.classList.remove("clean");addEventListener("resize",jg);(async()=>{try{fi("\u8F09\u5165\u5716\u5C64\u2026"),Es=await(await fetch("parts/meta.json?v5")).json();let e=await Promise.all([bb(),...Object.keys(Es.parts).filter(t=>/^(h_|strap|body)/.test(t)).concat(["armA","armB"]).map(vb)]);Tb(),await i1(na.get("bg")||"room"),jg(),dd("full",!0);for(let t=0;t<40;t++)fd(1/30);fi(""),document.body.classList.add("ready"),window.__s={HU:_e,setHead:Zg,tick:fd,draw:Kg,setView:dd,st:Le,play:t=>sa(t,!0),U:qg,MESH:Qs,tr:Ss,BU:ws,setFit:_d,bg:yd},requestAnimationFrame(t=>{pd=t,t1(t)})}catch(e){fi("\u8F09\u5165\u5931\u6557\uFF1A"+e.message)}})();window.__stop=()=>Qg=!1;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
