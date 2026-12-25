// Gameena Wish Run 3D: the game itself. He runs towards -z; "s" is how far along the track something is.
{
const $=i=>document.getElementById(i),cv=$('cv'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LANE=1.95,ROW=12,HS=.3,GAP=4.6;
// Track rows, left/middle/right. C crate  W tall block  m mosquito  G gift in the air  o line of stars  A arc of stars  === river
const LV=[
 {n:'Moonlight Garden',v:11,sky:['#0b0d3a','#3a2a78','#c0588e'],fog:'#7a3f86',path:'#b97a4c',edge:'#ffd98a',side:'#1f7a58',water:'#3fb6ff',sun:'#ffe2c4',hemi:['#8f86ff','#3a7a5c'],
  t:'... .o. o.. ..o .C. .G. ..C o.C .m. .A. === .o. C.C .G. WoW ..m m.. A.A === .G. WCW oC. .m. .A. === GoG ...'},
 {n:'Desert Sunrise',v:12.6,sky:['#3a2f86','#e0647e','#ffc26a'],fog:'#f0956c',path:'#c9764a',edge:'#ffe0a3',side:'#f0b266',water:'#2fd0c4',sun:'#ffdca0',hemi:['#ffc9a0','#b0683c'],
  t:'... .o. W.W .m. === oGo C.C WW. .AW mom === .G. CCC .o. W.m m.W .A. === === .G. WCW oWo m.m .G. CCC === .A. G.G ...'},
 {n:'Arcade City',v:14.2,sky:['#05071f','#1a1c66','#6a35b0'],fog:'#3a2a86',path:'#3b3488',edge:'#5fe3ff',side:'#1a1c54',water:'#ff4fa0',sun:'#d8ccff',hemi:['#8f8bff','#2a1f66'],
  t:'... o.o W.W mCm === .G. WWo oWW .A. === C.W WmW .G. === oCo mmm W.W .A. === === .G. CCC WoW mWm .G. === CmC W.W .A. === G.G .G. ...'}];
const WISH=['Good health','Big success','Peace at home','True friends','Happy days','New ideas','Great teamwork','Safe travels','Strong business','Sweet surprises','Extra lives','More playtime','Lots of laughter'];
let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'})}catch(e){$('load').textContent='This phone or browser can’t show 3D. Please try Chrome or Safari.'}
if(R){
let q=Math.min(2,devicePixelRatio||1);R.setPixelRatio(q);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(60,1,.1,220);S.environment=studioEnv(R);S.fog=new THREE.Fog('#000',26,88);
const sun=new THREE.DirectionalLight('#fff',2.6),rim=new THREE.DirectionalLight('#b69cff',1.2),hemi=new THREE.HemisphereLight('#fff','#444',.75);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-9,right:9,top:14,bottom:-14,near:1,far:50});sun.shadow.bias=-.0008;sun.shadow.normalBias=.04;S.add(sun,sun.target,rim,rim.target,hemi);
const {mesh,cv:tex,box}=W3,H=makeHero(),hero=new THREE.Group(),turn=new THREE.Group();H.root.scale.setScalar(HS);H.root.position.y=5.82*HS;turn.add(H.root);hero.add(turn);S.add(hero);
const sky=new THREE.Mesh(new THREE.SphereGeometry(180,32,20),new THREE.MeshBasicMaterial({side:2,fog:false,depthWrite:false,toneMapped:false}));S.add(sky);
const moon=new THREE.Mesh(new THREE.CircleGeometry(5.5,48),new THREE.MeshBasicMaterial({color:'#fff0cc',fog:false,toneMapped:false}));S.add(moon);
const N=260,sp=new Float32Array(N*3);for(let i=0;i<N;i++){sp[i*3]=(Math.random()-.5)*30;sp[i*3+1]=Math.random()*14;sp[i*3+2]=-Math.random()*40+6}
const snow=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(sp,3)),new THREE.PointsMaterial({color:'#fff',size:.09,transparent:true,opacity:.8}));snow.frustumCulled=false;S.add(snow);
const PN=110,bits=new THREE.InstancedMesh(new THREE.BoxGeometry(.2,.2,.05),new THREE.MeshStandardMaterial({roughness:.5}),PN),bs=Array.from({length:PN},()=>({t:0,p:new THREE.Vector3,v:new THREE.Vector3})),mm=new THREE.Matrix4,qq=new THREE.Quaternion,ee=new THREE.Euler,v1=new THREE.Vector3;bits.frustumCulled=false;let bi=0;S.add(bits);
for(let i=0;i<PN;i++)bits.setColorAt(i,new THREE.Color('#fff'));
function burst(x,y,s,cs,n=14){for(let i=0;i<(calm?n/3:n);i++){const b=bs[bi];bits.setColorAt(bi,new THREE.Color(cs[i%cs.length]));bi=(bi+1)%PN;b.t=.9;b.p.set(x,y,-s);b.v.set((Math.random()-.5)*9,Math.random()*7+1,(Math.random()-.5)*7-3)}bits.instanceColor.needsUpdate=true}
const GOLD=['#fff6cf','#ffd23f','#ff9fb0'],WOOD=['#c98545','#eab06a','#8a4c1c'];
let mode='start',lv=0,world=null,items=[],gaps=[],goal=300,stars=0,wishes=0,hp=3,base=[0,0],time=0,sayT=0,winT=0,W=1,HH=1,face=0,drag=0,tree=null;
const h={s:0,x:0,l:0,y:0,vy:0,sp:0,cd:0,inv:0,bu:0,sq:0,slow:0,fall:0,ry:0};
function size(){const r=cv.getBoundingClientRect();W=Math.max(1,r.width);HH=Math.max(1,r.height);R.setSize(W,HH,false);C.aspect=W/HH;C.fov=W<HH?64:52;C.updateProjectionMatrix()}
new ResizeObserver(size).observe(cv);size();
// props are baked to one mesh per material and shared, so a phone has little to draw
function bake(g){g.updateMatrixWorld(true);const by=new Map();g.traverse(o=>{if(!o.isMesh)return;const q=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld),a=by.get(o.material)||[];a.push(q);by.set(o.material,a)});
  const parts=[...by].map(([m,l])=>{const n=l.reduce((a,q)=>a+q.attributes.position.count,0),G=new THREE.BufferGeometry();for(const[k,w]of[['position',3],['normal',3],['uv',2]]){const A=new Float32Array(n*w);let i=0;l.forEach(q=>{if(q.attributes[k])A.set(q.attributes[k].array,i);i+=q.attributes.position.count*w});G.setAttribute(k,new THREE.BufferAttribute(A,w))}return[m,G]});
  return(s=1)=>{const o=new THREE.Group();parts.forEach(([m,G])=>{const q=new THREE.Mesh(G,m);q.castShadow=true;o.add(q)});o.scale.setScalar(s);return o}}
