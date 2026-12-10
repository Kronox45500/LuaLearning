const NIVEAUX_PROJET=['Facile','Moyen','Difficile','Expert'];
const BIBLIO=[
/* ───────────── FACILE ───────────── */
{id:'brique-mortelle',t:'Brique mortelle',niv:'Facile',cat:'Obby',
d:"La brique de lave classique : tout joueur qui la touche perd. La base de tous les obbys.",
apprend:['touched','variables'],
h:`<p>Le script est rangé <b>à l'intérieur</b> de la pièce : <code>script.Parent</code> désigne donc la brique elle-même. Ainsi, tu peux dupliquer la brique (Ctrl+D) autant de fois que tu veux : chaque copie emporte son script.</p>
<p>Quand quelque chose touche la brique, on regarde si son parent contient un <code>Humanoid</code> (c'est alors un personnage) et on met sa vie à 0.</p>`,
setup:`local brique = Instance.new("Part")
brique.Name = "BriqueMortelle"
brique.Size = Vector3.new(8, 1, 8)
brique.Position = Vector3.new(0, 0.5, -10)
brique.Anchored = true
brique.Color = Color3.fromRGB(255, 40, 40)
brique.Material = Enum.Material.Neon
brique.Parent = workspace
script.Parent = brique   -- le Script est rangé DANS la brique`,
files:[{nom:'Mortelle',type:'Script',ou:'Workspace > BriqueMortelle (dans la pièce)',code:`local brique = script.Parent

brique.Touched:Connect(function(hit)
  local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")
  if humanoid then
    humanoid.Health = 0
  end
end)`}],
essai:`Clique sur <b>Toucher les pièces</b> : Joueur1 meurt, puis réapparaît 5 secondes plus tard (utilise <b>+10 s</b>).`,
defis:["Au lieu de tuer, retire 25 PV avec <code>humanoid:TakeDamage(25)</code> et ajoute un debounce d'une seconde.","Fais clignoter la brique : toutes les 2 secondes, elle passe de rouge (mortelle) à vert (sans danger). Utilise un booléen <code>active</code>.","Dans Studio : donne le tag « Mortel » à plusieurs briques et gère-les toutes avec un seul script grâce à <code>CollectionService:GetTagged(\"Mortel\")</code>."]},

{id:'plateforme-fragile',t:'Plateforme qui disparaît',niv:'Facile',cat:'Obby',
d:"Une plateforme qui s'efface quand on marche dessus, puis revient quelques secondes plus tard.",
apprend:['touched','temps','boucles'],
h:`<p>Au contact d'un joueur, la plateforme devient de plus en plus transparente en quelques étapes, puis on coupe <code>CanCollide</code> : on passe à travers. Après une pause, tout revient à la normale.</p>
<p>Le booléen <code>enCours</code> sert de <b>debounce</b> : sans lui, chaque contact relancerait l'animation alors qu'elle n'est pas finie.</p>`,
setup:`local plateforme = Instance.new("Part")
plateforme.Name = "PlateformeFragile"
plateforme.Size = Vector3.new(6, 1, 6)
plateforme.Position = Vector3.new(-6, 4, -8)
plateforme.Anchored = true
plateforme.Color = Color3.fromRGB(120, 200, 255)
plateforme.Parent = workspace
script.Parent = plateforme`,
files:[{nom:'Fragile',type:'Script',ou:'Workspace > PlateformeFragile (dans la pièce)',code:`local plateforme = script.Parent
local DUREE_DISPARITION = 0.5
local DUREE_ABSENTE = 3
local enCours = false

plateforme.Touched:Connect(function(hit)
  if enCours then return end
  if not hit.Parent:FindFirstChildOfClass("Humanoid") then return end
  enCours = true

  for i = 1, 5 do
    plateforme.Transparency = i / 5
    task.wait(DUREE_DISPARITION / 5)
  end
  plateforme.CanCollide = false

  task.wait(DUREE_ABSENTE)
  plateforme.CanCollide = true
  plateforme.Transparency = 0
  enCours = false
end)`}],
essai:`Clique sur <b>Toucher les pièces</b> : la plateforme disparaît de la scène. Clique sur <b>+10 s</b> pour la voir revenir.`,
defis:["Fais trembler la plateforme avant qu'elle disparaisse : décale sa <code>Position</code> de ±0,2 stud plusieurs fois.","Change la couleur en rouge pendant la disparition, puis remets la couleur d'origine (garde-la dans une variable).","Crée une rangée de 8 plateformes avec une boucle, chacune avec une durée d'absence différente."]},

{id:'pieces-reapparaissent',t:'Pièces à ramasser qui réapparaissent',niv:'Facile',cat:'Économie',
d:"Des pièces d'or qui donnent un point et réapparaissent après 10 secondes, avec le classement.",
apprend:['leaderstats','mini-jeu','fonctions'],
h:`<p>Toutes les pièces sont rangées dans un dossier <code>PiecesOr</code>. Un seul script les parcourt et branche la même fonction sur chacune : c'est plus simple à maintenir qu'un script par pièce.</p>
<p>Au lieu de détruire la pièce, on la rend invisible et inactive pendant 10 secondes. <code>dossier.ChildAdded</code> active aussi les pièces ajoutées plus tard.</p>`,
setup:`local dossier = Instance.new("Folder")
dossier.Name = "PiecesOr"
dossier.Parent = workspace
for i = 1, 6 do
  local piece = Instance.new("Part")
  piece.Name = "Piece"
  piece.Size = Vector3.new(2, 2, 0.5)
  piece.Position = Vector3.new(i * 4 - 14, 2, -6)
  piece.Anchored = true
  piece.Color = Color3.fromRGB(255, 200, 0)
  piece.Material = Enum.Material.Neon
  piece.Parent = dossier
end`,
files:[{nom:'Pieces',type:'Script',ou:'ServerScriptService',code:`local Players = game:GetService("Players")
local dossier = workspace:WaitForChild("PiecesOr")
local VALEUR = 1
local REAPPARITION = 10

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Parent = stats
end)

local function activer(piece)
  local active = true
  piece.Touched:Connect(function(hit)
    if not active then return end
    local player = Players:GetPlayerFromCharacter(hit.Parent)
    if not player then return end
    active = false
    player.leaderstats.Pieces.Value += VALEUR
    piece.Transparency = 1
    task.wait(REAPPARITION)
    piece.Transparency = 0
    active = true
  end)
end

for _, piece in ipairs(dossier:GetChildren()) do
  activer(piece)
end
dossier.ChildAdded:Connect(activer)`}],
essai:`Clique sur <b>Toucher les pièces</b> : le classement passe à 6. Clique à nouveau tout de suite : rien. Avance de <b>+10 s</b> puis recommence.`,
defis:["Ajoute des pièces rares (attribut <code>Valeur</code> à 5) et lis la valeur avec <code>piece:GetAttribute(\"Valeur\") or 1</code>.","Fais apparaître une nouvelle pièce à une position aléatoire toutes les 5 secondes, avec un maximum de 15 pièces.","Ajoute un multiplicateur x2 pendant 30 secondes quand le joueur touche une pièce spéciale."]},

{id:'pad-vitesse',t:'Pad de vitesse',niv:'Facile',cat:'Gameplay',
d:"Un tapis qui fait courir le joueur deux fois plus vite pendant 5 secondes.",
apprend:['touched','tables','temps'],
h:`<p>La vitesse d'un personnage est la propriété <code>WalkSpeed</code> de son Humanoid (16 par défaut). On l'augmente, on attend, puis on remet la valeur d'origine.</p>
<p>La table <code>boostes</code> retient qui est déjà accéléré : un joueur ne peut pas cumuler les bonus, mais plusieurs joueurs peuvent être accélérés en même temps.</p>`,
setup:`local pad = Instance.new("Part")
pad.Name = "PadVitesse"
pad.Size = Vector3.new(6, 0.4, 6)
pad.Position = Vector3.new(8, 0.2, -6)
pad.Anchored = true
pad.Color = Color3.fromRGB(0, 255, 140)
pad.Material = Enum.Material.Neon
pad.Parent = workspace
script.Parent = pad`,
files:[{nom:'Vitesse',type:'Script',ou:'Workspace > PadVitesse (dans la pièce)',code:`local pad = script.Parent
local VITESSE = 40
local DUREE = 5
local boostes = {}

pad.Touched:Connect(function(hit)
  local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")
  if not humanoid or boostes[humanoid] then return end
  boostes[humanoid] = true
  local nom = hit.Parent.Name   -- gardé : le personnage peut disparaître pendant l'attente

  local normale = humanoid.WalkSpeed
  humanoid.WalkSpeed = VITESSE
  print(nom .. " court à " .. VITESSE)

  task.wait(DUREE)
  humanoid.WalkSpeed = normale
  boostes[humanoid] = nil
  print(nom .. " revient à " .. normale)
end)`}],
essai:`Clique sur <b>Toucher les pièces</b>, puis sur <b>+10 s</b> pour voir la vitesse revenir à 16.`,
defis:["Crée un pad de saut qui augmente <code>JumpPower</code> au lieu de la vitesse.","Ajoute un pad de soin qui rend 10 PV par seconde tant que le joueur reste dessus (utilise aussi <code>TouchEnded</code>).","Change la couleur du pad en gris pendant qu'il recharge, et rends-le inactif pendant 3 secondes pour tout le monde."]},

/* ───────────── MOYEN ───────────── */
{id:'porte-payante',t:'Porte payante',niv:'Moyen',cat:'Économie',
d:"Une porte qui s'ouvre pour les joueurs qui ont payé 25 pièces. Le paiement est retenu pour la suite.",
apprend:['leaderstats','conditions','tables'],
h:`<p>Au premier contact, le serveur vérifie que le joueur a assez de pièces, les retire, puis l'ajoute à la table <code>acces</code>. Les fois suivantes, la porte s'ouvre sans repayer.</p>
<p>Attention : quand le <b>serveur</b> ouvre la porte (CanCollide à false), elle s'ouvre pour <b>tout le monde</b> pendant 3 secondes. Pour une vraie porte VIP qui ne laisse passer que l'acheteur, il faut un LocalScript ou des groupes de collision (voir les défis).</p>
<p>La table est vidée quand un joueur quitte la partie (<code>PlayerRemoving</code>), pour ne pas garder en mémoire des joueurs partis.</p>`,
setup:`-- Un autre script crée normalement le classement (voir « Pièces à ramasser »)
game:GetService("Players").PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Value = 40
  pieces.Parent = stats
end)

local porte = Instance.new("Part")
porte.Name = "PortePayante"
porte.Size = Vector3.new(8, 10, 1)
porte.Position = Vector3.new(0, 5, -12)
porte.Anchored = true
porte.Color = Color3.fromRGB(150, 90, 40)
porte.Parent = workspace
script.Parent = porte`,
files:[{nom:'Porte',type:'Script',ou:'Workspace > PortePayante (dans la pièce)',code:`local Players = game:GetService("Players")
local porte = script.Parent
local PRIX = 25
local OUVERTURE = 3
local ouverte = false
local acces = {}

local function ouvrir()
  ouverte = true
  porte.CanCollide = false
  porte.Transparency = 0.7
  task.wait(OUVERTURE)
  porte.CanCollide = true
  porte.Transparency = 0
  ouverte = false
end

porte.Touched:Connect(function(hit)
  local player = Players:GetPlayerFromCharacter(hit.Parent)
  if not player or ouverte then return end
  local stats = player:FindFirstChild("leaderstats")
  local pieces = stats and stats:FindFirstChild("Pieces")
  if not pieces then return end

  if not acces[player] then
    if pieces.Value < PRIX then
      print(player.Name .. " : il faut " .. PRIX .. " pièces")
      return
    end
    pieces.Value -= PRIX
    acces[player] = true
    print(player.Name .. " a payé l'accès")
  end
  ouvrir()
end)

Players.PlayerRemoving:Connect(function(player)
  acces[player] = nil
end)`}],
essai:`<b>Toucher les pièces</b> : Joueur1 paie (40 → 15) et la porte s'ouvre. <b>+10 s</b> puis <b>Toucher</b> à nouveau : elle s'ouvre gratuitement. Ajoute un <b>Nouveau joueur</b> : il paie à son tour.`,
defis:["Remplace le contact par un <code>ProximityPrompt</code> (« Appuie sur E pour entrer ») dans Studio : <code>prompt.Triggered:Connect(function(player) ... end)</code>.","Sauvegarde l'accès acheté avec un DataStore (voir « Sauvegarde automatique des stats »).","Porte VIP réelle : ouvre la porte uniquement chez l'acheteur, en envoyant un RemoteEvent à son client qui met <code>CanCollide</code> à false localement."]},

{id:'teleporteurs',t:'Téléporteurs reliés',niv:'Moyen',cat:'Gameplay',
d:"Deux pads reliés : marcher sur l'un envoie le joueur sur l'autre. Ajoute autant de paires que tu veux.",
apprend:['arbre','touched','projet-obby'],
h:`<p>Chaque pad porte un <b>attribut</b> <code>Destination</code> qui contient le nom du pad d'arrivée. Ajouter une paire ne demande donc aucune ligne de code : il suffit de régler les attributs dans la fenêtre Propriétés de Studio.</p>
<p>On déplace le personnage entier avec <code>PivotTo</code>, 4 studs au-dessus de la destination. La table <code>enAttente</code> empêche le joueur d'être renvoyé immédiatement par le pad d'arrivée.</p>`,
setup:`local dossier = Instance.new("Folder")
dossier.Name = "Teleporteurs"
dossier.Parent = workspace
local function pad(nom, destination, position, couleur)
  local p = Instance.new("Part")
  p.Name = nom
  p.Size = Vector3.new(5, 0.5, 5)
  p.Position = position
  p.Anchored = true
  p.Color = couleur
  p.Material = Enum.Material.Neon
  p:SetAttribute("Destination", destination)
  p.Parent = dossier
end
pad("PadA", "PadB", Vector3.new(-14, 0.25, -10), Color3.fromRGB(170, 80, 255))
pad("PadB", "PadA", Vector3.new(14, 0.25, -10), Color3.fromRGB(170, 80, 255))`,
files:[{nom:'Teleporteurs',type:'Script',ou:'ServerScriptService',code:`local Players = game:GetService("Players")
local dossier = workspace:WaitForChild("Teleporteurs")
local ATTENTE = 2
local enAttente = {}

local function relier(pad)
  pad.Touched:Connect(function(hit)
    local character = hit.Parent
    local player = Players:GetPlayerFromCharacter(character)
    if not player or enAttente[player] then return end

    local nom = pad:GetAttribute("Destination")
    local cible = nom and dossier:FindFirstChild(nom)
    if not cible then return end

    enAttente[player] = true
    character:PivotTo(cible.CFrame + Vector3.new(0, 4, 0))
    print(player.Name .. " → " .. cible.Name)
    task.wait(ATTENTE)
    enAttente[player] = nil
  end)
end

for _, pad in ipairs(dossier:GetChildren()) do
  relier(pad)
end
dossier.ChildAdded:Connect(relier)`}],
essai:`Clique sur <b>Toucher les pièces</b> : Joueur1 est envoyé sur l'autre pad (regarde la scène). Le deuxième pad est ignoré grâce à <code>enAttente</code>.`,
defis:["Ajoute un troisième pad et fais un circuit A → B → C → A.","Fais payer chaque téléportation 5 pièces.","Ajoute un attribut <code>NiveauMin</code> : seuls les joueurs assez avancés peuvent utiliser le téléporteur."]},

{id:'sauvegarde-stats',t:'Sauvegarde automatique des stats',niv:'Moyen',cat:'Données',
d:"Charge et sauvegarde le classement de chaque joueur avec un DataStore : à l'arrivée, au départ, toutes les 60 s et à l'arrêt du serveur.",
apprend:['erreurs','leaderstats','tables'],
h:`<p>La table <code>STATS</code> liste les valeurs à créer et leur valeur par défaut : ajouter une stat sauvegardée ne demande qu'une ligne.</p>
<p>Toutes les requêtes passent par <code>pcall</code> : un DataStore peut échouer à tout moment. La sauvegarde réessaie trois fois. On sauvegarde à quatre moments : départ du joueur, sauvegarde automatique régulière, arrêt du serveur (<code>game:BindToClose</code>), et la boucle couvre les plantages.</p>
<p>Dans Studio, active « Enable Studio Access to API Services » dans les paramètres du jeu pour tester les DataStores. Change le nom du store (<code>_v1</code>) si tu modifies la structure des données.</p>`,
setup:`-- Simule une sauvegarde d'une partie précédente
local store = game:GetService("DataStoreService"):GetDataStore("StatsJoueurs_v1")
store:SetAsync("joueur_1001", {Pieces = 120, Niveau = 3})`,
files:[{nom:'Sauvegarde',type:'Script',ou:'ServerScriptService',code:`local Players = game:GetService("Players")
local DataStoreService = game:GetService("DataStoreService")
local store = DataStoreService:GetDataStore("StatsJoueurs_v1")

local STATS = {Pieces = 0, Niveau = 1}

local function cle(player)
  return "joueur_" .. player.UserId
end

local function charger(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  for nom, defaut in pairs(STATS) do
    local v = Instance.new("IntValue")
    v.Name = nom
    v.Value = defaut
    v.Parent = stats
  end

  local ok, donnees = pcall(function()
    return store:GetAsync(cle(player))
  end)
  if ok and donnees then
    for nom, valeur in pairs(donnees) do
      local v = stats:FindFirstChild(nom)
      if v then v.Value = valeur end
    end
    print(player.Name .. " : données chargées")
  elseif not ok then
    warn("Chargement raté pour " .. player.Name .. " : " .. tostring(donnees))
  end
  stats.Parent = player
end

local function sauvegarder(player)
  local stats = player:FindFirstChild("leaderstats")
  if not stats then return false end
  local donnees = {}
  for _, v in ipairs(stats:GetChildren()) do
    donnees[v.Name] = v.Value
  end
  for essai = 1, 3 do
    local ok, err = pcall(function()
      store:SetAsync(cle(player), donnees)
    end)
    if ok then
      print(player.Name .. " : sauvegardé")
      return true
    end
    warn("Sauvegarde ratée (essai " .. essai .. ") : " .. tostring(err))
    task.wait(2)
  end
  return false
end

Players.PlayerAdded:Connect(charger)
Players.PlayerRemoving:Connect(sauvegarder)
for _, player in ipairs(Players:GetPlayers()) do
  task.spawn(charger, player)
end

-- Sauvegarde de sécurité régulière
task.spawn(function()
  while true do
    task.wait(60)
    for _, player in ipairs(Players:GetPlayers()) do
      task.spawn(sauvegarder, player)
    end
  end
end)

-- Avant l'arrêt du serveur
game:BindToClose(function()
  for _, player in ipairs(Players:GetPlayers()) do
    sauvegarder(player)
  end
end)`}],
essai:`Joueur1 arrive avec les 120 pièces et le niveau 3 enregistrés précédemment. Clique sur <b>Joueur1 quitte</b> pour voir la sauvegarde.`,
defis:["Sauvegarde aussi un inventaire : une table <code>{Epee = 1, Potion = 3}</code> à côté des stats.","Remplace <code>SetAsync</code> par <code>UpdateAsync</code> pour ne jamais écraser des données plus récentes.","Ajoute un classement global avec <code>DataStoreService:GetOrderedDataStore</code> (dans Studio)."]},

{id:'boutique',t:'Boutique avec RemoteEvent',niv:'Moyen',cat:'Économie',
d:"Une boutique sécurisée : le client clique sur un bouton, le serveur vérifie tout et ajoute l'objet à l'inventaire.",
apprend:['remote-events','modules','tables'],
h:`<p>Le <b>catalogue</b> est un ModuleScript dans ReplicatedStorage : le serveur s'en sert pour les vrais prix, et le client pour afficher le texte des boutons. Le client n'envoie que l'<b>identifiant</b> de l'objet, jamais le prix.</p>
<p>Le serveur fait trois vérifications avant chaque achat : anti-spam (un achat toutes les 0,5 s maximum), argument valide (une chaîne qui existe dans le catalogue), assez de pièces.</p>
<p>Dans Studio, crée un <b>ScreenGui</b> nommé Boutique dans StarterGui, avec des <b>TextButton</b> nommés comme les identifiants du catalogue (Epee, Bouclier, Potion) et le LocalScript à l'intérieur.</p>`,
files:[{nom:'Boutique',type:'Script',ou:'ServerScriptService',code:`local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Catalogue = require(ReplicatedStorage.Catalogue)

local acheter = Instance.new("RemoteEvent")
acheter.Name = "Acheter"
acheter.Parent = ReplicatedStorage

local dernierAchat = {}

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Value = 100
  pieces.Parent = stats

  local inventaire = Instance.new("Folder")
  inventaire.Name = "Inventaire"
  inventaire.Parent = player
end)

Players.PlayerRemoving:Connect(function(player)
  dernierAchat[player] = nil
end)

acheter.OnServerEvent:Connect(function(player, idObjet)
  -- 1. anti-spam
  local maintenant = os.clock()
  if dernierAchat[player] and maintenant - dernierAchat[player] < 0.5 then return end
  dernierAchat[player] = maintenant

  -- 2. argument valide ?
  if typeof(idObjet) ~= "string" then return end
  local objet = Catalogue[idObjet]
  if not objet then return end

  -- 3. assez de pièces ?
  local pieces = player.leaderstats.Pieces
  if pieces.Value < objet.prix then
    print(player.Name .. " n'a pas assez de pièces pour : " .. objet.nom)
    return
  end

  pieces.Value -= objet.prix
  local quantite = player.Inventaire:FindFirstChild(idObjet)
  if not quantite then
    quantite = Instance.new("IntValue")
    quantite.Name = idObjet
    quantite.Parent = player.Inventaire
  end
  quantite.Value += 1
  print(player.Name .. " achète : " .. objet.nom .. " (reste " .. pieces.Value .. ")")
end)`},
{nom:'Catalogue',type:'ModuleScript',ou:'ReplicatedStorage',code:`local Catalogue = {
  Epee = {nom = "Épée", prix = 50},
  Bouclier = {nom = "Bouclier", prix = 30},
  Potion = {nom = "Potion de soin", prix = 10},
}

return Catalogue`},
{nom:'BoutonsBoutique',type:'LocalScript',ou:'StarterGui > Boutique (ScreenGui)',code:`local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Catalogue = require(ReplicatedStorage:WaitForChild("Catalogue"))
local acheter = ReplicatedStorage:WaitForChild("Acheter")
local gui = script.Parent

for id, objet in pairs(Catalogue) do
  local bouton = gui:FindFirstChild(id)
  if bouton then
    bouton.Text = objet.nom .. " - " .. objet.prix .. " pièces"
    bouton.Activated:Connect(function()
      acheter:FireServer(id)
    end)
  end
end`}],
sim:`task.wait(2)
local acheter = game.ReplicatedStorage.Acheter
acheter:FireServer("Epee")
task.wait(1)
acheter:FireServer("Potion")
task.wait(1)
acheter:FireServer("Epee")     -- plus assez de pièces
task.wait(1)
acheter:FireServer("Dragon")   -- objet inconnu : ignoré
acheter:FireServer(12345)      -- mauvais type : ignoré`,
essai:`La fin du code simule les clics du joueur. Regarde la Sortie, le classement et le dossier <code>Inventaire</code> de Joueur1 dans l'explorateur.`,
defis:["Ajoute un objet « Potion » utilisable : un RemoteEvent <code>Utiliser</code> qui retire une potion et rend 30 PV.","Affiche un message d'erreur côté client : utilise une RemoteFunction qui renvoie <code>true</code> ou la raison du refus.","Ajoute des promotions : un attribut <code>Promo</code> sur ReplicatedStorage qui réduit tous les prix de 20 %."]},

/* ───────────── DIFFICILE ───────────── */
{id:'oeufs-familiers',t:'Œufs à familiers (gacha complet)',niv:'Difficile',cat:'Économie',
d:"Plusieurs œufs avec leurs familiers, leurs probabilités, une pitié par joueur et un inventaire. Le genre des jeux de simulateurs.",
apprend:['projet-gacha','modules','remote-events'],
h:`<p>Le module <code>Oeufs</code> décrit chaque œuf (prix, familiers et poids) et calcule les <b>probabilités</b> à afficher. Il est dans ReplicatedStorage pour que le client puisse les montrer au joueur avant l'achat. C'est obligatoire si l'œuf s'achète avec des Robux, directement ou indirectement.</p>
<p>Le serveur utilise un générateur <code>Random.new()</code>. Après 9 familiers communs de suite, le tirage suivant ignore les communs : c'est la <b>pitié</b>.</p>
<p>Chaque familier obtenu devient une <code>StringValue</code> dans le dossier <code>Familiers</code> du joueur, que l'interface peut afficher.</p>`,
files:[{nom:'Oeufs',type:'Script',ou:'ServerScriptService',code:`local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Oeufs = require(ReplicatedStorage.Oeufs)

local PITIE = 10
local rng = Random.new()
local pitie = {}

local ouvrir = Instance.new("RemoteEvent")
ouvrir.Name = "OuvrirOeuf"
ouvrir.Parent = ReplicatedStorage

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Value = 600
  pieces.Parent = stats

  local familiers = Instance.new("Folder")
  familiers.Name = "Familiers"
  familiers.Parent = player
  pitie[player] = 0
end)

Players.PlayerRemoving:Connect(function(player)
  pitie[player] = nil
end)

ouvrir.OnServerEvent:Connect(function(player, oeufId)
  if typeof(oeufId) ~= "string" then return end
  local oeuf = Oeufs.LISTE[oeufId]
  if not oeuf or not pitie[player] then return end

  local pieces = player.leaderstats.Pieces
  if pieces.Value < oeuf.prix then
    print(player.Name .. " n'a pas assez de pièces")
    return
  end
  pieces.Value -= oeuf.prix

  local forcer = pitie[player] >= PITIE - 1
  local familier = Oeufs.tirer(oeufId, rng, forcer)
  if familier.rarete == "Commun" then
    pitie[player] += 1
  else
    pitie[player] = 0
  end

  local v = Instance.new("StringValue")
  v.Name = familier.nom
  v.Value = familier.rarete
  v.Parent = player.Familiers
  print(player.Name .. " ouvre un œuf " .. oeufId .. " : " .. familier.nom .. " (" .. familier.rarete .. ")")
end)`},
{nom:'Oeufs',type:'ModuleScript',ou:'ReplicatedStorage',code:`local Oeufs = {}

Oeufs.LISTE = {
  Commun = {
    prix = 50,
    familiers = {
      {nom = "Chat", rarete = "Commun", poids = 50},
      {nom = "Chien", rarete = "Commun", poids = 35},
      {nom = "Renard", rarete = "Rare", poids = 12},
      {nom = "Licorne", rarete = "Légendaire", poids = 3},
    },
  },
  Dore = {
    prix = 200,
    familiers = {
      {nom = "Hibou", rarete = "Rare", poids = 60},
      {nom = "Dragon", rarete = "Épique", poids = 35},
      {nom = "Phénix", rarete = "Légendaire", poids = 5},
    },
  },
}

local function total(liste)
  local t = 0
  for _, f in ipairs(liste) do
    t += f.poids
  end
  return t
end

-- Probabilités à afficher au joueur avant l'achat
function Oeufs.probabilites(oeufId)
  local familiers = Oeufs.LISTE[oeufId].familiers
  local somme = total(familiers)
  local resultat = {}
  for _, f in ipairs(familiers) do
    table.insert(resultat, {nom = f.nom, pourcentage = f.poids / somme * 100})
  end
  return resultat
end

function Oeufs.tirer(oeufId, rng, forcerRare)
  local candidats = Oeufs.LISTE[oeufId].familiers
  if forcerRare then
    local rares = {}
    for _, f in ipairs(candidats) do
      if f.rarete ~= "Commun" then
        table.insert(rares, f)
      end
    end
    candidats = rares
  end
  local tirage = rng:NextNumber(0, total(candidats))
  local cumul = 0
  for _, f in ipairs(candidats) do
    cumul += f.poids
    if tirage < cumul then
      return f
    end
  end
  return candidats[#candidats]
end

return Oeufs`},
{nom:'MagasinOeufs',type:'LocalScript',ou:'StarterGui > Oeufs (ScreenGui)',code:`local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Oeufs = require(ReplicatedStorage:WaitForChild("Oeufs"))
local ouvrir = ReplicatedStorage:WaitForChild("OuvrirOeuf")
local gui = script.Parent

-- Affiche les probabilités dans un TextLabel « Chances »
local lignes = {}
for _, p in ipairs(Oeufs.probabilites("Commun")) do
  table.insert(lignes, string.format("%s : %.1f %%", p.nom, p.pourcentage))
end
gui.Chances.Text = table.concat(lignes, "\\n")

gui.OuvrirCommun.Activated:Connect(function()
  ouvrir:FireServer("Commun")
end)
gui.OuvrirDore.Activated:Connect(function()
  ouvrir:FireServer("Dore")
end)`}],
sim:`local Oeufs = require(game.ReplicatedStorage.Oeufs)
for _, p in ipairs(Oeufs.probabilites("Commun")) do
  print(string.format("Chances %s : %.1f %%", p.nom, p.pourcentage))
end
task.wait(2)
local ouvrir = game.ReplicatedStorage.OuvrirOeuf
for i = 1, 8 do
  ouvrir:FireServer("Commun")
end
ouvrir:FireServer("Dore")`,
essai:`Le joueur simulé affiche les probabilités, ouvre 8 œufs communs et un œuf doré. Regarde le dossier <code>Familiers</code> de Joueur1 dans l'explorateur. Relance pour d'autres résultats.`,
defis:["Sauvegarde les familiers avec un DataStore (une table <code>{Chat = 2, Dragon = 1}</code>).","Ajoute la fusion : 3 familiers identiques donnent une version « Doré » du familier.","Ajoute un bonus de chance temporaire qui double le poids des Légendaires pendant 10 minutes (et affiche les nouvelles probabilités)."]},

{id:'manches-arene',t:'Manches avec arène et lobby',niv:'Difficile',cat:'Mini-jeux',
d:"Une boucle de jeu complète : attente des joueurs, intermission, téléportation dans l'arène, survie, gagnants renvoyés au lobby.",
apprend:['projet-manches','temps','remote-events'],
h:`<p>L'état de la partie est publié dans une <code>StringValue</code> de ReplicatedStorage : le LocalScript l'affiche en haut de l'écran sans aucun RemoteEvent, grâce à la réplication automatique.</p>
<p>Une manche s'arrête au bout du temps imparti <b>ou</b> dès qu'il ne reste plus personne : <code>next(vivants)</code> vaut nil quand la table est vide. Les connexions <code>Died</code> sont coupées à chaque fin de manche.</p>
<p>Les durées sont courtes pour tester dans l'atelier ; dans ton jeu, mets plutôt 15 s d'intermission et 2 minutes de manche.</p>`,
setup:`local function dalle(nom, position, couleur)
  local p = Instance.new("Part")
  p.Name = nom
  p.Size = Vector3.new(14, 1, 14)
  p.Position = position
  p.Anchored = true
  p.Color = couleur
  p.Parent = workspace
end
dalle("Lobby", Vector3.new(0, 0.5, 14), Color3.fromRGB(80, 160, 255))
dalle("Arene", Vector3.new(0, 0.5, -14), Color3.fromRGB(230, 120, 60))`,
files:[{nom:'Manches',type:'Script',ou:'ServerScriptService',code:`local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local MIN_JOUEURS = 1
local INTERMISSION = 5
local DUREE = 15
local arene = workspace:WaitForChild("Arene")
local lobby = workspace:WaitForChild("Lobby")

local etat = Instance.new("StringValue")
etat.Name = "EtatPartie"
etat.Parent = ReplicatedStorage

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local victoires = Instance.new("IntValue")
  victoires.Name = "Victoires"
  victoires.Parent = stats
end)

local function compteARebours(secondes, texte)
  for s = secondes, 1, -1 do
    etat.Value = texte .. " (" .. s .. ")"
    task.wait(1)
  end
end

local function teleporter(player, cible)
  local character = player.Character
  if character then
    local decalage = Vector3.new(math.random(-4, 4), 4, math.random(-4, 4))
    character:PivotTo(cible.CFrame + decalage)
  end
end

while true do
  while #Players:GetPlayers() < MIN_JOUEURS do
    etat.Value = "En attente de joueurs…"
    task.wait(1)
  end

  compteARebours(INTERMISSION, "Intermission")

  local vivants, connexions = {}, {}
  for _, player in ipairs(Players:GetPlayers()) do
    local humanoid = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
    if humanoid and humanoid.Health > 0 then
      vivants[player] = true
      teleporter(player, arene)
      table.insert(connexions, humanoid.Died:Connect(function()
        vivants[player] = nil
      end))
    end
  end
  print("Manche lancée avec " .. #connexions .. " joueur(s)")

  local fin = time() + DUREE
  while time() < fin and next(vivants) do
    etat.Value = "Manche : " .. math.ceil(fin - time()) .. " s"
    task.wait(1)
  end

  for _, c in ipairs(connexions) do
    c:Disconnect()
  end
  local gagnants = {}
  for player in pairs(vivants) do
    if player.Parent then
      player.leaderstats.Victoires.Value += 1
      table.insert(gagnants, player.Name)
      teleporter(player, lobby)
    end
  end
  if #gagnants > 0 then
    print("Gagnants : " .. table.concat(gagnants, ", "))
  else
    print("Personne n'a survécu")
  end
  etat.Value = "Fin de la manche"
  task.wait(3)
end`},
{nom:'AffichageEtat',type:'LocalScript',ou:'StarterGui > Interface (ScreenGui) > Etat (TextLabel)',code:`local ReplicatedStorage = game:GetService("ReplicatedStorage")
local etat = ReplicatedStorage:WaitForChild("EtatPartie")
local label = script.Parent

local function afficher()
  label.Text = etat.Value
end

etat.Changed:Connect(afficher)
afficher()`}],
essai:`La manche commence vers 6 s : Joueur1 est téléporté dans l'arène (dalle orange), puis renvoyé au lobby à la fin. Utilise <b>+10 s</b> pour enchaîner les manches et regarde <code>EtatPartie</code> dans l'explorateur.`,
defis:["Ajoute de la lave qui monte dans l'arène pendant la manche (augmente <code>Position.Y</code> chaque seconde).","Choisis une arène au hasard parmi plusieurs (dossier <code>Arenes</code>) à chaque manche.","Donne 10 pièces aux participants et 50 aux gagnants, avec un classement à deux colonnes."]},

{id:'vagues-ennemis',t:'Vagues d\'ennemis',niv:'Difficile',cat:'Combat',
d:"Des vagues de zombies de plus en plus nombreux et résistants. Il faut tous les éliminer pour passer à la vague suivante.",
apprend:['projet-combat','fonctions-avancees','temps'],
h:`<p>Chaque ennemi est un <b>Model</b> avec une pièce <code>HumanoidRootPart</code> et un <code>Humanoid</code> qui gère sa vie. La fonction <code>creerEnnemi</code> est une fabrique : chaque ennemi garde sa propre table de recharge grâce à une closure.</p>
<p>Pour attendre la fin d'une vague, on compte les ennemis restants et un <code>BindableEvent</code> est déclenché quand il n'en reste plus : <code>fini.Event:Wait()</code> met la boucle en pause jusque-là, sans vérifier en boucle.</p>
<p>Ici, le joueur blesse un ennemi en le touchant. Dans un vrai jeu, ce serait une épée (un <code>Tool</code>) ou un projectile, et les ennemis se déplaceraient avec <code>humanoid:MoveTo(...)</code>.</p>`,
files:[{nom:'Vagues',type:'Script',ou:'ServerScriptService',code:`local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local ENNEMIS_PAR_VAGUE = 2
local RECOMPENSE = 10

local dossier = Instance.new("Folder")
dossier.Name = "Ennemis"
dossier.Parent = workspace

local vague = Instance.new("IntValue")
vague.Name = "Vague"
vague.Parent = ReplicatedStorage

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Parent = stats
end)

local function creerEnnemi(position, pv)
  local modele = Instance.new("Model")
  modele.Name = "Zombie"
  local corps = Instance.new("Part")
  corps.Name = "HumanoidRootPart"
  corps.Size = Vector3.new(2, 4, 2)
  corps.Position = position
  corps.Anchored = true
  corps.Color = Color3.fromRGB(90, 160, 90)
  corps.Parent = modele
  local humanoid = Instance.new("Humanoid")
  humanoid.MaxHealth = pv
  humanoid.Health = pv
  humanoid.Parent = modele
  modele.PrimaryPart = corps
  modele.Parent = dossier

  local recharge = {}
  corps.Touched:Connect(function(hit)
    local player = Players:GetPlayerFromCharacter(hit.Parent)
    if not player or recharge[player] or humanoid.Health <= 0 then return end
    recharge[player] = true
    humanoid:TakeDamage(25)
    if humanoid.Health <= 0 then
      player.leaderstats.Pieces.Value += RECOMPENSE
    end
    task.wait(0.5)
    recharge[player] = nil
  end)
  return humanoid
end

local function lancerVague(n)
  vague.Value = n
  local nombre = n * ENNEMIS_PAR_VAGUE
  local restants = nombre
  local fini = Instance.new("BindableEvent")

  for i = 1, nombre do
    local angle = i / nombre * math.pi * 2
    local position = Vector3.new(math.cos(angle) * 12, 2, math.sin(angle) * 12 - 6)
    local humanoid = creerEnnemi(position, 50 + n * 25)
    humanoid.Died:Connect(function()
      restants -= 1
      local modele = humanoid.Parent
      task.delay(1, function()
        modele:Destroy()
      end)
      if restants == 0 then
        fini:Fire()
      end
    end)
  end

  print("Vague " .. n .. " : " .. nombre .. " zombies (" .. (50 + n * 25) .. " PV)")
  fini.Event:Wait()
  fini:Destroy()
  print("Vague " .. n .. " terminée !")
end

task.wait(3)
local n = 1
while true do
  lancerVague(n)
  n += 1
  task.wait(5)
end`}],
essai:`La vague 1 apparaît à 3 s (2 zombies de 75 PV). Chaque clic sur <b>Toucher les pièces</b> leur inflige 25 dégâts : trois clics terminent la vague, et la suivante arrive 5 secondes plus tard.`,
defis:["Ajoute un boss toutes les 5 vagues : un seul ennemi, plus grand, avec 10 fois plus de PV.","Affiche un compte à rebours de 5 secondes entre deux vagues dans une StringValue.","Fais avancer les zombies vers le joueur le plus proche (dans Studio : <code>humanoid:MoveTo(cible.Position)</code> avec des ennemis non ancrés)."]},

/* ───────────── EXPERT ───────────── */
{id:'inventaire-poo',t:'Inventaire orienté objet et sauvegardé',niv:'Expert',cat:'Données',
d:"Une classe Inventaire réutilisable (cases limitées, piles, événement de changement), synchronisée vers le client et sauvegardée.",
apprend:['poo','modules','erreurs'],
h:`<p>La classe <code>Inventaire</code> ne connaît pas Roblox : elle gère des données (ajouter, retirer, quantité, exporter). On peut ainsi la tester seule et la réutiliser pour un coffre ou un magasin. Elle signale chaque changement avec un <code>BindableEvent</code>.</p>
<p>Le script serveur crée un inventaire par joueur et le <b>reflète</b> dans un dossier <code>Sac</code> (une IntValue par objet). Le client lit ce dossier pour l'affichage, sans pouvoir le modifier pour le serveur.</p>
<p>Le butin ramassé dans le monde porte un attribut <code>Objet</code>. Le RemoteEvent <code>Utiliser</code> consomme une potion pour soigner : le serveur vérifie que le joueur en possède une.</p>`,
setup:`local butin = Instance.new("Folder")
butin.Name = "Butin"
butin.Parent = workspace
local objets = {"Potion", "Potion", "Pomme", "Epee"}
for i, objet in ipairs(objets) do
  local p = Instance.new("Part")
  p.Name = objet
  p.Size = Vector3.new(2, 2, 2)
  p.Position = Vector3.new(i * 5 - 12, 1, -8)
  p.Anchored = true
  p.Color = objet == "Potion" and Color3.fromRGB(255, 80, 160) or Color3.fromRGB(200, 200, 90)
  p:SetAttribute("Objet", objet)
  p.Parent = butin
end`,
files:[{nom:'Inventaires',type:'Script',ou:'ServerScriptService',code:`local Players = game:GetService("Players")
local ServerStorage = game:GetService("ServerStorage")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local DataStoreService = game:GetService("DataStoreService")
local Inventaire = require(ServerStorage.Inventaire)

local store = DataStoreService:GetDataStore("Inventaires_v1")
local inventaires = {}

local utiliser = Instance.new("RemoteEvent")
utiliser.Name = "Utiliser"
utiliser.Parent = ReplicatedStorage

local function refleter(player, inv)
  local sac = Instance.new("Folder")
  sac.Name = "Sac"
  local function maj(id, quantite)
    local v = sac:FindFirstChild(id)
    if quantite <= 0 then
      if v then v:Destroy() end
      return
    end
    if not v then
      v = Instance.new("IntValue")
      v.Name = id
      v.Parent = sac
    end
    v.Value = quantite
  end
  for id, quantite in pairs(inv:exporter()) do
    maj(id, quantite)
  end
  inv.changement.Event:Connect(maj)
  sac.Parent = player
end

Players.PlayerAdded:Connect(function(player)
  local ok, donnees = pcall(function()
    return store:GetAsync("inv_" .. player.UserId)
  end)
  local inv = Inventaire.new(ok and donnees or nil)
  inventaires[player] = inv
  refleter(player, inv)
end)

Players.PlayerRemoving:Connect(function(player)
  local inv = inventaires[player]
  if not inv then return end
  inventaires[player] = nil
  local ok, err = pcall(function()
    store:SetAsync("inv_" .. player.UserId, inv:exporter())
  end)
  if not ok then warn("Inventaire non sauvegardé : " .. tostring(err)) end
  inv:detruire()
end)

-- Ramasser le butin
for _, objet in ipairs(workspace:WaitForChild("Butin"):GetChildren()) do
  objet.Touched:Connect(function(hit)
    local player = Players:GetPlayerFromCharacter(hit.Parent)
    local inv = player and inventaires[player]
    if not inv or not objet.Parent then return end
    local ok, raison = inv:ajouter(objet:GetAttribute("Objet"), 1)
    if ok then
      print(player.Name .. " ramasse : " .. objet:GetAttribute("Objet"))
      objet:Destroy()
    else
      print(raison)
    end
  end)
end

-- Utiliser une potion
utiliser.OnServerEvent:Connect(function(player, id)
  local inv = inventaires[player]
  local humanoid = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
  if not inv or not humanoid or id ~= "Potion" then return end
  if inv:retirer("Potion", 1) then
    humanoid.Health = math.min(humanoid.Health + 30, humanoid.MaxHealth)
    print(player.Name .. " boit une potion : " .. humanoid.Health .. " PV")
  else
    print(player.Name .. " n'a pas de potion")
  end
end)`},
{nom:'Inventaire',type:'ModuleScript',ou:'ServerStorage',code:`local Inventaire = {}
Inventaire.__index = Inventaire
Inventaire.CASES_MAX = 20

function Inventaire.new(donnees)
  local self = setmetatable({}, Inventaire)
  self.objets = {}
  self.changement = Instance.new("BindableEvent")
  if type(donnees) == "table" then
    for id, quantite in pairs(donnees) do
      self.objets[id] = quantite
    end
  end
  return self
end

function Inventaire:cases()
  local n = 0
  for _ in pairs(self.objets) do
    n += 1
  end
  return n
end

function Inventaire:quantite(id)
  return self.objets[id] or 0
end

function Inventaire:ajouter(id, quantite)
  quantite = quantite or 1
  if type(id) ~= "string" or quantite <= 0 then
    return false, "Objet invalide"
  end
  if not self.objets[id] and self:cases() >= Inventaire.CASES_MAX then
    return false, "Inventaire plein"
  end
  self.objets[id] = self:quantite(id) + quantite
  self.changement:Fire(id, self.objets[id])
  return true
end

function Inventaire:retirer(id, quantite)
  quantite = quantite or 1
  local actuel = self:quantite(id)
  if actuel < quantite then
    return false, "Pas assez de " .. tostring(id)
  end
  local reste = actuel - quantite
  self.objets[id] = reste > 0 and reste or nil
  self.changement:Fire(id, reste)
  return true
end

function Inventaire:exporter()
  return table.clone(self.objets)
end

function Inventaire:detruire()
  self.changement:Destroy()
end

return Inventaire`},
{nom:'Sac',type:'LocalScript',ou:'StarterGui > Inventaire (ScreenGui) > Liste (TextLabel)',code:`local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local utiliser = ReplicatedStorage:WaitForChild("Utiliser")
local sac = Players.LocalPlayer:WaitForChild("Sac")
local label = script.Parent

local function afficher()
  local lignes = {}
  for _, v in ipairs(sac:GetChildren()) do
    table.insert(lignes, v.Name .. " x" .. v.Value)
  end
  table.sort(lignes)
  label.Text = #lignes > 0 and table.concat(lignes, "\\n") or "Sac vide"
end

sac.ChildAdded:Connect(function(v)
  v.Changed:Connect(afficher)
  afficher()
end)
sac.ChildRemoved:Connect(afficher)
for _, v in ipairs(sac:GetChildren()) do
  v.Changed:Connect(afficher)
end
afficher()

-- Touche P pour boire une potion
game:GetService("UserInputService").InputBegan:Connect(function(input, traite)
  if not traite and input.KeyCode == Enum.KeyCode.P then
    utiliser:FireServer("Potion")
  end
end)`}],
sim:`task.wait(2)
local joueur = game.Players.Joueur1
joueur.Character.Humanoid.Health = 40
__toucherTout()                                  -- ramasse tout le butin
game.ReplicatedStorage.Utiliser:FireServer("Potion")
task.wait(1)
game.ReplicatedStorage.Utiliser:FireServer("Potion")
task.wait(1)
game.ReplicatedStorage.Utiliser:FireServer("Potion")  -- plus de potion`,
essai:`Le joueur simulé ramasse le butin et boit deux potions (40 → 70 → 100 PV). Ouvre le dossier <code>Sac</code> de Joueur1 dans l'explorateur, puis clique sur <b>Joueur1 quitte</b> pour sauvegarder.`,
defis:["Ajoute une limite de pile (99 maximum par objet) dans <code>ajouter</code>.","Écris une méthode <code>transferer(autreInventaire, id, quantite)</code> pour un système d'échange ou un coffre.","Écris un petit test : crée un inventaire, remplis les 20 cases, vérifie que la 21e est refusée."]},

{id:'systeme-quetes',t:'Système de quêtes',niv:'Expert',cat:'Progression',
d:"Une chaîne de quêtes pilotée par des événements : définitions partagées, progression par joueur, récompenses et affichage côté client.",
apprend:['modules','fonctions-avancees','leaderstats'],
h:`<p>Les <b>définitions</b> des quêtes (titre, type d'action, objectif, récompense) sont dans un module partagé : on ajoute une quête en ajoutant une ligne. Le <b>gestionnaire</b> (module serveur) garde la progression de chaque joueur et expose une seule fonction publique : <code>progresser(player, typeAction, montant)</code>.</p>
<p>Le reste du jeu ne connaît pas les quêtes : la pièce ramassée dit juste « ce joueur a fait l'action <i>piece</i> ». C'est un couplage faible, qui permet d'ajouter des quêtes sans toucher au reste du code.</p>
<p>La progression est publiée en <b>attributs</b> sur le Player (<code>QueteTitre</code>, <code>QueteProgres</code>, <code>QueteObjectif</code>), répliqués automatiquement : le client les affiche avec <code>GetAttributeChangedSignal</code>.</p>`,
setup:`local pieces = Instance.new("Folder")
pieces.Name = "PiecesQuete"
pieces.Parent = workspace
for i = 1, 6 do
  local p = Instance.new("Part")
  p.Name = "Piece"
  p.Size = Vector3.new(2, 2, 0.5)
  p.Position = Vector3.new(i * 4 - 14, 2, -4)
  p.Anchored = true
  p.Color = Color3.fromRGB(255, 200, 0)
  p.Material = Enum.Material.Neon
  p.Parent = pieces
end
local cibles = Instance.new("Folder")
cibles.Name = "Cibles"
cibles.Parent = workspace
for i = 1, 3 do
  local c = Instance.new("Part")
  c.Name = "Cible" .. i
  c.Size = Vector3.new(3, 3, 1)
  c.Position = Vector3.new(i * 8 - 16, 1.5, -14)
  c.Anchored = true
  c.Color = Color3.fromRGB(230, 50, 50)
  c.Parent = cibles
end`,
files:[{nom:'Monde',type:'Script',ou:'ServerScriptService',code:`local Players = game:GetService("Players")
local ServerScriptService = game:GetService("ServerScriptService")
local GestionQuetes = require(ServerScriptService.GestionQuetes)

GestionQuetes.demarrer()

-- Pièces : chaque pièce ramassée réapparaît après 5 s
for _, piece in ipairs(workspace:WaitForChild("PiecesQuete"):GetChildren()) do
  local active = true
  piece.Touched:Connect(function(hit)
    local player = Players:GetPlayerFromCharacter(hit.Parent)
    if not player or not active then return end
    active = false
    piece.Transparency = 1
    GestionQuetes.progresser(player, "piece", 1)
    task.wait(5)
    piece.Transparency = 0
    active = true
  end)
end

-- Cibles : chaque cible ne compte qu'une fois par joueur
for _, cible in ipairs(workspace:WaitForChild("Cibles"):GetChildren()) do
  local dejaTouchee = {}
  cible.Touched:Connect(function(hit)
    local player = Players:GetPlayerFromCharacter(hit.Parent)
    if not player or dejaTouchee[player] then return end
    dejaTouchee[player] = true
    GestionQuetes.progresser(player, "cible", 1)
  end)
end`},
{nom:'GestionQuetes',type:'ModuleScript',ou:'ServerScriptService',code:`local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Quetes = require(ReplicatedStorage.Quetes)

local GestionQuetes = {}
local etats = {}

local function publier(player)
  local etat = etats[player]
  local quete = Quetes.LISTE[etat.index]
  player:SetAttribute("QueteTitre", quete and quete.titre or "Toutes les quêtes sont terminées !")
  player:SetAttribute("QueteProgres", etat.progres)
  player:SetAttribute("QueteObjectif", quete and quete.objectif or 0)
end

function GestionQuetes.progresser(player, typeAction, montant)
  local etat = etats[player]
  local quete = etat and Quetes.LISTE[etat.index]
  if not quete or quete.type ~= typeAction then return end

  etat.progres = math.min(etat.progres + (montant or 1), quete.objectif)
  if etat.progres >= quete.objectif then
    player.leaderstats.Pieces.Value += quete.recompense
    print(player.Name .. " termine « " .. quete.titre .. " » : +" .. quete.recompense .. " pièces")
    etat.index += 1
    etat.progres = 0
  end
  publier(player)
end

function GestionQuetes.demarrer()
  local function arrivee(player)
    local stats = Instance.new("Folder")
    stats.Name = "leaderstats"
    stats.Parent = player
    local pieces = Instance.new("IntValue")
    pieces.Name = "Pieces"
    pieces.Parent = stats
    etats[player] = {index = 1, progres = 0}
    publier(player)
  end
  Players.PlayerAdded:Connect(arrivee)
  for _, player in ipairs(Players:GetPlayers()) do
    arrivee(player)
  end
  Players.PlayerRemoving:Connect(function(player)
    etats[player] = nil
  end)
end

return GestionQuetes`},
{nom:'Quetes',type:'ModuleScript',ou:'ReplicatedStorage',code:`local Quetes = {}

Quetes.LISTE = {
  {titre = "Ramasse 5 pièces", type = "piece", objectif = 5, recompense = 20},
  {titre = "Touche les 3 cibles", type = "cible", objectif = 3, recompense = 50},
  {titre = "Ramasse encore 6 pièces", type = "piece", objectif = 6, recompense = 100},
}

return Quetes`},
{nom:'AffichageQuete',type:'LocalScript',ou:'StarterGui > Interface (ScreenGui) > Quete (TextLabel)',code:`local player = game:GetService("Players").LocalPlayer
local label = script.Parent

local function afficher()
  local titre = player:GetAttribute("QueteTitre") or ""
  local progres = player:GetAttribute("QueteProgres") or 0
  local objectif = player:GetAttribute("QueteObjectif") or 0
  if objectif > 0 then
    label.Text = titre .. " (" .. progres .. "/" .. objectif .. ")"
  else
    label.Text = titre
  end
end

for _, nom in ipairs({"QueteTitre", "QueteProgres", "QueteObjectif"}) do
  player:GetAttributeChangedSignal(nom):Connect(afficher)
end
afficher()`}],
essai:`Clique plusieurs fois sur <b>Toucher les pièces</b> (avec <b>+10 s</b> entre deux pour que les pièces réapparaissent) et regarde les quêtes s'enchaîner dans la Sortie et le classement.`,
defis:["Ajoute une quête « Survis 60 secondes » avec un type <code>temps</code>, que tu fais progresser chaque seconde.","Sauvegarde l'état des quêtes (<code>index</code> et <code>progres</code>) avec un DataStore.","Permets plusieurs quêtes actives en même temps (une liste de quêtes en cours au lieu d'un index)."]}
];
function assemblerProjet(p){
  const serv=p.files.filter(f=>f.type==='Script'),mods=p.files.filter(f=>f.type==='ModuleScript'),locs=p.files.filter(f=>f.type==='LocalScript');
  const svc=ou=>(ou.match(/^(ReplicatedStorage|ServerStorage|ServerScriptService)/)||[,'ReplicatedStorage'])[1];
  const out=[];
  if(p.setup)out.push('-- ===== Mise en place : ce que tu construirais à la main dans Studio =====',p.setup,'');
  for(const f of serv){
    out.push(`-- ===== Script « ${f.nom} » (${f.ou}) =====`);
    out.push(serv.length>1?'task.spawn(function()\n'+f.code+'\nend)':f.code,'');
  }
  for(const f of locs)out.push(`-- (LocalScript « ${f.nom} » : côté joueur, non exécuté dans l'atelier)`);
  if(p.sim)out.push('','-- ===== Simulation des actions du joueur (remplace le LocalScript) =====',p.sim);
  for(const f of mods)out.push('',`--!module ${f.nom} ${svc(f.ou)}`,f.code);
  return out.join('\n')+'\n';
}
if(typeof module!=='undefined')module.exports={BIBLIO,assemblerProjet};
