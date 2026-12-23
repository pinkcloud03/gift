(()=>{
const $=id=>document.getElementById(id),R=(a=1,b=0)=>b+Math.random()*(a-b),TAU=Math.PI*2;
const fx=$('fx'),c=fx.getContext('2d'),fr=$('frost'),f=fr.getContext('2d');
const low=innerWidth<700||(navigator.hardwareConcurrency||8)<=4,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const flakes=Array.from({length:32},(_,i)=>{const m=new Image(),o=document.createElement('canvas');o.width=o.height=128;m.onload=()=>{const x=o.getContext('2d');x.drawImage(m,0,0,128,128);x.globalCompositeOperation='source-atop';x.fillStyle='#fff3dcbb';x.fillRect(0,0,128,128)};m.src=`assets/snowflakes/snowflake_${String(i+1).padStart(2,'0')}.png`;return o});
let W,H,D,state='GIFT',t0=0,now=0,last=0,boost=0,snow=[],sparks=[],rings=[];
const HINT={MESSAGE:'vì bạn xứng đáng xin tài trợ chương trình này :>',HEART:'định tặng quà mà quên mình là món quà tuỵt nhất ời ><'};
function go(s){if(s!=='MESSAGE')$('dtap')?.classList.remove('show');state=s;t0=now;document.body.dataset.s=s;$('hint').textContent=HINT[s]||'';$('again').hidden=s!=='HEART';if(s==='MESSAGE')frost()}

/* sound: background music + synthesized bells, on by default */
const bgm=$('bgm')||new Audio('assets/audio/music.mp3');bgm.loop=true;bgm.volume=.6;
let ac,on=true;
function chime(n=4){if(!on||!ac)return;for(let i=0;i<n;i++){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.13;o.frequency.value=[1047,1319,1568,2093][i%4];g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+1.2);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.3)}}
function play(){if(!on)return;ac=ac||new AudioContext();ac.resume();if(bgm.paused)bgm.play().catch(()=>{})}
$('snd').textContent='Sound on';
bgm.play().catch(()=>{});
for(const ev of['pointerdown','pointerup','keydown'])addEventListener(ev,e=>{if(e.target!==$('snd'))play()});
$('snd').onclick=()=>{if(on&&bgm.paused){play();return}on=!on;on?play():bgm.pause();$('snd').textContent=on?'Sound on':'Sound off'};

/* snow: flake i uses image i%32, so all 32 shapes appear */
let fid=0,gold=[],queue=0,src0={x:0,y:0};
function flake(x,y,vx,vy,burst){const z=R(1,.25),i=fid++%32,au=Math.random()<(burst?.38:.12);return{img:flakes[i],x,y,vx,vy,z,burst,s:burst?(low?R(95,30):R(165,45))*(.5+z*.5):16+z*z*R(40,12),a:R(TAU),va:R(1.4,-1.4),p:R(TAU),fall:burst?H*R(.62,.36):30+z*R(110,50)}}
function ambient(){for(let i=0;i<(low?50:90);i++)snow.push(flake(R(W),R(-20,-H),0,0,false))}
function explode(){const r=$('gift').getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height*.45;ambient();
 for(let i=0,n=calm?200:low?850:3000;i<n;i++){const tx=R(W*1.2,-W*.2),ty=R(H*1.1,-H*.22);snow.push(flake(x,y,(tx-x)*R(2.3,2),(ty-y)*R(2.3,2),true))}}
function drawSnow(dt){const wind=Math.sin(now*.23)*18;
 for(let i=snow.length-1;i>=0;i--){const p=snow[i],k=Math.exp(-2.1*dt),ramp=Math.min(1,Math.max(0,(now-(p.born??=now)-1.7)/1.2));p.vx*=k;p.vy*=k;
  p.x+=(p.vx+wind*p.z+Math.sin(now*1.3+p.p)*22*p.z)*dt;p.y+=(p.vy+p.fall*(p.burst?ramp:1)*(1+boost*1.5))*dt;p.a+=p.va*dt;
  if(p.y>H+100){if(p.burst){snow.splice(i,1);continue}p.y=-40;p.x=R(W)}
  if(!p.burst)p.x=(p.x+W)%W;
  c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(.55+.45*Math.abs(Math.cos(now*.8+p.p)),1);
  c.globalAlpha=(.25+.75*p.z)*(.85+.15*Math.sin(now*3+p.p));
  if(p.img.complete!==false)c.drawImage(p.img,-p.s/2,-p.s/2,p.s,p.s);c.restore()}}
