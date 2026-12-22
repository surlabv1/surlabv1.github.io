// Sayfaları alt alan adlarına taşıyınca yalnızca buradaki adresleri değiştirin.
// Örnek: model: "https://model.siteniz.com/model.html"
var LINKS={index:"index.html",projeler:"projeler.html",model:"model.html",teknik:"teknik.html",ucus:"ucus.html",galeri:"galeri.html",manuel:"manuel.html",sss:"sss.html",iletisim:"iletisim.html"};
document.querySelectorAll("a[data-p]").forEach(function(a){a.href=LINKS[a.dataset.p]});
// Fotoğraf henüz eklenmediyse kutuda dosya adı görünür.
document.querySelectorAll(".ph img").forEach(function(i){function x(){i.remove()}i.onerror=x;if(i.complete&&!i.naturalWidth)x()});

// Aşağı kaydırdıkça bölümler yumuşakça belirir.
(function(){
  if(!window.IntersectionObserver||!Element.prototype.animate||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var io=new IntersectionObserver(function(list){
    var n=0;
    list.forEach(function(e){
      if(!e.isIntersecting)return;
      io.unobserve(e.target);
      e.target.classList.remove("reveal");
      e.target.animate([{opacity:0,transform:"translateY(36px)"},{opacity:1,transform:"none"}],
        {duration:700,delay:n++*90,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"});
    });
  },{rootMargin:"0px 0px -40px 0px"});
  document.querySelectorAll("main section > *, footer").forEach(function(el){
    var items=el.matches(".grid,.gallery,.specs,.steps,.contact")?el.children:[el];
    Array.prototype.forEach.call(items,function(i){i.classList.add("reveal");io.observe(i)});
  });
})();

// Okul fotoğrafları: tıklayınca büyür; ok tuşlarıyla geçiş, Esc ile kapatma.
(function(){
  var items=Array.prototype.slice.call(document.querySelectorAll(".school .ph"));
  if(!items.length||!window.HTMLDialogElement)return;
  var d=document.createElement("dialog"),i=0;
  d.className="lightbox";
  d.innerHTML='<img alt=""><button type="button" class="x" aria-label="Kapat / Close">×</button><button type="button" class="l" aria-label="Önceki / Previous">‹</button><button type="button" class="r" aria-label="Sonraki / Next">›</button>';
  document.body.appendChild(d);
  var big=d.querySelector("img");
  function show(n){
    i=(n+items.length)%items.length;
    var im=items[i].querySelector("img");
    if(im){big.src=im.src;big.alt=im.alt}
  }
  items.forEach(function(el,n){
    el.tabIndex=0;el.setAttribute("role","button");
    function open(){show(n);d.showModal()}
    el.addEventListener("click",open);
    el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}});
  });
  d.addEventListener("click",function(e){
    if(e.target.className==="l")show(i-1);
    else if(e.target.className==="r")show(i+1);
    else if(e.target!==big)d.close();
  });
  d.addEventListener("keydown",function(e){
    if(e.key==="ArrowLeft")show(i-1);
    if(e.key==="ArrowRight")show(i+1);
  });
})();
