{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L_=id=>LESSONS.find(l=>l.id===id);
const ids=m=>LESSONS.filter(l=>l.mod===m).map(l=>l.id);
const BASES=ids('Les bases du Lua'),ROBLOX=ids('Scripter dans Roblox'),INTER=ids('Lua intermédiaire'),AVANCE=ids('Lua avancé'),PROJETS=ids('Projets guidés'),MODEL=ids('Modélisation 3D');
const LEVELS=[
 {id:'deb-',g:'deb',s:'−',v:'-',t:'Débutant −',d:"Je n'ai jamais programmé de ma vie."},
 {id:'deb=',g:'deb',s:'=',v:'=',t:'Débutant =',d:"Je connais quelques notions de programmation ou j'ai déjà un peu codé, mais je ne connais rien au Lua."},
 {id:'deb+',g:'deb',s:'+',v:'+',t:'Débutant +',d:"Je connais déjà un langage de programmation ou plus, mais je ne connais rien au Lua."},
 {id:'int-',g:'int',s:'−',v:'-',t:'Intermédiaire −',d:"Je connais un peu le Lua, mais peu la programmation en général."},
 {id:'int=',g:'int',s:'=',v:'=',t:'Intermédiaire =',d:"Je connais un peu le Lua et quelques bases de programmation."},
 {id:'int+',g:'int',s:'+',v:'+',t:'Intermédiaire +',d:"Je connais un peu le Lua et au moins un autre langage de programmation."},
 {id:'avance',g:'adv',s:'A',v:'=',t:'Avancé',d:"Je connais déjà bien le Lua."},
 {id:'expert',g:'adv',s:'E',v:'+',t:'Expert',d:"Je connais bien le Lua et au moins un autre langage de programmation."}];
const GROUPS={deb:['Débutant',"Toutes les bases du Lua pas à pas, puis Roblox, le Lua intermédiaire et avancé, la modélisation 3D et les projets guidés."],int:['Intermédiaire',"Un rappel rapide des bases, puis Roblox, le Lua intermédiaire et avancé, la modélisation 3D et les projets guidés."],adv:['Avancé et expert',"Un rappel rapide de tout le reste, puis les concepts avancés du Lua, la modélisation 3D et les projets guidés."]};
const ETITLE={'-':'En clair','=':"L'essentiel",'+':'En bref'};
const VTITLE={'-':'Vocabulaire et rappels','=':'Vocabulaire du programmeur','+':'Pour les développeurs'};
const VDESC={'-':'Vocabulaire de base de la programmation, avec des rappels à chaque leçon.','=':'Vocabulaire de programmation plus poussé, et quelques rappels.','+':'Vocabulaire avancé et comparaisons avec les autres langages.'};
function pathOf(lv){
  if(!lv)return[];
  if(lv.g==='deb')return(lv.v==='-'?['programmer']:[]).concat(BASES,ROBLOX,INTER,AVANCE,MODEL,PROJETS);
  if(lv.g==='int')return['rappel-bases'].concat(ROBLOX,INTER,AVANCE,MODEL,PROJETS);
  return['rappel-bases','rappel-roblox'].concat(AVANCE,MODEL,PROJETS);
}
const KEY='atelierLuau.v1';
let st={done:{},drafts:{},level:null,last:null};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&typeof s==='object')st={done:s.done||{},drafts:s.drafts||{},level:s.level||null,last:s.last||null}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const level=()=>LEVELS.find(l=>l.id===st.level)||null;
let cur=null,E=null,ran=false;
const ed=$('#code'),gut=$('#gut'),out=$('#out'),app=$('.app');

try{E=Engine(window.fengari,$('#prelude').textContent)}catch(e){E=null}

