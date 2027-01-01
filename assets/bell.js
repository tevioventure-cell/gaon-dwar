/* temple bell for the aarti page: sound is generated in the browser, no audio file */
(function(){
var b=document.querySelector('.ghanti');if(!b)return;var C,t;
function ring(){
  var A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  C=C||new A();if(C.state==='suspended')C.resume();
  var n=C.currentTime+.01,out=C.createGain();out.gain.value=.22;out.connect(C.destination);
  [[.5,.5,3.6],[1,1,3],[1.003,.5,2.6],[1.19,.45,2.2],[1.5,.28,1.7],[2,.5,1.5],[2.52,.3,1],[3.01,.22,.8],[4.16,.16,.5],[5.43,.1,.3]].forEach(function(p){
    var o=C.createOscillator(),g=C.createGain();o.frequency.value=932*p[0];
    g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(p[1]*.5,n+.004);g.gain.exponentialRampToValueAtTime(.0001,n+p[2]);
    o.connect(g);g.connect(out);o.start(n);o.stop(n+p[2]+.05);});
}
b.addEventListener('click',function(){ring();b.classList.remove('ring');void b.offsetWidth;b.classList.add('ring');clearTimeout(t);t=setTimeout(function(){b.classList.remove('ring');},1400);});
})();
