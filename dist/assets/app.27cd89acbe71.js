(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const progress=document.createElement('div');progress.className='route-progress';document.body.append(progress);
 let navigating=false,confirmation;
 function setup(){
  const button=document.querySelector('.menu-toggle'),nav=document.querySelector('#primary-navigation');
  button?.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
  nav?.addEventListener('click', event => {
    if (event.target.closest('a')) {
      button.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    }
  });
  document.querySelectorAll('.copy-email').forEach(trigger=>trigger.addEventListener('click',async()=>{
   const status=document.querySelector('.email-toast');
   clearTimeout(confirmation);
   try{
    await navigator.clipboard.writeText(trigger.dataset.email);
    status.textContent='Email address copied';
    status.classList.add('visible');
    confirmation=setTimeout(()=>{status.classList.remove('visible');status.textContent='';},2200);
   }catch{
    window.prompt('Copy this email address',trigger.dataset.email);
   }
  }));
  const filters=[...document.querySelectorAll('[data-project-category]')];
  function selectCategory(id){
   filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.projectCategory===id)));
   document.querySelectorAll('[data-project-group]').forEach(group=>{
    group.hidden=group.dataset.projectGroup!==id;
   });
  }
  if(filters.length){
   selectCategory(history.state?.category||'featured');
   filters.forEach(button=>button.addEventListener('click',()=>{
    const category=button.dataset.projectCategory;
    history.replaceState({...history.state,category},'');
    selectCategory(category);
   }));
  }
 }
 async function navigate(url,pop=false){
  if(navigating)return;navigating=true;progress.classList.add('loading');
  try{const response=await fetch(url.href,{cache:'no-cache'});if(!response.ok)throw Error('Navigation failed');const next=new DOMParser().parseFromString(await response.text(),'text/html');if(!next.querySelector('main'))throw Error('Missing page');
   // A different build needs its own CSS and script, not just a new main element.
   for(const [selector,attr] of [['link[rel="stylesheet"][href^="/assets/"]','href'],['script[src^="/assets/"]','src']]){
    if(next.querySelector(selector)?.getAttribute(attr)!==document.querySelector(selector)?.getAttribute(attr)){
     if(pop)location.reload();
     else location.assign(url.href);
     return;
    }
   }
   const update=()=>{['.site-header','main','.site-footer'].forEach(selector=>document.querySelector(selector).replaceWith(next.querySelector(selector)));document.title=next.title;document.querySelector('meta[name="description"]').content=next.querySelector('meta[name="description"]').content;document.querySelectorAll('link[rel=canonical],meta[property^="og:"],meta[name=robots]').forEach(el=>el.remove());
    next.querySelectorAll('link[rel=canonical],meta[property^="og:"],meta[name=robots]').forEach(el=>document.head.append(el));
    if(!pop)history.pushState({},'',url);const main=document.querySelector('main');main.setAttribute('tabindex','-1');main.focus({preventScroll:true});setup();const saved=pop?history.state?.scrollY:undefined;scrollTo({top:saved??0,behavior:'instant'});if(saved==null&&url.hash)document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView({behavior:'instant'});};
   if(document.startViewTransition&&!reduced.matches)await document.startViewTransition(update).finished;else update();
  }catch{location.assign(url.href);}finally{navigating=false;progress.classList.remove('loading');}
 }
 document.addEventListener('click',event=>{const link=event.target.closest('a[href]');if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.hasAttribute('download')||link.target==='_blank')return;const url=new URL(link.href,location.href);if(url.origin!==location.origin||!['http:','https:'].includes(url.protocol)||/\.[a-z0-9]+$/i.test(url.pathname))return;if(url.pathname===location.pathname){if(!url.hash){event.preventDefault();scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});}return;}event.preventDefault();history.replaceState({...history.state,scrollY},'');navigate(url);});
 addEventListener('popstate',()=>navigate(new URL(location.href),true));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const b=document.querySelector('.menu-toggle');if(b?.getAttribute('aria-expanded')==='true'){b.setAttribute('aria-expanded','false');document.querySelector('#primary-navigation')?.classList.remove('is-open');b.focus();}}});
 setup();
})();
