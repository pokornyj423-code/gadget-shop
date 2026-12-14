
(function(){
  var d=document, root=d.documentElement;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var btn=d.querySelector('.menu-btn'), scrim=d.querySelector('.scrim');
  function setMenu(o){root.classList.toggle('menu-open',o);d.body.classList.toggle('menu-open',o);if(btn)btn.setAttribute('aria-expanded',o?'true':'false');}
  if(btn){btn.addEventListener('click',function(){setMenu(!d.body.classList.contains('menu-open'));});
    if(scrim)scrim.addEventListener('click',function(){setMenu(false);});
    d.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){setMenu(false);});});
    d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false);});
    window.addEventListener('resize',function(){if(window.innerWidth>=860)setMenu(false);});}
  var items=d.querySelectorAll('main h2, .rv');
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:0.01,rootMargin:'0px 0px -20px 0px'});
    items.forEach(function(el,i){el.classList.add('rv');el.style.setProperty('--d',((i%3)*0.07)+'s');io.observe(el);});
  } else { items.forEach(function(el){el.classList.add('rv','in');}); }
  var fine=window.matchMedia&&window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if(fine&&!reduce){
    d.querySelectorAll('.grid .card').forEach(function(c){
      var raf=0;
      c.addEventListener('pointermove',function(ev){if(raf)return;raf=requestAnimationFrame(function(){raf=0;var r=c.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;c.style.transform='perspective(900px) rotateX('+((0.5-y)*9).toFixed(2)+'deg) rotateY('+((x-0.5)*11).toFixed(2)+'deg) translateY(-4px)';});});
      c.addEventListener('pointerleave',function(){c.style.transform='';});
    });
  }
  var sc=d.querySelector('.scene');
  if(sc&&!reduce){var t=false;window.addEventListener('scroll',function(){if(t)return;t=true;requestAnimationFrame(function(){t=false;var y=Math.min(window.scrollY,500);sc.style.transform='translateY('+(y*0.1).toFixed(1)+'px)';});},{passive:true});}
var v3=d.querySelector('.v3d'), src3=(d.currentScript&&d.currentScript.src)||'';
  function gl(){return !!window.WebGLRenderingContext;}
  if(v3&&!reduce&&'IntersectionObserver' in window&&gl()){
    var go=function(){import(new URL('three-app.js',src3||location.href).href).then(function(m){m.init(v3,{mode:v3.getAttribute('data-mode'),slugs:v3.getAttribute('data-slugs').split(',')});}).catch(function(){});};
    var o3=new IntersectionObserver(function(es){if(es[0].isIntersecting){o3.disconnect();go();}},{rootMargin:'200px'});o3.observe(v3);
  }
})();