const lampB=[0,1,2,3].map(i=>bake(W3.lamp(i))),P={palm:bake(W3.palm()),tree:bake(W3.tree()),cactus:bake(W3.cactus()),arcade:bake(W3.arcade()),crate:bake(W3.crate()),wall:bake(W3.wall()),star:bake(W3.star()),gift:bake(W3.gift()),lamp:k=>lampB[Math.floor(k*4)]()};
// build one world
function build(){
  if(world){S.remove(world);world.traverse(o=>{if(o.userData.own)o.geometry.dispose()})}
  const L=LV[lv],rows=L.t.split(' ');world=new THREE.Group();S.add(world);items=[];gaps=[];goal=rows.length*ROW+16;
  let rnd=7+lv*31;const rand=()=>(rnd=(rnd*16807)%2147483647)/2147483647,own=(o)=>(o.userData.own=true,o);
  sky.material.map=tex(8,512,(c,w,k)=>{const g=c.createLinearGradient(0,0,0,k);g.addColorStop(0,L.sky[0]);g.addColorStop(.3,L.sky[1]);g.addColorStop(.5,L.sky[2]);g.addColorStop(1,L.sky[2]);c.fillStyle=g;c.fillRect(0,0,w,k)});sky.material.needsUpdate=true;
  S.fog.color.set(L.fog);sun.color.set(L.sun);hemi.color.set(L.hemi[0]);hemi.groundColor.set(L.hemi[1]);snow.visible=lv!==1;
  const put=(o,x,y,s)=>{o.position.set(x,y,-s);world.add(o);return o},std=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o});
  const pm=std('#fff',{map:tex(256,256,(c,w)=>{c.fillStyle=L.path;c.fillRect(0,0,w,w);for(let y=0;y<4;y++)for(let i=0;i<4;i++){c.fillStyle=`rgba(${(i*5+y*3)%7<3?'255,255,255':'20,5,30'},${.05+((i*3+y*7)%5)*.018})`;c.fillRect(i*64+(y%2)*32+3,y*64+3,58,58)}c.strokeStyle='rgba(30,10,40,.16)';c.lineWidth=4;for(let y=0;y<4;y++){c.beginPath();c.moveTo(0,y*64);c.lineTo(w,y*64);c.stroke()}})}),em=std(L.edge,lv===2?{emissive:L.edge,emissiveIntensity:1.1}:{}),wm=new THREE.MeshStandardMaterial({color:L.water,emissive:L.water,emissiveIntensity:.45,roughness:.15}),dm=std(L.side);pm.map.wrapS=pm.map.wrapT=THREE.RepeatWrapping;
  const g0=own(mesh(world,new THREE.PlaneGeometry(160,goal+260),dm,0,-1.5,-goal/2));g0.rotation.x=-Math.PI/2;g0.castShadow=false;g0.receiveShadow=true;
  rows.forEach((r,i)=>{if(r==='===')gaps.push((i+1)*ROW)});
  let a=-40;[...gaps,goal+80].forEach((g,i,all)=>{const b=i===all.length-1?g:g-GAP/2,len=b-a,geo=new THREE.BoxGeometry(6.3,1.6,len);const uv=geo.attributes.uv;for(let k=8;k<12;k++)uv.setXY(k,uv.getX(k)*2,uv.getY(k)*len/3.15);const o=own(mesh(world,geo,pm,0,-.8,-(a+b)/2));o.castShadow=false;o.receiveShadow=true;
    for(const d of[-1,1]){const e=own(mesh(world,new THREE.BoxGeometry(.32,.3,len),em,d*3.2,.05,-(a+b)/2));e.receiveShadow=true}
    if(i<all.length-1){const w=mesh(world,box,wm,0,-1.45,-g,[160,.12,GAP+.4]);w.castShadow=false}a=g+GAP/2});
  // things on the track
  const add=(k,o,x,y,s,l)=>{put(o,x,y,s);items.push({k,o,x,y,s,l,on:true,p:rand()*6})};
  rows.forEach((r,i)=>{const s=(i+1)*ROW;if(r==='==='){if(i%2)for(let k=-2;k<=2;k++)add('o',P.star(),0,2.6-.28*k*k,s+k*1.25,1);return}
    [...r].forEach((k,j)=>{const x=(j-1)*LANE;if(k==='C')add('C',P.crate(),x,0,s,j);if(k==='W')add('W',P.wall(),x,0,s,j);if(k==='m')add('m',W3.mosquito(),x,1.15,s,j);if(k==='G')add('G',P.gift(),x,2.75,s,j);if(k==='o')for(let q=-1;q<=1;q++)add('o',P.star(),x,.95,s+q*1.7,j);if(k==='A')for(let q=-2;q<=2;q++)add('o',P.star(),x,2.7-.3*q*q,s+q*1.5,j)})});
  // scenery
  const far=lv===2?[W3.windows('#141648','#5fe3ff'),W3.windows('#2a1458','#ff7ac0')]:[W3.windows('#3a2560','#ffcf7a')];
  for(let s=-10;s<goal+60;s+=6.5){if(gaps.some(g=>Math.abs(g-s)<4.2))continue;for(const d of[-1,1]){const x=d*(5.6+rand()*3),k=rand();let o;
      if(lv===0)o=k<.42?P.palm(.85+rand()*.4):k<.72?P.tree(.6+rand()*.35):P.lamp(rand());
      else if(lv===1)o=k<.4?P.palm(.9+rand()*.4):k<.75?P.cactus(.8+rand()*.5):P.lamp(0);
      else o=k<.45?P.arcade():k<.8?P.lamp(rand()):P.palm(1);
      o.rotation.y=lv===2&&k<.45?-d*.7:rand()*6;put(o,x,-1.5,s);
      if(rand()<.75){const X=d*(17+rand()*16);if(lv===1){const u=mesh(world,W3.ball,dm,X+d*4,-2.5,-s,[9+rand()*7,2.5+rand()*4,9]);u.castShadow=false}else{const bh=7+rand()*(lv?22:13);const b=mesh(world,box,far[Math.floor(rand()*far.length)],X,bh/2-1.5,-s,[4+rand()*3,bh,4+rand()*2]);b.castShadow=false}}}}
  tree=put(W3.tree(1.08),0,0,goal+13);for(let i=0;i<6;i++){const o=P.gift();put(o,(i-2.5)*1.05+(i>2?.7:-.7),.55,goal+9.5+(i%2)*.9)}
  Object.assign(h,{s:0,x:0,l:0,y:0,vy:0,sp:0,cd:0,inv:0,bu:0,sq:0,slow:0,fall:0});hp=3}
