/* Drone pull intro, home page. Delete this file, its <script> tag and images/intro-*.png to remove. */
(function(){
  var seen=false;try{seen=sessionStorage.getItem('airtogIntro')}catch(e){}
  if(seen||location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  try{sessionStorage.setItem('airtogIntro','1')}catch(e){}
  function el(tag,css,parent){var n=document.createElement(tag);n.style.cssText=css;parent.appendChild(n);return n}
  var root=el('div','position:fixed;inset:0;z-index:10000;overflow:hidden;cursor:pointer',document.body);
  root.id='airtog-intro';root.setAttribute('aria-hidden','true');
  var cover=el('div','position:absolute;inset:0;background:#0f1a14',root);
  var line=el('div','position:absolute;top:0;bottom:0;left:0;width:3px;background:#d9b977;display:none',root);
  var w=Math.min(innerWidth*.41,220),h=w*160/336,top='calc(50% - '+h/2+'px)',x0=innerWidth/2-w;
  var img='position:absolute;max-width:none;width:'+w+'px;height:'+h+'px;top:'+top+';opacity:0;';
  var name=el('img',img+'left:'+(innerWidth/2)+'px',cover);
  var drone=el('img',img+'left:0;transform:translateX('+x0+'px)',root);
  var done=false,start=null,loaded=0;
  function end(){if(done)return;done=true;root.remove()}
  root.addEventListener('click',end);setTimeout(end,6000);
  function clamp(v){return v<0?0:v>1?1:v}
  function ease(v){v=clamp(v);return v*v*(3-2*v)}
  function frame(now){
    if(done)return;if(start===null)start=now;var t=(now-start)/1000,x;
    name.style.opacity=drone.style.opacity=ease(t/.35);
    if(t<1.35)x=x0-(x0+w)*ease((t-1)/.35);
    else{
      var k=ease((t-1.35)/1.4);x=-w+k*(innerWidth+w);
      var edge=Math.max(0,Math.min(innerWidth,x+w*.65));
      cover.style.clipPath=cover.style.webkitClipPath='inset(0 0 0 '+edge+'px)';
      line.style.display=edge>0&&edge<innerWidth?'block':'none';line.style.transform='translateX('+edge+'px)';
    }
    drone.style.transform='translate('+x+'px,'+(t>1.35?Math.sin(t*7)*6:0)+'px)';
    if(t<2.8)requestAnimationFrame(frame);else end();
  }
  [[drone,'/images/intro-drone.png'],[name,'/images/intro-name.png']].forEach(function(p){
    p[0].onload=function(){if(++loaded===2)requestAnimationFrame(frame)};p[0].onerror=end;p[0].alt='';p[0].src=p[1];
  });
})();
