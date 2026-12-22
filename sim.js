import * as THREE from "three";
import {RoundedBoxGeometry} from "three/addons/geometries/RoundedBoxGeometry.js";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
const $=id=>document.getElementById(id), box=$("sim");
const R=new THREE.WebGLRenderer({canvas:$("simc"),antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;
const scene=new THREE.Scene();
R.toneMapping=THREE.ACESFilmicToneMapping;R.shadowMap.type=THREE.PCFSoftShadowMap;
const tex=(w,h,draw)=>{const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
scene.background=tex(4,512,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,"#2f6fc0");s.addColorStop(.5,"#cfe4f7");s.addColorStop(1,"#cfe4f7");g.fillStyle=s;g.fillRect(0,0,w,h)});
scene.background.mapping=THREE.EquirectangularReflectionMapping;scene.fog=new THREE.Fog(0xcfe4f7,70,260);
scene.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.35;
const cam=new THREE.PerspectiveCamera(62,2,.05,600);
scene.add(new THREE.HemisphereLight(0xdcecff,0x4d5a35,1.1));
const sun=new THREE.DirectionalLight(0xfff0d8,2.4);sun.position.set(18,32,14);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-40});sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;scene.add(sun);
const mat=(c,r=.7,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function mesh(g,c,x=0,y=0,z=0,par=scene){const m=new THREE.Mesh(g,c.isMaterial?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;par.add(m);return m}
const grass=tex(512,512,g=>{g.fillStyle="#5d8c45";g.fillRect(0,0,512,512);for(let i=0;i<9000;i++){g.strokeStyle=`hsl(${80+Math.random()*40},${35+Math.random()*25}%,${24+Math.random()*24}%)`;const x=Math.random()*512,y=Math.random()*512;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.random()*4-2,y-3-Math.random()*6);g.stroke()}});
grass.wrapS=grass.wrapT=THREE.RepeatWrapping;grass.repeat.set(120,120);
const ground=mesh(new THREE.CircleGeometry(400,64),new THREE.MeshStandardMaterial({map:grass,roughness:1}));ground.rotation.x=-Math.PI/2;ground.castShadow=false;
mesh(new THREE.CylinderGeometry(.75,.8,.03,64),mat(0x2b2d31),0,.015,0);
for(const r of [.35,.65])mesh(new THREE.TorusGeometry(r,.022,8,64),0xff6a00,0,.033,0).rotation.x=Math.PI/2;
const solids=[],solid=o=>solids.push(new THREE.Box3().setFromObject(o));
function building(w,h,d,x,z,c){
  const b=new THREE.Group();b.position.set(x,0,z);scene.add(b);
  mesh(new RoundedBoxGeometry(w,h,d,4,.3),c,0,h/2,0,b);
  mesh(new RoundedBoxGeometry(w+.4,.35,d+.4,3,.15),0x55585e,0,h+.1,0,b);
  const glass=mat(0x2c4a66,.08,.7),frame=mat(0xf1efe9,.5);
  for(let y=1.4;y<h-.8;y+=2)for(let i=-w/2+1.2;i<=w/2-1;i+=1.8){
    mesh(new RoundedBoxGeometry(1.05,1.25,.1,2,.04),frame,i,y,d/2+.01,b);
    mesh(new RoundedBoxGeometry(.9,1.1,.06,2,.02),glass,i,y,d/2+.06,b)}
  solid(b);
}
building(14,9,7,-18,-24,0xe8a91a);building(8,13,7,-7,-26,0x878d95);building(18,5,8,20,-30,0xd8cbb0);
function blob(r,c,x,y,z,par){
  const g=new THREE.IcosahedronGeometry(r,r<.6?3:7),a=g.attributes.position,n=new THREE.Vector3();
  for(let i=0;i<a.count;i++){n.fromBufferAttribute(a,i);const k=1+.09*Math.sin(n.x*9/r)*Math.sin(n.y*8/r)*Math.sin(n.z*7/r)+.05*Math.sin((n.x+n.z)*17/r);a.setXYZ(i,n.x*k,n.y*k,n.z*k)}
  g.computeVertexNormals();return mesh(g,mat(c,.95),x,y,z,par);
}
for(const [x,z] of [[9,-6],[-10,-4],[14,8],[-14,12],[6,18],[-22,-6],[24,-10],[-28,14],[30,16],[2,-38]]){
  const t=new THREE.Group();t.position.set(x,0,z);scene.add(t);
  mesh(new THREE.CylinderGeometry(.13,.26,2.4,16),0x6b4a2b,0,1.2,0,t);
  blob(1.15,0x3b7a33,0,2.9,0,t);blob(.75,0x4a8c3a,.7,2.5,.2,t);blob(.8,0x2f6b2c,-.6,2.6,-.3,t);blob(.7,0x52953f,.1,3.7,.1,t);solid(t);
}
for(let i=0;i<36;i++){const a=i*2.4,d=12+i%23*2.1;blob(.2+i%5*.08,i%2?0x3f7d35:0x548f3c,Math.cos(a)*d,.15,Math.sin(a)*d,scene)}
const puff=tex(128,128,g=>{const s=g.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,255,255,.95)");s.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=s;g.fillRect(0,0,128,128)});
for(let i=0;i<70;i++){const c=new THREE.Sprite(new THREE.SpriteMaterial({map:puff,fog:false,transparent:true,opacity:.7,depthWrite:false}));const k=Math.floor(i/7),a=k*.68;c.position.set(Math.cos(a)*220+(i%7)*9-30,55+k%3*14+i%3*3,Math.sin(a)*220);c.scale.set(34,17,1);scene.add(c)}
const rings=[[0,2,-8],[6,3.5,-16],[-6,5,-14],[-12,3,2],[10,4,6],[18,6,-14],[-20,4,-14],[0,3,16],[-10,5,20],[20,3,18]].map(q=>{
  const o=mesh(new THREE.TorusGeometry(1.1,.08,24,96),new THREE.MeshStandardMaterial({color:0xff6a00,emissive:0xff6a00,emissiveIntensity:.5}),...q);
  mesh(new THREE.CylinderGeometry(.04,.06,q[1]-1.1,16),mat(0xc9ccd1,.3,.8),q[0],(q[1]-1.1)/2,q[2]);return o});
// Ek alan: yol, araçlar, gölet, hangar, kemerler, lambalar, rüzgâr tulumu, balonlar, iniş pistleri
const flat=(g,c,x,y,z)=>{const m=mesh(g,c,x,y,z);m.rotation.x=-Math.PI/2;m.castShadow=false;return m};
flat(new THREE.PlaneGeometry(90,5),mat(0x3a3d42,.9),0,.012,26);
for(let x=-42;x<45;x+=5)flat(new THREE.PlaneGeometry(2.2,.16),mat(0xf4f1e8),x,.022,26);
[[-20,24.8,0xc0392b],[-4,27.2,0x2563c9],[18,24.8,0xf2f3f5]].forEach(([x,z,c])=>{
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const paint=new THREE.MeshPhysicalMaterial({color:c,roughness:.3,clearcoat:1});
  mesh(new RoundedBoxGeometry(2.8,.6,1.4,5,.28),paint,0,.6,0,g);mesh(new RoundedBoxGeometry(1.5,.6,1.3,5,.28),mat(0x24405c,.1,.7),-.15,1.05,0,g);
  for(const a of [-.9,.9])for(const b of [-.7,.7])mesh(new THREE.TorusGeometry(.23,.11,12,32),mat(0x17181a),a,.34,b,g);solid(g)});
flat(new THREE.CircleGeometry(6,64),new THREE.MeshStandardMaterial({color:0x3f8fb5,roughness:.05,metalness:.6}),24,.02,8);
flat(new THREE.TorusGeometry(6,.3,10,72),mat(0xb8ad95),24,.05,8);
const hangar=mesh(new THREE.CylinderGeometry(4,4,9,48,1,true,0,Math.PI),new THREE.MeshStandardMaterial({color:0xaeb6bf,metalness:.7,roughness:.35,side:2}),-30,0,-4);
hangar.rotation.z=Math.PI/2;for(const s of [-1,1])solid(mesh(new THREE.CapsuleGeometry(.25,3,8,20),0xff6a00,-30+s*4.5,1.7,0));
for(const [x,z,a] of [[0,-24,0],[16,-12,.9],[-18,10,-.7]]){
  const m=mesh(new THREE.TorusGeometry(2.2,.2,20,80,Math.PI),0x2563c9,x,0,z);m.rotation.y=a;
  for(const s of [-1,1])solid(mesh(new THREE.SphereGeometry(.3,24,16),0xf2f3f5,x+Math.cos(a)*2.2*s,.25,z-Math.sin(a)*2.2*s))}
for(let x=-35;x<=35;x+=14){solid(mesh(new THREE.CylinderGeometry(.08,.12,4,20),0x44474d,x,2,30));mesh(new THREE.SphereGeometry(.28,24,16),new THREE.MeshStandardMaterial({color:0xfff3c4,emissive:0xffd36b,emissiveIntensity:.8}),x,4.1,30)}
for(let i=0;i<8;i++){const m=mesh(new THREE.CylinderGeometry(.045,.06,2,16),i%2?0xf2f3f5:0xff3b30,-8+(i%2)*1.6,1,8+i*1.8);solid(m)}
mesh(new THREE.CylinderGeometry(.05,.07,3.4,16),0xc9ccd1,5,1.7,3);
const sock=mesh(new THREE.CylinderGeometry(.08,.3,1.3,32,1,true),new THREE.MeshStandardMaterial({color:0xff6a00,side:2}),5.6,3.3,3);sock.rotation.z=Math.PI/2;
const pads=[[14,-4],[-14,-12]];
for(const [x,z] of pads){flat(new THREE.CircleGeometry(.9,48),mat(0x2563c9),x,.02,z);flat(new THREE.RingGeometry(.4,.55,48),mat(0xffffff),x,.03,z)}
const balloons=[[3,2,-4],[-5,1.5,-9],[12,3,-20],[-14,6,-6],[8,2.5,12],[-6,4,14],[20,2,2],[0,7,-28],[-24,3,6],[16,9,-28],[-2,2,20],[28,4,-18]].map(([x,y,z],i)=>{
  const m=mesh(new THREE.SphereGeometry(.38,40,28),new THREE.MeshPhysicalMaterial({color:[0xff2d55,0xffd60a,0x2f8cff,0x22e06b][i%4],roughness:.15,clearcoat:1}),x,y,z);m.scale.y=1.2;
  mesh(new THREE.CylinderGeometry(.006,.006,.7,6),0x555555,0,-.7,0,m);return m});
// Drone (görülebilsin diye yaklaşık 3 kat büyük)
const drone=new THREE.Group(),tilt=new THREE.Group(),rotors=[];drone.add(tilt);scene.add(drone);
const white=new THREE.MeshPhysicalMaterial({color:0xf2f3f5,roughness:.28,clearcoat:1}),dark=mat(0x1b1d21,.4,.3),orange=mat(0xff6a00,.35);
mesh(new RoundedBoxGeometry(.19,.075,.29,6,.035),white,0,0,0,tilt);
mesh(new THREE.SphereGeometry(.1,48,24,0,Math.PI*2,0,Math.PI/2),dark,0,.033,.01,tilt).scale.set(.78,.3,1.15);
mesh(new THREE.CylinderGeometry(.032,.036,.035,40),dark,0,-.004,-.15,tilt).rotation.x=Math.PI/2;
mesh(new THREE.SphereGeometry(.022,32,16),mat(0x16324f,.02,1),0,-.004,-.164,tilt);
for(const [x,z] of [[-1,-1],[1,-1],[-1,1],[1,1]]){
  const end=new THREE.Vector3(x*.21,0,z*.21);
  mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(x*.06,0,z*.08),new THREE.Vector3(x*.11,.015,z*.19),end),24,.018,12),dark,0,0,0,tilt);
  mesh(new THREE.CapsuleGeometry(.027,.035,8,24),dark,end.x,.008,end.z,tilt);
  mesh(new THREE.TorusGeometry(.145,.008,12,64),z<0?orange:dark,end.x,.045,end.z,tilt).rotation.x=Math.PI/2;
  for(let i=0;i<3;i++){const a=i*2.094+.5;const s=mesh(new THREE.CylinderGeometry(.005,.005,.15,8),z<0?orange:dark,end.x+Math.cos(a)*.072,.028,end.z+Math.sin(a)*.072,tilt);s.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(Math.cos(a),.23,Math.sin(a)).normalize())}
  const rot=new THREE.Group();rot.position.set(end.x,.058,end.z);tilt.add(rot);rotors.push(rot);
  for(const k of [-1,1]){const b=mesh(new THREE.SphereGeometry(.06,32,12),dark,k*.06,0,0,rot);b.scale.set(1,.035,.2)}
  mesh(new THREE.SphereGeometry(.014,16,8),orange,0,.004,0,rot);
  mesh(new THREE.CircleGeometry(.125,48),new THREE.MeshBasicMaterial({color:0xaab0b8,transparent:true,opacity:.14,side:2,depthWrite:false}),end.x,.057,end.z,tilt).rotation.x=Math.PI/2;
  mesh(new THREE.SphereGeometry(.009,12,8),new THREE.MeshBasicMaterial({color:z<0?0xff7a18:0x35ff77}),end.x,-.028,end.z,tilt);
}
const G=9.81,GY=.07,keys={},touch=[[0,0],[0,0]];
let flip=null,p,v,yaw,pitch,roll,bat,time,state,view=0,score,wind=false;
function reset(){balloons.forEach(b=>b.visible=true);flip=null;p=new THREE.Vector3(0,GY,0);v=new THREE.Vector3();yaw=pitch=roll=time=score=0;bat=100;state="yerde";rings.forEach(r=>r.material.color.set(0xff6a00));say("Kalkış için T tuşu veya Kalkış düğmesi")}
function say(t){$("msg").textContent=t}
const speed=()=>+$("speed").value;
const pick=id=>$(id).querySelector("[aria-pressed=true]").dataset.v;
function doFlip(){
  if(state!=="ucus"||flip)return;
  if(bat<50)return say("Takla için pil en az %50 olmalı");
  if(p.y<1)return say("Takla için en az 1 m yükselin");
  let [f,r]=pick("fdir").split(",").map(Number);
  if(!f&&!r){const s=input();f=Math.sign(s.fwd);r=Math.sign(s.side);if(!f&&!r)f=1}
  const n=+pick("fcount");
  flip={t:0,n,dur:.7*n,f,r,axis:new THREE.Vector3(-f,0,-r).normalize()};bat-=n;v.y=1.8;say("Takla!");
}
const act={
  flip:doFlip,
  takeoff(){if(state==="yerde"&&bat>10){state="kalkis";say("Kalkış yapılıyor")}},
  land(){if(state==="ucus"||state==="kalkis"){state="inis";say("İniş yapılıyor")}},
  reset,view(){view=(view+1)%3;say(["Takip kamerası","Drone kamerası","Pilot gözü"][view])},
  wind(){wind=!wind;say(wind?"Rüzgâr açık":"Rüzgâr kapalı")}
};
box.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>{act[b.dataset.act]();b.blur()});
const release=()=>{for(const k in keys)delete keys[k]};
box.querySelectorAll("button").forEach(b=>b.onmousedown=e=>e.preventDefault());
box.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>b.parentElement.querySelectorAll("button").forEach(o=>o.setAttribute("aria-pressed",o===b)));
["pointerup","change"].forEach(t=>$("speed").addEventListener(t,()=>$("speed").blur()));
document.addEventListener("visibilitychange",release);addEventListener("contextmenu",release);
const used=/^(Key[WASDTLRCVF]|Arrow|Shift)/;
addEventListener("keydown",e=>{if(!used.test(e.code)||e.ctrlKey||e.metaKey)return;e.preventDefault();keys[e.code]=1;
  if(!e.repeat)({KeyF:doFlip,KeyT:act.takeoff,KeyL:act.land,KeyR:reset,KeyC:act.view,KeyV:act.wind}[e.code]||(()=>{}))()});
