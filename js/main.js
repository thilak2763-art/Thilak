(function(){
var d=document,r=d.documentElement,$=function(s){return d.querySelector(s)};
try{var t=localStorage.getItem('theme');if(t)r.dataset.theme=t}catch(e){}
var tb=$('#theme');
if(tb)tb.addEventListener('click',function(){var dark=r.dataset.theme==='dark'||(!r.dataset.theme&&matchMedia('(prefers-color-scheme:dark)').matches);var n=dark?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}});
var cl=$('#clock');
if(cl){var tick=function(){cl.textContent='Bengaluru '+new Intl.DateTimeFormat('en-IN',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date())};tick();setInterval(tick,30000)}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver' in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,n=+el.dataset.n,s=el.dataset.s||'',i=0,st=Math.max(1,Math.round(n/30));var iv=setInterval(function(){i=Math.min(n,i+st);el.textContent=i+s;if(i>=n)clearInterval(iv)},40);io.unobserve(el)})},{threshold:.6});
d.querySelectorAll('[data-n]').forEach(function(b){io.observe(b)})}
var f=$('#cf');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var n=f.n.value.trim(),m=f.m.value.trim(),st=$('#st');
if(!n||!m){st.textContent='Please fill in your name and a short message.';return}
var txt='Hi Trexark, I am '+n+'. I need: '+f.s.value+'. About my business: '+m;
st.textContent='Opening WhatsApp…';window.open('https://wa.me/919344327510?text='+encodeURIComponent(txt),'_blank','noopener')});
})();
