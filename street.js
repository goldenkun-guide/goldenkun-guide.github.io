"use strict";
// 照真实地图、真实屋位建的黄金街。光线在 Blender 里用光线追踪算好，分成天光和灯光两层，这里按东京时间混合。
window.Street = (() => {
let T, R, S, cam, canvas, O, lite = false, swayOn = false, swT = 0, swSlow = 0, ox = 0, C = null, dirty = true, vis = true, calm = false, low = false, mob = false, lost = false, hour = null, E = { el: 30, jst: 12, night: 0 }, last = 0, hold = 0, off = 0, cur = "", tween = null, route = null, lastNear = "", U, sky, fade = 0, ready = false;
const p = { x: 0, y: 0, a: 0, t: 0 }, q = { x: 0, y: 0, a: 0, t: 0 }, EYE = 1.56, chunks = {}, tex = {}, wait = [];
const V3 = (x, y, z) => new T.Vector3(x, z, -y), cl = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), file = f => fetch(O.base + (O.ver ? O.ver(f) : f)).then(r => { if (!r.ok) throw f; return r; });

// ---------- 着色 ----------
const NOISE = `float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const VS = `precision highp float;precision highp int;uniform mat4 viewMatrix,projectionMatrix,sm;uniform vec3 mn;uniform float ex;in vec4 ps;in vec4 nm;in vec2 tu;in vec2 lu;in vec4 tc;out vec3 vP,vN,vT;out vec2 vU,vL,vC;out float vE,vB;out vec4 vS;
void main(){float qc=floor(nm.w*127.+.5);vC=vec2(qc==1.||qc==2.?1.:0.,qc>=2.?1.:0.);vB=floor(tc.w*255.+.5);vec3 a=mn+ps.xyz*ex;vP=vec3(a.x,a.z,-a.y);vN=vec3(nm.x,nm.z,-nm.y);vU=tu*(32767./2048.);vL=vec2(lu.x,lu.y);vT=pow(tc.rgb,vec3(2.2))*2.;vE=ps.w*(65535./4096.);vS=sm*vec4(vP+normalize(vN)*.035,1.);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
const FS = `precision highp float;precision highp int;precision highp sampler2DShadow;
#define LK 66.
uniform vec3 cameraPosition,skyC,sunC,sunD,fogC,avg;uniform float night,rough,metal,hasM,kind,time,shOn,probeN,relief,fr;uniform sampler2D map,mr,lsky,llamp,probe,lsun;uniform sampler2DShadow shm;uniform vec2 shS;in vec3 vP,vN,vT;in vec2 vU,vL,vC;in float vE,vB;in vec4 vS;out vec4 o;
${NOISE}
vec3 env(vec3 d,float r){vec2 u=vec2(atan(d.z,d.x)/6.2831853+.5,acos(clamp(d.y,-1.,1.))/3.14159265);float l=r*6.;vec3 a=textureLod(probe,vec2(u.x,u.y*.5),l).rgb,b=textureLod(probe,vec2(u.x,.5+u.y*.5),l).rgb;return a*a*1.6*skyC+pow(b,vec3(2.6))*14.*night;}
float shade(){if(shOn<.5)return 1.;vec3 s=vS.xyz/vS.w*.5+.5;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 1.;float a=0.,g=fract(52.9829189*fract(dot(gl_FragCoord.xy+fr*5.588,vec2(.06711056,.00583715))))*6.2832;for(int i=0;i<9;i++){float t=g+float(i)*2.39996;a+=texture(shm,vec3(s.xy+vec2(cos(t),sin(t))*sqrt((float(i)+.5)/9.)*shS*1.9,s.z-.0006));}return a/9.;}
void main(){vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.),V=normalize(cameraPosition-vP);vec4 tx=texture(map,vU);float al=1.;
#ifdef LEAF
// 叶子：法线跟树冠走、不翻面；侧着看的叶片早早一片一片地消失（每 1/64 图宽一格，各有各的时候，不会整枝变成一团烟），免得拉成一条条黑线；远处小图会把叶子冲淡，按级数补回来
N=normalize(vN);vec3 Lf=normalize(cross(dFdx(vP),dFdy(vP)));float gv=dot(Lf,V);if(gv<0.)Lf=-Lf;float ld;{vec2 ts=vec2(textureSize(map,0)),d1=dFdx(vU)*ts,d2=dFdy(vU)*ts;float a=dot(d1,d1),b=dot(d2,d2);ld=max(0.,.5*log2(max(max(min(a,b),max(a,b)*.02),1e-6)));float hs=.7*fract(sin(dot(floor(vU*64.),vec2(12.9898,78.233)))*43758.5453);tx.a*=(1.+.04*ld)*smoothstep(hs,hs+.3,smoothstep(.12,.42,abs(gv)));}
#endif
#ifdef CUT
float cv=clamp((tx.a-.42)/max(fwidth(tx.a),.0015)+.5,0.,1.);
#ifdef LEAF
cv=mix(cv,clamp(tx.a*1.4-.14,0.,1.),smoothstep(.7,2.2,ld));
#endif
if(cv<.04)discard;
#endif
#ifdef DECAL
al=tx.a;if(al<.02)discard;
#endif
vec3 A=pow(tx.rgb,vec3(2.2))*vT;float ro=rough;vec3 G=N;float eg=0.;
// 方的东西把棱边磨圆：离边几毫米内把法线转向邻面
if(vB>15.5){float ed=floor(vB+.5),R=ed>=48.?.013:ed>=32.?.0065:.003;ed=mod(ed,16.);vec4 h=vec4(mod(ed,2.),mod(floor(ed*.5),2.),mod(floor(ed*.25),2.),floor(ed*.125));vec3 p1=dFdx(vP),p2=dFdy(vP);vec2 c1=dFdx(vC),c2=dFdy(vC);float dj=c1.x*c2.y-c2.x*c1.y;if(abs(dj)>1e-13){vec3 eu=(p1*c2.y-p2*c1.y)/dj,ew=(p2*c1.x-p1*c2.x)/dj;float lu=length(eu),lw=length(ew),ps=max(length(p1),length(p2)),W=max(R,ps*.9);vec4 k=clamp(1.-vec4(vC.x*lu,(1.-vC.x)*lu,vC.y*lw,(1.-vC.y)*lw)/W,0.,1.)*h;float am=min(1.,R/ps*1.4);N=normalize(N+((eu/lu)*(k.y-k.x)+(ew/lw)*(k.w-k.z))*am*.95);G=normalize(mix(G,N,.6));eg=max(max(k.x,k.y),max(k.z,k.w))*am;}}
vec3 N0=N;
if(hasM>.5){vec3 m=texture(mr,vU).rgb;ro=m.b;vec2 n2=(m.rg*2.-1.)*relief;vec3 dp=dFdx(vP),dq=dFdy(vP);vec2 du=dFdx(vU),dv=dFdy(vU);vec3 t=dp*dv.y-dq*du.y,b=dq*du.x-dp*dv.x;float k=inversesqrt(max(max(dot(t,t),dot(b,b)),1e-12));float dt=du.x*dv.y-dv.x*du.y;if(abs(dt)>1e-12){
#ifdef LEAF
vec3 q=(t*n2.x+b*n2.y)*k*sign(dt);Lf=normalize((gl_FrontFacing?q:-q)+Lf*sqrt(max(1.-dot(n2,n2),.05)));N=normalize(N+q*.75);
#else
N=normalize(t*k*n2.x*sign(dt)+b*k*n2.y*sign(dt)+N*sqrt(max(1.-dot(n2,n2),.05)));
#endif
}}
#ifndef SIGN
float m1=vn(vP*vec3(.9,1.7,.9)),m2=vn(vP*4.7+7.);A*=kind>2.5?1.:mix(.74,1.16,m1*.65+m2*.35);
if(kind<.5){float h=vP.y-.18*vn(vP*3.1);float up=abs(G.y);A*=mix(vec3(1.),mix(vec3(.50,.47,.43),vec3(1.),smoothstep(-.05,.75,h)),(1.-up)*.8);ro=mix(ro,min(1.,ro+.12),1.-smoothstep(0.,.6,h));}
#endif
A*=1.+eg*.2*(.4+.9*vn(vP*19.));ro=mix(ro,ro*.8,eg*.6);
vec3 ls=texture(lsky,vL).rgb,ll=texture(llamp,vL).rgb;{float y=dot(ll,vec3(.3,.6,.1));ll=mix(vec3(y)*vec3(1.05,1.,.92),ll,smoothstep(.08,.27,y));}ls=ls*ls*1.6;ll=pow(ll,vec3(2.6))*LK*(kind>3.5?.30:1.);
float rl=clamp((.62+.38*dot(N,normalize(vec3(.15,1.,.1))))/max(.62+.38*dot(G,normalize(vec3(.15,1.,.1))),.24),.55,1.6),r2=clamp((.6+.4*dot(N,V))/max(.6+.4*dot(G,V),.3),.6,1.5);
float sh=shade(),gl=dot(G,sunD),nl=max(gl+(dot(N,sunD)-gl)*mix(.35,1.,smoothstep(.15,.75,gl)),0.)*step(.0,gl);float sb=texture(lsun,vL).r;sb*=sb*.6;
#ifdef LEAF
// 日头：照在朝我们这面的叶子发亮，从背后来的光透过叶肉，偏黄绿
float lf=dot(Lf,sunD),cw=clamp(dot(N,sunD)*.65+.45,.12,1.);float lk=.30+.45*smoothstep(.4,2.4,ld);nl=cw*(mix(max(lf,0.),.34,lk)*.46+.12);vec3 thr=A*vec3(1.20,1.22,.45)*sunC*sh*cw*(mix(max(-lf,0.),.22,lk)*.36+.04);ll*=2.4;      // lk：远处一枝里的叶子朝向各异，亮度取平均；灯光也会从背面透过叶子
#endif
vec3 D=skyC*(ls*rl+.012)+ll*night*r2+sunC*(nl*sh+sb*vec3(1.06,1.,.92));
#ifdef LEAF
N=normalize(mix(N,Lf,.7));
#endif
float nv=max(dot(N,V),0.);vec3 F0=mix(vec3(.04),A,metal),F=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);
#ifdef LEAF
F=vec3(.04)+.10*pow(1.-nv,5.);      // 叶面细碎：斜着看时不像一块平板那样整片泛白
#endif
vec3 Rf=reflect(-V,N);float oc=clamp(dot(ls,vec3(.4))+.12+dot(ll,vec3(.2))*night,0.,1.);vec3 sp=env(Rf,ro)*F*oc*(1.-.55*ro);
vec3 H=normalize(V+sunD);float a2=max(ro*ro,.03);a2*=a2;float nh=max(dot(N,H),0.),dd=nh*nh*(a2-1.)+1.;sp+=sunC*sh*nl*min(a2/(3.1416*dd*dd)*.25,6.)*F;
#ifdef LEAF
sp*=.36*clamp(vT.g*1.1,.12,1.);      // 树冠和绿篱深处的叶子看不到天：越暗的叶子反光越少，不然会灰成一团
#endif
vec3 c=A*(1.-metal*.85)*D+sp;
#ifdef LEAF
c+=thr;
#endif
#ifdef SIGN
{vec2 q2=abs(vU-.5)*2.;float tb=1.16-.40*q2.x*q2.x-.30*q2.y*q2.y;tb*=.93+.14*vn(vP*5.3);vec3 Ae=mix(A,A*A*1.5+A*.12,.42);c=A*D*(vE>.05?mix(1.,.35,night):1.)+Ae*vE*tb*night*.36+sp*.5;}al=clamp((tx.a-.4)/max(fwidth(tx.a),.002)+.5,0.,1.);if(al<.5)discard;al=1.;
#else
c+=A*vE*(kind>3.5?.62:kind>2.5?mix(.40,1.2,night):night*1.7);
#endif
#ifdef GLASS
float fr=.05+.95*pow(1.-nv,5.);c=env(Rf,.02)*fr*1.2+vec3(.004,.006,.006);al=clamp(fr+.10,0.,1.);
#endif
float fg=1.-exp(-max(length(cameraPosition-vP)-16.,0.)*mix(.0011,.0030,night));c=mix(c,fogC,fg);c/=1.+max(c.r,max(c.g,c.b));
#ifdef CUT
o=vec4(c,cv);
#else
o=vec4(c*al,al+step(.5,kind)*step(kind,1.5));      // 透明度寫 2 代表路面：只有路面微濕，泥土、梯級和箱頂不反光
#endif
}`;
const CITY = `precision highp float;precision highp int;uniform vec3 cameraPosition,skyC,sunC,sunD,fogC;uniform float night;uniform sampler2D map,mr,lsky,llamp,lsun;in vec3 vP,vN,vT;in vec2 vU,vL;in float vE;in vec4 vS;out vec4 o;${NOISE}
// 亮着燈的窗後面是一間房：按視線計出天花和燈、後牆、側牆、地面，走動時有前後深度；部分拉上窗簾
float room(vec3 N,vec3 V,float id){float x=dot(vP.xz,normalize(vec2(-N.z,N.x)));if(fract(id*7.3)>.58){float f=sin(x*21.+3.*sin(x*3.1+id*40.));return (.62+.16*f)*(.72+.4*fract(vP.y/3.1));}
const vec2 S=vec2(3.4,3.1);vec3 T=normalize(vec3(-N.z,1e-5,N.x)),d=vec3(-dot(V,T)+1e-4,-V.y+1e-4,max(dot(V,N),.04));vec2 p=mod(vec2(x,vP.y),S),b=(step(0.,d.xy)*S-p)/d.xy;float D=2.6+2.2*fract(id*31.),z=D/d.z,t=min(z,min(b.x,b.y));vec3 h=vec3(p,0.)+d*t;
if(t==b.y)return d.y<0.?.26:.86+2.6*smoothstep(.16,.10,abs(h.x-1.7))*smoothstep(.62,.55,abs(fract(h.z/1.7)-.5));
float g=(t==z?.74:.60)*(.62+.42*h.y/S.y)*(1.-.10*h.z/D);return g*mix(.42,1.,smoothstep(.75,1.15,h.y+.35*vn(vec3(h.x*2.3,h.z*2.3,id*9.))));}
void main(){vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.);vec4 tx=texture(map,vU);vec3 A=pow(tx.rgb,vec3(2.2))*vT;float w=1.-smoothstep(.82,.95,tx.a),lit=w*step(tx.a,.30);vec3 ls=texture(lsky,vL).rgb;ls=ls*ls*1.6;A*=mix(.82,1.1,vn(vP*.35));vec3 V=normalize(cameraPosition-vP);float f=pow(1.-max(dot(N,V),0.),4.);
float sb=texture(lsun,vL).r;vec3 c=A*(skyC*ls+sunC*(max(dot(N,sunD),0.)*.9+sb*sb*.6));c=mix(c,skyC*.62,w*(.14+.5*f)*(1.-night*.75));
if(lit*night>.01){float q=h3(vec3(floor(vP.y/3.1),floor(dot(vP.xz,normalize(vec2(-N.z,N.x)))/3.4),floor(dot(vP.xz,N.xz)*.5)+3.)),near=clamp(1.35-fwidth(vP.y)*3.,0.,1.);c+=mix(vec3(1.,.74,.46),vec3(.92,.97,1.),smoothstep(.45,.62,q))*lit*mix(.72,room(N,V,q),near)*(.13+.34*fract(q*9.))*night;}
c+=A*vE*night*1.6;c+=A*night*(vec3(1.,.90,.80)*exp(-max(vP.y,0.)*.08)*.055+vec3(.66,.72,1.)*.0165);      // 街燈由下面照上來，高處是城市夜空的微光
float fg=1.-exp(-max(length(cameraPosition-vP)-40.,0.)*mix(.0007,.0020,night));c=mix(c,fogC,fg);c/=1.+max(c.r,max(c.g,c.b));o=vec4(c,1.);}`;
const SKYF = `precision highp float;uniform vec3 top,hor,sunD,sunC;uniform float night,time,tw;in vec3 d;out vec4 o;${NOISE}
// tw：日出前後和日落前後。暖色只在太陽那邊的地平線，頭頂和背後是藍的，不是整個天空一片紫紅
void main(){vec3 v=normalize(d);float h=max(v.y,0.),sd=dot(normalize(v.xz+1e-5),normalize(sunD.xz+1e-5))*.5+.5;vec3 hz=mix(hor,mix(top*1.75+vec3(.012,.016,.024),hor*vec3(1.55,1.02,.56),smoothstep(.45,1.,sd)),tw),c=mix(hz,top,pow(h,mix(.55,.38,tw)));vec2 u=v.xz/(v.y+.18)*1.6+time*.002;float n=vn(vec3(u*1.3,time*.004))*.5+vn(vec3(u*2.9,3.))*.28+vn(vec3(u*6.3,5.))*.14+vn(vec3(u*13.,8.))*.08;float k=smoothstep(.5,.78,n)*smoothstep(.02,.25,v.y);vec3 cc=mix(hz*1.12,vec3(dot(hz,vec3(.33)))*1.25,.5)+sunC*mix(.05,.13,smoothstep(.5,.85,n));c=mix(c,cc,k*.72);float s=max(dot(v,sunD),0.);
c+=sunC*(smoothstep(.99995,.99998,s)*40.+pow(s,2600.)*.55+pow(s,180.)*.055+pow(s,14.)*.055)*(1.-k*.75);      // 太陽直徑半度，外圍是柔和的光暈
c+=(vec3(.0230,.0195,.0200)*exp(-h*3.4)+vec3(.0120,.0098,.0100)*k)*night;      // 新宿的燈光映上天空，雲底也照亮一點
c/=1.+max(c.r,max(c.g,c.b));o=vec4(c,1.);}`;
const QV = `precision highp float;in vec3 position;out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
const DOWN = `precision highp float;uniform sampler2D t;uniform vec2 s;uniform float first;in vec2 u;out vec4 o;vec3 g(vec2 a){vec3 c=texture(t,u+a*s).rgb;if(first>.5){c/=max(1.-max(c.r,max(c.g,c.b)),.04);float l=max(c.r,max(c.g,c.b));c*=max(l-.85,0.)/max(l,1e-4);c/=1.+l*.04;}return c;}void main(){o=vec4(g(vec2(0.))*.25+(g(vec2(-1.))+g(vec2(1.))+g(vec2(-1.,1.))+g(vec2(1.,-1.)))*.125+(g(vec2(-2.,0.))+g(vec2(2.,0.))+g(vec2(0.,-2.))+g(vec2(0.,2.)))*.0625,1.);}`;
const UP = `precision highp float;uniform sampler2D t,b;uniform vec2 s;uniform float k;in vec2 u;out vec4 o;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture(t,u+vec2(i,j)*s).rgb*(i==0?2.:1.)*(j==0?2.:1.)/16.;o=vec4(c*k+texture(b,u).rgb,1.);}`;
// 每一帧把镜头挪动不到一个像素，再和之前的画面对齐平均：站定后边缘会一路变得圆滑
const TAA = `precision highp float;uniform sampler2D t,h,dp;uniform mat4 iv,pv,vp;uniform vec2 px,jt;uniform vec3 eye;uniform float n,still,rs,ao,nr,fr,wet,wm;in vec2 u;out vec4 o;
vec3 wp(vec2 q,float z){vec4 p=iv*vec4(q*2.-1.,z*2.-1.,1.);return p.xyz/p.w;}float lz(float z){return 2.*nr*fr/(fr+nr-(z*2.-1.)*(fr-nr));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float vh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1,0)),f.x),mix(vh(i+vec2(0,1)),vh(i+vec2(1,1)),f.x),f.y);}
// 地面微湿：在画面里追一小段反射光线，招牌和灯会淡淡映在路上
vec3 damp(vec3 c,vec3 P,float d){float m=smoothstep(.25,.8,vns(P.xz*.45)*.6+vns(P.xz*1.7+9.)*.4)*.75+.25,a0=ign(gl_FragCoord.xy+n*7.31),b0=ign(gl_FragCoord.yx+n*3.17+17.);vec3 V=normalize(P-eye),dn=vec3(vns(P.xz*3.1)-.5,0.,vns(P.zx*3.1+4.)-.5)*.014,sum=vec3(0.);float F0=.035+.965*pow(1.-max(-V.y,0.),5.);if(F0*m*wet<.006)return c;
for(int r=0;r<RAYS;r++){float a=(a0+float(r)/float(RAYS))*6.2832,b=fract(b0+float(r)*.618);vec3 N=normalize(vec3(cos(a)*b*.062,1.,sin(a)*b*.062)+dn),Rr=reflect(V,N);float F=.035+.965*pow(1.-max(dot(-V,N),0.),5.),l=.12+.1*b;for(int i=0;i<SSR;i++){vec3 Q=P+Rr*l;vec4 q=vp*vec4(Q,1.);if(q.w<=0.)break;vec3 s=q.xyz/q.w*.5+.5;if(any(lessThan(s.xy,vec2(0.)))||any(greaterThan(s.xy,vec2(1.))))break;float z=lz(texture(dp,s.xy).r),e=lz(s.z);if(z<e-.02&&e-z<.35+l*.22){vec3 k=texture(t,s.xy).rgb;k=min(k/max(1.-max(k.r,max(k.g,k.b)),.04),vec3(2.4))*(1.-smoothstep(.75,1.,max(abs(s.x*2.-1.),s.y)))*F;sum+=k/(1.+max(k.r,max(k.g,k.b)));break;}l*=1.36;}}
sum/=float(RAYS);sum/=max(1.-max(sum.r,max(sum.g,sum.b)),.1);
vec3 L=c/max(1.-max(c.r,max(c.g,c.b)),.02);L=L*(1.-.22*m*wet)+sum*m*wet*1.7;return L/(1.+max(L.r,max(L.g,L.b)));}
vec3 hist(vec2 q){vec2 sz=1./px,p=q*sz,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,t0=(c-1.)*px,t3=(c+2.)*px,t12=(c+w2/w12)*px;vec4 r=vec4(texture(h,vec2(t12.x,t0.y)).rgb,1.)*(w12.x*w0.y)+vec4(texture(h,vec2(t0.x,t12.y)).rgb,1.)*(w0.x*w12.y)+vec4(texture(h,t12).rgb,1.)*(w12.x*w12.y)+vec4(texture(h,vec2(t3.x,t12.y)).rgb,1.)*(w3.x*w12.y)+vec4(texture(h,vec2(t12.x,t3.y)).rgb,1.)*(w12.x*w3.y);return max(r.rgb/r.a,0.);}
void main(){float z=texture(dp,u).r;vec4 c4=texture(t,u);vec3 c=c4.rgb,c0=c;bool gw=false;if(ao>0.&&z<1.){vec3 P=wp(u,z);float d=lz(z);if(d<26.){vec3 Ng=vec3(0.);vec3 a=wp(u+vec2(px.x,0.),texture(dp,u+vec2(px.x,0.)).r)-P,a2=P-wp(u-vec2(px.x,0.),texture(dp,u-vec2(px.x,0.)).r),b=wp(u+vec2(0.,px.y),texture(dp,u+vec2(0.,px.y)).r)-P,b2=P-wp(u-vec2(0.,px.y),texture(dp,u-vec2(0.,px.y)).r);if(dot(a2,a2)<dot(a,a))a=a2;if(dot(b2,b2)<dot(b,b))b=b2;vec3 N=normalize(cross(a,b));if(dot(N,eye-P)<0.)N=-N;Ng=N;float r=.34,R=r/d*.62,g=ign(gl_FragCoord.xy+n*5.588)*6.2832,s=0.;for(int i=0;i<AOS;i++){float f=(float(i)+fract(g*3.7+float(i)*.618))/float(AOS),q=g+float(i)*2.399;vec2 v=u+vec2(cos(q)*px.x/px.y,sin(q))*R*sqrt(f);vec3 Q=wp(v,texture(dp,v).r)-P;float l=length(Q);s+=max(dot(N,Q)/max(l,.001)-.12,0.)*smoothstep(r*1.6,r*.3,l);}c*=1.-ao*(1.-smoothstep(.48,.76,max(c.r,max(c.g,c.b))))*clamp(s/float(AOS)*1.9,0.,.85)*smoothstep(26.,14.,d);if(wet>0.&&c4.a>1.02&&Ng.y>.93&&P.y<eye.y-1.2){c0=c;c=mix(c,damp(c,P,d),min(c4.a-1.,1.));gw=true;}}}
if(rs>.5){o=vec4(c,1.);return;}vec2 q=u;if(still<.5){vec4 p=pv*vec4(wp(u,z),1.);q=p.xy/p.w*.5+.5;}if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.)))){o=vec4(c,1.);return;}
if(still>.5){o=vec4(mix(texture(h,u).rgb,c,1./(n+1.+(gw?wm:0.))),1.);return;}
vec3 mi=c,ma=c,m1=c,m2=c*c;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){if(i==0&&j==0)continue;vec3 k=texture(t,u+vec2(i,j)*px).rgb;mi=min(mi,k);ma=max(ma,k);m1+=k;m2+=k*k;}m1/=9.;vec3 sg=sqrt(max(m2/9.-m1*m1,0.));mi=max(mi,m1-sg*1.4);ma=min(ma,m1+sg*1.4);if(gw){vec3 e=max(c-c0,0.);mi=min(mi,c)*.8;ma+=max(e,vec3(.3*wet))+.02;}vec3 H=clamp(hist(q),mi,ma);o=vec4(mix(H,c,gw?.08:.11),1.);}`;
const AE = `precision highp float;uniform sampler2D t,b;uniform float k;in vec2 u;out vec4 o;void main(){float s=0.,w=0.;for(int i=0;i<9;i++)for(int j=0;j<7;j++){vec2 q=vec2(.08+.105*float(i),.06+.105*float(j));vec3 c=texture(t,q).rgb;c/=max(1.-max(c.r,max(c.g,c.b)),.05);float l=min(dot(c,vec3(.3,.6,.1)),.8),g=1.-abs(q.x-.5);s+=log(l+.004)*g;w+=g;}o=vec4(mix(texture(b,vec2(.5)).r,exp(s/w),k),0.,0.,1.);}`;
const FIN = `precision highp float;uniform sampler2D t,b,ae;uniform float bk,ev,time,fade,night,asp;uniform vec2 px;in vec2 u;out vec4 o;
vec3 agx(vec3 v){const mat3 m=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=m*v;v=clamp((log2(max(v,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);vec3 a=v*v,b=a*a;v=15.5*b*a-40.14*b*v+31.96*b-6.868*a*v+.4298*a+.1191*v-.00232;float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(mix(1.12,1.28,night)));v=l+mix(1.22,1.32,night)*(v-l);const mat3 n=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return clamp(n*v,0.,1.);}
void main(){vec3 c=texture(t,u).rgb,e=(texture(t,u+vec2(px.x,0.)).rgb+texture(t,u-vec2(px.x,0.)).rgb+texture(t,u+vec2(0.,px.y)).rgb+texture(t,u-vec2(0.,px.y)).rgb)*.25;c=max(c+clamp(c-e,-.05,.05)*.42,0.);c/=max(1.-max(c.r,max(c.g,c.b)),.02);vec3 bl=texture(b,u).rgb;c+=bl*bk/(1.+.5*max(bl.r,max(bl.g,bl.b)));vec2 q=(u-.5)*vec2(min(asp,1.4),1.);c*=1.-.38*smoothstep(.25,1.05,dot(q,q)*1.9);float av=texture(ae,vec2(.5)).r;c=agx(c*ev*clamp(mix(.26,.064,night)/max(av,.001),mix(.80,.70,night),mix(6.5,2.8,night)));c*=mix(vec3(1.),vec3(.95,1.,1.08),night);float g=fract(sin(dot(u*vec2(917.,613.)+fract(time)*7.,vec2(12.9898,78.233)))*43758.5453)-.5;c+=g*(.018+.016*night)*(1.-c*.5);o=vec4(c*(1.-fade),1.);}`;

// ---------- 资源 ----------
// 材质图合并成包，先到先用
let pend = 0; const bags = {}, blobOf = f => { const k = C.pk?.[f]; return k ? (bags[k] ||= file(k).then(r => r.json())).then(o => { const d = atob(o[f]), u = new Uint8Array(d.length); for (let i = 0; i < d.length; i++) u[i] = d.charCodeAt(i); o[f] = null; return new Blob([u], { type: f.endsWith("jpg") ? "image/jpeg" : "image/webp" }); }) : file(f).then(r => r.blob()); };
const pxs = {}, px = (r, g, b, a = 255) => pxs[[r, g, b, a]] ||= (() => { const t = new T.DataTexture(new Uint8Array([r, g, b, a]), 1, 1, T.RGBAFormat); t.needsUpdate = true; return t; })();
async function pic(f, o = {}) { const b = typeof f === "string" ? await blobOf(f) : f, i = new Image(), u = URL.createObjectURL(b); i.src = u; await i.decode(); let src = i; const M = o.max || 4096; if (Math.max(i.width, i.height) > M) { const k = M / Math.max(i.width, i.height), c = document.createElement("canvas"); c.width = i.width * k; c.height = i.height * k; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); src = c; } const t = new T.Texture(src); t.flipY = o.flip ?? true; t.wrapS = t.wrapT = o.clamp ? T.ClampToEdgeWrapping : T.RepeatWrapping; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = o.aniso ?? Math.min(low ? 4 : 8, R.capabilities.getMaxAnisotropy()); t.format = o.alpha ? T.RGBAFormat : T.RGBFormat; t.needsUpdate = true; R.initTexture(t); URL.revokeObjectURL(u); return t; }
let first = null; const keepT = z => (first?.push(z), z);
const skip = n => n === "decal" && !C.mats[n]?.a, later = (m, k, pr) => keepT((pend++, pr).finally(() => pend--).then(t => { if (t) { m.uniforms[k].value = t; if (k === "mr") m.uniforms.hasM.value = 1; else if (m.defines.CUT) shadowDirty = true; dirty = true; } }).catch(e => console.warn("tex", e)));
function material(name, ch) {
  const M = C.mats[name] || {}, sign = name.startsWith("sign:"), city = name.startsWith("fac:"), d = {}; if (M.cut && M.cut < 3) d.CUT = 1; if (M.cut > 1) d.LEAF = 1; if (name === "decal") d.DECAL = 1; if (sign) d.SIGN = 1; if (name === "glass") d.GLASS = 1; const tr = name === "decal" || name === "glass", c = M.c || [128, 128, 128];
  const m = new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: VS, fragmentShader: city ? CITY : FS, defines: d, transparent: tr, depthWrite: !tr, side: M.cut || sign || ch.k === "city" ? T.DoubleSide : T.FrontSide, polygonOffset: tr, polygonOffsetFactor: -1, polygonOffsetUnits: -1, premultipliedAlpha: true, alphaToCoverage: !!d.CUT, blending: tr ? T.CustomBlending : T.NormalBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: { ...U, mn: { value: ch.mn }, ex: { value: ch.ex }, map: { value: px(...c, M.cut ? 0 : 255) }, mr: { value: px(128, 128, 200) }, hasM: { value: 0 }, rough: { value: M.r ?? .8 }, metal: { value: M.m || 0 }, relief: { value: M.k ?? 1 }, kind: { value: M.g ?? 0 }, lsky: ch.lsky, llamp: ch.llamp, lsun: ch.lsun, probe: ch.probe } });
  if (sign) later(m, "map", O.sign(name.slice(5)).then(b => b && pic(b, { alpha: true, clamp: true, max: name.startsWith("sign:bar-") ? (mob ? 256 : 512) : mob ? 1024 : 2048 }))); else { const fa = (mob || low) && M.a2 || M.a, fn = (mob || low) && M.n2 || M.n; if (fa) later(m, "map", tex[fa] ||= pic(fa, { alpha: M.cut || name === "decal" || city, max: M.big ? (mob ? 2048 : 4096) : low || mob ? 512 : 1024 })); if (fn) later(m, "mr", tex[fn] ||= pic(fn, { max: M.big ? (mob ? 2048 : 4096) : low || mob ? 512 : 1024 })); } return m;
}
const unzip = async r => { const s = r.body.pipeThrough(new DecompressionStream("gzip")); return new Uint8Array(await new Response(s).arrayBuffer()); };
const b64 = async r => { const s = await r.json(), d = atob(s.d), u = new Uint8Array(d.length); for (let i = 0; i < d.length; i++) u[i] = d.charCodeAt(i); return new Response(u); };
function chunk(k) {
  return chunks[k] ||= { k, group: new T.Group(), on: false, p: (async () => {
    await 0; const c = chunks[k], M = C.chunks[k], raw = await file(M.bin).then(r => M.bin.endsWith(".json") ? b64(r) : r).then(unzip), dv = new DataView(raw.buffer), hl = dv.getUint32(0, true), H = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + hl))); let o = 4 + hl; const mx = low || mob ? 1024 : 2048;
    first = []; const ch = { k, mn: new T.Vector3(...H.mn), ex: H.ex, lsky: { value: px(96, 96, 98) }, llamp: { value: px(14, 14, 15) }, lsun: { value: px(64, 64, 64) }, probe: { value: U.probe0.value } };
    for (const [f, u] of [["sky", ch.lsky], ["lamp", ch.llamp], ["sun", ch.lsun]]) if (M[f]) keepT(pic(M[f], { clamp: true, max: f === "sky" ? mx : 1024, aniso: 2 }).then(t => { u.value = t; dirty = true; }).catch(e => console.warn("light", e))); if (M.probe) pic(M.probe, { flip: false, aniso: 1 }).then(t => { ch.probe.value = t; dirty = true; }).catch(() => {});
    const seg = H.seg && (() => { const [a, b] = H.seg, L = Math.hypot(b[0] - a[0], b[1] - a[1]); return { a, d: [(b[0] - a[0]) / L, (b[1] - a[1]) / L], t0: H.t0 }; })(); c.seg = seg; c.parts = [];
    for (const [name, n, ni, s, off, mn, ex] of H.g) {
      const A = (Ty, w, by, norm) => { const a = new T.BufferAttribute(new Ty(raw.buffer, o, n * w), w, norm); o += n * w * by; return a; }, at = { ps: A(Uint16Array, 4, 2, true), nm: A(Int8Array, 4, 1, true), tu: A(Int16Array, 2, 2, true), lu: A(Uint16Array, 2, 2, true), tc: A(Uint8Array, 4, 1, true) }, I = new T.BufferAttribute(s ? new Uint16Array(raw.buffer, o, ni) : new Uint32Array(raw.buffer, o, ni), 1); o += ni * (s ? 2 : 4); o += -o & 3; if (skip(name)) continue; const mt = material(name, mn ? { ...ch, mn: new T.Vector3(...mn), ex } : ch);
      for (const small of off && off[1] ? [0, 1] : [0]) {
        const g = new T.BufferGeometry(); for (const k in at) g.setAttribute(k, at[k]); g.setIndex(I); const m = new T.Mesh(g, mt); m.frustumCulled = false; m.matrixAutoUpdate = false; m.userData = { shadow: !/^(glass|decal)/.test(name) && !small, off: off && off[small], small }; if (off) g.setDrawRange(off[small][0] * 3, (off[small][off[small].length - 1] - off[small][0]) * 3); if (name === "glass") m.renderOrder = 5; if (name === "decal") m.renderOrder = 3; c.group.add(m); c.parts.push(m);
      }
    }
    c.tex = Promise.all(first); first = null; S.add(c.group); c.on = true; dirty = true; shadowDirty = true; return c; })() };
}

// ---------- 太阳和天色 ----------
function solar(h) { const now = new Date(), j = Date.now() / 864e5 - 10957.5, jst = h == null ? ((now.getUTCHours() + 9) % 24 + now.getUTCMinutes() / 60) : h, D = Math.PI / 180, g = (357.529 + .98560028 * j) * D, l = (280.459 + .98564736 * j + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * D, e = 23.439 * D, dec = Math.asin(Math.sin(e) * Math.sin(l)), ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)); let eot = ((280.459 + .98564736 * j) - ra / D + 180) % 360; if (eot < 0) eot += 360; eot -= 180; const ha = (jst - 12 + (139.70 - 135) / 15 + eot / 15) * 15 * D, la = 35.694 * D, el = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha)), az = Math.atan2(-Math.sin(ha), Math.tan(dec) * Math.cos(la) - Math.sin(la) * Math.cos(ha)); return { el: el / D, az, jst }; }
//          高度   天顶        地平         天光(线性 rgb)        太阳(线性 rgb)     夜  曝光
const KEY = [[-18, "#060a13", "#0f1725", [.0105, .0135, .021], [0, 0, 0], 1, 1.5], [-8, "#0e1630", "#3a3448", [.034, .042, .078], [0, 0, 0], 1, 1.45], [-4, "#223763", "#a3706c", [.19, .23, .40], [0, 0, 0], .92, 1.35], [-1, "#5474a6", "#ecba92", [.66, .74, 1.02], [.22, .08, .03], .7, 1.35], [3, "#6890c4", "#f6d3a6", [1.02, 1.12, 1.42], [4.2, 1.95, .85], .3, 1.36], [12, "#4f8fdb", "#d3e4f2", [1.24, 1.42, 1.80], [8.4, 6.2, 4.1], .05, 1.3], [40, "#3a80d6", "#c4dcf0", [1.40, 1.60, 1.98], [10.2, 9.1, 7.3], 0, 1.2]];
const lin = h => new T.Color(h).convertSRGBToLinear(); let shadowDirty = true;
let mute = false;
function light() {
  const s = solar(hour), e = cl(s.el, -18, 40); let i = 0; while (i < KEY.length - 2 && KEY[i + 1][0] < e) i++; const a = KEY[i], b = KEY[i + 1], k = cl((e - a[0]) / (b[0] - a[0]), 0, 1), n = j => a[j] + (b[j] - a[j]) * k, v = j => new T.Vector3(...a[j].map((x, m) => x + (b[j][m] - x) * k)); E = { el: s.el, jst: s.jst, night: n(5) };
  const top = lin(a[1]).lerp(lin(b[1]), k), hor = lin(a[2]).lerp(lin(b[2]), k), br = n(5) > .95 ? .8 : .92; U.top.value.setRGB(top.r * br, top.g * br, top.b * br); U.hor.value.setRGB(hor.r * br, hor.g * br, hor.b * br); U.skyC.value.copy(v(3)); U.sunC.value.copy(v(4)); U.night.value = E.night;
  const sm = (a, b) => { const x = cl((s.el - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, tw = U.tw.value = sm(-13, -7) * (1 - sm(3, 14)), mx = c => hor[c] + (top[c] * 1.7 - hor[c]) * tw * .55; U.fogC.value.set(mx("r"), mx("g"), mx("b")).multiplyScalar(.62).add(new T.Vector3(.0105, .0115, .014).multiplyScalar(E.night)); post.fin.uniforms.ev.value = n(6); post.fin.uniforms.night.value = E.night;
  const th = (C ? C.theta : -21) * Math.PI / 180, az = s.az, ex = Math.sin(az), ny = Math.cos(az), x = ex * Math.cos(-th) - ny * Math.sin(-th), y = ex * Math.sin(-th) + ny * Math.cos(-th), ce = Math.cos(s.el * Math.PI / 180), d = V3(x * ce, y * ce, Math.max(.03, Math.sin(s.el * Math.PI / 180))).normalize(); if (d.distanceTo(U.sunD.value) > .004) shadowDirty = true; U.sunD.value.copy(d); U.shOn.value = s.el > -1 ? 1 : 0; dirty = true; if (!mute) O.onLight(E);
}
let shT, shC, shM, shL;
function shadows() {
  if (!shadowDirty || !U.shOn.value) return; shadowDirty = false; const N = low ? 1024 : 2048; if (!shT) { shT = new T.WebGLRenderTarget(N, N); shT.depthTexture = new T.DepthTexture(N, N, T.UnsignedIntType); shT.depthTexture.compareFunction = 515; shC = new T.OrthographicCamera(-26, 26, 26, -26, 1, 190); shM = new T.RawShaderMaterial({ glslVersion: T.GLSL3, side: T.DoubleSide, vertexShader: `precision highp float;uniform mat4 viewMatrix,projectionMatrix;uniform vec3 mn;uniform float ex;in vec4 ps;void main(){vec3 a=mn+ps.xyz*ex;gl_Position=projectionMatrix*viewMatrix*vec4(a.x,a.z,-a.y,1.);}`, fragmentShader: `precision highp float;out vec4 o;void main(){o=vec4(1.);}`, uniforms: { mn: { value: new T.Vector3() }, ex: { value: 1 } } }); shL = new T.RawShaderMaterial({ glslVersion: T.GLSL3, side: T.DoubleSide, vertexShader: shM.vertexShader.replace("in vec4 ps;", "in vec4 ps;in vec2 tu;out vec2 vU;").replace("main(){", "main(){vU=tu*(32767./2048.);"), fragmentShader: `precision highp float;uniform sampler2D map;in vec2 vU;out vec4 o;void main(){if(texture(map,vU).a<.4)discard;o=vec4(1.);}`, uniforms: { mn: { value: new T.Vector3() }, ex: { value: 1 }, map: { value: null } } }); }
  const c = V3(q.x, q.y, 2), d = U.sunD.value; const sr = C.own[cur] === "jinja" ? (low ? 34 : 42) : 26; if (shC.right !== sr) { shC.left = shC.bottom = -sr; shC.right = shC.top = sr; shC.updateProjectionMatrix(); } shC.position.copy(c).addScaledVector(d, 95); shC.up.set(0, 1, .01); shC.lookAt(c); shC.updateMatrixWorld(); shC.matrixWorldInverse.copy(shC.matrixWorld).invert(); U.sm.value.multiplyMatrices(shC.projectionMatrix, shC.matrixWorldInverse); shAt = [q.x, q.y];
  const back = []; S.traverse(m => { if (m.isMesh) { back.push([m, m.material, true]); if (!m.userData.shadow) m.visible = false; else { const u = m.material.uniforms, k = (m.material.defines.CUT ? shL : shM).clone(); if (k.uniforms.map) k.uniforms.map = u.map; k.uniforms.mn.value = u.mn.value; k.uniforms.ex.value = u.ex.value; m.material = k; } } }); U.shOn.value = 0; const pv = []; for (const k in chunks) if (chunks[k].on) { const c = chunks[k]; pv.push([c.group, c.group.visible]); c.group.visible = true; if (c.seg) { const t = (q.x - c.seg.a[0]) * c.seg.d[0] + (q.y - c.seg.a[1]) * c.seg.d[1]; range(c, t - sr, t + sr, 1, 0); c.parts.forEach(m => { if (!m.userData.shadow) m.visible = false; }); } } R.setRenderTarget(shT); R.clear(); R.render(S, shC); R.setRenderTarget(null); back.forEach(([m, a, v]) => { if (m.material !== a) m.material.dispose(); m.material = a; m.visible = v; }); pv.forEach(([g, v]) => g.visible = v); seenAt = null; U.shOn.value = 1; const gl = R.getContext(), tp = R.properties.get(shT.depthTexture).__webglTexture; gl.bindTexture(gl.TEXTURE_2D, tp); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); R.state.reset(); U.shm.value = shT.depthTexture; U.shS.value.set(1.2 / N, 1.2 / N);
}
let shAt = [1e9, 0], aeNow = true;

// ---------- 后期 ----------
const post = {};
function mkPost() { const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); post.scene = new T.Scene(); post.cam = new T.Camera(); post.quad = new T.Mesh(g); post.quad.frustumCulled = false; post.scene.add(post.quad); const M = (f, u) => new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: QV, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false }); post.down = M(DOWN, { t: { value: null }, s: { value: new T.Vector2() }, first: { value: 0 } }); post.up = M(UP, { t: { value: null }, b: { value: null }, s: { value: new T.Vector2() }, k: { value: .85 } }); post.taa = M(TAA.replaceAll("AOS", mob ? "5" : "9").replaceAll("SSR", mob ? "9" : "14").replaceAll("RAYS", mob ? "2" : "4"), { vp: { value: new T.Matrix4() }, wet: { value: 0 }, t: { value: null }, h: { value: null }, dp: { value: null }, iv: { value: new T.Matrix4() }, pv: { value: new T.Matrix4() }, px: { value: new T.Vector2() }, jt: { value: new T.Vector2() }, eye: { value: new T.Vector3() }, n: { value: 0 }, still: { value: 0 }, rs: { value: 1 }, ao: { value: .75 }, nr: { value: .06 }, fr: { value: 900 }, wm: { value: 0 } }); post.ae = M(AE, { t: { value: null }, b: { value: null }, k: { value: 1 } }); post.fin = M(FIN, { px: { value: new T.Vector2() }, t: { value: null }, b: { value: null }, ae: { value: null }, bk: { value: .05 }, ev: { value: 1 }, time: { value: 0 }, fade: { value: 0 }, night: { value: 0 }, asp: { value: 1 } }); }
function rt(w, h, ms) { const o = { minFilter: T.LinearFilter, magFilter: T.LinearFilter, format: T.RGBAFormat, type: T.HalfFloatType, depthBuffer: !!ms }, t = ms && !O.noMs ? new T.WebGLMultisampleRenderTarget(w, h, o) : new T.WebGLRenderTarget(w, h, o); if (t.samples) t.samples = mob ? 2 : 4; return t; }
function pass(m, to) { post.quad.material = m; R.setRenderTarget(to); R.render(post.scene, post.cam); }
function size(o) {
  if (!o?.fov) o = null; const w = o?.w || canvas.clientWidth, h = o?.h || canvas.clientHeight; if (!w || !h || !R) return; const pr = o ? 1 : Math.min(devicePixelRatio || 1, O.pr || (low ? 1.3 : 2)) * (O.pr ? 1 : scale); R.setPixelRatio(pr); R.setSize(w, h, false); const W = Math.round(w * pr), H = Math.round(h * pr); [post.main, ...(post.d || []), ...(post.u || [])].forEach(t => t && t.dispose()); post.main = rt(W, H, true); post.main.depthTexture = new T.DepthTexture(W, H, T.UnsignedIntType); (post.tx || []).forEach(t => t.dispose()); post.tx = [rt(W, H), rt(W, H)]; still = 0; post.fresh = true; post.d = []; post.u = []; for (let i = 0, a = W >> 1, b = H >> 1; i < 6 && Math.min(a, b) > 6; i++, a >>= 1, b >>= 1) { post.d.push(rt(a, b)); post.u.push(rt(a, b)); }
  if (!o && off && w > off * 3) cam.setViewOffset(w, h, off, 0, w, h); else cam.clearViewOffset(); cam.aspect = w / h; cam.fov = o?.fov || O.fov || (w < h ? 72 : 54); cam.updateProjectionMatrix(); post.fin.uniforms.asp.value = w / h; dirty = true;
}
const HAL = Array.from({ length: 32 }, (_, i) => [2, 3].map(b => { let f = 1, r = 0, k = i + 1; while (k) { f /= b; r += f * (k % b); k = Math.floor(k / b); } return r - .5; })); let still = 0, frame = 0; const PV = () => new T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
// Keep the full geometry for sunlight. For the phone camera, skip groups
// of triangles only when their decoded bounds are outside the view.
const batches = new WeakMap();
function screenBatches(m) {
  const g = m.geometry, src = g.index, a = src.array, xyz = g.attributes.ps.array;
  const {mn, ex} = m.material.uniforms, step = 48 * 3, boxes = [];
  for (let i = 0; i < a.length; i += step) {
    const box = new T.Box3(), end = Math.min(i + step, a.length), v = new T.Vector3();
    for (let j = i; j < end; j++) {
      const k = a[j] * 4;
      v.set(xyz[k], xyz[k + 1], xyz[k + 2]).multiplyScalar(ex.value / 65535).add(mn.value);
      box.expandByPoint(v.set(v.x, v.z, -v.y));
    }
    boxes.push(box.expandByScalar(.12));
  }
  const out = new T.BufferAttribute(new a.constructor(a.length), 1);
  out.setUsage(T.DynamicDrawUsage);
  const info = {src, out, step, boxes, start: 0, count: 0};
  batches.set(g, info);
  return info;
}
function restoreIndices() {
  for (const c of Object.values(chunks)) if (c.on) for (const m of c.parts) {
    const g = m.geometry, b = batches.get(g);
    if (b && g.index === b.out) { g.setIndex(b.src); g.setDrawRange(b.start, b.count); }
  }
}
function clipIndices() {
  cam.updateMatrixWorld();
  const projection = cam.projectionMatrix.clone();
  // Guard band for subpixel jitter and camera movement between updates.
  projection.elements[0] *= .96; projection.elements[5] *= .96;
  const fr = new T.Frustum().setFromProjectionMatrix(projection.multiply(cam.matrixWorldInverse));
  for (const c of Object.values(chunks)) if (c.on && c.group.visible) for (const m of c.parts) {
    const g = m.geometry, {start, count} = g.drawRange;
    if (!count || g.index.count < 384) continue;
    const b = batches.get(g) || screenBatches(m), a = b.src.array, end = Math.min(a.length, start + count);
    let n = 0;
    for (let j = Math.floor(start / b.step); j * b.step < end; j++) {
      if (!fr.intersectsBox(b.boxes[j])) continue;
      const l = Math.max(start, j * b.step), r = Math.min(end, (j + 1) * b.step);
      b.out.array.set(a.subarray(l, r), n); n += r - l;
    }
    if (n >= end - start) continue;
    b.start = start; b.count = count;
    b.out.updateRange.offset = 0; b.out.updateRange.count = Math.max(1, n);
    b.out.needsUpdate = true; g.setIndex(b.out); g.setDrawRange(0, n);
  }
}
function draw(t) {
  if (Math.hypot(q.x - shAt[0], q.y - shAt[1]) > 11) shadowDirty = true; if (mob) restoreIndices(); shadows(); see(); if (mob) clipIndices(); U.time.value = 7; U.fr.value = frame % 61; const W = post.main.width, H = post.main.height, vp = PV(), same = post.pv && vp.elements.every((v, i) => Math.abs(v - post.pv.elements[i]) < 1e-7) && !post.fresh; still = same ? still + 1 : 0; frame++;
  const [jx, jy] = HAL[(same ? still : frame) % 32], P = cam.projectionMatrix, e8 = P.elements[8], e9 = P.elements[9]; P.elements[8] += jx * 2 / W; P.elements[9] += jy * 2 / H; R.setRenderTarget(post.main); R.clear(); R.render(S, cam); P.elements[8] = e8; P.elements[9] = e9;
  { const u = post.taa.uniforms, [a, b] = post.tx; u.t.value = post.main.texture; u.dp.value = post.main.depthTexture; u.h.value = a.texture; u.iv.value.copy(vp).invert(); u.vp.value.copy(vp); u.wet.value = O.dry ? 0 : .03 + .13 * E.night * E.night; if (post.pv) u.pv.value.copy(post.pv); u.px.value.set(1 / W, 1 / H); u.eye.value.copy(cam.position); u.n.value = still; u.still.value = same ? 1 : 0; u.rs.value = post.fresh || !post.pv ? 1 : 0; if (u.rs.value) post.wm = 0; else if (!same) post.wm = Math.min(8, (post.wm || 0) + 1); u.wm.value = post.wm || 0; pass(post.taa, b); post.tx = [b, a]; post.pv = vp; post.fresh = false; }
  let s = post.tx[0]; post.a ||= [rt(1, 1), rt(1, 1)]; post.a.reverse(); post.ae.uniforms.t.value = post.tx[0].texture; post.ae.uniforms.b.value = post.a[1].texture; post.ae.uniforms.k.value = aeNow || calm ? 1 : .07; aeNow = false; pass(post.ae, post.a[0]); post.fin.uniforms.ae.value = post.a[0].texture; post.d.forEach((d, i) => { post.down.uniforms.t.value = s.texture; post.down.uniforms.s.value.set(.5 / d.width, .5 / d.height); post.down.uniforms.first.value = i ? 0 : 1; pass(post.down, d); s = d; });
  for (let i = post.d.length - 2; i >= 0; i--) { post.up.uniforms.t.value = s.texture; post.up.uniforms.b.value = post.d[i].texture; post.up.uniforms.s.value.set(1 / s.width, 1 / s.height); pass(post.up, post.u[i]); s = post.u[i]; } post.fin.uniforms.t.value = post.tx[0].texture; post.fin.uniforms.px.value.set(1 / W, 1 / H); post.fin.uniforms.b.value = s.texture; post.fin.uniforms.time.value = calm ? 0 : t / 1000; post.fin.uniforms.fade.value = fade; pass(post.fin, null);
}

// ---------- 走路 ----------
const gh = (x, y) => { const h = C?.hz; if (!h) return 0; let z = cl((x - h[0]) / (h[1] - h[0]), 0, 1) * h[2]; for (let i = 3; i + 6 < h.length; i += 7) { const u = x - h[i], v = y - h[i + 1], w = u * h[i + 2] + v * h[i + 3]; if (!h[i + 6] || (w < h[i + 4] + 14 && Math.abs(v * h[i + 2] - u * h[i + 3]) < h[i + 6])) z += cl(w / h[i + 4], 0, 1) * h[i + 5]; } return z; }; // 神社境内比马路高：参道石阶、拜殿前两段石阶
const walk = (x, y) => { const W = C.walk, i = Math.round((x - W.x0) / W.s), j = Math.round((y - W.y0) / W.s); return i >= 0 && j >= 0 && i < W.w && j < W.h && W.d[j * W.w + i]; };
function path(tx, ty) { const W = C.walk, st = 2, k = (x, y) => [Math.round((x - W.x0) / W.s / st) * st, Math.round((y - W.y0) / W.s / st) * st], ok = (i, j) => i >= 0 && j >= 0 && i < W.w && j < W.h && W.d[j * W.w + i], snap = ([i, j]) => { for (let r = 0; r < 16; r += st) for (let a = -r; a <= r; a += st) for (let b = -r; b <= r; b += st) if (ok(i + a, j + b)) return [i + a, j + b]; return null; }, A = snap(k(q.x, q.y)), B = snap(k(tx, ty)); if (!A || !B) return null; const from = new Map([[A[1] * W.w + A[0], -1]]), Q = [A]; for (let n = 0; n < Q.length; n++) { const [i, j] = Q[n]; if (i === B[0] && j === B[1]) break; for (const [a, b] of [[st, 0], [-st, 0], [0, st], [0, -st], [st, st], [-st, st], [st, -st], [-st, -st]]) { const u = i + a, v = j + b, id = v * W.w + u; if (ok(u, v) && !from.has(id)) { from.set(id, j * W.w + i); Q.push([u, v]); } } } let id = B[1] * W.w + B[0]; if (!from.has(id)) return null; const P = []; while (id !== -1) { P.push([W.x0 + id % W.w * W.s, W.y0 + Math.floor(id / W.w) * W.s]); id = from.get(id); } P.reverse(); const line = (a, b) => { const n = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / .15); for (let i = 1; i < n; i++) if (!walk(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return false; return true; }, L = [P[0]]; let i = 0; while (i < P.length - 1) { let j = P.length - 1; while (j > i + 1 && !line(P[i], P[j])) j--; L.push(P[j]); i = j; } return L; }
function move(dx, dy) { if (walk(q.x + dx, q.y + dy)) { q.x += dx; q.y += dy; } else if (walk(q.x + dx, q.y)) q.x += dx; else if (walk(q.x, q.y + dy)) q.y += dy; else return false; return true; }
// 要载入的邻近地段；空旷的地方先载远处的大楼，免得天边空着
const segD = (b, x, y) => { edges(); let m = 1e9; for (const k in spotSeg) { const s = spotSeg[k]; if (s.c !== b) continue; const ux = x - s.a[0], uy = y - s.a[1], t = cl(ux * s.d[0] + uy * s.d[1], 0, s.L); m = Math.min(m, Math.hypot(ux - s.d[0] * t, uy - s.d[1] * t)); } return m; };
let arA = null, arL = [];
const around = k => { const n0 = C.own[k] || k; if (arA && arA.k === k && Math.hypot(q.x - arA.x, q.y - arA.y) < 2.5 && Math.abs(wrap(q.a - arA.a)) < .5) return arL; arA = { x: q.x, y: q.y, a: q.a, k }; const X = q.x + Math.cos(q.a) * 6, Y = q.y + Math.sin(q.a) * 6, r = (C.see[k] || []).filter(b => b !== n0 && b !== "city").map(b => [segD(b, X, Y) - (chunks[b]?.on ? 5 : 0), b]).sort((a, b) => a[0] - b[0]).map(a => a[1]); r.splice(1, 0, "city"); return arL = mob ? r.slice(0, 6) : r; };
// 手机上离得远的街先放掉
function trim() { if (!mob) return; const keep = new Set([C.own[cur] || cur, ...(lite ? mate(cur) : []), ...around(cur)].slice(0, 7)); for (const k in chunks) { const c = chunks[k]; if (!c.on || keep.has(k)) continue; S.remove(c.group); c.parts.forEach(m => { for (const u of ["lsky", "llamp", "lsun", "probe"]) { const t = m.material.uniforms[u].value; if (t?.image?.width > 1) t.dispose(); } if (m.material.defines.SIGN) m.material.uniforms.map.value.dispose?.(); m.geometry.dispose(); m.material.dispose(); }); delete chunks[k]; } }
const spotOf = (x, y) => { let b = null, d = 1e9; for (const k in C.streets) { const s = C.streets[k]; const [a, c] = s.l, L = (c[0] - a[0]) ** 2 + (c[1] - a[1]) ** 2, t = cl(((x - a[0]) * (c[0] - a[0]) + (y - a[1]) * (c[1] - a[1])) / L, 0, 1), e = Math.hypot(a[0] + (c[0] - a[0]) * t - x, a[1] + (c[1] - a[1]) * t - y); if (e < d) { d = e; b = k; } } return b; };
// 在平面图上向视野里射线：每条街看得到哪一段（米），细物只画近处
let EDG = null, seenAt = null; const spotSeg = {};
const edges = () => { if (EDG) return; EDG = []; for (const l of C.lots.filter((_, n) => !C.open?.includes(n))) for (let i = 0; i < l.length; i++) { const a = l[i], b = l[(i + 1) % l.length]; EDG.push(a[0], a[1], b[0] - a[0], b[1] - a[1]); } for (const k in C.streets) { const [a, b] = C.streets[k].l, L = Math.hypot(b[0] - a[0], b[1] - a[1]); spotSeg[k] = { a, d: [(b[0] - a[0]) / L, (b[1] - a[1]) / L], L, c: C.own[k] || k }; } };
const reach = (px, py, dx, dy, far) => { let h = far; for (let e = 0; e < EDG.length; e += 4) { const ex = EDG[e + 2], ey = EDG[e + 3], den = dx * ey - dy * ex; if (den > -1e-9 && den < 1e-9) continue; const wx = EDG[e] - px, wy = EDG[e + 1] - py, t = (wx * ey - wy * ex) / den; if (t > .02 && t < h) { const s = (wx * dy - wy * dx) / den; if (s >= 0 && s <= 1) h = t; } } return h; };
const blocksAt = (x, y) => { const r = []; for (const k in C.box || {}) { const B = C.box[k]; if (x > B[0] && y > B[1] && x < B[2] && y < B[3]) r.push(k); } for (const [k, x0, y0, x1, y1] of C.also || []) if (x > x0 && y > y0 && x < x1 && y < y1) r.push(k); let b = null, m = 1e9; for (const k in spotSeg) { const s = spotSeg[k], ux = x - s.a[0], uy = y - s.a[1], t = cl(ux * s.d[0] + uy * s.d[1], 0, s.L), e = Math.hypot(ux - s.d[0] * t, uy - s.d[1] * t); if (e < m) { m = e; b = s; } } if (!C.box?.[b.c]) r.push(b.c); return r; };
// 牆上這一點屬於哪間門面，就用那間門面所在的一段（街角店的牆身會較近隔籬街，不能只看距離）
const fk = [], frontAt = (x, y) => { let b = -1, m = .9; C.faces.forEach((f, i) => { const ux = f.b[0] - f.a[0], uy = f.b[1] - f.a[1], t = cl(((x - f.a[0]) * ux + (y - f.a[1]) * uy) / (ux * ux + uy * uy), 0, 1), e = Math.hypot(f.a[0] + ux * t - x, f.a[1] + uy * t - y); if (e < m) { m = e; b = i; } }); if (b < 0) return null; const f = C.faces[b], X = (f.a[0] + f.b[0]) / 2, Y = (f.a[1] + f.b[1]) / 2, k = spotOf(X, Y), at = (a, x, y) => x > a[1] - .4 && y > a[2] - .4 && x < a[3] + .4 && y < a[4] + .4; return [...new Set([fk[b] ||= C.own[k] || k, ...(C.also || []).filter(a => at(a, X, Y) || at(a, x, y)).map(a => a[0])])]; };
function see(force) {
  if (!force && seenAt && Math.hypot(p.x - seenAt.x, p.y - seenAt.y) < .5 && Math.abs(wrap(p.a - seenAt.a)) < .1 && seenAt.n === Object.values(chunks).filter(c => c.on).length) return; seenAt = { x: p.x, y: p.y, a: p.a, n: Object.values(chunks).filter(c => c.on).length };
  edges();
  const half = Math.atan(Math.tan(cam.fov * Math.PI / 360) * cam.aspect) + (off ? .5 : .28), far = C.own[cur] === "jinja" ? (low ? 26 : 45) : low ? 13 : 19, rg = {}, put = (k, x, y, d) => { const ch = chunks[k]; if (!ch?.on || !ch.seg) return; const t = (x - ch.seg.a[0]) * ch.seg.d[0] + (y - ch.seg.a[1]) * ch.seg.d[1], r = rg[k] ||= [1e9, -1e9, 1e9, -1e9]; r[0] = Math.min(r[0], t); r[1] = Math.max(r[1], t); if (d < far) { r[2] = Math.min(r[2], t); r[3] = Math.max(r[3], t); } }, add = (x, y, d) => { for (const k of blocksAt(x, y)) put(k, x, y, d); };
  const N = 90; for (let i = 0; i <= N; i++) { const a = p.a + half * (i / N * 2 - 1), dx = Math.cos(a), dy = Math.sin(a); const h = reach(p.x, p.y, dx, dy, 75); for (let d = 0; d < h; d += d < 12 ? 1.6 : 4) add(p.x + dx * d, p.y + dy * d, d); add(p.x + dx * (h + .6), p.y + dy * (h + .6), h); }
  for (const k in chunks) { const c = chunks[k]; if (!c.on) continue; const r = rg[k]; c.group.visible = !c.seg || !!r; if (c.seg && r) range(c, r[0] - 2.6, r[1] + 2.6, r[2] - 1.6, r[3] + 1.6); }
}
function range(c, a, b, sa, sb) { for (const m of c.parts) { const o = m.userData.off; if (!o) continue; const L = o.length - 1, f = v => o[cl(Math.floor(v - c.seg.t0), 0, L)], g = v => o[cl(Math.ceil(v - c.seg.t0), 0, L)], s = m.userData.small ? f(sa) : f(a), e = m.userData.small ? (sb < sa ? s : g(sb)) : g(b); m.geometry.setDrawRange(s * 3, (e - s) * 3); m.visible = e > s; } }
function near(f) { const k = spotOf(q.x, q.y), m = lite ? mate(k).join() : mob ? around(k).slice().sort().join() : ""; if (k !== cur || m !== mate0) { const n = k !== cur; cur = k; mate0 = m; load(k).then(trim); if (n) O.onStreet?.(k); } const c = Math.cos(q.a), s = Math.sin(q.a), L = []; for (const f of C.faces) { if (!f.bars.length) continue; const mx = (f.a[0] + f.b[0]) / 2 - q.x, my = (f.a[1] + f.b[1]) / 2 - q.y, d = mx * c + my * s, e = -mx * s + my * c; if (d > -.4 && d < 4.6 && Math.abs(e) < 4.2) L.push([d, e > 0 ? 0 : 1, f]); } L.sort((a, b) => a[0] - b[0]); const l = L.filter(a => !a[1]).slice(0, 1), r = L.filter(a => a[1]).slice(0, 1), ids = x => x.flatMap(a => a[2].bars), key = ids(l) + "|" + ids(r); O.onPos(q.x, q.y, q.a); if (f || key !== lastNear) { lastNear = key; O.onNear(ids(l).map(O.bar), ids(r).map(O.bar)); } }
// lite：街景缩小时只载眼前这一段和远处的楼，放大后才载其余（手机流量省四分之三）
let mate0 = "", mAt = null, mL = []; const mateOld = (k, n0) => n0 === "gate" ? "" : n0 === "west" ? "gate" : (k === "sr" && q.y > 15) || (k === "h8" && q.x < 5) ? "yu" : k === "pk" ? "h8" : "east";
// 由眼前的平面圖射線數：望到最多的那一段先載；一段都不夠多就照舊
const mate = k => { const n0 = C.own[k] || k; if (mAt && mAt.k === k && mAt.s === cam.aspect && Math.hypot(q.x - mAt.x, q.y - mAt.y) < 1.5 && Math.abs(wrap(q.a - mAt.a)) < .3) return mL; mAt = { x: q.x, y: q.y, a: q.a, k, s: cam.aspect }; edges(); const half = Math.atan(Math.tan(cam.fov * Math.PI / 360) * cam.aspect), n = {}; for (let i = 0; i <= 60; i++) { const a = q.a + half * (i / 30 - 1), dx = Math.cos(a), dy = Math.sin(a), h = reach(q.x, q.y, dx, dy, 90); if (h < 90) for (const b of new Set(frontAt(q.x + dx * h, q.y + dy * h) || blocksAt(q.x + dx * (h + .6), q.y + dy * (h + .6)))) n[b] = (n[b] || 0) + Math.min(1, 9 / h); } mL = Object.keys(n).filter(b => b !== n0 && b !== "city" && n[b] > (mob && n0 === "gate" && Math.cos(q.a) > .8 ? 5 : 1.2) && C.chunks[b]).sort((a, b) => n[b] - n[a]).slice(0, mob ? 1 : 2); const o = mateOld(k, n0); if (!mL.length && o) mL = [o]; return mL; };
function load(k) { const n0 = C.own[k] || k, o = lite ? [n0, "city", ...mate(k)] : [n0, ...around(k)]; let pr = Promise.resolve(); for (const n of o) if (C.chunks[n]) pr = pr.then(() => chunk(n).p).catch(e => { console.warn("chunk", n, e); delete chunks[n]; }); return pr; }

const SWAY = 32;
function loop(t) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; if (!vis || lost || !ready) return; if (hold) { const v = hold * dt * 2.1; if (!move(Math.cos(q.a) * v, Math.sin(q.a) * v) && !calm) { const w = .02; for (const g of [.5, -.5, .9, -.9]) if (walk(q.x + Math.cos(q.a + g) * .5 * hold, q.y + Math.sin(q.a + g) * .5 * hold)) { q.a += Math.sign(g) * w * hold; break; } } near(); }
  if (route) { const n = route[0], dx = n[0] - q.x, dy = n[1] - q.y, d = Math.hypot(dx, dy), v = dt * (route.fast ? 5.2 : 3); if (d < v) { q.x = n[0]; q.y = n[1]; route.shift(); if (!route.length) { const e = route.end; route = null; e?.(); } } else { q.x += dx / d * v; q.y += dy / d * v; if (route.turn !== false && d > .3) q.a += wrap(Math.atan2(dy, dx) - q.a) * Math.min(1, dt * 4); } near(); }
  const k = calm ? 1 : 1 - Math.exp(-dt * 9); let ch = 0; for (const f of ["x", "y", "t"]) { const d = q[f] - p[f]; if (Math.abs(d) > 1e-4) { p[f] += d * k; ch = 1; } else p[f] = q[f]; } const da = wrap(q.a - p.a); if (Math.abs(da) > 1e-4) { p.a += da * k; ch = 1; } else p.a = q.a; if (fade > 0 && !fadeHold) { fade = Math.max(0, fade - dt * 2.6); ch = 1; }
  // 缩成一条时镜头左右轻移（近的动得多、远的动得少），约半分钟后停；慢的机器不做
  const s0 = ox, free = s => walk(p.x + Math.sin(p.a) * s, p.y - Math.cos(p.a) * s); if (swayOn && !document.querySelector("dialog[open]") && !calm && !low && swSlow < 40 && !fadeHold) { swT += dt; swSlow = dt > .045 ? swSlow + 1 : Math.max(0, swSlow - .5); } else if (!swayOn) swT = SWAY; const amp = swayOn && !(free(.34) && free(-.34)) ? .1 : .34, tx = swT < SWAY ? Math.sin(swT * .5) * amp * Math.min(1, swT / 3, (SWAY - swT) / 4) : 0; ox += (tx - ox) * (swayOn ? 1 - Math.exp(-dt * 14) : 1 - Math.exp(-dt * 8)); if (Math.abs(ox) < 2e-4 && !tx) ox = 0; if (Math.abs(ox - s0) > 1e-5) ch = ch || 2;
  if (dirty) post.fresh = true; if (ch || dirty || still < 40) { dirty = false; lastDraw = t; const ey = EYE + gh(p.x, p.y), X = p.x + Math.sin(p.a) * ox, Y = p.y - Math.cos(p.a) * ox; cam.position.set(X, ey, -Y); const c = Math.cos(p.t); cam.lookAt(X + Math.cos(p.a) * c, ey + Math.sin(p.t), -(Y + Math.sin(p.a) * c)); cam.updateMatrixWorld(); draw(t); if (ch !== 2) gauge(dt, ch); }
}
let scale = 1, lastDraw = 0, fadeHold = false, slow = 0; function gauge(dt, ch) { if (!ch || O.pr || scale < .6) return; slow = dt > .036 ? slow + 1 : Math.max(0, slow - .6); if (slow > 30) { scale *= .82; slow = 0; size(); } }
function ray(x, y) { const b = canvas.getBoundingClientRect(), n = new T.Vector2((x - b.left) / b.width * 2 - 1, 1 - (y - b.top) / b.height * 2), rc = new T.Raycaster(); rc.setFromCamera(n, cam); return { o: rc.ray.origin, d: rc.ray.direction }; }
function hit(x, y) { if (!ready) return {}; const { o, d } = ray(x, y), ox = o.x, oy = -o.z, dx = d.x, dy = -d.z; let best = 1e9, r = {}; for (const f of C.faces) { const ux = f.b[0] - f.a[0], uy = f.b[1] - f.a[1], den = dx * uy - dy * ux; if (Math.abs(den) < 1e-6) continue; const wx = f.a[0] - ox, wy = f.a[1] - oy, t = (wx * uy - wy * ux) / den, s = (wx * dy - wy * dx) / den, z = o.y + d.y * t; if (t > .05 && t < best - .02 && s >= 0 && s <= 1 && z >= 0 && z <= f.h) { best = t; r = { f, z }; } } for (const s of C.signs) { const w = V3(...s.p), v = w.clone().sub(o), t = v.dot(d); if (t < .2 || t > best + .4 || t > 26) continue; if (v.addScaledVector(d, -t).length() < s.r) { best = t; r = { id: s.id }; } } if (d.y < -.02) { let t = (gh(p.x, p.y) - o.y) / d.y; const z2 = gh(ox + dx * t, oy + dy * t); t = (z2 - o.y) / d.y; if (t > 0 && t < best) r = { g: [ox + dx * t, oy + dy * t], t }; }
  if (r.f && r.f.bars.length) { const B = r.f.bars.map(O.bar), up = r.z > r.f.H1; r.id = (B.find(b => up ? !/^1|^B/.test(b.f) : /^1|^B/.test(b.f)) || B[0]).id; } return r; }

return {
  async init(c, o) {
    if (!window.THREE || !window.DecompressionStream) return false; T = window.THREE; O = o; lite = !!o.lite; canvas = c; O.base ||= ""; const gl = c.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance", stencil: false }); if (!gl) return false;
    try { R = new T.WebGLRenderer({ canvas: c, context: gl, antialias: false }); } catch { return false; } R.autoClear = false; R.outputEncoding = T.LinearEncoding; R.setClearColor(0x05070d, 1); if (!R.extensions.get("EXT_color_buffer_float") && !R.extensions.get("EXT_color_buffer_half_float")) return false; calm = matchMedia("(prefers-reduced-motion:reduce)").matches; mob = matchMedia("(pointer:coarse)").matches; low = !O.pr && ((navigator.deviceMemory || 8) <= 3); S = new T.Scene(); S.autoUpdate = true; cam = new T.PerspectiveCamera(60, 1, .06, 900); mkPost();
    U = { skyC: { value: new T.Vector3(1, 1, 1) }, sunC: { value: new T.Vector3() }, sunD: { value: new T.Vector3(0, 1, 0) }, fogC: { value: new T.Vector3() }, night: { value: 0 }, tw: { value: 0 }, time: { value: 0 }, fr: { value: 0 }, sm: { value: new T.Matrix4() }, shm: { value: null }, shS: { value: new T.Vector2() }, shOn: { value: 0 }, top: { value: new T.Color() }, hor: { value: new T.Color() }, probe0: { value: null } }; U.probe0.value = px(120, 120, 125);
    { const g = new T.SphereGeometry(700, 32, 20), m = new T.RawShaderMaterial({ glslVersion: T.GLSL3, side: T.BackSide, depthWrite: false, vertexShader: `precision highp float;uniform mat4 viewMatrix,projectionMatrix,modelMatrix;in vec3 position;out vec3 d;void main(){d=position;vec4 a=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=a.xyww;}`, fragmentShader: SKYF, uniforms: U }); sky = new T.Mesh(g, m); sky.frustumCulled = false; sky.renderOrder = -5; sky.userData.shadow = false; S.add(sky); }
    try { C = await file("city.json").then(r => r.json()); } catch (e) { console.error("city", e); return false; } { const D = C.doors || [], away = new Set(D.flatMap(f => f.bars)); C.faces = [...D, ...C.fronts.map(f => f.bars.some(b => away.has(b)) ? { ...f, bars: f.bars.filter(b => !away.has(b)) } : f)]; } /* doors：入口不在自己那幅牆的店 */ { const W = C.walk, d = atob(W.d), a = new Uint8Array(W.w * W.h); for (let i = 0; i < a.length; i++) a[i] = d.charCodeAt(i >> 3) >> (i & 7) & 1; W.d = a; }
    { const n = new T.DepthTexture(1, 1, T.UnsignedIntType), d = new T.WebGLRenderTarget(1, 1); d.depthTexture = n; R.setRenderTarget(d); R.clear(); R.setRenderTarget(null); const t = R.properties.get(n).__webglTexture; gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); R.state.reset(); U.shm.value = n; }
    size(); new ResizeObserver(() => { size(); if (ready && !lost && vis) { dirty = true; draw(performance.now()); } }).observe(c); new IntersectionObserver(e => { vis = e[0].isIntersecting; dirty = true; }).observe(c); document.addEventListener("visibilitychange", () => dirty = true); c.addEventListener("webglcontextlost", e => { e.preventDefault(); lost = true; O.onLost(); });
    let dn = null; c.addEventListener("pointerdown", e => { dn = { x: e.clientX, y: e.clientY, a: q.a, t: q.t, m: 0, id: e.pointerId, touch: e.pointerType === "touch" }; if (!dn.touch) try { c.setPointerCapture(e.pointerId); } catch {} }); c.addEventListener("pointermove", e => { if (dn && e.pointerId === dn.id) { const dx = e.clientX - dn.x, dy = e.clientY - dn.y; dn.m = Math.max(dn.m, Math.hypot(dx, dy)); if (dn.m > 6) { if (route) route = null; const f = cam.fov * Math.PI / 180 / c.clientHeight * 1.15; q.a = dn.a + dx * f; if (!dn.touch || Math.abs(dx) > 0) q.t = cl(dn.t + (dn.touch ? 0 : dy * f), -.7, 1.1); near(); } } else if (!dn && e.pointerType === "mouse") { const h = hit(e.clientX, e.clientY), b = c.getBoundingClientRect(); c.style.cursor = h.id ? "pointer" : "grab"; O.onHover(h.id, e.clientX - b.left, e.clientY - b.top); } });
    const up = e => { if (dn && dn.m <= 6 && e.type === "pointerup") { const h = hit(e.clientX, e.clientY); if (h.id) O.onPick(h.id); else if (h.g && h.t < 30) { const r = path(...h.g); if (r && r.length > 1) { r.shift(); route = r; } } } dn = null; }; c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up); c.addEventListener("pointerleave", () => O.onHover(null));
    c.addEventListener("keydown", e => { const k = { ArrowUp: 1, w: 1, ArrowDown: -1, s: -1 }[e.key]; if (k) { hold = k; route = null; e.preventDefault(); } else if (/^(ArrowLeft|a)$/.test(e.key)) { q.a += .16; near(); e.preventDefault(); } else if (/^(ArrowRight|d)$/.test(e.key)) { q.a -= .16; near(); e.preventDefault(); } }); c.addEventListener("keyup", e => { if (/^(ArrowUp|ArrowDown|w|s)$/.test(e.key)) hold = 0; }); c.addEventListener("blur", () => hold = 0);
    light(); setInterval(() => { if (hour == null) light(); }, 3e4); requestAnimationFrame(loop); return true;
  },
  // 去某条街的起点；k = gate 时站在拱牌外面
  sway(on) { swayOn = on; if (on) { swT = 0; swSlow = 0; } },
  full() { if (!lite) return; lite = false; if (C && ready && cur) load(cur); },
  async go(k, x) { const s = C.spots[k] || C.spots.gate; await this.at(...s, true); },
  async at(x, y, a, t = 0, jump = true) { route = null; const far = Math.hypot(x - q.x, y - q.y) > 9; if (jump && far && ready) { fadeHold = true; fade = 1; dirty = true; } q.x = x; q.y = y; q.a = a; q.t = t; if (far || !ready) Object.assign(p, q); near(true); const k = spotOf(x, y); const own = C.own[k] || k, me = this.turnN = (this.turnN || 0) + 1; try { await chunk(own).p; } catch { if (!ready) { delete chunks[own]; setTimeout(() => me === this.turnN && this.at(x, y, a, t, jump), 4000); return; } } /* 第一段街未載到：留着照片，四秒後再試（介面修正 R18） */ const tx = chunks[own]?.tex; if (fadeHold && tx) await Promise.race([tx, new Promise(r => setTimeout(r, 1500))]); ready = true; fadeHold = false; dirty = true; if (!mob || q.x !== shAt[0] || q.y !== shAt[1]) shadowDirty = true; aeNow = true; const all = load(k).then(() => Promise.all(Object.values(chunks).map(c => c.tex))).then(() => { aeNow = true; dirty = true; }); O.onReady?.(all); },
  focus(id) { const f = C.faces.find(f => f.bars.includes(id)); if (!f) return; const s = C.signs.find(s => s.id === id), mx = (f.a[0] + f.b[0]) / 2, my = (f.a[1] + f.b[1]) / 2, w = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]), ux = (f.b[0] - f.a[0]) / w, uy = (f.b[1] - f.a[1]) / w, nx = uy, ny = -ux, hi = s ? s.p[2] : 1.6; let best = null; for (const side of [1, -1]) for (const d of [2.3, 2, 1.7, 1.4]) for (const l of [1.9, 1.5, 1.1, .7]) { const x = mx + nx * d + ux * l * side, y = my + ny * d + uy * l * side; if (!best && walk(x, y)) best = [x, y]; } best ||= [mx + nx * 1.1, my + ny * 1.1]; const tx = s ? (s.p[0] + mx) / 2 : mx, ty = s ? (s.p[1] + my) / 2 : my, a = Math.atan2(ty - best[1], tx - best[0]), D = Math.hypot(tx - best[0], ty - best[1]), t = cl(Math.atan2((hi > 3.4 ? hi * .8 : 1.75) - EYE, D), -.1, .8); if (Math.hypot(best[0] - q.x, best[1] - q.y) < 7 && ready) { const r = path(...best); if (r && r.length > 1) { r.shift(); route = r; route.turn = false; q.a = a; q.t = t; near(true); return; } } this.at(...best, a, t); },
  route(id, from) { const f = C.faces.find(f => f.bars.includes(id)); if (!f) return null; const g = from && C.faces.find(f => f.bars.includes(from)), gw = g && Math.hypot(g.b[0] - g.a[0], g.b[1] - g.a[1]), s = g ? [(g.a[0] + g.b[0]) / 2 + (g.b[1] - g.a[1]) / gw * .9, (g.a[1] + g.b[1]) / 2 - (g.b[0] - g.a[0]) / gw * .9] : C.spots.gate, o = { ...q }; Object.assign(q, { x: s[0], y: s[1] }); const mx = (f.a[0] + f.b[0]) / 2, my = (f.a[1] + f.b[1]) / 2, w = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]), r = path(mx + (f.b[1] - f.a[1]) / w * .9, my - (f.b[0] - f.a[0]) / w * .9); Object.assign(q, o); if (!r) return null; let m = 0; for (let i = 1; i < r.length; i++) m += Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1]); return { p: r, m, c: [mx, my] }; },
  hold(v) { hold = v; if (v) route = null; }, turn(v) { q.a += v; near(); }, time(h) { hour = h; light(); aeNow = true; }, shift(v) { off = v; size(); }, view(o) { Object.assign(q, o); Object.assign(p, q); near(true); dirty = true; aeNow = true; }, refresh() { dirty = true; },
  // 给某家店拍一张门面：另摆机位、固定晚上八点，拍完把街景还原
  async portrait(id, w = 720, h = 900, at = 20) {
    const f = C?.faces.find(f => f.bars.includes(id)); if (!f || !ready || lost) return null; const mx = (f.a[0] + f.b[0]) / 2, my = (f.a[1] + f.b[1]) / 2, k = spotOf(mx, my); try { const c = chunk(C.own[k] || k); await c.p; await Promise.race([c.tex, new Promise(r => setTimeout(r, 8000))]); } catch { return null; }
    const L = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]), ux = (f.b[0] - f.a[0]) / L, uy = (f.b[1] - f.a[1]) / L, nx = uy, ny = -ux, sg = C.signs.find(s => s.id === id), cx = sg ? mx * .45 + (sg.p[0] - nx * .3) * .55 : mx, cy = sg ? my * .45 + (sg.p[1] - ny * .3) * .55 : my, hi = sg ? sg.p[2] : 2.2, door = C.doors?.some(d => d.bars.includes(id)), flat = door || sg && (sg.p[0] - mx) * nx + (sg.p[1] - my) * ny < .3; let b = null; // flat：招牌贴在墙上，斜看会扁掉，改成站近一点、正一点；入口在另一幅墙的店也站到门前
    // 机位逐个打分：越靠前的站位越好，别家招牌挡住这家招牌就扣分
    const hid = (x, y) => { if (!sg) return 0; const ax = sg.p[0] - x, ay = sg.p[1] - y, D = Math.hypot(ax, ay), az = Math.atan2(ay, ax), el = Math.atan2(hi - EYE, D); let c = 0; for (const o of C.signs) { if (o === sg) continue; const dx = o.p[0] - x, dy = o.p[1] - y, d = Math.hypot(dx, dy); if (d > D - .1 || d < .05) continue; let da = Math.abs(Math.atan2(dy, dx) - az); if (da > Math.PI) da = 2 * Math.PI - da; const de = Math.abs(Math.atan2(o.p[2] - EYE, d) - el), w = o.r / d + sg.r / D; if (da < w && de < w) c += 1 + 3 * (1 - Math.max(da, de) / w); else if (da < .62 && o.r / d > sg.r / D * 1.05) c += .9; } return c; };
    let bs = 1e9; (door ? [1.1, .7, 1.5] : flat ? [1.5, 1.2, .9, .6, 1.9] : [3.5, 3, 2.5, 2, 1.5]).forEach((l, i) => (door ? [3.2, 2.8, 2.4, 2, 1.7, 1.4, 1.1] : flat ? [2.5, 2.2, 1.9, 1.6, 1.3, 1] : [2.1, 1.8, 1.5, 1.25, 1]).forEach((d, j) => [1, -1].forEach((s, m) => { const x = cx + ux * l * s + nx * d, y = cy + uy * l * s + ny * d, z = i * .5 + j * .14 + m * .05; if (z >= bs || !walk(x, y)) return; const q = z + hid(x, y); if (q < bs) { bs = q; b = [x, y]; } }))); b ||= [mx + nx * 1.2, my + ny * 1.2];
    const tx = cx + nx * .25, ty = cy + ny * .25, D = Math.hypot(tx - b[0], ty - b[1]), v = { x: b[0], y: b[1], a: Math.atan2(ty - b[1], tx - b[0]), t: cl(Math.atan2(cl(hi * .52 + .75, 1.75, 2.9) - EYE, D), 0, .5) }, sp = { ...p }, sq = { ...q }, sh = hour, sf = fade, so = off, c = document.createElement("canvas"); c.width = w; c.height = h;
    mute = true; hour = at; off = 0; fade = 0; Object.assign(p, v); Object.assign(q, v); light(); shadowDirty = true; size({ w, h, fov: 64 }); aeNow = true; const t0 = performance.now(); let n = 0;
    try { do { const ey = EYE + gh(p.x, p.y), k = Math.cos(p.t); cam.position.set(p.x, ey, -p.y); cam.lookAt(p.x + Math.cos(p.a) * k, ey + Math.sin(p.t), -(p.y + Math.sin(p.a) * k)); cam.updateMatrixWorld(); if (n < 3) aeNow = true; draw(performance.now()); n++; } while (n < 3 || (n < (O.shots || 28) && performance.now() - t0 < (O.shotMs || 500))); c.getContext("2d").drawImage(canvas, 0, 0, w, h); }
    finally { hour = sh; off = so; fade = sf; Object.assign(p, sp); Object.assign(q, sq); light(); mute = false; shadowDirty = true; size(); aeNow = true; dirty = true; seenAt = null; const ey = EYE + gh(p.x, p.y), k = Math.cos(p.t); cam.position.set(p.x, ey, -p.y); cam.lookAt(p.x + Math.cos(p.a) * k, ey + Math.sin(p.t), -(p.y + Math.sin(p.a) * k)); cam.updateMatrixWorld(); draw(performance.now()); } return c;
  },
  shot(w = 640) { if (!ready) return null; draw(performance.now()); const c = document.createElement("canvas"); c.width = w; c.height = Math.round(w * canvas.height / canvas.width); c.getContext("2d").drawImage(canvas, 0, 0, c.width, c.height); return c; },
  get street() { return cur; }, get busy() { return pend > 0; }, get dbg() { return { still, frame, dirty, scale, sh: U.shOn.value, sd: shadowDirty, same: post.fresh, n: frame, ch: Object.values(chunks).map(c => c.k + (c.on ? 1 : 0)).join() }; }, get env() { return E; }, get pos() { return q; }, get data() { return C; }, stat() { R.info.reset(); R.info.autoReset = false; draw(performance.now()); const r = R.info.render, o = { calls: r.calls, tri: r.triangles, tex: R.info.memory.textures }; R.info.autoReset = true; return o; }
};
})();
