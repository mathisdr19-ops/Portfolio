/* ==========================================================
   Portfolio BTS SIO — Mathis Rihet — script
   Construit le tableau de synthèse, la légende et les cartes
   de réalisations à partir des deux tableaux C et R ci-dessous.
   ========================================================== */
{
/* COMPÉTENCES du bloc 1 (épreuve E5) : ne pas modifier */
const C=[
  {k:'C1',s:'Patrimoine',l:'Gérer le patrimoine informatique'},
  {k:'C2',s:'Incidents',l:"Répondre aux incidents et aux demandes d'assistance et d'évolution"},
  {k:'C3',s:'Présence en ligne',l:"Développer la présence en ligne de l'organisation"},
  {k:'C4',s:'Mode projet',l:'Travailler en mode projet'},
  {k:'C5',s:'Mise à disposition',l:'Mettre à disposition des utilisateurs un service informatique'},
  {k:'C6',s:'Dév. professionnel',l:'Organiser son développement professionnel'}
];

/* TES RÉALISATIONS : un bloc { } par réalisation.
   id   : identifiant unique (r1, r2…)
   t    : titre complet · c : titre court affiché dans la grille
   type : 'Stage' ou 'Formation'
   comp : numéros des compétences mobilisées (0 = C1, 1 = C2 … 5 = C6)
   tech : outils utilisés (facultatif)
   docs : documents associés, procédures, captures… (facultatif) */
const STAGES='Stages IT · Unither Pharmaceuticals (Amiens) et Idéation Informatique (Villers-Bretonneux)';
const R=[
  {id:'r1',t:"Préparation de postes de travail pour les employés",c:'Préparation de PC',type:'Stage',lieu:STAGES,per:'2024 – 2026',d:"Préparation des ordinateurs destinés aux employés de l'entreprise, pour qu'ils soient prêts à l'emploi.",comp:[0,4]},
  {id:'r2',t:"Assistance aux utilisateurs et traitement de tickets",c:'Tickets et assistance',type:'Stage',lieu:STAGES,per:'2024 – 2026',d:"Aide apportée aux employés sur leurs tickets et leurs problèmes informatiques.",comp:[1]},
  {id:'r3',t:"Configuration de switchs",c:'Configuration de switchs',type:'Stage',lieu:STAGES,per:'2024 – 2026',d:"Configuration de switchs du réseau de l'entreprise pendant mes stages.",comp:[0,4]},
  {id:'r4',t:"Apprentissage du code en HTML et CSS",c:'HTML et CSS',type:'Stage',lieu:STAGES,per:'2024 – 2026',tech:['HTML','CSS'],d:"Premiers pas en développement web pendant mes stages, que j'ai ensuite poursuivis avec JavaScript.",comp:[5]},
  {id:'r5',t:"Conception de mon portfolio en ligne",c:'Mon portfolio',type:'Formation',lieu:'BTS SIO · Lycée Saint-Rémi, Amiens',per:'2026',tech:['HTML','CSS','JavaScript'],d:"Création de ce site pour présenter mon parcours, mon CV et mes réalisations, avec un tableau de synthèse qui se met à jour tout seul.",comp:[2,5]}
];

const $=id=>document.getElementById(id);
const st={c:null,t:'all'};                 // filtres actifs : compétence et type
const col=i=>`var(--c${i+1})`;              // couleur CSS d'une compétence
const match=r=>(st.c===null||r.comp.includes(st.c))&&(st.t==='all'||r.type===st.t);

/* Grille du tableau de synthèse */
function drawMx(){
  let h='<div class="corner">Réalisation</div>'+C.map((c,i)=>`<button class="ch" data-c="${i}" style="--c:${col(i)}" title="${c.k} · ${c.l}" aria-pressed="${st.c===i}">${c.k}</button>`).join('');
  R.forEach((r,ri)=>{
    const dim=match(r)?'':' dim';
    h+=`<button class="rl${dim}" data-r="${r.id}"><b>${r.c}</b><small>${r.type} · ${r.per}</small></button>`;
    h+=C.map((c,i)=>`<span class="cell${r.comp.includes(i)?' on':''}${dim}${st.c===i?' hi':''}" style="--c:${col(i)};animation-delay:${(ri*6+i)*28}ms" title="${r.c} · ${c.k} ${c.s}${r.comp.includes(i)?'':' (non mobilisée)'}"></span>`).join('');
  });
  $('mx').innerHTML=h;
  // Vérifie que les 6 compétences sont couvertes (exigence de l'épreuve E5)
  const miss=C.filter((c,i)=>!R.some(r=>r.comp.includes(i)));
  $('cov').textContent=miss.length?`À couvrir encore : ${miss.map(c=>c.k).join(', ')}`:'Les 6 compétences sont mobilisées';
  $('cov').style.color=miss.length?'var(--bad)':'var(--ok)';
}

/* Légende des compétences */
function drawLg(){
  $('lg').innerHTML=C.map((c,i)=>{const n=R.filter(r=>r.comp.includes(i)).length;return `<li><button data-c="${i}" style="--c:${col(i)}" aria-pressed="${st.c===i}"><i></i><b>${c.k}</b><span>${c.l}</span><em>${n} réal.</em></button></li>`}).join('');
}

/* Une carte de réalisation */
function card(r){
  const s=r.type==='Stage';
  return `<article class="card" id="${r.id}">
    <div class="ct"><span class="tag${s?' st':''}">${s?'En stage':'En formation'}</span><span class="per">${r.per}</span></div>
    <h3>${r.t}</h3><p class="lieu">${r.lieu}</p><p>${r.d}</p>
    <ul class="chips">${r.comp.map(i=>`<li style="--c:${col(i)}">${C[i].k} ${C[i].s}</li>`).join('')}</ul>
    ${r.tech&&r.tech.length?`<p class="tech">${r.tech.map(t=>`<span>${t}</span>`).join('')}</p>`:''}
    ${r.docs&&r.docs.length?`<p class="docs"><b>Documents :</b> ${r.docs.join(' · ')}</p>`:''}
  </article>`;
}

/* Liste des cartes, compteur et boutons de filtre */
function drawCards(){
  const list=R.filter(match);
  $('cards').innerHTML=list.length?list.map(card).join(''):'<p class="empty">Aucune réalisation pour ce filtre.<button data-reset>Tout afficher</button></p>';
  const ns=R.filter(r=>r.type==='Stage').length;
  $('rcount').textContent=`${R.length} réalisations : ${ns} en stage, ${R.length-ns} en formation`+(list.length<R.length?` · ${list.length} affichée${list.length>1?'s':''}`:'');
  document.querySelectorAll('.flt [data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===st.t));
  const fc=$('fc');
  if(st.c===null){fc.classList.remove('on')}else{fc.classList.add('on');fc.style.setProperty('--c',col(st.c));fc.textContent=`${C[st.c].k} ${C[st.c].s}  ✕`}
}

function render(){drawMx();drawLg();drawCards()}

/* Tous les clics de la page passent par ici */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-c],[data-t],[data-r],[data-reset],[data-clear],#copy');
  if(!b)return;
  $('mx').classList.remove('anim');
  if(b.id==='copy'){
    const ok=()=>{b.textContent='Copié'};const ko=()=>{b.textContent='Sélectionne l’adresse'};
    try{navigator.clipboard.writeText($('mail').textContent).then(ok,ko)}catch(err){ko()}
    setTimeout(()=>{b.textContent='Copier'},2200);return;
  }
  if(b.dataset.r){
    if(!match(R.find(r=>r.id===b.dataset.r))){st.c=null;st.t='all';render()}
    const el=$(b.dataset.r);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
    return;
  }
  if(b.dataset.c!==undefined){const i=+b.dataset.c;st.c=st.c===i?null:i}
  else if(b.dataset.t){st.t=b.dataset.t}
  else if(b.hasAttribute('data-clear')){st.c=null}
  else if(b.hasAttribute('data-reset')){st.c=null;st.t='all'}
  render();
});

render();
}
