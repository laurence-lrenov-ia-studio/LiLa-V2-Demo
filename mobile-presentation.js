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
// Responsive arrangement of the existing home nodes; the sidebar is untouched.
const mobileHomeMedia=matchMedia('(max-width:600px)');
const demoResetButton=document.querySelector('.demo-reset');
function arrangeMobileHome(){
 const home=document.querySelector('.desktop-home'),hero=home?.querySelector('.hero'),cards=home?.querySelector('.bento');
 const quick=home?.querySelector('.quick-actions'),stats=home?.querySelector('.hero-stats');
 if(mobileHomeMedia.matches){
  const brand=document.querySelector('.brand');
  if(brand&&!brand.querySelector('.home-mascot')){const image=document.createElement('img');image.className='home-mascot';image.src='assets/mascotte_professionnelle_en_mouvement.png';image.alt='';image.setAttribute('aria-hidden','true');brand.insertBefore(image,document.getElementById('brand-space'))}
  if(hero&&cards){let extras=home.querySelector('.mobile-home-extras');if(!extras){extras=document.createElement('div');extras.className='mobile-home-extras';cards.after(extras)}if(stats&&stats.parentElement!==extras)extras.append(stats);if(quick&&quick.parentElement!==extras)extras.append(quick)}
  if(demoResetButton){let slot=document.querySelector('#view>.demo-reset-slot');if(!slot){slot=document.createElement('div');slot.className='demo-reset-slot';document.getElementById('view').append(slot)}if(demoResetButton.parentElement!==slot)slot.append(demoResetButton)}
 }else{
  if(hero){if(quick&&quick.parentElement!==hero.querySelector('.hero-content'))hero.querySelector('.hero-content').append(quick);if(stats&&stats.parentElement!==hero)hero.append(stats)}
  home?.querySelector('.mobile-home-extras')?.remove();
  if(demoResetButton&&demoResetButton.parentElement!==document.querySelector('.demo-inner'))document.querySelector('.demo-inner').append(demoResetButton);
  document.querySelector('#view>.demo-reset-slot')?.remove();
 }
}
new MutationObserver(arrangeMobileHome).observe(document.getElementById('view'),{childList:true,subtree:true});mobileHomeMedia.addEventListener('change',arrangeMobileHome);arrangeMobileHome();

// Display names and background scroll only: no role, business state or links are changed.
function harmonizeDemoSpace(){
 const role=window.lilaIdentity?.role;if(!role)return;
 const label={pro:'Espace professionnel',particulier:'Espace particulier',admin:'Administration Li.La'}[role];
 for(const selector of ['#brand-space','.sidebar-brand small','.sidebar-account small','.demo-inner>span']){const el=document.querySelector(selector);if(el&&el.textContent!==label)el.textContent=label;if(el&&el.title!==label)el.title=label;}
 for(const selector of ['.brand','.sidebar-brand']){const el=document.querySelector(selector);const name='Li.La — '+label+' — Accueil';if(el&&el.getAttribute('aria-label')!==name)el.setAttribute('aria-label',name);}
}
new MutationObserver(harmonizeDemoSpace).observe(document.body,{childList:true,subtree:true});harmonizeDemoSpace();
let lockedDemoScroll=null,lockedDemoHash=null;
function syncDemoDrawerLock(){
 const open=document.body.classList.contains('nav-open')&&matchMedia('(max-width:860px)').matches;
 if(open&&lockedDemoScroll===null){lockedDemoScroll=window.scrollY;lockedDemoHash=location.hash;document.body.style.top=-lockedDemoScroll+'px';document.body.classList.add('demo-scroll-locked');document.querySelector('.app-main')?.setAttribute('inert','');document.getElementById('sidebar')?.setAttribute('aria-modal','true');document.getElementById('sidebar')?.setAttribute('role','dialog');}
 if(!open&&lockedDemoScroll!==null){const y=lockedDemoScroll;lockedDemoScroll=null;document.body.classList.remove('demo-scroll-locked');document.body.style.top='';document.querySelector('.app-main')?.removeAttribute('inert');document.getElementById('sidebar')?.removeAttribute('aria-modal');document.getElementById('sidebar')?.removeAttribute('role');const navigated=location.hash!==lockedDemoHash;lockedDemoHash=null;window.scrollTo(0,navigated?0:y);if(navigated)document.getElementById('view')?.focus({preventScroll:true});else document.getElementById('menu-toggle')?.focus({preventScroll:true});}
}
new MutationObserver(syncDemoDrawerLock).observe(document.body,{attributes:true,attributeFilter:['class']});matchMedia('(max-width:860px)').addEventListener('change',syncDemoDrawerLock);
