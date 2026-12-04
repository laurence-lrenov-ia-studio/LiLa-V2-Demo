'use strict';
// Presentation-only fixtures. No authentication, database or network connection.
const params=new URLSearchParams(location.search);
const role=['pro','pro2','particulier','admin'].includes(params.get('role'))?params.get('role'):'pro';
const demoKey='lila-demo-business-v1';
let stored;try{stored=JSON.parse(localStorage.getItem(demoKey)||'null')}catch{}
if(params.get('reset')==='1'){localStorage.removeItem(demoKey);stored=null}
if(params.get('reset')==='1')sessionStorage.removeItem('linda-request');
const requestId='55555555-5555-4555-8555-555555555555',instanceId='22222222-2222-4222-8222-222222222222',proId='33333333-3333-4333-8333-333333333333',pro2Id='44444444-4444-4444-8444-444444444444';
const activeProId=role==='pro2'?pro2Id:proId;
const initialRequest={id:requestId,status:'qualified',client_user_id:'11111111-1111-4111-8111-111111111111',contact_name:'Léa Martin',contact_email:'lea@example.invalid',contact_phone:'0600000001',area:'Pessac et Bordeaux',budget_eur:450000,property_type:'Maison',details:'Trois chambres, un jardin et un espace de travail.',created_at:'2026-12-01T10:00:00Z',instance_id:instanceId,assigned_pro_user_id:null};
let requests=stored?.requests||[initialRequest,{...initialRequest,id:'66666666-6666-4666-8666-666666666666',kind:'vente',status:'new',contact_name:'Vendeur fictif',details:'Maison fictive à Bordeaux'},{...initialRequest,id:'77777777-7777-4777-8777-777777777777',kind:'location',status:'new',contact_name:'Bailleur fictif',details:'Gestion du bien du bailleur exclusivement'}];
let request=requests.find(r=>r.id===requestId)||initialRequest;
function persist(){sessionStorage.setItem('linda-request',JSON.stringify(request));localStorage.setItem(demoKey,JSON.stringify({requests,state,properties:demoProperties,searches:demoSearches}))}
const client={
 storage:{from(){return {async upload(path,file){await storeDemoDocument(path,file);return {data:{path},error:null}},async download(){return {data:new Blob(['Document de démonstration fictif.'],{type:'text/plain'}),error:null}}}}},
 from(table){
  let one=false;const filters=[];const query={
   select(){return query},eq(k,v){filters.push(row=>row[k]===v);return query},is(){return query},in(k,values){filters.push(row=>values.includes(row[k]));return query},order(){return query},range(){return query},
   maybeSingle(){one=true;return query},single(){one=true;return query},update(){return query},insert(){return query},
   then(resolve){let data=[];
    if(table==='lila_v2_requests')data=one?request:requests;
    if(table==='instances')data=[{id:instanceId,name:'Agence Démonstration',status:'active'}];
    if(table==='instance_members')data=[{user_id:proId,role:'owner',status:'active'},{user_id:pro2Id,role:'member',status:'active'}];
    if(table==='profiles')data=[{id:proId,first_name:'Camille',last_name:'Durand',email:'camille@example.invalid'},{id:pro2Id,first_name:'Alex',last_name:'Petit',email:'alex@example.invalid'}];
    if(table==='lila_v2_request_assignments')data=requests.flatMap(r=>(r.demoHistory||[]).map(a=>({...a,request_id:r.id}))).filter(row=>filters.every(f=>f(row)));
    if(table==='lila_v2_requests'){const rows=requests.filter(row=>filters.every(f=>f(row)));data=one?(rows[0]||null):rows}
    if(table==='profiles')data=data.filter(row=>filters.every(f=>f(row)));
    return Promise.resolve({data,error:null}).then(resolve)
   }
  };return query;
 },
 async rpc(name,args){
  if(args?.p_request_id){request=requests.find(r=>r.id===args.p_request_id);if(!request)return {data:null,error:{message:'Dossier introuvable'}};}
  if(name==='lila_v2_mark_request_viewed'){if(role!=='pro'&&role!=='pro2'||request.assigned_pro_user_id!==activeProId)return {data:null,error:{message:'Accès réservé au destinataire'}};if(request.demoHistory?.length)request.demoHistory.at(-1).viewed_at=new Date().toISOString();persist();return {data:request.id,error:null}};
  const denied=()=>({data:null,error:{message:'Action indisponible pour ce rôle de démonstration.'}});
  if(/qualify|assign/.test(name)&&role!=='admin')return denied();
  if(name==='lila_v2_create_request'&&role!=='particulier')return denied();
  if(name==='lila_v2_respond_request'&&(!['pro','pro2'].includes(role)||request.assigned_pro_user_id!==activeProId||request.status!=='assigned'))return denied();
  if(name==='lila_v2_create_request'){request={...initialRequest,...{status:'new',area:args.p_area,budget_eur:args.p_budget_eur,contact_name:args.p_contact_name,details:args.p_details}};requests=requests.filter(r=>r.id!==requestId);requests.unshift(request);persist();return {data:requestId,error:null}}
  if(name==='lila_v2_qualify_request'){if(!['new','qualified'].includes(request.status))return denied();request.status='qualified';request.instance_id=args.p_instance_id;request.demoEvents=[...(request.demoEvents||[]),{at:new Date().toISOString(),text:'Qualification par Administration'}]}
  if(name==='lila_v2_assign_request'){if(!['qualified','refused'].includes(request.status))return denied();const target=args.p_pro_user_id;if(![proId,pro2Id].includes(target)||target===request.assigned_pro_user_id)return denied();request.status='assigned';request.assigned_pro_user_id=target;request.demoHistory=[...(request.demoHistory||[]),{pro_user_id:target,attempt_no:(request.demoHistory||[]).length+1,status:'assigned',assigned_at:new Date().toISOString()}]}
  if(name==='lila_v2_respond_request'){request.status=args.p_accept?'accepted':'refused';if(request.demoHistory?.length)request.demoHistory.at(-1).status=request.status}
  persist();return {data:request.id,error:null}
 }
};
window.lilaIdentity={role:role==='pro2'?'pro':role,userId:['pro','pro2'].includes(role)?activeProId:initialRequest.client_user_id,email:role+'@example.invalid',name:role==='pro'?'Camille Durand':role==='pro2'?'Alex Petit':role==='admin'?'Administration Li.La':'Léa Martin',firstName:role==='pro'?'Camille':role==='pro2'?'Alex':role==='admin'?'Administration':'Léa',instanceId,instanceName:'Agence Démonstration',company:'Agence Démonstration',entryProfile:'lila_only'};
window.lilaSupabase=client;window.lilaHubReady=true;
window.lilaRecordContext={identity:window.lilaIdentity,client};
document.body.classList.add('auth-ready','linda-demo');
document.getElementById('auth-view').hidden=true;
document.getElementById('sign-out').hidden=true;
document.querySelector('.demo-inner > span').textContent='Démo privée · données fictives';
const chooser=document.createElement('select');chooser.id='demo-role';chooser.setAttribute('aria-label','Rôle de démonstration');
for(const [value,label] of [['pro','Espace professionnel — Camille'],['pro2','Espace professionnel — Alex'],['particulier','Espace particulier'],['admin','Administration Li.La']])chooser.add(new Option(label,value,false,value===role));
chooser.onchange=()=>{location.href=location.pathname+'?role='+chooser.value+'#/'+({pro:'',pro2:'',particulier:'particulier/bienvenue',admin:'administration'})[chooser.value]};
document.querySelector('.demo-inner').append(chooser);
const notice=document.createElement('small');notice.className='demo-fiction';notice.textContent='Démo • données et échanges fictifs';
const reset=document.createElement('button');reset.type='button';reset.className='demo-reset';reset.textContent='Recommencer';reset.onclick=()=>{sessionStorage.removeItem('linda-request');localStorage.removeItem(demoKey);location.href=location.pathname+'?role=pro'};
document.querySelector('.demo-inner').append(notice,reset);
// Keep this synthetic export self-contained even when a resource shortcut is tapped.
function demoExternalNotice(){notice.textContent='Démo fictive : aucun outil externe connecté.';return null}
document.addEventListener('click',event=>{const a=event.target.closest('a[href]');if(a&&(/^(mailto:|tel:)/.test(a.href)||(/^https?:/.test(a.href)&&new URL(a.href).origin!==location.origin))){event.preventDefault();event.stopImmediatePropagation();demoExternalNotice()}},true);
window.open=demoExternalNotice;
// Reuse the existing application's state, forms, property dossiers and navigation.
window.lilaDemoPrivateGroups=[['Mon suivi',['particulier/bienvenue','particulier','particulier/recherche','particulier/mes-demandes']],['Mon projet',['particulier/confier','particulier/brief','particulier/location']]];
window.lilaDemoKind=row=>({vente:'Vente',location:'Gestion locative',recherche:'Recherche'})[row.kind]||'Recherche';
if(stored?.state){state={...initialState(),...stored.state};demoProperties.splice(0,demoProperties.length,...stored.properties);demoSearches.splice(0,demoSearches.length,...stored.searches)}
state.requests=state.requests||[];
for(const v of state.visits){v.sharedWithSeller=true;v.sharedWithBuyer=true;}
window.lilaDemoSave=async()=>{persist();storageAvailable=true;};
window.lilaDemoRecordRequest=(event,kind,statusId)=>{
 event.preventDefault();if(role!=='particulier')return;
 const data=Object.fromEntries([...new FormData(event.target)].filter(([,v])=>typeof v==='string'));
 const row={...initialRequest,id:crypto.randomUUID(),kind,status:'new',assigned_pro_user_id:null,instance_id:null,contact_name:data.name,contact_email:data.email,contact_phone:data.phone||'',area:data.area||data.city,budget_eur:Number(data.price||data.budget),property_type:data.type,details:data.description||data.required||data.details||'',created_at:new Date().toISOString(),demoDetails:Object.entries(data).filter(([,v])=>v).map(([k,v])=>[({"type":"Type de bien","city":"Ville","area":"Secteur","surface":"Surface (m²)","rooms":"Pièces","price":"Prix souhaité","saleDuration":"Commercialisation","agencyMandate":"Mandat en agence","description":"Description","name":"Nom et prénom","email":"E-mail","phone":"Téléphone","budget":"Budget / loyer souhaité","bedrooms":"Chambres minimum","outdoor":"Extérieur","delay":"Délai","required":"Critères indispensables","wished":"Critères souhaités","rentalProject":"Projet du bailleur","availability":"Disponibilité"})[k]||k,v]),demoHistory:[]};
 requests=requests.filter(r=>r.id!==row.id);requests.unshift(row);request=row;persist();location.hash='#/particulier/demande/'+row.id;
};
window.lilaDemoNav=role=>{
 const privateRole=role==='particulier',admin=role==='admin';
 const entries=privateRole?privateSections:admin?[['administration','Tableau de bord','home'],['administration/nouvelles','Nouvelles demandes','mail'],['administration/qualifiees','Qualifiées','note'],['administration/attribuees','Attribuées','users'],['administration/acceptees','Acceptées','task'],['administration/refusees','Refusées à réattribuer','clock']]:[['accueil','Accueil','home'],['journee','Ma journée','calendar'],...sections];
 const groups=privateRole?window.lilaDemoPrivateGroups:admin?[['Administration centrale',entries.map(e=>e[0])]]:navGroups;
 document.getElementById('navigation').innerHTML=groups.map(([label,keys])=>`<div class="nav-group" aria-label="${esc(label)}"><p class="nav-group-title">${esc(label)}</p>${keys.map(key=>{const [id,name,ic]=entries.find(e=>e[0]===key);const href='#/'+(id==='accueil'?'':id);return `<a href="${href}" title="${esc(name)}" aria-label="${esc(name)}"${location.hash===href?' class="active" aria-current="page"':''}>${icon(ic)}<span>${esc(name)}</span></a>`}).join('')}</div>`).join('');
 const home=privateRole?'#/particulier/bienvenue':admin?'#/administration':'#/';
 document.querySelector('.brand').href=home;document.querySelector('.sidebar-brand').href=home;
 document.querySelector('.sidebar-brand small').textContent=privateRole?'Espace particulier':admin?'Administration':'Espace professionnel';
 document.querySelector('.sidebar-account strong').textContent=window.lilaIdentity.name;
 document.querySelector('.sidebar-account small').textContent=privateRole?'Espace particulier':admin?'Administration centrale':'Agence Démonstration';
 document.querySelector('.account-avatar').textContent=initials(window.lilaIdentity.name);
 document.getElementById('brand-space').textContent=privateRole?'Particulier':admin?'Admin':'Pro';
 document.body.classList.toggle('private-mode',privateRole);document.body.classList.add('request-mode');document.body.classList.remove('compact-home','nav-open');
 document.getElementById('sidebar-scrim').hidden=true;document.getElementById('menu-toggle').setAttribute('aria-expanded','false');
 document.getElementById('quick-add').hidden=true;document.getElementById('tools-bar').innerHTML='';
};
window.lilaDemoAdmin=rows=>{
 const status={new:'Nouvelles',qualified:'Qualifiées',assigned:'Attribuées',accepted:'Acceptées',refused:'Refusées'};
 const filter=location.hash.split('/')[2];const keys={nouvelles:'new',qualifiees:'qualified',attribuees:'assigned',acceptees:'accepted',refusees:'refused'};
 const visible=keys[filter]?rows.filter(r=>r.status===keys[filter]):rows;
 return heading('Administration Li.La','Administration centrale : qualifier, attribuer et suivre chaque demande fictive.')+`<section class="stat-strip admin-indicators">${Object.entries(status).map(([key,label])=>`<div><strong>${rows.filter(r=>r.status===key).length}</strong><small>${label}</small></div>`).join('')}</section><section class="below"><h2>Demandes entrantes · Vente, Recherche et Gestion locative</h2><div class="request-grid">${visible.map(row=>`<article class="panel request-card"><p class="eyebrow">${window.lilaDemoKind(row)} · ${status[row.status]}</p><h2>${esc(row.contact_name)}</h2><p>${esc(row.property_type)} · ${esc(row.area)}</p><p>${esc(row.details)}</p><a class="button primary" href="#/demande/${row.id}">Ouvrir le dossier</a></article>`).join('')||'<p class="panel empty">Aucune demande dans cet état.</p>'}</div></section>`;
};
// A clean URL always selects the correct role home. Cross-role routes are refused by the existing router.
if(!location.hash||location.hash==='#/')location.hash=role==='particulier'?'#/particulier/bienvenue':role==='admin'?'#/administration':'#/';