// sound
let ac=null,on=true,nt=0,ni=0;
function wake(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}}
function note(m,at=0,g=.12,d=.5,w='sine',to){if(!ac||!on)return;const t=ac.currentTime+at,o=ac.createOscillator(),v=ac.createGain(),f=440*2**((m-69)/12);o.type=w;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(440*2**((to-69)/12),t+d);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.005);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d)}
const JB=[[76,1],[76,1],[76,2],[76,1],[76,1],[76,2],[76,1],[79,1],[72,1.5],[74,.5],[76,4],[77,1],[77,1],[77,1.5],[77,.5],[77,1],[76,1],[76,1],[76,.5],[76,.5],[76,1],[74,1],[74,1],[76,1],[74,2],[79,2],[76,1],[76,1],[76,2],[76,1],[76,1],[76,2],[76,1],[79,1],[72,1.5],[74,.5],[76,4],[77,1],[77,1],[77,1.5],[77,.5],[77,1],[76,1],[76,1],[76,.5],[76,.5],[79,1],[79,1],[77,1],[74,1],[72,4]];
function music(){if(!ac||!on||mode!=='play'){nt=0;return}if(!nt)nt=ac.currentTime+.1;while(nt<ac.currentTime+.25){const[m,d]=JB[ni++%JB.length];note(m,nt-ac.currentTime,.035,.35,'triangle');note(m-24,nt-ac.currentTime,.055,.22);nt+=d*(.22-lv*.012)}}
// screens
function say(a,b='',s=2){$('say').textContent=a;if(b){const e=document.createElement('small');e.textContent=b;$('say').append(e)}$('say').style.opacity=1;sayT=s}
const heart='<svg viewBox="0 0 24 24"><path d="M12 21C-4 10 5 0 12 6.500 19 0 28 10 12 21z" fill="#ff4d5e" stroke="#010c12" stroke-width="1.6"/></svg>';
function hud(){$('hp').innerHTML=heart.repeat(Math.max(0,hp));$('hp').setAttribute('aria-label',hp+' lives');$('ns').textContent=stars;$('ng').textContent=wishes}
function show(id){['start','card','end'].forEach(k=>$(k).hidden=k!==id);$('hud').hidden=$('bar').hidden=mode!=='play'}
function begin(){build();base=[stars,wishes];mode='play';show('');hud();say(LV[lv].n,lv?'World '+(lv+1)+' of 3':'Swipe to change lane, swipe up to jump, tap to spin',3.4);cv.focus({preventScroll:true})}
function card(a,b,c,fn){mode='card';$('ct').textContent=a;$('cp').textContent=b;$('go').textContent=c;$('go').onclick=()=>{wake();fn()};$('say').style.opacity=0;show('card');$('go').focus({preventScroll:true})}
// moves
const move=d=>{if(mode==='play'){const n=Math.max(-1,Math.min(1,h.l+d));if(n!==h.l){h.l=n;note(67,0,.05,.12,'triangle',72)}}},jump=()=>{if(mode==='play')h.bu=.16},spin=()=>{if(mode==='play'&&h.cd<=0){h.sp=.55;h.cd=.62;note(55,0,.1,.4,'triangle',79)}};
function hurt(){if(h.inv>0)return;hp--;hud();h.inv=1.7;h.slow=.8;note(60,0,.16,.35,'sawtooth',40);if(hp<=0){[stars,wishes]=base;card('So close!','The mosquitoes won this round. Ready for another try?','Try again',begin)}}
function gone(i){i.on=false;i.o.visible=false}
function plus(n){stars+=n;hud()}
function step(d){
  time+=d;if(sayT>0&&(sayT-=d)<=0)$('say').style.opacity=0;
  bs.forEach(b=>{if(b.t>0){b.t-=d;b.p.addScaledVector(b.v,d);b.v.y-=16*d}});
  if(mode==='win'){h.s+=(goal+1.2-h.s)*Math.min(1,d*3);h.x+=(0-h.x)*Math.min(1,d*4);h.y=Math.max(0,h.y-9*d);if((winT-=d)<0)done();return}
  if(mode!=='play')return;
  h.sp-=d;h.cd-=d;h.inv-=d;h.bu-=d;h.slow-=d;h.sq*=Math.exp(-8*d);
  if(h.fall>0){h.y-=9*d;if((h.fall-=d)<=0){const g=gaps.reduce((a,b)=>Math.abs(b-h.s)<Math.abs(a-h.s)?b:a);Object.assign(h,{s:g+GAP/2+1.2,y:2.4,vy:0,fall:0,inv:1.8});}return}
  h.s+=LV[lv].v*(h.slow>0?.6:1)*d;h.x+=(h.l*LANE-h.x)*Math.min(1,d*13);
  const pit=gaps.some(g=>Math.abs(g-h.s)<GAP/2-.35),floor=h.y<=0&&h.vy<=0;
  if(floor&&h.bu>0){h.vy=10.2;h.bu=0;h.sq=-.2;note(60,0,.09,.22,'triangle',76)}
  h.vy-=(h.vy>0?25:29)*d;h.y+=h.vy*d;
  if(h.y<=0){if(pit){hp--;hud();note(55,0,.16,.5,'sawtooth',31);burst(h.x,-.8,h.s,[LV[lv].water,'#ffffff'],22);if(hp<=0){h.inv=0;hp=1;hurt();return}h.fall=.55;h.sp=0;return}if(h.vy<-5)h.sq=.22;h.y=0;h.vy=0}
  for(const i of items){if(!i.on)continue;const ds=i.s-h.s;if(ds>1.6||ds<-1.6)continue;const dx=Math.abs(i.x-h.x);
    if(i.k==='o'){if(dx<1&&Math.abs(ds)<.9&&Math.abs(i.y-(h.y+1))<1.35){gone(i);plus(1);burst(i.x,i.y,i.s,GOLD,5);note(88,0,.06,.25);note(93,.05,.05,.35)}}
    else if(i.k==='G'){if(dx<1.05&&Math.abs(ds)<1.2&&i.y-(h.y+1.1)<1.15){gone(i);const w=WISH[wishes%WISH.length];wishes++;hud();burst(i.x,i.y,i.s,GOLD,26);[72,76,79,84].forEach((m,k)=>note(m,k*.07,.12,.5));say(w+'!','A wish for you',1.7)}}
    else if(i.k==='C'){if(dx<1.15&&ds<1.15&&ds>-.6&&h.y<1.5){const top=h.y>.75&&h.vy<0;if(h.sp>0||top||h.inv<=0){gone(i);burst(i.x,.8,i.s,WOOD,20);note(45,0,.2,.14,'square',30);if(top){h.vy=8.2;h.sq=-.15}if(h.sp>0||top){plus(2);note(88,.05,.06,.3)}else hurt()}}}
    else if(i.k==='W'){if(dx<1.1&&ds<1.1&&ds>-.6&&h.inv<=0){gone(i);burst(i.x,1.4,i.s,['#6a3cf0','#d9c9ff'],24);hurt()}}
    else if(i.k==='m'){if(dx<1.1&&ds<1.15&&ds>-.6&&h.y<2){const top=h.y>.55&&h.vy<0;if(h.sp>0||top){i.on=false;i.t=.01;i.o.userData.hat.visible=true;i.o.userData.brows.forEach(b=>b.visible=false);burst(i.x,1.4,i.s,GOLD,18);plus(3);note(76,0,.12,.3);note(83,.08,.12,.4);if(top){h.vy=9;h.sq=-.18}}else if(h.inv<=0)hurt()}}
    if(mode!=='play')return}
  if(h.s>goal){mode='win';winT=3.4;$('bar').hidden=true;say('World clear!','',2.6);burst(0,5,goal+5,GOLD,60);[72,76,79,84,79,84,88].forEach((m,i)=>note(m,i*.11,.14,.6))}}
