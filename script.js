/* ==========================================================
   Portfolio BTS SIO — Mathis Rihet — script
   Ce fichier construit 3 choses à partir des données :
   1. la grille du tableau de synthèse (#mx)
   2. la légende des compétences (#lg)
   3. les cartes de réalisations (#cards)
   Pour ajouter une réalisation, il suffit de modifier le tableau R :
   tout le reste se met à jour tout seul.
   ========================================================== */

/* Les accolades { } qui entourent tout le fichier créent un « bloc ».
   Les variables déclarées dedans (const, let) n'existent qu'à l'intérieur :
   elles ne peuvent pas entrer en conflit avec un autre script de la page. */
{

/* ---------- 1. LES DONNÉES ---------- */

/* COMPÉTENCES du bloc 1 (épreuve E5) : ne pas modifier.
   C'est un tableau (entre [ ]) d'objets (entre { }).
   Chaque objet a 3 propriétés : k = code, s = nom court, l = libellé officiel.
   On y accède avec un numéro qui commence à 0 : C[0] est C1, C[5] est C6. */
const C=[
  {k:'C1',s:'Patrimoine',l:'Gérer le patrimoine informatique'},
  {k:'C2',s:'Incidents',l:"Répondre aux incidents et aux demandes d'assistance et d'évolution"},
  {k:'C3',s:'Présence en ligne',l:"Développer la présence en ligne de l'organisation"},
  {k:'C4',s:'Mode projet',l:'Travailler en mode projet'},
  {k:'C5',s:'Mise à disposition',l:'Mettre à disposition des utilisateurs un service informatique'},
  {k:'C6',s:'Dév. professionnel',l:'Organiser son développement professionnel'}
];

/* TES RÉALISATIONS : un bloc { } par réalisation.
   id   : identifiant unique (r1, r2…), sert d'ancre pour faire défiler la page jusqu'à la carte
   t    : titre complet · c : titre court affiché dans la grille
   type : 'Stage' ou 'Formation' (utilisé par les boutons de filtre)
   comp : numéros des compétences mobilisées (0 = C1, 1 = C2 … 5 = C6)
   tech : outils utilisés (facultatif)
   docs : documents associés, procédures, captures… (facultatif) */

/* Une constante pour ne pas recopier 4 fois le même texte */
const STAGES='Stages IT · Unither Pharmaceuticals (Amiens) et Idéation Informatique (Villers-Bretonneux)';

const R=[
  {id:'r1',t:"Préparation de postes de travail pour les employés",c:'Préparation de PC',type:'Stage',lieu:STAGES,per:'2024 – 2026',d:"Préparation des ordinateurs destinés aux employés de l'entreprise, pour qu'ils soient prêts à l'emploi.",comp:[0,4]},
  {id:'r2',t:"Assistance aux utilisateurs et traitement de tickets",c:'Tickets et assistance',type:'Stage',lieu:STAGES,per:'2024 – 2026',d:"Aide apportée aux employés sur leurs tickets et leurs problèmes informatiques.",comp:[1]},
  {id:'r3',t:"Configuration de switchs",c:'Configuration de switchs',type:'Stage',lieu:STAGES,per:'2024 – 2026',d:"Configuration de switchs du réseau de l'entreprise pendant mes stages.",comp:[0,4]},
  {id:'r4',t:"Apprentissage du code en HTML et CSS",c:'HTML et CSS',type:'Stage',lieu:STAGES,per:'2024 – 2026',tech:['HTML','CSS'],d:"Premiers pas en développement web pendant mes stages, que j'ai ensuite poursuivis avec JavaScript.",comp:[5]},
  {id:'r5',t:"Conception de mon portfolio en ligne",c:'Mon portfolio',type:'Formation',lieu:'BTS SIO · Lycée Saint-Rémi, Amiens',per:'2026',tech:['HTML','CSS','JavaScript'],d:"Création de ce site pour présenter mon parcours, mon CV et mes réalisations, avec un tableau de synthèse qui se met à jour tout seul.",comp:[2,5]}
];


/* ---------- 2. PETITS OUTILS ---------- */

/* Raccourci : $('mx') remplace document.getElementById('mx').
   C'est une « fonction fléchée » : id => … veut dire « prend id et renvoie … » */
const $=id=>document.getElementById(id);

/* L'ÉTAT de la page : les filtres actuellement actifs.
   c = numéro de la compétence choisie (null = aucune)
   t = type choisi : 'all', 'Stage' ou 'Formation'
   Quand on clique sur un filtre, on change st puis on redessine tout. */
const st={c:null,t:'all'};

/* Donne la couleur CSS d'une compétence : col(0) renvoie "var(--c1)".
   Les `…` sont des « template literals » : ${…} insère une valeur dans le texte. */
const col=i=>`var(--c${i+1})`;

/* Renvoie true si la réalisation r passe les deux filtres :
   - aucune compétence choisie, OU r mobilise la compétence choisie
   - ET type « Toutes », OU r est du type choisi */
const match=r=>(st.c===null||r.comp.includes(st.c))&&(st.t==='all'||r.type===st.t);


/* ---------- 3. AFFICHAGE ---------- */

/* Dessine la grille du tableau de synthèse.
   On construit tout le HTML dans une chaîne de caractères h,
   puis on l'insère d'un coup dans la page avec innerHTML. */
function drawMx(){
  // Première ligne : une case vide puis un bouton par compétence (C1 à C6).
  // map() transforme chaque compétence en morceau de HTML, join('') les colle ensemble.
  let h='<div class="corner">Réalisation</div>'+C.map((c,i)=>`<button class="ch" data-c="${i}" style="--c:${col(i)}" title="${c.k} · ${c.l}" aria-pressed="${st.c===i}">${c.k}</button>`).join('');

  // Puis une ligne par réalisation : son nom, suivi de 6 cases.
  R.forEach((r,ri)=>{
    const dim=match(r)?'':' dim';   // classe « dim » = grisée si elle ne passe pas le filtre
    h+=`<button class="rl${dim}" data-r="${r.id}"><b>${r.c}</b><small>${r.type} · ${r.per}</small></button>`;
    // Une case par compétence : classe « on » (colorée) si la réalisation la mobilise.
    // animation-delay décale l'apparition de chaque case pour un effet de vague.
    h+=C.map((c,i)=>`<span class="cell${r.comp.includes(i)?' on':''}${dim}${st.c===i?' hi':''}" style="--c:${col(i)};animation-delay:${(ri*6+i)*28}ms" title="${r.c} · ${c.k} ${c.s}${r.comp.includes(i)?'':' (non mobilisée)'}"></span>`).join('');
  });
  $('mx').innerHTML=h;

  // Vérifie que les 6 compétences sont couvertes (exigence de l'épreuve E5).
  // filter() garde les compétences pour lesquelles AUCUNE réalisation (!R.some) ne les mobilise.
  const miss=C.filter((c,i)=>!R.some(r=>r.comp.includes(i)));
  $('cov').textContent=miss.length?`À couvrir encore : ${miss.map(c=>c.k).join(', ')}`:'Les 6 compétences sont mobilisées';
  $('cov').style.color=miss.length?'var(--bad)':'var(--ok)';   // rouge s'il en manque, vert sinon
}

/* Dessine la légende : une ligne par compétence avec son nombre de réalisations */
function drawLg(){
  $('lg').innerHTML=C.map((c,i)=>{
    const n=R.filter(r=>r.comp.includes(i)).length;   // combien de réalisations la mobilisent
    return `<li><button data-c="${i}" style="--c:${col(i)}" aria-pressed="${st.c===i}"><i></i><b>${c.k}</b><span>${c.l}</span><em>${n} réal.</em></button></li>`;
  }).join('');
}

/* Fabrique le HTML d'UNE carte de réalisation.
   La syntaxe condition ? A : B veut dire « si condition alors A sinon B ». */
function card(r){
  const s=r.type==='Stage';
  return `<article class="card" id="${r.id}">
    <div class="ct"><span class="tag${s?' st':''}">${s?'En stage':'En formation'}</span><span class="per">${r.per}</span></div>
    <h3>${r.t}</h3><p class="lieu">${r.lieu}</p><p>${r.d}</p>
    <ul class="chips">${r.comp.map(i=>`<li style="--c:${col(i)}">${C[i].k} ${C[i].s}</li>`).join('')}</ul>
    ${r.tech&&r.tech.length?`<p class="tech">${r.tech.map(t=>`<span>${t}</span>`).join('')}</p>`:''}
    ${r.docs&&r.docs.length?`<p class="docs"><b>Documents :</b> ${r.docs.join(' · ')}</p>`:''}
  </article>`;
  // Les deux dernières lignes n'affichent les outils et les documents que s'ils existent.
}

/* Affiche les cartes qui passent les filtres, le compteur et l'état des boutons */
function drawCards(){
  const list=R.filter(match);   // seulement les réalisations qui passent les filtres
  $('cards').innerHTML=list.length?list.map(card).join(''):'<p class="empty">Aucune réalisation pour ce filtre.<button data-reset>Tout afficher</button></p>';

  // Compteur sous le titre, par exemple « 5 réalisations : 4 en stage, 1 en formation »
  const ns=R.filter(r=>r.type==='Stage').length;
  $('rcount').textContent=`${R.length} réalisations : ${ns} en stage, ${R.length-ns} en formation`+(list.length<R.length?` · ${list.length} affichée${list.length>1?'s':''}`:'');

  // aria-pressed="true" sur le bouton actif : le CSS s'en sert pour le colorer,
  // et les lecteurs d'écran annoncent le bouton comme « enfoncé ».
  document.querySelectorAll('.flt [data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===st.t));

  // Bouton « C2 Incidents ✕ » qui apparaît quand un filtre de compétence est actif
  const fc=$('fc');
  if(st.c===null){fc.classList.remove('on')}else{fc.classList.add('on');fc.style.setProperty('--c',col(st.c));fc.textContent=`${C[st.c].k} ${C[st.c].s}  ✕`}
}

/* Redessine tout : appelée au chargement et après chaque clic sur un filtre */
function render(){drawMx();drawLg();drawCards()}


/* ---------- 4. LES CLICS ---------- */

/* « Délégation d'événements » : au lieu de mettre un écouteur sur chaque bouton,
   on en met UN SEUL sur toute la page. À chaque clic, closest() remonte depuis
   l'élément cliqué jusqu'au premier bouton qui nous intéresse.
   Avantage : ça marche aussi pour les boutons créés plus tard par innerHTML. */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-c],[data-t],[data-r],[data-reset],[data-clear],#copy');
  if(!b)return;   // clic ailleurs : on ne fait rien
  $('mx').classList.remove('anim');   // l'animation d'apparition ne se joue qu'au premier affichage

  // Bouton « Copier » de l'e-mail.
  // try/catch : si le navigateur refuse l'accès au presse-papiers, on affiche un message au lieu de planter.
  if(b.id==='copy'){
    const ok=()=>{b.textContent='Copié'};const ko=()=>{b.textContent='Sélectionne l’adresse'};
    try{navigator.clipboard.writeText($('mail').textContent).then(ok,ko)}catch(err){ko()}
    setTimeout(()=>{b.textContent='Copier'},2200);   // remet « Copier » après 2,2 secondes
    return;
  }

  // Clic sur le nom d'une réalisation dans la grille : on fait défiler jusqu'à sa carte.
  // Si la carte est cachée par un filtre, on retire d'abord les filtres.
  if(b.dataset.r){
    if(!match(R.find(r=>r.id===b.dataset.r))){st.c=null;st.t='all';render()}
    const el=$(b.dataset.r);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
    return;
  }

  // Les attributs data-… du HTML se lisent en JavaScript avec dataset :
  // data-c="2" devient b.dataset.c qui vaut "2" (du texte, d'où le + qui le change en nombre).
  if(b.dataset.c!==undefined){const i=+b.dataset.c;st.c=st.c===i?null:i}   // 2e clic sur la même compétence = on enlève le filtre
  else if(b.dataset.t){st.t=b.dataset.t}
  else if(b.hasAttribute('data-clear')){st.c=null}
  else if(b.hasAttribute('data-reset')){st.c=null;st.t='all'}
  render();   // l'état a changé : on redessine
});

/* Premier affichage au chargement de la page */
render();
}
