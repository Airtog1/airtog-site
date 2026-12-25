(function(){
var c=document.createElement("canvas");
try{if(c.getContext("webgl2")||c.getContext("webgl"))return}catch(e){}
var P=[["Photography",["Aerial photography","High-resolution stills, up to 100MP","Commercial licence"]],
["Film",["Everything in Photography","Cinematic film in 6K or 4K","Full post-production"]],
["Campaign",["Everything in Film","FPV flyovers, conditions permitting","Tailored edits for website, social media and launches"]]];
var h='<div style="max-width:560px;margin:0 auto;padding:90px 16px 32px">';
P.forEach(function(p){h+='<h2 style="color:#ffc247">'+p[0]+'</h2><ul style="line-height:1.7"><li>'+p[1].join("</li><li>")+'</li></ul><a class="btn go" href="mailto:james@airtog.co.uk?subject='+encodeURIComponent("AirTog enquiry: "+p[0])+'">Enquire</a>'});
h+='<p style="margin-top:28px"><a style="color:#ffc247" href="/gallery/">See the films</a> · <a style="color:#ffc247" href="/#campaigns">See the campaigns</a></p><p>james@airtog.co.uk · +356 7906 8479</p></div>';
document.documentElement.style.overflow=document.body.style.overflow="auto";
["c","tags"].forEach(function(i){document.getElementById(i).remove()});
document.querySelector(".bar").remove();
document.getElementById("where").textContent="Our packages";
document.body.insertAdjacentHTML("beforeend",h);
window.airtogNoGL=true;
})();
