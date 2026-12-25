(function(){
var c=document.createElement("canvas");
try{if(c.getContext("webgl2")||c.getContext("webgl"))return}catch(e){}
var P=[["Tee Off",["Up to 90 minutes flight time","Up to 40 finished aerial photos","60-90 sec promotional film","3-4 signature holes / key areas","3-day target delivery"]],
["Fairway",["Up to 3 hours flight time","60+ finished aerial photos","2-3 minute cinematic film","Flyovers for up to 9 holes","Vertical social edits","4K + 6K master delivery"]],
["Championship",["Up to 6 hours on-course coverage","Full 18-hole flyover collection","100+ finished aerial photos","Clubhouse, practice & facilities","3-4 minute cinematic film","Short-form social clips"]]];
var h='<div style="max-width:560px;margin:0 auto;padding:90px 16px 32px">';
P.forEach(function(p){h+='<h2 style="color:#ffc247">'+p[0]+'</h2><ul style="line-height:1.7"><li>'+p[1].join("</li><li>")+'</li></ul><a class="btn go" href="mailto:james@airtog.co.uk?subject='+encodeURIComponent("AirTog enquiry: "+p[0])+'">Enquire</a>'});
h+='<p style="margin-top:28px;color:#bfae96">2027 UK packages. Fully inclusive: flights from Malta, required accommodation and local ground transport.</p>';
h+='<p><a style="color:#ffc247" href="/gallery/">See the films</a> · <a style="color:#ffc247" href="/#campaigns">See the campaigns</a></p><p>james@airtog.co.uk · +356 7906 8479</p></div>';
document.documentElement.style.overflow=document.body.style.overflow="auto";
["c","tags"].forEach(function(i){document.getElementById(i).remove()});
document.querySelector(".bar").remove();
document.getElementById("where").textContent="Our packages";
document.body.insertAdjacentHTML("beforeend",h);
window.airtogNoGL=true;
})();
