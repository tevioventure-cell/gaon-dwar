/* today's Rahu Kaal from the table in the page; state choice for holidays */
(function(){
var L=function(){return (window.GD&&window.GD.lang)||document.documentElement.lang||'hi';},T=function(h,e){return L()==='en'?e:h;};
var n=new Date(Date.now()+198e5),K=('0'+(n.getUTCMonth()+1)).slice(-2)+'-'+('0'+n.getUTCDate()).slice(-2),Y=n.getUTCFullYear(),M=n.getUTCHours()*60+n.getUTCMinutes();
function tm(m){var h=Math.floor(m/60),g=(h%12||12)+':'+('0'+m%60).slice(-2);return L()==='en'?g+(h<12?' am':' pm'):(h<12?'सुबह ':h<16?'दोपहर ':'शाम ')+g;}
var box=document.getElementById('rkt');
if(box&&Y===2027){var tr=document.querySelector('tr[data-d="'+K+'"]');if(tr){tr.className='on';
  [].forEach.call(document.querySelectorAll('.rkm'),function(d){d.open=+d.dataset.m===n.getUTCMonth();});
  var draw=function(){var a=+tr.dataset.a,b=+tr.dataset.b,nx=tr.nextElementSibling,s=M<a?T('अभी शुरू होने में '+(a-M>=60?Math.floor((a-M)/60)+' घंटे ':'')+(a-M)%60+' मिनट हैं।','Starts in '+(a-M>=60?Math.floor((a-M)/60)+' h ':'')+(a-M)%60+' min.'):M<b?T('अभी राहुकाल चल रहा है।','Rahu Kaal is on now.'):T('आज का राहुकाल बीत चुका है।','Today’s Rahu Kaal is over.');
    box.innerHTML='<p>'+T('आज, ','Today, ')+tr.querySelector('th span').textContent+', '+T(box.dataset.h,box.dataset.e)+'</p><b>'+tm(a)+' – '+tm(b)+'</b><p>'+s+'</p>'+(nx&&M>=b?'<p class="nx">'+T('कल: ','Tomorrow: ')+tm(+nx.dataset.a)+' – '+tm(+nx.dataset.b)+'</p>':'')+'<small>'+T('सूर्योदय ','Sunrise ')+tm(+tr.dataset.r)+', '+T('सूर्यास्त ','sunset ')+tm(+tr.dataset.s)+'</small>';box.className='rkt'+(M>=a&&M<b?' now':'');};
  draw();document.addEventListener('gd:lang',function(){setTimeout(draw,0);});}}
var sel=document.getElementById('chsel');
if(sel){var C={delhi:'centre',etawah:'up',lucknow:'up',varanasi:'up',patna:'bihar',kolkata:'bengal',bhopal:'mp',jabalpur:'mp',ujjain:'mp',jaipur:'rajasthan',ahmedabad:'gujarat',mumbai:'maharashtra',bengaluru:'karnataka',chennai:'tamilnadu'};
  var show=function(v){if(!document.getElementById('chhutti-'+v))return;sel.value=v;[].forEach.call(document.querySelectorAll('.chh'),function(x){x.hidden=x.dataset.r!==v;});};
  var st=null,ct=null;try{st=localStorage.getItem('gd-rajya');ct=localStorage.getItem('gd-city');}catch(e){}
  var h=/^#chhutti-(\w+)$/.exec(location.hash);show(h?h[1]:st||C[ct]||'centre');if(h)document.getElementById('chhutti').scrollIntoView();
  sel.addEventListener('change',function(){show(this.value);try{localStorage.setItem('gd-rajya',this.value);}catch(e){}});
  var pc=document.getElementById('pcity');if(pc)pc.addEventListener('change',function(){if(C[this.value])show(C[this.value]);});
  if(Y===2027){[].forEach.call(document.querySelectorAll('.chh'),function(x){var g=false;[].forEach.call(x.querySelectorAll('li'),function(l){if(l.dataset.d<K)l.classList.add('past');else if(!g){l.classList.add('nx');g=true;}});});}}
})();
