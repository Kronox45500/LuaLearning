const EXPL={
'programmer':{
'-':`Imagine une recette de cuisine : chaque étape est une instruction, et si tu sautes une étape ou l'écris mal, le gâteau rate. Un programme est une recette pour l'ordinateur. Il la suit sans jamais improviser, et c'est pour ça qu'il faut écrire précisément.`,
'=':`Un script Roblox est un programme exécuté par le moteur du jeu, ligne par ligne, du haut vers le bas. Le jeu réagit ensuite à ce qui se passe (contacts, arrivées de joueurs) grâce aux fonctions que ton script a préparées.`,
'+':`Les scripts Luau sont compilés en bytecode puis exécutés par la VM de Roblox, chacun dans son propre thread coopératif. Côté serveur, ils démarrent au chargement de la place ; côté client, à l'arrivée du joueur. Le reste est piloté par des événements.`},
'premier-script':{
'-':`<code>print</code> est comme un haut-parleur : tout ce que tu mets entre ses parenthèses est annoncé dans la fenêtre Sortie. Les guillemets disent à Lua « ceci est du texte, recopie-le tel quel ».`,
'=':`<code>print</code> est une fonction intégrée qui écrit dans la console (la Sortie). Elle accepte plusieurs arguments séparés par des virgules. Les commentaires (<code>--</code>) servent à documenter ou à désactiver temporairement une ligne.`,
'+':`<code>print(...)</code> est variadique et appelle <code>tostring</code> sur chaque argument, séparé par un espace. Pas de point-virgule ni d'accolades : les blocs se ferment par <code>end</code>, et <code>--[[ ]]</code> sert de commentaire multiligne.`},
'variables':{
'-':`Une variable, c'est une boîte avec une étiquette. <code>local vie = 100</code> veut dire : « prends une boîte, écris <i>vie</i> dessus, et mets 100 dedans ». Tu peux ensuite regarder dans la boîte ou changer son contenu.`,
'=':`Une variable associe un nom à une valeur. En Lua, le type est porté par la valeur, pas par la variable (typage dynamique). Déclare toujours avec <code>local</code> pour limiter la portée au bloc courant.`,
'+':`Typage dynamique et fort : <code>number</code> (double 64 bits), <code>string</code> immuable, <code>boolean</code>, <code>nil</code>. Une globale non déclarée vaut <code>nil</code> sans erreur, donc <code>local</code> partout. Luau ajoute <code>+=</code> et l'interpolation <code>\`{x}\`</code>.`},
'conditions':{
'-':`Une condition, c'est un carrefour avec un panneau : « si la vie est à zéro, va par là ; sinon, va par ici ». L'ordinateur pose la question, regarde si la réponse est vraie, et prend le bon chemin.`,
'=':`<code>if</code> évalue une expression booléenne et exécute le premier bloc dont la condition est vraie. <code>elseif</code> chaîne les cas, <code>else</code> attrape tout le reste. <code>and</code>/<code>or</code> s'évaluent en court-circuit.`,
'+':`Seuls <code>nil</code> et <code>false</code> sont falsy (0 et "" sont truthy). <code>and</code>/<code>or</code> renvoient un opérande, d'où l'idiome <code>x or defaut</code>. Pas de <code>switch</code> ; Luau propose l'if-expression <code>if c then a else b</code>.`},
'boucles':{
'-':`Une boucle, c'est comme dire « fais 10 pompes » au lieu d'écrire « fais une pompe » dix fois. Le compteur <code>i</code> te dit à quelle pompe tu en es.`,
'=':`<code>for</code> numérique pour un nombre de tours connu (bornes incluses, pas optionnel), <code>while</code> pour une condition testée avant chaque tour, <code>repeat … until</code> pour une condition testée après. <code>break</code> sort de la boucle.`,
'+':`Bornes et pas évalués une seule fois ; la variable de contrôle est locale et neuve à chaque itération. Luau accepte <code>for k, v in t do</code> (itération généralisée) et <code>continue</code>. Sur Roblox, une boucle sans yield gèle le thread du moteur.`},
'fonctions':{
'-':`Une fonction, c'est comme une machine : tu mets des ingrédients d'un côté (les paramètres), elle travaille, et elle te rend un résultat de l'autre côté (<code>return</code>). Tu peux la réutiliser autant que tu veux.`,
'=':`Une fonction encapsule un traitement réutilisable : paramètres en entrée, valeur(s) de retour en sortie. Préfère <code>local function</code> ; une fonction qui ne dépend que de ses paramètres (fonction pure) est plus facile à tester.`,
'+':`Fonctions de première classe et closures lexicales. Arité souple (les arguments manquants valent <code>nil</code>), retours multiples, varargs <code>...</code>. <code>obj:m(x)</code> équivaut à <code>obj.m(obj, x)</code>.`},
'tables':{
'-':`Une table est comme un classeur. En mode liste, les pages sont numérotées 1, 2, 3… En mode dictionnaire, chaque page a un nom (« vie », « nom ») au lieu d'un numéro.`,
'=':`La table est la seule structure de données de Lua : tableau indexé à partir de 1, dictionnaire clé/valeur, ou les deux à la fois. Elle est manipulée par référence : l'affecter à une autre variable ne la copie pas.`,
'+':`Table = partie tableau + partie hash ; 1-indexée par convention. <code>#</code> est indéfini avec des trous, l'ordre de <code>pairs</code> n'est pas garanti. Luau : <code>table.clone</code>, <code>table.freeze</code>, <code>table.find</code>.`},
'arbre':{
'-':`Le jeu est rangé comme un arbre généalogique ou des dossiers dans un ordinateur : <code>game</code> est le grand dossier, Workspace un sous-dossier, et chaque pièce un fichier dedans. Le point (<code>workspace.Baseplate</code>) sert à ouvrir un dossier.`,
'=':`Toutes les entités du jeu sont des Instances organisées en arbre (parent/enfants), sous des services. On navigue par chemin (<code>game.Workspace.X</code>) ou par recherche sûre (<code>FindFirstChild</code>, qui renvoie nil au lieu de lever une erreur).`,
'+':`Le DataModel est l'équivalent du DOM : un arbre d'Instances typées avec propriétés, méthodes et signaux. Préfère <code>GetService</code> à l'indexation directe, et <code>WaitForChild</code> côté client, où la réplication arrive de façon asynchrone.`},
'creer-pieces':{
'-':`Créer une pièce, c'est comme sortir une brique neuve de la boîte : d'abord tu choisis sa taille, sa couleur et sa place, puis tu la poses dans le monde (<code>Parent = workspace</code>). Les trois nombres de Vector3 disent : droite-gauche, haut-bas, avant-arrière.`,
'=':`<code>Instance.new</code> construit l'objet ; on configure ses propriétés avant de l'insérer dans l'arbre avec Parent. <code>Vector3</code> et <code>Color3</code> sont des types valeur qu'on remplace plutôt que modifier.`,
'+':`Les datatypes (<code>Vector3</code>, <code>Color3</code>, <code>CFrame</code>) sont immuables, avec opérateurs surchargés. Définir Parent en dernier évite les réplications et les déclenchements de signaux intermédiaires. <code>CFrame</code> combine position et rotation (rotation non simulée ici).`},
'touched':{
'-':`Un événement, c'est une sonnette : quand quelqu'un appuie (touche la pièce), la sonnette sonne et la fonction que tu as branchée avec <code>:Connect</code> se lance. <code>hit</code> est la partie du corps qui a appuyé.`,
'=':`Modèle événementiel : on enregistre un callback sur un signal (<code>Touched</code>), et le moteur l'appelle avec la pièce en contact. Le debounce évite les déclenchements multiples d'un même contact.`,
'+':`<code>RBXScriptSignal</code> implémente le pattern observateur ; chaque handler s'exécute dans un nouveau thread. <code>Connect</code> renvoie une connexion à couper (<code>Disconnect</code>, ou <code>Once</code>). Touched dépend de la physique et reste approximatif.`},
'leaderstats':{
'-':`Le classement, c'est le tableau des scores en haut de l'écran. Roblox le dessine tout seul si tu ranges, dans chaque joueur, un dossier nommé <code>leaderstats</code> avec des compteurs dedans.`,
'=':`<code>PlayerAdded</code> sert de point d'initialisation par joueur. Le dossier <code>leaderstats</code> est une convention : chaque <code>ValueBase</code> enfant devient une colonne affichée et répliquée.`,
'+':`Hook d'initialisation par session joueur. leaderstats est lu par la CoreGui ; pour l'état métier, garde une source de vérité côté serveur (tables, attributs) et considère leaderstats comme une vue.`},
'temps':{
'-':`<code>task.wait(1)</code>, c'est dire au script « attends une seconde avant de continuer », comme un minuteur. Pendant ce temps, le reste du jeu continue de tourner normalement.`,
'=':`<code>task.wait</code> suspend le thread courant et rend la main à l'ordonnanceur. <code>task.spawn</code> lance une fonction en parallèle (concurrence), <code>task.delay</code> la planifie plus tard.`,
'+':`Ordonnanceur coopératif mono-thread : <code>task.wait</code> yield jusqu'à une frame au moins égale au délai. <code>task.spawn</code> reprend immédiatement, <code>task.defer</code> en fin de cycle. Pour du code exécuté à chaque frame : <code>RunService.Heartbeat</code>.`},
'mini-jeu':{
'-':`On assemble les briques déjà vues : une fonction fabrique chaque pièce d'or et lui branche sa sonnette (Touched). Quand un joueur la touche, on ajoute 1 à son score et on fait disparaître la pièce.`,
'=':`Une fonction fabrique (<code>creerPiece</code>) crée chaque objet avec son propre état local (<code>ramassee</code>) capturé par le handler. <code>GetPlayerFromCharacter</code> filtre les contacts qui ne viennent pas d'un joueur.`,
'+':`Chaque handler ferme sur ses propres upvalues : un état par instance, sans table globale. <code>Destroy</code> déconnecte les signaux. À grande échelle, CollectionService et un seul handler par tag sont plus efficaces.`},
'remote-events':{
'-':`Le serveur, c'est l'arbitre de la partie ; chaque joueur a son propre écran (le client). Un RemoteEvent, c'est une boîte aux lettres : le joueur y glisse une demande (« je veux acheter »), et l'arbitre décide s'il a le droit.`,
'=':`Architecture client-serveur : le serveur fait autorité et réplique l'état vers les clients. Les clients envoient des requêtes par RemoteEvent ; le serveur valide chaque requête avant d'agir.`,
'+':`Avec FilteringEnabled, les modifications faites par le client ne se répliquent pas. Les RemoteEvents sérialisent les arguments (pas de fonctions, métatables perdues). Il faut une validation stricte côté serveur, du rate limiting, et éviter <code>InvokeClient</code>.`},
'rappel-bases':{
'-':`Petit tour de toute la boîte à outils : les boîtes (variables), les carrefours (conditions), les répétitions (boucles), les machines (fonctions) et les classeurs (tables). Si un mot te semble flou, ouvre la leçon détaillée correspondante.`,
'=':`Synthèse de la syntaxe Lua : déclarations locales, structures de contrôle, fonctions et tables. Vérifie surtout les spécificités de Lua par rapport à ce que tu connais : <code>~=</code>, index à partir de 1, <code>..</code> pour concaténer.`,
'+':`Lua en une page : typage dynamique, truthiness (nil/false), tables 1-indexées comme seule structure, fonctions de première classe. Les pièges viennent souvent d'autres langages : <code>~=</code>, <code>#</code> avec trous, globales implicites.`},
'rappel-roblox':{
'-':`Tout le scripting Roblox en résumé : l'arbre du jeu, créer des pièces, réagir aux contacts, le classement, le temps, et les messages entre joueur et serveur. Chaque bloc renvoie à une leçon complète si tu veux plus de détails.`,
'=':`Synthèse de l'API : services, Instances, signaux, leaderstats, bibliothèque task et RemoteEvents, plus le Lua intermédiaire (closures, tri, chaînes, modules). Le point clé : le serveur décide, le client demande.`,
'+':`API Roblox condensée : DataModel, signaux, ordonnanceur task, modèle de réplication et d'autorité serveur, modules mis en cache par environnement. Le Lua intermédiaire (closures, comparateurs, motifs) est supposé connu.`},
'tables-avancees':{
'-':`Une table peut contenir d'autres tables, comme un classeur qui contient des fiches. Trier, c'est ranger les fiches dans un ordre, et c'est toi qui dis à Lua comment comparer deux fiches.`,
'=':`Structures imbriquées, tri avec fonction de comparaison, et différence entre référence et copie. Pour supprimer pendant un parcours, itère à l'envers afin que les décalages de <code>table.remove</code> ne sautent aucun élément.`,
'+':`<code>table.sort</code> n'est pas stable et exige un ordre strict faible. <code>table.clone</code> fait une copie superficielle. Les insertions et suppressions en tête sont en O(n) ; <code>table.move</code> sert aux copies de plages.`},
'fonctions-avancees':{
'-':`Une fonction peut se ranger dans une boîte comme un nombre, et se donner à une autre fonction. Une closure, c'est une fonction avec une petite mémoire : elle se souvient des boîtes qui existaient autour d'elle quand elle a été créée.`,
'=':`Fonctions d'ordre supérieur (callbacks), closures qui capturent des upvalues, fonctions variadiques (<code>...</code>) et retours multiples. Ces outils permettent d'écrire du code générique et de garder un état privé.`,
'+':`Closures lexicales à upvalues partagées par référence ; une nouvelle variable de boucle à chaque itération. <code>select("#", ...)</code> compte aussi les nil, <code>table.pack</code> fournit le champ n. Évite d'allouer des closures dans les chemins chauds.`},
'chaines':{
'-':`Une chaîne, c'est un collier de lettres. Tu peux le mettre en majuscules, en couper un morceau, chercher un mot dedans, ou le découper en plusieurs colliers. Les motifs sont des « gabarits » pour reconnaître des formes, comme « des chiffres ».`,
'=':`Les chaînes sont immuables ; leurs méthodes (<code>s:upper()</code>, <code>s:sub()</code>…) renvoient de nouvelles chaînes. <code>string.format</code> formate, et les motifs (<code>%d</code>, <code>%a</code>, captures) analysent le texte.`,
'+':`Les motifs Lua ne sont pas des regex : pas d'alternance, <code>-</code> est paresseux, <code>%b()</code> et <code>%f</code> existent. Indices 1-based, négatifs depuis la fin. <code>#</code> compte des octets : utilise <code>utf8.len</code> pour les accents.`},
'modules':{
'-':`Un ModuleScript, c'est une boîte à outils partagée : tu ranges tes fonctions dedans une seule fois, et chaque script qui en a besoin va la chercher avec <code>require</code>, au lieu de tout recopier.`,
'=':`Un ModuleScript renvoie une valeur (souvent une table) que <code>require</code> récupère. Il n'est exécuté qu'une fois : les appels suivants renvoient la même table. Il sert à découper le code et à partager configuration et état.`,
'+':`Système de modules à cache par environnement (serveur, chaque client), donc un singleton. Il doit renvoyer exactement une valeur ; évite les dépendances circulaires. Pattern courant : services côté serveur, contrôleurs côté client.`},
'metatables':{
'-':`Une métatable, c'est comme un mode d'emploi secret collé sur une table. Il dit quoi faire dans des cas spéciaux : « si on te demande une case vide, va voir là-bas », ou « si on t'additionne, fais comme ça ».`,
'=':`La métatable définit des métaméthodes qui modifient le comportement d'une table : accès à une clé absente (<code>__index</code>), écriture (<code>__newindex</code>), opérateurs (<code>__add</code>, <code>__eq</code>), affichage (<code>__tostring</code>).`,
'+':`Mécanisme de méta-programmation : chaîne de prototypes via <code>__index</code>, surcharge d'opérateurs, <code>__call</code>, <code>__mode</code> (tables faibles), <code>__metatable</code> (verrou). <code>rawget</code>/<code>rawset</code> les contournent. Interdit sur les Instances Roblox.`},
'poo':{
'-':`Une classe, c'est un moule à gâteaux ; chaque objet est un gâteau sorti du moule, avec ses propres décorations (ses valeurs). L'héritage, c'est un nouveau moule qui reprend l'ancien en ajoutant des détails.`,
'=':`Orienté objet en Lua : une table-classe contient les méthodes, chaque objet est une table de données dont la métatable pointe vers la classe. Constructeur <code>new</code>, méthodes avec <code>:</code> et <code>self</code>, héritage par chaîne <code>__index</code>.`,
'+':`Héritage prototypal : la classe enfant a pour <code>__index</code> le parent. L'appel au parent se fait explicitement : <code>Parent.methode(self, ...)</code>. Pas de membres privés natifs (convention <code>_</code> ou closures). Privilégie la composition.`},
'erreurs':{
'-':`Une erreur, c'est quand le script trébuche et s'arrête. <code>pcall</code> est un filet de sécurité : si la fonction trébuche, le script ne tombe pas, il récupère juste le message et peut réessayer.`,
'=':`<code>error</code> lève une exception, et <code>pcall</code> l'attrape en renvoyant un statut et un message. Les opérations réseau comme les DataStores peuvent échouer : protège-les toujours et réessaie quelques fois avec un délai.`,
'+':`<code>pcall</code>/<code>xpcall</code> sont la gestion d'exceptions de Lua (le yield est autorisé à l'intérieur). DataStores : quotas de requêtes, <code>UpdateAsync</code> pour l'atomicité, session locking, <code>BindToClose</code>, retries avec backoff exponentiel.`},
'coroutines':{
'-':`Une coroutine, c'est un lecteur de musique avec un bouton pause : elle joue un morceau de code, se met en pause (<code>yield</code>), et reprend exactement au même endroit quand on appuie sur play (<code>resume</code>).`,
'=':`Les coroutines permettent une concurrence coopérative : une fonction suspend son exécution avec <code>yield</code> et la reprend avec <code>resume</code>, en échangeant des valeurs. <code>coroutine.wrap</code> sert à écrire des générateurs.`,
'+':`Coroutines asymétriques stackful (on peut yield depuis une fonction appelée en profondeur). La bibliothèque <code>task</code> s'appuie dessus. <code>resume</code> renvoie le statut ; <code>wrap</code> propage les erreurs ; <code>coroutine.close</code> libère une coroutine suspendue.`},
'types':{
'-':`Les types, c'est comme des étiquettes sur des boîtes de rangement : « ici, uniquement des nombres ». Roblox Studio lit les étiquettes et te prévient si tu essaies de mettre du texte dans la boîte à nombres, avant même de lancer le jeu.`,
'=':`Luau a un typage graduel : on annote variables et fonctions (<code>x: number</code>), on déclare des alias (<code>type Arme = {...}</code>), et Studio vérifie la cohérence avant l'exécution, de façon complète en <code>--!strict</code>.`,
'+':`Système de types structurel graduel : inférence, unions et intersections, génériques, types de tables scellées, unions taguées, casts <code>::</code>, <code>typeof()</code>. Les modes nocheck, nonstrict et strict se choisissent par fichier.`},
'projet-gacha':{
'-':`Imagine une roue de fortune où la case « Commun » est immense et la case « Légendaire » minuscule : la flèche tombe plus souvent sur la grande case. Les poids, ce sont les tailles des cases, et la pitié est un bonus qui garantit un gros lot après beaucoup de malchance.`,
'=':`Tirage pondéré par somme cumulée : on tire un nombre dans [0, total), puis on parcourt les objets en cumulant les poids. Un compteur de pitié force un tirage dans la zone rare après N échecs. Tout se passe côté serveur.`,
'+':`Échantillonnage par distribution cumulative en O(n), ou par recherche binaire sur les cumuls pré-calculés. La pitié est un état par joueur à persister. Le résultat doit être tiré côté serveur, et Roblox impose d'afficher les probabilités pour les tirages payants.`},
'projet-obby':{
'-':`Dans un obby, les checkpoints sont comme des sauvegardes dans un jeu vidéo : quand tu en touches un, le jeu retient ta progression. Si tu tombes, tu réapparais au dernier checkpoint au lieu de tout recommencer.`,
'=':`Progression par étapes stockée dans leaderstats, validée séquentiellement (étape suivante uniquement). Au respawn, <code>CharacterAdded</code> repositionne le modèle entier avec <code>PivotTo</code> sur le CFrame du checkpoint.`,
'+':`Machine à états simple par joueur ; validation monotone et séquentielle contre le saut d'étapes. <code>PivotTo</code> déplace l'assemblage entier sans casser les joints. Les numéros peuvent passer par les attributs, et la progression par un DataStore.`},
'projet-xp':{
'-':`L'expérience, c'est comme remplir un seau : quand il déborde, tu montes d'un niveau, et ce qui a débordé reste dans un nouveau seau, plus grand. Si tu verses beaucoup d'un coup, tu peux remplir plusieurs seaux à la suite.`,
'=':`Courbe d'XP (coût par niveau), et boucle <code>while</code> qui consomme l'XP tant qu'elle dépasse le coût du niveau courant, ce qui gère les gains multiples. La logique est isolée dans un module pour être testée.`,
'+':`Fonction de coût paramétrable (linéaire, polynomiale, exponentielle) et boucle de consommation en O(niveaux gagnés). Pour des montants énormes, inverse la courbe en forme close. Module pur sans effet de bord, donc testable unitairement.`},
'projet-manches':{
'-':`Une manche, c'est comme une partie de chaises musicales : une pause, puis le jeu commence. Ceux qui sont éliminés sortent de la liste, et à la fin, ceux qui restent dans la liste ont gagné.`,
'=':`Boucle de jeu à états (intermission, manche, résultat). Une table <code>vivants</code> indexée par joueur est mise à jour par les connexions <code>Died</code>, qu'on coupe à la fin de chaque manche pour éviter les fuites.`,
'+':`Game loop séquentielle avec yields, état de manche local à l'itération. Les connexions sont scopées à la manche (<code>Disconnect</code>), et les joueurs déconnectés sont gérés via <code>player.Parent</code>. Pour l'interface, réplique l'état par une ValueBase ou un attribut.`},
'projet-quotidien':{
'-':`C'est comme un calendrier de l'Avent : une case par jour. Si tu viens tous les jours, les cadeaux grossissent ; si tu oublies un jour, tu recommences au début de la série.`,
'=':`On compare <code>os.time()</code> à la date du dernier passage stockée dans un DataStore : moins de 24 h, refus ; entre 24 et 48 h, la série continue ; au-delà, elle repart à 1. L'heure est passée en paramètre pour pouvoir tester.`,
'+':`Logique pure dépendant d'un horodatage injecté (testabilité), persistance DataStore. <code>os.time()</code> est en UTC et commun à tous les serveurs. Pense aux réclamations concurrentes : <code>UpdateAsync</code> rend l'opération atomique.`},
'projet-combat':{
'-':`Le temps de recharge, c'est comme reprendre son souffle entre deux coups : l'épée retient l'heure de son dernier coup et refuse de frapper tant que le délai n'est pas passé.`,
'=':`Chaque arme est un objet avec ses dégâts, son délai et l'horodatage de sa dernière attaque. Le serveur valide la recharge, la distance et l'état de la cible avant d'appliquer <code>TakeDamage</code>.`,
'+':`Encapsulation du cooldown par instance (horloge <code>time()</code> ou <code>os.clock()</code>). Validation autoritaire côté serveur : distance, rate limiting, état de la cible. Les dégâts aléatoires (critiques) sont tirés côté serveur.`}
};
