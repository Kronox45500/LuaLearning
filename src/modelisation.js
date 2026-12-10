/* Modélisation 3D : 2 leçons guidées + 8 projets de construction pour la bibliothèque */
{
const _i=LESSONS.findIndex(l=>l.mod==='Projets guidés');
LESSONS.splice(_i,0,
{id:'cframe',mod:'Modélisation 3D',t:'Positionner et orienter : CFrame',
h:`<p>Dans Roblox Studio, l'outil <b>Déplacer</b> change la position d'une pièce et l'outil <b>Rotation</b> la fait tourner. En code, ces deux informations sont réunies dans un <b>CFrame</b> (Coordinate Frame) : une position et une orientation.</p>
<pre>part.CFrame = CFrame.new(0, 5, 0)                                  -- position seule
part.CFrame = CFrame.new(0, 5, 0) * CFrame.Angles(0, math.rad(45), 0) -- + 45° autour de Y
part.Orientation = Vector3.new(0, 45, 0)                           -- même rotation, en degrés</pre>
<p><code>CFrame.Angles</code> prend des angles en <b>radians</b> : <code>math.rad(90)</code> convertit 90 degrés. Autour de l'axe Y, la pièce tourne comme une toupie (le cas le plus courant) ; autour de X, elle bascule vers l'avant ; autour de Z, elle penche sur le côté.</p>
<p>Une <b>multiplication</b> de CFrame se lit de gauche à droite, chaque étape partant de la précédente : <code>centre * CFrame.Angles(0, a, 0) * CFrame.new(0, 0, -10)</code> veut dire « place-toi au centre, tourne de a, puis avance de 10 studs devant toi ». C'est la recette pour disposer des objets en cercle.</p>
<p><code>CFrame.lookAt(position, cible)</code> crée un CFrame placé à <code>position</code> et tourné vers <code>cible</code>. <code>part.CFrame.LookVector</code> donne la direction « devant » de la pièce ; <code>RightVector</code> et <code>UpVector</code> donnent sa droite et son haut.</p>
<p>Dans la scène 3D de l'atelier, fais glisser pour tourner la caméra, et clique sur une pièce pour lire sa Position et son Orientation, comme dans la fenêtre Propriétés de Studio.</p>`,
ex:`local centre = CFrame.new(0, 3, 0)

for i = 0, 7 do
  local bloc = Instance.new("Part")
  bloc.Size = Vector3.new(2, 6, 1)
  bloc.Anchored = true
  bloc.Color = Color3.fromHSV(i / 8, 0.7, 1)
  bloc.CFrame = centre * CFrame.Angles(0, math.rad(i * 45), 0) * CFrame.new(0, 0, -10)
  bloc.Parent = workspace
end

local fleche = Instance.new("Part")
fleche.Size = Vector3.new(1, 1, 6)
fleche.Anchored = true
fleche.Color = Color3.fromRGB(255, 60, 60)
fleche.CFrame = CFrame.lookAt(Vector3.new(0, 3, 0), Vector3.new(10, 3, 10))
fleche.Parent = workspace
print("La flèche regarde vers", fleche.CFrame.LookVector)`,
x:{c:`Place 8 piliers nommés <code>Pilier</code> en cercle, à 12 studs du centre <code>(0, 4, 0)</code>, à intervalles réguliers. Chaque pilier doit être <b>tourné face au centre</b>.`,
code:`local centre = CFrame.new(0, 4, 0)

for i = 0, 7 do
  local pilier = Instance.new("Part")
  pilier.Name = "Pilier"
  pilier.Size = Vector3.new(2, 8, 2)
  pilier.Anchored = true
  pilier.Color = Color3.fromRGB(220, 210, 190)
  pilier.Material = Enum.Material.Marble

  -- 1. calcule la position sur le cercle
  -- 2. tourne le pilier vers le centre

  pilier.Parent = workspace
end
`,lua:`local c = Vector3.new(0, 4, 0)
local pil = {}
for _, p in ipairs(workspace:GetChildren()) do if p.Name == "Pilier" then table.insert(pil, p) end end
verifier(#pil >= 8, "Il faut 8 piliers nommés « Pilier » (trouvés : " .. #pil .. ")")
for i, p in ipairs(pil) do
  local d = Vector3.new(p.Position.X - c.X, 0, p.Position.Z - c.Z)
  verifier(math.abs(d.Magnitude - 12) < 0.6, "Chaque pilier doit être à 12 studs du centre (un pilier est à " .. math.floor(d.Magnitude * 10) / 10 .. ")")
  verifier(math.abs(p.Position.Y - 4) < 0.6, "Les piliers doivent rester à la hauteur Y = 4")
  local vers = (c - p.Position).Unit
  verifier(p.CFrame.LookVector:Dot(vers) > 0.95, "Un pilier ne regarde pas le centre : utilise CFrame.lookAt(position, centre.Position)")
  for j = i + 1, #pil do
    verifier((p.Position - pil[j].Position).Magnitude > 3, "Deux piliers sont au même endroit : utilise i pour faire varier l'angle")
  end
end`,
ind:`Position : <code>local pos = (centre * CFrame.Angles(0, math.rad(i * 45), 0) * CFrame.new(0, 0, -12)).Position</code>. Orientation : <code>pilier.CFrame = CFrame.lookAt(pos, centre.Position)</code>.`,
sol:`local centre = CFrame.new(0, 4, 0)

for i = 0, 7 do
  local pilier = Instance.new("Part")
  pilier.Name = "Pilier"
  pilier.Size = Vector3.new(2, 8, 2)
  pilier.Anchored = true
  pilier.Color = Color3.fromRGB(220, 210, 190)
  pilier.Material = Enum.Material.Marble

  local pos = (centre * CFrame.Angles(0, math.rad(i * 45), 0) * CFrame.new(0, 0, -12)).Position
  pilier.CFrame = CFrame.lookAt(pos, centre.Position)

  pilier.Parent = workspace
end`}},

{id:'modeles',mod:'Modélisation 3D',t:'Construire des modèles 3D',
h:`<p>Dans Studio, on construit en assemblant des pièces, puis on les <b>groupe</b> (Ctrl+G) en un <b>Model</b>. En code, c'est la même chose, et chaque outil de Studio a son équivalent :</p>
<table class="stack"><thead><tr><th>Dans Studio</th><th>En code</th></tr></thead><tbody>
<tr><td>Outil Déplacer</td><td><code>part.Position</code> ou <code>part.CFrame</code></td></tr>
<tr><td>Outil Redimensionner</td><td><code>part.Size</code></td></tr>
<tr><td>Outil Rotation</td><td><code>part.Orientation</code> ou <code>CFrame.Angles</code></td></tr>
<tr><td>Grouper (Ctrl+G)</td><td><code>Instance.new("Model")</code> et <code>part.Parent = modele</code></td></tr>
<tr><td>Ancrer</td><td><code>part.Anchored = true</code></td></tr>
<tr><td>Dupliquer (Ctrl+D)</td><td><code>modele:Clone()</code></td></tr>
<tr><td>Déplacer un groupe</td><td><code>modele:PivotTo(cframe)</code></td></tr></tbody></table>
<p><b>Formes</b> : <code>part.Shape = Enum.PartType.Ball</code> (sphère) ou <code>Cylinder</code>. Un cylindre s'étire le long de son axe <b>X</b> : pour le mettre debout, tourne-le de 90° autour de Z. <code>Instance.new("WedgePart")</code> crée un coin, parfait pour les toits et les rampes.</p>
<p><b>Construire par rapport à une origine</b> : au lieu d'écrire des positions absolues, on place chaque pièce avec <code>origine * CFrame.new(x, y, z)</code>. Ainsi, en changeant l'origine (sa position <b>et</b> sa rotation), tout l'objet se déplace et tourne d'un bloc. Le <code>PrimaryPart</code> d'un modèle sert de point de référence à <code>PivotTo</code>.</p>
<p><b>Matériaux</b> : <code>Enum.Material.Wood</code>, <code>Brick</code>, <code>Slate</code>, <code>Grass</code>, <code>Glass</code>, <code>Metal</code>, <code>Neon</code>… Dans l'atelier, le verre est semi-transparent et le néon brille.</p>`,
ex:`local function creerTable(origine)
  local modele = Instance.new("Model")
  modele.Name = "Table"

  local plateau = Instance.new("Part")
  plateau.Name = "Plateau"
  plateau.Size = Vector3.new(6, 0.5, 4)
  plateau.CFrame = origine * CFrame.new(0, 3, 0)
  plateau.Material = Enum.Material.Wood
  plateau.Color = Color3.fromRGB(160, 110, 60)
  plateau.Anchored = true
  plateau.Parent = modele

  for _, coin in ipairs({{-2.6, -1.6}, {2.6, -1.6}, {-2.6, 1.6}, {2.6, 1.6}}) do
    local pied = Instance.new("Part")
    pied.Name = "Pied"
    pied.Size = Vector3.new(0.5, 3, 0.5)
    pied.CFrame = origine * CFrame.new(coin[1], 1.5, coin[2])
    pied.Material = Enum.Material.Wood
    pied.Color = Color3.fromRGB(120, 80, 40)
    pied.Anchored = true
    pied.Parent = modele
  end

  modele.PrimaryPart = plateau
  modele.Parent = workspace
  return modele
end

creerTable(CFrame.new(-8, 0, 0))
creerTable(CFrame.new(0, 0, 0) * CFrame.Angles(0, math.rad(30), 0))
local copie = creerTable(CFrame.new(8, 0, 0)):Clone()
copie.Parent = workspace
copie:PivotTo(CFrame.new(8, 3, -8) * CFrame.Angles(0, math.rad(90), 0))`,
x:{c:`Écris <code>creerLampadaire(origine)</code> : un Model <code>Lampadaire</code> avec un <code>Poteau</code> cylindrique debout de 10 studs de haut, et une <code>Lampe</code> sphérique en néon au sommet. Le Poteau est le PrimaryPart. Place 4 lampadaires espacés de 10 studs.`,
code:`local function creerLampadaire(origine)
  local modele = Instance.new("Model")
  modele.Name = "Lampadaire"

  -- 1. Poteau : cylindre (Size 10, 1, 1) tourné de 90° autour de Z pour être debout
  -- 2. Lampe : boule en néon au-dessus du poteau
  -- 3. PrimaryPart, puis Parent = workspace

  return modele
end

for i = 0, 3 do
  creerLampadaire(CFrame.new(i * 10 - 15, 0, -8))
end
`,lua:`local lamps = {}
for _, m in ipairs(workspace:GetChildren()) do if m.Name == "Lampadaire" and m:IsA("Model") then table.insert(lamps, m) end end
verifier(#lamps >= 4, "Il faut 4 modèles « Lampadaire » dans Workspace (trouvés : " .. #lamps .. ")")
for i, m in ipairs(lamps) do
  local poteau, lampe = m:FindFirstChild("Poteau"), m:FindFirstChild("Lampe")
  verifier(poteau and lampe, "Chaque lampadaire doit contenir un « Poteau » et une « Lampe »")
  verifier(m.PrimaryPart == poteau, "Le PrimaryPart du modèle doit être le Poteau")
  verifier(poteau.Shape == Enum.PartType.Cylinder, "Le Poteau doit être un cylindre (Shape = Enum.PartType.Cylinder)")
  verifier(math.abs(poteau.CFrame.RightVector.Y) > 0.99, "Le Poteau doit être debout : un cylindre s'étire sur X, tourne-le de 90° autour de Z")
  verifier(lampe.Shape == Enum.PartType.Ball and lampe.Material == Enum.Material.Neon, "La Lampe doit être une boule (Ball) en néon")
  verifier(lampe.Position.Y > poteau.Position.Y + 4, "La Lampe doit être au sommet du poteau")
  for j = i + 1, #lamps do
    verifier((m:GetPivot().Position - lamps[j]:GetPivot().Position).Magnitude > 5, "Deux lampadaires sont au même endroit")
  end
end`,
ind:`Poteau : <code>poteau.Shape = Enum.PartType.Cylinder</code>, <code>poteau.Size = Vector3.new(10, 1, 1)</code>, <code>poteau.CFrame = origine * CFrame.new(0, 5, 0) * CFrame.Angles(0, 0, math.rad(90))</code>. Lampe : <code>origine * CFrame.new(0, 11, 0)</code>.`,
sol:`local function creerLampadaire(origine)
  local modele = Instance.new("Model")
  modele.Name = "Lampadaire"

  local poteau = Instance.new("Part")
  poteau.Name = "Poteau"
  poteau.Shape = Enum.PartType.Cylinder
  poteau.Size = Vector3.new(10, 1, 1)
  poteau.CFrame = origine * CFrame.new(0, 5, 0) * CFrame.Angles(0, 0, math.rad(90))
  poteau.Material = Enum.Material.Metal
  poteau.Color = Color3.fromRGB(60, 60, 70)
  poteau.Anchored = true
  poteau.Parent = modele

  local lampe = Instance.new("Part")
  lampe.Name = "Lampe"
  lampe.Shape = Enum.PartType.Ball
  lampe.Size = Vector3.new(2.5, 2.5, 2.5)
  lampe.CFrame = origine * CFrame.new(0, 11, 0)
  lampe.Material = Enum.Material.Neon
  lampe.Color = Color3.fromRGB(255, 230, 150)
  lampe.Anchored = true
  lampe.Parent = modele

  modele.PrimaryPart = poteau
  modele.Parent = workspace
  return modele
end

for i = 0, 3 do
  creerLampadaire(CFrame.new(i * 10 - 15, 0, -8))
end`}});
}