function done(){if(lv<2)card('World '+(lv+1)+' clear!',stars+' stars and '+wishes+(wishes===1?' wish':' wishes')+' so far. Next stop: '+LV[lv+1].n+'.','Next world',()=>{lv++;begin()});
  else{mode='end';$('ep').textContent='You collected '+stars+' stars and '+wishes+(wishes===1?' wish':' wishes')+'. Here’s to your next level in 2027!';show('end')}}
// draw
const camP=new THREE.Vector3(0,2,7),camT=new THREE.Vector3(0,1.4,0);
function draw(d){
  const tall=W<HH,front=mode==='start'||mode==='end'||mode==='win'||(mode==='card'&&h.s>goal-1),z=-h.s,run=mode==='play'&&h.y<=0&&!h.fall?1:0;
  hero.position.set(h.x,h.y+(run&&!calm?Math.abs(Math.sin(time*10))*.16:0),z);
  const want=front?0:Math.PI;h.ry+=(want-h.ry)*Math.min(1,d*7);face*=mode==='start'?1:.9;
  turn.rotation.y=h.ry+face+(mode==='start'&&!drag&&!calm?.35*Math.sin(time*.6):0)+(h.sp>0?(.55-h.sp)/.55*Math.PI*4:0);
  turn.rotation.x=run?-.13:0;turn.rotation.z=front?0:-(h.l*LANE-h.x)*.16;
  const sq=h.sq+(run&&!calm?.05*Math.cos(time*20):0);turn.scale.set(1+sq*.5,1-sq,1+sq*.5);turn.visible=!(h.inv>0&&h.inv<1.6&&mode==='play'&&Math.floor(time*14)%2);
  H.pose(time,{run,jump:mode==='play'&&h.y>.1,wave:mode==='end'||mode==='win'?2:mode==='start'&&time%7<2?1:0});
  if(front){const k=tall?.86:.72;camP.set(h.x+(mode==='start'?0:.6),1.75,z+(tall?6.4:6.2)*k+(tall?0:1.2));camT.set(h.x,tall?1.32:1.35,z)}
  else{camP.set(h.x*.62,3.9+h.y*.25,z+(tall?6.6:5.6));camT.set(h.x*.7,1.25+h.y*.2,z-5)}
  if(d>1)C.position.copy(camP),cam.copy(camT);else{const e=Math.min(1,d*(front?3:9));C.position.x+=(camP.x-C.position.x)*e;C.position.y+=(camP.y-C.position.y)*e;C.position.z+=(camP.z-C.position.z)*(mode==='play'?Math.min(1,d*14):e);cam.lerp(camT,mode==='play'?Math.min(1,d*14):e)}
  C.lookAt(cam);
  const cz=C.position.z;sky.position.set(0,0,cz);moon.position.set(29,27,cz-130);moon.lookAt(C.position);
  sun.position.set(h.x-5,11,z+(front?8:5));sun.target.position.set(h.x,0,z-4);rim.position.set(6,6,z-(front?8:-8));rim.target.position.set(0,1,z);
  if(snow.visible){const a=snow.geometry.attributes.position;if(!calm)for(let i=0;i<N;i++){let y=a.getY(i)-d*(.7+i%5*.2);if(y<0)y+=14;a.setY(i,y)}a.needsUpdate=true;snow.position.set(h.x*.5,0,cz-4)}
  for(const i of items){const o=i.o,ds=i.s-h.s;if(i.t){i.t+=d;o.position.y+=d*(3+i.t*9);o.position.z-=d*(LV[lv].v+6);o.position.x+=d*3*(i.x>=0?1:-1);if(i.t>2)o.visible=false}else if(!i.on)continue;
    if(ds>75||ds<-9){if(!i.t)o.visible=false;continue}if(i.on)o.visible=true;
    if(i.k==='o'||i.k==='G'){o.rotation.y=time*(i.k==='o'?2.6:1.3)+i.s*.4;o.position.y=i.y+(calm?0:.09*Math.sin(time*3+i.s))}
    if(i.k==='m'){if(!i.t){o.position.y=i.y+.16*Math.sin(time*5+i.p);o.position.x=i.x+.12*Math.sin(time*3+i.p)}const f=.55*Math.sin(time*(calm?8:60)+i.p);o.userData.wings.forEach((w,k)=>w.rotation.z=(k?1:-1)*(.35+f))}}
  if(tree){const t=tree.children.find(o=>o.name==='top');if(t)t.rotation.y=time}
  bs.forEach((b,i)=>{const k=Math.max(0,Math.min(1,b.t*2));ee.set(b.t*9,b.t*7+i,0);qq.setFromEuler(ee);v1.setScalar(k);mm.compose(b.p,qq,v1);bits.setMatrixAt(i,mm)});bits.instanceMatrix.needsUpdate=true;
  if(mode==='play')$('bar').firstChild.style.width=Math.min(100,h.s/goal*100)+'%';
  R.render(S,C)}