addEventListener("keyup",e=>delete keys[e.code]);addEventListener("blur",()=>{for(const k in keys)delete keys[k]});
box.querySelectorAll(".stick").forEach((s,i)=>{
  const k=s.firstElementChild;
  const move=e=>{const r=s.getBoundingClientRect(),c=n=>Math.max(-1,Math.min(1,n));touch[i]=[c((e.clientX-r.left)/r.width*2-1),c(1-(e.clientY-r.top)/r.height*2)];k.style.transform=`translate(${touch[i][0]*35}px,${-touch[i][1]*35}px)`};
  const end=()=>{touch[i]=[0,0];k.style.transform=""};
  s.onpointerdown=e=>{s.setPointerCapture(e.pointerId);move(e)};s.onpointermove=e=>{if(s.hasPointerCapture(e.pointerId))move(e)};s.onpointerup=s.onpointercancel=end;
});
function input(){
  const k=(a,b)=>(keys[a]?1:0)-(keys[b]?1:0),dz=n=>Math.abs(n||0)>.12?n:0;
  const g=[...(navigator.getGamepads?.()||[])].find(Boolean)?.axes||[];
  const c=n=>Math.max(-1,Math.min(1,n));
  return{thr:c(k("ArrowUp","ArrowDown")+touch[0][1]-dz(g[1])),yaw:c(k("ArrowRight","ArrowLeft")+touch[0][0]+dz(g[0])),
    fwd:c(k("KeyW","KeyS")+touch[1][1]-dz(g[3])),side:c(k("KeyD","KeyA")+touch[1][0]+dz(g[2]))};
}
function crash(t){state="kaza";v.set(0,0,0);say(t+" Yeniden başlamak için R.")}
function step(dt){
  const s=input(),fly=state!=="yerde"&&state!=="kaza";
  if(state==="kaza"){p.y=Math.max(GY,p.y-4*dt);return}
  if(!fly){pitch=roll=0;return}
  const sp=Math.min(8,speed()*(keys.ShiftLeft||keys.ShiftRight?1.5:1)),MAXT=Math.atan(sp*.57/G);
  time+=dt;bat=Math.max(0,bat-dt*(100/780)*(1+.5*(Math.abs(s.fwd)+Math.abs(s.side)+Math.abs(s.thr))*sp/8));
  if(bat<=10&&state==="ucus"){state="inis";say("Pil kritik: otomatik iniş")}
  const free=state==="ucus";
  const ease=1-Math.exp(-dt*7);
  pitch+=((free?s.fwd:0)*MAXT-pitch)*ease;roll+=((free?s.side:0)*MAXT-roll)*ease;
  if(free)yaw-=s.yaw*1.75*dt;
  const f=G*Math.tan(pitch),r=G*Math.tan(roll),sin=Math.sin(yaw),cos=Math.cos(yaw);
  let ax=-sin*f+cos*r,az=-cos*f-sin*r;
  const drag=(s.fwd||s.side)?.57:1.8; // çubuk bırakılınca konum sistemi fren yapar
  if(wind){ax+=.7+.5*Math.sin(time*1.7);az+=.4*Math.sin(time*.9)}
  v.x+=(ax-v.x*drag)*dt;v.z+=(az-v.z*drag)*dt;
  let vy=s.thr*(1+sp*.25);
  if(flip){flip.t+=dt;ax+=(-sin*flip.f+cos*flip.r)*1.5;az+=(-cos*flip.f-sin*flip.r)*1.5;v.x+=((-sin*flip.f+cos*flip.r)*1.5)*dt;v.z+=((-cos*flip.f-sin*flip.r)*1.5)*dt;vy=flip.t<flip.dur/2?1:-1;if(flip.t>=flip.dur){flip=null;say("Takla tamamlandı")}}
  if(state==="kalkis"){vy=1;if(p.y>=1.2){state="ucus";say("Kontrol sizde. Halkalardan geçin!")}}
  if(state==="inis")vy=p.y>1?-1.2:-.5;
  v.y+=(vy-v.y)*(1-Math.exp(-dt*4));
  const old=p.clone();p.addScaledVector(v,dt);
  if(p.y>30){p.y=30;v.y=0;say("Maksimum yükseklik: 30 m")}
  const d=Math.hypot(p.x,p.z);
  if(d>100){p.x*=100/d;p.z*=100/d;v.x=v.z=0;say("Sinyal sınırı: 100 m")}
  if(p.y<=GY){p.y=GY;if(v.y<-2)return crash("Sert iniş!");v.y=0;
    if(state==="inis"||(s.thr<0&&state==="ucus")){state="yerde";v.set(0,0,0);say("Yere indiniz")}}
  if(solids.some(b=>b.distanceToPoint(p)<.3)){if(v.length()>2)return crash("Çarpışma!");p.copy(old);v.multiplyScalar(-.4)}
  for(const b of balloons)if(b.visible&&p.distanceTo(b.position)<.6){b.visible=false;say(`Balon patlatıldı! Kalan ${balloons.filter(o=>o.visible).length}`)}
  if(state==="yerde"&&pads.some(([x,z])=>Math.hypot(p.x-x,p.z-z)<.9))say("Hassas iniş! Piste tam indiniz.");
  for(const o of rings){const q=o.position;
    if((old.z-q.z)*(p.z-q.z)<=0&&Math.hypot(p.x-q.x,p.y-q.y)<1&&o.material.color.getHex()!==0x22e06b){o.material.color.set(0x22e06b);score++;say(score===rings.length?`Tebrikler! Tüm halkalar ${time.toFixed(0)} saniyede`:"Halka geçildi")}}
}
let last=performance.now();
R.setAnimationLoop(now=>{
  const dt=Math.min(.05,(now-last)/1000);last=now;step(dt);
  const w=box.clientWidth,h=$("simc").clientHeight;
  if($("simc").width!==Math.floor(w*R.getPixelRatio())){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  drone.position.copy(p);drone.rotation.y=yaw;tilt.rotation.set(-pitch,0,-roll);
  if(flip){const u=Math.min(1,flip.t/flip.dur);tilt.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(flip.axis,u*u*(3-2*u)*Math.PI*2*flip.n))}
  if(state!=="yerde"&&state!=="kaza")rotors.forEach((r,i)=>r.rotation.y+=(i%3?1:-1)*dt*55);
  drone.visible=view!==1;$("speedv").textContent=speed()+" m/s";
  const fw=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
  if(view===0){cam.position.lerp(p.clone().addScaledVector(fw,-2.2).add(new THREE.Vector3(0,.9,0)),1-Math.exp(-dt*6));cam.lookAt(p)}
  else if(view===1){cam.position.copy(p).addScaledVector(fw,.2);cam.quaternion.copy(drone.quaternion).multiply(tilt.quaternion)}
  else{cam.position.set(0,1.7,5);cam.lookAt(p)}
  $("hud").textContent=`Yükseklik ${Math.max(0,p.y-GY).toFixed(1)} m\nHız ${(Math.hypot(v.x,v.y,v.z)*3.6).toFixed(1)} km/sa\nMesafe ${Math.hypot(p.x,p.z).toFixed(0)} m\nPil %${Math.ceil(bat)}\nHalka ${score}/${rings.length}\nBalon ${balloons.filter(b=>!b.visible).length}/${balloons.length}\nSüre ${time.toFixed(0)} sn`;
  balloons.forEach((b,i)=>b.rotation.z=Math.sin(now/600+i)*.08);sock.rotation.z=wind?Math.PI/2:.35;
  R.render(scene,cam);
});
reset();
