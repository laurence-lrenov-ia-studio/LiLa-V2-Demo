'use strict';
// Presentation-only fixtures. No authentication, database or network connection.
const params=new URLSearchParams(location.search);
const role=params.get('role')||'pro';
if(params.get('reset')==='1')sessionStorage.removeItem('linda-request');
const requestId='55555555-5555-4555-8555-555555555555',instanceId='22222222-2222-4222-8222-222222222222',proId='33333333-3333-4333-8333-333333333333',pro2Id='44444444-4444-4444-8444-444444444444';
const activeProId=role==='pro2'?pro2Id:proId;
const initialRequest={id:requestId,status:'qualified',client_user_id:'11111111-1111-4111-8111-111111111111',contact_name:'Léa Martin',contact_email:'lea@example.invalid',contact_phone:'0600000001',area:'Pessac et Bordeaux',budget_eur:450000,property_type:'Maison',details:'Trois chambres, un jardin et un espace de travail.',created_at:'2026-12-01T10:00:00Z',instance_id:instanceId,assigned_pro_user_id:null};
let request=JSON.parse(sessionStorage.getItem('linda-request')||'null')||initialRequest;
function persist(){sessionStorage.setItem('linda-request',JSON.stringify(request))}
const client={
 storage:{from(){return {async download(){return {data:new Blob(['Document de démonstration fictif.'],{type:'text/plain'}),error:null}}}}},
 from(table){
  let one=false;const filters=[];const query={
   select(){return query},eq(k,v){filters.push(row=>row[k]===v);return query},is(){return query},in(k,values){filters.push(row=>values.includes(row[k]));return query},order(){return query},range(){return query},
   maybeSingle(){one=true;return query},single(){one=true;return query},update(){return query},insert(){return query},
   then(resolve){let data=[];
    if(table==='lila_v2_requests')data=one?request:[request];
    if(table==='instances')data=[{id:instanceId,name:'Agence Démonstration',status:'active'}];
    if(table==='instance_members')data=[{user_id:proId,role:'owner',status:'active'},{user_id:pro2Id,role:'member',status:'active'}];
    if(table==='profiles')data=[{id:proId,first_name:'Camille',last_name:'Durand',email:'camille@example.invalid'},{id:pro2Id,first_name:'Alex',last_name:'Petit',email:'alex@example.invalid'}];
    if(table==='lila_v2_request_assignments')data=request.demoHistory||[];
    if(table==='lila_v2_requests'){const rows=[request].filter(row=>filters.every(f=>f(row)));data=one?(rows[0]||null):rows}
    if(table==='profiles')data=data.filter(row=>filters.every(f=>f(row)));
    return Promise.resolve({data,error:null}).then(resolve)
   }
  };return query;
 },
 async rpc(name,args){
  const denied=()=>({data:null,error:{message:'Action indisponible pour ce rôle de démonstration.'}});
  if(/qualify|assign/.test(name)&&role!=='admin')return denied();
  if(name==='lila_v2_create_request'&&role!=='particulier')return denied();
  if(name==='lila_v2_respond_request'&&(!['pro','pro2'].includes(role)||request.assigned_pro_user_id!==activeProId||request.status!=='assigned'))return denied();
  if(name==='lila_v2_create_request'){request={...initialRequest,...{status:'new',area:args.p_area,budget_eur:args.p_budget_eur,contact_name:args.p_contact_name,details:args.p_details}};persist();return {data:requestId,error:null}}
  if(name==='lila_v2_qualify_request')request.status='qualified';
  if(name==='lila_v2_assign_request'){if(!['qualified','refused'].includes(request.status))return denied();const target=args.p_pro_user_id;if(![proId,pro2Id].includes(target)||target===request.assigned_pro_user_id)return denied();request.status='assigned';request.assigned_pro_user_id=target;request.demoHistory=[...(request.demoHistory||[]),{attempt_no:(request.demoHistory||[]).length+1,status:'assigned',assigned_at:'2026-12-04T10:00:00Z'}]}
  if(name==='lila_v2_respond_request'){request.status=args.p_accept?'accepted':'refused';if(request.demoHistory?.length)request.demoHistory.at(-1).status=request.status}
  persist();return {data:requestId,error:null}
 }
};
window.lilaIdentity={role:role==='pro2'?'pro':role,userId:['pro','pro2'].includes(role)?activeProId:initialRequest.client_user_id,email:role+'@example.invalid',name:role==='pro'?'Camille Durand':'Léa Martin',firstName:role==='pro'?'Camille':'Léa',instanceId,instanceName:'Agence Démonstration',company:'Agence Démonstration',entryProfile:'lila_only'};
window.lilaSupabase=client;window.lilaHubReady=true;
window.lilaRecordContext={identity:window.lilaIdentity,client};
document.body.classList.add('auth-ready','linda-demo');
document.getElementById('auth-view').hidden=true;
document.getElementById('sign-out').hidden=true;
document.querySelector('.demo-inner > span').textContent='Démo privée · données fictives';
const chooser=document.createElement('select');chooser.id='demo-role';chooser.setAttribute('aria-label','Rôle de démonstration');
for(const [value,label] of [['pro','Pro'],['pro2','Pro 2 (Alex)'],['particulier','Particulier'],['admin','Administration']])chooser.add(new Option(label,value,false,value===role));
chooser.onchange=()=>{location.href=location.pathname+'?role='+chooser.value+'#/'+({pro:'',pro2:'',particulier:'particulier/brief',admin:'administration'})[chooser.value]};
document.querySelector('.demo-inner').append(chooser);
const notice=document.createElement('small');notice.className='demo-fiction';notice.textContent='Démo • données et échanges fictifs';
const reset=document.createElement('button');reset.type='button';reset.className='demo-reset';reset.textContent='Recommencer';reset.onclick=()=>{sessionStorage.removeItem('linda-request');location.href=location.pathname+'?role=pro'};
document.querySelector('.demo-inner').append(notice,reset);
// Keep this synthetic export self-contained even when a resource shortcut is tapped.
function demoExternalNotice(){notice.textContent='Démo fictive : aucun outil externe connecté.';return null}
document.addEventListener('click',event=>{const a=event.target.closest('a[href]');if(a&&(/^(mailto:|tel:)/.test(a.href)||(/^https?:/.test(a.href)&&new URL(a.href).origin!==location.origin))){event.preventDefault();event.stopImmediatePropagation();demoExternalNotice()}},true);
window.open=demoExternalNotice;
window.lilaRender();
