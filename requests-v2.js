'use strict';
// Request screens inside the existing V2 shell. Standalone export: all decisions use synthetic browser-local fixtures.
window.lilaRequests = (() => {
 let revision = 0;
 let busy = false;
 const status = { new:'Nouvelle', qualified:'Qualifiée', assigned:'En attente de réponse',
   accepted:'Acceptée', refused:'Refusée' };
 const home = { particulier:'#/particulier/bienvenue', admin:'#/administration', pro:'#/propositions' };
 const check = ({data,error}) => { if (error) throw error; return data; };
 const client = () => window.lilaSupabase;
 const identity = () => window.lilaIdentity;
 const route = () => location.hash.slice(2).split('/').filter(Boolean);
 const activeDate = row => { const today=new Date().toISOString().slice(0,10);
  return (!row.access_start||row.access_start<=today)&&(!row.access_end||row.access_end>=today); };
 const notice = (text, error = false) => {
  const el = document.getElementById('save-status');
  if (el) { el.textContent = text; el.classList.toggle('error', error); }
 };
 const card = (row, path) => `<article class="panel request-card"><div class="row"><span class="eyebrow">${window.lilaDemoKind(row)} · ${esc(status[row.status])}${identity().role==='pro'&&row.status==='assigned'&&!row.demoHistory?.at(-1)?.viewed_at?' · Non lue':''}</span></div><h2>${esc(row.contact_name)}</h2><p>${esc(row.property_type)} · ${esc(row.area)} · ${esc(money(row.budget_eur))}</p><small>${esc(new Date(row.created_at).toLocaleDateString('fr-FR'))}</small><div class="actions"><a class="button primary" href="#/${path}/${esc(row.id)}">Ouvrir le dossier</a></div></article>`;
 function nav(parts) {
  if(window.lilaDemoNav){window.lilaDemoNav(identity().role);return;}
  const role = identity().role;
  document.querySelector('.sidebar-brand small').textContent = {particulier:'Espace particulier',admin:'Administration',pro:'Espace professionnel'}[role];
  const links = role === 'particulier'
    ? [['#/particulier/brief','Confier ma recherche'],['#/particulier/mes-demandes','Mes demandes']]
    : role === 'admin' ? [['#/administration','Administration Li.La']]
    : [['#/','Accueil'],['#/propositions','Mes propositions Li.La']];
  document.getElementById('navigation').innerHTML = `<div class="nav-group"><p class="nav-group-title">Li.La</p>${links.map(([href,label]) => `<a href="${href}"${location.hash===href?' class="active" aria-current="page"':''}>${esc(label)}</a>`).join('')}</div>`;
  document.querySelector('.sidebar-account strong').textContent = identity().name || identity().email;
  document.querySelector('.sidebar-account small').textContent = {particulier:'Espace particulier',admin:'Administration',pro:'Espace professionnel'}[role];
  document.querySelector('.account-avatar').textContent = initials(identity().name || identity().email);
  document.querySelector('.sidebar-brand').href = home[role];
  document.querySelector('.brand').href = home[role];
  document.getElementById('brand-space').textContent = role==='pro'?'Pro':role==='admin'?'Admin':'Particulier';
  document.querySelector('.demo-inner>span').textContent = {particulier:'Votre espace particulier Li.La',admin:'Administration Li.La',pro:'Votre espace professionnel Li.La'}[role];
  document.body.classList.toggle('private-mode', role==='particulier');
  document.body.classList.add('request-mode');
  document.body.classList.remove('compact-home','nav-open');
  document.getElementById('sidebar-scrim').hidden = true;
  document.getElementById('menu-toggle').setAttribute('aria-expanded','false');
  document.getElementById('tools-bar').innerHTML = '';
  document.getElementById('quick-add').hidden = true;
  document.getElementById('mode-switch').replaceChildren();
 }
 async function list(role) {
  let query = client().from('lila_v2_requests').select('*').order('created_at',{ascending:false});
  if(role==='particulier')query=query.eq('client_user_id',identity().userId);
  if(role==='pro')query=query.eq('assigned_pro_user_id',identity().userId);
  const rows = check(await query);
  const title = role==='particulier'?'Mes demandes':role==='admin'?'Administration Li.La':'Mes propositions Li.La';
  const path = role==='particulier'?'particulier/demande':role==='admin'?'demande':'proposition';
  if(role==='admin')return window.lilaDemoAdmin(rows);
  return heading(title,role==='admin'?'Qualifier et attribuer les demandes reçues.':'') +
   (rows.length?`<div class="request-grid">${rows.map(row=>card(row,path)).join('')}</div>`:'<p class="panel empty">Aucune demande à afficher.</p>');
 }
 function brief() {
  return heading('Confier ma recherche','Décrivez le bien que vous recherchez.')+
   `<form id="lila-request-form" class="panel editor-form"><h2>Mon projet</h2><div class="form-grid"><label>Secteur recherché<input name="area" maxlength="160" required></label><label>Budget maximum (€)<input name="budget" type="number" min="1" max="1000000000" required></label><label>Type de bien<select name="type"><option>Maison</option><option>Appartement</option><option>Terrain</option><option>Indifférent</option></select></label></div><label>Critères essentiels<textarea name="details" maxlength="1000" rows="3"></textarea></label><h2>Mes coordonnées</h2><div class="form-grid"><label>Nom et prénom<input name="name" maxlength="120" required></label><label>Téléphone<input name="phone" type="tel" maxlength="30"></label></div><p>Votre adresse de connexion sera utilisée : ${esc(identity().email)}.</p><button class="primary" type="submit">Envoyer ma recherche</button></form>`;
 }
 async function detail(id) {
  const row=check(await client().from('lila_v2_requests').select('*').eq('id',id).maybeSingle());
  if(!row)return heading('Dossier introuvable','Ce dossier ne vous est pas accessible.');
  const role=identity().role;
  if(role==='pro'&&row.assigned_pro_user_id!==identity().userId||role==='particulier'&&row.client_user_id!==identity().userId)return heading('Dossier introuvable','Ce dossier ne vous est pas accessible.');
  let controls='';
  let sharing='';
  if(role==='admin'){
   const instances=check(await client().from('instances').select('id,name,status,access_start,access_end').eq('status','active').order('name')).filter(activeDate);
   if(['new','qualified'].includes(row.status))controls+=`<form id="lila-qualify-form" class="editor-form"><label>Instance Li.La<select name="instance" required><option value="">Choisir</option>${instances.map(i=>`<option value="${esc(i.id)}"${i.id===row.instance_id?' selected':''}>${esc(i.name)}</option>`).join('')}</select></label><button class="primary" type="submit">Qualifier la demande</button></form>`;
   if(['qualified','refused'].includes(row.status)){
    const members=check(await client().from('instance_members').select('user_id,role,status,access_start,access_end').eq('instance_id',row.instance_id).eq('status','active').in('role',['owner','member']));
    const ids=members.filter(activeDate).map(m=>m.user_id).filter(id=>row.status!=='refused'||id!==row.assigned_pro_user_id);
    const profiles=ids.length?check(await client().from('profiles').select('id,email,first_name,last_name').in('id',ids)):[];
    controls+=`<form id="lila-assign-form" class="editor-form"><label>Professionnel destinataire<select name="pro" required><option value="">Choisir</option>${profiles.map(p=>`<option value="${esc(p.id)}">${esc([p.first_name,p.last_name].filter(Boolean).join(' ')||p.email)}</option>`).join('')}</select></label><button class="primary" type="submit">Attribuer la demande</button></form>`;
   }
   const history=check(await client().from('lila_v2_request_assignments').select('*').eq('request_id',id).order('attempt_no'));
   controls+=`<section class="request-history"><h2>Historique des affectations</h2><p>Réception de la demande · ${esc(new Date(row.created_at).toLocaleDateString('fr-FR'))}</p>${(row.demoEvents||[]).map(e=>'<p>'+esc(e.text)+' · '+esc(new Date(e.at).toLocaleDateString('fr-FR'))+'</p>').join('')}${history.length?`<ol>${history.map(a=>`<li>Essai ${a.attempt_no} · ${a.pro_user_id==='44444444-4444-4444-8444-444444444444'?'Alex Petit':'Camille Durand'} · ${esc(status[a.status])} · ${esc(new Date(a.assigned_at).toLocaleDateString('fr-FR'))}${a.viewed_at?' · consultée':''}</li>`).join('')}</ol>`:'<p>Aucune attribution.</p>'}</section>`;
  }
  if(role==='pro'&&row.status==='assigned'){
   check(await client().rpc('lila_v2_mark_request_viewed',{p_request_id:id}));
   controls='<div class="actions request-decisions"><button class="primary" data-request-response="accept" type="button">Accepter</button><button data-request-response="refuse" type="button">Refuser</button></div>';
  }
  if(row.status==='accepted'&&['pro','particulier'].includes(role)){
   const shares=check(await client().from('lila_v2_document_shares')
     .select('id,document_record_id,document_name,shared_at,revoked_at').eq('request_id',id).order('shared_at',{ascending:false}));
   if(role==='pro'){
    const records=check(await client().from('lila_v2_records').select('id,data').eq('kind','document')
      .eq('owner_id',identity().userId).eq('instance_id',row.instance_id));
    const available=records.filter(record=>record.data?.storagePath&&!shares.some(share=>!share.revoked_at&&share.document_record_id===record.id));
    sharing=`<section class="request-history"><h2>Documents partagés avec le particulier</h2><button type="button" data-add="document">Déposer un fichier privé</button>`+
      (available.length?`<form id="lila-share-form" class="editor-form"><label>Document privé<select name="document" required><option value="">Choisir</option>${available.map(record=>`<option value="${esc(record.id)}">${esc(record.data.name||'Document')}</option>`).join('')}</select></label><button class="primary" type="submit">Partager ce document</button></form>`:'<p>Aucun autre document privé disponible.</p>')+
      (shares.length?`<ol>${shares.map(share=>`<li>${esc(share.document_name)} · ${esc(new Date(share.shared_at).toLocaleDateString('fr-FR'))}${share.revoked_at?' · accès retiré':` <button type="button" class="button small" data-revoke-share="${esc(share.id)}">Retirer l’accès</button>`}</li>`).join('')}</ol>`:'<p>Aucun partage.</p>')+'</section>';
   }else{
    sharing=`<section class="request-history"><h2>Documents reçus</h2>${shares.length?`<ul>${shares.map(share=>`<li>${esc(share.document_name)} <button type="button" class="button small" data-download-share="${esc(share.id)}">Télécharger</button></li>`).join('')}</ul>`:'<p>Aucun document partagé pour le moment.</p>'}</section>`;
   }
  }
  const back=role==='particulier'?'particulier/mes-demandes':role==='admin'?'administration':'propositions';
  return `<div class="dossier-back"><a href="#/${back}">← Retour</a></div><section class="panel request-detail"><p class="eyebrow">Demande ${window.lilaDemoKind(row)} · ${esc(status[row.status])}</p><h1>${esc(row.contact_name)}</h1><div class="request-detail-grid"><section><h2>Projet</h2><dl><dt>Secteur</dt><dd>${esc(row.area)}</dd><dt>Budget</dt><dd>${esc(money(row.budget_eur))}</dd><dt>Type</dt><dd>${esc(row.property_type)}</dd><dt>Critères</dt><dd>${esc(row.details)}</dd></dl></section><section><h2>Coordonnées</h2><dl><dt>E-mail</dt><dd>${esc(row.contact_email)}</dd><dt>Téléphone</dt><dd>${esc(row.contact_phone||'Non renseigné')}</dd></dl></section></div>${row.demoDetails?`<section><h2>Détails de la demande</h2><dl>${row.demoDetails.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></section>`:''}${controls}${sharing}</section>`;
 }
 async function render() {
  if(!identity()||!client())return;
  const role=identity().role,parts=route(),root=parts[0]||'';
  const allowed=role==='particulier'?['particulier']:role==='admin'?['administration','demande']:['propositions','proposition'];
  if(!allowed.includes(root)){location.replace(home[role]);return;}
  const token=++revision;
  nav(parts);
  const view=document.getElementById('view');
  view.innerHTML='<p id="save-status" role="status" aria-live="polite"></p><p>Chargement…</p>';
  try{
   let html;
   if(role==='particulier')html=parts[1]==='brief'?brief():parts[1]==='mes-demandes'?await list(role):parts[1]==='demande'&&parts[2]?await detail(parts[2]):heading('Page introuvable','');
   else if(role==='admin')html=root==='administration'?await list(role):parts[1]?await detail(parts[1]):heading('Page introuvable','');
   else html=root==='propositions'?await list(role):parts[1]?await detail(parts[1]):heading('Page introuvable','');
   if(token!==revision)return;
   view.innerHTML='<p id="save-status" role="status" aria-live="polite"></p>'+html;
   document.title=(view.querySelector('h1')?.textContent||'Li.La')+' · Li.La';
  }catch(error){if(token===revision){view.innerHTML='<p id="save-status" role="alert"></p>';notice(error.message||'Chargement impossible.',true);}}
 }
 async function action(fn){if(busy)return;busy=true;try{await fn();await render();}catch(error){notice(error.message||'Opération impossible.',true);}finally{busy=false;}}
 document.addEventListener('submit',event=>{
  const form=event.target;
  if(!['live-request-form-unused','lila-qualify-form','lila-assign-form','lila-share-form'].includes(form.id))return;
  event.preventDefault();const id=route().at(-1);
  if(form.id==='live-request-form-unused')action(async()=>{const data=Object.fromEntries(new FormData(form));const newId=check(await client().rpc('lila_v2_create_request',{p_contact_name:data.name,p_contact_phone:data.phone||'',p_area:data.area,p_budget_eur:Number(data.budget),p_property_type:data.type,p_details:data.details||''}));location.hash='#/particulier/demande/'+newId;});
  if(form.id==='lila-qualify-form')action(()=>client().rpc('lila_v2_qualify_request',{p_request_id:id,p_instance_id:new FormData(form).get('instance')}).then(check));
  if(form.id==='lila-assign-form')action(()=>client().rpc('lila_v2_assign_request',{p_request_id:id,p_pro_user_id:new FormData(form).get('pro')}).then(check));
  if(form.id==='lila-share-form')action(()=>client().rpc('lila_v2_share_document',{p_request_id:id,p_document_record_id:new FormData(form).get('document')}).then(check));
 });
 document.addEventListener('click',event=>{
  const target=event.target.closest('[data-request-response]');
  if(target){const id=route().at(-1);action(()=>client().rpc('lila_v2_respond_request',{p_request_id:id,p_accept:target.dataset.requestResponse==='accept'}).then(check));return;}
  const revoke=event.target.closest('[data-revoke-share]');
  if(revoke){action(()=>client().rpc('lila_v2_revoke_document_share',{p_share_id:revoke.dataset.revokeShare}).then(check));return;}
  const download=event.target.closest('[data-download-share]');
  if(download)downloadSharedDocument(download.dataset.downloadShare).catch(error=>notice(error.message||'Téléchargement impossible.',true));
 });
 async function downloadSharedDocument(shareId){
  if(identity()?.role!=='particulier')throw new Error('Accès réservé au destinataire.');
  const share=check(await client().from('lila_v2_document_shares').select('document_name,storage_path')
    .eq('id',shareId).eq('request_id',route().at(-1)).is('revoked_at',null).maybeSingle());
  if(!share)throw new Error('Ce document n’est plus partagé.');
  const file=check(await client().storage.from('lila-v2-documents').download(share.storage_path));
  const url=URL.createObjectURL(file),anchor=document.createElement('a');
  anchor.href=url;anchor.download=share.document_name;document.body.append(anchor);anchor.click();anchor.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
 }
 return {render};
})();
