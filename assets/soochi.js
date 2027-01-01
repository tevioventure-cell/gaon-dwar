/* vrat katha: send the page on WhatsApp, print only the story */
(function(){var b=document.querySelector('.lbar.kb2');if(!b)return;var en=document.documentElement.lang==='en',t=document.querySelector('h1').innerHTML.replace(/<br[^>]*>/g,' ').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim(),u=location.origin+location.pathname,ld=document.querySelector('.lead');
b.querySelector('.lw').addEventListener('click',function(){window.open('https://wa.me/?text='+encodeURIComponent('*'+t+'*\n'+(ld?ld.textContent.trim()+'\n':'')+'\n'+u),'_blank','noopener');});
b.querySelector('.lp').addEventListener('click',function(){var o=document.getElementById('pl');if(o)o.remove();o=document.createElement('div');o.id='pl';o.className='kprt';var q=document.querySelector('header img');if(q){var c=document.createElement('img');c.src=q.src;c.alt='GaonDwar';o.appendChild(c);}
  var h=document.createElement('h1');h.textContent=t;o.appendChild(h);var S=document.querySelectorAll('section.kth');[].forEach.call(S,function(s){[].forEach.call(s.querySelectorAll('h2,h3,p,ol.chp'),function(e){if(e.tagName==='H2'&&S.length===1)return;var n=document.createElement(e.tagName);if(e.matches('.sk')){n.innerHTML=e.innerHTML;if(e.start)n.start=e.start;}else n.textContent=e.textContent;if(e.className)n.className=e.className;o.appendChild(n);});});
  var p=document.createElement('p');p.className='pu';p.textContent=u.replace(/^https?:\/\//,'');o.appendChild(p);document.body.appendChild(o);document.body.classList.add('pl-on');var d=function(){document.body.classList.remove('pl-on');window.removeEventListener('afterprint',d);};window.addEventListener('afterprint',d);setTimeout(function(){window.print();},80);});})();
/* samagri list: remembers ticks, sends the list on WhatsApp, prints it on one page */
(function(){
var b=document.querySelector('.lbar:not(.kb2)');if(!b)return;var S=b.closest('section'),en=document.documentElement.lang==='en',K='gd-list'+location.pathname.replace('/en/','/');
var I=[].slice.call(S.querySelectorAll('.gyl input')),t=document.querySelector('h1').innerHTML.replace(/<br[^>]*>/g,' ').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim(),u=location.origin+location.pathname;
try{(localStorage.getItem(K)||'').split(',').forEach(function(n){if(n!==''&&I[n])I[n].checked=true;});}catch(e){}
S.addEventListener('change',function(){try{localStorage.setItem(K,I.map(function(x,n){return x.checked?n:'';}).filter(function(x){return x!=='';}).join(','));}catch(e){}});
function G(){var o=[];var k=[].slice.call(S.querySelectorAll('.gcards .gcard b')).map(function(x){return{t:x.textContent.trim(),c:false};});
  if(k.length)o.push({h:en?'From GaonDwar':'GaonDwar से',l:k});
  [].forEach.call(S.querySelectorAll('.gyl'),function(g){o.push({h:(g.querySelector('h3')||{textContent:en?'From home and the market':'घर और बाज़ार से'}).textContent.trim(),l:[].map.call(g.querySelectorAll('li'),function(x){return{t:x.textContent.trim(),c:x.querySelector('input').checked};})});});return o;}
b.querySelector('.lw').addEventListener('click',function(){var m='*'+t+(/samagri list|सामग्री/i.test(t)?'':en?': samagri list':': सामग्री की सूची')+'*\n'+G().map(function(g){return'\n*'+g.h+'*\n'+g.l.map(function(x){return(x.c?'✅ ':'▫️ ')+x.t;}).join('\n');}).join('\n')+'\n\n'+u;
  window.open('https://wa.me/?text='+encodeURIComponent(m),'_blank','noopener');});
b.querySelector('.lp').addEventListener('click',function(){var o=document.getElementById('pl');if(o)o.remove();o=document.createElement('div');o.id='pl';var E=function(n,x,p){var e=document.createElement(n);if(x)e.textContent=x;p.appendChild(e);return e;};
  var q=document.querySelector('header img');if(q){var c=E('img','',o);c.src=q.src;c.alt='GaonDwar';}E('h1',t,o);var w=E('div','',o);w.className='pc';
  G().forEach(function(g){var d=E('div','',w);d.className='pg';E('h2',g.h,d);var l=E('ul','',d);g.l.forEach(function(x){var i=E('li',x.t,l);if(x.c)i.className='ok';});});E('p',u.replace(/^https?:\/\//,''),o).className='pu';
  document.body.appendChild(o);document.body.classList.add('pl-on');var done=function(){document.body.classList.remove('pl-on');window.removeEventListener('afterprint',done);};window.addEventListener('afterprint',done);setTimeout(function(){window.print();},80);});
})();