function spark(x,y,n,v){for(let i=0;i<n;i++){const a=R(TAU),s=R(v);sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:R(1.4,.5),r:R(2.4,.6)})}}
function drawFx(dt){c.fillStyle='#ffedbc';
 sparks=sparks.filter(p=>(p.l-=dt)>0);for(const p of sparks){p.x+=p.vx*dt;p.y+=p.vy*dt;c.globalAlpha=Math.min(1,p.l);c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill()}
 rings=rings.filter(r=>(r.t+=dt)<1.2);c.strokeStyle='#fff3cf';c.lineWidth=2;for(const r of rings){c.globalAlpha=1-r.t/1.2;c.beginPath();c.arc(r.x,r.y,r.t*260,0,TAU);c.stroke()}c.globalAlpha=1}

function lights(){const w=Math.max(W,H*783/402),h=w*402/783,ox=H>W?W/2-.3*w:(W-w)/2,oy=H-h;
 [[160,32],[150,75],[120,125],[185,120],[95,195],[170,200],[215,215],[70,265],[150,270],[60,330],[190,325],[260,330],[298,234],[340,240],[765,170]].forEach(([x,y],i)=>{const X=ox+x/783*w,Y=oy+y/402*h,r=w/110,g=c.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'#ffd88a');g.addColorStop(1,'#ffd88a00');c.globalAlpha=.2+.3*Math.sin(now*2+i*2.3)**2;c.fillStyle=g;c.fillRect(X-r,Y-r,r*2,r*2)});c.globalAlpha=1}
/* frosted glass over the message */
let prev=null;
function frost(){f.clearRect(0,0,W,H);f.globalCompositeOperation='source-over';const b=$('msg').getBoundingClientRect(),r=Math.max(38,b.height*.5);
 const puff=(x,y,s,col,a)=>{const g=f.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,col+'ff');g.addColorStop(a,col+'f5');g.addColorStop(1,col+'00');f.fillStyle=g;f.fillRect(x-s,y-s,s*2,s*2)};
 for(let x=b.left;x<=b.right;x+=r*.55)for(const k of[0,1])puff(x+R(8,-8),b.top+b.height*k+R(8,-8),r*R(1.15,.85),k?'#eadfd2':'#f8f1e6',.4);
 for(let x=b.left;x<=b.right;x+=r*.4){puff(x,b.top+b.height/2,r*1.2,'#f4ece0',.65);puff(x+R(20,-20),b.top+b.height*R(1.25,-.25),r*R(.9,.5),'#fbf6ec',.3)}prev=null}
function wipe(x,y){const r=low?34:50,a=prev||{x,y},n=Math.max(1,Math.ceil(Math.hypot(x-a.x,y-a.y)/8));f.globalCompositeOperation='destination-out';
 for(let i=1;i<=n;i++){const X=a.x+(x-a.x)*i/n,Y=a.y+(y-a.y)*i/n,g=f.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'#000c');g.addColorStop(1,'#0000');f.fillStyle=g;f.fillRect(X-r,Y-r,r*2,r*2)}
 f.globalCompositeOperation='source-over';prev={x,y};if(Math.random()<.35)spark(x+R(20,-20),y+R(20,-20),1,30)}

