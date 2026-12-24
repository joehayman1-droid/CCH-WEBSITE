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

// Filter and view curated photo collections and independent portfolio images.
const cards=[...document.querySelectorAll('.gallery-card')], filters=[...document.querySelectorAll('[data-filter]')], dialog=document.querySelector('#photo-dialog');
const photo=(file,title,alt)=>({src:'assets/'+file, title, alt});
const albums={
 lakefront:[
  photo('lakefront-elevation.webp?v=3','Life on the lake','Three-level lakefront residence with broad windows and terraces'),
  photo('lakefront-view-room.webp?v=11','Framing the water','Tall black framed windows looking over Lake Michigan'),
  photo('lakefront-gathering.webp?v=11','Room to gather','Open living and dining space with broad windows'),
  photo('lakefront-kitchen.webp?v=11','The heart of the home','Dark kitchen cabinetry, granite countertops and island seating'),
  photo('lakefront-shower.webp?v=11','A place to unwind','Glass walk-in shower with white tile and a mosaic floor')
 ],
 woodstone:[
  photo('warm-kitchen.webp?v=3','Warmth at the heart of the home','White cabinetry, dark kitchen island and rich wood flooring'),
  photo('stone-fireplace.webp?v=3','A striking focal point','Double-height fireplace framed by stone and wood'),
  photo('artisan-railing.webp?v=3','Handcrafted details','Decorative metal stair railing with a tree motif')
 ],
 woodland:[
  photo('woodland-room.webp?v=3','Connected to nature','Bright coffered-ceiling room opening to wooded views'),
  photo('floating-staircase.webp?v=3','Craftsmanship in every step','Open wood stair with modern black steel structure'),
  photo('marble-shower.webp?v=4','A spa-like retreat','White marble-look tile and brushed brass shower fixtures'),
  photo('custom-dressing-room.webp?v=11','Thoughtfully arranged','Custom built-in dressing room with shelves, island and lighting')
 ]
};
const galleryPhoto=c=>({src:c.querySelector('img').getAttribute('src'),alt:c.querySelector('img').alt,title:c.dataset.title});
let selected=0, visibleGallery=cards.slice(), activePhotos=[], lastTrigger=null;
filters.forEach(b=>b.addEventListener('click',()=>{const category=b.dataset.filter; filters.forEach(f=>{const active=f===b;f.classList.toggle('active',active);f.setAttribute('aria-pressed',String(active))});cards.forEach(c=>c.hidden=category!=='All'&&c.dataset.category!==category);visibleGallery=cards.filter(c=>!c.hidden)}));
function showPhoto(index){if(!activePhotos.length)return;selected=(index+activePhotos.length)%activePhotos.length;const p=activePhotos[selected];const img=dialog.querySelector('img');img.src=p.src;img.alt=p.alt;dialog.querySelector('.lightbox-title').textContent=p.title+' · '+(selected+1)+' / '+activePhotos.length;}
function openPhotos(photos,index,trigger){activePhotos=photos;lastTrigger=trigger;showPhoto(index);dialog.showModal();dialog.querySelector('.lightbox-close').focus();}
cards.forEach(c=>c.addEventListener('click',()=>{openPhotos(visibleGallery.map(galleryPhoto),visibleGallery.indexOf(c),c)}));
document.querySelectorAll('[data-album]').forEach(c=>c.addEventListener('click',()=>{const photos=albums[c.dataset.album];if(photos?.length)openPhotos(photos,0,c)}));
dialog.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());
dialog.querySelector('.lightbox-prev').addEventListener('click',()=>showPhoto(selected-1));
dialog.querySelector('.lightbox-next').addEventListener('click',()=>showPhoto(selected+1));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>lastTrigger?.focus());
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(selected-1)}if(e.key==='ArrowRight'){e.preventDefault();showPhoto(selected+1)}});
