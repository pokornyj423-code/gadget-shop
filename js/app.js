
(function(){
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('main h2, .card, .box, .note, .prod > *, .two, table');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    }, {threshold:0.01, rootMargin:"0px 0px -20px 0px"});
    items.forEach(function(el,i){ el.classList.add('rv'); el.style.setProperty('--d', ((i % 3) * 0.08) + 's'); io.observe(el); });
  }
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine && !reduce) {
    document.querySelectorAll('.grid .card').forEach(function(card){
      if (!card.querySelector('.shine')) { var s = document.createElement('span'); s.className = 'shine'; card.appendChild(s); }
      var raf = 0;
      card.addEventListener('pointermove', function(ev){
        if (raf) return;
        raf = requestAnimationFrame(function(){
          raf = 0;
          var r = card.getBoundingClientRect();
          var x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
          card.style.transform = 'rotateX(' + ((0.5 - y) * 12).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 14).toFixed(2) + 'deg) translateY(-4px)';
          card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
          card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        });
      });
      card.addEventListener('pointerleave', function(){ card.style.transform = ''; });
    });
  }
  // jemný parallax 3D scény podle posunu stránky
  var scene = document.querySelector('.scene');
  if (scene && !reduce) {
    var ticking = false;
    window.addEventListener('scroll', function(){
      if (ticking) return; ticking = true;
      requestAnimationFrame(function(){ ticking = false; var y = Math.min(window.scrollY, 600); scene.style.transform = 'translateY(' + (y * 0.12).toFixed(1) + 'px)'; });
    }, {passive:true});
  }
})();
