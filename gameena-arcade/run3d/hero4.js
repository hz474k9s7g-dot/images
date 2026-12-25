// The Gameena hero in 3D: orange G body, purple headphones, gold streak in the hair, navy G jacket, gold genie bands, glowing tail tip.
// makeHero() returns {root, pose(t, state)}. One unit is 100 px of the flat logo drawing; he faces +z.
{
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
// A tube whose thickness changes along its length, with rounded ends. pts: [x,y,z,radius]
function taper(pts,n=80,m=24){
  const cu=new THREE.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],p[2])),false,'centripetal'),len=cu.getLength(),fr=cu.computeFrenetFrames(n,false),pos=[],idx=[];
  const rad=u=>{const f=u*(pts.length-1),i=Math.min(pts.length-2,Math.floor(f)),k=f-i,s=k*k*(3-2*k);return pts[i][3]+(pts[i+1][3]-pts[i][3])*s};
  const ts=[];for(let i=0;i<=n;i++)ts.push(i/n);
  ts.forEach((u,i)=>{const c=cu.getPointAt(u);let q=cu.getUtoTmapping(u),r=rad(q);const d=Math.min(u,1-u)*len;if(d<r)r*=Math.sqrt(Math.max(0,1-(1-d/r)**2));
    for(let j=0;j<m;j++){const a=j/m*Math.PI*2,v=c.clone().addScaledVector(fr.normals[i],Math.cos(a)*r).addScaledVector(fr.binormals[i],Math.sin(a)*r);pos.push(v.x,v.y,v.z)}});
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*m+j,b=i*m+(j+1)%m,c=a+m,d=b+m;idx.push(a,b,c,b,d,c)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g}
self.taper3=taper;
self.studioEnv=function(renderer){       // soft studio lights for the shiny parts to reflect
  const s=new THREE.Scene();s.background=new THREE.Color('#5a4a78');
  const lamp=(c,i,x,y,z,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
  lamp('#fff4e0',7,-5,6,6,5,4);lamp('#ffffff',3,6,3,5,3,6);lamp('#b69cff',5,5,3,-7,6,5);lamp('#ffb36b',2.5,-7,-1,-4,4,6);lamp('#4a3a7a',1,0,-7,0,14,14);
  const p=new THREE.PMREMGenerator(renderer),t=p.fromScene(s,.03).texture;p.dispose();return t};
self.makeHero=function(opt={}){
  const mat=(c,r=.38,cc=.6,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:r,clearcoat:cc,clearcoatRoughness:.25,envMapIntensity:.75,...o});
  const M={skin:mat('#ff8a14',.4,.5,{sheen:.4,sheenColor:new THREE.Color('#ffcf7a'),sheenRoughness:.5}),purple:mat('#6a3cf0',.25,1),deep:mat('#38208f',.4,.5),hair:mat('#4c4a5c',.4,.6),gold:mat('#ffc21f',.25,1,{metalness:.25}),metal:mat('#ffb21a',.18,1,{metalness:.9,envMapIntensity:1.3}),navy:mat('#15256b',.55,.35,{side:2}),glove:mat('#5a2fe0',.5,.4),tip:new THREE.MeshStandardMaterial({color:'#ffc21f',emissive:'#ff9a00',emissiveIntensity:.95,roughness:.3}),black:mat('#0b0d16',.2,1),white:mat('#ffffff',.2,1),red:mat('#d81f33',.8,0),cream:mat('#fff6e6',.85,0),mouth:mat('#6b0f22',.5,.2),tongue:mat('#ff6a6a',.5,.3),blush:mat('#ff6a3d',.6,0,{transparent:true,opacity:.55}),glow:new THREE.MeshStandardMaterial({color:'#b79bff',emissive:'#8f6bff',emissiveIntensity:1.5})};
  const root=new THREE.Group(),body=new THREE.Group(),head=new THREE.Group();root.add(body);body.add(head);
  const add=(p,g,m,x=0,y=0,z=0,sx=1,sy=sx,sz=sx)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;p.add(o);return o};
  const ball=new THREE.SphereGeometry(1,40,28),small=new THREE.SphereGeometry(1,20,14);
  // the G: chest, back, curl and tip in one piece
  add(body,taper([[.03,-.7,0,.5],[.02,-1.45,.02,1.0],[-.3,-2.2,.02,1.02],[-.98,-3.05,-.02,.88],[-1.28,-3.95,0,.8],[-.84,-4.8,.04,.74],[.12,-5.1,.06,.68],[1.08,-4.82,.05,.62],[1.66,-4.12,.02,.53],[1.6,-3.42,0,.42],[1.08,-3.3,0,.29],[.68,-3.56,0,.2],[.72,-3.92,0,.12]],150,36),M.skin);
  // head
  head.position.set(.06,-.02,.08);
  add(head,ball,M.skin,0,0,0,1.06,1.1,1);
  const hz=(x,y)=>Math.sqrt(Math.max(0,1-(x/1.06)**2-(y/1.1)**2));
  const eyes=[];
  for(const d of[-1,1]){
    const e=new THREE.Group();e.position.set(d*.39,-.02,hz(.39,.02)-.07);e.rotation.y=d*.3;head.add(e);eyes.push(e);
    add(e,ball,M.white,0,0,0,.25,.31,.15);
    const p=add(e,small,M.black,-d*.03,-.01,.105,.145,.175,.07);p.castShadow=false;
    add(e,small,M.white,-d*.03+.055,.07,.17,.045,.05,.02).castShadow=false;add(e,small,M.white,-d*.03-.05,-.06,.17,.022,.025,.012).castShadow=false;
    e.userData.p=p;
    add(head,taper([[d*.2,.37,hz(.2,.37)+.03,.05],[d*.4,.45,hz(.4,.45)+.04,.065],[d*.6,.37,hz(.6,.37)+.03,.04]],16,10),M.hair);
    const b=add(head,small,M.blush,d*.66,-.36,hz(.66,.36)-.035,.16,.1,.05);b.rotation.y=d*.75;b.castShadow=false}
  add(head,small,M.skin,0,-.24,hz(0,.24)+.03,.12,.095,.12);
  const mouth=new THREE.Group();mouth.position.set(0,-.43,hz(0,.5)-.02);mouth.rotation.x=.42;head.add(mouth);
  const half=new THREE.SphereGeometry(1,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2);
  add(mouth,half,M.mouth,0,0,0,.36,.34,.12).castShadow=false;
  add(mouth,new THREE.CapsuleGeometry(.05,.5,6,12),M.white,0,-.03,.075).rotation.z=Math.PI/2;
  add(mouth,small,M.tongue,.03,-.23,.055,.16,.09,.05).castShadow=false;
  // hair: a cap at the back and swept locks that fly to his left, as in the logo
  const cap=add(head,new THREE.SphereGeometry(1,40,24,0,Math.PI*2,0,Math.PI*.56),M.hair,0,.05,-.07,1.13,1.13,1.07);cap.rotation.x=-.5;
  const lock=(p)=>add(head,taper(p,34,16),M.hair);
  lock([[-.86,.5,.35,.1],[-.5,.85,.66,.32],[.15,.92,.78,.4],[.8,.84,.7,.3],[1.28,1.02,.55,.15],[1.6,1.42,.45,.02]]);
  lock([[-.7,.8,.1,.15],[-.2,1.15,.4,.38],[.4,1.2,.45,.36],[.9,1.22,.36,.2],[1.18,1.62,.26,.02]]);
  lock([[-.2,.6,.76,.12],[.35,.68,.84,.24],[.85,.6,.68,.2],[1.18,.48,.55,.1],[1.42,.46,.5,.015]]);
  {const g=add(head,taper([[-.5,.72,.98,.03],[-.1,1.02,1.0,.13],[.42,1.1,.98,.17],[.92,1.14,.82,.12],[1.3,1.5,.68,.012]],34,16),M.gold);g.castShadow=true}
  lock([[-.6,.95,-.35,.2],[0,1.22,-.2,.38],[.55,1.2,-.15,.3],[.95,1.4,-.2,.02]]);
  lock([[-.55,.75,-.75,.2],[.05,.8,-.85,.36],[.7,.72,-.66,.3],[1.14,.95,-.5,.02]]);
  lock([[-.5,-.1,-.82,.2],[0,-.36,-.86,.3],[.42,-.62,-.78,.03]]);
  // headphones
  const band=add(head,new THREE.TorusGeometry(1.27,.13,18,60,Math.PI),M.purple,0,.06,-.12);band.scale.set(1,1.13,1.5);
  for(const d of[-1,1]){const c=new THREE.Group();c.position.set(d*1.13,-.02,-.08);c.rotation.z=-d*Math.PI/2;head.add(c);
    const prof=[[0,-.16],[.36,-.16],[.43,-.1],[.45,.02],[.42,.14],[.34,.2],[0,.2]].map(p=>new THREE.Vector2(...p));
    add(c,new THREE.LatheGeometry(prof,40),M.purple);add(c,new THREE.TorusGeometry(.36,.1,14,36),M.deep,0,-.16,0).rotation.x=Math.PI/2;
    add(c,new THREE.TorusGeometry(.24,.028,10,36),M.glow,0,.205,0).rotation.x=Math.PI/2;add(c,new THREE.CylinderGeometry(.17,.19,.05,28),M.deep,0,.21,0)}
  const fl=[];if(opt.scarf){
  // scarf
  const neck=new THREE.Group();neck.position.set(.03,-1.08,.03);neck.rotation.x=.12;body.add(neck);
  const seg=16;for(let i=0;i<seg;i++){const t=add(neck,new THREE.TorusGeometry(.72,.2,14,8,Math.PI*2/seg+.01),i%4===1?M.cream:M.red);t.rotation.set(Math.PI/2,0,i/seg*Math.PI*2);t.scale.z=1.25}
  const flap=new THREE.Group();flap.position.set(-.4,-.08,.98);flap.rotation.z=-.1;neck.add(flap);let par=flap;
  for(let i=0;i<4;i++){const g=new THREE.Group();g.position.y=i?-.27:0;par.add(g);par=g;fl.push(g);add(g,new THREE.CapsuleGeometry(.075,.26,6,14),i===2?M.cream:M.red,0,-.14,0,1,1.05,1).rotation.z=Math.PI/2;const q=add(g,new THREE.BoxGeometry(.38,.29,.13),i===2?M.cream:M.red,0,-.14,0)}
  }
  // jacket: open at the front, gold piping, G badge front and back
  if(!opt.scarf){
    const J=[[-.86,.62,.06],[-1.02,.9,.04],[-1.3,1.1,.02],[-1.7,1.16,-.08],[-2.05,1.19,-.22],[-2.42,1.2,-.42]],cu=new THREE.CatmullRomCurve3(J.map(p=>V(p[2],p[0],p[1]))),n=26,m=48,pos=[],uv=[],ix=[],E=[[],[]],hem=[],col=[];
    for(let i=0;i<=n;i++){const u=i/n,p=cu.getPoint(u),r=p.z,gap=.42+.5*u*u;for(let j=0;j<=m;j++){const q=gap+(6.2832-2*gap)*j/m,x=p.x+r*1.0*Math.sin(q)*(1+.03*Math.sin(u*3)),z=.02+(r*.97)*Math.cos(q);pos.push(x,p.y+(.1*Math.cos(q)*u),z);uv.push(j/m,1-u);if(j===0)E[0].push(V(x,p.y+.1*Math.cos(q)*u,z));if(j===m)E[1].push(V(x,p.y+.1*Math.cos(q)*u,z));if(i===n)hem.push(V(x,p.y+.1*Math.cos(q),z));if(i===0)col.push(V(x,p.y,z));if(i<n&&j<m){const a=i*(m+1)+j,b=a+1,c=a+m+1,d=c+1;ix.push(a,c,b,b,c,d)}}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();add(body,g,M.navy);
    const pipe=(p,r,mm,seg=60)=>add(body,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),seg,r,10),mm);E.forEach(p=>pipe(p,.045,M.gold));pipe(hem,.105,M.gold,90);pipe(col,.15,M.navy,70);
    const badge=(w)=>{const c=document.createElement('canvas');c.width=c.height=256;const k=c.getContext('2d');k.fillStyle='#ffc21f';k.beginPath();k.arc(128,128,126,0,7);k.fill();k.strokeStyle='#0b1238';k.lineWidth=12;k.beginPath();k.arc(128,128,112,0,7);k.stroke();k.lineWidth=34;k.lineCap='round';k.lineJoin='round';k.beginPath();k.arc(128,128,58,-.75,-6.0,true);k.lineTo(132,144);k.stroke();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=mat('#ffffff',.4,.6,{map:t});return m};
    const bm=badge(),disc=new THREE.CylinderGeometry(1,1,.12,48);const B=(x,y,z,s,ry,rx)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.order='YXZ';g.rotation.set(rx,ry,0);body.add(g);const d=new THREE.Mesh(disc,[M.gold,bm,M.gold]);d.rotation.set(Math.PI/2,Math.PI/2,0);d.scale.set(s,s*.5,s);d.castShadow=true;g.add(d)};
    B(.8,-1.42,.93,.23,.74,-.1);B(-.1,-1.62,-1.2,.52,Math.PI,.0);
  }
  // gold genie bands and glowing tip on the tail
  {const pts=[[-1.05,-3.05,-.04,.88],[-1.28,-3.95,0,.8],[-.84,-4.8,.04,.74],[.12,-5.1,.06,.68],[1.08,-4.82,.05,.62],[1.66,-4.12,.02,.53],[1.6,-3.42,0,.42],[1.08,-3.3,0,.29],[.68,-3.56,0,.2],[.72,-3.92,0,.12]],cu=new THREE.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],p[2])),false,'centripetal');
    for(const[u,r]of[[.70,.47],[.755,.425]]){const t=add(body,new THREE.TorusGeometry(r,.062,14,48),M.metal);t.position.copy(cu.getPoint(u));t.quaternion.setFromUnitVectors(V(0,0,1),cu.getTangent(u))}
    add(body,taper([[1.36,-3.3,.0,.3],[1.08,-3.29,0,.31],[.68,-3.56,0,.22],[.72,-3.93,0,.14]],40,20),M.tip)}
  // controller
  const pad=new THREE.Group();body.add(pad);
  const s=new THREE.Shape();s.moveTo(-.48,.3);s.bezierCurveTo(-.2,.38,.2,.38,.48,.3);s.bezierCurveTo(.8,.2,.92,-.5,.66,-.56);s.bezierCurveTo(.46,-.6,.42,-.24,.22,-.22);s.lineTo(-.22,-.22);s.bezierCurveTo(-.42,-.24,-.46,-.6,-.66,-.56);s.bezierCurveTo(-.92,-.5,-.8,.2,-.48,.3);
  const eg=new THREE.ExtrudeGeometry(s,{depth:.14,bevelEnabled:true,bevelThickness:.1,bevelSize:.08,bevelSegments:6,curveSegments:24});eg.center();add(pad,eg,mat('#6a3cf0',.6,.12,{envMapIntensity:.4}));
  add(pad,new THREE.BoxGeometry(.24,.08,.06),M.black,-.42,.12,.18);add(pad,new THREE.BoxGeometry(.08,.24,.06),M.black,-.42,.12,.18);
  [['#f6d44e',0,.1],['#ff4d5e',.1,0],['#38c98a',0,-.1],['#5fc8ff',-.1,0]].forEach(([c,x,y])=>add(pad,small,mat(c,.2,1),.42+x,.12+y,.18,.05));
  for(const d of[-1,1])add(pad,new THREE.CylinderGeometry(.1,.08,.1,20),M.black,d*.2,-.06,.2).rotation.x=Math.PI/2;
  // arms, bent each frame to reach a target
  const arms=[-1,1].map(d=>{const tube=add(body,new THREE.BufferGeometry(),M.skin),slv=opt.scarf?null:add(body,new THREE.BufferGeometry(),M.navy),cuff=opt.scarf?null:add(body,new THREE.TorusGeometry(.315,.075,12,30),M.gold),hand=new THREE.Group();tube.frustumCulled=false;if(slv)slv.frustumCulled=false;body.add(hand);
    add(hand,ball,M.skin,0,0,0,.27,.25,.24);const fs=[];
    [[-.17,.2,.3],[-.06,.27,.1],[.06,.27,-.08],[.17,.21,-.28]].forEach(([x,y,r])=>{const g=new THREE.Group();g.position.set(x*.9,y*.55,.02);g.rotation.z=r;hand.add(g);add(g,new THREE.CapsuleGeometry(.075,.2,8,12),M.skin,0,.13,0);fs.push(g)});
    const th=new THREE.Group();th.position.set(-d*.18,-.02,.06);th.rotation.z=d*1.1;hand.add(th);add(th,new THREE.CapsuleGeometry(.08,.16,8,12),M.skin,0,.12,0);
    if(!opt.scarf){add(hand,ball,M.glove,0,-.03,0,.295,.25,.265);const w=add(hand,new THREE.TorusGeometry(.2,.06,10,26),M.gold,0,-.2,0);w.rotation.x=Math.PI/2;hand.userData.w=w}return{d,tube,slv,cuff,hand,fs,s:V(d*.8,-1.52,.05),key:''}});
  function reach(A,t,pole){const L1=1.02,L2=1.05,v=V(0,0).subVectors(t,A.s);let D=v.length();if(D>L1+L2-.02){v.multiplyScalar((L1+L2-.02)/D);D=v.length()}const h=A.s.clone().add(v),u=v.clone().normalize(),a=(L1*L1-L2*L2+D*D)/(2*D),k=Math.sqrt(Math.max(0,L1*L1-a*a));const q=pole.clone().addScaledVector(u,-pole.dot(u)).normalize();const e=A.s.clone().addScaledVector(u,a).addScaledVector(q,k);A.hand.position.copy(h);
    const S0=V(A.s.x-A.d*.3,A.s.y+.02,A.s.z),m1=A.s.clone().lerp(e,.55),m2=e.clone().lerp(h,.5),soft=e.clone().lerp(A.s.clone().add(h).multiplyScalar(.5),.16);
    const pts=[[S0,.36],[A.s,.37],[m1,.3],[soft,.265],[m2,.25],[h,.215]].map(([p,r])=>[p.x,p.y,p.z,r]);const g=taper(pts,26,16);A.tube.geometry.dispose();A.tube.geometry=g;
    if(A.slv){const G=taper([[...S0.toArray(),.42],[...A.s.toArray(),.43],[...m1.toArray(),.36],[...m1.clone().lerp(soft,.75).toArray(),.33]],20,18);A.slv.geometry.dispose();A.slv.geometry=G;A.cuff.position.copy(m1.clone().lerp(soft,.72));A.cuff.quaternion.setFromUnitVectors(V(0,0,1),soft.clone().sub(m1).normalize())}}
  const cur=[V(-.6,-2.5,1.2),V(.6,-2.5,1.2)];let padOff=0;
  // state: {run, jump, wave, spin, blinkless}
  function pose(t,st={}){
    const run=st.run||0,b=Math.sin(t*2.2);
    body.position.y=.05*b*(1-run);body.rotation.z=.025*Math.sin(t*1.4);body.scale.set(1,1+.008*b,1);
    head.rotation.set((st.jump?-.12:0)+.03*Math.sin(t*2.2+.6),.1*Math.sin(t*.9)*(1-run),.05*Math.sin(t*1.4+.5));
    const bl=(t%3.4)<.12?.08:1;eyes.forEach(e=>e.scale.y=bl);
    const pc=V(.02,-2.42+.03*b,1.42);
    const T0=st.wave>1||st.jump?V(-1.75,-.1+.12*Math.sin(t*9),.5):V(-.62,-2.5+.03*b,1.42);
    const T1=st.wave||st.jump?V(1.72+.2*Math.sin(t*8)*(st.wave?1:0),.12,.55):V(.66,-2.5+.03*b,1.42);
    if(st.L)T0.set(...st.L);if(st.R)T1.set(...st.R);
    cur[0].lerp(T0,st.snap?1:.2);cur[1].lerp(T1,st.snap?1:.2);
    const up0=cur[0].y>-1.4,up1=cur[1].y>-1.4;
    reach(arms[0],cur[0],V(-1,-.55,.1));reach(arms[1],cur[1],V(1,-.55,.1));
    arms.forEach((A,i)=>{const u=i?up1:up0;A.hand.rotation.set(u?0:1.1,0,u?-A.d*.25+.3*Math.sin(t*8)*(i&&st.wave?1:0):A.d*.5);A.fs.forEach(f=>f.rotation.x=u?0:1.15)});
    pad.position.copy(up0?V(.05,-2.7,1.05):pc);if(up0&&up1){pad.position.set(.1,-2.55,1.0)}pad.rotation.set(-.42,0,up1&&!up0?-.12:0);pad.visible=!(up0&&up1);
    fl.forEach((g,i)=>{g.rotation.x=(run?-.5:.0)+(i?0:-.16)+.09*Math.sin(t*(run?9:2.4)-i*.8);g.rotation.z=.05*Math.sin(t*2-i)});
  }
  pose(0,{snap:1});return{root,pose,M,body,head,pad}};
}
