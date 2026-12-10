const progress=document.querySelector('.progress');
const navLinks=[...document.querySelectorAll('.rail nav a')];
const sections=[...document.querySelectorAll('main section[id]')];
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'}
addEventListener('scroll',updateProgress,{passive:true});updateProgress();
if('IntersectionObserver'in window&&!reduced){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});document.querySelectorAll('.hero-text,.hero-art,.metric,.section-kicker,.section-intro,.about-quote,.principle,.job,.expertise-grid article,.systems-lead,.systems-points article,.systems-note,.tool-feature,.tool-list article,.education,.work-disclaimer,.work-card,.services-strip,.contact-main,.contact-side').forEach((el,i)=>{el.classList.add('reveal');if(i%3===1)el.classList.add('delay');revealObserver.observe(el)})}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'))}
if('IntersectionObserver'in window){const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}),{rootMargin:'-25% 0px -60% 0px'});sections.forEach(s=>activeObserver.observe(s))}
document.querySelectorAll('.job-expand').forEach(button=>button.addEventListener('click',()=>{const job=button.closest('.job');const open=job.classList.toggle('open');button.setAttribute('aria-expanded',String(open));button.textContent=open?'−':'+';button.setAttribute('aria-label',open?'Hide role details':'Show role details')}));
const toggle=document.querySelector('.menu-toggle');toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕':'☰';document.body.classList.toggle('nav-open',open);let panel=document.querySelector('.mobile-nav-panel');if(open){panel=document.createElement('nav');panel.className='mobile-nav-panel';panel.setAttribute('aria-label','Mobile navigation');panel.innerHTML='<a href="#home">01 &nbsp; Overview</a><a href="#about">02 &nbsp; About</a><a href="#experience">03 &nbsp; Experience</a><a href="#expertise">04 &nbsp; Expertise</a><a href="#systems">05 &nbsp; Training & Systems</a><a href="#admin">06 &nbsp; Admin Operations</a><a href="#tools">07 &nbsp; Toolkit</a><a href="#work">08 &nbsp; Selected Work</a><a href="#contact">09 &nbsp; Contact</a>';document.body.append(panel)}else panel?.remove()});
document.addEventListener('click',e=>{if(e.target.closest('.mobile-nav-panel a')){document.querySelector('.mobile-nav-panel')?.remove();document.body.classList.remove('nav-open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='☰'}});


// Count-up animation for numeric career highlights.
if (!reduced && 'IntersectionObserver' in window) {
  const countObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target)) return;
      const suffix = el.textContent.includes('+') ? '+' : '';
      const duration = 1100;
      const start = performance.now();
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.65 });
  document.querySelectorAll('.metric strong[data-count]').forEach(el => countObserver.observe(el));
}
