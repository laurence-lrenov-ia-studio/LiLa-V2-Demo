'use strict';
// Pages cache lifecycle is managed by demo-cache.js.
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=value=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(value);
// Inline stroke icons: no external asset or font, compatible with the strict CSP.
const icons={home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',hub:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',building:'M5 21V4h10v17M15 9h4v12M3 21h18M8 8h3M8 12h3M8 16h3',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7M22 21v-1a6 6 0 0 0-4-5.6',note:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',task:'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9',plus:'M12 5v14M5 12h14',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',mail:'M3 6h18v12H3zM3 7l9 6 9-6',chat:'M4 20l1.5-4A8 8 0 1 1 9 19.5z',doc:'M7 3h7l5 5v13H7zM14 3v5h5',calendar:'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4',menu:'M4 7h16M4 12h16M4 17h16',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',gear:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1',pin:'M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',heart:'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',external:'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',userPlus:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M19 8v6M16 11h6',arrow:'M5 12h14M13 6l6 6-6 6',left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',sparkle:'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z',lock:'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3',star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',x:'M6 6l12 12M18 6L6 18',camera:'M4 8h3l2-3h6l2 3h3v12H4zM12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',key:'M14 10a4 4 0 1 0-3.5 4L12 16h2v2h2v2h4v-4l-6-6z',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'};
const icon=name=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${icons[name]||''}"/></svg>`;
const sections=[['hub','Hub Immobilier','hub','Tous les biens publiés'],['biens','Mes biens','home','Vos dossiers vendeurs'],['recherches','Mes recherches','search','Vos acquéreurs accompagnés'],['propositions','Mes propositions Li.La','mail','Demandes attribuées'],['crm','Mon CRM','users','Votre carnet professionnel'],['formations','Mes formations','doc','Trois parcours professionnels'],['notes','Notes','note','Comptes rendus et idées'],['taches','Actions à réaliser','task','Vos prochaines actions']];
const navGroups=[['Tableau de bord',['accueil','journee']],['Immobilier',['hub','biens','recherches','propositions']],['Organisation',['crm','notes','taches']],['Ressources',['formations']]];
const homeSections=['hub','biens','recherches','crm','notes','taches','formations'].map(id=>sections.find(section=>section[0]===id));
const link=(route,label,cls='')=>`<a class="${cls}" href="#/${route==='accueil'?'':route}">${esc(label)}</a>`;
const property=id=>demoProperties.find(p=>p.id===id);
const propertyInHub=p=>!!p?.published&&['Publié','Sous offre'].includes(p.status);
const mine=p=>p?.agentId===currentAgentId;
const myProperties=()=>demoProperties.filter(mine);
const agent=p=>demoAgents.find(a=>a.id===p.agentId);
const propertyRoute=p=>mine(p)?'bien/'+p.id:'fiche/'+p.id;
const contactCategory=type=>({Client:'Client signé',Propriétaire:'Vendeur',Investisseur:'Prospect',Professionnel:'Partenaire',Collègue:'Partenaire',Autre:'Prospect'})[type]||type;
const allContacts=()=>[...demoContacts,...state.contacts].map(c=>({...c,...state.contactEdits?.[c.id],typology:contactCategory(state.contactEdits?.[c.id]?.typology||c.typology)}));
const person=id=>allContacts().find(c=>c.id===id);
const searchFile=id=>demoSearches.find(s=>s.id===id);
const mineSearch=s=>!!s&&(s.agentId===currentAgentId||!s.agentId&&s.id.startsWith('local-'));
const mySearches=()=>demoSearches.filter(mineSearch);
const searchAgent=s=>demoAgents.find(a=>a.id===s.agentId);
// Business colours are kept to badges and markers; each tone is a soft tint defined in styles.css.
const tones={'Brouillon':'grey','Publié':'green','À actualiser':'amber','Sous offre':'orange','Retiré':'grey','Vendu':'navy','Mon bien':'navy','Prévue':'blue','Réalisée':'grey','Intéressé':'green','Contre-visite':'violet','À recontacter':'amber','Refus':'red','Offre':'orange','Favori':'rose','Refusé':'red','Visite programmée':'blue','Offre en cours':'orange','À découvrir':'grey','À faire':'blue','En cours':'amber','Terminée':'green','Haute':'red','Normale':'grey','Basse':'grey','Confirmée':'green','Indisponible':'red','Visite proposée':'blue','Recherche active':'green','Client signé':'navy','Prospect':'blue','Acquéreur':'green','Vendeur':'sand','Apporteur':'orange','Partenaire':'teal','Exclusif':'navy','Simple':'slate'};
const pill=(text,tone=tones[text]||'')=>`<span class="pill ${tone?'t-'+tone:''}">${esc(text)}</span>`;
const addButton=(kind,label,ctx={},cls='primary')=>`<button type="button" data-add="${kind}" data-property="${esc(ctx.property||'')}" data-search="${esc(ctx.search||'')}" data-contact="${esc(ctx.contact||'')}" class="${cls}">${label}</button>`;
const button=(kind,label,id='')=>addButton(kind,label,{property:id});
const heading=(title,copy,actions='',eyebrow='')=>`<div class="page-heading"><div>${eyebrow?`<p class="eyebrow">${esc(eyebrow)}</p>`:''}<h1>${esc(title)}</h1>${copy?`<p>${esc(copy)}</p>`:''}</div><div class="actions">${actions}</div></div>`;
const panelHead=(title,actions='',id='')=>`<div class="panel-head"${id?` id="${id}"`:''}><h2>${esc(title)}</h2>${actions?`<div class="actions">${actions}</div>`:''}</div>`;
const art=p=>`<div class="property-art ${p.color}" role="img" aria-label="Illustration de ${esc(p.type)}">${icon(p.type==='Maison'?'home':'building')}<small>Photos à venir</small></div>`;
const visitStatuses=['Prévue','Réalisée','Intéressé','Contre-visite','À recontacter','Refus','Offre'];
const taskStatuses=['À faire','En cours','Terminée'];
const priorities=['Normale','Haute','Basse'];
const initials=name=>String(name||'?').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const avatar=c=>`<span class="avatar t-${tones[c.typology]||'grey'}" aria-hidden="true">${esc(initials(c.name))}</span>`;
const initialState=()=>({
 schema:2,viewMode:'pro',
 visits:[...demoVisitors.map(v=>({...v,contact:v.id,date:'2026-10-'+({lea:'24',hugo:'23',ines:'25',paul:'22',sarah:'26',alice:'25'}[v.id]),time:({lea:'14:00',hugo:'11:00',ines:'10:00',paul:'16:00',sarah:'15:00',alice:'17:00'}[v.id]),comment:v.note})),{id:'seller-proposed',property:'pessac',contact:'lea',name:'Léa Martin',status:'Prévue',date:'2026-10-29',time:'14:00',comment:'Créneau proposé à la propriétaire.',offer:null,sellerResponse:'Visite proposée'}],
 notes:[...demoVisitors.map(v=>({id:'note-'+v.id,title:'Visite · '+v.name,body:v.note,property:v.property,contact:v.id,created:'2026-10-26T15:00:00'})),...searchSeedNotes()],
 tasks:[...demoVisitors.map(v=>({id:v.id,title:v.action,due:'2026-10-29',priority:v.status==='Offre'?'Haute':'Normale',status:'À faire',property:v.property,contact:v.id,created:'2026-10-26T15:00:00'})),...searchSeedTasks()],
 buyerStatuses:Object.fromEntries(demoBuyerMatches.map(m=>[m.property,m.status])),
 contacts:[],documents:demoDocuments.map(d=>({...d})),proposals:[],properties:[],searches:[],tools:null,docTool:'gamma',calendar:{connected:false}
});
function searchSeedNotes(){return [{id:'note-search-lea',title:'Brief · Léa Martin',body:'Maison familiale avec jardin pour les enfants. Écoles à proximité appréciées. Accord bancaire en cours avec Antoine Vidal.',search:'lea-martin',contact:'lea',created:'2026-10-10T10:00:00'}];}
function searchSeedTasks(){return [{id:'task-search-lea',title:'Sélectionner deux nouveaux biens à Bruges',due:'2026-10-31',priority:'Normale',status:'À faire',search:'lea-martin',contact:'lea',created:'2026-10-20T09:00:00'}];}
let state=initialState();let storageAvailable=true;
demoProperties.push(...state.properties.filter(p=>!demoProperties.some(existing=>existing.id===p.id)));
demoSearches.push(...state.searches.filter(s=>!demoSearches.some(existing=>existing.id===s.id)));
const openSections=new Map();
const recordKinds={properties:'property',searches:'search',contacts:'contact',notes:'note',tasks:'task',visits:'visit',documents:'document',proposals:'proposal'};
const recordUuid=id=>String(id||'').replace(/^local-/,'');
const isUuid=id=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
let saveQueue=Promise.resolve();
let recordVersions=new Map();
async function lilaHydrate(identity,client){
 if(window.lilaDemoSave)return;
 await saveQueue.catch(()=>{});
 const data=[];let offset=0;
 for(;;){const page=await client.from('lila_v2_records').select('id,kind,data,updated_at').eq('owner_id',identity.userId).eq('instance_id',identity.instanceId).range(offset,offset+499);
  if(page.error)throw page.error;data.push(...(page.data||[]));if((page.data||[]).length<500)break;offset+=500;
 }
 const publications=[];offset=0;window.lilaHubReady=true;
 for(;;){const page=await client.from('lila_v2_hub_publications').select('source_record_id,owner_id,instance_id,kind,public_data,agent_name,agent_company,agent_email,agent_phone').range(offset,offset+499);
  if(page.error){if(['PGRST205','42P01'].includes(page.error.code)){window.lilaHubReady=false;break;}throw page.error;}publications.push(...(page.data||[]));if((page.data||[]).length<500)break;offset+=500;
 }
 demoProperties.length=0;demoSearches.length=0;demoContacts.length=0;demoBuyerMatches.length=0;
 demoAgents.splice(1);
 const own=demoAgents.find(a=>a.id===currentAgentId);
 Object.assign(own,{name:identity.name,firstName:identity.firstName,lastName:identity.name.slice(identity.firstName.length).trim(),agency:identity.company||identity.instanceName,email:identity.email,phone:identity.phone,sector:identity.sector,city:''});
 state={schema:3,viewMode:'pro',visits:[],notes:[],tasks:[],buyerStatuses:{},contacts:[],documents:[],proposals:[],properties:[],searches:[],tools:null,docTool:'gamma',calendar:{connected:false}};
 recordVersions=new Map();
 const toList={property:'properties',search:'searches',contact:'contacts',note:'notes',task:'tasks',visit:'visits',document:'documents',proposal:'proposals'};
 const publishedIds=new Set(publications.filter(row=>row.owner_id===identity.userId).map(row=>row.source_record_id));
 for(const row of data||[]){const key=toList[row.kind];if(!key||!row.data||recordUuid(row.data.id)!==row.id)continue;
  const item={...row.data};if(key==='properties'){item.agentId=currentAgentId;item.published=publishedIds.has(row.id);}
  if(key==='searches'){item.agentId=currentAgentId;item.diffusionAuthorized=publishedIds.has(row.id);}
  recordVersions.set(row.id,{fingerprint:JSON.stringify(item),updatedAt:row.updated_at});
  state[key].push(item);
 }
 demoProperties.push(...state.properties);demoSearches.push(...state.searches);
 for(const row of publications){
  if(row.owner_id===identity.userId||!['property','search'].includes(row.kind)||!row.public_data)continue;
  const agentId='member-'+row.owner_id;
  if(!demoAgents.some(agent=>agent.id===agentId))demoAgents.push({id:agentId,name:row.agent_name,agency:row.agent_company,email:row.agent_email,phone:row.agent_phone,sector:'',city:''});
  const item={...row.public_data,id:'local-'+row.source_record_id,agentId};
  if(row.kind==='property')demoProperties.push({...item,published:true,status:'Publié',color:'sage',photos:Array.isArray(item.photos)?item.photos:[],features:Array.isArray(item.features)?item.features:[]});
  else demoSearches.push({...item,diffusionAuthorized:true,areas:Array.isArray(item.areas)?item.areas:[]});
 }
 window.lilaRecordContext={identity,client};
}
window.lilaHydrate=lilaHydrate;
window.lilaResetPrivate=()=>{
 window.lilaRecordContext=null;
 window.lilaHubReady=false;
 recordVersions=new Map();
 state={schema:3,viewMode:'pro',visits:[],notes:[],tasks:[],buyerStatuses:{},contacts:[],documents:[],proposals:[],properties:[],searches:[],tools:null,docTool:'gamma',calendar:{connected:false}};
 demoProperties.length=0;demoSearches.length=0;demoContacts.length=0;demoBuyerMatches.length=0;
 demoAgents.splice(1);
 $('view').replaceChildren();$('view').removeAttribute('data-route');
};
function save(){
 if(window.lilaDemoSave)return window.lilaDemoSave();
 state.properties=demoProperties.filter(p=>mine(p)&&p.id.startsWith('local-'));
 state.searches=demoSearches.filter(s=>mineSearch(s)&&s.id.startsWith('local-'));
 const context=window.lilaRecordContext;
 if(!context)return Promise.reject(new Error('AUTH_REQUIRED'));
 const records=Object.entries(recordKinds).flatMap(([key,kind])=>state[key].filter(item=>isUuid(recordUuid(item.id))).map(item=>({
  id:recordUuid(item.id),kind,owner_id:context.identity.userId,instance_id:context.identity.instanceId,data:structuredClone(item)
 })));
 const operation=async()=>{
  for(const record of records){
   const fingerprint=JSON.stringify(record.data),previous=recordVersions.get(record.id);
   if(previous?.fingerprint===fingerprint)continue;
   let result;
   if(previous){
    result=await context.client.from('lila_v2_records').update({data:record.data})
      .eq('id',record.id).eq('owner_id',context.identity.userId).eq('instance_id',context.identity.instanceId)
      .eq('updated_at',previous.updatedAt).select('id,updated_at').maybeSingle();
   }else{
    result=await context.client.from('lila_v2_records').insert(record).select('id,updated_at').single();
   }
   if(result.error)throw result.error;
   if(!result.data)throw new Error('Dossier modifié sur un autre appareil. Rechargez la page avant de réessayer.');
   recordVersions.set(record.id,{fingerprint,updatedAt:result.data.updated_at});
  }
 };
 saveQueue=saveQueue.catch(()=>{}).then(operation);
 saveQueue.catch(()=>{const el=$('save-status');if(el)el.textContent='Enregistrement impossible. Vos modifications ne sont pas confirmées.';});
 return saveQueue;
}
// Without authentication, the demo remembers which interface is being presented.
// A visitor of Li.La Particulier is kept out of the Hub and of every professional view.
function setViewMode(mode){if(['pro','particulier'].includes(mode)&&state.viewMode!==mode){state.viewMode=mode;save();}}
const notify=message=>{const el=$('save-status');if(el)el.textContent=message+(storageAvailable?'':' Le stockage du navigateur est indisponible ; cet ajout sera conservé jusqu’au rechargement.');};
const visits=id=>state.visits.filter(v=>v.property===id);
const dateLabel=value=>value?new Date(value+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}):'Sans échéance';
const shortDate=value=>new Date(value+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
const visitDate=v=>dateLabel(v.date)+(v.time?' · '+v.time:'');
const dateBadge=value=>{const d=new Date(value+'T12:00:00');return `<span class="date-badge" aria-hidden="true"><strong>${d.getDate()}</strong><small>${esc(d.toLocaleDateString('fr-FR',{month:'short'}))}</small></span>`;};
const related=(item)=>[item.property&&mine(property(item.property))?link('bien/'+item.property,property(item.property).title):'',item.search&&mineSearch(searchFile(item.search))?link('recherche/'+item.search,searchFile(item.search).title):'',item.contact&&person(item.contact)?link('contact/'+item.contact,person(item.contact).name):''].filter(Boolean).join(' · ');
const photo=p=>p.photos?.length?`<img class="property-photo" src="${esc(p.photos[0])}" alt="Photo du bien ${esc(p.title)}">`:art(p);
const facts=p=>`${p.surface} m² · ${p.rooms} pièces · ${p.bedrooms} chambres`;
// Main photo first; the other photos are browsed from the thumbnails of the detailed view.
const galleryThumbs=p=>p.photos?.length>1?`<div class="gallery-thumbs" role="group" aria-label="Photos du bien">${p.photos.map((src,i)=>`<button type="button" class="${i?'':'active'}" data-gallery-src="${esc(src)}" aria-label="Afficher la photo ${i+1}"><img src="${esc(src)}" alt=""></button>`).join('')}</div>`:'';
function card(p,context='mine'){const own=mine(p),a=agent(p),route=propertyRoute(p);return `<article class="property-card"><a class="card-media" href="#/${route}" tabindex="-1" aria-hidden="true">${photo(p)}<span class="card-badges">${own?pill(p.status):''}${context==='hub'&&own?pill('Mon bien'):''}</span><span class="card-price">${money(p.price)}</span></a><div class="card-body"><small class="card-place">${icon('pin')}${esc(p.city)}</small><h2>${link(route,p.title)}</h2><p class="card-meta">${facts(p)}${p.land?' · '+p.land+' m² de terrain':''}</p>${context==='hub'&&!own?`<p class="agent-credit">Proposé par ${esc(a.name)}${a.agency?' – '+esc(a.agency):''}</p><div class="actions">${link(route,'Voir le bien','button primary')}<button data-agent="${esc(a.id)}" type="button">Contacter l’agent</button>${agentContact(a)?'':`<button type="button" class="icon-only" data-network-agent="${esc(a.id)}" aria-label="Ajouter ${esc(a.name)} à Mon CRM" title="Ajouter l’agent à Mon CRM">${icon('userPlus')}</button>`}</div>`:`<div class="actions">${link(route,'Ouvrir mon dossier','button primary')}${own&&context!=='hub'?`<small class="card-visits">${visits(p.id).length} visite(s)</small>`:''}</div>`}</div></article>`;}
function mobileHome(open,counts,cover){
 const today=localToday(),entries=dayEntries(today),appointments=entries.filter(e=>e.source!=='lila').length,visitsToday=entries.filter(e=>e.source==='lila').length,deadlines=open.filter(t=>t.due&&t.due<=today).length;
 const firstName=window.lilaIdentity?.firstName||window.lilaIdentity?.name?.split(/\s+/)[0]||'vous';
 const primary=[['hub','Hub immobilier',counts.hub,lilaVisuals[1]],['biens','Mes biens',counts.biens,cover],['recherches','Mes recherches',counts.recherches,lilaVisuals[2]],['crm','Mon CRM',counts.crm,'']];
 const secondary=[['notes','Notes','note'],['taches','Actions','task'],['formations','Formations','doc']];
 return `<section class="mobile-home" aria-label="Accueil Li.La"><div class="mobile-home-hero"><img src="${esc(cover)}" alt=""><div><p class="eyebrow">Votre espace Li.La</p><h1>Bonjour, ${esc(firstName)}.</h1><p>${open.length} action${open.length===1?'':'s'} à suivre · ${myProperties().length} biens suivis</p></div></div><a class="mobile-day" href="#/journee"><span class="mobile-day-head"><strong>Ma journée</strong><span>Voir le détail ${icon('arrow')}</span></span><span class="mobile-day-stats">${[['RDV',appointments],['Visites',visitsToday],['Actions',open.length],['Échéances',deadlines]].map(([label,count])=>`<span><strong>${count}</strong><small>${label}</small></span>`).join('')}</span></a><div class="mobile-home-primary">${primary.map(([route,name,count,src])=>`<a href="#/${route}" class="mobile-tile${src?' with-photo':''}">${src?`<img src="${esc(src)}" alt="">`:''}<span>${icon(sections.find(s=>s[0]===route)[2])}<strong>${esc(name)}</strong><small>${esc(count)}</small></span></a>`).join('')}</div><div class="mobile-home-secondary">${secondary.map(([route,name,ic])=>`<a href="#/${route}">${icon(ic)}<span>${esc(name)}</span></a>`).join('')}</div></section>`;
}
function home(){
 const upcoming=state.visits.filter(v=>v.status==='Prévue').sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 const open=state.tasks.filter(t=>t.status!=='Terminée').sort((a,b)=>(a.due||'9').localeCompare(b.due||'9'));
 const offers=state.visits.filter(v=>v.status==='Offre').length,published=demoProperties.filter(propertyInHub).length;
 const counts={hub:published+' bien'+(published===1?'':'s')+' publié'+(published===1?'':'s'),biens:myProperties().length+' dossier'+(myProperties().length===1?'':'s'),recherches:mySearches().length+' recherche'+(mySearches().length===1?'':'s')+' active'+(mySearches().length===1?'':'s'),crm:allContacts().length+' contact'+(allContacts().length===1?'':'s'),notes:state.notes.length+' note'+(state.notes.length===1?'':'s'),taches:open.length+' à faire','reseaux-pros':'Li.La',formations:trainingOffers.length+' parcours'};
 const cover=myProperties().find(p=>p.photos?.length)?.photos[0]||lilaVisuals[0];
 const hubPhotos=demoProperties.filter(p=>p.published&&p.photos.length&&!mine(p)).map(p=>p.photos[0]);
 const media={hub:`<span class="bento-media mosaic">${(hubPhotos.length?hubPhotos:lilaVisuals.slice(1)).map(src=>`<img src="${esc(src)}" alt="">`).join('')}</span>`,biens:`<span class="bento-media"><img src="${esc(cover)}" alt=""></span>`,recherches:`<span class="bento-media"><img src="${esc(lilaVisuals[2])}" alt=""></span>`,crm:`<span class="avatar-stack">${allContacts().slice(0,4).map(avatar).join('')}</span>`,'reseaux-pros':`<span class="bento-media"><img src="${esc(lilaVisuals[1])}" alt=""></span>`,formations:`<span class="bento-media"><img src="${esc(lilaVisuals[0])}" alt=""></span>`};
 const today=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
 return mobileHome(open,counts,cover)+`<div class="desktop-home"><section class="hero">${cover?`<img class="hero-bg" src="${esc(cover)}" alt="">`:''}<div class="hero-content"><p class="eyebrow">${esc(today)} · ${esc(window.lilaIdentity?.instanceName||'Li.La')}</p><h1>Bonjour, ${esc(window.lilaIdentity?.firstName||'')}.</h1><p class="hero-lead">${upcoming.length} visite${upcoming.length>1?'s':''} à venir, ${open.length} action${open.length>1?'s':''} à suivre et ${offers} offre${offers>1?'s':''} en cours.</p><div class="quick-actions" aria-label="Actions rapides">${[['contact','Ajouter un contact','userPlus'],['visit','Ajouter une visite','calendar'],['note','Ajouter une note','note'],['task','Action à réaliser','task']].map(([kind,label,ic])=>`<button type="button" class="qa" data-add="${kind}">${icon(ic)}<span>${label}</span></button>`).join('')}</div></div><dl class="hero-stats">${[['Visites à venir',upcoming.length],['Actions ouvertes',open.length],['Offres en cours',offers],['Biens publiés',published]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
 <div class="bento">${homeSections.map(([id,name,ic,copy])=>`<a href="#/${id}" class="home-card bento-${id}${media[id]&&id!=='crm'?' has-media':''}">${media[id]||''}<span class="home-icon">${icon(ic)}</span><span class="home-text"><strong>${name}</strong><small>${copy}</small></span><span class="home-count">${esc(counts[id])}${icon('arrow')}</span></a>`).join('')}</div>
 <div class="home-grid"><section class="panel agenda">${panelHead('Ma journée',link('journee','Ouvrir Ma journée','button small ghost'))}${state.calendar.connected?'':`<div class="calendar-cta"><p class="hint">Voyez vos rendez-vous personnels et professionnels à côté de vos visites.</p>${connectButton('small')}</div>`}${timeline(localToday(),{free:false})}<h3>Prochaines visites</h3>${upcoming.length?upcoming.slice(0,4).map(v=>`<button type="button" class="list-row" data-visitor="${esc(v.id)}">${dateBadge(v.date)}<span><strong>${esc(person(v.contact)?.name||v.name)}</strong><small>${esc(property(v.property)?.title||'')} · ${esc(v.time||'')}</small></span>${pill(v.sellerResponse||v.status)}</button>`).join(''):'<p class="empty">Aucune visite programmée.</p>'}</section>
 <section class="panel">${panelHead('À faire',link('taches','Toutes mes tâches','button small ghost'))}${open.length?open.slice(0,4).map(t=>`<div class="list-row task-row prio-${esc(norm(t.priority))}"><label class="check"><input type="checkbox" data-task="${esc(t.id)}"><span>${esc(t.title)}</span></label><small>${esc(t.due?shortDate(t.due):'')}</small></div>`).join(''):'<p class="empty">Rien à faire pour le moment.</p>'}</section></div>
 <section class="below">${panelHead('Dossiers en cours',link('biens','Voir tout','button small ghost'))}<div class="folio-row">${myProperties().filter(p=>!['Vendu','Retiré'].includes(p.status)).map(p=>`<a class="folio" href="#/bien/${esc(p.id)}"><span class="folio-media">${photo(p)}<span class="card-badges">${pill(p.status)}</span></span><span class="folio-body"><strong>${esc(p.title)}</strong><small>${money(p.price)} · ${visits(p.id).length} visite(s)</small></span></a>`).join('')}${mySearches().map(s=>`<a class="folio" href="#/recherche/${esc(s.id)}"><span class="folio-media search-media">${searchProposals(s.id).slice(0,2).map(m=>photo(property(m.property))).join('')}<span class="card-badges">${pill(s.status)}</span></span><span class="folio-body"><strong>${esc(s.title)}</strong><small>${esc(s.type)} · ${money(s.budget)}</small></span></a>`).join('')}</div></section></div>`;
}
const banner=(eyebrow,title,copy,actions,photos)=>`<section class="page-banner">${photos?.length?`<div class="banner-photos">${photos.map(src=>`<img src="${esc(src)}" alt="">`).join('')}</div>`:''}<div class="banner-content"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1><p>${esc(copy)}</p>${actions?`<div class="actions">${actions}</div>`:''}</div></section>`;
const authorizedHubSearches=()=>demoSearches.filter(s=>s.diffusionAuthorized===true&&(mineSearch(s)||searchAgent(s)));
function hubSearchCard(s,i){const colors=['sage','lavender','sand'],own=mineSearch(s),a=searchAgent(s);return `<article class="panel hub-search-card"><div class="hub-search-art ${colors[i%colors.length]}">${icon('search')}<strong>${esc(s.type)}</strong><span class="card-badges">${own?pill('Ma recherche'):pill('Proposée par '+(a?.name||'un agent'))}</span></div><div class="hub-search-body"><h3>${esc(s.type)}</h3><p>${esc(s.areas.join(' · '))}</p><p>Budget maximum : ${money(s.budget)}</p><p>${esc(s.bedrooms)} chambre(s) minimum</p><div class="actions">${own?link('recherche/'+s.id,'Ouvrir mon dossier','button primary'):link('fiche-recherche/'+s.id,'Voir la recherche','button primary')+`<button type="button" data-agent="${esc(a.id)}">Contacter l’agent</button>`+networkAgentButton(a)}</div></div></article>`;}
function publicSearch(s){const a=searchAgent(s),title=`Recherche ${s.type}`;return `<section class="cover search-cover public-search-cover"><div class="cover-content"><p class="eyebrow">Recherche diffusée · ${esc(s.type)}</p><h1>${esc(title)}</h1><p class="cover-sub">${icon('pin')}${esc(s.areas.join(' · '))}</p><strong class="cover-price">${money(s.budget)}<small> budget maximum</small></strong></div></section><div class="cover-actions actions">${link('hub/recherches','Retour aux recherches','button')}<button type="button" class="primary" data-agent="${esc(a.id)}">Contacter l’agent</button></div><div class="split"><section class="panel commercial-panel"><h2>Critères diffusables</h2><dl class="facts-grid">${[['Type de bien',s.type],['Secteurs',s.areas.join(' · ')],['Budget maximum',money(s.budget)],['Chambres minimum',s.bedrooms],['Extérieur',s.outdoor]].filter(([,value])=>value!==undefined&&value!=='').map(([label,value])=>`<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl></section><aside class="panel agent-aside"><p class="eyebrow">Votre interlocuteur</p><div class="person-line"><span class="avatar t-rose" aria-hidden="true">${esc(initials(a.name))}</span><span><strong>${esc(a.name)}</strong><small>${esc(a.agency||'Agent indépendant')}</small></span></div><p>Proposée par ${esc(a.name)}</p><div class="actions stack"><button type="button" class="primary" data-agent="${esc(a.id)}">Contacter l’agent</button>${networkAgentButton(a)}</div></aside></div>`;}
function hub(){const publishedPhotos=demoProperties.filter(p=>p.published&&p.photos.length).map(p=>p.photos[0]);if(!window.lilaHubReady)return banner('Réservé aux professionnels Li.La','Hub Immobilier','Le service de diffusion est en cours de raccordement. Vos dossiers privés restent accessibles.',link('biens','Mes biens','button glass')+link('recherches','Mes recherches','button primary'),lilaVisuals);return banner('Réservé aux professionnels Li.La','Hub Immobilier','Consultez les biens et les recherches dont la diffusion est autorisée.',link('hub/biens','Consulter les biens','button glass')+link('hub/recherches','Consulter les recherches','button primary'),[...publishedPhotos,...lilaVisuals.filter(src=>!publishedPhotos.includes(src))].slice(0,3))+`<section id="hub-biens"><div class="filters floating"><label>Rechercher<input id="hub-query" type="search" placeholder="Ville, titre…"></label><label>Type<select id="hub-type"><option value="">Tous les types</option><option>Maison</option><option>Appartement</option></select></label><label>Budget maximum<select id="hub-budget"><option value="">Tous les budgets</option><option value="300000">300 000 €</option><option value="400000">400 000 €</option><option value="500000">500 000 €</option><option value="600000">600 000 €</option></select></label></div><p id="hub-count" role="status" class="hint result-count"></p><div class="property-grid" id="hub-results"></div></section><section id="hub-recherches" class="below">${panelHead('Recherches diffusables')}<div class="search-grid">${authorizedHubSearches().map(hubSearchCard).join('')||'<p class="empty">Aucune recherche autorisée à la diffusion.</p>'}</div></section>`;}
const norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function filterHub(){const q=norm($('hub-query').value);const list=demoProperties.filter(p=>propertyInHub(p)&&norm(p.title+' '+p.city).includes(q)&&(!$('hub-type').value||p.type===$('hub-type').value)&&(!$('hub-budget').value||p.price<=Number($('hub-budget').value)));$('hub-count').textContent=`${list.length} bien(s)`;$('hub-results').innerHTML=list.length?list.map(p=>card(p,'hub')).join(''):'<div class="empty">Aucun bien ne correspond aux filtres.</div>';}
function myPropertiesView(){const list=myProperties();const statuses=[...new Set(list.map(p=>p.status))];return heading('Mes biens','Chaque bien est un dossier complet : propriétaire, mandat, visites, documents et synthèse.',link('deposer','Déposer un bien','button primary'),'Dossiers vendeurs')+`<div class="stat-strip">${[['Dossiers',list.length],['Publiés dans le Hub',list.filter(propertyInHub).length],['Visites',list.reduce((n,p)=>n+visits(p.id).length,0)],['Offres',list.reduce((n,p)=>n+visits(p.id).filter(v=>v.status==='Offre').length,0)]].map(([k,v])=>`<div><strong>${v}</strong><small>${k}</small></div>`).join('')}</div><p class="hint status-summary">${statuses.map(s=>`${list.filter(p=>p.status===s).length} ${esc(s.toLowerCase())}`).join(' · ')}</p><div class="property-grid">${list.map(p=>card(p)).join('')}</div>`;}
// Third-party listings expose only commercial fields and the agent's public contact.
function commercial(p){const a=agent(p);return `<div class="gallery-scope"><section class="cover commercial-cover"><div class="commercial-photos" data-gallery>${p.photos?.length?`<img src="${esc(p.photos[0])}" alt="Photo du bien ${esc(p.title)}">`:art(p)}</div><div class="cover-content"><p class="eyebrow">Fiche commerciale · ${esc(p.type)}</p><h1>${esc(p.title)}</h1><p class="cover-sub">${icon('pin')}${esc(p.city)} · ${facts(p)}</p><strong class="cover-price">${money(p.price)}</strong></div></section>${galleryThumbs(p)}</div><div class="cover-actions actions">${link('hub','Retour au Hub','button')}<button data-agent="${esc(a.id)}" class="primary" type="button">Contacter l’agent</button></div><div class="split"><section class="panel commercial-panel"><h2>Le bien</h2><p class="lead-copy">${esc(p.description)}</p><dl class="facts-grid">${[['Type',p.type],['Secteur',p.city],['Surface',p.surface+' m²'],['Pièces',p.rooms],['Chambres',p.bedrooms],['DPE',p.dpe],...(p.land?[['Terrain',p.land+' m²']]:[])].map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><div class="chips">${p.features.map(f=>pill(f)).join('')}</div></section><aside class="panel agent-aside"><p class="eyebrow">Votre interlocuteur</p><div class="person-line"><span class="avatar t-rose" aria-hidden="true">${esc(initials(a.name))}</span><span><strong>${esc(a.name)}</strong><small>${esc(a.agency||'Agent indépendant')}</small></span></div><p>Proposé par ${esc(a.name)}${a.agency?' – '+esc(a.agency):''}</p><div class="actions stack"><button data-agent="${esc(a.id)}" class="primary" type="button">Contacter l’agent</button>${networkAgentButton(a)}</div></aside></div>`;}
const agentContact=a=>a?.email?allContacts().find(c=>c.email&&c.email.toLowerCase()===a.email.toLowerCase()):null;
const networkAgentButton=a=>agentContact(a)?link('contact/'+agentContact(a).id,'Dans mon CRM','button'):`<button type="button" data-network-agent="${esc(a.id)}">${icon('userPlus')}Ajouter l’agent à Mon CRM</button>`;
function agentPanel(id){const a=demoAgents.find(a=>a.id===id&&a.id!==currentAgentId);if(!a)return;showModal(`<p class="eyebrow">Agent Li.La</p><h2 id="detail-title">${esc(a.name)}</h2><dl><dt>Agence</dt><dd>${esc(a.agency||'Non renseignée')}</dd><dt>Téléphone</dt><dd>${esc(a.phone)}</dd><dt>E-mail</dt><dd>${esc(a.email)}</dd></dl><div class="actions">${contactLinks({phone:a.phone,email:a.email})}${networkAgentButton(a)}</div>`);}
async function addAgentToNetwork(id){const a=demoAgents.find(a=>a.id===id&&a.id!==currentAgentId);if(!a||agentContact(a))return;const item={id:'local-'+crypto.randomUUID(),name:a.name,company:a.agency||'Agent indépendant',job:'Agent immobilier',city:a.city||'',typology:'Partenaire',phone:a.phone,email:a.email,properties:[],created:new Date().toISOString()};state.contacts.push(item);try{await save();}catch{state.contacts.splice(state.contacts.indexOf(item),1);notify('Ajout au CRM impossible. Réessayez.');return;}render();notify(a.name+' a été ajouté à Mon CRM.');}
const noteKind=n=>n.property?['Bien','sand']:n.search?['Recherche','blue']:n.contact?['Contact','violet']:['Note libre','grey'];
function noteList(id,contact,search){const list=state.notes.filter(n=>(!id||n.property===id)&&(!contact||n.contact===contact)&&(!search||n.search===search));return list.length?list.map(n=>{const [kind,tone]=noteKind(n);return `<article class="record note kind-${tone}"><div class="note-meta">${pill(kind,tone)}${n.created?`<small>${esc(shortDate(n.created.slice(0,10)))}</small>`:''}</div><h3>${esc(n.title)}</h3><p class="user-copy">${esc(n.body)}</p><button type="button" data-field-edit="note" data-id="${esc(n.id)}">Modifier la note</button><small class="note-links">${related(n)||'Note personnelle'}</small></article>`;}).join(''):'<p class="empty">Aucune note pour le moment.</p>';}
function taskList(id,contact,search,which){const list=state.tasks.filter(t=>(!id||t.property===id)&&(!contact||t.contact===contact)&&(!search||t.search===search)&&(!which||(which==='open')===(t.status!=='Terminée')));return list.length?list.map(t=>`<article class="record task prio-${esc(norm(t.priority))}"><label class="check"><input type="checkbox" data-task="${esc(t.id)}" ${t.status==='Terminée'?'checked':''}><span>${esc(t.title)}</span></label><div class="task-meta">${pill(t.priority)}${pill(t.status)}<small>${icon('clock')}Échéance : ${esc(dateLabel(t.due))}</small></div><small>${related(t)||'Tâche personnelle'}</small></article>`).join(''):`<p class="empty">${which==='done'?'Aucune tâche terminée.':'Aucune action planifiée.'}</p>`;}
const docExt=name=>(String(name).match(/\.([a-z0-9]{2,4})$/i)?.[1]||'doc').toLowerCase();
function documentList(filter){const list=state.documents.filter(d=>(!filter.property||d.property===filter.property)&&(!filter.search||d.search===filter.search)&&(!filter.shared||d.shared)).sort((a,b)=>b.date.localeCompare(a.date));return list.length?`<div class="doc-list">${list.map(d=>`<div class="doc-tile"><span class="doc-ext ext-${esc(docExt(d.name))}">${esc(docExt(d.name).toUpperCase())}</span><span class="doc-name"><strong>${esc(d.name)}</strong><small>${esc(d.type)} · ${esc(dateLabel(d.date))}</small></span>${d.storagePath?`<button type="button" class="button small" data-document-download="${esc(d.id)}">Télécharger</button>`:'<small>Fichier absent</small>'}</div>`).join('')}</div>`:'<p class="empty">Aucun document.</p>';}
const jumpNav=items=>`<nav class="section-nav" aria-label="Sections du dossier">${items.map(([id,label,count])=>`<button type="button" data-jump="${id}">${esc(label)}${count!=null?`<span>${count}</span>`:''}</button>`).join('')}</nav>`;
const dossierSection=(id,title,body,count)=>`<details class="panel dossier-accordion" id="${id}" data-accordion><summary><span>${esc(title)}</span>${count!=null?`<span class="accordion-count">${count}</span>`:''}</summary><div class="accordion-body">${body}</div></details>`;
const splitName=name=>{const parts=String(name||'').split(/\s+/);return [parts[0]||'',parts.slice(1).join(' ')];};
function ownerCard(p){const c=person('owner-'+p.id);if(!c)return '';const [first,last]=splitName(c.name);const email=c.email||c.id+'@example.com';return `<section class="panel private-card"><p class="private-flag">${icon('lock')}Informations privées — non diffusées dans le Hub</p><h2>Propriétaire</h2><div class="person-line">${avatar(c)}<span><strong>${link('contact/'+c.id,c.name)}</strong><small>${esc([c.job,c.city].filter(Boolean).join(' · '))}</small></span></div><dl><dt>Prénom</dt><dd>${esc(first)}</dd><dt>Nom</dt><dd>${esc(last)}</dd><dt>Téléphone</dt><dd>${esc(c.phone||'Non renseigné')}</dd><dt>E-mail</dt><dd>${esc(email)}</dd><dt>Espace Li.La Particulier</dt><dd>${p.id===sellerPropertyId?'Accès vendeur actif':'Non activé'}</dd></dl><div class="actions">${contactLinks({phone:c.phone,email})}</div></section>`;}
function mandateCard(p){return `<section class="panel mandate-card"><p class="private-flag">${icon('shield')}Dossier interne</p><h2>Mandat</h2><div class="mandate-type"><span>${icon('key')}</span><strong>${esc(p.mandate||'À renseigner')}</strong></div><dl><dt>Référence</dt><dd>${esc(p.mandateRef||'—')}</dd><dt>Signé le</dt><dd>${esc(p.mandateDate?dateLabel(p.mandateDate):'—')}</dd><dt>Hub Immobilier</dt><dd>${p.published?'Publié':'Non publié'}</dd></dl></section>`;}
function editPrivateProperty(id) {
 const item = property(id);
 if (!item || !mine(item) || item.published) return;
 showModal(`<h2 id="detail-title">Modifier le bien privé</h2><form id="property-edit" class="editor-form"><label>Titre du bien<input name="title" required maxlength="120" value="${esc(item.title)}"></label><label>Prix de vente affiché FAI (€)<input name="price" type="number" required min="1" step="1" value="${esc(item.price)}"></label><button class="primary">Enregistrer</button><p role="alert"></p></form>`);
 const form = $('property-edit');
 form.onsubmit = async event => {
  event.preventDefault();
  const title = form.elements.title.value.trim();
  if (!title) { form.querySelector('[role=alert]').textContent = 'Saisissez un titre.'; return; }
  const price = form.elements.price.valueAsNumber;
  const previous = { title:item.title, price:item.price, business:item.business };
  item.title = title;
  item.price = price;
  if (item.business) item.business = {...item.business, title, price:String(price), lastUpdated:bfToday()};
  form.querySelector('button').disabled = true;
  try {
   await save();
  } catch {
   Object.assign(item, previous);
   form.querySelector('[role=alert]').textContent = 'Enregistrement impossible. Rechargez le dossier avant de réessayer.';
   form.querySelector('button').disabled = false;
   return;
  }
  $('detail').close();
  render();
 };
}
function dossier(p){const list=visits(p.id);const ids=[...new Set(['owner-'+p.id,...list.map(v=>v.contact),...state.notes.filter(n=>n.property===p.id).map(n=>n.contact),...state.tasks.filter(t=>t.property===p.id).map(t=>t.contact)])].filter(id=>person(id));const notesCount=state.notes.filter(n=>n.property===p.id).length,tasksCount=state.tasks.filter(t=>t.property===p.id).length,docsCount=state.documents.filter(d=>d.property===p.id).length;const next=list.filter(v=>v.status==='Prévue').sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))[0];
 return `<div class="gallery-scope"><div class="dossier-back">${link('biens','← Mes biens')}</div><section class="cover"><div class="dossier-media" data-gallery>${photo(p)}</div><div class="cover-content"><p class="eyebrow">Dossier vendeur</p><div class="chips">${pill(p.status)}${p.published?'<span class="pill t-glass">Visible dans le Hub</span>':''}${p.mandate?`<span class="pill t-glass">Mandat ${esc(p.mandate.toLowerCase())}</span>`:''}</div><h1>${esc(p.title)}</h1><p class="cover-sub">${icon('pin')}${esc(p.city)} · ${facts(p)}${p.land?' · Terrain '+p.land+' m²':''}</p><strong class="cover-price">${money(p.price)}</strong></div></section>${galleryThumbs(p)}</div>
 <div class="cover-actions actions"><button type="button" data-edit-property-status="${esc(p.id)}">Modifier le statut</button>${mine(p)&&!p.published?`<button type="button" data-property-edit="${esc(p.id)}">Modifier le bien</button>`:''}${button('visit','+ Ajouter une visite',p.id)}${button('note','+ Ajouter une note',p.id)}${button('task','Action à réaliser',p.id)}<button type="button" data-synthesis-scroll>${icon('sparkle')}Synthèse du dossier</button></div>
 <div class="kpi-strip"><div><small>Visites</small><strong>${list.length}</strong></div><div><small>Contre-visites</small><strong>${list.filter(v=>v.status==='Contre-visite').length}</strong></div><div><small>Offres reçues</small><strong>${list.filter(v=>v.status==='Offre').length}</strong></div><div><small>Documents</small><strong>${docsCount}</strong></div><div><small>Prochaine visite</small><strong class="kpi-date">${next?esc(shortDate(next.date)+' · '+next.time):'—'}</strong></div></div>
 <div class="dossier-layout"><div class="dossier-main">
 ${dossierSection('sec-infos','Informations du bien',`<p class="lead-copy">${esc(p.description)}</p><dl class="facts-grid">${[['Type',p.type],['Surface',p.surface+' m²'],['Pièces',p.rooms],['Chambres',p.bedrooms],...(p.land?[['Terrain',p.land+' m²']]:[]),['DPE',p.dpe],...(p.listedOn?[['Mise en vente',dateLabel(p.listedOn)]]:[])].map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><div class="chips">${p.features.map(f=>pill(f)).join('')}</div>`)}
 ${dossierSection('sec-owner','Propriétaire & mandat',ownerCard(p)+mandateCard(p))}
 ${dossierSection('sec-visites','Visites & visiteurs',list.length?`<div class="visit-list">${list.map(v=>`<button class="visit-row" data-visitor="${esc(v.id)}">${dateBadge(v.date)}<span><strong>${esc(person(v.contact)?.name||v.name)}</strong><small>${esc(visitDate(v))}</small></span>${pill(v.status)}<span>${v.sellerResponse?'Réponse vendeur : '+esc(v.sellerResponse):v.offer?money(v.offer):'Voir le suivi →'}</span></button>`).join('')}</div>`:'<p class="empty">Aucune visite programmée.</p>',list.length)}
 ${dossierSection('sec-notes','Notes du dossier',noteList(p.id),notesCount)}
 ${dossierSection('sec-taches','Prochaines actions',taskList(p.id),tasksCount)}
 ${dossierSection('sec-documents','Documents',addButton('document','+ Ajouter un document',{property:p.id},'small')+documentList({property:p.id})+'<p class="hint">Fichiers privés du professionnel. Le partage client sera activé après contrôle des autorisations.</p>',docsCount)}
 ${dossierSection('sec-contacts','Contacts liés',`<div class="people">${ids.map(id=>personLine(person(id))).join('')}</div>`,ids.length)}
 ${dossierSection('sec-historique','Historique',history({property:p.id}))}</div></div>`;}
const personLine=c=>`<a class="person-line" href="#/contact/${esc(c.id)}">${avatar(c)}<span><strong>${esc(c.name)}</strong><small>${esc([c.trade||c.job,c.city].filter(Boolean).join(' · '))}</small></span>${pill(c.typology)}</a>`;
function history(filter){const match=item=>Object.entries(filter).every(([k,v])=>item[k]===v);const visitMatch=v=>filter.property?v.property===filter.property:filter.contact?v.contact===filter.contact:false;const events=[...(state.statusChanges||[]).filter(match).map(e=>({date:e.created,text:'Statut du bien : '+e.from+' → '+e.to})),...state.visits.filter(visitMatch).map(v=>({date:v.date+'T'+(v.time||'12:00'),text:'Visite · '+(person(v.contact)?.name||v.name)+' · '+(property(v.property)?.title||'')+' · '+v.status})),...state.notes.filter(match).map(n=>({date:n.created,text:'Note ajoutée · '+n.title})),...state.tasks.filter(match).map(t=>({date:t.created,text:'Action ajoutée · '+t.title})),...state.documents.filter(d=>(filter.property&&d.property===filter.property)||(filter.search&&d.search===filter.search)).map(d=>({date:d.date+'T09:00',text:'Document ajouté · '+d.name})),...(filter.search?searchProposals(filter.search).map(m=>({date:(m.proposedOn||m.created||'').slice(0,10)+'T08:00',text:'Bien proposé · '+(property(m.property)?.title||'')})):[])].filter(e=>e.date).sort((a,b)=>b.date.localeCompare(a.date));const item=e=>`<li><small>${esc(dateLabel(e.date.slice(0,10)))}</small><p>${esc(e.text)}</p></li>`;return events.length?`<ol class="timeline">${events.slice(0,8).map(item).join('')}</ol>${events.length>8?`<details class="more"><summary>Voir tout l’historique (${events.length})</summary><ol class="timeline">${events.slice(8).map(item).join('')}</ol></details>`:''}`:'<p>Ouverture du dossier.</p>';}
function notes(id){const list=state.notes.filter(n=>!id||n.property===id);return heading('Mes Notes',id?property(id).title:'Vos notes libres et vos comptes rendus, liés à un bien, un contact ou une recherche.',(id?link('bien/'+id,'Retour au bien','button'):'')+button('note','+ Ajouter une note',id||''),'Carnet')+`<div class="stat-strip compact">${[['Toutes',list.length],['Biens',list.filter(n=>n.property).length],['Recherches',list.filter(n=>n.search).length],['Libres',list.filter(n=>!n.property&&!n.search&&!n.contact).length]].map(([k,v])=>`<div><strong>${v}</strong><small>${k}</small></div>`).join('')}</div><div class="note-grid">${noteList(id)}</div>`;}
function tasks(id){const open=state.tasks.filter(t=>(!id||t.property===id)&&t.status!=='Terminée');return heading('Mes Tâches',id?property(id).title:'Vos prochaines actions, par priorité et échéance.',(id?link('bien/'+id,'Retour au bien','button'):'')+button('task','Action à réaliser',id||''),'Organisation')+`<div class="stat-strip compact">${[['À faire',open.filter(t=>t.status==='À faire').length],['En cours',open.filter(t=>t.status==='En cours').length],['Priorité haute',open.filter(t=>t.priority==='Haute').length],['Terminées',state.tasks.filter(t=>(!id||t.property===id)&&t.status==='Terminée').length]].map(([k,v])=>`<div><strong>${v}</strong><small>${k}</small></div>`).join('')}</div><div class="task-board"><section class="panel"><h2>À traiter</h2>${taskList(id,null,null,'open')}</section><section class="panel done-panel"><h2>Terminées</h2>${taskList(id,null,null,'done')}</section></div>`;}
const phoneHref=phone=>'tel:'+String(phone).replace(/[^\d+]/g,'');
const whatsappHref=phone=>{const digits=String(phone).replace(/\D/g,'');return 'https://wa.me/'+(digits.startsWith('0')?'33'+digits.slice(1):digits);};
const contactLinks=c=>(c.phone?`<a class="button" href="${esc(phoneHref(c.phone))}">${icon('phone')}Appeler</a>`:'')+(c.email?`<a class="button" href="mailto:${esc(c.email)}">${icon('mail')}Email</a>`:'')+(c.phone?`<a class="button" href="${esc(whatsappHref(c.phone))}" target="_blank" rel="noopener noreferrer">${icon('chat')}WhatsApp</a>`:'');
function editPrivateField(kind, id) {
 const contactRecord = kind === 'contact';
 const visitRecord = kind === 'visit';
 const item = contactRecord ? state.contacts.find(row => row.id === id)
  : visitRecord ? state.visits.find(row => row.id === id) : kind === 'note' ? state.notes.find(row => row.id === id) : mySearches().find(row => row.id === id && !row.diffusionAuthorized);
 if (!item) return;
 const field = contactRecord ? 'phone' : visitRecord ? 'comment' : kind === 'note' ? 'body' : 'budget';
 const label = kind === 'note' ? 'Contenu de la note' : contactRecord ? 'Téléphone' : visitRecord ? 'Commentaire de visite' : 'Budget maximal FAI (€)';
 const value = esc(item[field] ?? '');
 const control = (visitRecord || kind === 'note') ? `<textarea name="value" maxlength="5000">${value}</textarea>`
  : `<input name="value" ${contactRecord ? 'type="tel" maxlength="30"' : 'type="number" required min="1"'} value="${value}">`;
 showModal(`<h2 id="detail-title">Modifier la fiche</h2><form id="edit-field" class="editor-form"><label>${label}${control}</label><button class="primary">Enregistrer</button><p role="alert"></p></form>`);
 const form = $('edit-field');
 form.onsubmit = async event => {
  event.preventDefault();
  const previous = item[field], business = item.business;
  item[field] = field === 'budget' ? form.elements.value.valueAsNumber : form.elements.value.value.trim();
  if (field === 'budget' && business) item.business = {...business, budget:String(item.budget)};
  form.querySelector('button').disabled = true;
  try { await save(); } catch {
   item[field] = previous;
   if (business) item.business = business;
   form.querySelector('[role=alert]').textContent = 'Enregistrement impossible. Rechargez la fiche avant de réessayer.';
   form.querySelector('button').disabled = false;
   return;
  }
  $('detail').close();
  render();
 };
}
function contact(id){const c=person(id);if(!c)return missing();const email=c.email||'';const properties=[...new Set([...(c.properties||[]),...state.visits.filter(v=>v.contact===id).map(v=>v.property),...state.notes.filter(n=>n.contact===id).map(n=>n.property),...state.tasks.filter(t=>t.contact===id).map(t=>t.property)])].filter(id=>mine(property(id)));const searches=mySearches().filter(s=>(s.contacts||[]).includes(id)||state.notes.some(n=>n.contact===id&&n.search===s.id));
 return `<section class="contact-cover">${avatar(c)}<div class="contact-id"><p class="eyebrow">Fiche contact</p><h1>${esc(c.name)}</h1>${state.contacts.some(row=>row.id===c.id)?`<button type="button" data-field-edit="contact" data-id="${esc(c.id)}">Modifier le téléphone</button>`:''}<p>${esc([c.job,c.company].filter(Boolean).join(' · '))}</p><div class="chips">${pill(c.typology)}${c.trade?pill(c.trade,'slate'):''}<small class="card-place">${icon('pin')}${esc(c.city||'Localité non renseignée')}</small></div></div></section>
 <section class="panel contact-hero"><div class="actions contact-actions">${contactLinks({phone:c.phone,email})}${addButton('note','+ Note',{contact:id},'small')}${addButton('task','+ Tâche',{contact:id},'small')}${link('crm','Mon CRM','button small ghost')}</div></section>
 <div class="split below"><section class="panel"><h2>Coordonnées</h2><dl>${[['Société',c.company||'—'],['Métier',c.job||'—'],['Ville',c.city||'—'],['Typologie',c.typology],...(c.trade?[['Métier professionnel',c.trade]]:[]),['E-mail',email],['Téléphone',c.phone||'Non renseigné']].map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl><h3>Biens liés</h3>${properties.length?`<div class="folio-row compact">${properties.map(pid=>`<a class="folio" href="#/bien/${esc(pid)}"><span class="folio-media">${photo(property(pid))}</span><span class="folio-body"><strong>${esc(property(pid).title)}</strong><small>${money(property(pid).price)}</small></span></a>`).join('')}</div>`:'<p class="hint">Aucun bien lié.</p>'}<h3>Recherches liées</h3>${searches.length?searches.map(s=>`<p>${link('recherche/'+s.id,s.title,'button')}</p>`).join(''):'<p class="hint">Aucune recherche liée.</p>'}</section><section class="panel"><h2>Notes</h2>${noteList(null,id)}<h2 class="spaced">Prochaines actions</h2>${taskList(null,id)}</section></div>
 <section class="panel below"><h2>Historique</h2>${history({contact:id})}</section>`;}
function visitor(id){const v=state.visits.find(v=>v.id===id);if(!v)return;showModal(`<p class="eyebrow">Suivi de visite</p><h2 id="detail-title">${esc(person(v.contact)?.name||v.name)}</h2><p>${esc(property(v.property)?.title||'Bien privé')} · ${esc(visitDate(v))}</p>${pill(v.status)}${v.phone?`<p>Téléphone du visiteur : ${esc(v.phone)}</p>`:''}${v.sellerResponse?`<p>Réponse du vendeur : <strong>${esc(v.sellerResponse)}</strong></p>`:''}<button type="button" data-field-edit="visit" data-id="${esc(v.id)}">Modifier le commentaire</button><h3>Commentaire</h3><p class="user-copy">${esc(v.comment||'Aucun commentaire.')}</p>${v.action?`<h3>Prochaine action</h3><p class="user-copy">${esc(v.action)}</p>`:''}${v.offer?`<p>Offre : ${money(v.offer)}</p>`:''}<div class="actions">${v.contact?link('contact/'+v.contact,'Fiche contact','button primary'):''}${link('notes/'+v.property,'Notes du bien','button')}${link('taches/'+v.property,'Tâches du bien','button')}</div>`);}
function showModal(html){$('detail-body').innerHTML=html;if(!$('detail').open)$('detail').showModal();}
function missing(){return heading('Page introuvable','Cette page n’existe pas.',link('accueil','Retour à l’accueil','button'));}
function proRestricted(){return `<section class="restricted"><span class="restricted-icon">${icon('lock')}</span><p class="eyebrow">Li.La Particulier</p><h1>Espace réservé aux professionnels</h1><p>Le Hub Immobilier et les dossiers professionnels ne sont pas accessibles depuis votre espace particulier.</p><div class="actions">${link('particulier','Mon bien','button primary')}${link('particulier/recherche','Ma recherche','button')}${link('particulier/bienvenue','Accueil','button')}</div></section>`;}
const options=(values,all='Tous')=>`<option value="">${all}</option>`+values.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('');
function network(){return heading('Mon CRM','Votre carnet professionnel : clients, partenaires et confrères.',addButton('contact','+ Ajouter un contact')+'<label class="button crm-import-button">Importer mes contacts<input type="file" id="crm-import-file" accept=".csv,text/csv" hidden></label><button type="button" data-crm-template>Télécharger le modèle Li.La</button>','Carnet d’adresses')+`<div class="typology-chips" role="group" aria-label="Filtrer par typologie"><button type="button" data-typology-chip="" class="chip active">Tous</button>${contactTypologies.map(t=>`<button type="button" data-typology-chip="${esc(t)}" class="chip"><span class="dot t-${tones[t]}"></span>${esc(t)}</button>`).join('')}</div><div class="filters network-filters"><label>Rechercher<input id="network-query" type="search" placeholder="Nom, société, métier, ville…"></label><label>Localité<select id="network-city">${options([...new Set(allContacts().map(c=>c.city).filter(Boolean))].sort(),'Toutes les localités')}</select></label><label>Typologie<select id="network-typology">${options(contactTypologies,'Toutes les typologies')}</select></label><label>Profession<select id="network-job">${options([...new Set(allContacts().map(c=>c.job).filter(Boolean))].sort(),'Toutes les professions')}</select></label></div><p id="network-count" class="hint result-count" role="status"></p><div id="network-results" class="record-grid"></div>`;}
function filterNetwork(){const q=norm($('network-query').value.trim());const list=allContacts().filter(c=>norm([c.name,c.company,c.job,c.city,c.trade].join(' ')).includes(q)&&['city','typology','job'].every(k=>!$('network-'+k).value||c[k]===$('network-'+k).value));document.querySelectorAll('[data-typology-chip]').forEach(b=>b.classList.toggle('active',b.dataset.typologyChip===$('network-typology').value));$('network-count').textContent=`${list.length} contact(s)`;$('network-results').innerHTML=list.length?list.map(c=>`<article class="panel contact-card"><div class="person-line">${avatar(c)}<span><strong>${esc(c.name)}</strong><small>${esc([c.company,c.job].filter(Boolean).join(' · '))}</small></span></div><div class="chips">${pill(c.typology)}${c.trade?pill(c.trade,'slate'):''}<small class="card-place">${icon('pin')}${esc(c.city||'')}</small></div><div class="actions">${link('contact/'+c.id,'Fiche contact','button small')}${c.phone?`<a class="button small icon-only" href="${esc(phoneHref(c.phone))}" aria-label="Appeler ${esc(c.name)}">${icon('phone')}</a>`:''}${c.email?`<a class="button small icon-only" href="mailto:${esc(c.email)}" aria-label="Écrire à ${esc(c.name)}">${icon('mail')}</a>`:''}</div></article>`).join(''):'<p class="empty">Aucun contact ne correspond aux filtres.</p>';}
// New business records are saved to the authenticated user's Supabase space.
function relationSelect(name,label,list,value='',required=false){return `<label>${label}<select name="${name}" ${required?'required':''}><option value="">${required?'Sélectionner…':'Aucun'}</option>${list.map(item=>`<option value="${esc(item.id)}" ${item.id===value?'selected':''}>${esc(item.name||item.title)}</option>`).join('')}</select></label>`;}
const localToday=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
function quickAdd(){showModal(`<p class="eyebrow">Ajout rapide</p><h2 id="detail-title">Que voulez-vous ajouter ?</h2><div class="qa-grid">${[['contact','+ Ajouter un contact','userPlus'],['visit','+ Ajouter une visite','calendar'],['note','+ Ajouter une note','note'],['task','Action à réaliser','task']].map(([kind,label,ic])=>`<button type="button" class="qa" data-add="${kind}">${icon(ic)}<span>${label}</span></button>`).join('')}</div>`);}
function addDialog(kind,ctx={}){
 const titles={visit:'Ajouter une visite',note:'Ajouter une note',task:'Action à réaliser',contact:'Ajouter un contact',document:'Ajouter un document',proposal:'Ajouter un bien proposé'};
 const today=localToday();
 const relations=relationSelect('property','Bien lié'+(kind==='visit'?'':' (facultatif)'),myProperties(),ctx.property,kind==='visit')+relationSelect('contact',kind==='visit'?'Visiteur / contact':'Contact lié (facultatif)',allContacts(),ctx.contact,false)+(kind==='visit'?'':relationSelect('search','Recherche liée (facultatif)',mySearches(),ctx.search));
 let fields;
 if(kind==='visit')fields=`<div class="form-grid">${input('date','Date','date',today,'required')}${input('time','Heure','time','10:00','required')}${relations}${select('status','Statut',visitStatuses)}</div><p class="hint">Choisissez un contact existant ou saisissez directement un nouveau visiteur ci-dessous.</p><div class="form-grid">${input('visitorFirst','Prénom du nouveau visiteur','text','','maxlength="80"')}${input('visitorLast','Nom du nouveau visiteur','text','','maxlength="80"')}${input('visitorPhone','Téléphone du nouveau visiteur','tel','','maxlength="30"')}</div><label>Commentaire<textarea name="comment" rows="4" maxlength="5000"></textarea></label><p class="hint">La visite sera enregistrée dans Li.La. Google Agenda n’est pas encore raccordé.</p>${input('nextAction','Prochaine action (facultatif, ajoutée aux tâches du dossier)','text','','maxlength="160" placeholder="Rappeler, envoyer les diagnostics…"')}`;
 else if(kind==='note')fields=`${input('title','Titre','text','','required maxlength="160"')}<label>Note<textarea name="body" rows="5" required maxlength="10000"></textarea></label><div class="form-grid">${relations}</div>`;
 else if(kind==='task')fields=`${input('title','Intitulé','text','','required maxlength="160"')}<div class="form-grid">${input('due','Échéance','date','','required')}${select('priority','Priorité',priorities)}${select('status','Statut',taskStatuses)}${relations}</div>`;
 else if(kind==='contact')fields=`<div class="form-grid">${input('firstName','Prénom','text','','required maxlength="80"')}${input('lastName','Nom','text','','required maxlength="80"')}${select('typology','Typologie',contactTypologies)}${input('company','Société','text','','maxlength="120"')}${input('job','Profession','text','','maxlength="80"')}${input('city','Ville','text','','maxlength="80"')}${input('phone','Téléphone','tel','','maxlength="30"')}${input('email','E-mail','email','','maxlength="160"')}</div>`;
 else if(kind==='document')fields=`<label>Fichier privé (10 Mo maximum)<input name="file" type="file" required accept=".pdf,.jpg,.jpeg,.png,.webp,.txt"></label>${input('name','Nom du document','text','','required maxlength="160"')}<div class="form-grid">${select('type','Catégorie',documentTypes)}${ctx.property||ctx.search?'':relationSelect('property','Bien lié (facultatif)',myProperties())+relationSelect('search','Recherche liée (facultatif)',mySearches())}</div><p class="hint">Visible uniquement dans votre espace professionnel. Vous pouvez ensuite le partager depuis une demande acceptée.</p>${ctx.property?`<input type="hidden" name="property" value="${esc(ctx.property)}">`:''}${ctx.search?`<input type="hidden" name="search" value="${esc(ctx.search)}">`:''}`;
 else {const taken=new Set(searchProposals(ctx.search).map(m=>m.property));fields=`<input type="hidden" name="search" value="${esc(ctx.search)}">${relationSelect('property','Bien à proposer',demoProperties.filter(p=>(p.published||mine(p))&&!['Vendu','Retiré'].includes(p.status)&&!taken.has(p.id)),'',true)}<label>Message pour l’acquéreur (facultatif)<textarea name="comment" rows="3" maxlength="1000"></textarea></label>`;}
 showModal(`<p class="eyebrow">Li.La</p><h2 id="detail-title">${titles[kind]}</h2><form id="add-form" data-kind="${kind}" class="editor-form">${fields}<p class="hint">Enregistrement dans votre espace Li.La sécurisé.</p><p id="add-error" role="alert"></p><div class="actions"><button type="submit" class="primary">Ajouter</button><button type="button" data-cancel>Annuler</button></div></form>`);
 const form=$('add-form');form.addEventListener('submit',saveAddition);
 if(kind==='document')form.elements.file.addEventListener('change',()=>{const file=form.elements.file.files[0];if(file&&!form.elements.name.value)form.elements.name.value=file.name.slice(0,160);});
}
async function saveAddition(event){
 event.preventDefault();const form=event.target;const data=Object.fromEntries([...new FormData(form)].filter(([,v])=>typeof v==='string'));const kind=form.dataset.kind;
 const previousState=structuredClone(state);
 const fail=message=>{$('add-error').textContent=message;};
 if((data.property&&!(mine(property(data.property))||(kind==='proposal'&&property(data.property)?.published)))||(data.contact&&!person(data.contact))||(data.search&&!mineSearch(searchFile(data.search))))return fail('Sélectionnez un de vos biens et un contact valides.');
 if(['note','task','document'].includes(kind)&&(!(data.title??data.name)?.trim()||(kind==='note'&&!data.body?.trim())))return fail('Complétez les champs avant d’ajouter cet élément.');
 const item={...data,id:crypto.randomUUID(),created:new Date().toISOString()};let message;
 if(kind==='visit'){
  if(!data.property||!data.date||!data.time||!visitStatuses.includes(data.status))return;if(!data.contact&&(!data.visitorFirst?.trim()||!data.visitorLast?.trim()||!data.visitorPhone?.trim()))return fail('Indiquez le prénom, le nom et le téléphone du nouveau visiteur.');
  const action=(data.nextAction||'').trim();delete item.nextAction;const toCalendar=state.calendar.connected&&data.addToCalendar==='on';delete item.addToCalendar;
  state.visits.unshift({...item,name:data.contact?person(data.contact).name:(data.visitorFirst.trim()+' '+data.visitorLast.trim()),phone:data.contact?person(data.contact).phone:data.visitorPhone.trim(),contact:data.contact||null,comment:data.comment.trim(),offer:null,...(action?{action}:{}),...(toCalendar?{calendar:'Ajoutée'}:{})});
  // One entry feeds the whole dossier: the next action becomes a linked task.
  if(action)state.tasks.unshift({id:crypto.randomUUID(),title:action,due:data.date,priority:'Normale',status:'À faire',property:data.property,contact:data.contact,created:item.created});
  message=action?'Visite et prochaine action ajoutées.':'Visite ajoutée.';
 }else if(kind==='note'){state.notes.unshift({...item,title:data.title.trim(),body:data.body.trim()});message='Note ajoutée.';}
 else if(kind==='task'){if(!taskStatuses.includes(data.status)||!priorities.includes(data.priority))return;state.tasks.unshift({...item,title:data.title.trim()});message='Tâche ajoutée.';}
 else if(kind==='contact'){if(!data.firstName?.trim()||!data.lastName?.trim()||!contactTypologies.includes(data.typology))return fail('Indiquez le prénom, le nom et une typologie.');const c={id:'local-'+item.id,firstName:data.firstName.trim(),lastName:data.lastName.trim(),name:(data.firstName.trim()+' '+data.lastName.trim()),typology:data.typology,company:data.company.trim(),job:data.job.trim(),city:data.city.trim(),phone:data.phone.trim(),email:data.email.trim(),properties:[],created:item.created};state.contacts.push(c);message='Contact ajouté à Mon CRM.';}
 else if(kind==='document'){
  if(!documentTypes.includes(data.type))return;
  const file=form.elements.file.files[0];
  const ext=file?.name.split('.').pop()?.toLowerCase();
  const mime={pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',txt:'text/plain'};
  if(!file||!mime[ext]||file.size<1||file.size>10485760||file.type!==mime[ext])return fail('Choisissez un fichier PDF, image ou texte de 10 Mo maximum.');
  if(!window.lilaIdentity?.instanceId||!window.lilaIdentity?.userId)return fail('Espace professionnel requis.');
  const storagePath=`${window.lilaIdentity.instanceId}/${window.lilaIdentity.userId}/${item.id}.${ext}`;
  const {error:uploadError}=await window.lilaSupabase.storage.from('lila-v2-documents').upload(storagePath,file,{contentType:file.type,upsert:false,cacheControl:'0'});
  if(uploadError)return fail('Fichier non enregistré : '+uploadError.message);
  state.documents.unshift({id:item.id,name:data.name.trim(),type:data.type,date:localToday(),storagePath,mimeType:file.type,...(data.property?{property:data.property}:{}),...(data.search?{search:data.search}:{})});
  message='Document privé ajouté.';
 }
 else {if(!data.search||!data.property||searchProposals(data.search).some(m=>m.property===data.property))return fail('Sélectionnez un bien à proposer.');state.proposals.push({id:item.id,search:data.search,property:data.property,status:'À découvrir',comment:data.comment.trim(),proposedOn:localToday()});state.buyerStatuses[data.property]='À découvrir';message='Bien proposé à l’acquéreur.';}
 try{await save();}catch{state=previousState;return fail(kind==='document'?'Fichier transféré, mais fiche non enregistrée. Signalez-le au support avec la date et le nom du fichier.':'Enregistrement impossible. Réessayez.');}$('detail').close();render();notify(message);
}
const input=(name,label,type='text',value='',extra='')=>`<label>${label}<input name="${name}" type="${type}" value="${esc(value)}" ${extra}></label>`;
const select=(name,label,options,extra='')=>`<label>${label}<select name="${name}" ${extra}>${options.map(o=>`<option>${o}</option>`).join('')}</select></label>`;
const checks=(name,options)=>`<div class="checks">${options.map(o=>`<label class="check"><input type="checkbox" name="${name}" value="${o}">${o}</label>`).join('')}</div>`;
let photoUrls=[];
// Professional deposit photos: several images, reorderable, the first one is the main photo. Local object URLs only.
let depositPhotos=[];const maxDepositPhotos=10;
// The field list is kept as is pending the comparison with the original professional form.
function deposit(){return professionalDeposit();}
function conditions(){const f=$('deposit-form');const type=f.elements.type.value;const rental=f.elements.transaction.value==='Location';for(const [name,visible] of Object.entries({house:['Maison','Terrain'].includes(type),apartment:type==='Appartement',sale:!rental,rent:rental})){const group=f.querySelector(`[data-condition="${name}"]`);group.hidden=!visible;group.querySelectorAll('input,select').forEach(el=>el.disabled=!visible);}f.elements.rent.required=rental;}
function renderDepositPhotos(){$('photo-preview').innerHTML=depositPhotos.map((ph,i)=>`<figure class="photo-tile${i?'':' is-main'}"><img src="${ph.url}" alt="Photo ${i+1} sélectionnée : ${esc(ph.name)}"><figcaption>${i?'Photo '+(i+1):`${icon('star')}Photo principale`}</figcaption><div class="photo-tools"><button type="button" data-photo-op="left" data-photo-index="${i}" aria-label="Déplacer la photo ${i+1} vers la gauche" ${i?'':'disabled'}>${icon('left')}</button><button type="button" data-photo-op="main" data-photo-index="${i}" aria-label="Définir la photo ${i+1} comme photo principale" ${i?'':'disabled'}>${icon('star')}</button><button type="button" data-photo-op="right" data-photo-index="${i}" aria-label="Déplacer la photo ${i+1} vers la droite" ${i<depositPhotos.length-1?'':'disabled'}>${icon('right')}</button><button type="button" data-photo-op="remove" data-photo-index="${i}" aria-label="Retirer la photo ${i+1}">${icon('x')}</button></div></figure>`).join('');}
function photoOperation(op,i){const list=depositPhotos;if(!list[i])return;if(op==='remove'){URL.revokeObjectURL(list[i].url);list.splice(i,1);}else if(op==='main')list.unshift(...list.splice(i,1));else{const j=op==='left'?i-1:i+1;if(!list[j])return;[list[i],list[j]]=[list[j],list[i]];}renderDepositPhotos();$('photo-status').textContent=`${list.length} photo(s) · photo principale : ${list[0]?.name||'aucune'}.`;}
function preview(event){event.preventDefault();const data=new FormData(event.target);const rows=[['Projet',data.get('transaction')],['Type',data.get('type')],['Usage',data.get('usage')],['Ville',data.get('city')],['Adresse',data.get('address')],['Surface',data.get('surface')+' m²'],['Pièces / chambres',data.get('rooms')+' / '+data.get('bedrooms')],['Terrain',data.get('land')?data.get('land')+' m²':''],['Étage',data.get('floor')],['Ascenseur',data.get('lift')],['État',data.get('condition')],['Construction',data.get('year')],['Occupation',data.get('occupation')],['Diagnostics',data.get('diagnostics')],['DPE',data.get('dpe')],['Mandat',data.get('mandate')],['Type de location',data.get('rentalType')],['Charges mensuelles',data.get('charges')?money(Number(data.get('charges'))):''],['Propriétaire',[data.get('ownerFirstName'),data.get('owner')].filter(Boolean).join(' ')+' (privé)'],['Téléphone',data.get('ownerPhone')],['E-mail',data.get('email')],['Visites',data.get('availability')],['Contact préféré',data.get('preferred')]];const [main,...others]=depositPhotos;showModal(`<p class="eyebrow">Prévisualisation · non publié</p><h2 id="detail-title">${esc(data.get('title'))}</h2><p class="price">${money(Number(data.get('price')||data.get('rent')))}${data.get('transaction')==='Location'?' / mois':''}</p>${main?`<div class="preview-gallery"><img class="preview-main" src="${main.url}" alt="Photo principale : ${esc(main.name)}">${others.length?`<div class="photo-strip">${others.map((ph,i)=>`<img src="${ph.url}" alt="Photo ${i+2} : ${esc(ph.name)}">`).join('')}</div>`:''}</div>`:''}<dl>${rows.filter(([,v])=>v!==null&&v!=='').map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><p>${esc(data.get('description'))}</p><div class="chips">${data.getAll('features').map(f=>pill(f)).join('')}</div><p class="notice">Cette fiche n’a pas été enregistrée. Les coordonnées du propriétaire restent privées et ne seront jamais affichées dans le Hub.</p>`);}
function bindForm(){const f=$('deposit-form');bfBind(f);$('photos').addEventListener('change',event=>{const files=[...event.target.files];const room=maxDepositPhotos-depositPhotos.length;const accepted=files.filter(f=>['image/jpeg','image/png','image/webp'].includes(f.type)&&f.size<=5*1024*1024).slice(0,Math.max(room,0));depositPhotos.push(...accepted.map(f=>({url:URL.createObjectURL(f),name:f.name,file:f})));event.target.value='';renderDepositPhotos();$('photo-status').textContent=`${depositPhotos.length} photo(s) · photo principale : ${depositPhotos[0]?.name||'aucune'}.`+(files.length!==accepted.length?' Certaines images ont été écartées (format, poids ou limite).':'');});}

function render(){
 if(!window.lilaIdentity)return;
 const requestRoute=location.hash.slice(2).split('/')[0]||'';
 if(window.lilaIdentity.role==='admin'||['propositions','proposition'].includes(requestRoute)||(window.lilaIdentity.role==='particulier'&&/^particulier\/(mes-demandes|demande)(\/|$)/.test(location.hash.slice(2)))){
  window.lilaRequests.render();return;
 }
 if(['administration','demande'].includes(requestRoute)){
  location.replace('#/propositions');return;
 }
 document.body.classList.remove('request-mode');
 $('quick-add').hidden=false;
 $('detail').close();photoUrls.forEach(URL.revokeObjectURL);photoUrls=[];depositPhotos.forEach(ph=>URL.revokeObjectURL(ph.url));depositPhotos=[];document.body.classList.remove('nav-open');$('menu-toggle').setAttribute('aria-expanded','false');$('menu-toggle').setAttribute('aria-label','Ouvrir le menu');$('sidebar-scrim').hidden=true;
 const parts=location.hash.slice(1).replace(/^\/+|\/+$/g,'').split('/');
 let route=parts[0]||'accueil';const id=parts[1];
 // Keep old bookmarks working while exposing a single property dossier.
 if(route==='projet'||route==='projets'){location.replace('#/'+(id?'bien/'+id:'biens'));return;}
 if(route==='reseaux-pros'){location.replace('#/');return;}
 const privateRoute=route==='particulier';
 if(window.lilaIdentity.role==='particulier'&&!privateRoute){location.replace('#/particulier/bienvenue');return;}
 if(window.lilaIdentity.role==='pro'&&privateRoute){location.replace('#/');return;}
 const clientMode=window.lilaIdentity.role==='particulier',restricted=clientMode&&!privateRoute;
 document.body.classList.toggle('private-mode',clientMode);
 document.body.classList.toggle('compact-home',route==='accueil'&&!clientMode);
 // Demo-only switch between the two interfaces; production will route each user to their own space.
 $('mode-switch').innerHTML='';
 document.querySelector('.brand').href=clientMode?'#/particulier/bienvenue':'#/';
 document.querySelector('.sidebar-brand').href=clientMode?'#/particulier/bienvenue':'#/';
 document.querySelector('.sidebar-account strong').textContent=window.lilaIdentity.name||window.lilaIdentity.email||'';
 document.querySelector('.sidebar-account strong').title=window.lilaIdentity.name||window.lilaIdentity.email||'';
 document.querySelector('.sidebar-account small').textContent=window.lilaIdentity.instanceName||'Espace professionnel';
 document.querySelector('.sidebar-account small').title=window.lilaIdentity.instanceName||'Espace professionnel';
 document.querySelector('.account-avatar').textContent=initials(window.lilaIdentity.name||window.lilaIdentity.email);
 $('brand-space').textContent=clientMode?'Particulier':'Pro';
 const current=parts.join('/');
 const proActive=key=>key===route||(key==='crm'&&route==='reseau')||(key==='biens'&&route==='bien'&&mine(property(id)))||(key==='recherches'&&route==='recherche'&&mineSearch(searchFile(id)))||(key==='hub'&&(route==='fiche'||route==='fiche-recherche'||route==='bien'&&!mine(property(id))));
 const navItems=clientMode?privateSections.map(([key,name,ic])=>[key,name,ic,current===key]):[['accueil','Accueil','home',route==='accueil'],['journee','Ma journée','calendar',route==='journee'],...sections.map(([key,name,ic])=>[key,name,ic,proActive(key)])];
 $('navigation').innerHTML=(clientMode?window.lilaDemoPrivateGroups:navGroups).map(([label,keys])=>`<div class="nav-group" aria-label="${esc(label)}"><p class="nav-group-title">${esc(label)}</p>${keys.map(key=>{const [id,name,ic,active]=navItems.find(item=>item[0]===key);return `<a href="#/${id==='accueil'?'':id}" class="${active?'active':''}" title="${esc(name)}" aria-label="${esc(name)}"${active?' aria-current="page"':''}>${icon(ic)}<span>${esc(name)}</span></a>`;}).join('')}</div>`).join('');
 $('place').innerHTML=`<span class="place-icon">${icon('clock')}</span><span class="place-text"><strong id="place-live"></strong></span>`;updatePlaceClock();
 $('tools-bar').innerHTML=clientMode?'':toolsBar();
 let html;
 if(restricted)html=heading('Espace Particulier','Le raccordement sécurisé de cet espace est en cours.');
 else if(route==='particulier')html=!id?sellerDashboard():id==='recherche'?buyerDashboard():id==='confier'?privateDeposit():id==='bienvenue'?privateWelcome():id==='brief'?buyerBrief():id==='location'?privateRental():missing();
 else if(route==='accueil')html=home();
 else if(route==='journee')html=myDay(id);
 else if(route==='hub')html=hub();
 else if(route==='biens')html=myPropertiesView();
 else if(route==='bien')html=mine(property(id))?dossier(property(id))+buyerProPanel(property(id))+synthesisPanel(property(id)):property(id)?.published?commercial(property(id)):missing();
 else if(route==='fiche')html=property(id)?.published?mine(property(id))?dossier(property(id))+buyerProPanel(property(id))+synthesisPanel(property(id)):commercial(property(id)):missing();
 else if(route==='recherches')html=searchesView();
 else if(route==='recherche')html=mineSearch(searchFile(id))?searchDossier(searchFile(id))+bfSearchDetails(searchFile(id)):missing();
 else if(route==='fiche-recherche')html=searchFile(id)&&!mineSearch(searchFile(id))&&authorizedHubSearches().includes(searchFile(id))?publicSearch(searchFile(id)):missing();
 else if(route==='notes')html=!id||mine(property(id))?notes(id):missing();
 else if(route==='taches')html=!id||mine(property(id))?tasks(id):missing();
 else if(route==='crm'||route==='reseau')html=network();
 else if(route==='formations')html=trainingsView(id);
 else if(route==='reseaux-pros')html=networksView();
 else if(route==='contact')html=contact(id||'');
 else if(route==='deposer')html=deposit();else if(route==='deposer-recherche')html=professionalSearch();else html=missing();
 if((route==='fiche'||route==='bien')&&property(id)?.published)html+=bfPropertyPublic(property(id));
 if(route==='bien'&&mine(property(id)))html+=bfPropertyInternal(property(id));
 if(route==='bien'&&mine(property(id)))html+=bfPublicationControls('property',property(id));
 if(route==='recherche'&&mineSearch(searchFile(id)))html+=bfPublicationControls('search',searchFile(id));
 $('view').dataset.route=current;$('view').dataset.screen=restricted?'restricted':route;
 $('view').innerHTML='<p id="save-status" class="hint save-status" role="status" aria-live="polite"></p>'+html;
 for(const section of $('view').querySelectorAll('[data-accordion]'))section.open=openSections.get(current)?.has(section.id)||false;
 if(restricted){document.title='Espace réservé · Li.La';$('view').focus({preventScroll:true});window.scrollTo(0,0);return;}
 if((route==='bien'||route==='fiche')&&mine(property(id)))bindSynthesis(property(id));
 if(route==='recherche'&&mineSearch(searchFile(id)))bindSearchSynthesis(searchFile(id));
 document.title=($('view').querySelector('h1')?.textContent||'Cockpit')+' · Li.La';
 if(route==='hub'&&window.lilaHubReady){['hub-query','hub-type','hub-budget'].forEach(id=>$(id).addEventListener('input',filterHub));filterHub();}
 if(route==='crm'||route==='reseau'){['query','city','typology','job'].forEach(key=>$('network-'+key).addEventListener('input',filterNetwork));filterNetwork();}
 if(route==='deposer')bindForm();
 if(route==='deposer-recherche')bfBind($('search-deposit-form'));
 if(route==='particulier'&&id==='confier')bindPrivateDeposit();
 if(route==='particulier'&&id==='brief')bindBuyerBrief();
 if(route==='particulier'&&id==='location')bindPrivateRental();
 $('view').focus({preventScroll:true});if(route==='hub'&&window.lilaHubReady&&['biens','recherches'].includes(id))$('hub-'+id).scrollIntoView({block:'start'});else window.scrollTo(0,0);
}
async function downloadPrivateDocument(id){
 if(window.lilaDemoDownload){await window.lilaDemoDownload(id);return;}
 const item=state.documents.find(d=>d.id===id&&typeof d.storagePath==='string');
 const identity=window.lilaIdentity;
 if(!item||identity?.role!=='pro'||!item.storagePath.startsWith(`${identity.instanceId}/${identity.userId}/`))return;
 const {data,error}=await window.lilaSupabase.storage.from('lila-v2-documents').download(item.storagePath);
 if(error){notify('Téléchargement impossible : '+error.message);return;}
 const url=URL.createObjectURL(data),anchor=document.createElement('a');
 anchor.href=url;anchor.download=item.name;document.body.append(anchor);anchor.click();anchor.remove();
 setTimeout(()=>URL.revokeObjectURL(url),60000);
}
document.addEventListener('click',event=>{
 const documentButton=event.target.closest('[data-document-download]');
 if(documentButton)downloadPrivateDocument(documentButton.dataset.documentDownload).catch(()=>notify('Téléchargement impossible.'));
 const mode=event.target.closest('[data-view-mode]');if(mode){setViewMode(mode.dataset.viewMode);if(location.hash===mode.getAttribute('href'))render();}
 const v=event.target.closest('[data-visitor]');if(v)visitor(v.dataset.visitor);
 const agentButton=event.target.closest('[data-agent]');if(agentButton)agentPanel(agentButton.dataset.agent);
 const networkAgent=event.target.closest('[data-network-agent]');if(networkAgent)addAgentToNetwork(networkAgent.dataset.networkAgent);
 const add=event.target.closest('[data-add]');if(add)addDialog(add.dataset.add,{property:add.dataset.property,search:add.dataset.search,contact:add.dataset.contact});
 if(event.target.closest('#quick-add'))quickAdd();
 if(event.target.closest('[data-calendar-connect]'))calendarConnectDialog();
 if(event.target.closest('[data-calendar-confirm]'))connectCalendar();
 if(event.target.closest('[data-calendar-disconnect]'))disconnectCalendar();
 const calendarAdd=event.target.closest('[data-calendar-add]');if(calendarAdd)addVisitToCalendar(calendarAdd.dataset.calendarAdd);
 if(event.target.closest('#menu-toggle')){const open=document.body.classList.toggle('nav-open');$('menu-toggle').setAttribute('aria-expanded',String(open));$('menu-toggle').setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');$('sidebar-scrim').hidden=!open;if(open)requestAnimationFrame(()=>$('navigation').querySelector('a')?.focus());}
 if(event.target.closest('#sidebar-scrim')||event.target.closest('#navigation a')){document.body.classList.remove('nav-open');$('menu-toggle').setAttribute('aria-expanded','false');$('menu-toggle').setAttribute('aria-label','Ouvrir le menu');$('sidebar-scrim').hidden=true;}
 if(event.target.closest('#sidebar-collapse')){const collapsed=document.body.classList.toggle('sidebar-collapsed');$('sidebar-collapse').setAttribute('aria-expanded',String(!collapsed));$('sidebar-collapse').setAttribute('aria-label',collapsed?'Développer la navigation':'Réduire la navigation');$('sidebar-collapse').title=collapsed?'Développer la navigation':'Réduire la navigation';}
 if(event.target.closest('[data-cancel]'))$('detail').close();
 if(event.target.closest('[data-tools-config]'))toolsConfig();
 if(event.target.closest('[data-tools-reset]')){state.tools=null;state.docTool='gamma';save();$('detail').close();$('tools-bar').innerHTML=toolsBar();}
 if(event.target.closest('[data-new-search]'))location.hash='#/deposer-recherche';
 const fieldEdit = event.target.closest('[data-field-edit]');
 if (fieldEdit) { editPrivateField(fieldEdit.dataset.fieldEdit, fieldEdit.dataset.id); return; }
 const editProperty = event.target.closest('[data-property-edit]');
 if (editProperty) { editPrivateProperty(editProperty.dataset.propertyEdit); return; }
 const bfConfirmation=event.target.closest('[data-bf-confirm]');if(bfConfirmation)bfConfirm(bfConfirmation.dataset.bfConfirm);
 const publication=event.target.closest('[data-publication-kind]');if(publication)bfTogglePublication(publication.dataset.publicationKind,publication.dataset.publicationId);
 const bfRefresh=event.target.closest('[data-bf-refresh]');if(bfRefresh){const p=property(bfRefresh.dataset.bfRefresh);if(mine(p)&&p.business){p.business.lastUpdated=bfToday();p.business.reviewDue=bfThirtyDays();p.business.publicationState='En attente';p.published=false;p.status='Brouillon';save().then(()=>lilaHydrate(window.lilaIdentity,window.lilaSupabase)).then(()=>{render();notify('Bien actualisé dans votre espace privé.');}).catch(()=>notify('Actualisation impossible.'));render();}}
 const chip=event.target.closest('[data-typology-chip]');if(chip&&$('network-typology')){$('network-typology').value=chip.dataset.typologyChip;filterNetwork();}
 const jump=event.target.closest('[data-jump]');if(jump){const target=$(jump.dataset.jump);if(target?.matches('details'))target.open=true;target?.scrollIntoView({behavior:'smooth',block:'start'});}
 if(event.target.closest('[data-synthesis-scroll]')){const target=$('synthesis-panel');if(target?.matches('details'))target.open=true;target?.scrollIntoView({behavior:'smooth',block:'start'});}
 const thumb=event.target.closest('[data-gallery-src]');if(thumb){const scope=thumb.closest('.gallery-scope');const img=scope?.querySelector('[data-gallery] img');if(img)img.src=thumb.dataset.gallerySrc;scope?.querySelectorAll('[data-gallery-src]').forEach(b=>b.classList.toggle('active',b===thumb));}
 const photoOp=event.target.closest('[data-photo-op]');if(photoOp)photoOperation(photoOp.dataset.photoOp,Number(photoOp.dataset.photoIndex));
 const sellerResponse=event.target.closest('[data-seller-response]');if(sellerResponse){const visit=state.visits.find(v=>v.id===sellerResponse.dataset.visitId&&sellerVisit(v));if(visit&&['Confirmée','Indisponible'].includes(sellerResponse.dataset.sellerResponse)){visit.sellerResponse=sellerResponse.dataset.sellerResponse;save();render();}}
 const buyerAction=event.target.closest('[data-buyer-action]');if(buyerAction&&searchProposals(demoBuyerSearch.searchId).some(m=>m.property===buyerAction.dataset.buyerProperty)&&['Intéressé','Refusé','Visite programmée','Favori'].includes(buyerAction.dataset.buyerAction)){state.buyerStatuses[buyerAction.dataset.buyerProperty]=buyerAction.dataset.buyerAction;save();render();}
 const proBuyerStatus=event.target.closest('[data-pro-buyer-status]');if(proBuyerStatus&&mine(property(proBuyerStatus.dataset.buyerProperty))&&searchProposals(demoBuyerSearch.searchId).some(m=>m.property===proBuyerStatus.dataset.buyerProperty)&&proBuyerStatus.dataset.proBuyerStatus==='Offre en cours'){state.buyerStatuses[proBuyerStatus.dataset.buyerProperty]='Offre en cours';save();render();}
 if(event.target.closest('[data-private-agent]'))privateAgentPanel();
});
document.addEventListener('change',event=>{
 if(event.target.matches('[data-task]')){const task=state.tasks.find(t=>t.id===event.target.dataset.task);if(task){const scrollY=window.scrollY;task.status=event.target.checked?'Terminée':'À faire';save();render();window.scrollTo(0,scrollY);notify(task.status==='Terminée'?'Action terminée.':'Action remise à faire.');}}
 if(event.target.matches('[data-doc-tool]')){state.docTool=event.target.value;save();const t=docTool();document.querySelectorAll('.create-doc').forEach(a=>{a.href=t.url;a.querySelector('small').textContent=t.name;});document.querySelectorAll('[data-doc-tool]').forEach(s=>s.value=t.id);}
});
document.addEventListener('toggle',event=>{const section=event.target;if(!section.matches?.('[data-accordion]'))return;const route=$('view').dataset.route;const ids=openSections.get(route)||new Set();if(section.open)ids.add(section.id);else ids.delete(section.id);openSections.set(route,ids);},true);
$('detail').querySelector('.close').addEventListener('click',()=>$('detail').close());
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.body.classList.contains('nav-open')){document.body.classList.remove('nav-open');$('menu-toggle').setAttribute('aria-expanded','false');$('menu-toggle').setAttribute('aria-label','Ouvrir le menu');$('sidebar-scrim').hidden=true;$('menu-toggle').focus();}});
window.addEventListener('hashchange',render);window.lilaRender=render;render();
function updatePlaceClock(){const target=$('place-live');if(!target)return;const now=new Date();const date=now.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});const time=now.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});target.textContent=`${date.charAt(0).toUpperCase()+date.slice(1)} · ${time}`;$('place').title=`${date} · ${time}`;}
setInterval(updatePlaceClock,30000);
