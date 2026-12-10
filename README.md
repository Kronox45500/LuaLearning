# Atelier Luau

Application web pour apprendre le **Lua (Luau)** afin de créer des jeux **Roblox**. On choisit son niveau, on lit la leçon, on écrit du code dans l'éditeur et on l'exécute directement dans le navigateur, dans un mini-simulateur de Roblox (sortie, scène 3D isométrique, explorateur, classement).

## Les 8 parcours

| Niveau | Contenu |
|---|---|
| Débutant − / = / + | Toutes les bases du Lua, puis le scripting Roblox (+ « C'est quoi, programmer ? » pour Débutant −) |
| Intermédiaire − / = / + | Rappel express des bases, scripting Roblox, Lua intermédiaire |
| Avancé / Expert | Rappels express, puis concepts avancés (métatables, POO, erreurs et DataStore, coroutines, types Luau) |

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
  voc.js            vocabulaire par leçon et par niveau (−, =, +)
  ui.js             interface : niveaux, sommaire, exercices, scène, lexique
tests/
  solutions.test.js vérifie que chaque solution passe et que chaque code de départ échoue
```

## Développement

```bash
npm install        # fengari pour les tests, fengari-web pour local.html
python3 build.py   # régénère index.html et local.html
npm test           # exécute toutes les solutions dans le simulateur
```

## Limites du simulateur

Pas de physique (rien ne tombe), pas de rotations, d'interface graphique ni de son. Les annotations de type Luau sont acceptées mais pas vérifiées, et `continue` n'est pas pris en charge.
