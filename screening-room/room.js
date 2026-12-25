if(!window.airtogNoGL){
const $=id=>document.getElementById(id), cv=$("c"), T=THREE;
const R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
const S=new T.Scene();S.background=new T.Color(0x0a0605);S.fog=new T.Fog(0x0a0605,30,60);
const cam=new T.PerspectiveCamera(60,1,.1,100);
const std=(c,r=.8,m=0,x)=>new T.MeshStandardMaterial(Object.assign({color:new T.Color(c).convertSRGBToLinear(),roughness:r,metalness:m},x));
const glowM=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
const add=(g,m,x,y,z,p=S)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
const box=(w,h,d,m,x,y,z)=>add(new T.BoxGeometry(w,h,d),m,x,y,z);
function tex(w,h,draw,rx=1,ry=1){const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t}
const noise=(base,n,a)=>(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){g.fillStyle=`rgba(${Math.random()<.5?"0,0,0":"255,210,160"},${Math.random()*a})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}};
const wood=tex(256,512,(g,w,h)=>{g.fillStyle="#4a2d1b";g.fillRect(0,0,w,h);for(let i=0;i<420;i++){g.strokeStyle=`rgba(${Math.random()<.5?"20,8,2":"150,95,55"},${Math.random()*.35})`;const x=Math.random()*w;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+8,h*.3,x-8,h*.6,x+3,h);g.stroke()}},1,1);
const carpet=std(0xffffff,1,0,{map:tex(256,256,noise("#2c1a16",5000,.25),6,6)});
const leatherBump=tex(256,256,noise("#808080",9000,.5),2,2);
const leather=std(0x541c17,.48,.05,{bumpMap:leatherBump,bumpScale:.006}), leatherD=std(0x32100d,.55,.05,{bumpMap:leatherBump,bumpScale:.006});
const brass=std(0xc9a060,.3,.85), dark=std(0x1a100d,.7,.2), woodM=std(0xffffff,.55,.05,{map:wood});

/* hall */
const HW=9.6, FZ=-13, BZ=13;
const floor=add(new T.PlaneGeometry(HW*2,BZ-FZ),carpet,0,0,0);floor.rotation.x=-Math.PI/2;
const ceil=add(new T.PlaneGeometry(HW*2,BZ-FZ),std(0x140c0a,1),0,9.5,0);ceil.rotation.x=Math.PI/2;
for(let x=-6;x<=6;x+=4)for(let z=-7;z<=10;z+=3.4){const d=add(new T.CircleGeometry(.08,12),glowM(0xffd9a0),x,9.48,z);d.rotation.x=Math.PI/2}
const glow=tex(128,256,(g,w,h)=>{const r=g.createRadialGradient(64,0,2,64,0,250);r.addColorStop(0,"rgba(255,190,110,.95)");r.addColorStop(.3,"rgba(255,140,60,.35)");r.addColorStop(1,"rgba(255,120,40,0)");g.save();g.beginPath();g.moveTo(52,0);g.lineTo(76,0);g.lineTo(128,256);g.lineTo(0,256);g.clip();g.filter="blur(5px)";g.fillStyle=r;g.fillRect(0,0,w,h);g.restore()});
const glowMat=new T.MeshBasicMaterial({map:glow,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
for(const s of[-1,1]){box(.2,9.5,BZ-FZ,std(0x2a1810,.9),s*(HW+.1),4.75,0);
 for(let z=FZ+1.6;z<BZ;z+=3.2){box(.16,7.6,2.3,woodM,s*(HW-.06),4,z);
  for(let k=-4;k<=4;k++)box(.05,7.6,.05,dark,s*(HW-.16),4,z+k*.25);
  box(.22,8.4,.36,dark,s*(HW-.1),4.2,z+1.6);
  const lx=s*(HW-.3),lz=z+1.6,cy=4.6;box(.18,.42,.22,brass,lx,cy,lz);
  for(const d of[1,-1]){add(new T.CircleGeometry(.07,10),glowM(0xffe2b0),lx,cy+d*.22,lz).rotation.x=-d*Math.PI/2;
   const p=add(new T.PlaneGeometry(1.5,2.6),glowMat,s*(HW-.24),cy+d*1.52,lz);p.rotation.y=-s*Math.PI/2;if(d>0)p.rotation.z=Math.PI}}
 for(const h of[.12,8.45])box(.08,.06,BZ-FZ,brass,s*(HW-.18),h,0)}
box(HW*2,9.5,.2,std(0x1c100c,.95),0,4.75,BZ+.1);box(HW*2,9.5,.2,std(0x100807,1),0,4.75,FZ-.3);
box(2.6,1.1,.1,glowM(0x120a08),0,6.2,BZ-.05);box(.5,.3,.12,glowM(0xaad4ff),0,6.2,BZ-.12);
/* curtains */
const curtain=std(0x4d0f12,.85);
for(const s of[-1,1])for(let i=0;i<9;i++)add(new T.CylinderGeometry(.2,.26,8.6,12),curtain,s*(6.55+i*.33),4.3,FZ+.25+(i%2)*.12);
for(let i=0;i<50;i++)add(new T.SphereGeometry(.34,10,8),curtain,-8.6+i*.35,8.7,FZ+.3).scale.y=1.5;
box(12.8,.5,1.2,dark,0,.25,FZ+.7);
for(let x=-6;x<=6;x+=.6)add(new T.SphereGeometry(.035,6,6),glowM(0xffb45a),x,.45,FZ+1.33);

/* screen */
const sc=document.createElement("canvas");sc.width=1280;sc.height=720;const sg=sc.getContext("2d");
const st=new T.CanvasTexture(sc);st.encoding=T.sRGBEncoding;st.minFilter=T.LinearFilter;st.generateMipmaps=false;
const geo=new T.PlaneGeometry(12,6.75,32,1),pa=geo.attributes.position;
for(let i=0;i<pa.count;i++)pa.setZ(i,(pa.getX(i)/6)**2*.7);
add(geo,new T.MeshBasicMaterial({map:st,toneMapped:false}),0,4.35,FZ+.2);
for(const y of[.93,7.77])box(12,.09,.1,dark,0,y,FZ+.5);

/* lights */
S.add(new T.HemisphereLight(0xffe0c0,0x2a1208,.55));
const scr=new T.PointLight(0xbfd8ff,1.1,26,1.6);scr.position.set(0,4.5,FZ+3);S.add(scr);
for(const[x,z]of[[-7,-4],[7,-4],[-7,5],[7,5]]){const l=new T.PointLight(0xff9a48,.75,15,1.8);l.position.set(x,5,z);S.add(l)}
const key=new T.DirectionalLight(0xffd8b0,.35);key.position.set(-4,10,-6);S.add(key);

/* seats */
function rbox(w,h,d,r){const s=new T.Shape(),x=-w/2+r,y=-h/2+r,X=w/2-r,Y=h/2-r;s.absarc(X,Y,r,0,Math.PI/2);s.absarc(x,Y,r,Math.PI/2,Math.PI);s.absarc(x,y,r,Math.PI,Math.PI*1.5);s.absarc(X,y,r,Math.PI*1.5,Math.PI*2);
 const b=Math.min(r*.6,d/3),g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelThickness:b,bevelSize:b*.6,bevelOffset:-b*.6,bevelSegments:3,curveSegments:5});g.translate(0,0,-(d-2*b)/2);return g}
const parts=[ /* geometry, material, x,y,z, tilt ; seat faces -z */
 [rbox(.78,.3,.74,.1),leatherD,0,.22,0,0],
 [rbox(.66,.2,.66,.09),leather,0,.45,-.05,0],
 [rbox(.68,.8,.2,.14),leather,0,.92,.34,.16],
 [rbox(.52,.26,.14,.11),leather,0,1.24,.3,.16],
 [rbox(.5,.05,.05,.02),leatherD,0,.98,.22,.16],
 [rbox(.15,.4,.76,.06),leather,-.45,.47,0,0],
 [rbox(.15,.4,.76,.06),leather,.45,.47,0,0],
 [new T.TorusGeometry(.052,.012,8,16),brass,-.45,.675,-.27,Math.PI/2],
 [new T.TorusGeometry(.052,.012,8,16),brass,.45,.675,-.27,Math.PI/2]];
const XS=[-5.4,-4.35,-3.3,-2.25,-1.2,1.2,2.25,3.3,4.35,5.4], NR=7, rz=r=>1.6+r*1.65, ry=r=>.1+r*.36;
const seats=[];for(let r=0;r<NR;r++)XS.forEach((x,i)=>seats.push({r,i,x,y:ry(r),z:rz(r),tier:0}));
const M=new T.Matrix4(),q=new T.Quaternion(),one=new T.Vector3(1,1,1);
const place=(p,s)=>M.compose(new T.Vector3(s.x+p[2],s.y+p[3],s.z+p[4]),q.setFromEuler(new T.Euler(p[5],0,0)),one);
for(const p of parts){const m=new T.InstancedMesh(p[0],p[1],seats.length);seats.forEach((s,i)=>m.setMatrixAt(i,place(p,s)));S.add(m)}
const gold=std(0xffb224,.4,.2,{emissive:new T.Color(0xff8a00),emissiveIntensity:.45});
const heroes=[-2.25,0,2.25].map((x,k)=>{const g=new T.Group(),mat=gold.clone();mat.emissiveIntensity=.12;mat.color.multiplyScalar(.7);g.position.set(x,.3,-4.2);g.scale.setScalar(1.3);S.add(g);
 for(const p of parts.slice(0,7)){const m=add(p[0],mat,p[2],p[3],p[4],g);m.rotation.x=p[5];m.userData.k=k}
 for(const p of parts.slice(7))add(p[0],p[1],p[2],p[3],p[4],g).rotation.x=p[5];
 box(2,.3,1.9,dark,x,.15,-4.2);box(1.9,.03,.03,glowM(0xffd27a),x,.29,-3.24);return{g,mat,x}});
const spot=new T.PointLight(0xffd9a0,.8,9,1.6);spot.position.set(0,4,-2.5);S.add(spot);
/* risers, step lights, rails */
const tierCol=[0xffb45a,0xffd27a,0xfff0c8];
for(let r=0;r<NR;r++){const y=ry(r),z=rz(r);box(12.2,y,1.65,carpet,0,y/2,z);
 for(const x of[-3.3,3.3]){box(5,.025,.03,glowM(tierCol[1]),x,y-.03,z-.84)}
 for(const x of[-.55,.55])box(.06,.03,.5,glowM(0xffc873),x,y+.015,z-.45);
 for(const x of[-.55,.55])for(const k of[0,1])box(.11,.02,.02,glowM(0xffc873),x*13.6,y*.5+.1+k*.01,z)}
for(const s of[-1,1]){const x=s*6.3,len=Math.hypot(NR*1.65,(NR-1)*.36);
 const rail=add(new T.CylinderGeometry(.04,.04,len,10),brass,x,ry(4)+1,rz(4));rail.rotation.x=Math.PI/2-Math.atan(.36/1.65);
 for(let r=0;r<NR;r+=2)add(new T.CylinderGeometry(.025,.025,1,8),brass,x,ry(r)+.5,rz(r))}

/* media */
const NAMES={muirfield:"Muirfield",northberwick:"North Berwick",swinley:"Swinley Forest",standrews:"St Andrews",rsg:"Royal St George's",kingsbarns:"Kingsbarns",ganton:"Ganton",ballybunion:"Ballybunion",portmarnock:"Portmarnock",lofoten:"Lofoten Links",cinque:"Royal Cinque Ports",enodoc:"St Enodoc",ballyliffin:"Ballyliffin",camberley:"Camberley Heath",depan:"De Pan",perranporth:"Perranporth",sheringham:"Sheringham"},KEYS=Object.keys(NAMES);
const COURSES=["Ballybunion","Camberley Heath","De Pan","Ganton","Kingsbarns","Lofoten Links","Muirfield","North Berwick","Perranporth","Portmarnock","Portstewart","Royal Cinque Ports","Royal St George's","St Andrews","St Enodoc","Swinley Forest"];
const PHOTOS=[];for(let j=0;j<4;j++)for(const c of[6,7,15,13,0,5,4,8,3,11,12,9,10,14,2,1])if(c!==10)PHOTOS.push([String(c).padStart(2,"0")+"-"+j,COURSES[c]]);
const IG="https://www.instagram.com/",CAMPS=[
["North Berwick Golf Club","Social campaign","07-0","reel/DbGOhaPuDRU/"],["Gullane Golf Club","Social campaign",null,"reel/DaA47XcCcXi/"],
["Royal Cinque Ports Golf Club","Social campaign","11-0","reel/Dbtn_JyRg_B/"],["De Pan Golf Club","Social campaign","02-0","reel/DYSiHhXoBtd/"],
["Narin and Portnoo Links","Photography campaign",null,"p/DV_0cghgEIn/"],["St Enodoc Golf Club","Film campaign","14-0","reel/Db8tzfniB_8/"],
["Royal St George's Golf Club","Photography campaign","12-0","p/DY5CPB5k32s/"],["The Island Golf Club","Social campaign",null,"reel/DWRqaA6orP5/"],
["Ganton Golf Club","Social campaign","03-0","reel/DVLu4zVCIIo/"],["St Enodoc Golf Club","Photography campaign","14-1","p/DbtRJI9kxN7/"]];
let ca=0,caAt=0;
const photos={};let pi=0,flip=0;
const load=k=>{if(!photos[k]){const im=photos[k]=new Image();fetch("g/"+k+".webp").then(r=>r.blob()).then(b=>im.src=URL.createObjectURL(b)).catch(()=>{})}return photos[k]};
const photo=i=>load(PHOTOS[i%PHOTOS.length][0]);
const blob=async f=>URL.createObjectURL(await(await fetch(f==="rsg.mp4"?"intro/screen.mp4":"../gallery/"+f)).blob());
const stills={},vid=document.createElement("video");vid.muted=true;vid.loop=false;vid.playsInline=true;vid.setAttribute("playsinline","");
let ci=0,token=0,sel=null,since=0;
const still=k=>{if(!stills[k]){const im=stills[k]=new Image();blob(k+".jpg").then(u=>im.src=u).catch(()=>{})}return stills[k]};
async function play(i){ci=(i+KEYS.length)%KEYS.length;since=performance.now();const k=KEYS[ci],t=++token;still(k);vid.removeAttribute("src");
 try{const u=await blob(k+".mp4");if(t!==token){URL.revokeObjectURL(u);return}URL.revokeObjectURL(vid.dataset.u||"");vid.dataset.u=u;vid.src=u;await vid.play()}catch(e){}}
vid.onended=()=>play(ci+1);
const INTRO=7000,WORK=2200;let began=0,phase="home";
function wrap(t,x,y,w,lh){let l="";for(const word of t.split(" ")){if(l&&sg.measureText(l+word).width>w){sg.fillText(l,x,y);y+=lh;l=""}l+=word+" "}sg.fillText(l,x,y);return y+lh}
function footage(now){
 if(phase==="work"&&(sel===0||(sel===2&&flip))){const el=now-began-WORK,n=Math.floor(Math.max(0,el)/3500),src=photo(n);photo(n+1);
  sg.fillStyle="#0b1210";sg.fillRect(0,0,1280,720);const w=src.naturalWidth,h=src.naturalHeight;
  if(w){const z=Math.min(1280/w,720/h),bg=Math.max(1280/w,720/h);sg.globalAlpha=.3;sg.drawImage(src,640-w*bg/2,360-h*bg/2,w*bg,h*bg);sg.globalAlpha=1;sg.drawImage(src,640-w*z/2,360-h*z/2,w*z,h*z)}
  if(sel===2&&el>10500){flip=0;since=now;play(ci+1)}
  return PHOTOS[n%PHOTOS.length][1]}
 const k=KEYS[ci],src=vid.readyState>=2&&vid.src?vid:still(k),w=src.videoWidth||src.naturalWidth,h=src.videoHeight||src.naturalHeight;
 sg.fillStyle="#0b1210";sg.fillRect(0,0,1280,720);if(w){const z=Math.max(1280/w,720/h);sg.drawImage(src,640-w*z/2,360-h*z/2,w*z,h*z)}return NAMES[k]}
function showCamp(i){ca=(i+CAMPS.length)%CAMPS.length;caAt=performance.now();const c=CAMPS[ca];$("open").href=IG+c[3];$("said").textContent=c[0]+", "+c[1]}
function card(now){if(now-caAt>5000)showCamp(ca+1);const c=CAMPS[ca];sg.fillStyle="#0e0907";sg.fillRect(0,0,1280,720);
 if(c[2]){const src=load(c[2]),w=src.naturalWidth,h=src.naturalHeight;if(w){const z=Math.max(1280/w,720/h);sg.drawImage(src,640-w*z/2,360-h*z/2,w*z,h*z)}}
 sg.fillStyle=c[2]?"#000b":"#0000";sg.fillRect(0,450,1280,270);sg.textAlign="center";const y=c[2]?565:340;
 sg.fillStyle="#fff";sg.font="800 72px system-ui,sans-serif";sg.fillText(c[0],640,y,1200);sg.fillStyle="#ffc247";sg.font="44px system-ui,sans-serif";sg.fillText(c[1]+"  ·  "+(ca+1)+" of "+CAMPS.length,640,y+85);st.needsUpdate=true}
function paint(now){if(phase==="camps")return card(now);if(now-since>12000&&phase!=="offer"){play(ci+1);if(sel===2&&phase==="work"){flip=1;began=now-WORK}}
 const k=footage(now),t=sel!==null&&TIERS[sel],el=now-began;
 if(phase==="offer"&&el>INTRO){phase="work";began=now;flip=0;play(0);marks()}
 if(phase==="offer"){sg.fillStyle="#0e0907ee";sg.fillRect(0,0,1280,720);sg.textAlign="left";
  sg.fillStyle="#ffc247";sg.font="800 96px system-ui,sans-serif";sg.fillText(t.n,70,125);
  sg.fillStyle="#d9c7a8";sg.font="38px system-ui,sans-serif";sg.fillText(t.d,72,185);sg.font="46px system-ui,sans-serif";
  t.i.forEach((x,i)=>{sg.globalAlpha=Math.min(1,Math.max(0,(el-500-i*600)/500));const y=270+i*66;sg.fillStyle="#ffc247";sg.fillRect(74,y-22,14,14);sg.fillStyle="#fff";sg.fillText(x,114,y,1096)});sg.globalAlpha=1;
  sg.fillStyle="#ffc247";sg.font="700 30px system-ui,sans-serif";sg.fillText("FULLY INCLUSIVE: flights from Malta, accommodation and local transport",72,678,1140);
  sg.fillStyle="#ffc247";sg.fillRect(0,708,1280*el/INTRO,12)}
 else{const intro=phase==="work"&&el<WORK;if(intro){sg.fillStyle="#000a";sg.fillRect(0,0,1280,720);sg.textAlign="center";sg.fillStyle="#fff";sg.font="800 110px system-ui,sans-serif";sg.fillText("MY WORK",640,330);sg.font="46px system-ui,sans-serif";sg.fillStyle="#ffc247";sg.fillText("400 million views",640,430);sg.fillStyle="#fff";sg.fillText("Used by the BBC, Sky Sports and Today's Golfer",640,500)}
  else{const g=sg.createLinearGradient(0,540,0,720);g.addColorStop(0,"#0000");g.addColorStop(1,"#000d");sg.fillStyle=g;sg.fillRect(0,540,1280,180);
   sg.textAlign="left";sg.fillStyle="#fff";sg.font="700 62px system-ui,sans-serif";sg.fillText(phase==="work"?k:"Choose your seat",48,665)}}
 st.needsUpdate=true}

/* projector beam + dust */
const beamM=new T.MeshBasicMaterial({color:0x9fc4ff,transparent:true,opacity:.028,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
const A0=[0,6.2,BZ-.2],C=[[-5.8,7.6],[5.8,7.6],[5.8,1.2],[-5.8,1.2]].map(([x,y])=>[x,y,FZ+1]);
for(let i=0;i<4;i++){const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute([...A0,...C[i],...C[(i+1)%4]],3));S.add(new T.Mesh(g,beamM))}
const DN=420,dp=new Float32Array(DN*3);for(let i=0;i<DN;i++){const t=.3+Math.random()*.7,u=Math.random()*2-1,v=Math.random()*2-1;dp.set([u*5.8*t,6.2+(4.4-6.2+v*3.2)*t,BZ-.2+(FZ+1-BZ)*t],i*3)}
const dg=new T.BufferGeometry();dg.setAttribute("position",new T.BufferAttribute(dp,3));
const dust=new T.Points(dg,new T.PointsMaterial({color:0xdbe8ff,size:.028,transparent:true,opacity:.35,map:tex(32,32,(g)=>{const r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,"#fff");r.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=r;g.fillRect(0,0,32,32)}),blending:T.AdditiveBlending,depthWrite:false}));S.add(dust);

/* camera + UI */
const TIERS=[
{n:"Tee Off",d:"Focused hero-content shoot",i:["Up to 90 minutes flight time","Up to 40 finished aerial photos","60-90 sec promotional film","3-4 signature holes / key areas","3-day target delivery"]},
{n:"Fairway",d:"Expanded course campaign · Most popular",i:["Up to 3 hours flight time","60+ finished aerial photos","2-3 minute cinematic film","Flyovers for up to 9 holes","Vertical social edits","4K + 6K master delivery"]},
{n:"Championship",d:"Complete 18-hole content library",i:["Up to 6 hours on-course coverage","Full 18-hole flyover collection","100+ finished aerial photos","Clubhouse, practice & facilities","3-4 minute cinematic film","Short-form social clips"]}];
const V=(x,y,z)=>new T.Vector3(x,y,z),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const home=()=>innerWidth<innerHeight?{p:V(0,5.6,2.2),t:V(0,2,-9),h:60}:{p:V(0,5,1.6),t:V(0,2,-9),h:76};
const front=()=>{const h=Math.min(innerWidth<innerHeight?64:80,2*Math.atan(Math.tan(46*Math.PI/180)*innerWidth/innerHeight)*180/Math.PI),d=6.2/Math.tan(h*Math.PI/360);return{p:V(0,4.35,FZ+.6+d),t:V(0,4.35,FZ),h}};
let now={p:V(-7,8.8,9),t:V(1,0,-3),h:70},from,to,t0,dur,yaw=0,pitch=0,lift=0;
function fly(dest,ms){from={p:now.p.clone(),t:now.t.clone(),h:now.h};to=dest;t0=performance.now();dur=calm?1:ms}
const marks=()=>{$("camps").hidden=phase!=="camps";[...$("tiers").children].forEach((b,i)=>b.setAttribute("aria-pressed",sel===i));$("work").hidden=phase!=="offer";$("again").hidden=phase!=="work"};
function choose(k){sel=k;yaw=pitch=0;phase="offer";const t=TIERS[k];
 heroes.forEach((h,i)=>h.mat.emissiveIntensity=i===k?.5:.06);fly(front(),2000);began=performance.now()+(calm?0:1500);
 $("where").textContent=t.n+" package";$("said").textContent=t.n+": "+t.i.join(". ");
 $("enq").href="mailto:james@airtog.co.uk?subject="+encodeURIComponent("AirTog enquiry: "+t.n);$("info").hidden=false;$("tags").hidden=true;$("hint").textContent="james@airtog.co.uk · +356 7906 8479";play(ci);marks()}
function campaigns(){sel=3;yaw=pitch=0;phase="camps";heroes.forEach(h=>h.mat.emissiveIntensity=.12);fly(front(),2000);showCamp(0);
 $("where").textContent="Previous campaigns";$("enq").href="mailto:james@airtog.co.uk?subject="+encodeURIComponent("AirTog enquiry: campaign");$("info").hidden=false;$("tags").hidden=true;$("hint").textContent="james@airtog.co.uk · +356 7906 8479";marks()}
function leave(){sel=null;phase="home";yaw=pitch=0;heroes.forEach(h=>h.mat.emissiveIntensity=.12);$("info").hidden=true;$("tags").hidden=false;$("where").textContent="Choose your seat";$("hint").textContent="Tap a seat to see the package.";marks();fly(home(),1800)}
const tags=TIERS.map((t,i)=>{const mk=c=>Object.assign(document.createElement("button"),{type:"button",textContent:t.n,onclick:()=>choose(i)});$("tiers").append(mk());const b=mk();$("tags").append(b);return b});
$("tiers").append(Object.assign(document.createElement("button"),{type:"button",textContent:"My campaigns",onclick:campaigns}));$("prev").onclick=()=>showCamp(ca-1);$("next").onclick=()=>showCamp(ca+1);
$("back").onclick=leave;$("work").onclick=()=>{began=performance.now()-INTRO};$("again").onclick=()=>choose(sel);marks();
const ray=new T.Raycaster();let down=null;
cv.onpointerdown=e=>{down={x:e.clientX,y:e.clientY,yaw,pitch,m:0};cv.setPointerCapture(e.pointerId);vid.play().catch(()=>{})};
cv.onpointermove=e=>{if(!down)return;const dx=e.clientX-down.x,dy=e.clientY-down.y;down.m=Math.max(down.m,Math.hypot(dx,dy));
 yaw=Math.max(-.7,Math.min(.7,down.yaw+dx*.004));pitch=Math.max(-.35,Math.min(.35,down.pitch+dy*.003))};
cv.onpointerup=e=>{if(down&&down.m<8&&sel===null){ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);const h=ray.intersectObjects(heroes.map(h=>h.g),true).find(h=>h.object.userData.k!==undefined);if(h)choose(h.object.userData.k)}down=null};
addEventListener("resize",()=>{R.setSize(innerWidth,innerHeight,false);fly(sel===null?home():front(),1)});
R.setSize(innerWidth,innerHeight,false);fly(front(),1);play(KEYS.indexOf("rsg"));
let drawn=0;function frame(ts){if(window.flyBusy&&drawn>5)return;drawn++;const k=Math.min(1,Math.max(0,(ts-t0)/dur)),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
 now.p.lerpVectors(from.p,to.p,e);now.t.lerpVectors(from.t,to.t,e);now.h=from.h+(to.h-from.h)*e;
 const a=innerWidth/innerHeight;cam.aspect=a;cam.fov=Math.min(92,2*Math.atan(Math.tan(now.h*Math.PI/360)/a)*180/Math.PI);
 const want=document.querySelector(".bar").offsetHeight*.45;lift+=(want-lift)*.08;cam.setViewOffset(innerWidth,innerHeight,0,lift,innerWidth,innerHeight);
 const li=arrive?Math.min(1,(ts-arrive)/2300):0;R.toneMappingExposure=arrive?.25+.9*li*li:.25;
 dust.position.y=Math.sin(ts/1700)*.08;cam.position.copy(now.p);if(arrive&&li<1)cam.position.y+=Math.sin(li*Math.PI)*(calm?0:1.6);const d=now.t.clone().sub(now.p),sph=new T.Spherical().setFromVector3(d);sph.theta+=yaw;sph.phi=Math.max(.2,Math.min(2.9,sph.phi-pitch));
 cam.lookAt(d.setFromSpherical(sph).add(now.p));cam.updateMatrixWorld();paint(ts);
 heroes.forEach((h,i)=>{const v=V(h.x,2.45+(i===1?.5:0),-4.2).project(cam),b=tags[i];b.style.left=(v.x+1)*innerWidth/2+"px";b.style.top=(1-v.y)*innerHeight/2+"px"});
 R.render(S,cam)}
let arrive=0;window.quietRoom=()=>{window.flyBusy=true;vid.pause()};window.enterRoom=ms=>{window.flyBusy=false;arrive=performance.now();fly(front(),1);now={p:front().p,t:front().t,h:front().h};fly(home(),ms);play(KEYS.indexOf("rsg"))};
window.holdRoom=()=>{window.flyBusy=false;arrive=0;fly(front(),1)};
R.setAnimationLoop(frame);
}