// Restored from the existing demo's f7671ff property-status interaction, using the shared local save.
const propertyStatuses=['Publié','Sous offre','Vendu','Retiré'];
function editPropertyStatus(id){const p=property(id);if(role!=='pro'||!mine(p))return;showModal(`<p class="eyebrow">Dossier vendeur · simulation locale</p><h2 id="detail-title">Modifier le statut</h2><form id="property-status-form" data-property-id="${esc(p.id)}" class="editor-form"><label>Statut du bien<select name="status" required>${propertyStatuses.includes(p.status)?'':`<option value="" selected disabled>${esc(p.status)} · statut actuel</option>`}${propertyStatuses.map(status=>`<option value="${esc(status)}" ${status===p.status?'selected':''}>${esc(status)}</option>`).join('')}</select></label><p class="hint">Un bien vendu ou retiré quitte le Hub. Son dossier et tout son historique restent accessibles dans « Mes biens ».</p><div class="actions"><button type="submit" class="primary">Enregistrer le statut</button><button type="button" data-cancel>Annuler</button></div></form>`);$('property-status-form').addEventListener('submit',event=>{event.preventDefault();const status=event.target.elements.status.value;if(!propertyStatuses.includes(status))return;state.statusChanges=state.statusChanges||[];state.statusChanges.unshift({property:p.id,from:p.status,to:status,created:new Date().toISOString()});p.status=status;save();$('detail').close();render();notify('Statut enregistré localement.');});}
state.contactEdits=state.contactEdits||{};
window.lilaDemoDownload=async id=>{const d=state.documents.find(d=>d.id===id);if(!d||role==='admin'||role==='particulier'&&!d.shared)return;const file=await readDemoDocument(d.storagePath)||new Blob(['Document de démonstration fictif.'],{type:'text/plain'});const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=d.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)};
document.addEventListener('click',event=>{if(event.target.closest('[data-crm-template]'))downloadCrmTemplate();if(event.target.closest('[data-crm-import-confirm]'))confirmCrmImport();const status=event.target.closest('[data-edit-property-status]');if(status)editPropertyStatus(status.dataset.editPropertyStatus)});
document.addEventListener('change',event=>{if(event.target.id==='crm-import-file'){openCrmImportFile(event.target.files[0]);event.target.value='';}if(event.target.matches('[data-crm-map]')&&crmImportDraft){crmImportDraft.map[event.target.dataset.crmMap]=event.target.value;showCrmImportPreview();}});

