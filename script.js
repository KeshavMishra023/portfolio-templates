document.addEventListener('DOMContentLoaded',()=>{
  const menu=document.querySelector('#menu');
  const toggle=document.querySelector('.menu-btn');
  const icon=toggle.querySelector('i');
  const links=[...document.querySelectorAll('nav li a')];
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const setMenu=open=>{menu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');icon.className=open?'fa-solid fa-xmark':'fa-solid fa-bars'};
  toggle.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
  links.forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

  const targets=document.querySelectorAll('.reveal,.stagger>*');
  if(reduced||!('IntersectionObserver'in window)) targets.forEach(x=>x.classList.add('visible'));
  else{const io=new IntersectionObserver((entries,o)=>entries.forEach(e=>{if(!e.isIntersecting)return;const siblings=e.target.parentElement.classList.contains('stagger')?[...e.target.parentElement.children]:[];e.target.style.transitionDelay=`${Math.max(0,siblings.indexOf(e.target))*70}ms`;e.target.classList.add('visible');o.unobserve(e.target)}),{threshold:.12,rootMargin:'0px 0px -35px'});targets.forEach(x=>io.observe(x))}

  const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash===`#${e.target.id}`))}),{rootMargin:'-35% 0px -55%'});
  document.querySelectorAll('main section[id]').forEach(s=>sectionObserver.observe(s));

  const projectList=document.querySelector('.project-list');
  const projectCards=[...document.querySelectorAll('.project-list article')];
  const dots=[...document.querySelectorAll('.dots i')];
  const updateDots=()=>{if(innerWidth>680)return;const cardWidth=projectCards[0]?.getBoundingClientRect().width||1;const active=Math.min(dots.length-1,Math.max(0,Math.round(projectList.scrollLeft/cardWidth)));dots.forEach((dot,index)=>dot.classList.toggle('active',index===active))};
  projectList.addEventListener('scroll',updateDots,{passive:true});
  dots.forEach((dot,index)=>{dot.setAttribute('role','button');dot.setAttribute('aria-label',`Show project ${index+1}`);dot.tabIndex=0;const move=()=>projectCards[index].scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest',inline:'start'});dot.addEventListener('click',move);dot.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();move()}})});
  const resumeButton=document.querySelector('a[download]');
  if(resumeButton){
    const originalContent=resumeButton.innerHTML;
    resumeButton.addEventListener('click',()=>{
      if(resumeButton.classList.contains('downloading')) return;
      resumeButton.classList.add('downloading');
      resumeButton.setAttribute('aria-label','Downloading resume');
      resumeButton.innerHTML='<i class="fa-solid fa-spinner" aria-hidden="true"></i><span>Downloading...</span>';
      setTimeout(()=>{
        resumeButton.classList.remove('downloading');
        resumeButton.classList.add('downloaded');
        resumeButton.setAttribute('aria-label','Resume download started');
        resumeButton.innerHTML='<i class="fa-solid fa-check" aria-hidden="true"></i><span>Downloaded</span>';
      },900);
      setTimeout(()=>{
        resumeButton.classList.remove('downloaded');
        resumeButton.removeAttribute('aria-label');
        resumeButton.innerHTML=originalContent;
      },3200);
    });
  }
  document.querySelector('#year').textContent='2027';
});
