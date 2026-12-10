const LESSONS=[
{id:'premier-script',mod:'Les bases du Lua',t:'Ton premier script',
h:`<p>Sur Roblox, tout ce qui bouge, compte des points ou réagit au joueur est écrit en <b>Luau</b>, la version de Lua créée par Roblox. Un script est une liste d'instructions que l'ordinateur exécute <b>de haut en bas</b>, une ligne après l'autre.</p>
<p>La première instruction à connaître est <code>print</code>. Elle écrit un message dans la fenêtre <b>Sortie</b> (Output dans Roblox Studio). C'est ton meilleur outil pour comprendre ce que fait ton code : en cas de doute, affiche la valeur !</p>
<pre>print("Salut !")   -- affiche : Salut !
print(2 + 3)       -- affiche : 5</pre>
<p>Tout ce qui suit <code>--</code> est un <b>commentaire</b> : il est ignoré, il sert à expliquer ton code. Pour écrire sur plusieurs lignes : <code>--[[ ... ]]</code>.</p>
<p>Le texte doit toujours être entre guillemets. Sans guillemets, Lua croit que c'est le nom d'une variable.</p>`,
ex:`-- Mon premier script
print("Salut le monde !")
print(10 * 4)   -- Lua sait calculer
-- print("Cette ligne est ignorée")`,
x:{c:`Affiche deux messages, dans cet ordre : <code>Bonjour Roblox !</code> puis <code>Je crée mon premier jeu</code>.`,
code:`-- Écris tes deux print ici
`,out:['Bonjour Roblox','premier jeu'],ind:`Une ligne par message : <code>print("...")</code>. N'oublie pas les guillemets et les parenthèses.`,
sol:`print("Bonjour Roblox !")
print("Je crée mon premier jeu")`}},

{id:'variables',mod:'Les bases du Lua',t:'Variables et types',
h:`<p>Une <b>variable</b> est une boîte avec un nom, dans laquelle on range une valeur. En Luau, on crée toujours une variable avec <code>local</code>.</p>
<pre>local pseudo = "Builder"   -- string : du texte
local vie = 100            -- number : un nombre
local estVivant = true     -- boolean : true ou false
local arme = nil           -- nil : « rien du tout »</pre>
<p>On peut changer la valeur à tout moment : <code>vie = vie - 25</code>. Luau propose un raccourci : <code>vie -= 25</code> (existe aussi avec <code>+=</code>, <code>*=</code>, <code>/=</code>).</p>
<p>Pour coller du texte, on utilise <code>..</code> (la concaténation) : <code>"PV : " .. vie</code>. Luau permet aussi l'interpolation avec des accents graves : <code>\`{pseudo} a {vie} PV\`</code>.</p>
<p>Un nom de variable contient des lettres sans accent, des chiffres et <code>_</code>, ne commence pas par un chiffre, et les majuscules comptent : <code>Vie</code> et <code>vie</code> sont deux variables différentes. <code>type(x)</code> te donne le type d'une valeur.</p>`,
ex:`local pseudo = "Builder"
local vie = 100
local estVivant = true

vie -= 25
print(pseudo .. " a " .. vie .. " PV")
print(\`{pseudo} est vivant : {estVivant}\`)
print(type(vie), type(pseudo), type(estVivant))`,
x:{c:`Le joueur a 10 pièces. Ajoute 5 à <code>pieces</code>, puis affiche exactement : <code>Builder a 15 pièces</code> en utilisant les variables.`,
code:`local pseudo = "Builder"
local pieces = 10

-- Ajoute 5 pièces ici

-- Affiche le message ici
`,out:['^Builder a 15 pièces$'],ind:`<code>pieces += 5</code>, puis <code>print(pseudo .. " a " .. pieces .. " pièces")</code>. Attention aux espaces dans les guillemets.`,
sol:`local pseudo = "Builder"
local pieces = 10

pieces += 5

print(pseudo .. " a " .. pieces .. " pièces")`}},

{id:'conditions',mod:'Les bases du Lua',t:'Conditions',
h:`<p>Un jeu prend sans arrêt des décisions : le joueur a-t-il assez de pièces ? Est-il encore en vie ? C'est le rôle de <code>if</code>.</p>
<pre>if vie &lt;= 0 then
  print("Game over")
elseif vie &lt; 50 then
  print("Attention !")
else
  print("Tout va bien")
end</pre>
<p>Les comparaisons : <code>==</code> égal, <code>~=</code> différent (pas <code>!=</code> !), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>. On combine avec <code>and</code>, <code>or</code> et <code>not</code>.</p>
<p>Piège classique : <code>=</code> range une valeur, <code>==</code> compare. Et en Lua, seules <code>false</code> et <code>nil</code> sont « fausses » : <code>0</code> et <code>""</code> comptent comme vrais.</p>`,
ex:`local pieces = 12
local aLaCle = false

if pieces >= 10 and not aLaCle then
  print("Tu peux acheter la clé !")
elseif aLaCle then
  print("Tu as déjà la clé")
else
  print("Il te manque " .. 10 - pieces .. " pièces")
end`,
x:{c:`Avec <code>vie = 30</code>, écris une condition : 0 ou moins affiche <code>Game over</code>, moins de 50 affiche <code>Attention, vie faible !</code>, sinon <code>Tout va bien</code>.`,
code:`local vie = 30

-- Ta condition ici
`,out:['vie faible'],ind:`Teste d'abord <code>vie &lt;= 0</code>, puis <code>elseif vie &lt; 50</code>, puis <code>else</code>. Un seul <code>end</code> à la fin.`,
sol:`local vie = 30

if vie <= 0 then
  print("Game over")
elseif vie < 50 then
  print("Attention, vie faible !")
else
  print("Tout va bien")
end`}},

{id:'boucles',mod:'Les bases du Lua',t:'Boucles',
h:`<p>Une boucle répète du code. Indispensable pour créer 50 pièces, parcourir tous les joueurs ou faire un compte à rebours.</p>
<pre>for i = 1, 5 do        -- i vaut 1, 2, 3, 4, 5
  print(i)
end

for i = 10, 0, -2 do   -- de 10 à 0, par pas de -2
  print(i)
end</pre>
<p><code>while</code> répète tant qu'une condition est vraie ; <code>repeat ... until</code> teste à la fin. <code>break</code> sort immédiatement de la boucle.</p>
<pre>local essais = 0
while essais &lt; 3 do
  essais += 1
end</pre>
<p>Attention aux boucles infinies : une boucle qui ne s'arrête jamais et ne fait jamais de pause bloque tout le jeu. Ici, l'atelier coupe le script automatiquement.</p>`,
ex:`for i = 1, 3 do
  print("Tour n°" .. i)
end

local energie = 3
while energie > 0 do
  print("Saut ! Énergie : " .. energie)
  energie -= 1
end
print("Plus d'énergie")`,
x:{c:`Fais un compte à rebours de 5 à 1 avec une boucle <code>for</code> (un nombre par ligne), puis affiche <code>Partez !</code>.`,
code:`-- Compte à rebours de 5 à 1, puis "Partez !"
`,out:['^5$','^4$','^3$','^2$','^1$','Partez'],ind:`Une boucle peut descendre : <code>for i = 5, 1, -1 do</code>. Le <code>print("Partez !")</code> se place après le <code>end</code>.`,
sol:`for i = 5, 1, -1 do
  print(i)
end
print("Partez !")`}},

{id:'fonctions',mod:'Les bases du Lua',t:'Fonctions',
h:`<p>Une <b>fonction</b> est un morceau de code avec un nom, que l'on peut réutiliser. Elle reçoit des <b>paramètres</b> et peut <b>renvoyer</b> un résultat avec <code>return</code>.</p>
<pre>local function soigner(vie, bonus)
  return vie + bonus
end

print(soigner(40, 25))   -- 65</pre>
<p>Dans Roblox, presque tout passe par des fonctions : ce qui se passe quand on touche une pièce, quand un joueur arrive, quand on clique sur un bouton… Bien découper ton code en petites fonctions le rend lisible.</p>
<p>Déclare tes fonctions <b>avant</b> de les appeler. <code>math.max(a, b)</code>, <code>math.min</code>, <code>math.random(1, 6)</code> et <code>math.floor</code> sont des fonctions toutes prêtes très utiles.</p>`,
ex:`local function saluer(nom)
  print("Bienvenue, " .. nom .. " !")
end

local function aire(largeur, longueur)
  return largeur * longueur
end

saluer("Builder")
print("Aire du terrain : " .. aire(8, 5))
print("Dé : " .. math.random(1, 6))`,
x:{c:`Complète <code>degats(vie, attaque)</code> : elle renvoie la vie restante après l'attaque, sans jamais descendre sous 0.`,
code:`local function degats(vie, attaque)
  -- calcule la vie restante ici
end

print(degats(100, 30)) -- doit afficher 70
print(degats(20, 50))  -- doit afficher 0
`,out:['^70$','^0$'],ind:`<code>return math.max(vie - attaque, 0)</code> renvoie le plus grand des deux nombres.`,
sol:`local function degats(vie, attaque)
  return math.max(vie - attaque, 0)
end

print(degats(100, 30))
print(degats(20, 50))`}},

{id:'tables',mod:'Les bases du Lua',t:'Tables',
h:`<p>La <b>table</b> est la seule structure de données de Lua. Elle sert de liste… ou de dictionnaire.</p>
<pre>local inventaire = {"Épée", "Bouclier"}
print(inventaire[1])             -- Épée : on compte à partir de 1 !
print(#inventaire)               -- 2 éléments
table.insert(inventaire, "Arc")  -- ajoute à la fin
table.remove(inventaire, 1)      -- retire le premier</pre>
<p>Pour parcourir une liste dans l'ordre : <code>for i, objet in ipairs(liste) do</code>.</p>
<p>Un dictionnaire associe des clés à des valeurs : <code>local joueur = {nom = "Builder", niveau = 4}</code>, puis <code>joueur.niveau</code>. On le parcourt avec <code>pairs</code> (l'ordre n'est pas garanti).</p>
<p>Dans Roblox, <code>workspace:GetChildren()</code> et <code>Players:GetPlayers()</code> renvoient des tables : tu utiliseras <code>ipairs</code> partout.</p>`,
ex:`local couleurs = {"Rouge", "Vert", "Bleu"}
print(couleurs[1])   -- Rouge
print(#couleurs)     -- 3

local joueur = {nom = "Builder", niveau = 4}
joueur.niveau += 1
for cle, valeur in pairs(joueur) do
  print(cle, valeur)
end`,
x:{c:`Ajoute <code>"Potion"</code> à l'inventaire, affiche <code>3 objets</code>, puis chaque objet sous la forme <code>1 : Épée</code>.`,
code:`local inventaire = {"Épée", "Bouclier"}

-- 1. Ajoute "Potion"

-- 2. Affiche le nombre d'objets (ex : "3 objets")

-- 3. Affiche chaque objet : "1 : Épée"
`,out:['^3 objets$','^1 : Épée$','^2 : Bouclier$','^3 : Potion$'],ind:`<code>table.insert</code>, puis <code>#inventaire .. " objets"</code>, puis <code>for i, objet in ipairs(inventaire) do</code>.`,
sol:`local inventaire = {"Épée", "Bouclier"}

table.insert(inventaire, "Potion")

print(#inventaire .. " objets")

for i, objet in ipairs(inventaire) do
  print(i .. " : " .. objet)
end`}},

{id:'arbre',mod:'Scripter dans Roblox',t:"L'arbre du jeu",
h:`<p>Dans Roblox, tout est une <b>Instance</b> rangée dans un arbre : c'est ce que montre la fenêtre <b>Explorateur</b> (à droite, sous la scène). Tout en haut se trouve <code>game</code>, puis les <b>services</b> :</p>
<ul><li><code>Workspace</code> : le monde 3D, tout ce qui est visible ;</li><li><code>Players</code> : les joueurs connectés ;</li><li><code>ReplicatedStorage</code> : ce que le serveur et les joueurs partagent ;</li><li><code>ServerStorage</code> et <code>ServerScriptService</code> : réservés au serveur.</li></ul>
<pre>local Players = game:GetService("Players")
local base = workspace.Baseplate          -- erreur si absent
local tresor = workspace:FindFirstChild("Tresor")  -- nil si absent</pre>
<p>Le <b>point</b> accède à une propriété ou à un enfant (<code>base.Name</code>, <code>base.Size</code>). Les <b>deux-points</b> appellent une méthode (<code>workspace:GetChildren()</code>). Chaque instance a un <code>Name</code>, une <code>ClassName</code> et un <code>Parent</code>.</p>
<p>Dans l'atelier, chaque exécution lance une partie de 30 secondes : le monde contient une Baseplate et <b>Joueur1</b> rejoint la partie à 1 s, comme quand tu cliques sur Jouer dans Studio.</p>`,
ex:`print(game.Workspace)
local Players = game:GetService("Players")
print(Players.ClassName)

local base = workspace:FindFirstChild("Baseplate")
if base then
  print(base.Name, base.Size, base.Anchored)
end
print(workspace:FindFirstChild("Tresor"))  -- nil : n'existe pas`,
x:{c:`Affiche chaque enfant de <code>workspace</code> sous la forme <code>Baseplate (Part)</code>, renomme la Baseplate en <code>Sol</code>, puis affiche la taille de <code>workspace.Sol</code>.`,
code:`-- 1. Parcours les enfants de workspace

-- 2. Renomme la Baseplate en "Sol"

-- 3. Affiche la taille (Size) du Sol
`,out:['Baseplate \\(Part\\)'],lua:`verifier(workspace:FindFirstChild("Sol"), "Aucun objet « Sol » dans Workspace : as-tu changé le Name de la Baseplate ?")`,
ind:`<code>for _, enfant in ipairs(workspace:GetChildren()) do</code> puis <code>enfant.Name .. " (" .. enfant.ClassName .. ")"</code>. Pour renommer : <code>workspace.Baseplate.Name = "Sol"</code>.`,
sol:`for _, enfant in ipairs(workspace:GetChildren()) do
  print(enfant.Name .. " (" .. enfant.ClassName .. ")")
end

workspace.Baseplate.Name = "Sol"

print(workspace.Sol.Size)`}},

{id:'creer-pieces',mod:'Scripter dans Roblox',t:'Créer des pièces',
h:`<p><code>Instance.new("Part")</code> crée une pièce. Elle n'apparaît dans le monde qu'une fois rangée dans <code>workspace</code> grâce à <code>Parent</code>. Règle ces propriétés <b>avant</b> de donner le Parent.</p>
<pre>local bloc = Instance.new("Part")
bloc.Size = Vector3.new(4, 1, 4)       -- largeur, hauteur, profondeur
bloc.Position = Vector3.new(0, 5, 0)   -- X, Y (hauteur), Z
bloc.Anchored = true                   -- sinon, elle tombe !
bloc.Color = Color3.fromRGB(255, 0, 0)
bloc.Material = Enum.Material.Neon
bloc.Transparency = 0.5                -- 0 opaque, 1 invisible
bloc.Parent = workspace</pre>
<p>Les distances se mesurent en <b>studs</b>. <code>Vector3</code> représente une position ou une taille en 3D, et on peut les additionner : <code>bloc.Position + Vector3.new(0, 3, 0)</code> est 3 studs plus haut. Une propriété attend le bon type : <code>bloc.Position = 5</code> provoque une erreur.</p>
<p><code>bloc:Clone()</code> fait une copie et <code>bloc:Destroy()</code> supprime la pièce. Ta construction s'affiche dans la scène à droite après chaque exécution.</p>`,
ex:`local bloc = Instance.new("Part")
bloc.Name = "BlocMagique"
bloc.Size = Vector3.new(6, 2, 6)
bloc.Position = Vector3.new(0, 4, 0)
bloc.Anchored = true
bloc.Color = Color3.fromRGB(0, 170, 255)
bloc.Material = Enum.Material.Neon
bloc.Parent = workspace

-- Une copie, 8 studs plus loin
local copie = bloc:Clone()
copie.Position = bloc.Position + Vector3.new(8, 0, -8)
copie.Parent = workspace`,
x:{c:`Construis un escalier de 6 marches nommées <code>Marche</code>, de taille 4 × 1 × 4, ancrées. Chaque marche est 1 stud plus haute et 4 studs plus loin sur X que la précédente.`,
code:`for i = 1, 6 do
  local marche = Instance.new("Part")
  marche.Name = "Marche"
  -- Taille, position, ancrage, couleur...

  marche.Parent = workspace
end
`,lua:`local n, ys, libre = 0, {}, 0
for _, c in ipairs(workspace:GetChildren()) do
  if c.Name == "Marche" and c:IsA("BasePart") then
    n = n + 1
    if not c.Anchored then libre = libre + 1 end
    ys[c.Position.Y] = true
  end
end
verifier(n >= 6, "Il faut 6 marches nommées « Marche » dans Workspace (trouvées : " .. n .. ")")
verifier(libre == 0, libre .. " marche(s) non ancrée(s) : elles tomberaient ! Ajoute Anchored = true")
local h = 0 for _ in pairs(ys) do h = h + 1 end
verifier(h >= 6, "Les marches doivent être à des hauteurs différentes : utilise i dans la Position")`,
ind:`Utilise <code>i</code> : <code>marche.Position = Vector3.new(i * 4, i, 0)</code>. Ajoute aussi <code>marche.Size</code> et <code>marche.Anchored = true</code>.`,
sol:`for i = 1, 6 do
  local marche = Instance.new("Part")
  marche.Name = "Marche"
  marche.Size = Vector3.new(4, 1, 4)
  marche.Position = Vector3.new(i * 4, i, 0)
  marche.Anchored = true
  marche.Color = Color3.fromRGB(40 * i, 120, 255 - 30 * i)
  marche.Parent = workspace
end`}},

{id:'touched',mod:'Scripter dans Roblox',t:'Événements : Touched',
h:`<p>Un <b>événement</b> prévient ton script quand quelque chose se passe. Tu y branches une fonction avec <code>:Connect()</code>. L'événement le plus utilisé est <code>Touched</code>, déclenché quand une pièce en touche une autre.</p>
<pre>piece.Touched:Connect(function(hit)
  -- hit = la pièce qui a touché (un pied, un bras…)
  local humanoid = hit.Parent:FindFirstChild("Humanoid")
  if humanoid then
    print(hit.Parent.Name .. " m'a touché")
  end
end)</pre>
<p>Un personnage est un Model qui contient des pièces (tête, pieds…) et un <code>Humanoid</code> qui gère la vie. Donc <code>hit.Parent</code> est le personnage. Utilise toujours <code>FindFirstChild</code> : une autre pièce, sans Humanoid, peut aussi toucher.</p>
<p><code>Touched</code> se déclenche plusieurs fois par seconde. Pour éviter de compter dix fois le même contact, on utilise un <b>debounce</b> : une variable qui bloque pendant un instant.</p>
<p>Après l'exécution, clique sur <b>Toucher les pièces</b> pour envoyer Joueur1 sur chaque pièce qui écoute Touched.</p>`,
ex:`local bouton = Instance.new("Part")
bouton.Name = "Bouton"
bouton.Size = Vector3.new(4, 1, 4)
bouton.Position = Vector3.new(-10, 0.5, 0)
bouton.Anchored = true
bouton.Color = Color3.fromRGB(0, 200, 90)
bouton.Parent = workspace

local enAttente = false   -- debounce
bouton.Touched:Connect(function(hit)
  local humanoid = hit.Parent:FindFirstChild("Humanoid")
  if humanoid and not enAttente then
    enAttente = true
    print(hit.Parent.Name .. " a appuyé sur le bouton !")
    bouton.Color = Color3.fromRGB(200, 0, 0)
    task.wait(2)
    bouton.Color = Color3.fromRGB(0, 200, 90)
    enAttente = false
  end
end)
-- Après l'exécution : clique sur « Toucher les pièces »`,
x:{c:`La pièce <code>Lave</code> est créée. Fais-la tuer quiconque la touche en mettant la <code>Health</code> de son Humanoid à 0. Ton code ne doit pas planter si c'est une pièce sans Humanoid qui la touche.`,
code:`local lave = Instance.new("Part")
lave.Name = "Lave"
lave.Size = Vector3.new(12, 1, 12)
lave.Position = Vector3.new(0, 0.5, -12)
lave.Anchored = true
lave.Color = Color3.fromRGB(255, 80, 0)
lave.Material = Enum.Material.Neon
lave.Parent = workspace

-- Quand quelque chose touche la lave...
`,lua:`local lave = workspace:FindFirstChild("Lave")
verifier(lave, "La pièce « Lave » n'est plus dans Workspace")
__toucher(lave, workspace:FindFirstChild("Baseplate") or workspace:FindFirstChild("Sol"))
verifier(__errs == 0, "Ton code plante quand une pièce sans Humanoid touche la lave : utilise FindFirstChild")
local j = game.Players:FindFirstChild("Joueur1")
local h = j.Character:FindFirstChildOfClass("Humanoid")
__toucher(lave)
verifier(h.Health == 0, "Joueur1 a touché la lave mais il a encore " .. h.Health .. " PV")`,
ind:`<code>lave.Touched:Connect(function(hit) ... end)</code>. Dedans : <code>local humanoid = hit.Parent:FindFirstChild("Humanoid")</code>, puis <code>if humanoid then humanoid.Health = 0 end</code>.`,
sol:`local lave = Instance.new("Part")
lave.Name = "Lave"
lave.Size = Vector3.new(12, 1, 12)
lave.Position = Vector3.new(0, 0.5, -12)
lave.Anchored = true
lave.Color = Color3.fromRGB(255, 80, 0)
lave.Material = Enum.Material.Neon
lave.Parent = workspace

lave.Touched:Connect(function(hit)
  local humanoid = hit.Parent:FindFirstChild("Humanoid")
  if humanoid then
    humanoid.Health = 0
  end
end)`}},

{id:'leaderstats',mod:'Scripter dans Roblox',t:'Joueurs et classement',
h:`<p>Le service <code>Players</code> contient un objet <code>Player</code> par joueur connecté. Son événement <code>PlayerAdded</code> se déclenche à chaque arrivée : c'est là qu'on prépare les données du joueur.</p>
<p>Roblox affiche automatiquement un <b>classement</b> en haut à droite si le joueur contient un dossier nommé exactement <code>leaderstats</code> (tout en minuscules). Chaque valeur dedans devient une colonne.</p>
<pre>Players.PlayerAdded:Connect(function(player)
  local leaderstats = Instance.new("Folder")
  leaderstats.Name = "leaderstats"
  leaderstats.Parent = player

  local points = Instance.new("IntValue")  -- nombre entier
  points.Name = "Points"
  points.Parent = leaderstats
end)</pre>
<p>Il existe aussi <code>NumberValue</code>, <code>StringValue</code> et <code>BoolValue</code>. On lit et modifie leur contenu avec <code>.Value</code> : <code>points.Value += 10</code>. Le classement apparaît dans la scène de l'atelier.</p>`,
ex:`local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
  print("Bienvenue " .. player.Name .. " !")

  local leaderstats = Instance.new("Folder")
  leaderstats.Name = "leaderstats"   -- nom exact obligatoire
  leaderstats.Parent = player

  local points = Instance.new("IntValue")
  points.Name = "Points"
  points.Value = 0
  points.Parent = leaderstats
end)`,
x:{c:`À l'arrivée de chaque joueur, crée son <code>leaderstats</code> avec deux IntValue : <code>Pieces</code> (valeur 0) et <code>Niveau</code> (valeur 1).`,
code:`local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
  -- Crée le dossier leaderstats ici

end)
`,lua:`local p = game.Players:FindFirstChild("Joueur1")
verifier(p, "Joueur1 n'est pas dans la partie")
local ls = p:FindFirstChild("leaderstats")
verifier(ls, "Pas de dossier « leaderstats » dans le joueur (tout en minuscules, Parent = player)")
local pc = ls:FindFirstChild("Pieces")
verifier(pc and pc:IsA("IntValue"), "Il manque l'IntValue « Pieces » dans leaderstats")
verifier(pc.Value == 0, "Pieces doit valoir 0 au départ")
local nv = ls:FindFirstChild("Niveau")
verifier(nv and nv:IsA("IntValue"), "Il manque l'IntValue « Niveau » dans leaderstats")
verifier(nv.Value == 1, "Niveau doit valoir 1 au départ")`,
ind:`Un <code>Folder</code> nommé <code>leaderstats</code> avec <code>Parent = player</code>, puis deux <code>Instance.new("IntValue")</code> avec <code>Parent = leaderstats</code>.`,
sol:`local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
  local leaderstats = Instance.new("Folder")
  leaderstats.Name = "leaderstats"
  leaderstats.Parent = player

  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Value = 0
  pieces.Parent = leaderstats

  local niveau = Instance.new("IntValue")
  niveau.Name = "Niveau"
  niveau.Value = 1
  niveau.Parent = leaderstats
end)`}},

{id:'temps',mod:'Scripter dans Roblox',t:'Le temps et les boucles de jeu',
h:`<p><code>task.wait(n)</code> met le script en pause pendant <code>n</code> secondes, sans bloquer le reste du jeu. C'est la base des minuteurs, des manches et des animations simples.</p>
<pre>while true do              -- boucle de jeu : tourne pour toujours
  lampe.Color = Color3.fromRGB(255, 0, 0)
  task.wait(1)             -- OBLIGATOIRE dans une boucle infinie
  lampe.Color = Color3.fromRGB(0, 0, 255)
  task.wait(1)
end</pre>
<p>Problème : rien de ce qui est écrit <b>après</b> une boucle infinie ne s'exécutera. Deux solutions :</p>
<ul><li><code>task.spawn(fonction)</code> lance une fonction en parallèle ;</li><li><code>task.delay(10, fonction)</code> la lance dans 10 secondes, pendant que le script continue.</li></ul>
<p>Dans l'atelier, le temps est simulé : chaque exécution fait avancer la partie de 30 s en un instant, et la Sortie note l'instant de chaque message. Le bouton <b>+10 s</b> fait avancer la partie.</p>`,
ex:`print("Début")
task.wait(2)
print("2 secondes plus tard")

task.spawn(function()
  for i = 1, 3 do
    print("Tâche parallèle", i)
    task.wait(1)
  end
end)

task.delay(5, function()
  print("Ceci arrive à 5 s")
end)
print("Le script principal continue sans attendre")`,
x:{c:`Fais changer la couleur de <code>Disco</code> toutes les secondes, pour toujours. Et au bout de 10 secondes, affiche <code>Fin de la manche !</code>. Attention à l'ordre de ton code !`,
code:`local disco = Instance.new("Part")
disco.Name = "Disco"
disco.Size = Vector3.new(6, 6, 6)
disco.Position = Vector3.new(0, 3, 0)
disco.Anchored = true
disco.Parent = workspace

-- 1. Après 10 secondes, affiche "Fin de la manche !"

-- 2. Toutes les secondes, change la couleur (pour toujours)
`,out:['Fin de la manche'],lua:`local d = workspace:FindFirstChild("Disco")
verifier(d, "La pièce « Disco » n'est plus dans Workspace")
local c1 = d.Color
__runAll(__clock() + 3)
verifier(d.Color ~= c1, "Disco ne change plus de couleur : ta boucle while tourne-t-elle encore ?")`,
ind:`Place <code>task.delay(10, function() print("Fin de la manche !") end)</code> <b>avant</b> la boucle <code>while true do</code>. Couleur au hasard : <code>Color3.fromRGB(math.random(0, 255), math.random(0, 255), math.random(0, 255))</code>.`,
sol:`local disco = Instance.new("Part")
disco.Name = "Disco"
disco.Size = Vector3.new(6, 6, 6)
disco.Position = Vector3.new(0, 3, 0)
disco.Anchored = true
disco.Parent = workspace

task.delay(10, function()
  print("Fin de la manche !")
end)

while true do
  disco.Color = Color3.fromRGB(math.random(0, 255), math.random(0, 255), math.random(0, 255))
  task.wait(1)
end`}},

{id:'mini-jeu',mod:'Scripter dans Roblox',t:'Mini-jeu : ramasser des pièces',
h:`<p>On assemble tout : un classement, des pièces d'or créées par une boucle, et un événement Touched qui donne un point puis fait disparaître la pièce.</p>
<p>Pour retrouver le <b>joueur</b> à partir de la pièce qui touche, on utilise <code>Players:GetPlayerFromCharacter(hit.Parent)</code>. Il renvoie le Player, ou <code>nil</code> si ce n'est pas un personnage.</p>
<pre>local player = Players:GetPlayerFromCharacter(hit.Parent)
if player then
  player.leaderstats.Pieces.Value += 1
end</pre>
<p><code>piece:Destroy()</code> supprime la pièce et coupe ses événements. Mais dans un vrai jeu, Touched peut se déclencher plusieurs fois avant la destruction : un petit booléen <code>ramassee</code> (debounce) évite de compter double.</p>`,
ex:`local Players = game:GetService("Players")

local piege = Instance.new("Part")
piege.Name = "Piege"
piege.Size = Vector3.new(4, 1, 4)
piege.Position = Vector3.new(8, 0.5, -8)
piege.Anchored = true
piege.Color = Color3.fromRGB(120, 0, 200)
piege.Parent = workspace

piege.Touched:Connect(function(hit)
  local player = Players:GetPlayerFromCharacter(hit.Parent)
  if player then
    print(player.Name .. " a déclenché le piège")
    piege:Destroy()
  end
end)`,
x:{c:`Complète <code>creerPiece</code> : quand un joueur touche une pièce, ajoute 1 à ses <code>Pieces</code> puis détruis la pièce. Teste avec <b>Toucher les pièces</b> et regarde le classement.`,
code:`local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Parent = stats
end)

local function creerPiece(position)
  local piece = Instance.new("Part")
  piece.Name = "Piece"
  piece.Size = Vector3.new(2, 2, 0.5)
  piece.Position = position
  piece.Anchored = true
  piece.Color = Color3.fromRGB(255, 200, 0)
  piece.Material = Enum.Material.Neon
  piece.Parent = workspace

  -- Quand un joueur touche la pièce : +1 pièce, puis détruire la pièce
end

for i = 1, 5 do
  creerPiece(Vector3.new(i * 5 - 15, 2, -6))
end
`,lua:`local p = game.Players:FindFirstChild("Joueur1")
local v = p.leaderstats.Pieces
local coins = {}
for _, c in ipairs(workspace:GetChildren()) do if c.Name == "Piece" then table.insert(coins, c) end end
verifier(#coins >= 2, "Il faut au moins 2 pièces nommées « Piece » dans Workspace")
__toucher(coins[2], workspace:FindFirstChild("Baseplate") or workspace:FindFirstChild("Sol"))
verifier(__errs == 0, "Ton code plante quand une pièce qui n'est pas un joueur touche une pièce d'or")
verifier(v.Value == 0, "Seul un joueur doit pouvoir ramasser une pièce")
__toucher(coins[1])
verifier(v.Value == 1, "Après avoir touché une pièce, Pieces devrait valoir 1 (vaut " .. v.Value .. ")")
verifier(coins[1].Parent == nil, "La pièce ramassée doit disparaître : utilise piece:Destroy()")`,
ind:`Dans <code>creerPiece</code> : <code>piece.Touched:Connect(function(hit) local player = Players:GetPlayerFromCharacter(hit.Parent) ... end)</code>. Si <code>player</code> existe : <code>player.leaderstats.Pieces.Value += 1</code> puis <code>piece:Destroy()</code>.`,
sol:`local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Parent = stats
end)

local function creerPiece(position)
  local piece = Instance.new("Part")
  piece.Name = "Piece"
  piece.Size = Vector3.new(2, 2, 0.5)
  piece.Position = position
  piece.Anchored = true
  piece.Color = Color3.fromRGB(255, 200, 0)
  piece.Material = Enum.Material.Neon
  piece.Parent = workspace

  local ramassee = false
  piece.Touched:Connect(function(hit)
    local player = Players:GetPlayerFromCharacter(hit.Parent)
    if player and not ramassee then
      ramassee = true
      player.leaderstats.Pieces.Value += 1
      piece:Destroy()
    end
  end)
end

for i = 1, 5 do
  creerPiece(Vector3.new(i * 5 - 15, 2, -6))
end`}},

{id:'remote-events',mod:'Scripter dans Roblox',t:'Client, serveur et RemoteEvents',
h:`<p>Un jeu Roblox tourne à deux endroits. Le <b>serveur</b> exécute les <code>Script</code> (dans ServerScriptService) : il décide des pièces, des dégâts, des achats. Chaque joueur exécute des <code>LocalScript</code> sur son propre appareil (client) : interface, boutons, caméra.</p>
<p>Ce qu'un client modifie n'est pas envoyé aux autres joueurs : un LocalScript qui change ses propres pièces ne triche que pour lui. Pour demander quelque chose au serveur, on passe par un <b>RemoteEvent</b> rangé dans <code>ReplicatedStorage</code>.</p>
<pre>-- LocalScript (client)
remote:FireServer("Épée")

-- Script (serveur) : le joueur est ajouté automatiquement en 1er
remote.OnServerEvent:Connect(function(player, objet)
  print(player.Name .. " veut : " .. objet)
end)</pre>
<p>Règle d'or : <b>ne fais jamais confiance au client</b>. Le serveur vérifie toujours, par exemple qu'il y a assez de pièces, avant d'accorder un achat. Dans l'atelier, ton code tourne côté serveur et <code>FireServer</code> simule un clic de Joueur1.</p>`,
ex:`local ReplicatedStorage = game:GetService("ReplicatedStorage")

local salut = Instance.new("RemoteEvent")
salut.Name = "Salut"
salut.Parent = ReplicatedStorage

-- SERVEUR
salut.OnServerEvent:Connect(function(player, message)
  print(player.Name .. " dit : " .. tostring(message))
end)

-- CLIENT (LocalScript), simulé ici
task.wait(2)
salut:FireServer("Coucou le serveur !")`,
x:{c:`Programme la boutique côté serveur : si le joueur a au moins 10 pièces, retire-lui 10 pièces et affiche <code>Joueur1 a acheté une épée !</code> (avec son nom), sinon affiche <code>Pas assez de pièces</code>.`,
code:`local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Value = 15
  pieces.Parent = stats
end)

local acheter = Instance.new("RemoteEvent")
acheter.Name = "AcheterEpee"
acheter.Parent = ReplicatedStorage

-- SERVEUR : réagis à acheter.OnServerEvent


-- CLIENT simulé : Joueur1 clique deux fois sur « Acheter »
task.wait(2)
acheter:FireServer()
acheter:FireServer()
`,out:['Joueur1 a acheté une épée','Pas assez de pièces'],lua:`local v = game.Players.Joueur1.leaderstats.Pieces
verifier(v.Value == 5, "Après un seul achat réussi, il devrait rester 5 pièces (il en reste " .. v.Value .. ")")`,
ind:`<code>acheter.OnServerEvent:Connect(function(player) ... end)</code>. Dedans : <code>local pieces = player.leaderstats.Pieces</code>, puis <code>if pieces.Value >= 10 then</code>.`,
sol:`local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

Players.PlayerAdded:Connect(function(player)
  local stats = Instance.new("Folder")
  stats.Name = "leaderstats"
  stats.Parent = player
  local pieces = Instance.new("IntValue")
  pieces.Name = "Pieces"
  pieces.Value = 15
  pieces.Parent = stats
end)

local acheter = Instance.new("RemoteEvent")
acheter.Name = "AcheterEpee"
acheter.Parent = ReplicatedStorage

acheter.OnServerEvent:Connect(function(player)
  local pieces = player.leaderstats.Pieces
  if pieces.Value >= 10 then
    pieces.Value -= 10
    print(player.Name .. " a acheté une épée !")
  else
    print("Pas assez de pièces")
  end
end)

task.wait(2)
acheter:FireServer()
acheter:FireServer()`}},

{id:'bac-a-sable',mod:'Libre',t:'Bac à sable',
h:`<p>Ici, pas d'exercice : expérimente librement. Tout ce que tu as appris fonctionne : pièces, couleurs, événements, joueurs, <code>task.wait</code>, RemoteEvents.</p>
<p>Idées : une tour qui pousse bloc par bloc, un parcours d'obstacles avec de la lave, un bouton qui fait apparaître un pont, un compte à rebours avant le début de la manche.</p>
<p>Ce qui est simulé : l'arbre des instances, les pièces en 3D (taille, position, rotation avec CFrame, formes Block, Ball, Cylinder et WedgePart, couleur, matériau, transparence), les modèles, TweenService, les valeurs, Humanoid, les événements, le temps et les joueurs. Ce qui ne l'est pas : la physique (rien ne tombe), l'interface graphique et les sons. Pour ça, direction Roblox Studio ! Astuce : active <b>Temps réel</b> pour voir les animations, et clique sur une pièce de la scène pour voir ses propriétés.</p>`,
ex:`-- Une tour arc-en-ciel qui pousse
for i = 1, 12 do
  local bloc = Instance.new("Part")
  bloc.Size = Vector3.new(4, 1, 4)
  bloc.Position = Vector3.new(0, i - 0.5, 0)
  bloc.Anchored = true
  bloc.Color = Color3.fromHSV(i / 12, 0.8, 1)
  bloc.Parent = workspace
  task.wait(0.5)
end
print("Tour terminée !")`}
];
