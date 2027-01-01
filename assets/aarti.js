/* aarti page: one aarti at a time, today's deity first, text size kept on this phone */
(function(){
var S=document.getElementById('aas');if(!S)return;
var A=[].slice.call(S.querySelectorAll('.aa')),B=[].slice.call(S.querySelectorAll('.atabs a')),cur=0,z=0;
S.classList.add('one');
var day=String(new Date().getDay());
B.forEach(function(b){if(b.dataset.days.split(' ').indexOf(day)>=0)b.classList.add('today');});
function at(h){for(var i=0;i<A.length;i++)if('#'+A[i].id===h)return i;return -1;}
function show(i){cur=(i+A.length)%A.length;
  A.forEach(function(a,k){a.classList.toggle('on',k===cur);});
  B.forEach(function(b,k){if(k===cur)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
  var n=B[cur].parentNode;n.scrollLeft=B[cur].offsetLeft-n.clientWidth/2+B[cur].offsetWidth/2;}
function go(i){show(i);try{history.replaceState(null,'','#'+A[cur].id);}catch(e){}
  var y=S.getBoundingClientRect().top;if(y<0)scrollTo(0,Math.max(0,scrollY+y-70));}
function size(){S.style.setProperty('--z',z+'px');}
try{z=Math.max(-3,Math.min(10,+localStorage.getItem('gd-aarti')||0));}catch(e){}size();
S.addEventListener('click',function(e){var t=e.target.closest('.atabs a');if(t){e.preventDefault();go(B.indexOf(t));return;}
  t=e.target.closest('[data-step]');if(t)go(cur+ +t.dataset.step);});
document.querySelector('.asize').addEventListener('click',function(e){var b=e.target.closest('[data-z]');if(!b)return;z=Math.max(-3,Math.min(10,z+2*b.dataset.z));size();try{localStorage.setItem('gd-aarti',z);}catch(x){}});
addEventListener('hashchange',function(){var i=at(location.hash);if(i>=0)go(i);});
var h=at(location.hash),t=0;B.forEach(function(b,k){if(b.classList.contains('today'))t=k;});show(h>=0?h:t);
if(h>=0){scrollTo(0,0);addEventListener('load',function(){setTimeout(function(){scrollTo(0,0);},0);});}
})();