const HINTS=[
 [/attempt to index a nil value(?: \((\w+) '([^']+)'\))?/,m=>`« ${m[2]||'cette valeur'} » vaut nil : l'objet n'existe pas (encore), ou son nom est mal écrit.`],
 [/attempt to call a nil value(?: \((\w+) '([^']+)'\))?/,m=>`« ${m[2]||'cette fonction'} » n'existe pas : vérifie l'orthographe et les majuscules.`],
 [/attempt to call a table value/,()=>`Tu appelles une table comme une fonction : il lui faudrait une métaméthode __call.`],
 [/attempt to perform arithmetic on a (\w+) value/,m=>`Calcul impossible avec une valeur de type ${m[1]}${m[1]==='table'?' (il manque peut-être une métaméthode comme __add)':''}.`],
 [/attempt to concatenate a (\w+) value/,m=>`Impossible de coller (..) une valeur ${m[1]} : la variable existe-t-elle ?`],
 [/attempt to compare/,()=>`Comparaison impossible entre ces deux types (un nombre et un texte, par exemple).`],
 [/'end' expected/,()=>`Il manque un « end » pour fermer un if, une boucle ou une fonction.`],
 [/'then' expected/,()=>`Après la condition d'un if, il faut écrire « then ».`],
 [/'do' expected/,()=>`Après un for ou un while, il faut écrire « do ».`],
 [/'\)' expected/,()=>`Il manque une parenthèse fermante.`],
 [/unfinished string/,()=>`Un texte n'est pas fermé : il manque un guillemet.`],
 [/'=' expected/,()=>`Lua attendait un « = » : cette ligne n'est pas une instruction valide.`],
 [/impossible de parcourir/,()=>`La boucle for … in attend une table ou une fonction (un générateur).`],
 [/unexpected symbol|syntax error/,()=>`Erreur de syntaxe : un caractère est en trop ou manquant (guillemet, parenthèse, virgule…).`]];
const fmtT=t=>t==null?'':(Math.round(t*10)/10).toFixed(1)+'s';
let nLines=0;
function line(k,t,s){
  if(nLines===0)out.innerHTML='';
  if(++nLines>600){if(nLines===601)line2('w','','Sortie limitée à 600 lignes.');return}
  line2(k,fmtT(t),s);
  if(k==='e'){for(const [re,f] of HINTS){const m=s.match(re);if(m){line2('h','','→ '+f(m));break}}}
}
function line2(k,t,s){const d=document.createElement('div');d.className=k==='p'?'':k;const i=document.createElement('i');i.textContent=t;const sp=document.createElement('span');sp.textContent=s;d.append(i,sp);out.append(d);out.scrollTop=out.scrollHeight}
function clearOut(msg){nLines=0;out.innerHTML=`<div class="empty">${msg||'Clique sur Exécuter pour lancer ton script.'}</div>`}
if(E)E.onOut=line;

function syncGut(){const n=ed.value.split('\n').length;let s='';for(let i=1;i<=n;i++)s+=i+'\n';gut.textContent=s;gut.scrollTop=ed.scrollTop}
ed.addEventListener('scroll',()=>{gut.scrollTop=ed.scrollTop});
ed.addEventListener('input',()=>{syncGut();if(cur){st.drafts[cur.id]=ed.value;save()}});
ed.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run(!!(cur&&cur.x));return}
  if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();document.execCommand('insertText',false,'  ')||ins('  ')}
  if(e.key==='Enter'&&!e.ctrlKey&&!e.metaKey&&!e.isComposing){const b=ed.value.slice(0,ed.selectionStart);const ln=b.slice(b.lastIndexOf('\n')+1);let ind=ln.match(/^\s*/)[0];if(/^\s*(if|for|while|local function|function|elseif|else|repeat)\b.*$|(\bthen|\bdo|function\s*\([^)]*\))\s*$/.test(ln)&&!/\bend\s*\)?\s*$/.test(ln))ind+='  ';e.preventDefault();document.execCommand('insertText',false,'\n'+ind)||ins('\n'+ind)}
});
function ins(t){const a=ed.selectionStart,b=ed.selectionEnd;ed.value=ed.value.slice(0,a)+t+ed.value.slice(b);ed.selectionStart=ed.selectionEnd=a+t.length;ed.dispatchEvent(new Event('input'))}
function setCode(c){ed.value=c;syncGut();if(cur){st.drafts[cur.id]=c;save()}}

function renderTop(){
  const lv=level(),path=pathOf(lv).map(L_).filter(l=>l&&l.x);
  const n=path.filter(l=>st.done[l.id]).length;
  $('#lvl').textContent=lv?`Niveau : ${lv.t} · changer`:'Choisir mon niveau';
  $('#prog').textContent=lv?`${n} / ${path.length} leçons`:'';
  $('#studs').innerHTML=path.map(l=>`<li class="${st.done[l.id]?'on':''}" title="${esc(l.t)}"></li>`).join('');
  const p=pathOf(lv);
  let mod='',h='';
  p.forEach((id,i)=>{const l=L_(id);if(l.mod!==mod)h+=`<h3>${esc(mod=l.mod)}</h3>`;h+=item(l,i+1,'')});
  const rest=LESSONS.filter(l=>!p.includes(l.id)&&l.x);
  if(lv&&rest.length)h+=`<details${rest.includes(cur)?' open':''}><summary>Autres leçons (facultatives)</summary>${rest.map(l=>item(l,'•','opt')).join('')}</details>`;
  h+=`<h3>Outils</h3><button data-id="projets" ${cur==='projets'||(cur&&cur.proj)?'aria-current="page"':''}><span class="n">★</span>Bibliothèque de projets</button>`+item(L_('bac-a-sable'),'∞','')+`<button data-id="lexique" ${cur==='lexique'?'aria-current="page"':''}><span class="n">Az</span>Lexique</button><button data-id="niveau" ${cur==='niveau'?'aria-current="page"':''}><span class="n">⚙</span>Changer de niveau</button>`;
  $('#toc').innerHTML=h;
}
const item=(l,n,cls)=>`<button data-id="${l.id}" class="${st.done[l.id]?'done ':''}${cls}" ${l===cur?'aria-current="page"':''}><span class="n">${n}</span>${esc(l.t)}</button>`;

function resetBench(){setRealtime(false);$('.bench').classList.remove('big');app.classList.remove('bigview');$('#vBig').textContent='Agrandir';clearOut();ran=false;simOn(false);$('#tree').innerHTML='<em>L\'explorateur s\'affiche après l\'exécution.</em>';$('#lb').style.display='none';parts=[];rows=[];sel=null;cam.auto=true;cam.yaw=-0.7;cam.pitch=0.55;showProps();need();$('#clock').textContent=''}
function setHash(h){if(location.hash.slice(1)!==h)history.replaceState(null,'','#'+h)}

