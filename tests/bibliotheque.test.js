// Exécute chaque projet de la bibliothèque dans le simulateur et vérifie qu'aucune erreur ne survient,
// y compris après quelques actions simulées (contacts, temps qui passe, départ d'un joueur).
const fs=require('fs'),F=require('fengari');
const {Engine}=require('../src/engine.js');
const {BIBLIO,assemblerProjet}=require('../src/bibliotheque.js');
// projets de modélisation 3D (ajoutés par modelisation.js)
{const LESSONS=[],EXPL={},VOC={},NIVEAUX_PROJET=['Facile','Moyen','Difficile','Expert'];eval(fs.readFileSync(__dirname+'/../src/modelisation.js','utf8'));}
const E=Engine(F,fs.readFileSync(__dirname+'/../src/prelude.lua','utf8'));
let ko=0;
for(const p of BIBLIO){
  E.reset();E.start(assemblerProjet(p));
  for(const a of ['__toucherTout()','__runAll(__clock()+10)','__toucherTout()','__toucherTout()','__runAll(__clock()+20)','__ajouterJoueur("Joueur2") __runAll(__clock()+3)','__toucherTout()','local p=game.Players:GetPlayers()[1] if p then __quitter(p) end']){
    const e=E.exec(a,'=Action');if(e){E.out.push({k:'e',t:0,s:'[action] '+e});E.errs++}
  }
  const errs=E.out.filter(o=>o.k==='e'),prints=E.out.filter(o=>o.k==='p');
  console.log((errs.length?'ÉCHEC ':'ok    ')+p.niv.padEnd(9)+p.id.padEnd(24)+prints.length+' messages | '+prints.slice(0,2).map(o=>o.s).join(' / '));
  if(errs.length){ko++;console.log(errs.slice(0,4))}
}
process.exit(ko?1:0);
