(function(){
  var el=document.getElementById("intro");
  if(!el)return;
  if(!el.animate||matchMedia("(prefers-reduced-motion: reduce)").matches){el.remove();return}
  var root=document.documentElement,old=root.style.overflow,done=false,timers=[];
  root.style.overflow="hidden";
  var name=el.querySelector(".name");
  name.innerHTML=Array.from(name.textContent).map(function(c,i){return '<i style="--i:'+i+'">'+c+'</i>'}).join("");
  var en=root.lang==="en",st=el.querySelector(".status");
  (en?["Checking systems","Starting motors","Ready for takeoff"]:["Sistemler kontrol ediliyor","Motorlar çalışıyor","Kalkışa hazır"]).forEach(function(t,i){
    timers.push(setTimeout(function(){st.textContent=t},i*900));
  });
  // Uçuş bitene kadar sayfadaki drone gizli ve sabit kalır.
  var entry=document.querySelector(".hero-drone-entry"),spinEl=document.querySelector(".hero-drone-rotation");
  if(entry){entry.style.animation="none";entry.style.opacity="0"}
  if(spinEl)spinEl.style.animation="none";
  function finish(){
    if(done)return;done=true;
    timers.forEach(clearTimeout);
    root.style.overflow=old;
    el.style.pointerEvents="none";
    if(entry)entry.style.opacity="1";
    if(spinEl)spinEl.style.animation="";
    el.animate([{opacity:1},{opacity:0}],{duration:300,fill:"forwards"}).onfinish=function(){el.remove()};
  }
  // Drone, ana sayfadaki drone'un yerine uçar.
  function fly(){
    var d=el.querySelector(".drone"),t=document.querySelector(".hero-drone-entry svg");
    if(t){
      d.getAnimations().forEach(function(n){n.cancel()});
      var a=d.getBoundingClientRect(),r=t.getBoundingClientRect();
      var x=r.left+r.width/2-a.left-a.width/2,y=r.top+r.height/2-a.top-a.height/2;
      d.animate([{transform:"none"},{transform:"translate("+x+"px,"+y+"px) scale("+r.width/a.width+")"}],{duration:900,easing:"cubic-bezier(.6,0,.2,1)",fill:"forwards"});
    }
    el.querySelectorAll(".bg,.floor,.ring,.name,.status,.intro-skip").forEach(function(n){n.animate([{opacity:0}],{duration:600,delay:200,fill:"forwards"})});
    timers.push(setTimeout(finish,920));
  }
  timers.push(setTimeout(fly,2900));
  el.addEventListener("pointerdown",finish);
  addEventListener("keydown",finish,{once:true});
})();