function showLevels(){
  cur='niveau';app.classList.add('solo');
  const lv=level();
  $('#lesson').innerHTML=`<p class="mod">Ton parcours</p><h2>Quel est ton niveau ?</h2>
  <p>Choisis la description qui te ressemble le plus. Ton niveau décide des leçons de ton parcours et du vocabulaire qui les accompagne. Tu peux en changer à tout moment, et tes exercices réussis sont conservés.</p>
  <div class="groups">${Object.entries(GROUPS).map(([g,[t,d]])=>`<section class="group"><h3>${t}</h3><p>${d}</p><div class="cards">${LEVELS.filter(l=>l.g===g).map(l=>{const p=pathOf(l);return`<button class="card" data-level="${l.id}" aria-pressed="${lv&&lv.id===l.id}"><b><span class="sig">${l.s}</span>${esc(l.t)}</b><span class="sub">${esc(l.d)}</span><span class="plan">${p.length} leçons · ${esc(VTITLE[l.v].toLowerCase())}</span></button>`}).join('')}</div></section>`).join('')}</div>
  <div class="voc" style="margin-top:28px"><h3>Comment lire les niveaux</h3><dl><dt>− , = , +</dt><dd>Ton expérience de la programmation en général. ${esc(VDESC['-'])} ${esc(VDESC['='])} ${esc(VDESC['+'])}</dd><dt>Débutant, Intermédiaire, Avancé</dt><dd>Ta connaissance du Lua : toutes les bases en détail, les bases en rappel express, ou tout le reste en rappel express. Tous les parcours mènent aux mêmes notions avancées et aux mêmes projets guidés. La bibliothèque de projets est ouverte à tous.</dd><dt>Même contenu, expliqué autrement</dt><dd>Chaque leçon commence par une explication adaptée à ton niveau (« En clair », « L'essentiel » ou « En bref ») et se termine par son vocabulaire. Les leçons hors de ton parcours restent ouvertes dans « Autres leçons ».</dd></dl></div>`;
  renderTop();setHash('niveau');window.scrollTo({top:0});
}
function showLexique(){
  cur='lexique';app.classList.add('solo');
  const lv=level()||LEVELS[1],v=lv.v,seen=new Set(),rows=[];
  const order=pathOf(lv).concat(LESSONS.map(l=>l.id).filter(id=>!pathOf(lv).includes(id)));
  for(const id of order){const tier=VOC[id]&&VOC[id][v];if(!tier)continue;for(const [t,d] of tier){if(t.startsWith('Rappel')||seen.has(t.toLowerCase()))continue;seen.add(t.toLowerCase());rows.push({t,d,l:L_(id),inPath:pathOf(lv).includes(id)})}}
  rows.sort((a,b)=>a.t.localeCompare(b.t,'fr',{sensitivity:'base'}));
  $('#lesson').innerHTML=`<p class="mod">Outils · ${esc(lv.t)}</p><h2>Lexique</h2><p>Tous les mots du parcours ${esc(lv.t)}, de A à Z, au niveau « ${esc(VTITLE[v])} ». Les mots des leçons facultatives sont marqués d'un rond.</p>
  <dl class="lex">${rows.map(r=>`<div><dt>${esc(r.t)}${r.inPath?'':' ◦'}</dt><dd>${esc(r.d)} <small>— <a href="#${r.l.id}">${esc(r.l.t)}</a></small></dd></div>`).join('')}</dl>`;
  renderTop();setHash('lexique');window.scrollTo({top:0});
}
const NIVCLS={Facile:'f',Moyen:'m',Difficile:'d',Expert:'x'};
function showBiblio(){
  cur='projets';app.classList.add('solo');
  const cats=[...new Set(BIBLIO.map(p=>p.cat))];
  const liste=BIBLIO.filter(p=>(filtre==='Tous'||p.niv===filtre)&&(filtreCat==='Toutes'||p.cat===filtreCat));
  $('#lesson').innerHTML=`<p class="mod">Outils</p><h2>Bibliothèque de projets</h2>
  <p>Des projets complets, du plus simple au plus complexe (mécaniques de jeu et modélisation 3D), à reprendre tels quels dans tes jeux ou à utiliser comme base pour t'entraîner. Chaque projet donne ses scripts avec leur emplacement exact dans Roblox Studio, se teste directement dans l'atelier, et propose des défis pour aller plus loin.</p>
  <div class="filtres" role="group" aria-label="Filtrer par difficulté">${['Tous'].concat(NIVEAUX_PROJET).map(n=>`<button class="btn sm" data-filtre="${n}" aria-pressed="${filtre===n}">${n}${n==='Tous'?'':' ('+BIBLIO.filter(p=>p.niv===n).length+')'}</button>`).join('')}</div>
  <div class="filtres" role="group" aria-label="Filtrer par catégorie">${['Toutes'].concat(cats).map(c=>`<button class="btn sm" data-cat="${esc(c)}" aria-pressed="${filtreCat===c}">${esc(c)}${c==='Toutes'?'':' ('+BIBLIO.filter(p=>p.cat===c).length+')'}</button>`).join('')}</div>
  ${liste.length?'':'<p>Aucun projet pour ces filtres.</p>'}
  ${NIVEAUX_PROJET.filter(n=>liste.some(p=>p.niv===n)).map(n=>`<section class="group"><h3><span class="badge ${NIVCLS[n]}">${n}</span></h3><div class="cards">${liste.filter(p=>p.niv===n).map(p=>{const nb=p.files.length;return`<button class="card" data-id="proj-${p.id}"><b>${esc(p.t)}</b><span class="sub">${esc(p.d)}</span><span class="plan">${esc(p.cat)} · ${nb} fichier${nb>1?'s':''} · ${p.defis.length} défis</span></button>`}).join('')}</div></section>`).join('')}`;
  renderTop();setHash('projets');
}
function showProjet(pid,scroll){
  const p=BIBLIO.find(x=>x.id===pid),i=BIBLIO.indexOf(p),prev=BIBLIO[i-1],next=BIBLIO[i+1];
  app.classList.remove('solo');
  cur={id:'proj-'+p.id,proj:p,ex:assemblerProjet(p)};
  const icone={Script:'Serveur',LocalScript:'Client',ModuleScript:'Module'};
  $('#lesson').innerHTML=`<p class="mod"><a href="#projets">Bibliothèque de projets</a> · ${esc(p.cat)}</p><h2>${esc(p.t)}</h2>
  <p class="chips"><span class="badge ${NIVCLS[p.niv]}">${p.niv}</span>${p.apprend.map(id=>L_(id)).filter(Boolean).map(l=>`<a class="chip" href="#${l.id}">${esc(l.t)}</a>`).join('')}</p>
  <p class="lead">${esc(p.d)}</p>${p.h}
  <h3 class="sec">Dans Roblox Studio</h3>
  <p>Crée ${p.files.length>1?'ces '+p.files.length+' fichiers':'ce fichier'} à l'endroit indiqué, avec exactement le même nom, puis colle le code.</p>
  ${p.files.map((f,k)=>`<div class="ex file"><div class="hd"><span><span class="kind ${f.type}">${icone[f.type]}</span> <b>${esc(f.nom)}</b> <small>${esc(f.type)} · ${esc(f.ou)}</small></span><button class="btn sm" data-copy="${k}">Copier</button></div><pre>${esc(f.code)}</pre></div>`).join('')}
  <h3 class="sec">Essayer dans l'atelier</h3>
  <p>L'éditeur contient la version complète du projet, prête à exécuter${p.setup?', avec en tête la mise en place des pièces que tu construirais à la main dans Studio':''}. Clique sur <b>Exécuter</b>, puis : ${p.essai}</p>
  ${p.cmdbar?CMDBAR:''}
  <p><button class="btn" id="reset">Recharger le projet dans l'éditeur</button></p>
  <h3 class="sec">Pour t'entraîner</h3>
  <ol class="defis">${p.defis.map(d=>`<li>${d}</li>`).join('')}</ol>
  <div class="pager">${prev?`<button class="btn" data-id="proj-${prev.id}">← ${esc(prev.t)}</button>`:'<span></span>'}${next?`<button class="btn go" data-id="proj-${next.id}">${esc(next.t)} →</button>`:''}</div>`;
  ed.value=st.drafts[cur.id]??cur.ex;syncGut();
  resetBench();renderTop();setHash(cur.id);
  if(scroll)window.scrollTo({top:0});
}
function copier(b){
  const f=cur&&cur.proj&&cur.proj.files[+b.dataset.copy];if(!f)return;
  const pre=b.closest('.ex').querySelector('pre');
  const ok=()=>{b.textContent='Copié !';setTimeout(()=>b.textContent='Copier',1600)};
  const repli=()=>{try{getSelection().selectAllChildren(pre)}catch(e){}b.textContent='Sélectionné : Ctrl + C'};
  try{navigator.clipboard.writeText(f.code).then(ok,repli)}catch(e){repli()}
}
function show(id,scroll){
  if(id==='niveau')return showLevels();
  if(id==='lexique')return showLexique();
  if(id==='projets')return showBiblio();
  if(id&&id.startsWith('proj-')&&BIBLIO.some(p=>'proj-'+p.id===id))return showProjet(id.slice(5),scroll);
  app.classList.remove('solo');
  cur=L_(id)||L_(pathOf(level())[0])||LESSONS[0];
  st.last=cur.id;save();
  const lv=level(),path=pathOf(lv),pi=path.indexOf(cur.id);
  const seq=pi>=0?path:LESSONS.map(l=>l.id);const si=seq.indexOf(cur.id);
  const prev=L_(seq[si-1]),next=L_(seq[si+1]);
  const x=cur.x,v=(lv||LEVELS[1]).v,vt=VOC[cur.id]&&VOC[cur.id][v];
  const ex1=EXPL[cur.id]&&EXPL[cur.id][v];
  $('#lesson').innerHTML=`<p class="mod">${esc(cur.mod)}${pi>=0?' · leçon '+(pi+1)+' sur '+path.length:x?' · leçon facultative':''}</p><h2>${esc(cur.t)}</h2>
  ${ex1?`<aside class="idee"><b>${ETITLE[v]}</b><p>${ex1}</p></aside>`:''}${cur.h}
  ${vt?`<aside class="voc"><h3>${VTITLE[v]}</h3><dl>${vt.map(([t,d])=>`<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('')}</dl></aside>`:''}
  <div class="ex"><div class="hd">Exemple<button class="btn sm" id="loadEx">Charger dans l'éditeur</button></div><pre>${esc(cur.ex)}</pre></div>
  ${x?`<div class="exo"><h3>À toi de jouer</h3><p>${x.c}</p>
   <div class="row"><button class="btn go" id="check">Vérifier mon code</button><button class="btn" id="hint">Indice</button><button class="btn" id="showSol">Solution</button></div>
   <div class="tip" id="tipBox" hidden>${x.ind}</div>
   <div id="solBox" hidden><div class="ex"><div class="hd">Solution<button class="btn sm" id="loadSol">Mettre dans l'éditeur</button></div><pre>${esc(x.sol)}</pre></div></div>
   <div class="res" id="res" role="status"></div></div>`:''}
  <div class="pager">${prev?`<button class="btn" data-id="${prev.id}">← ${esc(prev.t)}</button>`:'<span></span>'}${next?`<button class="btn go" data-id="${next.id}">${esc(next.t)} →</button>`:''}</div>`;
  ed.value=st.drafts[cur.id]??(x?x.code:cur.ex);syncGut();
  resetBench();renderTop();setHash(cur.id);
  if(scroll)window.scrollTo({top:0});
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.level){st.level=b.dataset.level;save();const p=pathOf(level());show(p.find(id=>!st.done[id])||p[0],true);return}
  if(b.dataset.id){show(b.dataset.id,true);return}
  if(b.dataset.filtre){filtre=b.dataset.filtre;showBiblio();return}
  if(b.dataset.cat){filtreCat=b.dataset.cat;showBiblio();return}
  if(b.dataset.copy!=null){copier(b);return}
  switch(b.id){
    case 'loadEx':setCode(cur.ex);ed.focus();break;
    case 'loadSol':setCode(cur.x.sol);break;
    case 'hint':$('#tipBox').hidden=!$('#tipBox').hidden;break;
    case 'showSol':$('#solBox').hidden=!$('#solBox').hidden;break;
    case 'check':run(true);break;
    case 'run':run(false);break;
    case 'reset':if(cur&&cur.id)setCode(cur.x?cur.x.code:cur.ex);break;
    case 'clear':clearOut(' ');break;
  }
  if(b.dataset.sim&&E&&ran){E.exec(b.dataset.sim,'=Partie');refreshWorld()}
});
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(id&&id!==(cur&&cur.id||cur))show(id,true)});
let filtre='Tous',filtreCat='Toutes';
function simOn(v){document.querySelectorAll('.sim').forEach(b=>b.disabled=!v)}

function run(check){
  if(!cur||!cur.id)return;
  if(!E){clearOut();line2('e','',"L'interpréteur Lua n'a pas pu se charger. Vérifie ta connexion puis recharge la page.");return}
  nLines=0;out.innerHTML='';
  const live=!!rtTimer||$('#vPlay').getAttribute('aria-pressed')==='true';
  if(rtTimer){clearInterval(rtTimer);rtTimer=null}
  let ok=false;sel=null;cam.auto=true;
  try{E.reset();ok=E.start(ed.value,live&&!check?0:30)}catch(err){line2('e','',String(err&&err.message||err))}
  ran=true;simOn(true);
  if(live&&!check){refreshWorld();setRealtime(true);return}
  if(E.get('__stopped'))line2('i',fmtT(E.get('__now')),'Partie en pause : tes boucles continuent. Utilise « +10 s » pour avancer.');
  if(!out.children.length)line2('empty','','(aucun message)');
  refreshWorld();
  if(!check||!cur.x)return;
  const r=$('#res'),x=cur.x;
  const fail=m=>{r.className='res ko';r.textContent=m};
  if(!ok||E.errs)return fail('Ton script produit une erreur : lis le message rouge dans la Sortie et corrige-la.');
  const lines=E.out.filter(o=>o.k==='p').map(o=>o.s);let pos=0;
  for(const s of x.out||[]){const re=new RegExp(s,'i');let f=-1;for(let i=pos;i<lines.length;i++)if(re.test(lines[i])){f=i;break}
    if(f<0)return fail(`Il manque un message attendu dans la Sortie${s.length>2?' ('+s.replace(/[\^$\\]/g,'')+')':''}, ou les messages ne sont pas dans le bon ordre.`);pos=f+1}
  for(const [re,msg] of x.src||[])if(!new RegExp(re).test(ed.value))return fail(msg);
  if(x.lua){const e=E.exec(x.lua,'=Vérification');refreshWorld();if(e)return fail(e.replace(/^Vérification:\d+: /,''));if(E.errs)return fail('Une erreur est apparue pendant le test : regarde la Sortie.')}
  const first=!st.done[cur.id];st.done[cur.id]=true;save();renderTop();
  r.className='res ok';
  const p=pathOf(level()),i=p.indexOf(cur.id),nx=L_(i>=0?p[i+1]:null);
  r.innerHTML=(first?'Bravo, exercice réussi ! ':'Toujours réussi ! ')+(nx?`<button class="btn sm go" data-id="${nx.id}" style="margin-left:8px">Leçon suivante →</button>`:i===p.length-1?' C\'était la dernière leçon de ton parcours.':'');
}

/* Monde : vue 3D, explorateur, propriétés, classement */
let parts=[],rows=[],sel=null,polys=[],rtTimer=null,rtTick=0;
const cam={yaw:-0.7,pitch:0.55,dist:70,t:[0,2,0],auto:true};
const cv=$('#scene'),cx=cv.getContext('2d'),fig=$('#fig');
const v3=(a,b,c)=>[a,b,c],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const nrm=a=>{const m=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/m,a[1]/m,a[2]/m]};
const LIGHT=nrm([0.35,1,0.55]);
function parseParts(rs){
  return rs.filter(r=>r.g).map(r=>{const g=r.g;const n=i=>+g[i];
    return{id:r.id,n:r.n,c:r.c,p:[n(0),n(1),n(2)],s:[n(3),n(4),n(5)],col:[n(6),n(7),n(8)],t:n(9),m:g[10],shape:g[11],an:g[12]==='1',cc:g[13]==='1',R:[n(14),n(15),n(16),n(17),n(18),n(19),n(20),n(21),n(22)]}});
}
function fitCam(){
  const vis=parts.filter(p=>p.t<1);if(!vis.length)return;
  let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
  const small=vis.filter(p=>!(p.n==='Baseplate'));const use=small.length?small:vis;
  for(const p of use)for(let i=0;i<3;i++){const h=Math.max(p.s[0],p.s[1],p.s[2])/2;mn[i]=Math.min(mn[i],p.p[i]-h);mx[i]=Math.max(mx[i],p.p[i]+h)}
  cam.t=[(mn[0]+mx[0])/2,(mn[1]+mx[1])/2,(mn[2]+mx[2])/2];
  const r=Math.max(8,Math.hypot(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2])/2);
  const W=cv.clientWidth||400,H=cv.clientHeight||300,half=Math.min(0.42,Math.atan(Math.tan(0.42)*W/H));
  cam.dist=Math.min(450,r/Math.sin(half)*1.08);
}
function camBasis(){
  const cp=Math.cos(cam.pitch);
  const eye=[cam.t[0]+cam.dist*cp*Math.sin(cam.yaw),cam.t[1]+cam.dist*Math.sin(cam.pitch),cam.t[2]+cam.dist*cp*Math.cos(cam.yaw)];
  const f=nrm(sub(cam.t,eye)),r=nrm(crs(f,[0,1,0])),u=crs(r,f);
  return{eye,f,r,u};
}
const BOX=[[[1,0,0],[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]]],[[-1,0,0],[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]]],[[0,1,0],[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]]],[[0,-1,0],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]],[[0,0,1],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]],[[0,0,-1],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]]];
function faces(p){
  const [hx,hy,hz]=[p.s[0]/2,p.s[1]/2,p.s[2]/2];
  if(p.shape==='Wedge'){const k=Math.hypot(hy,hz)||1;
    return[[[0,-1,0],[[-hx,-hy,-hz],[hx,-hy,-hz],[hx,-hy,hz],[-hx,-hy,hz]]],[[0,0,1],[[-hx,-hy,hz],[hx,-hy,hz],[hx,hy,hz],[-hx,hy,hz]]],[[0,hz/k,-hy/k],[[-hx,-hy,-hz],[hx,-hy,-hz],[hx,hy,hz],[-hx,hy,hz]]],[[-1,0,0],[[-hx,-hy,-hz],[-hx,-hy,hz],[-hx,hy,hz]]],[[1,0,0],[[hx,-hy,-hz],[hx,hy,hz],[hx,-hy,hz]]]]}
  if(p.shape==='Cylinder'){const r=Math.min(hy,hz),N=18,out=[],cap1=[],cap2=[];
    for(let i=0;i<N;i++){const a0=i/N*2*Math.PI,a1=(i+1)/N*2*Math.PI,am=(a0+a1)/2;
      out.push([[0,Math.cos(am),Math.sin(am)],[[-hx,r*Math.cos(a0),r*Math.sin(a0)],[hx,r*Math.cos(a0),r*Math.sin(a0)],[hx,r*Math.cos(a1),r*Math.sin(a1)],[-hx,r*Math.cos(a1),r*Math.sin(a1)]],1]);
      cap1.push([hx,r*Math.cos(a0),r*Math.sin(a0)]);cap2.push([-hx,r*Math.cos(a0),r*Math.sin(a0)])}
    out.push([[1,0,0],cap1],[[-1,0,0],cap2]);return out}
  return BOX.map(([n,vs])=>[n,vs.map(v=>[v[0]*hx,v[1]*hy,v[2]*hz])]);
}
function colStr(c,f,a){const k=v=>Math.max(0,Math.min(255,Math.round(v*255*f)));return`rgba(${k(c[0])},${k(c[1])},${k(c[2])},${a})`}
function draw(){
  const dpr=Math.min(2,window.devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;
  if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
  polys=[];
  if(!parts.length){cx.fillStyle='#2b3a4f';cx.font='600 14px Nunito,sans-serif';cx.textAlign='center';cx.fillText('Exécute ton script pour voir le monde en 3D',W/2,H/2);return}
  const {eye,f,r,u}=camBasis(),F=H/(2*Math.tan(0.42));
  const toC=w=>{const d=sub(w,eye);return[dot(d,r),dot(d,u),dot(d,f)]};
  const pr=c=>[W/2+c[0]*F/c[2],H/2-c[1]*F/c[2]];
  for(const p of parts){
    if(p.t>=1)continue;
    const R=p.R,W3=l=>[p.p[0]+R[0]*l[0]+R[1]*l[1]+R[2]*l[2],p.p[1]+R[3]*l[0]+R[4]*l[1]+R[5]*l[2],p.p[2]+R[6]*l[0]+R[7]*l[1]+R[8]*l[2]];
    const N3=l=>[R[0]*l[0]+R[1]*l[1]+R[2]*l[2],R[3]*l[0]+R[4]*l[1]+R[5]*l[2],R[6]*l[0]+R[7]*l[1]+R[8]*l[2]];
    const neon=p.m==='Neon',glass=p.m==='Glass',alpha=(1-p.t)*(glass?0.55:1);
    if(p.shape==='Ball'){const c=toC(p.p);if(c[2]<0.5)continue;const rad=Math.min(...p.s)/2;const sc=pr(c);
      polys.push({ball:true,x:sc[0],y:sc[1],r:rad*F/c[2],z:c[2],p,alpha,neon});continue}
    const isGround=p.n==='Baseplate',flat=p.s[1]<=1.5&&p.s[0]*p.s[2]>=300&&Math.abs(p.R[4])>0.99;
    for(const [ln,lv,smooth] of faces(p)){
      const n=N3(ln),ws=lv.map(W3);
      if(dot(n,sub(eye,ws[0]))<=0)continue;
      const cs=ws.map(toC);if(cs.some(c=>c[2]<0.3))continue;
      const sh=neon?1.1:0.52+0.5*Math.max(0,dot(n,LIGHT));
      polys.push({pts:cs.map(pr),z:flat?1e7-p.p[1]*1e3:cs.reduce((a,c)=>a+c[2],0)/cs.length,p,col:colStr(p.col,sh,alpha),neon,smooth,grid:isGround&&ln[1]>0.9?{W3,hx:p.s[0]/2,hz:p.s[2]/2,y:p.s[1]/2}:null});
    }
  }
  polys.sort((a,b)=>b.z-a.z);
  for(const q of polys){
    if(q.neon){cx.shadowColor=colStr(q.p.col,1,1);cx.shadowBlur=14}
    if(q.ball){const g=cx.createRadialGradient(q.x-q.r*.35,q.y-q.r*.35,q.r*.1,q.x,q.y,q.r);g.addColorStop(0,colStr(q.p.col,q.neon?1.2:1.15,q.alpha));g.addColorStop(1,colStr(q.p.col,q.neon?1:.55,q.alpha));cx.fillStyle=g;cx.beginPath();cx.arc(q.x,q.y,Math.max(0.5,q.r),0,7);cx.fill()}
    else{cx.beginPath();q.pts.forEach((s,i)=>i?cx.lineTo(s[0],s[1]):cx.moveTo(s[0],s[1]));cx.closePath();cx.fillStyle=q.col;cx.fill();
      if(!q.smooth){cx.shadowBlur=0;cx.strokeStyle='rgba(0,0,0,.22)';cx.lineWidth=.8;cx.stroke()}
      if(q.grid){cx.save();cx.clip();cx.strokeStyle='rgba(255,255,255,.09)';cx.lineWidth=1;cx.beginPath();const g=q.grid;
        for(let a=-g.hx;a<=g.hx;a+=4){line3(g.W3([a,g.y,-g.hz]),g.W3([a,g.y,g.hz]))}
        for(let a=-g.hz;a<=g.hz;a+=4){line3(g.W3([-g.hx,g.y,a]),g.W3([g.hx,g.y,a]))}
        cx.stroke();cx.restore()}}
    cx.shadowBlur=0;
  }
  function line3(a,b){const ca=toC(a),cb=toC(b);if(ca[2]<0.3||cb[2]<0.3)return;const pa=pr(ca),pb=pr(cb);cx.moveTo(pa[0],pa[1]);cx.lineTo(pb[0],pb[1])}
  if(sel!=null){cx.strokeStyle='#1e90ff';cx.lineWidth=2.2;
    for(const q of polys)if(q.p.id===sel){cx.beginPath();if(q.ball)cx.arc(q.x,q.y,q.r,0,7);else{q.pts.forEach((s,i)=>i?cx.lineTo(s[0],s[1]):cx.moveTo(s[0],s[1]));cx.closePath()}cx.stroke()}}
}
let raf=0;const need=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};
new ResizeObserver(need).observe(cv);
function pick(x,y){
  for(let i=polys.length-1;i>=0;i--){const q=polys[i];
    if(q.ball){if(Math.hypot(x-q.x,y-q.y)<=q.r)return q.p.id;continue}
    let ins=false;const P=q.pts;for(let a=0,b=P.length-1;a<P.length;b=a++){if((P[a][1]>y)!==(P[b][1]>y)&&x<(P[b][0]-P[a][0])*(y-P[a][1])/(P[b][1]-P[a][1])+P[a][0])ins=!ins}
    if(ins)return q.p.id}
  return null;
}
const ptrs=new Map();let drag=null;
fig.addEventListener('pointerdown',e=>{if(e.target.closest('.vtools,.lb'))return;fig.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);drag={x:e.clientX,y:e.clientY,moved:0,pan:e.shiftKey||e.button===2,d0:null}});
fig.addEventListener('pointermove',e=>{
  if(!drag||!ptrs.has(e.pointerId))return;
  const prev=ptrs.get(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);
  const dx=e.clientX-prev[0],dy=e.clientY-prev[1];drag.moved+=Math.abs(dx)+Math.abs(dy);
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(drag.d0)cam.dist=Math.max(4,Math.min(500,cam.dist*drag.d0/d));drag.d0=d}
  else if(drag.pan){const {r,u}=camBasis(),k=cam.dist*0.0018;for(let i=0;i<3;i++)cam.t[i]+=-dx*k*r[i]+dy*k*u[i]}
  else{cam.yaw-=dx*0.008;cam.pitch=Math.max(-0.2,Math.min(1.5,cam.pitch+dy*0.006))}
  cam.auto=false;need();
});
const endPtr=e=>{if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);
  if(drag&&drag.moved<5&&ptrs.size===0){const b=cv.getBoundingClientRect();select(pick(e.clientX-b.left,e.clientY-b.top))}
  if(ptrs.size===0)drag=null};
fig.addEventListener('pointerup',endPtr);fig.addEventListener('pointercancel',endPtr);
fig.addEventListener('contextmenu',e=>e.preventDefault());
fig.addEventListener('wheel',e=>{e.preventDefault();cam.dist=Math.max(4,Math.min(500,cam.dist*Math.exp(e.deltaY*0.0012)));cam.auto=false;need()},{passive:false});
$('#vRun').onclick=()=>run(false);
$('#vFit').onclick=()=>{fitCam();cam.yaw=-0.7;cam.pitch=0.55;need()};
$('#vTop').onclick=()=>{cam.pitch=1.5;cam.auto=false;need()};
$('#vIn').onclick=()=>{cam.dist=Math.max(4,cam.dist/1.25);cam.auto=false;need()};
$('#vOut').onclick=()=>{cam.dist=Math.min(500,cam.dist*1.25);cam.auto=false;need()};
$('#vBig').onclick=()=>{const b=$('.bench').classList.toggle('big');app.classList.toggle('bigview',b);if(b)window.scrollTo({top:0});$('#vBig').textContent=b?'Réduire':'Agrandir';need()};
$('#vPlay').onclick=()=>{setRealtime(!rtTimer)};
function setRealtime(on){
  if(rtTimer){clearInterval(rtTimer);rtTimer=null}
  $('#vPlay').setAttribute('aria-pressed',on);$('#vPlay').textContent=on?'⏸ Pause':'▶ Temps réel';
  if(!on||!E)return;
  if(!ran){run(false);return}
  rtTimer=setInterval(()=>{if(!E||!ran)return;E.exec('__runAll(__clock()+0.1)','=Partie');rtTick++;refreshWorld(rtTick%10!==0)},100);
}
function select(id){
  sel=id;need();
  document.querySelectorAll('#tree .sel').forEach(x=>x.classList.remove('sel'));
  const row=id!=null&&document.querySelector(`#tree [data-uid="${id}"]`);if(row){row.classList.add('sel');row.scrollIntoView({block:'nearest'})}
  showProps();
}
function showProps(){
  const box=$('#props'),r=rows.find(x=>x.id===sel);
  if(!r){box.innerHTML='<em>Clique sur une pièce de la scène ou de l\'explorateur pour voir ses propriétés.</em>';return}
  const f=n=>(Math.round(n*100)/100).toString(),V=a=>a.map(f).join(', ');
  const t=[['ClassName',r.c],['Name',r.n]];
  if(r.v!=='')t.push(['Value',r.v]);
  const p=parts.find(x=>x.id===sel);
  if(p){const R=p.R,dg=a=>a*180/Math.PI;
    const ox=dg(Math.asin(Math.max(-1,Math.min(1,-R[5])))),oy=dg(Math.atan2(R[2],R[8])),oz=dg(Math.atan2(R[3],R[4]));
    t.push(['Position',V(p.p)],['Size',V(p.s)],['Orientation',V([ox,oy,oz])],
      ['Color',`<span class="sw" style="background:${colStr(p.col,1,1)}"></span>${p.col.map(c=>Math.round(c*255)).join(', ')}`],
      ['Material',p.m],['Shape',p.shape],['Transparency',f(p.t)],['Anchored',p.an?'true':'false'],['CanCollide',p.cc?'true':'false'])}
  box.innerHTML=`<h4>Propriétés</h4><table>${t.map(([k,v])=>`<tr><td>${k}</td><td>${k==='Color'?v:esc(v)}</td></tr>`).join('')}</table>`;
}
$('#tree').addEventListener('click',e=>{const d=e.target.closest('[data-uid]');if(d)select(+d.dataset.uid)});
function refreshWorld(light){
  rows=E.dump();
  $('#clock').textContent='temps de jeu : '+fmtT(E.get('__now'));
  parts=parseParts(rows);
  if(cam.auto)fitCam();
  need();
  if(sel!=null&&!rows.some(r=>r.id===sel))sel=null;
  if(!light){
    $('#tree').innerHTML=rows.slice(0,400).map(r=>{const v=/Value$/.test(r.c)?'v':r.c;return`<div data-uid="${r.id}" class="${r.id===sel?'sel':''}" style="padding-left:${r.d*14}px"><s class="${esc(v)}"></s><span class="${r.d?'':'svc'}">${esc(r.n)}</span>${r.v!==''?`<em>= ${esc(r.v)}</em>`:''}</div>`}).join('')+(rows.length>400?'<em>…</em>':'');
    showProps();
  }
  const pl=[];let p=null,ls=false;
  for(const r of rows){if(r.d===1&&r.c==='Player'){p={n:r.n,s:{}};pl.push(p);ls=false}else if(p&&r.d===2){ls=r.n==='leaderstats'}else if(p&&r.d===3&&ls&&r.v!=='')p.s[r.n]=r.v;else if(r.d<=1)p=null}
  const cols=[...new Set(pl.flatMap(q=>Object.keys(q.s)))];
  const lb=$('#lb');
  if(cols.length){lb.style.display='block';lb.innerHTML=`<table><tr><th>Joueur</th>${cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr>${pl.map(q=>`<tr><td>${esc(q.n)}</td>${cols.map(c=>`<td>${esc(q.s[c]??'')}</td>`).join('')}</tr>`).join('')}</table>`}else lb.style.display='none';
}


if(!E){clearOut();line2('e','',"L'interpréteur Lua n'a pas pu se charger. Vérifie ta connexion puis recharge la page.")}
const h0=location.hash.slice(1);
if(!level()&&!L_(h0)&&h0!=='lexique'&&h0!=='projets'&&!h0.startsWith('proj-'))showLevels();
else show(h0||st.last||pathOf(level())[0]);
}
