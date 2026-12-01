'use strict';
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.querySelector('span').textContent='+';menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.querySelector('span').textContent='−';menu.setAttribute('aria-label','Close navigation')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const box=document.querySelector('#lightbox'),photo=box.querySelector('img'),caption=box.querySelector('p');let last;
document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{last=b;photo.src=b.dataset.photo;photo.alt=b.querySelector('img').alt;caption.textContent=b.dataset.caption;box.showModal()}));
box.querySelector('.close').addEventListener('click',()=>box.close());box.addEventListener('click',e=>{if(e.target===box)box.close()});box.addEventListener('close',()=>{photo.removeAttribute('src');last?.focus()});
document.querySelector('#year').textContent=new Date().getFullYear();
if('IntersectionObserver' in window){const links=[...nav.querySelectorAll('a[href^="#"]')];const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-16% 0px -66% 0px'});links.forEach(a=>{const s=document.querySelector(a.hash);if(s)observer.observe(s)})}
