LESSONS.unshift(
{id:'programmer',mod:'Premiers pas',t:"C'est quoi, programmer ?",
h:`<p>Un ordinateur est très rapide, mais il ne devine rien : il suit des <b>instructions</b>, exactement comme elles sont écrites, une par une, dans l'ordre. Une liste d'instructions s'appelle un <b>programme</b>. Programmer, c'est écrire ces instructions dans une langue que l'ordinateur comprend : un <b>langage de programmation</b>.</p>
<p>Dans un jeu Roblox, les décors sont construits à la souris dans Roblox Studio. Mais tout ce qui <b>se passe</b> dans le jeu (une porte qui s'ouvre, des points qui s'ajoutent, de la lave qui fait perdre) est écrit dans des <b>scripts</b>, en langage <b>Luau</b>.</p>
<p>Dans Roblox Studio, trois fenêtres comptent pour scripter, et l'atelier les reproduit à droite :</p>
<ul><li><b>Script</b> : là où tu écris ton code ;</li><li><b>Sortie</b> (Output) : là où le jeu affiche ses messages et ses erreurs ;</li><li><b>Explorateur</b> (Explorer) : la liste de tout ce qui existe dans le jeu.</li></ul>
<p>Tu vas faire des erreurs, et c'est normal : tous les programmeurs en font chaque jour. Une erreur dans un programme s'appelle un <b>bug</b>. Le message rouge de la Sortie t'indique le numéro de la ligne et, dans l'atelier, une explication en français.</p>
<p>Chaque leçon suit la même méthode : lis l'explication, charge l'exemple dans l'éditeur et clique sur <b>Exécuter</b>, puis fais l'exercice et clique sur <b>Vérifier mon code</b>.</p>`,
ex:`-- Les lignes qui commencent par -- sont des notes pour les humains.
-- L'ordinateur les ignore.

print("Bonjour !")
print("Je suis un programme.")
print("Je m'exécute de haut en bas.")`,
x:{c:`Écris un programme de trois lignes qui affiche : ton pseudo, ton jeu Roblox préféré, puis <code>J'apprends le Lua</code>.`,
code:`-- Modifie les messages entre les guillemets
print("Mon pseudo")
`,out:['.','.',"apprends le Lua"],ind:`Il faut trois lignes <code>print("...")</code>. La dernière doit afficher <code>J'apprends le Lua</code>.`,
sol:`print("Builder2012")
print("Mon jeu préféré : Natural Disaster Survival")
print("J'apprends le Lua")`}},
{id:'rappel-bases',mod:'Rappels express',t:'Rappel express : les bases du Lua',
h:`<p>Un tour rapide de l'essentiel avant de passer à la suite. Si une notion te paraît floue, ouvre la leçon détaillée dans <b>Autres leçons</b>, en bas du sommaire.</p>
<pre>-- Variables et types
local nom = "Builder"       -- string
local vie = 100             -- number (un seul type de nombre)
local actif = true          -- boolean
local arme = nil            -- nil = rien
vie -= 10                   -- raccourci Luau (+=, -=, *=, /=, ..=)
print(nom .. " : " .. vie)  -- concaténation
print(\`{nom} : {vie}\`)      -- interpolation Luau

-- Conditions : seuls false et nil sont « faux »
if vie &lt;= 0 then
  print("perdu")
elseif vie &lt; 50 and actif then
  print("attention")
else
  print("ok")
end
-- comparaisons : ==  ~=  &lt;  &gt;  &lt;=  &gt;=     logique : and  or  not

-- Boucles
for i = 1, 10 do end          -- bornes incluses
for i = 10, 1, -1 do end      -- avec un pas
while vie &gt; 0 do vie -= 30 end
repeat vie += 1 until vie &gt;= 10

-- Fonctions
local function soigner(v, n)
  return math.min(v + n, 100)
end

-- Tables : listes (index à partir de 1) et dictionnaires
local liste = {"Épée", "Arc"}
table.insert(liste, "Potion")
print(#liste, liste[1])
for i, objet in ipairs(liste) do end
local joueur = {nom = "Bob", pv = 100}
for cle, valeur in pairs(joueur) do end</pre>
<p>Trois pièges classiques : <code>~=</code> (et non <code>!=</code>) pour « différent », les listes commencent à <b>1</b>, et une variable jamais déclarée vaut <code>nil</code> sans erreur, donc une faute de frappe passe inaperçue jusqu'au plantage.</p>`,
ex:`local inventaire = {"Épée", "Arc", "Potion"}
local stats = {force = 12, agilite = 8}

for i, objet in ipairs(inventaire) do
  print(i, objet)
end

local total = 0
for nom, valeur in pairs(stats) do
  total += valeur
end
print(\`Total des stats : {total}\`)`,
x:{c:`Écris la fonction <code>qualifies(scores, seuil)</code> : elle renvoie une liste des noms dont le score est supérieur ou égal au seuil. Le script affiche alors <code>3 joueurs qualifiés</code>.`,
code:`local scores = {Alice = 72, Bob = 35, Chloe = 90, Dylan = 50}

-- Écris qualifies(scores, seuil) ici


local liste = qualifies(scores, 50)
print(#liste .. " joueurs qualifiés")
`,out:['^3 joueurs qualifiés$'],ind:`Crée une liste vide, parcours <code>scores</code> avec <code>pairs</code>, ajoute le nom avec <code>table.insert</code> si <code>score >= seuil</code>, puis <code>return</code> la liste.`,
sol:`local scores = {Alice = 72, Bob = 35, Chloe = 90, Dylan = 50}

local function qualifies(scores, seuil)
  local resultat = {}
  for nom, score in pairs(scores) do
    if score >= seuil then
      table.insert(resultat, nom)
    end
  end
  return resultat
end

local liste = qualifies(scores, 50)
print(#liste .. " joueurs qualifiés")`}});

