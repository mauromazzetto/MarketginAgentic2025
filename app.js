const seed = {
  user: { name: 'Laura Bianchi', roles: ['HR & Learning', 'Docente', 'Partecipante'] },
  objects: [
    { id: 1, type: 'Micro-pillola', title: 'Il valore del feedback rapido', description: 'Video essenziale con una domanda di riflessione.', duration: '6 min', uses: 7, icon: '▶' },
    { id: 2, type: 'Lezione', title: 'Mappare gli stakeholder', description: 'Guida pratica, canvas e verifica conclusiva.', duration: '28 min', uses: 4, icon: '◆' },
    { id: 3, type: 'Attività live', title: 'Workshop: service blueprint', description: 'Sessione facilitata per gruppi fino a 20 persone.', duration: '90 min', uses: 3, icon: '◉' },
    { id: 4, type: 'SCORM', title: 'Fondamenti di Agile', description: 'Package interattivo SCORM 2004, versione 2.1.', duration: '35 min', uses: 6, icon: '▣' },
    { id: 5, type: 'Micro-pillola', title: 'Ascolto attivo in 5 mosse', description: 'Audio, trascrizione e checklist scaricabile.', duration: '8 min', uses: 11, icon: '♪' },
    { id: 6, type: 'Lezione', title: 'Dall’idea al prototipo', description: 'Sequenza guidata con esercizio e peer review.', duration: '42 min', uses: 2, icon: '◆' },
    { id: 7, type: 'Valutazione', title: 'Check competenze facilitatore', description: 'Rubrica osservativa con autovalutazione.', duration: '12 min', uses: 5, icon: '✓' },
    { id: 8, type: 'Micro-pillola', title: 'Retrospettiva: Start, Stop, Continue', description: 'Template operativo pronto per il team.', duration: '5 min', uses: 9, icon: '▶' }
  ],
  composition: [1, 2, 3],
  people: [
    { initials:'LB', name:'Laura Bianchi', email:'laura@northstar.it', roles:['HR & Learning','Docente','Partecipante'], unit:'People & Culture', assignments:4 },
    { initials:'MR', name:'Marco Riva', email:'marco@northstar.it', roles:['Responsabile','Partecipante'], unit:'Product', assignments:3 },
    { initials:'SA', name:'Sara Amato', email:'sara@northstar.it', roles:['Docente','Partecipante'], unit:'Design', assignments:2 },
    { initials:'FN', name:'Fabio Neri', email:'fabio@northstar.it', roles:['Partecipante'], unit:'Operations', assignments:5 }
  ]
};

const clone = value => JSON.parse(JSON.stringify(value));
let data = JSON.parse(localStorage.getItem('forma-alpha') || 'null') || clone(seed);
const app = document.querySelector('#app');
const roleSelect = document.querySelector('#role-select');
const toast = document.querySelector('#toast');

function save() { localStorage.setItem('forma-alpha', JSON.stringify(data)); }
function notify(message) { toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2200); }
function badgeClass(type) { return type === 'Micro-pillola' ? 'atom' : type === 'Attività live' ? 'live' : type === 'Lezione' ? 'course' : ''; }
function typeIcon(object) { return `<span class="type-icon ${object.type === 'Lezione' ? 'lesson' : object.type === 'Attività live' ? 'module' : ''}">${object.icon}</span>`; }

function initRoles() {
  roleSelect.innerHTML = data.user.roles.map(role => `<option>${role}</option>`).join('');
  roleSelect.value = localStorage.getItem('forma-role') || data.user.roles[0];
  roleSelect.addEventListener('change', () => { localStorage.setItem('forma-role', roleSelect.value); notify(`Profilo attivo: ${roleSelect.value}`); route(); });
}

function heading(kicker, title, subtitle, action = '') {
  return `<div class="page-heading"><div><p class="eyebrow">${kicker}</p><h1>${title}</h1><p class="subtitle">${subtitle}</p></div>${action}</div>`;
}

