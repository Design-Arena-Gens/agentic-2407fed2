document.addEventListener('DOMContentLoaded',()=>{
  const yearEl=document.getElementById('year');
  if(yearEl) yearEl.textContent=String(new Date().getFullYear());

  const toggle=document.getElementById('navToggle');
  const menu=document.getElementById('navMenu');
  if(toggle && menu){
    toggle.addEventListener('click',()=>{
      const open=menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded',open?'true':'false');
    });
    menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
    }));
  }

  // Smooth scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener('click',e=>{
      const href=link.getAttribute('href');
      if(!href || href==='#') return;
      const target=document.querySelector(href);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth'});
      }
    });
  });

  // Basic form handling (no backend)
  const form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const data=new FormData(form);
      const name=data.get('name');
      const email=data.get('email');
      const message=data.get('message');
      if(!name||!email||!message){
        alert('Please fill in name, email, and message.');
        return;
      }
      alert('Thanks! We\'ll reach out shortly.');
      form.reset();
    });
  }
});