const _sbx=LESSONS.findIndex(l=>l.id==='bac-a-sable');
LESSONS.splice(_sbx,0,
{id:'rappel-roblox',mod:'Rappels express',t:'Rappel express : Roblox et Lua intermédiaire',
h:`<p>L'essentiel de l'API Roblox et du Lua intermédiaire, en une page. Chaque bloc a sa leçon détaillée dans <b>Autres leçons</b>.</p>
<pre>-- L'arbre : game &gt; services &gt; instances
local Players = game:GetService("Players")
local RS = game:GetService("ReplicatedStorage")
local porte = workspace:FindFirstChild("Porte")   -- nil si absent

-- Créer une pièce (Parent en dernier)
local p = Instance.new("Part")
p.Size = Vector3.new(4, 1, 4)
p.Position = Vector3.new(0, 5, 0)
p.Anchored = true
p.Color = Color3.fromRGB(255, 0, 0)
p.Parent = workspace

-- Événements
local connexion = p.Touched:Connect(function(hit)
  local player = Players:GetPlayerFromCharacter(hit.Parent)
  if player then print(player.Name) end
end)
connexion:Disconnect()

-- Classement : dossier "leaderstats" + IntValue dans le Player
-- Temps : task.wait(1), task.spawn(f), task.delay(5, f)
-- Client → serveur : remote:FireServer(...)
--   et côté serveur : remote.OnServerEvent:Connect(function(player, ...) end)</pre>
<p>Côté Lua intermédiaire : les fonctions sont des valeurs (callbacks, closures qui « se souviennent » de leurs variables), <code>table.sort(t, function(a, b) return a.score &gt; b.score end)</code> trie avec un comparateur, <code>s:upper()</code>, <code>s:split(" ")</code> et <code>string.format</code> manipulent du texte, et un <b>ModuleScript</b> renvoie une table que les autres scripts récupèrent avec <code>require</code>.</p>
<p>Une closure par joueur est souvent plus simple qu'une variable globale : par exemple une table <code>dejaPris[player] = true</code> retient qui a déjà pris un bonus.</p>`,
ex:`local Players = game:GetService("Players")

local function creerCompteur()
  local n = 0
  return function()
    n += 1
    return n
  end
end
local suivant = creerCompteur()

Players.PlayerAdded:Connect(function(player)
  print(\`{player.Name} est le joueur n°{suivant()}\`)
end)

task.wait(2)
__ajouterJoueur("Invite")  -- outil de l'atelier : simule une arrivée`,
x:{c:`Crée le <code>leaderstats</code> avec une IntValue <code>Points</code>. Quand un joueur touche <code>Bonus</code>, il gagne 5 points, mais <b>une seule fois par joueur</b> : chaque joueur peut le prendre une fois.`,
code:`local Players = game:GetService("Players")

local bonus = Instance.new("Part")
bonus.Name = "Bonus"
bonus.Size = Vector3.new(3, 3, 3)
bonus.Position = Vector3.new(-8, 1.5, 0)
bonus.Anchored = true
bonus.Color = Color3.fromRGB(0, 220, 255)
bonus.Material = Enum.Material.Neon
bonus.Parent = workspace

-- 1. leaderstats + Points pour chaque joueur

-- 2. +5 points au contact, une fois par joueur
`,lua:`local b = workspace:FindFirstChild("Bonus")
verifier(b, "La pièce « Bonus » n'est plus dans Workspace")
local p1 = game.Players:FindFirstChild("Joueur1")
verifier(p1:FindFirstChild("leaderstats") and p1.leaderstats:FindFirstChild("Points"), "Il manque leaderstats.Points dans le joueur")
__toucher(b, workspace:FindFirstChild("Baseplate"))
verifier(__errs == 0, "Ton code plante quand une pièce qui n'est pas un joueur touche le bonus")
__toucher(b) __toucher(b)
local v = p1.leaderstats.Points.Value
verifier(v == 5, "Joueur1 doit recevoir 5 points une seule fois (il en a " .. v .. ")")
local p2 = __ajouterJoueur("Joueur2")
__runAll(__clock() + 1)
__toucher(b, p2.Character.LeftFoot)
verifier(p2.leaderstats.Points.Value == 5, "Joueur2 aussi doit pouvoir prendre le bonus une fois (ne détruis pas la pièce)")`,
ind:`Garde une table <code>local dejaPris = {}</code>. Dans Touched : <code>local player = Players:GetPlayerFromCharacter(hit.Parent)</code>, puis <code>if player and not dejaPris[player] then</code>.`,
sol:`local Players = game:GetService("Players")

local bonus = Instance.new("Part")
bonus.Name = "Bonus"
bonus.Size = Vector3.new(3, 3, 3)
bonus.Position = Vector3.new(-8, 1.5, 0)
bonus.Anchored = true
bonus.Color = Color3.fromRGB(0, 220, 255)
bonus.Material = Enum.Material.Neon
bonus.Parent = workspace

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local points = Instance.new("IntValue")
  points.Name = "Points"
  points.Parent = stats
end)

local dejaPris = {}
bonus.Touched:Connect(function(hit)
  local player = Players:GetPlayerFromCharacter(hit.Parent)
  if player and not dejaPris[player] then
    dejaPris[player] = true
    player.leaderstats.Points.Value += 5
  end
end)`}},

{id:'tables-avancees',mod:'Lua intermédiaire',t:'Tables avancées',
h:`<p>Dans un vrai jeu, les données sont rarement de simples listes : un inventaire est une liste de <b>tables</b>, un classement une liste de joueurs avec un score…</p>
<pre>local armes = {
  {nom = "Épée", degats = 15},
  {nom = "Dague", degats = 8},
}
print(armes[1].nom)   -- Épée</pre>
<p><b>Trier</b> : <code>table.sort(liste)</code> trie des nombres ou des textes. Pour trier des tables, donne une fonction qui dit si <code>a</code> doit passer avant <code>b</code> :</p>
<pre>table.sort(armes, function(a, b)
  return a.degats &gt; b.degats   -- du plus fort au plus faible
end)</pre>
<p><code>table.concat(liste, ", ")</code> colle les éléments d'une liste de textes. <code>table.find(liste, valeur)</code> renvoie la position d'un élément (Luau).</p>
<p><b>Copie ou même table ?</b> <code>local b = a</code> ne copie pas : <code>a</code> et <code>b</code> désignent la <b>même</b> table. Pour une copie, utilise <code>table.clone(a)</code> (Luau).</p>
<p><b>Supprimer en parcourant</b> : <code>table.remove</code> décale les éléments suivants. Parcours donc la liste <b>à l'envers</b> : <code>for i = #liste, 1, -1 do</code>.</p>`,
ex:`local a = {1, 2, 3}
local b = a          -- même table !
b[1] = 99
print(a[1])          -- 99

local noms = {"Zoé", "Adam", "Léo"}
table.sort(noms)
print(table.concat(noms, " / "))

local nombres = {5, 12, 7, 20, 3}
for i = #nombres, 1, -1 do
  if nombres[i] < 10 then
    table.remove(nombres, i)
  end
end
print(table.concat(nombres, ", "))`,
x:{c:`Trie les joueurs du meilleur au moins bon score et affiche <code>1. Chloe (90)</code>, etc. Retire ensuite les joueurs sous 50 et affiche les noms restants séparés par une virgule : <code>Chloe, Alice, Dylan</code>.`,
code:`local joueurs = {
  {nom = "Alice", score = 72},
  {nom = "Bob", score = 35},
  {nom = "Chloe", score = 90},
  {nom = "Dylan", score = 50},
}

-- 1. Trie du meilleur au moins bon

-- 2. Affiche "1. Chloe (90)", "2. Alice (72)"...

-- 3. Retire les joueurs sous 50, puis affiche "Chloe, Alice, Dylan"
`,out:['^1\\. Chloe \\(90\\)$','^2\\. Alice \\(72\\)$','^3\\. Dylan \\(50\\)$','^4\\. Bob \\(35\\)$','^Chloe, Alice, Dylan$'],
ind:`<code>table.sort(joueurs, function(a, b) return a.score > b.score end)</code>. Pour retirer : boucle à l'envers. Pour afficher : construis une liste de noms puis <code>table.concat(noms, ", ")</code>.`,
sol:`local joueurs = {
  {nom = "Alice", score = 72},
  {nom = "Bob", score = 35},
  {nom = "Chloe", score = 90},
  {nom = "Dylan", score = 50},
}

table.sort(joueurs, function(a, b)
  return a.score > b.score
end)

for i, j in ipairs(joueurs) do
  print(i .. ". " .. j.nom .. " (" .. j.score .. ")")
end

for i = #joueurs, 1, -1 do
  if joueurs[i].score < 50 then
    table.remove(joueurs, i)
  end
end

local noms = {}
for _, j in ipairs(joueurs) do
  table.insert(noms, j.nom)
end
print(table.concat(noms, ", "))`}},

{id:'fonctions-avancees',mod:'Lua intermédiaire',t:'Fonctions avancées et closures',
h:`<p>En Lua, une fonction est une <b>valeur</b> comme une autre : on peut la ranger dans une variable, la passer à une autre fonction ou la renvoyer. Tu le fais déjà avec <code>:Connect(function(hit) ... end)</code>.</p>
<pre>local function appliquer(liste, f)
  for i, v in ipairs(liste) do
    liste[i] = f(v)
  end
end
appliquer(prix, function(p) return p * 2 end)</pre>
<p>Une <b>closure</b> est une fonction qui se souvient des variables qui existaient autour d'elle quand elle a été créée, même après la fin de la fonction qui l'a créée :</p>
<pre>local function creerMinuteur(nom)
  local secondes = 0
  return function()
    secondes += 1
    print(nom, secondes)
  end
end</pre>
<p><b>Nombre variable d'arguments</b> : <code>...</code> reçoit tous les arguments. <code>select("#", ...)</code> les compte et <code>{...}</code> les range dans une table. Une fonction peut aussi <b>renvoyer plusieurs valeurs</b> : <code>return min, max</code>, récupérées avec <code>local a, b = f()</code>.</p>`,
ex:`local function minMax(...)
  local valeurs = {...}
  local mn, mx = math.huge, -math.huge
  for _, v in ipairs(valeurs) do
    mn = math.min(mn, v)
    mx = math.max(mx, v)
  end
  return mn, mx
end

local petit, grand = minMax(4, 9, 1, 7)
print(petit, grand)

local function multiplicateur(n)
  return function(x) return x * n end
end
local triple = multiplicateur(3)
print(triple(14))`,
x:{c:`Écris <code>creerCompteur(depart)</code>, qui renvoie une fonction : à chaque appel, elle ajoute 1 et renvoie la nouvelle valeur. Puis <code>somme(...)</code>, qui additionne tous ses arguments (0 s'il n'y en a aucun).`,
code:`local function creerCompteur(depart)
  -- renvoie une fonction qui ajoute 1 et renvoie la nouvelle valeur
end

local function somme(...)
  -- additionne tous les nombres reçus
end

local c1 = creerCompteur(10)
local c2 = creerCompteur(0)
print(c1(), c1(), c2())   -- 11 12 1
print(somme(1, 2, 3, 4))  -- 10
print(somme())            -- 0
`,out:['^11 12 1$','^10$','^0$'],ind:`Dans <code>creerCompteur</code> : <code>local n = depart</code> puis <code>return function() n += 1 return n end</code>. Dans <code>somme</code> : <code>for _, v in ipairs({...}) do</code>.`,
sol:`local function creerCompteur(depart)
  local n = depart
  return function()
    n += 1
    return n
  end
end

local function somme(...)
  local total = 0
  for _, v in ipairs({...}) do
    total += v
  end
  return total
end

local c1 = creerCompteur(10)
local c2 = creerCompteur(0)
print(c1(), c1(), c2())
print(somme(1, 2, 3, 4))
print(somme())`}},

{id:'chaines',mod:'Lua intermédiaire',t:'Chaînes de caractères',
h:`<p>Le texte est partout dans un jeu : noms, messages, commandes de chat, affichage du score. Les fonctions de chaînes s'appellent avec deux-points :</p>
<pre>local s = "Bonjour Roblox"
print(s:upper())          -- BONJOUR ROBLOX
print(s:lower(), #s)      -- longueur : 14
print(s:sub(1, 7))        -- Bonjour (du 1er au 7e caractère)
print(s:find("Roblox", 1, true))  -- 9  14
print(s:rep(2, " "))
print(("a,b,c"):split(","))       -- table {"a", "b", "c"} (Luau)</pre>
<p><code>string.format</code> construit un texte à partir d'un modèle : <code>%d</code> pour un entier, <code>%.1f</code> pour un nombre à 1 décimale, <code>%s</code> pour du texte. Exemple : <code>string.format("%s : %d PV", nom, vie)</code>.</p>
<p>Les <b>motifs</b> (patterns) permettent de chercher des formes de texte : <code>%d</code> un chiffre, <code>%a</code> une lettre, <code>%s</code> un espace, <code>%S</code> tout sauf un espace, <code>+</code> « un ou plusieurs ». Les parenthèses <b>capturent</b> un morceau :</p>
<pre>local nom, age = ("Alex 14"):match("^(%a+) (%d+)$")
local propre = ("a  b   c"):gsub("%s+", " ")
for mot in ("un deux trois"):gmatch("%a+") do print(mot) end</pre>
<p><code>tonumber("50")</code> convertit un texte en nombre, et renvoie <code>nil</code> si c'est impossible.</p>`,
ex:`local vie, max = 73.456, 100
print(string.format("Vie : %.1f / %d", vie, max))

local message = "  /tp   Joueur1  "
local propre = message:gsub("^%s+", ""):gsub("%s+$", "")
print("[" .. propre .. "]")

local mots = propre:split(" ")
print(#mots, mots[1])

for chiffre in ("a1b22c333"):gmatch("%d+") do
  print(chiffre)
end`,
x:{c:`Écris <code>analyser(message)</code> pour une commande de chat. <code>/donner Joueur1 50</code> affiche <code>Donner 50 pièces à Joueur1</code>. Si la quantité n'est pas un nombre, affiche <code>Quantité invalide</code>. Sinon, affiche <code>Ce n'est pas une commande</code>.`,
code:`local function analyser(message)
  -- ton code ici
end

analyser("/donner Joueur1 50")
analyser("/donner Bob abc")
analyser("salut tout le monde")
`,out:['^Donner 50 pièces à Joueur1$','^Quantité invalide$',"^Ce n.est pas une commande$"],
ind:`<code>local nom, qte = message:match("^/donner%s+(%S+)%s+(%S+)$")</code>. Si <code>nom</code> vaut nil, ce n'est pas une commande. Puis <code>tonumber(qte)</code>.`,
sol:`local function analyser(message)
  local nom, qte = message:match("^/donner%s+(%S+)%s+(%S+)$")
  if not nom then
    print("Ce n'est pas une commande")
    return
  end
  local n = tonumber(qte)
  if not n then
    print("Quantité invalide")
    return
  end
  print(string.format("Donner %d pièces à %s", n, nom))
end

analyser("/donner Joueur1 50")
analyser("/donner Bob abc")
analyser("salut tout le monde")`}},

{id:'modules',mod:'Lua intermédiaire',t:'ModuleScripts et require',
h:`<p>Quand un jeu grandit, tout mettre dans un seul script devient ingérable. Un <b>ModuleScript</b> est un script spécial qui <b>renvoie une valeur</b>, presque toujours une table de fonctions et de réglages. Les autres scripts la récupèrent avec <code>require</code>.</p>
<pre>-- ModuleScript « Config » dans ReplicatedStorage
local Config = {}
Config.VIE_MAX = 100
function Config.estVivant(vie)
  return vie &gt; 0
end
return Config

-- Dans un Script ou un LocalScript
local Config = require(game.ReplicatedStorage.Config)
print(Config.VIE_MAX)</pre>
<p>Un module n'est exécuté qu'<b>une seule fois</b> : les <code>require</code> suivants renvoient la même table. C'est pratique pour partager des réglages ou un état. Un module rangé dans <code>ReplicatedStorage</code> est accessible au serveur et aux clients ; dans <code>ServerScriptService</code>, il reste réservé au serveur.</p>
<p><b>Dans l'atelier</b>, une ligne <code>--!module Nom</code> commence un nouveau ModuleScript nommé <code>Nom</code>, rangé dans ReplicatedStorage. Tout ce qui est au-dessus de la première ligne <code>--!module</code> est ton Script principal.</p>`,
ex:`local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Maths = require(ReplicatedStorage.Maths)

print(Maths.doubler(21))
print(Maths.PI_APPROX)
print(require(ReplicatedStorage.Maths) == Maths)  -- même table

--!module Maths
local Maths = {}
Maths.PI_APPROX = 3.14

function Maths.doubler(n)
  return n * 2
end

return Maths`,
x:{c:`Complète le module <code>Boutique</code> : une table de prix (Epee 50, Bouclier 30), <code>Boutique.prixDe(objet)</code> qui renvoie le prix ou nil, et <code>Boutique.peutAcheter(pieces, objet)</code> qui renvoie true ou false (false pour un objet inconnu).`,
code:`local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Boutique = require(ReplicatedStorage.Boutique)

print(Boutique.prixDe("Epee"))              -- 50
print(Boutique.peutAcheter(40, "Bouclier")) -- true
print(Boutique.peutAcheter(40, "Epee"))     -- false
print(Boutique.prixDe("Dragon"))            -- nil

--!module Boutique
local Boutique = {}

-- Ajoute les prix et les fonctions ici

return Boutique
`,out:['^50$','^true$','^false$','^nil$'],ind:`<code>local PRIX = {Epee = 50, Bouclier = 30}</code>, puis <code>function Boutique.prixDe(objet) return PRIX[objet] end</code>. Pour peutAcheter : <code>local p = PRIX[objet]</code> et <code>return p ~= nil and pieces >= p</code>.`,
sol:`local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Boutique = require(ReplicatedStorage.Boutique)

print(Boutique.prixDe("Epee"))
print(Boutique.peutAcheter(40, "Bouclier"))
print(Boutique.peutAcheter(40, "Epee"))
print(Boutique.prixDe("Dragon"))

--!module Boutique
local Boutique = {}

local PRIX = {Epee = 50, Bouclier = 30}

function Boutique.prixDe(objet)
  return PRIX[objet]
end

function Boutique.peutAcheter(pieces, objet)
  local prix = PRIX[objet]
  return prix ~= nil and pieces >= prix
end

return Boutique`}},

{id:'metatables',mod:'Lua avancé',t:'Métatables',
h:`<p>Une <b>métatable</b> est une table attachée à une autre, qui change son comportement : ce qui se passe quand on lit une clé absente, quand on additionne deux tables, quand on l'affiche… Les fonctions qu'elle contient s'appellent des <b>métaméthodes</b>.</p>
<pre>local defauts = {vie = 100, vitesse = 16}
local joueur = setmetatable({}, {__index = defauts})
print(joueur.vie)      -- 100 : clé absente, on cherche dans defauts</pre>
<p>Les métaméthodes les plus utiles :</p>
<ul><li><code>__index</code> : clé absente (une table de secours ou une fonction) ;</li><li><code>__newindex</code> : écriture d'une nouvelle clé, pour bloquer ou surveiller ;</li><li><code>__add</code>, <code>__sub</code>, <code>__mul</code>, <code>__eq</code>, <code>__lt</code>, <code>__le</code> : opérateurs ;</li><li><code>__tostring</code> : texte affiché par <code>print</code> et <code>tostring</code> ;</li><li><code>__call</code> : appeler la table comme une fonction ;</li><li><code>__len</code> : résultat de <code>#</code>.</li></ul>
<p><code>rawget(t, k)</code> et <code>rawset(t, k, v)</code> contournent les métaméthodes. Sur Roblox, les Instances ont leur propre métatable verrouillée : on utilise les métatables pour ses propres tables.</p>`,
ex:`-- Une table en lecture seule
local function lectureSeule(t)
  return setmetatable({}, {
    __index = t,
    __newindex = function(_, cle)
      error("Impossible de modifier " .. tostring(cle), 2)
    end,
  })
end

local CONFIG = lectureSeule({VIE_MAX = 100})
print(CONFIG.VIE_MAX)
local ok, err = pcall(function() CONFIG.VIE_MAX = 999 end)
print(ok, err)

-- Une table qu'on peut appeler
local de = setmetatable({}, {__call = function(_, faces) return math.random(1, faces) end})
print("Dé :", de(6))`,
x:{c:`Ajoute à <code>Vecteur2</code> les métaméthodes <code>__add</code> (additionne x et y), <code>__tostring</code> (affiche <code>(x, y)</code>) et <code>__eq</code> (deux vecteurs sont égaux si x et y le sont).`,
code:`local Vecteur2 = {}
Vecteur2.__index = Vecteur2

function Vecteur2.new(x, y)
  return setmetatable({x = x, y = y}, Vecteur2)
end

-- 1. __add   2. __tostring   3. __eq


local a = Vecteur2.new(1, 2)
local b = Vecteur2.new(3, 4)
print(a + b)                    -- (4, 6)
print(a == Vecteur2.new(1, 2))  -- true
print(tostring(b))              -- (3, 4)
`,out:['^\\(4, 6\\)$','^true$','^\\(3, 4\\)$'],ind:`<code>function Vecteur2.__add(a, b) return Vecteur2.new(a.x + b.x, a.y + b.y) end</code>. Même principe pour <code>__eq</code>, et <code>__tostring</code> renvoie <code>"(" .. v.x .. ", " .. v.y .. ")"</code>.`,
sol:`local Vecteur2 = {}
Vecteur2.__index = Vecteur2

function Vecteur2.new(x, y)
  return setmetatable({x = x, y = y}, Vecteur2)
end

function Vecteur2.__add(a, b)
  return Vecteur2.new(a.x + b.x, a.y + b.y)
end

function Vecteur2.__tostring(v)
  return "(" .. v.x .. ", " .. v.y .. ")"
end

function Vecteur2.__eq(a, b)
  return a.x == b.x and a.y == b.y
end

local a = Vecteur2.new(1, 2)
local b = Vecteur2.new(3, 4)
print(a + b)
print(a == Vecteur2.new(1, 2))
print(tostring(b))`}},

{id:'poo',mod:'Lua avancé',t:'Programmation orientée objet',
h:`<p>Lua n'a pas de mot-clé <code>class</code>, mais les métatables permettent d'en fabriquer. Une <b>classe</b> est une table de méthodes ; chaque <b>objet</b> est une table de données dont la métatable renvoie vers la classe grâce à <code>__index</code>.</p>
<pre>local Ennemi = {}
Ennemi.__index = Ennemi

function Ennemi.new(nom, vie)          -- constructeur
  local self = setmetatable({}, Ennemi)
  self.nom = nom
  self.vie = vie
  return self
end

function Ennemi:subir(degats)          -- méthode : « : » ajoute self
  self.vie -= degats
end

local gob = Ennemi.new("Gobelin", 30)
gob:subir(10)                          -- même chose que Ennemi.subir(gob, 10)</pre>
<p><b>Héritage</b> : la classe enfant cherche dans la classe parente ce qu'elle n'a pas.</p>
<pre>local Boss = setmetatable({}, {__index = Ennemi})
Boss.__index = Boss

function Boss.new(nom, vie, phase)
  local self = Ennemi.new(nom, vie)    -- « super » constructeur
  setmetatable(self, Boss)
  self.phase = phase
  return self
end

function Boss:subir(degats)            -- redéfinition
  Ennemi.subir(self, degats / 2)       -- appel de la version parente
end</pre>
<p>Sur Roblox, on range généralement chaque classe dans son propre ModuleScript.</p>`,
ex:`local Ennemi = {}
Ennemi.__index = Ennemi

function Ennemi.new(nom, vie)
  local self = setmetatable({}, Ennemi)
  self.nom = nom
  self.vie = vie
  return self
end

function Ennemi:subir(degats)
  self.vie = math.max(self.vie - degats, 0)
  print(\`{self.nom} : {self.vie} PV\`)
end

function Ennemi:estVivant()
  return self.vie > 0
end

local gob = Ennemi.new("Gobelin", 30)
gob:subir(12)
gob:subir(25)
print(gob:estVivant())`,
x:{c:`Crée la classe <code>Arc</code>, qui hérite d'<code>Arme</code>. <code>Arc.new(nom, degats, fleches)</code> est son constructeur. <code>Arc:attaquer(cible)</code> retire une flèche et appelle l'attaque d'Arme s'il en reste ; sinon, elle affiche <code>Plus de flèches !</code>.`,
code:`local Arme = {}
Arme.__index = Arme

function Arme.new(nom, degats)
  local self = setmetatable({}, Arme)
  self.nom = nom
  self.degats = degats
  return self
end

function Arme:attaquer(cible)
  print(self.nom .. " inflige " .. self.degats .. " à " .. cible)
end

-- Classe Arc ici


local arc = Arc.new("Arc long", 12, 2)
arc:attaquer("Gobelin")
arc:attaquer("Orc")
arc:attaquer("Troll")
print(arc.fleches)
`,out:['^Arc long inflige 12 à Gobelin$','^Arc long inflige 12 à Orc$','^Plus de flèches !$','^0$'],
ind:`<code>local Arc = setmetatable({}, {__index = Arme})</code> et <code>Arc.__index = Arc</code>. Dans <code>Arc:attaquer</code>, appelle la version parente avec <code>Arme.attaquer(self, cible)</code>.`,
sol:`local Arme = {}
Arme.__index = Arme

function Arme.new(nom, degats)
  local self = setmetatable({}, Arme)
  self.nom = nom
  self.degats = degats
  return self
end

function Arme:attaquer(cible)
  print(self.nom .. " inflige " .. self.degats .. " à " .. cible)
end

local Arc = setmetatable({}, {__index = Arme})
Arc.__index = Arc

function Arc.new(nom, degats, fleches)
  local self = Arme.new(nom, degats)
  setmetatable(self, Arc)
  self.fleches = fleches
  return self
end

function Arc:attaquer(cible)
  if self.fleches > 0 then
    self.fleches -= 1
    Arme.attaquer(self, cible)
  else
    print("Plus de flèches !")
  end
end

local arc = Arc.new("Arc long", 12, 2)
arc:attaquer("Gobelin")
arc:attaquer("Orc")
arc:attaquer("Troll")
print(arc.fleches)`}},

{id:'erreurs',mod:'Lua avancé',t:'Erreurs, pcall et sauvegardes',
h:`<p><code>error("message")</code> déclenche une erreur qui arrête le thread en cours. <code>assert(condition, "message")</code> fait de même si la condition est fausse. Pour <b>attraper</b> une erreur au lieu de planter, on appelle la fonction avec <code>pcall</code> (appel protégé) :</p>
<pre>local ok, resultat = pcall(fonctionRisquee, arg1, arg2)
if ok then
  -- resultat = ce que la fonction a renvoyé
else
  warn("Erreur : " .. resultat)   -- resultat = le message
end</pre>
<p>Tout ce qui passe par Internet peut échouer : c'est le cas des <b>DataStores</b>, qui sauvegardent les données des joueurs entre deux parties. Leurs méthodes <code>GetAsync</code>, <code>SetAsync</code>, <code>UpdateAsync</code> et <code>IncrementAsync</code> doivent toujours être protégées par <code>pcall</code>, et l'on réessaie quelques fois en attendant un peu entre deux essais.</p>
<pre>local store = game:GetService("DataStoreService"):GetDataStore("Sauvegardes")
local ok, err = pcall(function()
  store:SetAsync("joueur_" .. player.UserId, 42)
end)</pre>
<p>On sauvegarde quand le joueur part (<code>Players.PlayerRemoving</code>). Dans l'atelier, le DataStore est simulé en mémoire ; le bouton <b>Joueur1 quitte</b> déclenche PlayerRemoving. <code>xpcall(f, debug.traceback)</code> donne en plus la pile d'appels.</p>`,
ex:`local function diviser(a, b)
  if b == 0 then
    error("division par zéro !")
  end
  return a / b
end

print(pcall(diviser, 10, 2))
print(pcall(diviser, 1, 0))

local ok, err = pcall(function()
  assert(type("x") == "number", "un nombre était attendu")
end)
print(ok, err)`,
x:{c:`Quand un joueur quitte la partie, sauvegarde ses <code>Pieces</code> sous la clé <code>"joueur_" .. player.UserId</code>, avec <code>pcall</code>, en réessayant jusqu'à 3 fois (<code>task.wait(1)</code> entre deux essais). Le test simule deux pannes de suite.`,
code:`local Players = game:GetService("Players")
local DataStoreService = game:GetService("DataStoreService")
local store = DataStoreService:GetDataStore("Sauvegardes")

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Parent = stats

  local ok, valeur = pcall(function()
    return store:GetAsync("joueur_" .. player.UserId)
  end)
  if ok then
    pieces.Value = valeur or 0
  else
    warn("Chargement impossible : " .. valeur)
  end
end)

-- Sauvegarde quand le joueur quitte (3 essais maximum)
`,lua:`local p = game.Players:FindFirstChild("Joueur1")
p.leaderstats.Pieces.Value = 42
__dsPanne = 2
__quitter(p)
verifier(__errs == 0, "Une erreur du DataStore n'a pas été attrapée : protège SetAsync avec pcall")
local v = __dsData.Sauvegardes and __dsData.Sauvegardes["joueur_1001"]
verifier(v ~= nil, "Rien n'a été sauvegardé : après un échec, réessaies-tu bien (3 essais) ?")
verifier(v == 42, "La valeur sauvegardée devrait être 42 (trouvé : " .. tostring(v) .. ")")`,
ind:`<code>Players.PlayerRemoving:Connect(function(player) ... end)</code>. Dedans : <code>for essai = 1, 3 do</code>, un <code>pcall</code> autour de <code>store:SetAsync(cle, player.leaderstats.Pieces.Value)</code>, <code>return</code> si c'est réussi, sinon <code>task.wait(1)</code>.`,
sol:`local Players = game:GetService("Players")
local DataStoreService = game:GetService("DataStoreService")
local store = DataStoreService:GetDataStore("Sauvegardes")

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Parent = stats

  local ok, valeur = pcall(function()
    return store:GetAsync("joueur_" .. player.UserId)
  end)
  if ok then
    pieces.Value = valeur or 0
  else
    warn("Chargement impossible : " .. valeur)
  end
end)

Players.PlayerRemoving:Connect(function(player)
  local cle = "joueur_" .. player.UserId
  local valeur = player.leaderstats.Pieces.Value
  for essai = 1, 3 do
    local ok, err = pcall(function()
      store:SetAsync(cle, valeur)
    end)
    if ok then
      print("Sauvegarde réussie")
      return
    end
    warn("Essai " .. essai .. " raté : " .. err)
    task.wait(1)
  end
  warn("Échec de la sauvegarde")
end)`}},

{id:'coroutines',mod:'Lua avancé',t:'Coroutines',
h:`<p>Une <b>coroutine</b> est une fonction qui peut se mettre en pause au milieu de son travail (<code>coroutine.yield</code>), puis reprendre plus tard exactement où elle s'était arrêtée (<code>coroutine.resume</code>).</p>
<pre>local co = coroutine.create(function()
  print("étape 1")
  coroutine.yield()
  print("étape 2")
end)
coroutine.resume(co)   -- étape 1, puis pause
coroutine.resume(co)   -- étape 2, puis fin
print(coroutine.status(co))   -- dead</pre>
<p>Les valeurs passent dans les deux sens : ce qui est donné à <code>yield</code> ressort de <code>resume</code>, et inversement. <code>coroutine.wrap(f)</code> crée une coroutine qu'on reprend en l'appelant simplement comme une fonction : idéal pour un <b>générateur</b> qu'on parcourt avec <code>for ... in</code>.</p>
<p>Roblox s'appuie sur ce mécanisme : <code>task.wait</code> met le thread en pause et l'ordonnanceur le reprend plus tard ; <code>task.spawn</code> lance une fonction dans une nouvelle coroutine. Dans tes scripts Roblox, préfère la bibliothèque <code>task</code> pour le temps, et garde <code>coroutine</code> pour les générateurs et les machines à états. (Dans l'atelier, n'appelle pas <code>task.wait</code> à l'intérieur de tes propres coroutines.)</p>`,
ex:`local co = coroutine.create(function(a)
  print("Démarrage avec", a)
  local b = coroutine.yield("pause 1")
  print("Reprise avec", b)
  return "terminé"
end)

print(coroutine.status(co))
print(coroutine.resume(co, "A"))
print(coroutine.resume(co, "B"))
print(coroutine.status(co))`,
x:{c:`Écris <code>vagues(n)</code> : un générateur fait avec <code>coroutine.wrap</code> qui produit, pour chaque vague <code>i</code> de 1 à n, le numéro <code>i</code> et le nombre d'ennemis <code>i * 3</code>.`,
code:`local function vagues(n)
  -- renvoie un générateur (coroutine.wrap)
end

for numero, ennemis in vagues(3) do
  print("Vague " .. numero .. " : " .. ennemis .. " ennemis")
end
print("Toutes les vagues sont passées")
`,out:['^Vague 1 : 3 ennemis$','^Vague 2 : 6 ennemis$','^Vague 3 : 9 ennemis$','^Toutes les vagues sont passées$'],
ind:`<code>return coroutine.wrap(function() for i = 1, n do coroutine.yield(i, i * 3) end end)</code>. Quand la coroutine se termine sans rien renvoyer, la boucle <code>for</code> s'arrête.`,
sol:`local function vagues(n)
  return coroutine.wrap(function()
    for i = 1, n do
      coroutine.yield(i, i * 3)
    end
  end)
end

for numero, ennemis in vagues(3) do
  print("Vague " .. numero .. " : " .. ennemis .. " ennemis")
end
print("Toutes les vagues sont passées")`}},

{id:'types',mod:'Lua avancé',t:'Types Luau et bonnes pratiques',
h:`<p>Luau ajoute au Lua un système de <b>types optionnels</b>. Les annotations n'empêchent pas le code de tourner, mais Roblox Studio (Script Analysis) souligne les incohérences <b>avant</b> l'exécution. Avec <code>--!strict</code> en première ligne, la vérification devient complète.</p>
<pre>--!strict
local vie: number = 100
local nom: string? = nil                  -- ? : peut être nil
local id: string | number = 42            -- union

type Arme = {nom: string, degats: number}

local function frapper(a: Arme, cible: Humanoid): boolean
  cible:TakeDamage(a.degats)
  return cible.Health &lt;= 0
end

local function premier&lt;T&gt;(liste: {T}): T?  -- générique
  return liste[1]
end

local p = workspace:FindFirstChild("Lave") :: BasePart  -- cast</pre>
<p>Bonnes pratiques des scripts Roblox :</p>
<ul><li><code>game:GetService</code> en haut du script, dans des variables locales ;</li><li>un <code>task.wait</code> dans chaque boucle infinie, ou un événement à la place d'une boucle qui vérifie sans arrêt ;</li><li><code>:Disconnect()</code> les connexions devenues inutiles, et <code>:Destroy()</code> ce que tu ne gardes pas ;</li><li>des retours anticipés (<code>if not player then return end</code>) plutôt que des <code>if</code> imbriqués ;</li><li>le serveur vérifie tout ce qui vient du client.</li></ul>
<p>Dans l'atelier, les annotations sont acceptées mais pas vérifiées.</p>`,
ex:`--!strict
type Arme = {
  nom: string,
  degats: number,
  rarete: string?,
}

local function creerArme(nom: string, degats: number): Arme
  return {nom = nom, degats = degats}
end

local function premier<T>(liste: {T}): T?
  return liste[1]
end

local epee: Arme = creerArme("Épée", 15)
local lettre = premier({"a", "b"}) :: string
print(epee.nom, epee.degats, epee.rarete)
print(lettre)`,
x:{c:`Déclare le type <code>Joueur = {nom: string, niveau: number}</code>. Annote ensuite <code>moyenne</code> avec <code>(notes: {number}): number</code> et <code>decrire</code> avec <code>(j: Joueur): string</code>.`,
code:`--!strict

-- 1. Déclare le type Joueur

-- 2. Annote les paramètres et le retour de ces fonctions
local function moyenne(notes)
  if #notes == 0 then return 0 end
  local total = 0
  for _, n in notes do
    total += n
  end
  return total / #notes
end

local function decrire(j)
  return \`{j.nom} (niveau {j.niveau})\`
end

print(moyenne({12, 15, 18}))
print(moyenne({}))
print(decrire({nom = "Builder", niveau = 7}))
`,out:['^15$','^0$','^Builder \\(niveau 7\\)$'],
src:[['type\\s+Joueur\\s*=\\s*\\{','Déclare le type avec type Joueur = { ... }'],['moyenne\\s*\\(\\s*notes\\s*:\\s*\\{\\s*number\\s*\\}\\s*\\)\\s*:\\s*number','Annote moyenne ainsi : moyenne(notes: {number}): number'],['decrire\\s*\\(\\s*j\\s*:\\s*Joueur\\s*\\)\\s*:\\s*string','Annote decrire ainsi : decrire(j: Joueur): string']],
ind:`Une ligne <code>type Joueur = {nom: string, niveau: number}</code> en haut, puis <code>local function moyenne(notes: {number}): number</code>.`,
sol:`--!strict
type Joueur = {nom: string, niveau: number}

local function moyenne(notes: {number}): number
  if #notes == 0 then return 0 end
  local total = 0
  for _, n in notes do
    total += n
  end
  return total / #notes
end

local function decrire(j: Joueur): string
  return \`{j.nom} (niveau {j.niveau})\`
end

print(moyenne({12, 15, 18}))
print(moyenne({}))
print(decrire({nom = "Builder", niveau = 7}))`}}
);