function dashboard() {
  const role = roleSelect.value;
  return `${heading('Buongiorno, Laura', 'Costruiamo apprendimento che resta.', `Vista ${role}: identità unica, permessi contestuali e nessun account duplicato.`, '<button class="button primary" data-go="composer">＋ Crea composizione</button>')}
  <section class="cards" aria-label="Indicatori principali">
    ${[['Oggetti in libreria','128','+12 questo mese','◇'],['Composizioni attive','24','6 in revisione','⌘'],['Persone coinvolte','486','+8% ultimi 30 gg','♙'],['Completamento medio','76%','+4,2% sul periodo','↗']].map(x=>`<article class="card metric"><div class="metric-top"><span>${x[0]}</span><span class="metric-icon">${x[3]}</span></div><strong>${x[1]}</strong><small class="${x[2][0]=='+'?'delta':''}">${x[2]}</small></article>`).join('')}
  </section>
  <section class="dashboard-grid">
    <article class="card panel"><div class="panel-head"><div><h2>Composizioni in evidenza</h2><p>Oggetti riutilizzabili, combinati per obiettivi diversi.</p></div><button class="button small" data-go="library">Vedi libreria</button></div>
      ${[['Percorso','Leadership collaborativa','8 oggetti · 3 moduli','72'],['Modulo','Service design essentials','5 lezioni · 1 live','48'],['Programma','Academy nuovi manager','4 percorsi · 12 settimane','84']].map((x,i)=>`<div class="progress-row"><span class="type-icon ${i===1?'module':i===2?'program':''}">${['⌘','◆','◎'][i]}</span><div><div class="row-title"><span>${x[1]}</span><small>${x[2]}</small></div><div class="progress-track"><i style="width:${x[3]}%"></i></div></div><button class="button small" data-go="composer">Apri</button></div>`).join('')}
    </article>
    <article class="card panel"><div class="panel-head"><div><h2>Più riutilizzati</h2><p>Un oggetto, molte esperienze.</p></div></div><div class="reuse-list">${data.objects.sort((a,b)=>b.uses-a.uses).slice(0,4).map(o=>`<div class="reuse-item">${typeIcon(o)}<div><strong>${o.title}</strong><small>${o.type} · ${o.duration}</small></div><span class="use-count">${o.uses}<small>usi</small></span></div>`).join('')}</div></article>
  </section>
  <aside class="callout"><span>◎</span><div><strong>Il tuo profilo è multi-ruolo</strong><p>Passa da HR a docente o partecipante: dati e identità restano gli stessi, cambiano solo azioni e contesto.</p></div><button class="button" data-go="people">Gestisci profili</button></aside>`;
}

function library() {
  return `${heading('Content graph', 'Libreria degli oggetti', 'Ogni elemento vive in modo autonomo e può essere riutilizzato in qualsiasi composizione.', '<button class="button primary" id="new-object">＋ Nuovo oggetto</button>')}
  <div class="toolbar"><input class="search" id="search" type="search" placeholder="Cerca per titolo o contenuto…"><select class="filter" id="type-filter"><option value="">Tutti i tipi</option>${[...new Set(data.objects.map(o=>o.type))].map(t=>`<option>${t}</option>`).join('')}</select><button class="button" id="reset-demo">Ripristina demo</button></div>
  <section class="object-grid" id="object-grid"></section>`;
}

function renderObjects() {
  const query = (document.querySelector('#search')?.value || '').toLowerCase();
  const type = document.querySelector('#type-filter')?.value || '';
  const objects = data.objects.filter(o => (!type || o.type === type) && `${o.title} ${o.description}`.toLowerCase().includes(query));
  document.querySelector('#object-grid').innerHTML = objects.length ? objects.map(o=>`<article class="card object-card"><header><span class="badge ${badgeClass(o.type)}">${o.type}</span><button class="button small" data-add="${o.id}">＋ Usa</button></header><h3>${o.title}</h3><p>${o.description}</p><div class="meta"><span>◷ ${o.duration}</span><span>v1.${o.id}</span></div><footer><span class="reuse">↗ Usato in ${o.uses} composizioni</span><span aria-hidden="true">•••</span></footer></article>`).join('') : '<div class="empty">Nessun oggetto corrisponde ai filtri.</div>';
}

function composer() {
  return `${heading('Object composer', 'Componi un’esperienza', 'Aggiungi oggetti indipendenti: la composizione registra relazioni, ordine e versione senza duplicare contenuti.', '<button class="button primary" id="publish">Pubblica percorso</button>')}
  <section class="composer"><article class="card source-panel"><div class="panel-head"><div><h2>Oggetti disponibili</h2><p>La libreria resta la fonte unica.</p></div></div><div class="source-items">${data.objects.map(o=>`<div class="source-item">${typeIcon(o)}<div><strong>${o.title}</strong><small>${o.type} · ${o.duration} · ${o.uses} usi</small></div><button aria-label="Aggiungi ${o.title}" data-add="${o.id}">＋</button></div>`).join('')}</div></article>
  <article class="card canvas"><div class="canvas-head"><span class="badge course">Percorso</span><input id="composition-name" value="Leadership collaborativa" aria-label="Nome composizione"><p class="subtitle">Trascina idealmente gli oggetti, oppure usa ＋ per comporre.</p></div><div id="canvas-list" class="canvas-list"></div></article></section>`;
}

