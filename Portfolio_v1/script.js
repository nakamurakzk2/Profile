(function(){
  const root = document.documentElement;
  const body = document.body;
  body.classList.remove('no-js');

  // Mobile nav toggle
  const navToggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  if (navToggle && nav){
    const closeNav = () => {
      body.classList.remove('is-nav-open');
      navToggle.setAttribute('aria-expanded','false');
    };
    const openNav = () => {
      body.classList.add('is-nav-open');
      navToggle.setAttribute('aria-expanded','true');
    };
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      expanded ? closeNav() : openNav();
    });
    nav.addEventListener('click', (e) => {
      const t = e.target;
      if (t && t.tagName === 'A') closeNav();
    });
    window.addEventListener('keydown',(e)=>{
      if(e.key==='Escape') closeNav();
    });
  }

  // Smooth scroll for same-page anchors
  function isSamePageLink(a){
    return a.hash && (a.origin === location.origin) && (a.pathname === location.pathname);
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if(!a) return;
    if(isSamePageLink(a)){
      const el = document.querySelector(a.hash);
      if(el){
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth', block:'start'});
        history.pushState(null, '', a.hash);
      }
    }
  });

  // Intersection-based reveal
  const io = ('IntersectionObserver' in window) ? new IntersectionObserver((entries)=>{
    for(const entry of entries){
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    }
  },{threshold:0.15}) : null;
  if(io){
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in-view'));
  }

  // Header subtle shrink on scroll
  let lastY = 0;
  const header = document.querySelector('[data-header]');
  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (!header) return;
    header.style.boxShadow = y > 4 ? '0 6px 24px rgba(0,0,0,.25)' : 'none';
    lastY = y;
  };
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});

  // Footer year
  const yEl = document.querySelector('[data-year]');
  if(yEl) yEl.textContent = String(new Date().getFullYear());
})();