Object.assign(EXPL,{
'cframe':{
'-':`Un CFrame, c'est l'adresse d'une pièce plus la direction dans laquelle elle regarde. Imagine un robot : « va à cet endroit » (la position), puis « tourne-toi de 45° » (la rotation). Multiplier des CFrame, c'est enchaîner les ordres donnés au robot, dans l'ordre.`,
'=':`Un CFrame combine une position et une orientation. La multiplication compose des transformations dans le repère local : chaque facteur s'applique à partir du résultat du précédent. Les angles sont en radians ; <code>CFrame.lookAt</code> oriente vers une cible.`,
'+':`CFrame est une transformation affine rigide (matrice de rotation 3×3 et translation). <code>a * b</code> compose dans l'espace local de a ; <code>Angles</code> correspond à Rx·Ry·Rz et <code>fromOrientation</code> à l'ordre YXZ (celui de la propriété Orientation). <code>Inverse</code> et <code>ToObjectSpace</code> changent de repère.`},
'modeles':{
'-':`Un modèle, c'est comme un jouet de construction déjà assemblé : plusieurs briques collées ensemble qu'on peut déplacer d'un seul coup. On construit chaque brique « par rapport au jouet » (son origine), et quand on déplace ou tourne l'origine, toutes les briques suivent.`,
'=':`Un Model regroupe des pièces ; son PrimaryPart sert de pivot à <code>PivotTo</code> et <code>GetPivot</code>. En construisant chaque pièce avec <code>origine * CFrame.new(offset)</code>, on obtient une fonction de construction paramétrable qu'on peut placer et tourner librement.`,
'+':`Modélisation procédurale : une fonction pure (origine → Model) avec des offsets en espace local. Le pivot est le PrimaryPart (ou WorldPivot), et <code>PivotTo</code> applique la transformation delta à tout l'assemblage. Formes : Block, Ball, Cylinder (axe X) et WedgePart.`}
});
Object.assign(VOC,{
'cframe':{
'-':[['CFrame',"La position d'une pièce plus la direction dans laquelle elle est tournée."],['Rotation',"Faire tourner une pièce autour d'un axe."],['Degré / radian',"Deux façons de mesurer un angle : 180 degrés = π radians ; math.rad convertit."],['Axe',"La direction autour de laquelle on tourne : X, Y (vertical) ou Z."],['Rappel',"Y est l'axe vertical : tourner autour de Y, c'est tourner comme une toupie."]],
'=':[['Repère local',"Les directions propres à une pièce : sa droite, son haut, son avant."],['Composition',"Multiplier des CFrame enchaîne des déplacements et des rotations, dans l'ordre."],['LookVector',"Vecteur unitaire qui indique où « regarde » une pièce."],['Orientation',"Rotation exprimée en degrés (X, Y, Z), comme dans la fenêtre Propriétés."]],
'+':[['Transformation rigide',"Rotation orthonormée et translation, sans déformation."],['Ordre des rotations',"Angles = Rx·Ry·Rz ; Orientation = YXZ. L'ordre change le résultat."],['Changement de repère',"a:ToObjectSpace(b) exprime b dans le repère de a ; a:Inverse() inverse la transformation."],['Interpolation',"cf:Lerp(cible, t) interpole la position et la rotation (slerp)."]]},
'modeles':{
'-':[['Modèle',"Un groupe de pièces qu'on manipule comme un seul objet."],['Grouper',"Rassembler des pièces dans un modèle (Ctrl+G dans Studio)."],['Origine',"Le point de départ à partir duquel on place toutes les pièces d'un objet."],['Forme',"Bloc, boule, cylindre ou coin."]],
'=':[['PrimaryPart',"La pièce de référence d'un modèle pour le déplacer ou le tourner."],['PivotTo',"Déplace et tourne tout un modèle vers un CFrame."],['Fonction de construction',"Une fonction qui fabrique un objet 3D à partir de paramètres."],['Matériau',"L'aspect d'une surface : bois, brique, verre, néon…"]],
'+':[['Pivot',"PrimaryPart.CFrame ou WorldPivot ; PivotTo applique delta = cible × pivot⁻¹ à chaque pièce."],['Génération procédurale',"Construire à partir de règles et de paramètres plutôt qu'à la main."],['Instanciation',"Cloner un modèle « gabarit » rangé dans ServerStorage, plutôt que tout recréer."],['Coût',"Chaque pièce coûte en mémoire et en réplication : fusionne ou simplifie les gros décors."]]}
});