/* text -> particles -> 3D heart, animated on the GPU */
const ren=new THREE.WebGLRenderer({canvas:$('gl'),alpha:true}),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,1,9000);
const U={t:{value:0},d:{value:0},m:{value:0},s:{value:1},px:{value:1},hit:{value:new THREE.Vector2()},ht:{value:9},o:{value:new THREE.Vector3()},cz:{value:1}};
const mat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,
vertexShader:`attribute vec3 heart,n;attribute vec4 r;attribute float au;uniform float t,d,m,s,px,ht,cz;uniform vec2 hit;uniform vec3 o;varying float a,g,li,rot;
void main(){float k=smoothstep(r.x*.35,r.x*.35+.65,d),q=smoothstep(r.y*.4,r.y*.4+.6,m);
vec3 p=position+vec3(cos(r.z*6.28),sin(r.z*6.28)+.3,r.w-.5)*k*(25.+r.y*80.);
float w=sin(t*.5)*.65,c=cos(w),e=sin(w);mat3 M=mat3(c,0.,-e,0.,1.,0.,e,0.,c);
vec3 h=M*heart*s*(.8+.2*q)*(1.+.04*pow(max(sin(t*2.6),0.),6.))+vec3(sin(t*1.3+r.x*40.),cos(t*1.1+r.y*40.),sin(t+r.z*40.))*2.5+o;
li=mix(1.,.65+.55*max(dot(M*n,normalize(vec3(-.45,.55,.7))),0.),q);
p=mix(p,h,q);vec2 v=p.xy-hit;float l=length(v);p.xy+=v/(l+1.)*70.*exp(-l/140.)*sin(min(ht*2.5,3.14));
vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;g=au;rot=r.z*6.28+t*(r.x-.5);
a=.7+.3*pow(abs(sin(t*(1.+r.x*2.)+r.y*30.)),3.);gl_PointSize=(4.+pow(r.w,3.)*9.)*px*(-cz/mv.z);}`,
fragmentShader:`varying float a,g,li,rot;void main(){vec2 u=gl_PointCoord-.5;float l=length(u),th=atan(u.y,u.x)+rot;
float f=max(smoothstep(.22,.08,l),pow(abs(cos(3.*th)),10.)*smoothstep(.5,.3,l));
gl_FragColor=vec4(mix(vec3(1.),vec3(1.,.78,.32),g)*li,f*a);}`});
let pts;
function dissolve(){const o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d',{willReadFrequently:true});x.textAlign='right';x.textBaseline='middle';
 ['l1','l2'].forEach((id,i)=>{const e=$(id),b=e.getBoundingClientRect(),s=getComputedStyle(e);x.font=`${s.fontStyle} ${s.fontSize} ${s.fontFamily}`;x.fillStyle=i?'#00f':'#f00';x.fillText(e.textContent,b.right-parseFloat(s.paddingRight),b.top+b.height/2)});
 const data=x.getImageData(0,0,W,H).data,src=[];for(let y=0;y<H;y+=2)for(let X=0;X<W;X+=2){const j=(y*W+X)*4;if(data[j+3]>110)for(let k=data[j+2]>data[j]?3:1;k--;)src.push([X-W/2,H/2-y,data[j+2]>data[j]?1:0])}
 const b=$('msg').getBoundingClientRect(),S=Math.max(90,Math.min(b.width*.22,H*.19,W*.34));
 U.s.value=S/1.15;U.o.value.set(Math.max(S*1.1-W/2,Math.min(W/2-S*1.1,b.left+b.width/2-W/2)),Math.min(H/2-S*1.4,H/2-b.top-b.height/2),0);
 const F=(x,y,z)=>(x*x+2.25*z*z+y*y-1)**3-x*x*y**3-.1125*z*z*y**3;
 const n=low?5000:11000,P=new Float32Array(n*3),T=new Float32Array(n*3),N=new Float32Array(n*3),Q=new Float32Array(n*4),A=new Float32Array(n);
 for(let i=0;i<n;i++){const s=src[Math.random()*src.length|0]||[0,0,0];P.set([s[0],s[1],0],i*3);A[i]=s[2];
  let X,Y,Z,v,edge=i%3>0;do{X=R(1.2,-1.2);Y=R(1.3,-1.05);Z=R(.7,-.7);v=F(X,Y,Z)}while(v>0||(edge&&F(X*1.12,Y*1.12,Z*1.12)<0));
  T.set([X,Y-.1,Z],i*3);const h=.01,g=[F(X+h,Y,Z)-v,F(X,Y+h,Z)-v,F(X,Y,Z+h)-v],L=Math.hypot(...g)||1;N.set(g.map(q=>q/L),i*3);Q.set([R(),R(),R(),R()],i*4)}
 const g=new THREE.BufferGeometry();for(const[k,v,m]of[['position',P,3],['heart',T,3],['n',N,3],['r',Q,4],['au',A,1]])g.setAttribute(k,new THREE.BufferAttribute(v,m));
 pts=new THREE.Points(g,mat);pts.frustumCulled=false;scene.add(pts);U.d.value=U.m.value=0;go('DISSOLVE');chime(6)}
