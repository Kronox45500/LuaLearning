# RobloxLuauLearning

Application web pour apprendre le **Lua (Luau)** afin de créer des jeux **Roblox**. On choisit son niveau, on lit la leçon, on écrit du code dans l'éditeur et on l'exécute directement dans le navigateur, dans un mini-simulateur de Roblox (sortie, scène 3D isométrique, explorateur, classement).

## Les 8 parcours

| Niveau | Contenu |
|---|---|
| Débutant − / = / + | Toutes les bases en détail, Roblox, Lua intermédiaire, Lua avancé, modélisation 3D, projets (+ « C'est quoi, programmer ? » pour Débutant −) |
| Intermédiaire − / = / + | Rappel express des bases, Roblox, Lua intermédiaire, Lua avancé, modélisation 3D, projets |
| Avancé / Expert | Rappels express (bases, Roblox et Lua intermédiaire), Lua avancé, modélisation 3D, projets |

Tous les parcours mènent aux mêmes notions et aux mêmes projets ; seule la manière d'expliquer change. Chaque leçon s'ouvre sur une explication adaptée au niveau (« En clair », « L'essentiel », « En bref ») et se termine par son vocabulaire.

Projets guidés (leçons avec exercice) : gacha, obby avec checkpoints, niveaux et XP, système de manches, récompense quotidienne, combat avec temps de recharge.

## Bibliothèque de projets

21 projets complets à reprendre dans un jeu ou à utiliser comme base d'entraînement, chacun avec ses scripts (emplacement exact dans Roblox Studio, bouton Copier), une version exécutable dans l'atelier et trois défis :

| Difficulté | Projets |
|---|---|
| Facile | Brique mortelle, plateforme qui disparaît, pièces qui réapparaissent, pad de vitesse |
| Moyen | Porte payante, téléporteurs reliés, sauvegarde automatique des stats (DataStore), boutique avec RemoteEvent |
| Difficile | Œufs à familiers (gacha complet), manches avec arène et lobby, vagues d'ennemis |
| Expert | Inventaire orienté objet et sauvegardé, système de quêtes |
| Modélisation 3D | Pyramide, forêt low-poly, maison avec toit, escalier en colimaçon, château avec herse animée, ville procédurale, labyrinthe généré, grande roue animée |

Les projets de construction peuvent être collés dans la barre de commande de Studio pour garder les pièces dans la place.

## Vue 3D

La scène reproduit l'essentiel de Roblox Studio : rendu 3D en perspective avec rotations (CFrame) et formes (Block, Ball, Cylinder, WedgePart), caméra orbitale (glisser, molette, Maj + glisser), sélection d'une pièce avec fenêtre Propriétés, explorateur cliquable, mode Temps réel pour voir les animations (boucles, TweenService) et vue agrandie.

Le signe (−, =, +) règle le vocabulaire de programmation affiché dans chaque leçon : bases et rappels, vocabulaire plus poussé, ou vocabulaire avancé pour les développeurs. Avancé utilise le niveau « = », Expert le niveau « + ». Un lexique regroupe tous les termes du parcours.

## Utilisation

Ouvrir `index.html` dans un navigateur (il charge l'interpréteur [Fengari](https://fengari.io) depuis jsDelivr). Le fichier fonctionne aussi tel quel sur GitHub Pages.

La progression est enregistrée dans le navigateur (localStorage).

## Structure

```
index.html          page générée (ne pas modifier à la main)
build.py            assemble index.html à partir de src/
src/
  index.src.html    gabarit HTML + CSS
  prelude.lua       simulateur Roblox (Instances, événements, task, Players, DataStore, require…)
  engine.js         pont Fengari, transformations Luau → Lua 5.3, ModuleScripts (--!module)
  lessons.js        leçons de base et Roblox
  more.js           introduction, rappels express, leçons intermédiaires et avancées
  projets.js        projets de jeu (gacha, obby, XP, manches, quotidien, combat)
  expl.js           explication d'introduction par leçon et par niveau (−, =, +)
  voc.js            vocabulaire par leçon et par niveau (−, =, +)
  bibliotheque.js   bibliothèque de projets (scripts Studio, mise en place, simulation, défis)
  modelisation.js   leçons de modélisation 3D (CFrame, modèles) et projets de construction
  ui.js             interface : niveaux, sommaire, exercices, scène, lexique
tests/
  solutions.test.js vérifie que chaque solution passe et que chaque code de départ échoue
  bibliotheque.test.js exécute chaque projet de la bibliothèque avec des actions simulées
  ui_check.py       parcourt l'interface dans Chromium (Playwright) : 8 niveaux, encadrés, 33 exercices, 21 projets
```

## Développement

```bash
npm install        # fengari pour les tests, fengari-web pour local.html
python3 build.py   # régénère index.html et local.html
npm test           # exécute toutes les solutions et tous les projets dans le simulateur
python3 tests/ui_check.py   # test de l'interface (nécessite Playwright + Chromium)
```

## Limites du simulateur

Pas de physique (rien ne tombe), d'interface graphique ni de son. Les pièces sont rendues en 3D avec leurs rotations (CFrame) et leurs formes (Block, Ball, Cylinder, WedgePart). Les annotations de type Luau sont acceptées mais pas vérifiées, et `continue` n'est pas pris en charge.
