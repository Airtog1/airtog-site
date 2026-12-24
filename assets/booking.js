/* Booking panel shown before the mail app. Remove the <script> tag to roll back. */
(function(){
var css='#bk{position:fixed;inset:0;margin:0;max-width:none;max-height:none;width:100%;height:100%;border:0;padding:0;background:transparent;color:#f8f5ec}#bk::backdrop{background:rgba(5,10,7,.75);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}#bk[open]{display:flex;align-items:flex-end;justify-content:center}'
+'#bk .s{width:min(100%,460px);background:#0f1a14;padding:0 22px 30px;clip-path:polygon(28px 0,100% 0,100% 100%,0 100%,0 28px);animation:bk .35s ease-out}@keyframes bk{from{transform:translateY(100%)}}@media(min-width:700px){#bk[open]{align-items:center}}@media(prefers-reduced-motion:reduce){#bk .s{animation:none}}'
+'#bk .p{margin:0 -22px;height:170px;background:linear-gradient(transparent 40%,#0f1a14),url(/images/opt/scotland-links-sunset-768.webp) center/cover;position:relative}#bk .x{position:absolute;right:14px;top:14px;width:40px;height:40px;border:0;border-radius:50%;background:#0009;color:#fff;font-size:22px;cursor:pointer}'
+'#bk small{display:block;color:#d9b977;letter-spacing:.2em;font-size:11px;text-transform:uppercase}#bk h2{font:500 34px/1.1 "Cormorant",Georgia,serif;margin:8px 0 10px;color:#f8f5ec}#bk p{font-size:14px;line-height:1.5;color:#f8f5eccc;margin:0 0 20px}'
+'#bk .b{display:flex;justify-content:space-between;align-items:center;width:100%;box-sizing:border-box;height:56px;padding:0 24px;margin-top:10px;border:0;font:700 12px Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;text-decoration:none;cursor:pointer;background:#d9b977;color:#141a10;clip-path:polygon(16px 0,100% 0,100% calc(100% - 16px),calc(100% - 16px) 100%,0 100%,0 16px)}#bk .c{background:#f8f5ec}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var d=document.createElement('dialog');d.id='bk';d.setAttribute('aria-labelledby','bkt');
d.innerHTML='<div class="s"><div class="p"><button class="x" aria-label="Close">×</button></div><small>AirTog · Booking 2027/28</small><h2 id="bkt">Let’s film your course.</h2><p>Aerial photography and film across the UK, Ireland and Europe.</p><a class="b">Email AirTog <span>↗\uFE0E</span></a><button class="b c">Copy email address <span>⧉</span></button></div>';
document.body.appendChild(d);
var go=d.querySelector('a.b'),copy=d.querySelector('.c');
d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.x'))d.close()});
copy.addEventListener('click',function(){var t=copy.firstChild;navigator.clipboard.writeText('james@airtog.co.uk').then(function(){t.textContent='Copied '},function(){t.textContent='james@airtog.co.uk '})});
document.querySelectorAll('a.header-cta,.hero-actions a[href^="mailto:"]').forEach(function(a){a.addEventListener('click',function(e){if(!d.showModal)return;e.preventDefault();go.href=a.href;copy.firstChild.textContent='Copy email address ';d.showModal()})});
})();