const CMDBAR=`<p><b>Pour garder la construction dans ta place</b> : dans Studio, ouvre la <b>barre de commande</b> (onglet Affichage, puis Barre de commande), colle le code et appuie sur Entrée en mode édition. Les pièces sont créées et restent dans ton jeu, comme si tu les avais posées à la main. Tu peux ensuite les retoucher avec les outils Déplacer, Redimensionner et Rotation.</p>`;

BIBLIO.push(
{id:'pyramide',t:'Pyramide en blocs',niv:'Facile',cat:'Modélisation 3D',cmdbar:true,
d:"Une pyramide à étages construite avec deux boucles imbriquées, avec un bloc doré au sommet.",
apprend:['boucles','creer-pieces'],
h:`<p>Chaque <b>étage</b> est un carré de blocs, un peu plus petit que celui du dessous. Une boucle parcourt les étages ; à l'intérieur, deux boucles parcourent les lignes et les colonnes du carré.</p>
<p>Pour centrer chaque étage, on décale ses blocs de <code>(cote - 1) / 2</code> : un étage de 5 blocs va de -2 à +2. Tous les blocs sont rangés dans un Model pour pouvoir déplacer la pyramide d'un coup.</p>`,
files:[{nom:'Pyramide',type:'Script',ou:'ServerScriptService',code:`local ETAGES = 6
local TAILLE = 3   -- taille d'un bloc, en studs

local pyramide = Instance.new("Model")
pyramide.Name = "Pyramide"

for etage = 0, ETAGES - 1 do
  local cote = ETAGES - etage
  for ligne = 0, cote - 1 do
    for colonne = 0, cote - 1 do
      local bloc = Instance.new("Part")
      bloc.Size = Vector3.new(TAILLE, TAILLE, TAILLE)
      bloc.Position = Vector3.new(
        (ligne - (cote - 1) / 2) * TAILLE,
        etage * TAILLE + TAILLE / 2,
        (colonne - (cote - 1) / 2) * TAILLE
      )
      bloc.Anchored = true
      bloc.Material = Enum.Material.Sandstone
      bloc.Color = Color3.fromRGB(225, 195, 130):Lerp(Color3.fromRGB(190, 150, 90), etage / ETAGES)
      bloc.Parent = pyramide
    end
  end
end

local sommet = Instance.new("Part")
sommet.Name = "Sommet"
sommet.Size = Vector3.new(TAILLE, TAILLE, TAILLE)
sommet.Position = Vector3.new(0, ETAGES * TAILLE + TAILLE / 2, 0)
sommet.Anchored = true
sommet.Material = Enum.Material.Neon
sommet.Color = Color3.fromRGB(255, 200, 40)
sommet.Parent = pyramide

pyramide.Parent = workspace
print("Pyramide : " .. #pyramide:GetChildren() .. " blocs")`}],
essai:`Fais tourner la caméra autour de la pyramide (glisser) et clique sur un bloc pour voir sa position.`,
defis:["Fais une pyramide creuse : ne crée que les blocs du bord de chaque étage.","Ajoute un escalier sur une face : un bloc de moins en hauteur à chaque marche.","Transforme-la en pyramide à degrés maya : un temple carré en haut, avec des colonnes."]},

{id:'foret-lowpoly',t:'Forêt low-poly',niv:'Facile',cat:'Modélisation 3D',cmdbar:true,
d:"Une fonction qui fabrique un arbre (tronc et feuillage) et une forêt générée au hasard, mais reproductible.",
apprend:['modeles','fonctions'],
h:`<p>Le style <b>low-poly</b> (peu de faces) donne un look moderne avec très peu de pièces : un tronc cylindrique, et un feuillage fait de deux blocs tournés de 45° l'un par rapport à l'autre.</p>
<p>La forêt utilise <code>Random.new(GRAINE)</code> : avec la même graine, on obtient toujours la même forêt. Change la graine pour en générer une autre. On évite le centre pour laisser une clairière.</p>`,
files:[{nom:'Foret',type:'Script',ou:'ServerScriptService',code:`local GRAINE = 7
local NOMBRE = 14
local rng = Random.new(GRAINE)

local function creerArbre(origine, taille)
  local arbre = Instance.new("Model")
  arbre.Name = "Arbre"

  local tronc = Instance.new("Part")
  tronc.Name = "Tronc"
  tronc.Shape = Enum.PartType.Cylinder
  tronc.Size = Vector3.new(4 * taille, 1.2 * taille, 1.2 * taille)
  tronc.CFrame = origine * CFrame.new(0, 2 * taille, 0) * CFrame.Angles(0, 0, math.rad(90))
  tronc.Material = Enum.Material.Wood
  tronc.Color = Color3.fromRGB(110, 75, 45)
  tronc.Anchored = true
  tronc.Parent = arbre

  for i = 0, 1 do
    local feuilles = Instance.new("Part")
    feuilles.Name = "Feuillage"
    feuilles.Size = Vector3.new(4, 3.5, 4) * taille
    feuilles.CFrame = origine * CFrame.new(0, (5 + i * 1.6) * taille, 0) * CFrame.Angles(0, math.rad(45 * i), 0)
    feuilles.Material = Enum.Material.Grass
    feuilles.Color = Color3.fromRGB(70 + i * 30, 150 + i * 20, 70)
    feuilles.Anchored = true
    feuilles.Parent = arbre
  end

  arbre.PrimaryPart = tronc
  arbre.Parent = workspace
  return arbre
end

local plantes = 0
while plantes < NOMBRE do
  local x, z = rng:NextNumber(-22, 22), rng:NextNumber(-22, 22)
  if math.abs(x) > 6 or math.abs(z) > 6 then
    local origine = CFrame.new(x, 0, z) * CFrame.Angles(0, rng:NextNumber(0, math.pi * 2), 0)
    creerArbre(origine, rng:NextNumber(0.7, 1.3))
    plantes += 1
  end
end
print(plantes .. " arbres plantés")`}],
essai:`Change <code>GRAINE</code> et relance pour obtenir une autre forêt. Clique sur un feuillage pour voir son orientation (45°).`,
defis:["Ajoute un sapin : trois cubes de feuillage de plus en plus petits empilés.","Empêche deux arbres d'être à moins de 5 studs l'un de l'autre (garde la liste des positions).","Ajoute quelques rochers : des blocs gris tournés au hasard sur les trois axes."]},

{id:'maison',t:'Maison avec toit en pente',niv:'Moyen',cat:'Modélisation 3D',cmdbar:true,
d:"Une maison complète : sol, murs avec porte et fenêtres en verre, toit à deux pentes en WedgeParts et cheminée. Construite par rapport à une origine pour la placer et la tourner où tu veux.",
apprend:['modeles','cframe','fonctions'],
h:`<p>Toute la maison est construite avec une petite fonction <code>bloc(nom, taille, decalage)</code> qui place chaque pièce à <code>origine * CFrame.new(decalage)</code>. Résultat : <code>construireMaison(origine)</code> peut poser la maison n'importe où, avec n'importe quelle rotation.</p>
<p>Le mur de façade est découpé en trois morceaux pour laisser le trou de la porte : à gauche, à droite et au-dessus. Les fenêtres sont des pièces en <code>Glass</code> posées dans les murs latéraux.</p>
<p>Le <b>toit</b> utilise deux <code>WedgePart</code>. Le côté haut d'un coin est à l'arrière (+Z) : la moitié avant du toit garde sa rotation, et la moitié arrière est tournée de 180° pour que les deux côtés hauts se rejoignent au faîte.</p>`,
files:[{nom:'Maison',type:'Script',ou:'ServerScriptService',code:`local L, P, H = 16, 12, 8      -- largeur, profondeur, hauteur des murs
local E = 1                    -- épaisseur des murs

local function construireMaison(origine)
  local maison = Instance.new("Model")
  maison.Name = "Maison"

  local function bloc(nom, taille, decalage, couleur, matiere, classe)
    local p = Instance.new(classe or "Part")
    p.Name = nom
    p.Size = taille
    p.CFrame = origine * decalage
    p.Color = couleur
    p.Material = matiere
    p.Anchored = true
    p.Parent = maison
    return p
  end

  local MUR, BOIS = Color3.fromRGB(235, 225, 205), Color3.fromRGB(150, 100, 60)
  local sol = bloc("Sol", Vector3.new(L, 1, P), CFrame.new(0, 0.5, 0), Color3.fromRGB(120, 90, 60), Enum.Material.WoodPlanks)

  -- Façade (-Z) : trois morceaux autour de la porte (largeur 4, hauteur 6)
  local cote = (L - 4) / 2
  bloc("FacadeG", Vector3.new(cote, H, E), CFrame.new(-(2 + cote / 2), 1 + H / 2, -P / 2), MUR, Enum.Material.Brick)
  bloc("FacadeD", Vector3.new(cote, H, E), CFrame.new(2 + cote / 2, 1 + H / 2, -P / 2), MUR, Enum.Material.Brick)
  bloc("Linteau", Vector3.new(4, H - 6, E), CFrame.new(0, 1 + 6 + (H - 6) / 2, -P / 2), MUR, Enum.Material.Brick)
  bloc("Porte", Vector3.new(4, 6, 0.4), CFrame.new(0, 4, -P / 2 - 0.3), BOIS, Enum.Material.Wood)

  bloc("MurArriere", Vector3.new(L, H, E), CFrame.new(0, 1 + H / 2, P / 2), MUR, Enum.Material.Brick)
  for _, s in ipairs({-1, 1}) do
    bloc("MurCote", Vector3.new(E, H, P), CFrame.new(s * L / 2, 1 + H / 2, 0), MUR, Enum.Material.Brick)
    local f = bloc("Fenetre", Vector3.new(E + 0.2, 3, 4), CFrame.new(s * L / 2, 1 + H / 2 + 0.5, 0), Color3.fromRGB(170, 220, 255), Enum.Material.Glass)
    f.Transparency = 0.3
  end

  -- Toit : deux WedgeParts dos à dos
  local HT = 5
  local TUILE = Color3.fromRGB(170, 60, 45)
  bloc("ToitAvant", Vector3.new(L + 2, HT, P / 2 + 1), CFrame.new(0, 1 + H + HT / 2, -(P / 4 + 0.5)), TUILE, Enum.Material.Slate, "WedgePart")
  bloc("ToitArriere", Vector3.new(L + 2, HT, P / 2 + 1), CFrame.new(0, 1 + H + HT / 2, P / 4 + 0.5) * CFrame.Angles(0, math.rad(180), 0), TUILE, Enum.Material.Slate, "WedgePart")

  bloc("Cheminee", Vector3.new(2, 5, 2), CFrame.new(L / 4, 1 + H + 3.5, P / 5), Color3.fromRGB(120, 60, 50), Enum.Material.Brick)

  maison.PrimaryPart = sol
  maison.Parent = workspace
  return maison
end

construireMaison(CFrame.new(-12, 0, 0))
construireMaison(CFrame.new(12, 0, 2) * CFrame.Angles(0, math.rad(-35), 0))
print("Deux maisons construites")`}],
essai:`Tourne autour des maisons : la deuxième est pivotée de 35°, et toutes ses pièces ont suivi. Clique sur une moitié du toit pour voir sa forme (Wedge) et son orientation.`,
defis:["Ajoute une porte qui s'ouvre au contact avec <code>TweenService</code> (elle pivote de 90° autour de son bord).","Ajoute un étage : une fonction <code>etage(hauteur)</code> qui réutilise le code des murs.","Fais un quartier : 6 maisons le long d'une rue, avec des couleurs de murs au hasard."]},

{id:'escalier-colimacon',t:'Escalier en colimaçon',niv:'Moyen',cat:'Modélisation 3D',cmdbar:true,
d:"Un escalier qui tourne autour d'une colonne centrale, avec une rampe de boules. Le meilleur exercice pour maîtriser la composition de CFrame.",
apprend:['cframe','boucles'],
h:`<p>Chaque marche se place en trois étapes, de gauche à droite : on part du <b>centre</b> à la bonne hauteur, on <b>tourne</b> autour de Y d'un angle qui augmente à chaque marche, puis on <b>avance</b> vers l'extérieur de la moitié du rayon.</p>
<pre>marche.CFrame = CFrame.new(centre + Vector3.new(0, i * HAUTEUR, 0))
              * CFrame.Angles(0, math.rad(i * ANGLE), 0)
              * CFrame.new(RAYON / 2, 0, 0)</pre>
<p>Comme la rotation vient avant le décalage, la marche est automatiquement orientée vers l'extérieur. Change <code>ANGLE</code> pour un escalier plus serré ou plus large.</p>`,
files:[{nom:'Escalier',type:'Script',ou:'ServerScriptService',code:`local MARCHES = 24
local ANGLE = 20       -- degrés entre deux marches
local HAUTEUR = 1      -- montée par marche
local RAYON = 10
local centre = Vector3.new(0, 0, 0)

local escalier = Instance.new("Model")
escalier.Name = "EscalierColimacon"

local colonne = Instance.new("Part")
colonne.Name = "Colonne"
colonne.Shape = Enum.PartType.Cylinder
colonne.Size = Vector3.new(MARCHES * HAUTEUR + 4, 3, 3)
colonne.CFrame = CFrame.new(centre + Vector3.new(0, colonne.Size.X / 2, 0)) * CFrame.Angles(0, 0, math.rad(90))
colonne.Material = Enum.Material.Concrete
colonne.Color = Color3.fromRGB(200, 200, 205)
colonne.Anchored = true
colonne.Parent = escalier

for i = 0, MARCHES - 1 do
  local base = CFrame.new(centre + Vector3.new(0, i * HAUTEUR + 0.5, 0))
    * CFrame.Angles(0, math.rad(i * ANGLE), 0)

  local marche = Instance.new("Part")
  marche.Name = "Marche" .. (i + 1)
  marche.Size = Vector3.new(RAYON, 0.6, 3)
  marche.CFrame = base * CFrame.new(RAYON / 2, 0, 0)
  marche.Material = Enum.Material.Wood
  marche.Color = Color3.fromHSV(0.08, 0.5, 0.55 + (i % 2) * 0.15)
  marche.Anchored = true
  marche.Parent = escalier

  local boule = Instance.new("Part")
  boule.Name = "Rampe"
  boule.Shape = Enum.PartType.Ball
  boule.Size = Vector3.new(0.8, 0.8, 0.8)
  boule.CFrame = base * CFrame.new(RAYON - 0.4, 3, 0)
  boule.Material = Enum.Material.Metal
  boule.Color = Color3.fromRGB(60, 60, 70)
  boule.Anchored = true
  boule.Parent = escalier
end

escalier.PrimaryPart = colonne
escalier.Parent = workspace
print("Escalier de " .. MARCHES .. " marches, hauteur " .. MARCHES * HAUTEUR .. " studs")`}],
essai:`Utilise <b>Dessus</b> pour voir la spirale vue d'en haut, puis tourne la caméra pour la voir de côté.`,
defis:["Relie les boules de la rampe par des barres : une pièce fine entre chaque paire, placée avec <code>CFrame.lookAt</code> au milieu des deux boules.","Fais un escalier double hélice : deux escaliers décalés de 180°.","Ajoute un palier rond (cylindre plat) tous les 12 marches."]},

{id:'chateau',t:'Château fort avec herse animée',niv:'Difficile',cat:'Modélisation 3D',
d:"Quatre tours rondes à créneaux, des remparts, une porte et une herse qui se lève avec TweenService quand un joueur approche.",
apprend:['modeles','cframe','temps'],
h:`<p>Les <b>tours</b> sont des cylindres debout, coiffées d'une couronne de créneaux placés en cercle (la même technique que les piliers de la leçon CFrame). Les <b>remparts</b> relient les tours ; une boucle pose un créneau un bloc sur deux sur le chemin de ronde.</p>
<p>La façade avant laisse un passage pour la <b>porte</b>. La <b>herse</b> (grille) est un Model de barreaux : <code>TweenService</code> anime chacun d'eux vers le haut quand un joueur touche le pavé devant la porte, puis la referme 4 secondes plus tard.</p>
<p>Active <b>Temps réel</b> puis clique sur <b>Toucher les pièces</b> pour voir la herse se lever.</p>`,
files:[{nom:'Chateau',type:'Script',ou:'ServerScriptService',code:`local TweenService = game:GetService("TweenService")
local Players = game:GetService("Players")

local C = 30          -- côté du château
local HM = 10         -- hauteur des remparts
local PIERRE = Color3.fromRGB(150, 150, 140)

local chateau = Instance.new("Model")
chateau.Name = "Chateau"

local function bloc(taille, cf, couleur, forme)
  local p = Instance.new("Part")
  p.Size = taille
  p.CFrame = cf
  p.Color = couleur or PIERRE
  p.Material = Enum.Material.Slate
  p.Anchored = true
  if forme then p.Shape = forme end
  p.Parent = chateau
  return p
end

-- Tours aux quatre coins
for _, coin in ipairs({{-1, -1}, {1, -1}, {-1, 1}, {1, 1}}) do
  local pos = Vector3.new(coin[1] * C / 2, 0, coin[2] * C / 2)
  bloc(Vector3.new(HM + 6, 8, 8), CFrame.new(pos + Vector3.new(0, (HM + 6) / 2, 0)) * CFrame.Angles(0, 0, math.rad(90)), nil, Enum.PartType.Cylinder)
  for i = 0, 7 do
    bloc(Vector3.new(1.6, 2, 1.6), CFrame.new(pos + Vector3.new(0, HM + 7, 0)) * CFrame.Angles(0, math.rad(i * 45), 0) * CFrame.new(0, 0, -3.4))
  end
  bloc(Vector3.new(3, 9, 3), CFrame.new(pos + Vector3.new(0, HM + 10.5, 0)) * CFrame.Angles(0, math.rad(45), 0), Color3.fromRGB(70, 60, 120), nil)
end

-- Remparts : 4 côtés, l'avant (z = -C/2) a une ouverture de 8 studs
local function rempart(debut, fin)
  local milieu = (debut + fin) / 2
  local long = (fin - debut).Magnitude
  local cf = CFrame.lookAt(milieu, fin) * CFrame.new(0, HM / 2, 0)
  bloc(Vector3.new(3, HM, long), cf)
  for d = -long / 2 + 1, long / 2 - 1, 2.5 do
    bloc(Vector3.new(3, 1.6, 1.2), cf * CFrame.new(0, HM / 2 + 0.8, d))
  end
end
local h = C / 2
rempart(Vector3.new(-h, 0, h), Vector3.new(h, 0, h))
rempart(Vector3.new(-h, 0, -h), Vector3.new(-h, 0, h))
rempart(Vector3.new(h, 0, -h), Vector3.new(h, 0, h))
rempart(Vector3.new(-h, 0, -h), Vector3.new(-4, 0, -h))
rempart(Vector3.new(4, 0, -h), Vector3.new(h, 0, -h))
bloc(Vector3.new(8, 3, 3), CFrame.new(0, HM - 1.5, -h))   -- linteau au-dessus de la porte

-- Herse : 5 barreaux, animés ensemble
local barreaux = {}
for i = -2, 2 do
  table.insert(barreaux, bloc(Vector3.new(0.5, HM - 3, 0.5), CFrame.new(i * 1.6, (HM - 3) / 2, -h), Color3.fromRGB(50, 50, 55)))
end
local pave = bloc(Vector3.new(8, 0.4, 6), CFrame.new(0, 0.2, -h - 5), Color3.fromRGB(110, 100, 90))
pave.Name = "PaveEntree"

chateau.Parent = workspace

local ouverte = false
local info = TweenInfo.new(1.5, Enum.EasingStyle.Quad, Enum.EasingDirection.InOut)
local function bouger(dy)
  local dernier
  for _, b in ipairs(barreaux) do
    dernier = TweenService:Create(b, info, {CFrame = b.CFrame + Vector3.new(0, dy, 0)})
    dernier:Play()
  end
  dernier.Completed:Wait()
end

pave.Touched:Connect(function(hit)
  if ouverte or not Players:GetPlayerFromCharacter(hit.Parent) then return end
  ouverte = true
  print("La herse se lève")
  bouger(HM - 3.5)
  task.wait(4)
  bouger(-(HM - 3.5))
  print("La herse se referme")
  ouverte = false
end)`}],
essai:`Active <b>Temps réel</b>, puis clique sur <b>Toucher les pièces</b> : la herse monte doucement et redescend 4 secondes plus tard.`,
defis:["Ajoute un pont-levis : une planche qui pivote de 90° autour de son bord avec TweenService.","Ajoute un donjon au centre : une grande tour carrée avec un toit pointu fait de 4 WedgeParts.","Fais flotter un drapeau sur chaque tour (pièce fine colorée) qui change de couleur selon l'équipe qui contrôle le château."]},

{id:'ville',t:'Ville procédurale',niv:'Difficile',cat:'Modélisation 3D',cmdbar:true,
d:"Une ville générée sur une grille : routes, immeubles de hauteurs variées avec rangées de fenêtres, toits et petits parcs.",
apprend:['modeles','tables-avancees','fonctions-avancees'],
h:`<p>La ville est une <b>grille</b> de parcelles séparées par des routes. Pour chaque parcelle, un tirage aléatoire décide : immeuble (le plus souvent) ou parc. Avec <code>Random.new(GRAINE)</code>, la même graine redonne toujours la même ville.</p>
<p>Un immeuble a une hauteur au hasard. Ses fenêtres sont des <b>bandes de verre</b> (une par étage et par façade) plutôt qu'une pièce par fenêtre : on garde ainsi le nombre de pièces raisonnable, ce qui compte pour les performances d'un vrai jeu.</p>
<p>Les palettes de couleurs sont dans des tables, et une fonction choisit un élément au hasard dans une liste.</p>`,
files:[{nom:'Ville',type:'Script',ou:'ServerScriptService',code:`local GRAINE = 2024
local N = 5              -- parcelles par côté
local PARCELLE = 12
local ROUTE = 4
local rng = Random.new(GRAINE)

local FACADES = {
  Color3.fromRGB(210, 205, 195), Color3.fromRGB(170, 180, 195),
  Color3.fromRGB(200, 160, 130), Color3.fromRGB(120, 130, 150),
}
local function auHasard(liste) return liste[rng:NextInteger(1, #liste)] end

local ville = Instance.new("Model")
ville.Name = "Ville"
local function bloc(nom, taille, cf, couleur, matiere)
  local p = Instance.new("Part")
  p.Name = nom
  p.Size = taille
  p.CFrame = cf
  p.Color = couleur
  p.Material = matiere or Enum.Material.SmoothPlastic
  p.Anchored = true
  p.Parent = ville
  return p
end

local pas = PARCELLE + ROUTE
local total = N * pas + ROUTE
bloc("Route", Vector3.new(total, 0.2, total), CFrame.new(0, 0.1, 0), Color3.fromRGB(55, 55, 60), Enum.Material.Asphalt)

local function immeuble(c)
  local etages = rng:NextInteger(2, 9)
  local hauteur = etages * 3
  local l = PARCELLE - rng:NextInteger(2, 4)
  bloc("Immeuble", Vector3.new(l, hauteur, l), c * CFrame.new(0, hauteur / 2, 0), auHasard(FACADES), Enum.Material.Concrete)
  for e = 1, etages do
    local y = (e - 1) * 3 + 1.8
    bloc("Fenetres", Vector3.new(l + 0.2, 1.2, l - 2), c * CFrame.new(0, y, 0), Color3.fromRGB(150, 200, 240), Enum.Material.Glass)
    bloc("Fenetres", Vector3.new(l - 2, 1.2, l + 0.2), c * CFrame.new(0, y, 0), Color3.fromRGB(150, 200, 240), Enum.Material.Glass)
  end
  bloc("Toit", Vector3.new(l - 3, 1.5, l - 3), c * CFrame.new(0, hauteur + 0.75, 0), Color3.fromRGB(90, 90, 95))
end

local function parc(c)
  bloc("Pelouse", Vector3.new(PARCELLE, 0.4, PARCELLE), c * CFrame.new(0, 0.4, 0), Color3.fromRGB(90, 170, 80), Enum.Material.Grass)
  for i = 1, 3 do
    local pos = c * CFrame.new(rng:NextNumber(-4, 4), 0, rng:NextNumber(-4, 4))
    bloc("Arbre", Vector3.new(3, 3, 3), pos * CFrame.new(0, 3.5, 0) * CFrame.Angles(0, rng:NextNumber(0, 3), 0), Color3.fromRGB(60, 140, 70), Enum.Material.Grass)
    bloc("Tronc", Vector3.new(0.6, 2, 0.6), pos * CFrame.new(0, 1.4, 0), Color3.fromRGB(110, 75, 45), Enum.Material.Wood)
  end
end

local nbImmeubles = 0
for gx = 0, N - 1 do
  for gz = 0, N - 1 do
    local c = CFrame.new(-total / 2 + ROUTE + PARCELLE / 2 + gx * pas, 0.2, -total / 2 + ROUTE + PARCELLE / 2 + gz * pas)
    bloc("Trottoir", Vector3.new(PARCELLE, 0.3, PARCELLE), c * CFrame.new(0, 0.15, 0), Color3.fromRGB(170, 170, 165))
    if rng:NextNumber() < 0.8 then
      immeuble(c)
      nbImmeubles += 1
    else
      parc(c)
    end
  end
end

ville.Parent = workspace
print("Ville : " .. nbImmeubles .. " immeubles, " .. #ville:GetChildren() .. " pièces")`}],
essai:`Utilise <b>Agrandir</b> et tourne autour de la ville. Change <code>GRAINE</code> pour générer un autre quartier.`,
defis:["Fais des immeubles plus hauts au centre de la ville (plus la parcelle est proche du centre, plus le maximum d'étages est grand).","Ajoute des lampadaires (voir la leçon « Construire des modèles 3D ») le long des routes.","Ajoute des passages piétons : des bandes blanches au milieu de chaque route."]},

{id:'labyrinthe',t:'Labyrinthe généré',niv:'Expert',cat:'Modélisation 3D',
d:"Un labyrinthe parfait généré par un algorithme (exploration en profondeur avec retour arrière), construit en 3D, avec une arrivée qui félicite le joueur.",
apprend:['tables-avancees','fonctions-avancees','modeles'],
h:`<p>Le labyrinthe est une grille de <b>cellules</b> ; au départ, toutes les cellules sont fermées par quatre murs. L'algorithme d'<b>exploration en profondeur</b> part d'une cellule, choisit au hasard un voisin pas encore visité, abat le mur entre les deux et recommence depuis ce voisin. Quand il est coincé, il revient en arrière grâce à une <b>pile</b>.</p>
<p>Résultat : un labyrinthe <b>parfait</b>, où il existe exactement un chemin entre deux cellules. On ne construit ensuite que les murs restants : un mur horizontal et un mur vertical par cellule au maximum, plus les bords.</p>
<p>La table <code>murs</code> est indexée par <code>"x,z,direction"</code> : un moyen simple de retrouver un mur à partir de ses coordonnées.</p>`,
files:[{nom:'Labyrinthe',type:'Script',ou:'ServerScriptService',code:`local Players = game:GetService("Players")
local GRAINE = 11
local N = 9            -- cellules par côté
local T = 5            -- taille d'une cellule
local HM = 5           -- hauteur des murs
local rng = Random.new(GRAINE)

-- 1. Génération : tous les murs existent au départ
local murs, visite = {}, {}
for x = 1, N do
  for z = 1, N do
    murs[x .. "," .. z .. ",E"] = true   -- mur à l'est de la cellule
    murs[x .. "," .. z .. ",S"] = true   -- mur au sud de la cellule
  end
end

local DIRS = {{1, 0, "E"}, {-1, 0, "O"}, {0, 1, "S"}, {0, -1, "N"}}
local function abattre(x, z, dx, dz)
  if dx == 1 then murs[x .. "," .. z .. ",E"] = nil
  elseif dx == -1 then murs[(x - 1) .. "," .. z .. ",E"] = nil
  elseif dz == 1 then murs[x .. "," .. z .. ",S"] = nil
  else murs[x .. "," .. (z - 1) .. ",S"] = nil end
end

local pile = {{1, 1}}
visite["1,1"] = true
while #pile > 0 do
  local x, z = pile[#pile][1], pile[#pile][2]
  local voisins = {}
  for _, d in ipairs(DIRS) do
    local nx, nz = x + d[1], z + d[2]
    if nx >= 1 and nx <= N and nz >= 1 and nz <= N and not visite[nx .. "," .. nz] then
      table.insert(voisins, d)
    end
  end
  if #voisins == 0 then
    table.remove(pile)
  else
    local d = voisins[rng:NextInteger(1, #voisins)]
    abattre(x, z, d[1], d[2])
    visite[(x + d[1]) .. "," .. (z + d[2])] = true
    table.insert(pile, {x + d[1], z + d[2]})
  end
end

-- 2. Construction 3D
local laby = Instance.new("Model")
laby.Name = "Labyrinthe"
local origine = Vector3.new(-N * T / 2, 0, -N * T / 2)
local function mur(cx, cz, sx, sz)
  local p = Instance.new("Part")
  p.Size = Vector3.new(sx, HM, sz)
  p.Position = origine + Vector3.new(cx, HM / 2, cz)
  p.Material = Enum.Material.Brick
  p.Color = Color3.fromRGB(140, 70, 55)
  p.Anchored = true
  p.Parent = laby
end

mur(N * T / 2, 0, N * T + 1, 1)            -- bord nord
mur(0, N * T / 2, 1, N * T + 1)            -- bord ouest
for x = 1, N do
  for z = 1, N do
    if murs[x .. "," .. z .. ",E"] and not (x == N and z == N) then
      mur(x * T, (z - 0.5) * T, 1, T + 1)
    end
    if murs[x .. "," .. z .. ",S"] then
      mur((x - 0.5) * T, z * T, T + 1, 1)
    end
  end
end

local arrivee = Instance.new("Part")
arrivee.Name = "Arrivee"
arrivee.Size = Vector3.new(T - 1, 0.4, T - 1)
arrivee.Position = origine + Vector3.new((N - 0.5) * T, 0.2, (N - 0.5) * T)
arrivee.Material = Enum.Material.Neon
arrivee.Color = Color3.fromRGB(60, 255, 120)
arrivee.Anchored = true
arrivee.Parent = laby
laby.Parent = workspace
print("Labyrinthe " .. N .. "×" .. N .. " : " .. #laby:GetChildren() .. " pièces")

-- 3. Arrivée
local gagnants = {}
arrivee.Touched:Connect(function(hit)
  local player = Players:GetPlayerFromCharacter(hit.Parent)
  if player and not gagnants[player] then
    gagnants[player] = true
    print(player.Name .. " sort du labyrinthe en " .. math.floor(time()) .. " s !")
  end
end)`}],
essai:`Clique sur <b>Dessus</b> pour voir le plan du labyrinthe. Change <code>GRAINE</code> ou <code>N</code> pour en générer un autre.`,
defis:["Place le joueur à l'entrée au début de la partie avec <code>character:PivotTo(...)</code>.","Trouve le chemin de la sortie avec un parcours en largeur (BFS) et pose une petite boule sur chaque cellule du chemin.","Ajoute des pièces à ramasser dans les culs-de-sac (les cellules qui ont trois murs)."]},

{id:'grande-roue',t:'Grande roue animée',niv:'Expert',cat:'Modélisation 3D',
d:"Une grande roue qui tourne en continu, avec des rayons, une jante et des cabines qui restent toujours à l'horizontale.",
apprend:['cframe','temps','modeles'],
h:`<p>La roue est construite autour d'un <b>moyeu</b> : chaque rayon et chaque segment de jante est placé avec <code>moyeu * CFrame.Angles(0, 0, angle) * CFrame.new(...)</code>, une rotation autour de l'axe Z puisque la roue est verticale.</p>
<p>Pour l'animer, on garde pour chaque pièce son <b>décalage par rapport au moyeu</b> (<code>moyeu:ToObjectSpace(part.CFrame)</code>). À chaque image, on tourne le moyeu un peu plus et on replace chaque pièce avec <code>moyeuTourne * decalage</code>.</p>
<p>Les <b>cabines</b> ne doivent pas tourner avec la roue, sinon les passagers seraient la tête en bas : on ne prend que la <b>position</b> de leur point d'accroche, sans la rotation.</p>
<p>Dans un vrai jeu, une animation fluide se fait plutôt côté client, ou avec une contrainte physique (<code>HingeConstraint</code> motorisée). Active <b>Temps réel</b> dans l'atelier pour la voir tourner.</p>`,
files:[{nom:'GrandeRoue',type:'Script',ou:'ServerScriptService',code:`local RAYON = 14
local NB = 8                       -- nombre de cabines
local VITESSE = math.rad(20)       -- degrés par seconde, en radians
local moyeu = CFrame.new(0, RAYON + 4, 0)

local roue = Instance.new("Model")
roue.Name = "GrandeRoue"
local function piece(nom, taille, cf, couleur, forme)
  local p = Instance.new("Part")
  p.Name = nom
  p.Size = taille
  p.CFrame = cf
  p.Color = couleur
  p.Material = Enum.Material.Metal
  p.Anchored = true
  if forme then p.Shape = forme end
  p.Parent = roue
  return p
end

-- Pieds (fixes)
for _, s in ipairs({-1, 1}) do
  local pied = CFrame.lookAt(Vector3.new(s * 8, 0, 2), moyeu.Position + Vector3.new(0, 0, 2))
  piece("Pied", Vector3.new(1, 1, (moyeu.Position - pied.Position).Magnitude), pied * CFrame.new(0, 0, -(moyeu.Position - pied.Position).Magnitude / 2), Color3.fromRGB(90, 90, 100))
end

-- Parties qui tournent : on retient leur décalage par rapport au moyeu
local tournantes = {}
local function tournante(p) table.insert(tournantes, {part = p, decalage = moyeu:ToObjectSpace(p.CFrame)}) end
tournante(piece("Moyeu", Vector3.new(4, 3, 3), moyeu * CFrame.Angles(0, math.rad(90), 0), Color3.fromRGB(220, 60, 60), Enum.PartType.Cylinder))
for i = 0, NB * 2 - 1 do
  local a = math.rad(i * 360 / (NB * 2))
  tournante(piece("Rayon", Vector3.new(0.5, RAYON, 0.5), moyeu * CFrame.Angles(0, 0, a) * CFrame.new(0, RAYON / 2, 0), Color3.fromRGB(240, 240, 245)))
  tournante(piece("Jante", Vector3.new(2 * math.pi * RAYON / (NB * 2) + 0.3, 0.8, 0.8), moyeu * CFrame.Angles(0, 0, a) * CFrame.new(0, RAYON, 0), Color3.fromHSV(i / (NB * 2), 0.7, 1)))
end

-- Cabines : seule leur position suit la roue
local cabines = {}
for i = 0, NB - 1 do
  local a = math.rad(i * 360 / NB)
  local accroche = CFrame.Angles(0, 0, a) * CFrame.new(0, RAYON, 0)
  local cabine = piece("Cabine", Vector3.new(3, 2.6, 2.6), moyeu * accroche - Vector3.new(0, 1.8, 0), Color3.fromHSV(i / NB, 0.6, 0.95))
  table.insert(cabines, {part = cabine, accroche = accroche})
end
roue.Parent = workspace

-- Animation
local angle = 0
while true do
  local dt = task.wait(1 / 30)
  angle += VITESSE * dt
  local m = moyeu * CFrame.Angles(0, 0, angle)
  for _, t in ipairs(tournantes) do
    t.part.CFrame = m * t.decalage
  end
  for _, c in ipairs(cabines) do
    local pos = (m * c.accroche).Position
    c.part.CFrame = CFrame.new(pos - Vector3.new(0, 1.8, 0))
  end
end`}],
essai:`Active <b>Temps réel</b> : la roue tourne et les cabines restent droites. Clique sur une cabine puis sur un rayon pour comparer leur Orientation.`,
defis:["Fais accélérer puis ralentir la roue (la vitesse suit une sinusoïde dans le temps).","Ajoute des sièges dans les cabines et un bouton qui arrête la roue quand une cabine est en bas.","Construis un manège « chaises volantes » : des sièges accrochés à des câbles qui s'écartent quand la vitesse augmente."]}
);
BIBLIO.sort((a,b)=>NIVEAUX_PROJET.indexOf(a.niv)-NIVEAUX_PROJET.indexOf(b.niv));
