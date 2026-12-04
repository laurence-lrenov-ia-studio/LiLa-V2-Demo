'use strict';
// Presentation only: mirror native required constraints, never add constraints.
function markRequiredFields(){
 document.querySelectorAll('input[required],select[required],textarea[required]').forEach(field=>{
  const label=field.closest('label');if(!label||label.querySelector('.required-marker'))return;
  const marker=document.createElement('span');marker.className='required-marker';marker.textContent=' *';marker.setAttribute('aria-label','obligatoire');const caption=document.createElement('span');caption.className='field-caption';for(const node of [...label.childNodes]){if(node===field)break;if(node.nodeType===Node.TEXT_NODE)caption.append(node)}caption.append(marker);label.insertBefore(caption,field);
 });
 document.querySelectorAll('form').forEach(form=>{
  if(!form.querySelector('[required]')||form.querySelector('.required-legend'))return;
  const legend=document.createElement('p');legend.className='hint required-legend';legend.textContent='* Champ obligatoire';form.prepend(legend);
 });
}
new MutationObserver(markRequiredFields).observe(document.body,{childList:true,subtree:true});markRequiredFields();
// The inactive Pro Network remains visible in the PC navigation without opening it.
function alignNavigationPresentation(){
 const group=document.querySelector('#navigation .nav-group[aria-label="Ressources"]');if(!group||group.querySelector('.nav-disabled'))return;
 const title=group.querySelector('.nav-group-title');if(title)title.textContent='Réseau et ressources';
 const item=document.createElement('span');item.className='nav-disabled';item.setAttribute('role','link');item.setAttribute('aria-disabled','true');item.innerHTML='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4h10v17M15 9h4v12M3 21h18M8 8h3M8 12h3M8 16h3"/></svg><span>Mes réseaux pros</span><small>À venir</small>';group.insertBefore(item,title?.nextSibling||null);
}
new MutationObserver(alignNavigationPresentation).observe(document.getElementById('navigation'),{childList:true,subtree:true});alignNavigationPresentation();
document.getElementById('sidebar-close')?.addEventListener('click',()=>{document.getElementById('menu-toggle').click();document.getElementById('menu-toggle').focus()});
document.addEventListener('keydown',event=>{
 if(event.key!=='Tab'||!document.body.classList.contains('nav-open')||!matchMedia('(max-width:860px)').matches)return;
 const controls=[...document.querySelectorAll('#sidebar a[href],#sidebar button:not([disabled])')].filter(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');
 const first=controls[0],last=controls.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus()}
});
// Keep the supplied mascot in the clear photographic space above the home controls.
function placeHomeMascot(){const hero=document.querySelector('.desktop-home .hero');if(!hero||hero.querySelector('.home-mascot'))return;const image=document.createElement('img');image.className='home-mascot';image.src='assets/mascotte_professionnelle_en_mouvement.png';image.alt='';image.setAttribute('aria-hidden','true');hero.append(image)}
new MutationObserver(placeHomeMascot).observe(document.getElementById('view'),{childList:true,subtree:true});placeHomeMascot();