function renderComposition() {
  const target = document.querySelector('#canvas-list'); if (!target) return;
  target.innerHTML = data.composition.length ? data.composition.map((id,index)=>{const o=data.objects.find(x=>x.id===id);return `<div class="canvas-item"><span class="handle">⠿</span>${typeIcon(o)}<div><strong>${index+1}. ${o.title}</strong><small>${o.type} · versione collegata · ${o.duration}</small></div><button aria-label="Rimuovi ${o.title}" data-remove="${index}">×</button></div>`}).join('') : '<div class="empty"><strong>La composizione è vuota</strong><br>Aggiungi un oggetto dalla libreria.</div>';
}

function people() {
  return `${heading('Identity & access', 'Persone e profili', 'Una persona può avere più profili. Il profilo abilita capacità contestuali, non crea una nuova identità.', '<button class="button primary" id="invite">＋ Invita persona</button>')}<article class="card table-card"><table class="table"><thead><tr><th>Persona</th><th>Profili abilitati</th><th>Unità organizzativa</th><th>Assegnazioni</th><th>Stato</th></tr></thead><tbody>${data.people.map(p=>`<tr><td><div class="person"><span class="person-avatar">${p.initials}</span><div><strong>${p.name}</strong><small>${p.email}</small></div></div></td><td><div class="pills">${p.roles.map(r=>`<span class="pill">${r}</span>`).join('')}</div></td><td>${p.unit}</td><td>${p.assignments}</td><td><span class="state">● Attivo</span></td></tr>`).join('')}</tbody></table></article><aside class="callout"><span>♙</span><div><strong>Ruoli organizzativi e permessi sono separati</strong><p>Laura può progettare e assegnare come HR senza essere responsabile del dipartimento; in un’altra aula partecipa come learner.</p></div></aside>`;
}

function placeholder(title) { return `${heading('Alpha', title, 'Questa area verrà validata nel prossimo ciclo di test.') }<div class="card placeholder"><span>◇</span><h2>In costruzione</h2><p>Il modello dati è già predisposto per collegare questa funzione agli stessi oggetti.</p><button class="button" data-go="dashboard">Torna alla panoramica</button></div>`; }

const views = { dashboard, library, composer, people, assignments:()=>placeholder('Assegnazioni'), analytics:()=>placeholder('Report e impatto') };
function route() {
  const name = location.hash.slice(1) || 'dashboard'; const view = views[name] || views.dashboard;
  document.querySelectorAll('[data-route]').forEach(a=>a.classList.toggle('active',a.dataset.route===name));
  app.innerHTML = view(); app.focus({preventScroll:true}); bind(name);
}
function bind(name) {
  document.querySelectorAll('[data-go]').forEach(el=>el.onclick=()=>location.hash=el.dataset.go);
  document.querySelectorAll('[data-add]').forEach(el=>el.onclick=()=>{data.composition.push(Number(el.dataset.add));save();notify('Oggetto aggiunto alla composizione');if(name==='composer')renderComposition();});
  if(name==='library') { renderObjects(); document.querySelector('#search').oninput=renderObjects; document.querySelector('#type-filter').onchange=renderObjects; document.querySelector('#new-object').onclick=()=>notify('Creazione oggetto: disponibile nel prossimo test'); document.querySelector('#reset-demo').onclick=()=>{data=clone(seed);save();route();notify('Dati demo ripristinati');}; }
  if(name==='composer') { renderComposition(); document.querySelector('#canvas-list').onclick=e=>{const button=e.target.closest('[data-remove]');if(button){data.composition.splice(Number(button.dataset.remove),1);save();renderComposition();notify('Oggetto rimosso');}}; document.querySelector('#publish').onclick=()=>notify('Percorso pubblicato come versione 1.0'); }
  if(name==='people') document.querySelector('#invite').onclick=()=>notify('Invito persone: disponibile nel prossimo test');
}

document.querySelector('.mobile-menu').onclick=()=>document.querySelector('.sidebar').classList.toggle('open');
window.addEventListener('hashchange',route);
initRoles(); route();