function clear3d(){if(pts){scene.remove(pts);pts.geometry.dispose();pts=null}ren.clear()}

/* input */
let down=null,tap=null;
addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON')return;down={x:e.clientX,y:e.clientY};prev=null;const x=e.clientX,y=e.clientY;
 if(state==='SNOW'){boost=1;rings.push({x,y,t:0});for(const p of snow){const dx=p.x-x,dy=p.y-y,l=Math.hypot(dx,dy)+1,F=600*Math.exp(-l/220);p.vx+=dx/l*F;p.vy+=dy/l*F}spark(x,y,20,200);chime(2)}
 if(state==='MESSAGE')wipe(x,y);
 if(state==='HEART'){rings.push({x,y,t:0});spark(x,y,70,320);U.hit.value.set(x-W/2,H/2-y);U.ht.value=0;chime(3)}});
addEventListener('pointermove',e=>{if(state==='MESSAGE')wipe(e.clientX,e.clientY)});
addEventListener('pointerup',e=>{if(!down||state!=='MESSAGE'||now-t0<1)return;const x=e.clientX,y=e.clientY;prev=null;
 if(Math.hypot(x-down.x,y-down.y)>10)return;const b=$('msg').getBoundingClientRect();
 if(x<b.left-30||x>b.right+30||y<b.top-30||y>b.bottom+30)return;
 if(tap&&now-tap.t<.45&&Math.hypot(x-tap.x,y-tap.y)<40){tap=null;dissolve()}else tap={x,y,t:now}});
const imgs=[...$('gift').children];
$('gift').onclick=()=>{if(state!=='GIFT')return;go('OPENING');chime(6);[1,2,3].forEach((k,i)=>setTimeout(()=>{imgs[k].style.opacity=1;if(k>1)imgs[k-1].style.opacity=0;imgs[0].style.opacity=0},i*500))};
$('again').onclick=()=>{clear3d();snow=[];imgs.forEach((m,i)=>m.style.opacity=i?0:1);go('GIFT')};

let checked=0;
addEventListener('pointermove',()=>{
  if(state!=='MESSAGE'||now-checked<.2)return;
  checked=now;
  const b=$('msg').getBoundingClientRect();
  const d=f.getImageData(b.left*D,b.top*D,b.width*D,b.height*D).data;
  let n=0,t=0;
  for(let i=3;i<d.length;i+=64){t++;if(d[i]<128)n++}
  if(n>t*.5)$('dtap')?.classList.add('show');
});
function size(){W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio,2);for(const e of[fx,fr]){e.width=W*D;e.height=H*D;e.getContext('2d').setTransform(D,0,0,D,0,0)}
 ren.setPixelRatio(D);ren.setSize(W,H,false);cam.aspect=W/H;cam.position.z=H/2/Math.tan(Math.PI/8);cam.updateProjectionMatrix();U.cz.value=cam.position.z;U.px.value=D;if(state==='MESSAGE')frost();if(state==='HEART'||state==='DISSOLVE'){/* heart rescales itself */}}
addEventListener('resize',size);size();

/* single animation loop + state timing */
function loop(ms){requestAnimationFrame(loop);now=ms/1000;const dt=Math.min(.05,now-last);last=now;const age=now-t0;boost*=Math.exp(-dt);
 c.clearRect(0,0,W,H);
 if(state==='GIFT'&&Math.random()<.12){const r=$('gift').getBoundingClientRect();spark(R(r.right,r.left),R(r.bottom,r.top),1,15)}
 if(state==='OPENING'&&age>1.5){explode();go('SNOW')}
 if(state==='SNOW'&&age>1.5)go('MESSAGE');
 if(state!=='GIFT'&&state!=='OPENING'&&state!=='SNOW')lights();
 drawSnow(dt);drawFx(dt);
 if(pts){U.t.value=now;U.ht.value+=dt;U.d.value=Math.min(1,age/2.2);if(state==='DISSOLVE'){if(age>2.2){go('HEART');U.d.value=1}}else{U.d.value=1;U.m.value=Math.min(1,age/4)}ren.render(scene,cam)}}
document.fonts.load("40px 'Great Vibes'").catch(()=>{});requestAnimationFrame(loop);
})();
