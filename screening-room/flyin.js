(function(){if(window.airtogNoGL)return;const f=document.getElementById("fly"),v=document.getElementById("fv"),go=document.getElementById("go"),sk=document.getElementById("skip");let timers=[];f.hidden=false;document.getElementById("replay").hidden=false;
const O=innerWidth<innerHeight?"p":"l";let n=0;try{n=+localStorage.getItem("airtogFly")||0}catch(e){}
const nextClip=()=>{n=n%3+1;try{localStorage.setItem("airtogFly",n)}catch(e){}v.poster="intro/fly"+n+"-"+O+".jpg";v.src="intro/fly"+n+"-"+O+".mp4";v.load();v.play().then(()=>{if(!go.hidden){v.pause();v.currentTime=0}}).catch(()=>{})};nextClip();
 const at=(ms,fn)=>timers.push(setTimeout(fn,ms));
function enter(ms){run=null;timers.forEach(clearTimeout);timers=[];if(window.enterRoom)enterRoom(ms);f.style.opacity=0;f.style.pointerEvents="none";at(650,()=>{f.hidden=true;v.pause()})}
let run=null;
 go.onclick=()=>{go.hidden=true;sk.hidden=false;f.classList.add("on");v.playbackRate=1;
  run=()=>{run=null;timers.forEach(clearTimeout);timers=[];v.style.transition="transform 3.8s cubic-bezier(.5,0,.9,.6)";v.style.transform="scale(1.05)";at(3500,()=>enter(2300))};
  if(window.quietRoom)quietRoom();
  const tick=()=>{if(!run)v.removeEventListener("timeupdate",tick);else if(v.currentTime>0&&!v.paused){v.removeEventListener("timeupdate",tick);run()}};v.addEventListener("timeupdate",tick);
  at(12000,()=>enter(2300));v.play().catch(()=>enter(1))};
 sk.onclick=()=>enter(1);
document.getElementById("replay").onclick=()=>{timers.forEach(clearTimeout);timers=[];const b=document.getElementById("back");if(b&&!document.getElementById("info").hidden)b.click();
 if(window.holdRoom)holdRoom();f.hidden=false;f.style.opacity=1;f.style.pointerEvents="auto";f.classList.remove("on");v.style.transition="none";v.style.transform="scale(1.02)";nextClip();go.hidden=false;sk.hidden=true};
if(matchMedia("(prefers-reduced-motion:reduce)").matches)go.onclick=()=>enter(1);
})();