const cam=new THREE.Vector3();
let last=0,slowN=0;
function loop(ms){const dt=Math.min(.1,(ms-last)/1000||.016);last=ms;let k=Math.max(1,Math.ceil(dt/.0125));for(let i=0;i<k;i++)step(dt/k);music();draw(dt);
  if(mode==='play'&&dt>.03){if(++slowN>50&&q>1){q=Math.max(1,q-.4);R.setPixelRatio(q);size();slowN=0}}else slowN=Math.max(0,slowN-.5);   // slower phones get a softer picture, not a slower game
  requestAnimationFrame(loop)}
// controls: swipe and tap on the picture, or keys
let pd=null;
cv.addEventListener('pointerdown',e=>{wake();pd={x:e.clientX,y:e.clientY,u:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}if(mode==='start')drag=1});
cv.addEventListener('pointermove',e=>{if(!pd)return;const dx=e.clientX-pd.x,dy=e.clientY-pd.y;if(mode==='start'){face+=dx*.012;pd.x=e.clientX;return}if(pd.u)return;if(Math.max(Math.abs(dx),Math.abs(dy))>24){pd.u=1;if(Math.abs(dx)>Math.abs(dy))move(Math.sign(dx));else if(dy<0)jump();else spin()}});
const up=e=>{if(pd&&!pd.u&&mode==='play'&&e.type==='pointerup')spin();pd=null;drag=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
addEventListener('keydown',e=>{if(mode!=='play'||e.repeat||e.target.id==='snd')return;const k=e.key.toLowerCase();if(k==='arrowleft'||k==='a')move(-1);else if(k==='arrowright'||k==='d')move(1);else if(k==='arrowup'||k==='w'||k===' ')jump();else if(k==='arrowdown'||k==='s'||k==='x')spin();else return;e.preventDefault();wake()});
addEventListener('contextmenu',e=>e.preventDefault());
const fresh=()=>{wake();lv=stars=wishes=0;begin()};$('play').onclick=$('again').onclick=fresh;
$('snd').onclick=()=>{on=!on;$('snd').textContent=on?'Sound on':'Sound off';cv.focus({preventScroll:true})};
self.run3d={h,step,draw,move,jump,spin,LANE,items:()=>items,gaps:()=>gaps,info:()=>({mode,lv,stars,wishes,hp,s:Math.round(h.s),goal}),calls:()=>R.info.render};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({mode,lv,stars:base[0],wishes:base[1]}));
function boot(s){build();if(s&&s.mode&&s.mode!=='start'&&s.mode!=='end'){lv=s.lv|0;stars=s.stars|0;wishes=s.wishes|0;begin()}else show('start');$('load').hidden=true;$('how').hidden=$('play').hidden=false;draw(2);requestAnimationFrame(loop)}
hot?.ready?hot.ready(boot):boot(hot?.data);
}}
