'use strict';
const currentAgentId='current';
const demoAgents=[{id:'current',name:'Camille Durand',firstName:'Camille',lastName:'Durand',agency:'Agence Démonstration',phone:'0600000000',email:'camille@example.invalid',sector:'Bordeaux',city:'Bordeaux'}];
const demoProperties=[
 {id:'pessac',agentId:'current',title:'Maison lumineuse avec jardin',type:'Maison',city:'Pessac',price:425000,surface:112,rooms:5,bedrooms:3,land:420,status:'Publié',published:true,mandate:'Exclusif',mandateEnd:'2027-06-30',dpe:'C',description:'Un séjour ouvert sur le jardin, trois chambres et un espace de travail.',features:['Jardin','Terrasse'],color:'sage',photos:['assets/maison-pessac.webp']},
 {id:'bordeaux',agentId:'current',title:'Appartement au cœur de Bordeaux',type:'Appartement',city:'Bordeaux',price:298000,surface:68,rooms:3,bedrooms:2,status:'Brouillon',published:false,mandate:'Simple',dpe:'D',description:'Un appartement traversant proche des commerces.',features:['Balcon'],color:'sand',photos:['assets/annonce-bordeaux.png']}];
const demoSearches=[{id:'lea-martin',agentId:'current',title:'La recherche de Léa Martin',contact:'lea',contacts:['lea'],type:'Maison',areas:['Pessac','Bordeaux'],budget:450000,bedrooms:3,outdoor:'Jardin',status:'Recherche active',opened:'2026-12-01',diffusionAuthorized:false}];
const demoContacts=[{id:'lea',name:'Léa Martin',firstName:'Léa',lastName:'Martin',typology:'Acquéreur',phone:'0600000001',email:'lea@example.invalid',city:'Bordeaux',properties:['pessac']}];
const demoVisitors=[{id:'lea',property:'pessac',name:'Léa Martin',status:'Intéressé',note:'La luminosité et le jardin correspondent au projet. Prévoir une seconde visite.',action:'Proposer une contre-visite',offer:null}];
const demoDocuments=[{id:'doc-demo',property:'pessac',name:'Diagnostic fictif.txt',storagePath:'22222222-2222-4222-8222-222222222222/33333333-3333-4333-8333-333333333333/fichier-fictif',type:'DPE',date:'2026-12-02',shared:true}];
const demoBuyerMatches=[{property:'pessac',search:'lea-martin',status:'Favori',proposedOn:'2026-12-02'}];

const demoBuyerSearch = {searchId:'lea-martin'};
const demoSellerSummaries = {lea:'Retour fictif partagé : le jardin et la luminosité plaisent.'};
const demoCalendarEvents = [];
const demoLocation = null;
const contactTypologies = ['Apporteur','Vendeur','Acquéreur','Prospect','Partenaire','Client signé'];
const professionalTrades = ['Notaire','Courtier','Diagnostiqueur','Artisan','Photographe','Architecte','Autre'];
// Brand illustrations remain available when a private account has no listings.
const lilaVisuals = ['assets/maison-pessac.webp','assets/annonce-bordeaux.png','assets/annonce-le-bouscat.png'];
const documentTypes = ['DPE','Mandat','Compte rendu de visite','Offre','Document vendeur','Document acquéreur','Présentation','Autre'];
