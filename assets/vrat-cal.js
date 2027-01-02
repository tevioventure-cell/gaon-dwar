/* add chosen vrats to the phone calendar */
(function(){
var P=document.getElementById('vcal');if(!P)return;
var L=function(h,e){return (window.GD&&GD.lang==='en')||document.documentElement.lang==='en'?e:h;},en=function(){return L(0,1)?'en':'hi';};
var B=[].slice.call(P.querySelectorAll('.vc-k input')),out=document.getElementById('vcn'),go=P.querySelector('.vc-go'),A={i:go.querySelector('[data-c=i]'),g:go.querySelector('[data-c=g]'),f:go.querySelector('[data-c=f]')},mine=false;
var MAP={big:'t',e:'e',p:'p',f:'ua',c:'kv',s:'s',all:'tepsuakv'};
var ua=navigator.userAgent,dev=/iPhone|iPad|iPod|Macintosh/.test(ua)?'i':/Android/.test(ua)?'f':'g';
/* the button that suits this device comes first */
A[dev].classList.remove('ghost');go.insertBefore(A[dev],go.firstChild);
function days(s){var n=0;[].forEach.call(document.querySelectorAll('.ylist li'),function(x){if(s.indexOf(x.dataset.k)>-1||(x.dataset.j&&s.indexOf(x.dataset.j)>-1))n++;});return n;}
function draw(){
  var s=B.filter(function(b){return b.checked;}).map(function(b){return b.value;}).join(''),r=P.querySelector('[name=vcr]:checked').value,n=s?days(s):0;
  out.textContent=s?L(n+' तारीख़ें जुड़ेंगी',n+' dates will be added'):L('ऊपर से कम से कम एक व्रत चुनें','Choose at least one above');
  go.hidden=!s;if(!s)return;
  var h=(/gaondwar\.in$/.test(location.hostname)||!/vercel\.app$/.test(location.hostname))?'gaondwar.in':location.hostname,p='/cal/'+en()+'-'+s+'-'+r+'.ics';
  A.i.href='webcal://'+h+p;A.g.href='https://calendar.google.com/calendar/render?cid='+encodeURIComponent('webcal://'+h+p);A.f.href=p;A.f.setAttribute('download','gaondwar-2027.ics');
}
P.addEventListener('change',function(e){if(e.target.type==='checkbox')mine=true;draw();});
document.querySelector('.ychips').addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b||mine)return;B.forEach(function(x){x.checked=MAP[b.dataset.f].indexOf(x.value)>-1;});draw();});
[].forEach.call(document.querySelectorAll('[data-vcal]'),function(a){a.addEventListener('click',function(e){e.preventDefault();P.open=true;P.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});});});
if(location.hash==='#vcal')P.open=true;
document.addEventListener('gd:lang',draw);draw();
})();
