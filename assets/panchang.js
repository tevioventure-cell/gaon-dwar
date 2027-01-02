/* GaonDwar panchang 2027: reads precomputed tithi, nakshatra, yoga, karana and sunrise tables */
(function(){
var page=document.getElementById('pan'),home=document.querySelector('[data-pan-today]');
if(!page&&!home)return;
var GD=window.GD||{lang:'hi'},AS=GD.lang==='en'?'../':'',base=AS+(page?'../':''),P,cur,mon,city='delhi';
var T=function(h,e){return GD.lang==='en'?e:h;};
var TH=['प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी'],TE=['Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi'];
var NH='अश्विनी,भरणी,कृत्तिका,रोहिणी,मृगशिरा,आर्द्रा,पुनर्वसु,पुष्य,आश्लेषा,मघा,पूर्वा फाल्गुनी,उत्तरा फाल्गुनी,हस्त,चित्रा,स्वाति,विशाखा,अनुराधा,ज्येष्ठा,मूल,पूर्वाषाढ़ा,उत्तराषाढ़ा,श्रवण,धनिष्ठा,शतभिषा,पूर्वा भाद्रपद,उत्तरा भाद्रपद,रेवती'.split(','),NE='Ashwini,Bharani,Krittika,Rohini,Mrigashira,Ardra,Punarvasu,Pushya,Ashlesha,Magha,Purva Phalguni,Uttara Phalguni,Hasta,Chitra,Swati,Vishakha,Anuradha,Jyeshtha,Mula,Purva Ashadha,Uttara Ashadha,Shravana,Dhanishta,Shatabhisha,Purva Bhadrapada,Uttara Bhadrapada,Revati'.split(',');
var YH='विष्कुम्भ,प्रीति,आयुष्मान,सौभाग्य,शोभन,अतिगण्ड,सुकर्मा,धृति,शूल,गण्ड,वृद्धि,ध्रुव,व्याघात,हर्षण,वज्र,सिद्धि,व्यतीपात,वरीयान,परिघ,शिव,सिद्ध,साध्य,शुभ,शुक्ल,ब्रह्म,इन्द्र,वैधृति'.split(','),YE='Vishkambha,Priti,Ayushman,Saubhagya,Shobhana,Atiganda,Sukarma,Dhriti,Shula,Ganda,Vriddhi,Dhruva,Vyaghata,Harshana,Vajra,Siddhi,Vyatipata,Variyan,Parigha,Shiva,Siddha,Sadhya,Shubha,Shukla,Brahma,Indra,Vaidhriti'.split(',');
var KH='बव,बालव,कौलव,तैतिल,गर,वणिज,विष्टि'.split(','),KE='Bava,Balava,Kaulava,Taitila,Gara,Vanija,Vishti'.split(',');
var RH='मेष,वृषभ,मिथुन,कर्क,सिंह,कन्या,तुला,वृश्चिक,धनु,मकर,कुंभ,मीन'.split(','),RE='Mesh,Vrishabh,Mithun,Kark,Simha,Kanya,Tula,Vrishchik,Dhanu,Makar,Kumbh,Meen'.split(',');
var LH='चैत्र,वैशाख,ज्येष्ठ,आषाढ़,श्रावण,भाद्रपद,आश्विन,कार्तिक,मार्गशीर्ष,पौष,माघ,फाल्गुन'.split(','),LE='Chaitra,Vaishakh,Jyeshtha,Ashadh,Shravan,Bhadrapad,Ashwin,Kartik,Margashirsha,Paush,Magh,Phalgun'.split(',');
var MH='जनवरी,फ़रवरी,मार्च,अप्रैल,मई,जून,जुलाई,अगस्त,सितंबर,अक्टूबर,नवंबर,दिसंबर'.split(','),ME='January,February,March,April,May,June,July,August,September,October,November,December'.split(',');
var WH='रविवार,सोमवार,मंगलवार,बुधवार,गुरुवार,शुक्रवार,शनिवार'.split(','),WE='Sunday,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday'.split(','),WS='रवि,सोम,मंगल,बुध,गुरु,शुक्र,शनि'.split(','),WX='Sun,Mon,Tue,Wed,Thu,Fri,Sat'.split(',');
var PUJA={'karwa-chauth':['karwa','करवा चौथ','Karwa Chauth'],'chhath-puja':['chhath','छठ पूजा','Chhath puja'],'ganesh-puja':['ganesh','गणेश पूजा','Ganesh puja'],'shiv-puja':['shiv','शिव पूजा','Shiv puja'],'hanuman-puja':['hanuman','हनुमान पूजा','Hanuman puja'],'lakshmi-puja':['lakshmi','लक्ष्मी पूजा','Lakshmi puja'],'navratri-ghatasthapana':['durga','नवरात्रि और घटस्थापना','Navratri and Ghatasthapana'],'satyanarayan-vidhi':['vishnu','सत्यनारायण पूजा','Satyanarayan puja'],'janmashtami-puja':['krishna','जन्माष्टमी पूजा','Janmashtami puja'],'pitru-tarpan':['tarpan','पितृ तर्पण','Pitru tarpan'],'saraswati-puja':['saraswati','सरस्वती पूजा','Saraswati puja'],'hawan':['havan','हवन','Hawan'],'nitya-puja':['thali','रोज़ की पूजा','Daily puja']};
var WPUJA=['nitya-puja','shiv-puja','hanuman-puja','ganesh-puja','satyanarayan-vidhi','lakshmi-puja','hanuman-puja'];
var RKC=/^(ahmedabad|bengaluru|chandigarh|chennai|delhi|gurugram|hyderabad|indore|jaipur|jammu|kanpur|kolkata|lucknow|ludhiana|mumbai|noida|patna|pune)$/;
var D0=Date.UTC(2027,0,1);
function dt(i){return new Date(D0+i*864e5);}
function idx(m,d){return Math.round((Date.UTC(2027,m,d)-D0)/864e5);}
function key(i){var d=dt(i);return ('0'+(d.getUTCMonth()+1)).slice(-2)+'-'+('0'+d.getUTCDate()).slice(-2);}
function evs(i){var k=key(i);return P.e.filter(function(x){return x[0]===k;});}
function hol(i){var k=key(i);return P.h.filter(function(x){return x[0]===k;})[0];}
function tm(m){m=((m%1440)+1440)%1440;var h=Math.floor(m/60),n=('0'+m%60).slice(-2),g=(h%12||12)+':'+n;
  if(GD.lang==='en')return g+(h<12?' am':' pm');
  return (h<4?'रात ':h<12?'सुबह ':h<16?'दोपहर ':h<20?'शाम ':'रात ')+g;}
function end(abs,i){var s=tm(abs);return abs>=(i+1)*1440?s+T(' (अगले दिन)',' (next day)'):s;}
/* segments of a table between two absolute minutes */
function seg(tab,a,b){var o=[],j;for(j=0;j<tab.length;j++){var s=tab[j][0],e=j+1<tab.length?tab[j+1][0]:1e9;if(e>a&&s<b)o.push({s:s,e:e,v:tab[j][1],m:tab[j][2]});}return o;}
function tn(v){return v===14?T('पूर्णिमा','Purnima'):v===29?T('अमावस्या','Amavasya'):T(TH,TE)[v%15];}
function kn(v){if(v===0)return T('किंस्तुघ्न','Kimstughna');if(v>56)return T(['शकुनि','चतुष्पद','नाग'],['Shakuni','Chatushpada','Naga'])[v-57];return T(KH,KE)[(v-1)%7];}
function day(i,c){var C=P.ct[c||city],r=C[0][i],s=C[1][i],r2=C[0][i+1],a=i*1440+r,b=(i+1)*1440+r2,d=dt(i);
  return {i:i,d:d,w:d.getUTCDay(),r:r,s:s,r2:r2,mr:C[2][i],ms:C[3][i],a:a,b:b,t:seg(P.t,a,b),n:seg(P.n,a,b),y:seg(P.y,a,b),k:seg(P.k,a,b),z:seg(P.r,a,b),u:seg(P.s,a,a+1)[0].v};}
function list(x,f,i){return x.map(function(q,j){return j===x.length-1?(x.length>1?T('फिर ','then '):'')+f(q.v):(j?T('फिर ','then '):'')+f(q.v)+' <small>'+T(end(q.e,i)+' तक','till '+end(q.e,i))+'</small>';}).join('<br>');}
function pak(t){return T(t.v<15?'शुक्ल पक्ष':'कृष्ण पक्ष',t.v<15?'Shukla Paksha':'Krishna Paksha');}
function samvat(i){return i>=idx(3,7)?2084:2083;}
function mphase(v){ /* lit fraction drawn with two arcs */
  var f=(v+.5)/30,wax=f<.5,k=Math.cos(2*Math.PI*f),rx=Math.abs(k)*20,cres=k>0;
  var o=wax?1:0,inn=wax?(cres?0:1):(cres?1:0);
  return '<svg class="moon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#3a2622"/><path fill="#F6E7C6" d="M24 4A20 20 0 0 '+o+' 24 44A'+rx.toFixed(2)+' 20 0 0 '+inn+' 24 4Z"/></svg>';}
function chog(x){var n=T(['उद्वेग','चर','लाभ','अमृत','काल','शुभ','रोग'],['Udveg','Char','Labh','Amrit','Kaal','Shubh','Rog']),good=[0,1,1,1,0,1,0],ds=[0,3,6,2,5,1,4][x.w],no=[5,3,1,6,4,2,0],ns=[0,2,4,6,1,3,5][x.w],o='',j,k,l=(x.s-x.r)/8,q=(1440-x.s+x.r2)/8;
  function row(k,a,b){return '<li'+(good[k]?' class="ok"':'')+'><b>'+n[k]+'</b><span>'+tm(Math.round(a))+' – '+tm(Math.round(b))+'</span></li>';}
  o='<div><h4>'+T('दिन','Day')+'</h4><ul>';for(j=0;j<8;j++)o+=row((ds+j)%7,x.r+l*j,x.r+l*(j+1));
  o+='</ul></div><div><h4>'+T('रात','Night')+'</h4><ul>';for(j=0;j<8;j++)o+=row(no[(ns+j)%7],x.s+q*j,x.s+q*(j+1));return o+'</ul></div>';}
function pujas(i,E,w){var u=[],big=E.filter(function(e){return e[1]==='t';});if(big.length)E=big;E.forEach(function(e){if(e[4]&&u.indexOf(e[4])<0)u.push(e[4]);});if(!u.length)u.push(WPUJA[w]);return u.slice(0,2);}
function title(i){var d=dt(i);return d.getUTCDate()+' '+T(MH,ME)[d.getUTCMonth()];}
function draw(){
  var x=day(cur),t=x.t[0],E=evs(cur),h=hol(cur),l=(x.s-x.r)/8,rk=[7,1,6,4,5,3,2][x.w],ab=(x.s-x.r)/15,now=today();
  var bh=x.k.filter(function(q){return q.v>0&&q.v<57&&q.v%7===0;}).map(function(q){return tm(Math.max(q.s,x.a))+' – '+end(q.e,cur);});
  var row=function(a,b){return '<div><dt>'+a+'</dt><dd>'+b+'</dd></div>';};
  var o='<div class="pd-top"><div class="pd-n">'+x.d.getUTCDate()+'</div><div><p class="pd-w">'+(cur===now?T('आज, ','Today, '):'')+T(WH,WE)[x.w]+'</p><p>'+T(MH,ME)[x.d.getUTCMonth()]+' 2027</p></div>'+mphase(t.v)+'</div>';
  o+='<h2>'+T(LH,LE)[t.m]+' '+pak(t)+', '+tn(t.v)+'</h2><p class="sm">'+T('विक्रम संवत ','Vikram Samvat ')+samvat(cur)+'</p>';
  if(E.length||h){o+='<ul class="pd-e">';if(h)o+='<li><strong>'+T(h[1],h[2])+'</strong></li>';E.forEach(function(e){o+='<li><strong>'+T(e[2],e[3])+'</strong>'+(e[5]?'<p>'+T(e[5],e[6])+'</p>':'')+'</li>';});o+='</ul>';}
  o+='<dl>'+row(T('तिथि','Tithi'),list(x.t,tn,cur))+row(T('नक्षत्र','Nakshatra'),list(x.n,function(v){return T(NH,NE)[v];},cur))+row(T('सूर्योदय','Sunrise'),tm(x.r))+row(T('सूर्यास्त','Sunset'),tm(x.s))+row(T('चंद्रोदय','Moonrise'),x.mr<0?T('इस तारीख़ में नहीं','None on this date'):tm(x.mr))+row(T('राहुकाल','Rahu Kaal'),tm(Math.round(x.r+l*rk))+' – '+tm(Math.round(x.r+l*(rk+1)))+' <a class="rkl" href="'+(page?'../':'')+'rahu-kaal/'+(RKC.test(city)?city+'/':'')+'">'+T('पूरा साल','Full year')+'</a>')+(bh.length?row(T('भद्रा','Bhadra'),bh.join('<br>')):'')+'</dl>';
  o+='<details'+(draw.open?' open':'')+'><summary>'+T('पूरा पंचांग और चौघड़िया','Full panchang and choghadiya')+'</summary><dl>'+row(T('योग','Yoga'),list(x.y,function(v){return T(YH,YE)[v];},cur))+row(T('करण','Karana'),list(x.k,kn,cur))+row(T('चंद्र राशि','Moon sign'),list(x.z,function(v){return T(RH,RE)[v];},cur))+row(T('सूर्य राशि','Sun sign'),T(RH,RE)[x.u])+row(T('चंद्रास्त','Moonset'),x.ms<0?T('इस तारीख़ में नहीं','None on this date'):tm(x.ms))+(x.w===3?'':row(T('अभिजित मुहूर्त','Abhijit Muhurat'),tm(Math.round(x.r+ab*7))+' – '+tm(Math.round(x.r+ab*8))))+'</dl><div class="chog">'+chog(x)+'</div></details>';
  var U=pujas(cur,E,x.w);o+='<h3>'+T('इस दिन की पूजा','Puja for this day')+'</h3><div class="pd-p">'+U.map(function(u){var p=PUJA[u];return '<a href="../puja/'+u+'/"><img alt="" src="'+base+'assets/photos/s-'+p[0]+'.webp" width="600" height="750"><span>'+T(p[1],p[2])+'</span></a>';}).join('')+'</div>';
  var msg=T(title(cur)+' 2027, '+WH[x.w]+'\n'+LH[t.m]+' '+pak(t)+', '+tn(t.v)+(E.length?'\n'+E.map(function(e){return e[2];}).join(', '):'')+'\nराहुकाल: '+tm(Math.round(x.r+l*rk))+' – '+tm(Math.round(x.r+l*(rk+1)))+'\n',title(cur)+' 2027, '+WE[x.w]+'\n'+LE[t.m]+' '+pak(t)+', '+tn(t.v)+(E.length?'\n'+E.map(function(e){return e[3];}).join(', '):'')+'\n')+'https://gaondwar.in/panchang/#2027-'+key(cur);
  o+='<div class="pd-do"><button type="button" data-go="-1">'+T('पिछला दिन','Previous day')+'</button><button type="button" data-go="0">'+T('आज','Today')+'</button><button type="button" data-go="1">'+T('अगला दिन','Next day')+'</button></div><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(msg)+'">'+T('परिवार को भेजें','Send to family')+'</a>';
  var el=document.getElementById('pday');el.innerHTML=o;
  el.querySelector('details').addEventListener('toggle',function(){draw.open=this.open;});
}
function grid(){
  var g=document.getElementById('pgrid'),f=dt(idx(mon,1)).getUTCDay(),n=new Date(Date.UTC(2027,mon+1,0)).getUTCDate(),o='',j,now=today();
  document.getElementById('pmon').innerHTML=T(MH,ME)[mon]+' 2027';
  for(j=0;j<7;j++)o+='<span class="ph'+(j?'':' su')+'">'+T(WS,WX)[j]+'</span>';
  for(j=0;j<f;j++)o+='<span class="pe"></span>';
  for(j=1;j<=n;j++){var i=idx(mon,j),x=day(i),t=x.t[0],E=evs(i),h=hol(i),big=E.filter(function(e){return e[1]==='t';}),v=E.filter(function(e){return e[1]==='e'||e[1]==='p'||e[1]==='c'||e[1]==='s';});
    var lab=big[0]||v[0]||null,nm=h?T(h[1],h[2]):lab?T(lab[2],lab[3]):'';if(h&&big[0])nm=T(big[0][2],big[0][3]);
    o+='<button type="button" data-i="'+i+'" class="'+(x.w?'':'su ')+(big.length||h?'big ':v.length?'vr ':'')+(i===cur?'on ':'')+(i===now?'now ':'')+'"'+(i===cur?' aria-current="date"':'')+' aria-label="'+title(i)+', '+tn(t.v)+(nm?', '+nm:'')+'"><b>'+j+'</b>'+(t.v===14?'<i class="fm"></i>':t.v===29?'<i class="nm"></i>':'')+'<em>'+tn(t.v)+'</em>'+(nm?'<span>'+nm+'</span>':'')+'</button>';}
  g.innerHTML=o;
  var ml=document.getElementById('pmlist');ml.innerHTML=P.e.filter(function(e){return +e[0].slice(0,2)===mon+1&&e[1]!=='f'&&e[1]!=='s';}).map(function(e){var d=+e[0].slice(3);return '<li class="'+(e[1]==='t'?'t':'')+'"><button type="button" data-i="'+idx(mon,d)+'"><b>'+d+'</b><span>'+T(e[2],e[3])+'</span></button></li>';}).join('');
  var p=document.getElementById('pmonths');p.innerHTML=T(MH,ME).map(function(m,j){return '<button type="button" data-m="'+j+'"'+(j===mon?' aria-current="true"':'')+'>'+(GD.lang==='en'?m.slice(0,3):m)+'</button>';}).join('');
  var c=p.querySelector('[aria-current]');if(c)p.scrollLeft=c.offsetLeft-p.clientWidth/2+c.clientWidth/2;
  document.getElementById('pprev').disabled=mon===0;document.getElementById('pnext').disabled=mon===11;
}
function today(){var n=new Date(Date.now()+198e5),i=Math.floor((Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())-D0)/864e5);return i;}
function go(i,scroll){cur=Math.max(0,Math.min(364,i));mon=dt(cur).getUTCMonth();draw();grid();try{history.replaceState(null,'','#2027-'+key(cur));}catch(e){}
  if(scroll&&matchMedia('(max-width:960px)').matches)document.getElementById('pday').scrollIntoView({block:'start'});}
function fromHash(){var m=/^#2027-(\d\d)-(\d\d)$/.exec(location.hash);return m?idx(m[1]-1,+m[2]):null;}
function setup(){
  try{var s=localStorage.getItem('gd-city');if(s&&P.ct[s])city=s;}catch(e){}
  var sel=document.getElementById('pcity');sel.value=city;
  sel.addEventListener('change',function(){city=this.value;try{localStorage.setItem('gd-city',city);}catch(e){}draw();grid();});
  var h=fromHash();go(h===null?today():h);if(h===null)try{history.replaceState(null,'',location.pathname);}catch(e){}
  document.getElementById('pgrid').addEventListener('click',function(e){var b=e.target.closest('[data-i]');if(b)go(+b.dataset.i,true);});
  document.getElementById('pmlist').addEventListener('click',function(e){var b=e.target.closest('[data-i]');if(b)go(+b.dataset.i,true);});
  document.getElementById('pday').addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(b){var k=+b.dataset.go;go(k?cur+k:today());}});
  document.getElementById('pmonths').addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(b){mon=+b.dataset.m;grid();}});
  document.getElementById('pprev').addEventListener('click',function(){if(mon>0){mon--;grid();}});
  document.getElementById('pnext').addEventListener('click',function(){if(mon<11){mon++;grid();}});
  document.getElementById('pprint').addEventListener('click',function(){window.print();});
  addEventListener('hashchange',function(){var h=fromHash();if(h!==null){go(h);document.getElementById('pan').scrollIntoView();}});
}
function filters(){
  var L=document.querySelector('.ylist');function f(k){L.setAttribute('data-show',k);
    [].forEach.call(L.querySelectorAll('li'),function(x){var c=x.dataset.c;x.hidden=!(k==='all'||c===k||x.dataset.a===k||(k==='big'&&c==='t'));});
    [].forEach.call(L.querySelectorAll('.ymon'),function(m){m.hidden=!m.querySelector('li:not([hidden])');});
    [].forEach.call(document.querySelectorAll('.ychips button'),function(b){b.setAttribute('aria-pressed',b.dataset.f===k);});
    /* next one coming up, and the month we are in */
    var n=today(),K=key(Math.max(0,Math.min(364,n))),got=n>364;
    [].forEach.call(L.querySelectorAll('li'),function(x){var past=n>0&&x.dataset.d<K;x.classList.toggle('past',past);x.classList.remove('nx');if(!past&&!got&&!x.hidden&&n>=0){x.classList.add('nx');got=true;}});
    var m=L.querySelector('.nx');m=m&&m.closest('.ymon');if(m)L.scrollLeft=m.offsetLeft-16;fit();}
  /* phones: the rail is only as tall as the month on screen */
  var tmr;function fit(){var R=document.querySelector('.ylist');if(!matchMedia('(max-width:800px)').matches){R.style.height='';return;}
    var l=R.scrollLeft,w=R.clientWidth,h=0;[].forEach.call(R.querySelectorAll('.ymon:not([hidden])'),function(m){if(m.offsetLeft<l+w-20&&m.offsetLeft+m.offsetWidth>l+40)h=Math.max(h,m.offsetHeight);});if(h)R.style.height=h+8+'px';}
  document.querySelector('.ylist').addEventListener('scroll',function(){clearTimeout(tmr);tmr=setTimeout(fit,120);},{passive:true});addEventListener('resize',fit);
  document.querySelector('.ylist').addEventListener('toggle',function(){setTimeout(fit,0);},true);
  document.querySelector('.ylist').addEventListener('toggle',function(e){if(e.target.open)[].forEach.call(this.querySelectorAll('details[open]'),function(d){if(d!==e.target)d.open=false;});},true);
  document.querySelector('.ychips').addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(b)f(b.dataset.f);});f('big');
}
function homeDraw(){var i=today();if(i<0||i>364)return;var x=day(i,'delhi'),t=x.t[0],E=evs(i),n=null,j;
  for(j=i+1;j<365&&!n;j++){var b=evs(j).filter(function(e){return e[1]==='t'||e[1]==='e';})[0];if(b)n=[j,b];}
  home.innerHTML='<div><span>'+T('आज, ','Today, ')+title(i)+'</span><b>'+T(LH,LE)[t.m]+' '+pak(t)+', '+tn(t.v)+'</b>'+(E.length?'<em>'+T(E[0][2],E[0][3])+'</em>':'')+'</div>'+(n?'<div><span>'+T('अगला पर्व, ','Next, ')+title(n[0])+'</span><b>'+T(n[1][2],n[1][3])+'</b></div>':'')+'<a class="btn light" href="panchang/">'+T('पूरा पंचांग देखें','See the full panchang')+'</a>';}
if(page)filters();
fetch(base+'assets/panchang-2027.json').then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){P=j;if(page)setup();if(home)homeDraw();
  document.addEventListener('gd:lang',function(){if(page){draw();grid();}if(home)homeDraw();});
}).catch(function(){if(page)document.getElementById('pday').innerHTML='<p>'+T('पंचांग नहीं खुल पाया। इंटरनेट जाँचकर पेज दोबारा खोलें।','The panchang could not load. Check your connection and open the page again.')+'</p>';});
})();
