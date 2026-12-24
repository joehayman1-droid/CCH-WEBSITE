const menu=document.querySelector('.menu'),nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.querySelectorAll('[data-project]').forEach(a=>a.addEventListener('click',()=>document.querySelector('#project').value=a.dataset.project));
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#inquiry').addEventListener('submit',e=>{
 e.preventDefault();const d=new FormData(e.currentTarget);
 const body=['Hello Christie Custom Homes,','', 'I would like to discuss a potential project.','','Name: '+d.get('first')+' '+d.get('last'),'Email: '+d.get('email'),'Phone: '+(d.get('phone')||'Not provided'),'Project type: '+d.get('project'),'Location: '+d.get('location'),'Property: '+(d.get('property')||'Not provided'),'Plans: '+(d.get('plans')||'Not provided'),'Timeline: '+(d.get('timeline')||'Not provided'),'','Project details:',d.get('details')||'Not provided'].join('\n');
 const status=document.querySelector('#form-status');status.hidden=false;status.textContent='Your inquiry is ready. Send the draft from your email application, or email us directly using the address on this page.';
 location.href='mailto:joe@christiecustomhomes.com?subject='+encodeURIComponent('Christie Custom Homes project inquiry — '+d.get('project'))+'&body='+encodeURIComponent(body);
});

// Filter and view curated project photographs.
const cards=[...document.querySelectorAll('.gallery-card')], filters=[...document.querySelectorAll('[data-filter]')], dialog=document.querySelector('#photo-dialog');
let selected=0, visible=cards.slice(), lastTrigger=null;
filters.forEach(b=>b.addEventListener('click',()=>{const category=b.dataset.filter; filters.forEach(f=>{const active=f===b;f.classList.toggle('active',active);f.setAttribute('aria-pressed',String(active))});cards.forEach(c=>c.hidden=category!=='All'&&c.dataset.category!==category); visible=cards.filter(c=>!c.hidden)}));
function showPhoto(index){selected=(index+visible.length)%visible.length;const c=visible[selected],image=c.querySelector('img');dialog.querySelector('img').src=image.src;dialog.querySelector('img').alt=image.alt;dialog.querySelector('.lightbox-title').textContent=c.dataset.title+' · '+(selected+1)+' / '+visible.length;}
cards.forEach(c=>c.addEventListener('click',()=>{lastTrigger=c;showPhoto(visible.indexOf(c));dialog.showModal()}));
dialog.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());
dialog.querySelector('.lightbox-prev').addEventListener('click',()=>showPhoto(selected-1));
dialog.querySelector('.lightbox-next').addEventListener('click',()=>showPhoto(selected+1));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>lastTrigger?.focus());
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showPhoto(selected-1);if(e.key==='ArrowRight')showPhoto(selected+1)});