const clientDemoTargets={buyer:{route:'particulier/recherche',returnRoute:'recherche/lea-martin',label:'Léa Martin',space:'espace acquéreur'},seller:{route:'particulier',returnRoute:'bien/pessac',label:person('owner-'+sellerPropertyId)?.name||'le vendeur',space:'espace vendeur'}};
function clientSharePanel(kind){const client=clientDemoTargets[kind];return `<section class="panel client-share"><div><p class="eyebrow">Suivi client · simulation</p><h2>Partager le suivi avec ${esc(client.label)}</h2><p>Découvrez le parcours dans ce navigateur. Aucune invitation réelle n’est envoyée.</p></div><div class="actions"><button type="button" class="primary" data-client-invite="${kind}">Inviter mon client</button><button type="button" data-client-preview="${kind}">Prévisualiser son espace</button></div></section>`;}
function clientInvite(kind){const client=clientDemoTargets[kind];if(!client)return;showModal(`<p class="eyebrow">Invitation personnelle · simulation</p><h2 id="detail-title">Invitation pour ${esc(client.label)}</h2><p>Bonjour ${esc(client.label)}, votre agent vous invite à suivre votre projet dans votre ${esc(client.space)} Li.La.</p><p class="notice">Démonstration dans ce navigateur : aucun e-mail n’est envoyé, aucun compte n’est créé et ce lien ne fournit pas d’accès sécurisé.</p><div class="actions"><button type="button" class="primary" data-client-preview="${kind}">Ouvrir son espace</button><button type="button" data-cancel>Fermer</button></div>`);}

function clientPreview(kind){const target=clientDemoTargets[kind];if(target)location.href=location.pathname+'?role=particulier#/'+target.route;}
document.addEventListener('click',event=>{const invite=event.target.closest('[data-client-invite]');if(invite)clientInvite(invite.dataset.clientInvite);const preview=event.target.closest('[data-client-preview]');if(preview)clientPreview(preview.dataset.clientPreview)});

window.lilaRender();
