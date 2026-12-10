{
const _i=LESSONS.findIndex(l=>l.id==='bac-a-sable');
LESSONS.splice(_i,0,
{id:'projet-gacha',mod:'Projets guidés',t:'Projet : un gacha',
h:`<p>Un <b>gacha</b> est un tirage au sort : le joueur dépense une monnaie et reçoit un objet au hasard, plus ou moins rare (un œuf qui éclot en familier, un coffre, une roue…). Le cœur du système est un <b>tirage pondéré</b> : chaque objet a un <b>poids</b>, et plus son poids est grand, plus il sort souvent.</p>
<pre>Commun 60 | Rare 30 | Épique 9 | Légendaire 1      → total 100
tirage = math.random() * 100   -- un nombre entre 0 et 100

0 ─────────────── 60 ──────── 90 ── 99 ─ 100
     Commun           Rare     Épique  Légendaire</pre>
<p>On parcourt la liste en additionnant les poids. Le premier objet dont le total cumulé dépasse le tirage est le gagnant. Avec cette méthode, il suffit de changer un poids pour rééquilibrer le jeu.</p>
<p>La <b>pitié</b> (pity) protège les joueurs malchanceux : après un certain nombre de tirages sans objet Épique ou mieux, le suivant est garanti. Il suffit de tirer un nombre dans la zone des objets rares (ici de 90 à 100).</p>
<p>Le tirage se fait <b>toujours sur le serveur</b> : le client demande un tirage par un RemoteEvent, le serveur vérifie les pièces, tire, puis enregistre l'objet. Un client qui tirerait lui-même pourrait choisir son résultat.</p>
<p>Règle Roblox à connaître : si le tirage s'achète avec des Robux, ou avec une monnaie du jeu achetée avec des Robux, il faut afficher les probabilités exactes de chaque objet avant l'achat. Les systèmes de pitié et les bonus de chance sont concernés, et le service PolicyService indique si un joueur a le droit d'y accéder.</p>`,
ex:`local Players = game:GetService("Players")
local RS = game:GetService("ReplicatedStorage")
local Gacha = require(RS.Gacha)

local PRIX = 100
local tirage = Instance.new("RemoteEvent")
tirage.Name = "Tirage"
tirage.Parent = RS

local etats = {}   -- compteur de pitié par joueur

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Value = 500
  pieces.Parent = stats

  local inventaire = Instance.new("Folder")
  inventaire.Name = "Inventaire"
  inventaire.Parent = player
  etats[player] = {sansEpique = 0}
end)

tirage.OnServerEvent:Connect(function(player)
  local pieces = player.leaderstats.Pieces
  if pieces.Value < PRIX then
    print(player.Name .. " n'a pas assez de pièces")
    return
  end
  pieces.Value -= PRIX
  local objet = Gacha.tirer(etats[player])
  local v = Instance.new("StringValue")
  v.Name = objet.nom
  v.Value = objet.rarete
  v.Parent = player.Inventaire
  print(\`{player.Name} obtient {objet.nom} ({objet.rarete})\`)
end)

-- Client simulé : 6 tirages
task.wait(2)
for i = 1, 6 do
  tirage:FireServer()
end

--!module Gacha
local Gacha = {}

Gacha.OBJETS = {
  {nom = "Épée en bois", rarete = "Commun", poids = 60},
  {nom = "Arc elfique", rarete = "Rare", poids = 30},
  {nom = "Lame du dragon", rarete = "Épique", poids = 9},
  {nom = "Couronne céleste", rarete = "Légendaire", poids = 1},
}

local TOTAL = 0
for _, o in ipairs(Gacha.OBJETS) do
  TOTAL += o.poids
end

function Gacha.choisir(tirage)
  local cumul = 0
  for _, o in ipairs(Gacha.OBJETS) do
    cumul += o.poids
    if tirage < cumul then return o end
  end
  return Gacha.OBJETS[#Gacha.OBJETS]
end

function Gacha.tirer(etat)
  local t = math.random() * TOTAL
  if etat.sansEpique >= 9 then t = 90 + math.random() * 10 end
  local o = Gacha.choisir(t)
  if o.rarete == "Épique" or o.rarete == "Légendaire" then
    etat.sansEpique = 0
  else
    etat.sansEpique += 1
  end
  return o
end

return Gacha`,
x:{c:`Dans le module <code>Gacha</code>, écris <code>Gacha.choisir(tirage)</code>, qui renvoie l'objet correspondant à un nombre entre 0 et 100. Écris aussi <code>Gacha.tirer(etat)</code> : il tire au hasard, garantit un Épique ou mieux quand <code>etat.sansEpique</code> atteint 9, et met ce compteur à jour.`,
code:`local Gacha = require(game.ReplicatedStorage.Gacha)
local etat = {sansEpique = 0}
for i = 1, 12 do
  local o = Gacha.tirer(etat)
  print(i, o.nom, o.rarete)
end

--!module Gacha
local Gacha = {}

Gacha.OBJETS = {
  {nom = "Épée en bois", rarete = "Commun", poids = 60},
  {nom = "Arc elfique", rarete = "Rare", poids = 30},
  {nom = "Lame du dragon", rarete = "Épique", poids = 9},
  {nom = "Couronne céleste", rarete = "Légendaire", poids = 1},
}

function Gacha.choisir(tirage)
  -- additionne les poids jusqu'à dépasser tirage
end

function Gacha.tirer(etat)
  -- 1. tirage au hasard entre 0 et 100 (ou entre 90 et 100 si pitié)
  -- 2. choisir l'objet
  -- 3. mettre à jour etat.sansEpique
end

return Gacha
`,lua:`local G = require(game.ReplicatedStorage.Gacha)
local function r(t) local o = G.choisir(t) return o and o.rarete end
verifier(r(0) == "Commun" and r(59.9) == "Commun", "choisir : un tirage de 0 à 60 doit donner un objet Commun")
verifier(r(60) == "Rare" and r(89.9) == "Rare", "choisir : un tirage de 60 à 90 doit donner un objet Rare")
verifier(r(90) == "Épique" and r(98.9) == "Épique", "choisir : un tirage de 90 à 99 doit donner un objet Épique")
verifier(r(99.5) == "Légendaire", "choisir : un tirage de 99 à 100 doit donner l'objet Légendaire")
local e = {sansEpique = 9}
local o = G.tirer(e)
verifier(o.rarete == "Épique" or o.rarete == "Légendaire", "Pitié : avec sansEpique = 9, le tirage doit donner Épique ou Légendaire")
verifier(e.sansEpique == 0, "Après un Épique ou mieux, sansEpique doit revenir à 0")
local e2, communs = {sansEpique = 0}, 0
for i = 1, 2000 do
  local avant = e2.sansEpique
  local x = G.tirer(e2)
  if x.rarete == "Commun" then communs = communs + 1 end
  if x.rarete == "Commun" or x.rarete == "Rare" then
    verifier(e2.sansEpique == avant + 1, "Après un Commun ou un Rare, sansEpique doit augmenter de 1")
  end
end
verifier(communs > 800 and communs < 1400, "Sur 2000 tirages, il devrait y avoir environ 55 % de Communs (trouvé " .. communs .. ")")`,
ind:`Dans <code>choisir</code> : <code>local cumul = 0</code>, puis pour chaque objet <code>cumul += o.poids</code> et <code>if tirage &lt; cumul then return o end</code>. Dans <code>tirer</code> : <code>local t = math.random() * 100</code>, remplacé par <code>90 + math.random() * 10</code> si <code>etat.sansEpique >= 9</code>.`,
sol:`local Gacha = require(game.ReplicatedStorage.Gacha)
local etat = {sansEpique = 0}
for i = 1, 12 do
  local o = Gacha.tirer(etat)
  print(i, o.nom, o.rarete)
end

--!module Gacha
local Gacha = {}

Gacha.OBJETS = {
  {nom = "Épée en bois", rarete = "Commun", poids = 60},
  {nom = "Arc elfique", rarete = "Rare", poids = 30},
  {nom = "Lame du dragon", rarete = "Épique", poids = 9},
  {nom = "Couronne céleste", rarete = "Légendaire", poids = 1},
}

function Gacha.choisir(tirage)
  local cumul = 0
  for _, o in ipairs(Gacha.OBJETS) do
    cumul += o.poids
    if tirage < cumul then
      return o
    end
  end
  return Gacha.OBJETS[#Gacha.OBJETS]
end

function Gacha.tirer(etat)
  local t = math.random() * 100
  if etat.sansEpique >= 9 then
    t = 90 + math.random() * 10
  end
  local o = Gacha.choisir(t)
  if o.rarete == "Épique" or o.rarete == "Légendaire" then
    etat.sansEpique = 0
  else
    etat.sansEpique += 1
  end
  return o
end

return Gacha`}},

{id:'projet-obby',mod:'Projets guidés',t:'Projet : un obby avec checkpoints',
h:`<p>Un <b>obby</b> (parcours d'obstacles) est l'un des genres les plus joués sur Roblox. Trois mécaniques suffisent pour en faire un : des <b>checkpoints</b> qui enregistrent la progression, un compteur d'<b>étape</b> dans le classement, et une <b>réapparition</b> au dernier checkpoint après une chute dans la lave.</p>
<p>Les checkpoints sont rangés dans un dossier et numérotés par leur nom (<code>"1"</code>, <code>"2"</code>…) ; <code>tonumber(part.Name)</code> retrouve le numéro. On peut aussi le stocker dans un <b>attribut</b> : <code>part:SetAttribute("Etape", 2)</code> et <code>part:GetAttribute("Etape")</code>.</p>
<p>Pour éviter la triche, un checkpoint ne compte que s'il est le <b>suivant</b> : on ne saute pas de l'étape 1 à l'étape 5.</p>
<p>À chaque apparition du personnage, l'événement <code>player.CharacterAdded</code> se déclenche. On y déplace le personnage entier avec <code>character:PivotTo(checkpoint.CFrame + Vector3.new(0, 3, 0))</code>. Déplacer une seule pièce casserait le personnage. Dans l'atelier, les CFrame ne gèrent que la position, pas la rotation.</p>
<p>Le bouton <b>Toucher les pièces</b> fait toucher tous les checkpoints d'un coup : pour tester l'ordre, utilise plutôt le bouton <b>Vérifier</b>. Après la mort d'un joueur, il réapparaît au bout de 5 secondes, comme dans Roblox.</p>`,
ex:`local Players = game:GetService("Players")

-- Construction du parcours
local dossier = Instance.new("Folder")
dossier.Name = "Checkpoints"
dossier.Parent = workspace
for i = 1, 4 do
  local cp = Instance.new("Part")
  cp.Name = tostring(i)
  cp.Size = Vector3.new(6, 1, 6)
  cp.Position = Vector3.new(i * 9 - 18, i * 2, -14)
  cp.Anchored = true
  cp.Color = Color3.fromRGB(60, 200, 120)
  cp.Parent = dossier
end

local lave = Instance.new("Part")
lave.Name = "Lave"
lave.Size = Vector3.new(40, 1, 4)
lave.Position = Vector3.new(4, 0.5, -8)
lave.Anchored = true
lave.Color = Color3.fromRGB(255, 70, 0)
lave.Material = Enum.Material.Neon
lave.Parent = workspace
lave.Touched:Connect(function(hit)
  local h = hit.Parent:FindFirstChildOfClass("Humanoid")
  if h then h.Health = 0 end
end)

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local etape = Instance.new("IntValue")
  etape.Name = "Etape"
  etape.Parent = stats
  player.CharacterAdded:Connect(function(character)
    print(player.Name .. " apparaît à l'étape " .. etape.Value)
  end)
end)`,
x:{c:`Complète l'obby. Toucher le checkpoint <b>suivant</b> fait passer <code>Etape</code> à son numéro ; les autres checkpoints sont ignorés. À chaque apparition, le personnage est déplacé 3 studs au-dessus de son dernier checkpoint avec <code>PivotTo</code>.`,
code:`local Players = game:GetService("Players")

local dossier = Instance.new("Folder")
dossier.Name = "Checkpoints"
dossier.Parent = workspace
for i = 1, 4 do
  local cp = Instance.new("Part")
  cp.Name = tostring(i)
  cp.Size = Vector3.new(6, 1, 6)
  cp.Position = Vector3.new(i * 9 - 18, i * 2, -14)
  cp.Anchored = true
  cp.Color = Color3.fromRGB(60, 200, 120)
  cp.Parent = dossier

  -- 1. Touched : si c'est un joueur et que i est l'étape suivante, Etape = i
end

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local etape = Instance.new("IntValue")
  etape.Name = "Etape"
  etape.Parent = stats

  player.CharacterAdded:Connect(function(character)
    -- 2. Déplace le personnage au-dessus du checkpoint n° etape.Value (s'il existe)
  end)
end)
`,lua:`local p = game.Players:FindFirstChild("Joueur1")
local e = p.leaderstats.Etape
local cps = workspace.Checkpoints
__toucher(cps["3"])
verifier(e.Value == 0, "On ne doit pas pouvoir sauter d'étape : toucher le checkpoint 3 au départ ne doit rien faire")
__toucher(cps["1"]) __toucher(cps["2"])
verifier(e.Value == 2, "Après les checkpoints 1 puis 2, Etape devrait valoir 2 (vaut " .. e.Value .. ")")
__toucher(cps["1"])
verifier(e.Value == 2, "Revenir au checkpoint 1 ne doit pas faire reculer l'étape")
__toucher(cps["4"], workspace.Baseplate)
verifier(__errs == 0, "Ton code plante quand une pièce qui n'est pas un joueur touche un checkpoint")
p:LoadCharacter()
__runAll(__clock() + 1)
local d = (p.Character.HumanoidRootPart.Position - cps["2"].Position).Magnitude
verifier(d < 6, "À sa réapparition, le joueur doit être au-dessus du checkpoint 2 (il est à " .. math.floor(d) .. " studs)")`,
ind:`Dans la boucle : <code>cp.Touched:Connect(function(hit) local player = Players:GetPlayerFromCharacter(hit.Parent) ... end)</code> avec <code>if player and player.leaderstats.Etape.Value == i - 1 then</code>. Dans CharacterAdded : <code>local cp = dossier:FindFirstChild(tostring(etape.Value))</code>, puis <code>character:PivotTo(cp.CFrame + Vector3.new(0, 3, 0))</code>.`,
sol:`local Players = game:GetService("Players")

local dossier = Instance.new("Folder")
dossier.Name = "Checkpoints"
dossier.Parent = workspace
for i = 1, 4 do
  local cp = Instance.new("Part")
  cp.Name = tostring(i)
  cp.Size = Vector3.new(6, 1, 6)
  cp.Position = Vector3.new(i * 9 - 18, i * 2, -14)
  cp.Anchored = true
  cp.Color = Color3.fromRGB(60, 200, 120)
  cp.Parent = dossier

  cp.Touched:Connect(function(hit)
    local player = Players:GetPlayerFromCharacter(hit.Parent)
    if not player then return end
    local etape = player.leaderstats.Etape
    if etape.Value == i - 1 then
      etape.Value = i
      print(player.Name .. " atteint l'étape " .. i)
    end
  end)
end

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local etape = Instance.new("IntValue")
  etape.Name = "Etape"
  etape.Parent = stats

  player.CharacterAdded:Connect(function(character)
    local cp = dossier:FindFirstChild(tostring(etape.Value))
    if cp then
      character:PivotTo(cp.CFrame + Vector3.new(0, 3, 0))
    end
  end)
end)`}},

{id:'projet-xp',mod:'Projets guidés',t:'Projet : niveaux et expérience',
h:`<p>Presque tous les jeux Roblox ont un système de <b>progression</b> : on gagne de l'<b>expérience</b> (XP) en jouant, et assez d'XP fait monter d'un <b>niveau</b>. Le point délicat : un gros gain d'XP peut faire monter de <b>plusieurs niveaux d'un coup</b>, et l'XP en trop doit être conservée.</p>
<pre>XP nécessaire pour passer du niveau n au niveau n + 1 = 100 × n
niveau 1 → 2 : 100 XP     niveau 2 → 3 : 200 XP     niveau 3 → 4 : 300 XP</pre>
<p>On utilise donc une boucle <code>while</code> : tant que l'XP accumulée dépasse le coût du niveau actuel, on retire ce coût et on monte d'un niveau.</p>
<p>La <b>courbe</b> d'XP règle le rythme du jeu. Une courbe linéaire (100 × n) reste régulière ; une courbe exponentielle (<code>math.floor(100 * 1.5 ^ n)</code>) ralentit fortement les hauts niveaux. On range ces règles dans un ModuleScript pour pouvoir les réutiliser (quêtes, ennemis, bonus) et les tester facilement.</p>`,
ex:`local Players = game:GetService("Players")
local Niveaux = require(game.ReplicatedStorage.Niveaux)

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local niv = Instance.new("IntValue")
  niv.Name = "Niveau"
  niv.Value = 1
  niv.Parent = stats
  local xp = Instance.new("IntValue")
  xp.Name = "XP"
  xp.Parent = stats
end)

local cible = Instance.new("Part")
cible.Name = "Cible"
cible.Size = Vector3.new(4, 4, 4)
cible.Position = Vector3.new(-10, 2, -4)
cible.Anchored = true
cible.Color = Color3.fromRGB(230, 60, 60)
cible.Parent = workspace

cible.Touched:Connect(function(hit)
  local player = Players:GetPlayerFromCharacter(hit.Parent)
  if not player then return end
  local s = player.leaderstats
  local donnees = {niveau = s.Niveau.Value, xp = s.XP.Value}
  local gagnes = Niveaux.ajouterXP(donnees, 150)
  s.Niveau.Value = donnees.niveau
  s.XP.Value = donnees.xp
  if gagnes > 0 then
    print(\`{player.Name} passe niveau {donnees.niveau} !\`)
  end
end)
-- Clique plusieurs fois sur « Toucher les pièces »

--!module Niveaux
local Niveaux = {}

function Niveaux.xpPour(niveau)
  return 100 * niveau
end

function Niveaux.ajouterXP(donnees, montant)
  donnees.xp += montant
  local gagnes = 0
  while donnees.xp >= Niveaux.xpPour(donnees.niveau) do
    donnees.xp -= Niveaux.xpPour(donnees.niveau)
    donnees.niveau += 1
    gagnes += 1
  end
  return gagnes
end

return Niveaux`,
x:{c:`Écris le module <code>Niveaux</code>. <code>xpPour(niveau)</code> renvoie <code>100 × niveau</code>. <code>ajouterXP(donnees, montant)</code> ajoute l'XP, fait monter d'autant de niveaux que nécessaire en gardant l'XP restante, et renvoie le nombre de niveaux gagnés.`,
code:`local Niveaux = require(game.ReplicatedStorage.Niveaux)
local d = {niveau = 1, xp = 0}
print(Niveaux.ajouterXP(d, 50), d.niveau, d.xp)    -- 0 1 50
print(Niveaux.ajouterXP(d, 60), d.niveau, d.xp)    -- 1 2 10
print(Niveaux.ajouterXP(d, 1000), d.niveau, d.xp)  -- 3 5 110

--!module Niveaux
local Niveaux = {}

function Niveaux.xpPour(niveau)
  -- XP nécessaire pour passer au niveau suivant
end

function Niveaux.ajouterXP(donnees, montant)
  -- ajoute, monte de niveau tant que c'est possible, renvoie le nombre de niveaux gagnés
end

return Niveaux
`,out:['^0 1 50$','^1 2 10$','^3 5 110$'],lua:`local N = require(game.ReplicatedStorage.Niveaux)
verifier(N.xpPour(1) == 100 and N.xpPour(4) == 400, "xpPour(n) doit renvoyer 100 × n")
local d = {niveau = 3, xp = 0}
verifier(N.ajouterXP(d, 299) == 0 and d.niveau == 3 and d.xp == 299, "Avec 299 XP au niveau 3, on ne monte pas encore")
verifier(N.ajouterXP(d, 1) == 1 and d.niveau == 4 and d.xp == 0, "Avec exactement 300 XP au niveau 3, on passe niveau 4 avec 0 XP")`,
ind:`Dans <code>ajouterXP</code> : <code>donnees.xp += montant</code>, puis <code>while donnees.xp >= Niveaux.xpPour(donnees.niveau) do</code> … retire le coût, ajoute 1 au niveau et au compteur.`,
sol:`local Niveaux = require(game.ReplicatedStorage.Niveaux)
local d = {niveau = 1, xp = 0}
print(Niveaux.ajouterXP(d, 50), d.niveau, d.xp)
print(Niveaux.ajouterXP(d, 60), d.niveau, d.xp)
print(Niveaux.ajouterXP(d, 1000), d.niveau, d.xp)

--!module Niveaux
local Niveaux = {}

function Niveaux.xpPour(niveau)
  return 100 * niveau
end

function Niveaux.ajouterXP(donnees, montant)
  donnees.xp += montant
  local gagnes = 0
  while donnees.xp >= Niveaux.xpPour(donnees.niveau) do
    donnees.xp -= Niveaux.xpPour(donnees.niveau)
    donnees.niveau += 1
    gagnes += 1
  end
  return gagnes
end

return Niveaux`}},

{id:'projet-manches',mod:'Projets guidés',t:'Projet : un système de manches',
h:`<p>Les jeux de survie, de course ou de type « dernier debout » tournent en <b>manches</b> : une <b>intermission</b> (pause entre deux parties), une manche chronométrée, puis le décompte des gagnants. Tout cela tient dans une boucle de jeu <code>while true do</code>.</p>
<pre>┌─ intermission (5 s) ─┐┌──── manche (15 s) ────┐┌─ intermission ─┐ …
                       début : liste des vivants   fin : +1 victoire aux survivants</pre>
<p>Au début de la manche, on note les participants dans une table <code>vivants[player] = true</code>. Quand le Humanoid d'un participant meurt (<code>Died</code>), on le retire de la table. À la fin, chaque joueur encore dans la table gagne une victoire.</p>
<p>Deux détails font la différence. D'abord, chaque manche crée de nouvelles connexions <code>Died</code> : il faut les couper (<code>:Disconnect()</code>) à la fin, sinon elles s'accumulent. Ensuite, un joueur peut quitter la partie pendant la manche : vérifie que <code>player.Parent</code> existe encore avant de le récompenser.</p>
<p>Dans l'atelier, la partie dure 30 secondes par exécution : la première manche se termine à 20 s. Le bouton <b>+10 s</b> fait avancer la partie.</p>`,
ex:`local Players = game:GetService("Players")

local etat = Instance.new("StringValue")
etat.Name = "EtatPartie"
etat.Parent = game.ReplicatedStorage   -- les clients l'affichent dans leur interface

local function attendre(secondes, texte)
  for s = secondes, 1, -1 do
    etat.Value = texte .. " : " .. s
    task.wait(1)
  end
end

while true do
  repeat task.wait(1) until #Players:GetPlayers() > 0   -- attendre au moins un joueur
  attendre(5, "Intermission")
  print("Manche !")
  attendre(10, "Manche en cours")
  print("Manche terminée")
end`,
x:{c:`Complète la boucle de jeu : au début de la manche, note les joueurs vivants et retire ceux dont le Humanoid meurt. À la fin, donne +1 <code>Victoires</code> à chaque survivant encore connecté, coupe les connexions et affiche <code>Fin de la manche : X survivant(s)</code>.`,
code:`local Players = game:GetService("Players")
local INTERMISSION = 5
local DUREE = 15

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local victoires = Instance.new("IntValue")
  victoires.Name = "Victoires"
  victoires.Parent = stats
end)

while true do
  print("Intermission...")
  task.wait(INTERMISSION)

  -- 1. Note les joueurs vivants et écoute la mort de leur Humanoid

  print("La manche commence !")
  task.wait(DUREE)

  -- 2. Coupe les connexions, récompense les survivants, affiche le résultat
end
`,out:['La manche commence','^Fin de la manche : 1 survivant'],lua:`local p = game.Players:FindFirstChild("Joueur1")
local v = p.leaderstats.Victoires
verifier(v.Value == 1, "Après la première manche (fin à 20 s), Joueur1 a survécu : il devrait avoir 1 victoire (il en a " .. v.Value .. ")")
local h = p.Character:FindFirstChildOfClass("Humanoid")
h.Health = 0
__runAll(__clock() + 12)
verifier(v.Value == 1, "Joueur1 est mort pendant la 2e manche : il ne doit pas gagner de victoire")`,
ind:`<code>local vivants, connexions = {}, {}</code>. Pour chaque joueur avec un Humanoid : <code>vivants[player] = true</code> et <code>table.insert(connexions, humanoid.Died:Connect(function() vivants[player] = nil end))</code>. À la fin : <code>for player in pairs(vivants) do</code>.`,
sol:`local Players = game:GetService("Players")
local INTERMISSION = 5
local DUREE = 15

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local victoires = Instance.new("IntValue")
  victoires.Name = "Victoires"
  victoires.Parent = stats
end)

while true do
  print("Intermission...")
  task.wait(INTERMISSION)

  local vivants, connexions = {}, {}
  for _, player in ipairs(Players:GetPlayers()) do
    local humanoid = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
    if humanoid and humanoid.Health > 0 then
      vivants[player] = true
      table.insert(connexions, humanoid.Died:Connect(function()
        vivants[player] = nil
      end))
    end
  end

  print("La manche commence !")
  task.wait(DUREE)

  for _, c in ipairs(connexions) do
    c:Disconnect()
  end
  local n = 0
  for player in pairs(vivants) do
    if player.Parent then
      player.leaderstats.Victoires.Value += 1
      n += 1
    end
  end
  print("Fin de la manche : " .. n .. " survivant(s)")
end`}},

{id:'projet-quotidien',mod:'Projets guidés',t:'Projet : récompense quotidienne',
h:`<p>La <b>récompense quotidienne</b> donne envie de revenir chaque jour : un cadeau toutes les 24 heures, de plus en plus gros si le joueur revient plusieurs jours de suite (une <b>série</b>, ou streak).</p>
<p>On mesure le temps avec <code>os.time()</code> : le nombre de secondes écoulées depuis le 1<sup>er</sup> janvier 1970, identique sur tous les serveurs. Un jour dure 86 400 secondes. On garde dans le DataStore la date du dernier passage (<code>derniere</code>) et la série en cours (<code>serie</code>).</p>
<pre>écart = maintenant - derniere
écart &lt; 24 h          → trop tôt : on indique le temps restant
24 h &lt;= écart &lt; 48 h  → série + 1
écart &gt;= 48 h         → la série repart à 1</pre>
<p>Pour pouvoir <b>tester</b> cette logique sans attendre de vrais jours, on écrit une fonction qui reçoit l'heure en paramètre (<code>maintenant</code>) au lieu d'appeler <code>os.time()</code> à l'intérieur. Le script appelle ensuite <code>Recompense.reclamer(donnees, os.time())</code>. Cette technique, appelée injection de dépendance, rend le code testable.</p>
<p>Pour afficher un temps restant lisible : <code>string.format("%02d:%02d:%02d", h, m, s)</code>, avec <code>h = reste // 3600</code>.</p>`,
ex:`local Players = game:GetService("Players")
local store = game:GetService("DataStoreService"):GetDataStore("Quotidien")
local Recompense = require(game.ReplicatedStorage.Recompense)

local function formater(s)
  return string.format("%02d:%02d:%02d", s // 3600, s % 3600 // 60, s % 60)
end

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Parent = stats

  local cle = "joueur_" .. player.UserId
  local ok, donnees = pcall(function() return store:GetAsync(cle) end)
  donnees = (ok and donnees) or {derniere = 0, serie = 0}

  local reussi, valeur = Recompense.reclamer(donnees, os.time())
  if reussi then
    pieces.Value += valeur
    print(\`{player.Name} reçoit {valeur} pièces (série de {donnees.serie} jour(s))\`)
    pcall(function() store:SetAsync(cle, donnees) end)
  else
    print("Prochaine récompense dans " .. formater(valeur))
  end
end)

--!module Recompense
local Recompense = {}
local JOUR = 86400

function Recompense.reclamer(donnees, maintenant)
  local ecart = maintenant - donnees.derniere
  if ecart < JOUR then
    return false, JOUR - ecart
  end
  if ecart < 2 * JOUR then
    donnees.serie = math.min(donnees.serie + 1, 7)
  else
    donnees.serie = 1
  end
  donnees.derniere = maintenant
  return true, 50 * donnees.serie
end

return Recompense`,
x:{c:`Écris <code>Recompense.reclamer(donnees, maintenant)</code>. Moins de 24 h après le dernier passage, elle renvoie <code>false</code> et les secondes restantes. Sinon, elle met à jour la série (+1 entre 24 h et 48 h, sinon retour à 1, au maximum 7) et la date, puis renvoie <code>true</code> et <code>50 × série</code>.`,
code:`local Recompense = require(game.ReplicatedStorage.Recompense)
local d = {derniere = 0, serie = 0}
local t = 1000000
print(Recompense.reclamer(d, t))               -- true 50
print(Recompense.reclamer(d, t + 3600))        -- false 82800
print(Recompense.reclamer(d, t + 90000))       -- true 100

--!module Recompense
local Recompense = {}
local JOUR = 86400

function Recompense.reclamer(donnees, maintenant)
  -- ton code ici
end

return Recompense
`,out:['^true 50$','^false 82800$','^true 100$'],lua:`local R = require(game.ReplicatedStorage.Recompense)
local d = {derniere = 0, serie = 0}
R.reclamer(d, 1000000)
local ok, v = R.reclamer(d, 1000000 + 86400 * 5)
verifier(ok and d.serie == 1 and v == 50, "Après plus de 48 h d'absence, la série doit repartir à 1 (récompense 50)")
verifier(d.derniere == 1000000 + 86400 * 5, "Après une récompense, derniere doit prendre la valeur de maintenant")
local d2 = {derniere = 1, serie = 6}
ok, v = R.reclamer(d2, 1 + 86400)
verifier(ok and d2.serie == 7 and v == 350, "Au 7e jour de suite, la récompense vaut 350")
ok, v = R.reclamer(d2, 1 + 86400 * 2)
verifier(ok and d2.serie == 7 and v == 350, "La série plafonne à 7 jours")`,
ind:`<code>local ecart = maintenant - donnees.derniere</code>. Si <code>ecart &lt; JOUR</code> : <code>return false, JOUR - ecart</code>. Sinon <code>math.min(donnees.serie + 1, 7)</code> si <code>ecart &lt; 2 * JOUR</code>, ou 1.`,
sol:`local Recompense = require(game.ReplicatedStorage.Recompense)
local d = {derniere = 0, serie = 0}
local t = 1000000
print(Recompense.reclamer(d, t))
print(Recompense.reclamer(d, t + 3600))
print(Recompense.reclamer(d, t + 90000))

--!module Recompense
local Recompense = {}
local JOUR = 86400

function Recompense.reclamer(donnees, maintenant)
  local ecart = maintenant - donnees.derniere
  if ecart < JOUR then
    return false, JOUR - ecart
  end
  if ecart < 2 * JOUR then
    donnees.serie = math.min(donnees.serie + 1, 7)
  else
    donnees.serie = 1
  end
  donnees.derniere = maintenant
  return true, 50 * donnees.serie
end

return Recompense`}},

{id:'projet-combat',mod:'Projets guidés',t:'Projet : combat et temps de recharge',
h:`<p>Un système de combat repose sur deux règles : <b>infliger des dégâts</b> (<code>humanoid:TakeDamage(n)</code>) et empêcher de frapper en boucle grâce à un <b>temps de recharge</b> (cooldown). On note l'instant de la dernière attaque, et on refuse toute nouvelle attaque tant que le délai n'est pas écoulé.</p>
<pre>if time() - self.derniere &lt; self.recharge then
  return false            -- encore en recharge
end
self.derniere = time()</pre>
<p><code>time()</code> donne le temps écoulé depuis le début de la partie ; <code>os.clock()</code> convient aussi. Chaque arme est un <b>objet</b> (programmation orientée objet) : elle a ses propres dégâts, son propre délai et sa propre dernière attaque.</p>
<p>Dans un vrai jeu, le client envoie « j'attaque » par un RemoteEvent, et le <b>serveur</b> vérifie tout : le temps de recharge, la <b>distance</b> entre l'attaquant et la cible (<code>(a.Position - b.Position).Magnitude</code>), et que la cible est encore vivante. Un client tricheur pourrait sinon frapper à distance ou cent fois par seconde.</p>
<p>Pour les coups critiques, on tire au sort : <code>if math.random() &lt; 0.1 then degats *= 2 end</code> (10 % de chance).</p>`,
ex:`local Players = game:GetService("Players")
local RS = game:GetService("ReplicatedStorage")
local Arme = require(RS.Arme)

-- Un mannequin d'entraînement
local mannequin = Instance.new("Model")
mannequin.Name = "Mannequin"
local corps = Instance.new("Part")
corps.Name = "HumanoidRootPart"
corps.Size = Vector3.new(2, 5, 2)
corps.Position = Vector3.new(10, 2.5, 6)
corps.Anchored = true
corps.Color = Color3.fromRGB(200, 170, 120)
corps.Parent = mannequin
local humanoid = Instance.new("Humanoid")
humanoid.Parent = mannequin
mannequin.Parent = workspace

local armes = {}
local attaquer = Instance.new("RemoteEvent")
attaquer.Name = "Attaquer"
attaquer.Parent = RS

attaquer.OnServerEvent:Connect(function(player, cible)
  local arme = armes[player]
  if not arme then
    arme = Arme.new("Épée", 15, 0.8)
    armes[player] = arme
  end
  local racine = player.Character and player.Character:FindFirstChild("HumanoidRootPart")
  if not racine or typeof(cible) ~= "Instance" then return end
  local h = cible:FindFirstChildOfClass("Humanoid")
  if not h then return end
  if (racine.Position - cible.HumanoidRootPart.Position).Magnitude > 10 then
    print("Trop loin !")
    return
  end
  if arme:attaquer(h) then
    print(\`Touché ! Mannequin : {h.Health} PV\`)
  else
    print("Arme en recharge…")
  end
end)

-- Client simulé : clique 3 fois très vite, puis attend
task.wait(2)
for i = 1, 3 do attaquer:FireServer(mannequin) end
task.wait(1)
attaquer:FireServer(mannequin)

--!module Arme
local Arme = {}
Arme.__index = Arme

function Arme.new(nom, degats, recharge)
  local self = setmetatable({}, Arme)
  self.nom, self.degats, self.recharge = nom, degats, recharge
  self.derniere = -math.huge
  return self
end

function Arme:attaquer(humanoid)
  if time() - self.derniere < self.recharge then return false end
  self.derniere = time()
  humanoid:TakeDamage(self.degats)
  return true
end

return Arme`,
x:{c:`Écris la classe <code>Arme</code> dans son module : <code>Arme.new(nom, degats, recharge)</code>, et <code>arme:attaquer(humanoid)</code>. Cette méthode inflige les dégâts et renvoie <code>true</code>, ou renvoie <code>false</code> sans rien faire si la recharge n'est pas terminée. Chaque arme a sa propre recharge.`,
code:`local Arme = require(game.ReplicatedStorage.Arme)
local cible = Instance.new("Humanoid")
local epee = Arme.new("Épée", 20, 1)

print(epee:attaquer(cible), cible.Health)  -- true 80
print(epee:attaquer(cible), cible.Health)  -- false 80
task.wait(1.5)
print(epee:attaquer(cible), cible.Health)  -- true 60

--!module Arme
local Arme = {}
Arme.__index = Arme

-- Arme.new et Arme:attaquer ici

return Arme
`,out:['^true 80$','^false 80$','^true 60$'],lua:`local Arme = require(game.ReplicatedStorage.Arme)
local h = Instance.new("Humanoid")
local a = Arme.new("Hache", 30, 2)
local b = Arme.new("Dague", 5, 0.5)
verifier(a:attaquer(h) == true and h.Health == 70, "Premier coup de hache : 30 dégâts")
verifier(b:attaquer(h) == true and h.Health == 65, "Chaque arme a sa propre recharge : la dague doit pouvoir frapper")
__runAll(__clock() + 1)
verifier(a:attaquer(h) == false and h.Health == 65, "La hache recharge pendant 2 secondes")
verifier(b:attaquer(h) == true and h.Health == 60, "La dague est rechargée après 0,5 seconde")`,
ind:`Dans <code>new</code> : <code>self.derniere = -math.huge</code> pour que le premier coup passe. Dans <code>attaquer</code> : <code>if time() - self.derniere &lt; self.recharge then return false end</code>, puis <code>self.derniere = time()</code> et <code>humanoid:TakeDamage(self.degats)</code>.`,
sol:`local Arme = require(game.ReplicatedStorage.Arme)
local cible = Instance.new("Humanoid")
local epee = Arme.new("Épée", 20, 1)

print(epee:attaquer(cible), cible.Health)
print(epee:attaquer(cible), cible.Health)
task.wait(1.5)
print(epee:attaquer(cible), cible.Health)

--!module Arme
local Arme = {}
Arme.__index = Arme

function Arme.new(nom, degats, recharge)
  local self = setmetatable({}, Arme)
  self.nom = nom
  self.degats = degats
  self.recharge = recharge
  self.derniere = -math.huge
  return self
end

function Arme:attaquer(humanoid)
  if time() - self.derniere < self.recharge then
    return false
  end
  self.derniere = time()
  humanoid:TakeDamage(self.degats)
  return true
end

return Arme`}}
);
}
