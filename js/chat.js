/* Trexark chat: asks name, service and message, then opens WhatsApp with everything filled in.
   To change the number, edit NUM (country code first, no + or spaces). */
(function(){
var NUM='919344327510',d=document,open=false,step=0,a={name:'',service:'',msg:''};
var SV=['Logo','Website','E-commerce store','Company profile','Social media','Google & JustDial','Ads & marketing','Billing & automation','Not sure yet'];
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var b=el('button','cb-open');b.type='button';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','cb');
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/></svg><span>Chat with us</span>';
var p=el('section','cb');p.id='cb';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Chat with Trexark');
var h=el('header'),im=el('img');im.src='icon-192.png?v=5';im.alt='';im.width=40;im.height=40;
var ht=el('div');ht.appendChild(el('b','','Trexark'));ht.appendChild(el('small','','Continues on WhatsApp'));
var x=el('button','cb-x','×');x.type='button';x.setAttribute('aria-label','Close chat');h.appendChild(im);h.appendChild(ht);h.appendChild(x);
var log=el('div','cb-log');log.setAttribute('role','log');log.setAttribute('aria-live','polite');log.tabIndex=0;
var box=el('div','cb-in');p.appendChild(h);p.appendChild(log);p.appendChild(box);d.body.appendChild(p);d.body.appendChild(b);
function say(t,me){log.appendChild(el('p',me?'me':'',t));log.scrollTop=log.scrollHeight}
function field(lbl,area,max,go){box.textContent='';var f=el('form'),i=el(area?'textarea':'input');i.maxLength=max;i.setAttribute('aria-label',lbl);i.placeholder=lbl;if(area)i.rows=2;else i.autocomplete='given-name';
var s=el('button','cb-go',area?'Next':'OK');s.type='submit';f.appendChild(i);f.appendChild(s);
f.addEventListener('submit',function(e){e.preventDefault();var v=i.value.replace(/\s+/g,' ').trim();if(!v){i.focus();return}go(v)});
if(area)i.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();f.requestSubmit?f.requestSubmit():s.click()}});
box.appendChild(f);if(open)i.focus()}
function ask(){
if(step===0){say('Hi! Welcome to Trexark. What is your name?');field('Your name',false,60,function(v){a.name=v;say(v,true);step=1;ask()})}
else if(step===1){say('Nice to meet you, '+a.name+'. What do you need help with?');box.textContent='';var c=el('div','cb-ch');SV.forEach(function(s){var k=el('button','',s);k.type='button';k.addEventListener('click',function(){a.service=s;say(s,true);step=2;ask()});c.appendChild(k)});box.appendChild(c);log.scrollTop=log.scrollHeight;if(open)c.firstChild.focus()}
else if(step===2){say('Tell us a little about your business.');field('Your message',true,600,function(v){a.msg=v;say(v,true);step=3;ask()})}
else{say('Thank you, '+a.name+'. Tap the button, then press send in WhatsApp.');box.textContent='';
var l=el('a','cb-wa','Open WhatsApp');l.target='_blank';l.rel='noopener';l.href='https://wa.me/'+NUM+'?text='+encodeURIComponent('Hi Trexark, I am '+a.name+'.\nI need: '+a.service+'\nMessage: '+a.msg);
var g=el('button','cb-re','Start again');g.type='button';g.addEventListener('click',function(){log.textContent='';a={name:'',service:'',msg:''};step=0;ask()});box.appendChild(l);box.appendChild(g);log.scrollTop=log.scrollHeight;if(open)l.focus()}}
function show(v){open=v;p.hidden=!v;b.setAttribute('aria-expanded',v);d.documentElement.classList.toggle('cb-on',v);if(v){if(!log.childNodes.length)ask();var i=box.querySelector('input,textarea,button,a');if(i)i.focus()}else b.focus()}
b.addEventListener('click',function(){show(!open)});x.addEventListener('click',function(){show(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&open)show(false)});
})();
