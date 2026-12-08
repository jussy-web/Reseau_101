/* Réseau 101 — contenu des salles 1 à 6
   Format :
   qs : [question, [réponses acceptées], indice]
   rf : questions de renfort (QCM) : [question, [choix], index de la bonne réponse, explication] */
window.SALLES = window.SALLES || [];
window.SALLES.push(

/* ───────────── SALLE 1 ───────────── */
{l:'A',t:"C'est quoi un réseau ?",tasks:[
{h:"Pourquoi relier des machines",
c:`<p>Un <b>réseau informatique</b> est un ensemble d'équipements reliés entre eux pour <b>échanger des données</b> et <b>partager des ressources</b> : fichiers, imprimantes, accès Internet, applications, base de données de maintenance…</p>
<p>On distingue deux familles d'équipements :</p>
<ul><li><b>Les hôtes</b> (ou terminaux) : les machines qui produisent ou consomment les données. PC, serveur, téléphone, imprimante réseau, caméra IP, automate.</li>
<li><b>Les équipements intermédiaires</b> : ceux qui transportent les données sans en être la destination finale. Switch, routeur, point d'accès Wi-Fi, pare-feu.</li></ul>
<p>Pour que deux machines se comprennent, il faut trois choses : un <b>support</b> (câble, fibre, ondes radio), une <b>adresse</b> pour savoir à qui on parle, et un <b>protocole</b>. Un protocole est un ensemble de règles communes : format des messages, ordre des échanges, que faire en cas d'erreur. C'est l'équivalent d'une langue commune et des règles de politesse au téléphone (« Allô ? » / « Oui, j'écoute »).</p>
<div class="ex"><b>Exemple concret.</b> Dans une usine, le PC de supervision (hôte) interroge un automate (hôte) à travers deux switchs et un pare-feu (équipements intermédiaires), en utilisant le protocole Modbus TCP.</div>
<div class="key"><b>À retenir.</b> Hôtes = destinations finales. Équipements intermédiaires = transport. Protocole = règles communes.</div>`,
qs:[["Comment appelle-t-on l'ensemble des règles que deux machines doivent respecter pour se comprendre ?",["protocole","unprotocole","leprotocole"],"Pense à une « langue commune »"],
["Comment appelle-t-on une machine finale qui émet ou reçoit les données (PC, serveur, imprimante) ?",["hote","unhote","terminal","unterminal","hotes"],"Ce n'est pas un équipement intermédiaire"]],
rf:[["Un switch est-il un hôte ?",["Oui","Non, c'est un équipement intermédiaire"],1,"Le switch transporte les données mais n'en est jamais la destination finale."],
["Lequel n'est PAS un protocole ?",["HTTP","TCP","RJ45","DNS"],2,"RJ45 est un connecteur physique, pas un ensemble de règles d'échange."],
["Pourquoi deux machines ont-elles besoin d'un protocole commun ?",["Pour aller plus vite","Pour utiliser le même format et les mêmes règles d'échange","Pour consommer moins d'électricité"],1,"Sans règles communes, chacun interprète les messages à sa façon : rien ne marche."],
["Partager une imprimante entre 10 PC est un exemple de :",["Partage de ressources","Routage","Chiffrement"],0,"Le partage de ressources est l'une des raisons d'être d'un réseau."]]},

{h:"Les tailles de réseau",
c:`<p>On classe les réseaux selon la zone qu'ils couvrent :</p>
<table><tr><th>Type</th><th>Étendue</th><th>Exemple</th></tr>
<tr><td><b>PAN</b> (Personal)</td><td>Quelques mètres</td><td>Téléphone + écouteurs Bluetooth</td></tr>
<tr><td><b>LAN</b> (Local)</td><td>Un bâtiment, un site</td><td>Le réseau d'un bureau ou d'une usine</td></tr>
<tr><td><b>MAN</b> (Metropolitan)</td><td>Une ville</td><td>Fibre qui relie les bâtiments d'une université</td></tr>
<tr><td><b>WAN</b> (Wide)</td><td>Régions, pays</td><td>Liaison louée entre un siège et une usine distante</td></tr></table>
<p>Différence importante : un <b>LAN appartient à l'organisation</b> qui l'utilise (elle achète ses switchs, tire ses câbles). Un <b>WAN est presque toujours loué à un opérateur télécom</b> : l'entreprise paie un abonnement pour faire passer ses données sur l'infrastructure de l'opérateur.</p>
<p><b>Internet</b> n'appartient à personne : c'est un <b>réseau de réseaux</b>, des dizaines de milliers de réseaux d'opérateurs, d'entreprises et d'universités interconnectés. Un <b>intranet</b> est un réseau privé d'entreprise qui utilise les mêmes technologies qu'Internet (sites web, messagerie), mais réservé aux employés.</p>
<div class="key"><b>À retenir.</b> LAN = local, à toi. WAN = longue distance, loué. Internet = réseau de réseaux.</div>`,
qs:[["Un siège à Cotonou et une usine à Parakou sont reliés par une liaison louée à un opérateur. Quel type de réseau ?",["wan"],"Longue distance, infrastructure louée"],
["Quel type de réseau relie ton téléphone à tes écouteurs Bluetooth ?",["pan"],"Personal Area Network"],
["Comment appelle-t-on le réseau privé d'une entreprise, réservé aux employés, qui utilise les technologies du web ?",["intranet","unintranet"],"Le contraire d'Internet, en quelque sorte"]],
rf:[["Un réseau qui couvre une ville s'appelle :",["LAN","MAN","WAN","PAN"],1,"MAN = Metropolitan Area Network, à l'échelle d'une ville."],
["Qui possède généralement les liaisons d'un WAN ?",["L'entreprise","Un opérateur télécom","Le fabricant du switch"],1,"L'entreprise loue la liaison WAN à un opérateur."],
["Internet est :",["Un seul réseau appartenant à une société","Un réseau de réseaux interconnectés","Un logiciel"],1,"Internet relie des dizaines de milliers de réseaux indépendants."],
["Le Wi-Fi de ta maison forme :",["Un PAN","Un LAN","Un WAN"],1,"Il couvre ton logement : c'est un réseau local."]]},

{h:"Topologies et architectures",
c:`<p>La <b>topologie</b> décrit la forme du réseau : comment les équipements sont reliés.</p>
<ul><li><b>Étoile</b> : chaque poste a son propre câble vers un équipement central (switch). C'est la topologie de presque tous les LAN actuels. Avantage : un câble coupé n'isole qu'un seul poste. Défaut : si le switch central tombe, tout le monde est coupé. C'est un <b>point unique de défaillance</b>.</li>
<li><b>Bus</b> : tous les postes sur un même câble partagé. Ancien, une coupure arrête tout.</li>
<li><b>Anneau</b> : chaque équipement est relié à ses deux voisins, la boucle se referme. Très utilisé en industrie : si un lien casse, le trafic repart par l'autre côté de l'anneau en quelques millisecondes.</li>
<li><b>Maillage</b> : plusieurs chemins entre les équipements. En maillage complet, chacun est relié à tous les autres : il faut <b>n × (n − 1) / 2</b> liens pour n équipements. Internet est un maillage partiel.</li></ul>
<p>Côté <b>rôles</b> : en <b>client / serveur</b>, le client demande et le serveur répond (ton navigateur et un site web). En <b>pair-à-pair</b> (P2P), chaque machine est à la fois client et serveur (partage de fichiers entre deux PC, BitTorrent).</p>
<div class="ex"><b>Exemple de calcul.</b> Maillage complet de 4 routeurs : 4 × 3 / 2 = 6 liens.</div>`,
qs:[["Dans une topologie en étoile, quel équipement est le point unique de défaillance ?",["switch","leswitch","commutateur","lecommutateur","equipementcentral","lequipementcentral"],"Celui qui est au centre"],
["Combien de liens faut-il pour un maillage complet de 5 équipements ?",["10","dix"],"n × (n − 1) / 2"],
["Dans quel modèle chaque machine est-elle à la fois client et serveur ?",["pairapair","p2p","peertopeer","paire-a-paire","pair"],"Deux lettres et un chiffre"]],
rf:[["Dans une étoile, le câble d'un PC est coupé :",["Tout le réseau tombe","Seul ce PC est coupé","La moitié du réseau tombe"],1,"Chaque poste a son propre câble : seule la branche coupée est touchée."],
["Topologie fréquente en industrie pour résister à une coupure de câble :",["Anneau","Bus","Point à point"],0,"L'anneau offre un second chemin si un lien casse."],
["Nombre de liens d'un maillage complet de 6 équipements :",["12","15","36"],1,"6 × 5 / 2 = 15."],
["Un site web qui t'envoie une page est un exemple de :",["Client / serveur","Pair-à-pair"],0,"Le navigateur (client) demande, le site (serveur) répond."]]}
]},

/* ───────────── SALLE 2 ───────────── */
{l:'A',t:"Les équipements",tasks:[
{h:"Carte réseau et supports",
c:`<p>Chaque appareil se connecte par une <b>carte réseau</b> (NIC). Elle porte une adresse physique gravée par le fabricant : l'<b>adresse MAC</b>.</p>
<p><b>Le cuivre.</b> Le câble Ethernet contient <b>8 fils torsadés par paires, soit 4 paires</b>. La torsade réduit les perturbations. Il existe en version non blindée (U/UTP) ou blindée (F/UTP, S/FTP) pour les environnements perturbés. Il se termine par un connecteur <b>RJ45</b>. Longueur maximale : <b>100 m</b> par lien.</p>
<table><tr><th>Catégorie</th><th>Débit typique</th></tr><tr><td>Cat 5e</td><td>1 Gbit/s sur 100 m</td></tr><tr><td>Cat 6</td><td>1 Gbit/s sur 100 m (10 Gbit/s jusqu'à ~55 m)</td></tr><tr><td>Cat 6A</td><td>10 Gbit/s sur 100 m</td></tr></table>
<p><b>La fibre optique</b> transporte de la lumière. Elle est <b>insensible aux perturbations électromagnétiques</b> (idéale à côté des moteurs, variateurs et câbles de puissance) et ne transporte pas de courant entre bâtiments. Deux familles : la <b>multimode</b> (cœur large, courtes distances, quelques centaines de mètres) et la <b>monomode</b> (cœur très fin, plusieurs kilomètres, voire des dizaines).</p>
<p><b>Le Wi-Fi</b> utilise les ondes radio. La bande <b>2,4 GHz</b> porte plus loin et traverse mieux les murs mais elle est encombrée. La bande <b>5 GHz</b> offre plus de débit avec moins de portée.</p>
<div class="key"><b>À retenir.</b> Cuivre : 100 m max. Fibre monomode : longues distances. Fibre : immunité électromagnétique.</div>`,
qs:[["Quelle catégorie de câble cuivre garantit 10 Gbit/s sur 100 m ?",["cat6a","6a","categorie6a"],"Cat 6 avec une lettre en plus"],
["Quel type de fibre choisir pour relier deux bâtiments distants de 5 km ?",["monomode","fibremonomode","singlemode"],"Celle au cœur très fin"],
["Combien de paires de fils dans un câble Ethernet ?",["4","quatre"],"8 fils au total"]],
rf:[["Pourquoi utiliser la fibre à côté des variateurs de vitesse ?",["Elle est moins chère","Elle est insensible aux perturbations électromagnétiques","Elle est plus facile à sertir"],1,"La lumière ne subit pas les perturbations électromagnétiques des équipements de puissance."],
["Quelle bande Wi-Fi porte le plus loin ?",["2,4 GHz","5 GHz"],0,"Plus la fréquence est basse, mieux l'onde traverse les obstacles."],
["Pour les longues distances, on prend la fibre :",["Multimode","Monomode"],1,"La monomode porte sur des kilomètres."],
["Au-delà de 100 m de câble cuivre Ethernet :",["Rien ne change","Le signal n'est plus garanti, il faut un switch intermédiaire ou de la fibre","Le débit double"],1,"100 m est la limite normalisée d'un lien Ethernet cuivre."]]},

{h:"Hub, switch, routeur",
c:`<p><b>Le hub</b> (couche 1) est un simple répéteur : tout signal reçu sur un port est renvoyé sur <b>tous</b> les autres. Une seule machine peut parler à la fois ; si deux parlent ensemble, c'est une <b>collision</b>. Il a disparu des réseaux modernes.</p>
<p><b>Le switch</b> (couche 2) lit l'adresse MAC de destination de chaque trame et l'envoie <b>uniquement sur le bon port</b>. Il apprend où se trouve chaque machine en lisant la MAC <b>source</b> des trames qu'il reçoit. Quand il ne connaît pas encore la destination, il envoie la trame sur tous les autres ports : c'est l'<b>inondation</b> (flooding). Chaque port d'un switch est son propre domaine de collision, et les échanges sont en full duplex (émission et réception simultanées).</p>
<p><b>Le routeur</b> (couche 3) relie des <b>réseaux différents</b> et choisit le chemin grâce aux adresses IP et à sa table de routage. Il <b>bloque les broadcasts</b> : chaque interface du routeur délimite un <b>domaine de broadcast</b> séparé.</p>
<p>Le <b>switch de niveau 3</b> combine les deux : il commute en couche 2 et route entre VLAN en couche 3. Très courant au cœur des réseaux d'entreprise.</p>
<div class="ex"><b>Exemple.</b> Un switch de 24 ports = 24 domaines de collision, mais un seul domaine de broadcast. Un routeur avec 3 interfaces actives = 3 domaines de broadcast.</div>`,
qs:[["Un routeur a 4 interfaces actives. Combien de domaines de broadcast sépare-t-il ?",["4","quatre"],"Un par interface"],
["Un switch reçoit une trame pour une MAC inconnue et l'envoie sur tous ses autres ports. Comment s'appelle ce comportement ?",["inondation","flooding","linondation"],"Comme de l'eau qui déborde partout"],
["Le switch apprend la position des machines en lisant quelle adresse MAC : source ou destination ?",["source","lasource","macsource","adressesource"],"Celle de l'expéditeur"]],
rf:[["Les broadcasts traversent-ils un routeur ?",["Oui","Non"],1,"Le routeur arrête les broadcasts : c'est sa frontière."],
["Un switch de 24 ports compte combien de domaines de collision ?",["1","24","2"],1,"Chaque port est un domaine de collision séparé."],
["Un hub travaille à la couche :",["1","2","3"],0,"Il répète des signaux électriques, sans rien lire."],
["Un switch de niveau 3 sait :",["Seulement répéter","Commuter et router","Seulement chiffrer"],1,"Il combine les fonctions de switch et de routeur."]]},

{h:"Les autres équipements",
c:`<ul><li><b>Point d'accès Wi-Fi</b> : raccorde les appareils sans fil au réseau filaire. Dans les grandes installations, un <b>contrôleur Wi-Fi</b> gère des dizaines de points d'accès.</li>
<li><b>Pare-feu</b> (firewall) : filtre le trafic selon des règles (adresses, ports, protocoles). C'est la frontière de sécurité entre zones.</li>
<li><b>Modem / ONT</b> : convertit le signal de l'opérateur (ADSL, fibre) en Ethernet.</li>
<li><b>Box Internet</b> : modem + routeur + switch + Wi-Fi + pare-feu dans un seul boîtier.</li>
<li><b>NAS</b> : serveur de stockage de fichiers partagé sur le réseau.</li></ul>
<p><b>Le PoE</b> (Power over Ethernet) fait passer l'alimentation électrique dans le câble réseau. Une caméra IP, un téléphone IP ou un point d'accès n'ont alors besoin que d'un seul câble.</p>
<table><tr><th>Norme</th><th>Puissance max par port (côté switch)</th></tr><tr><td>802.3af (PoE)</td><td>15,4 W</td></tr><tr><td>802.3at (PoE+)</td><td>30 W</td></tr><tr><td>802.3bt (PoE++)</td><td>60 W ou 90 W</td></tr></table>
<div class="ex"><b>Piège classique.</b> Un switch PoE a aussi un budget total : 24 ports × 30 W ne seront pas forcément disponibles en même temps. Vérifie le budget PoE global dans la fiche technique.</div>`,
qs:[["Quelle technologie alimente une caméra IP par son câble réseau ? (sigle)",["poe","poweroverethernet"],"Power over …"],
["Puissance maximale par port en PoE+ (802.3at), en watts ?",["30","30w"],"Le double de 15, à peu près"],
["Quel équipement filtre le trafic selon des règles ?",["parefeu","firewall","leparefeu","unparefeu"],"Fire…"]],
rf:[["Une box Internet combine souvent :",["Routeur, switch, Wi-Fi et pare-feu","Seulement un switch","Seulement un modem"],0,"C'est un équipement tout-en-un."],
["Le PoE 802.3af fournit environ :",["15,4 W","90 W","1 W"],0,"15,4 W côté switch, de quoi alimenter un téléphone IP."],
["Pour stocker des fichiers partagés en réseau, on utilise :",["Un NAS","Un hub","Un modem"],0,"NAS = Network Attached Storage."],
["Le budget PoE d'un switch désigne :",["La puissance totale qu'il peut fournir à tous ses ports","Le prix du switch","Le nombre de ports"],0,"La somme des puissances par port ne doit pas dépasser ce budget."]]}
]},

/* ───────────── SALLE 3 ───────────── */
{l:'A',t:"Le modèle OSI",lab:'osi',tasks:[
{h:"7 couches, 7 rôles",
c:`<p>Le <b>modèle OSI</b> découpe une communication en 7 couches. Chaque couche rend un service à celle du dessus et utilise celle du dessous. Ce découpage permet à des fabricants différents de faire des équipements compatibles, et il donne à tous les techniciens un <b>vocabulaire commun</b>.</p>
<p>Analogie : envoyer un colis. Tu écris la lettre (application), tu la traduis si besoin (présentation), tu conviens d'un échange avec le destinataire (session), le transporteur garantit la livraison (transport), il calcule l'itinéraire entre les villes (réseau), puis le livreur passe d'un dépôt au suivant (liaison) sur la route (physique).</p>
<table><tr><th>N°</th><th>Couche</th><th>Rôle</th><th>Exemples</th></tr>
<tr><td>7</td><td>Application</td><td>Services utilisés par les logiciels</td><td>HTTP, DNS, SMTP, SSH</td></tr>
<tr><td>6</td><td>Présentation</td><td>Format, encodage, compression, chiffrement</td><td>UTF-8, JPEG, TLS</td></tr>
<tr><td>5</td><td>Session</td><td>Ouvrir, maintenir, fermer un dialogue</td><td>Reprise d'une session</td></tr>
<tr><td>4</td><td>Transport</td><td>Livraison de bout en bout, ports, fiabilité</td><td>TCP, UDP</td></tr>
<tr><td>3</td><td>Réseau</td><td>Adressage logique et choix du chemin</td><td>IP, ICMP, routeurs</td></tr>
<tr><td>2</td><td>Liaison de données</td><td>Transfert entre voisins directs, détection d'erreurs</td><td>Ethernet, MAC, switchs</td></tr>
<tr><td>1</td><td>Physique</td><td>Transmission des bits sur le support</td><td>Câbles, fibre, hubs, signaux</td></tr></table>
<p>Moyen mnémotechnique de 1 à 7 : <b>P</b>our <b>L</b>e <b>R</b>éseau, <b>T</b>out <b>S</b>e <b>P</b>asse <b>A</b>utomatiquement.</p>`,
qs:[["Quelle couche gère l'encodage, la compression et le chiffrement des données ? (nom)",["presentation","lapresentation","couchepresentation"],"Couche 6"],
["Quelle couche choisit le chemin à travers plusieurs réseaux ? (nom)",["reseau","lareseau","couchereseau"],"Celle des routeurs"],
["À quelle couche (numéro) travaille un hub ?",["1"],"Il ne fait que répéter des signaux"],
["À quelle couche (numéro) se trouve le protocole DNS ?",["7"],"Il est utilisé directement par les logiciels"]],
rf:[["Dans le moyen mnémotechnique, le S correspond à :",["Sécurité","Session","Switch"],1,"Physique, Liaison, Réseau, Transport, Session, Présentation, Application."],
["HTTP et DNS se trouvent à la couche :",["7","4","2"],0,"Ce sont des protocoles applicatifs."],
["Les adresses MAC appartiennent à la couche :",["1","2","3"],1,"Couche liaison de données."],
["La fiabilité de bout en bout est assurée par la couche :",["Transport","Physique","Présentation"],0,"TCP, couche 4, vérifie et retransmet."]]},

{h:"Utiliser OSI pour dépanner",
c:`<p>Chaque couche ne dialogue qu'avec la <b>même couche</b> de l'autre machine. Le TCP de ton PC parle au TCP du serveur, l'IP parle à l'IP, etc.</p>
<p>Le vrai intérêt d'OSI au quotidien, c'est le <b>dépannage</b>. On localise une panne en remontant les couches depuis le bas (méthode <b>bottom-up</b>) :</p>
<table><tr><th>Symptôme</th><th>Couche</th></tr>
<tr><td>Voyant du port éteint, câble mal serti, fibre sale</td><td>1 Physique</td></tr>
<tr><td>Mauvais VLAN, boucle de switch, port désactivé</td><td>2 Liaison</td></tr>
<tr><td>Mauvaise IP, mauvais masque, mauvaise passerelle, deux PC avec la même IP</td><td>3 Réseau</td></tr>
<tr><td>Port bloqué par un pare-feu, service qui n'écoute pas</td><td>4 Transport</td></tr>
<tr><td>Certificat expiré, mauvais encodage des caractères</td><td>6 Présentation</td></tr>
<tr><td>Erreur 404, application plantée, mauvais identifiants</td><td>7 Application</td></tr></table>
<div class="key"><b>À retenir.</b> Toujours vérifier le physique avant d'accuser l'application : une bonne partie des pannes sont des câbles ou des connecteurs.</div>`,
qs:[["Un PC a une mauvaise passerelle par défaut. La panne est à quelle couche (numéro) ?",["3"],"Configuration IP"],
["Le voyant du port est éteint. Couche (numéro) ?",["1"],"Rien ne passe électriquement"],
["Un pare-feu bloque le port 443. Couche (numéro) ?",["4"],"Les ports appartiennent à quelle couche ?"]],
rf:[["La méthode bottom-up commence par la couche :",["Application","Physique"],1,"On part du bas : câble, voyants, alimentation."],
["Un câble RJ45 mal serti est un problème de couche :",["1","3","7"],0,"C'est un défaut physique."],
["Une erreur 404 sur un site web est un problème de couche :",["7","2","1"],0,"Le réseau fonctionne, c'est l'application qui ne trouve pas la page."],
["Deux PC ont la même adresse IP. Couche :",["3","1","6"],0,"Conflit d'adressage logique, couche réseau."]]}
]},

/* ───────────── SALLE 4 ───────────── */
{l:'B',t:"TCP/IP et encapsulation",tasks:[
{h:"Le modèle TCP/IP",
c:`<p>OSI sert à expliquer. Le modèle réellement utilisé par Internet est le <b>modèle TCP/IP</b>, né des travaux sur ARPANET dans les années 1970. Il compte <b>4 couches</b> :</p>
<table><tr><th>TCP/IP</th><th>Équivalent OSI</th><th>Protocoles</th></tr>
<tr><td>Application</td><td>5, 6, 7</td><td>HTTP, DNS, DHCP, SSH, SMTP, Modbus TCP</td></tr>
<tr><td>Transport</td><td>4</td><td>TCP, UDP</td></tr>
<tr><td>Internet</td><td>3</td><td>IP, ICMP, ARP*</td></tr>
<tr><td>Accès réseau</td><td>1, 2</td><td>Ethernet, Wi-Fi</td></tr></table>
<p class="small">* ARP est souvent placé entre les couches 2 et 3, car il fait le lien entre adresses IP et MAC.</p>
<p>Certains livres présentent un modèle TCP/IP en 5 couches, en séparant physique et liaison. L'idée reste la même.</p>`,
qs:[["Quelle couche TCP/IP correspond aux couches 5, 6 et 7 d'OSI ?",["application","coucheapplication","lapplication"],"La plus haute"],
["Dans quelle couche TCP/IP se trouve le protocole IP ?",["internet","coucheinternet"],"Elle porte le nom du réseau des réseaux"]],
rf:[["La couche Accès réseau correspond aux couches OSI :",["1 et 2","3","5 à 7"],0,"Physique et liaison de données."],
["ICMP (utilisé par ping) appartient à la couche :",["Internet","Application","Accès réseau"],0,"ICMP accompagne IP à la couche Internet."],
["Le modèle réellement utilisé par Internet est :",["OSI","TCP/IP"],1,"OSI reste un modèle de référence pédagogique."],
["UDP se trouve dans la couche :",["Transport","Internet"],0,"Comme TCP."]]},

{h:"L'encapsulation pas à pas",
c:`<p>Quand tu ouvres une page web, voici ce qui se passe dans ton PC :</p>
<ol><li><b>Application</b> : le navigateur prépare la requête HTTP. Ce sont les <b>données</b>.</li>
<li><b>Transport</b> : TCP ajoute un en-tête avec le <b>port source</b> (ex. 50123) et le <b>port destination</b> (443). Le bloc devient un <b>segment</b>.</li>
<li><b>Internet</b> : IP ajoute un en-tête avec l'<b>IP source</b>, l'<b>IP destination</b> et le TTL. Le bloc devient un <b>paquet</b>.</li>
<li><b>Accès réseau</b> : Ethernet ajoute un en-tête avec la <b>MAC source</b> et la <b>MAC destination</b>, plus une fin de trame, le <b>FCS</b> (un code de contrôle CRC qui détecte les erreurs). Le bloc devient une <b>trame</b>.</li>
<li><b>Physique</b> : la trame part sous forme de <b>bits</b> (signaux électriques, lumineux ou radio).</li></ol>
<p>À l'arrivée, chaque couche retire son en-tête : c'est la <b>désencapsulation</b>.</p>
<p>Point capital : si le serveur est sur un autre réseau, la <b>MAC de destination</b> de ta trame est celle de ta <b>passerelle</b> (ton routeur), pas celle du serveur. L'<b>IP</b> de destination, elle, reste celle du serveur de bout en bout. À chaque routeur traversé, l'en-tête Ethernet est refait avec de nouvelles MAC.</p>
<p>Une trame Ethernet standard transporte au maximum <b>1500 octets</b> de données : c'est le <b>MTU</b>.</p>`,
qs:[["Comment s'appelle le bloc de données à la couche transport avec TCP ?",["segment","unsegment","lesegment"],"Pas paquet, pas trame"],
["Quel champ en fin de trame Ethernet permet de détecter les erreurs ? (sigle)",["fcs","crc"],"Frame Check Sequence"],
["Quelle est la taille standard du MTU Ethernet, en octets ?",["1500"],"Un nombre rond, entre 1000 et 2000"],
["Ton PC contacte un serveur sur Internet. La MAC de destination de la trame est celle de quel équipement ?",["passerelle","lapasserelle","routeur","lerouteur","passerelleparDefaut".toLowerCase(),"gateway","box","labox"],"Le premier saut"]],
rf:[["Ordre correct de l'encapsulation :",["Données → Segment → Paquet → Trame → Bits","Bits → Trame → Paquet → Segment","Paquet → Segment → Trame → Bits"],0,"On descend les couches en ajoutant des en-têtes."],
["L'en-tête IP contient :",["Les ports","Les adresses IP source et destination","Les adresses MAC"],1,"Les ports sont dans TCP/UDP, les MAC dans Ethernet."],
["L'en-tête TCP contient :",["Les ports source et destination","Les adresses MAC"],0,"Les ports identifient les applications."],
["En traversant les routeurs, qu'est-ce qui change ?",["L'IP de destination","Les adresses MAC de la trame","Le port de destination"],1,"Chaque routeur refait l'en-tête Ethernet ; l'IP de destination reste la même."]]}
]},

/* ───────────── SALLE 5 ───────────── */
{l:'B',t:"Adresses IPv4 et binaire",lab:'bin',tasks:[
{h:"Le binaire sans douleur",
c:`<p>Les machines ne manipulent que des 0 et des 1. Un <b>octet</b> = 8 bits, et chaque position a un poids :</p>
<table><tr><td>128</td><td>64</td><td>32</td><td>16</td><td>8</td><td>4</td><td>2</td><td>1</td></tr></table>
<p><b>Binaire → décimal</b> : on additionne les poids des bits à 1. <code>10101100</code> = 128 + 32 + 8 + 4 = <b>172</b>.</p>
<p><b>Décimal → binaire</b> : on soustrait les poids de gauche à droite. Pour 200 : 200 − 128 = 72 (bit à 1), 72 < 64 ? non, 72 − 64 = 8 (bit à 1), 32 non (0), 16 non (0), 8 − 8 = 0 (1), puis 0, 0, 0. Résultat : <code>11001000</code>.</p>
<p>Un octet va de <code>00000000</code> = 0 à <code>11111111</code> = 255, soit <b>256 valeurs</b>.</p>
<div class="key"><b>À connaître par cœur</b> (ils reviennent dans les masques) : 128, 192, 224, 240, 248, 252, 254, 255 = 1, 2, 3, 4, 5, 6, 7, 8 bits à 1 en partant de la gauche.</div>`,
qs:[["Écris 172 en binaire sur 8 bits.",["10101100"],"128 + 32 + 8 + 4"],
["Que vaut 10101010 en décimal ?",["170"],"128 + 32 + 8 + 2"],
["Que vaut 11111000 en décimal ?",["248"],"5 bits à 1 en partant de la gauche"]],
rf:[["Poids du bit le plus à gauche d'un octet :",["1","128","256"],1,"Le bit de poids fort vaut 128."],
["11110000 vaut :",["240","224","192"],0,"128 + 64 + 32 + 16 = 240."],
["64 en binaire s'écrit :",["01000000","00100000","10000000"],0,"Seul le bit de poids 64 est à 1."],
["Combien de valeurs différentes sur 8 bits ?",["255","256","128"],1,"De 0 à 255 inclus : 256 valeurs."]]},

{h:"Les adresses IPv4",
c:`<p>Une adresse <b>IPv4</b> fait <b>32 bits</b>, écrits en 4 octets décimaux séparés par des points : <code>192.168.1.25</code>. Elle contient une partie <b>réseau</b> et une partie <b>hôte</b> (le masque dit où est la frontière, salle suivante).</p>
<p><b>Les classes historiques</b> (on ne les utilise plus pour découper, mais le vocabulaire reste) :</p>
<table><tr><th>Classe</th><th>1er octet</th><th>Masque par défaut</th></tr><tr><td>A</td><td>1 à 126</td><td>/8</td></tr><tr><td>B</td><td>128 à 191</td><td>/16</td></tr><tr><td>C</td><td>192 à 223</td><td>/24</td></tr><tr><td>D (multicast)</td><td>224 à 239</td><td>—</td></tr><tr><td>E (réservé)</td><td>240 à 255</td><td>—</td></tr></table>
<p><b>Les plages privées</b> (RFC 1918), non routées sur Internet :</p>
<ul><li><code>10.0.0.0/8</code> : de 10.0.0.0 à 10.255.255.255</li><li><code>172.16.0.0/12</code> : de 172.16.0.0 à <b>172.31.255.255</b> seulement</li><li><code>192.168.0.0/16</code> : de 192.168.0.0 à 192.168.255.255</li></ul>
<p><b>Adresses spéciales</b> : <code>127.0.0.0/8</code> loopback (127.0.0.1 = la machine elle-même) ; <code>169.254.0.0/16</code> APIPA, adresse que Windows s'attribue quand aucun serveur DHCP ne répond ; <code>0.0.0.0</code> « aucune adresse / toutes les adresses » ; <code>255.255.255.255</code> broadcast limité.</p>
<div class="ex"><b>Piège classique.</b> 172.32.0.5 n'est PAS privée : la plage 172.16/12 s'arrête à 172.31.</div>`,
qs:[["Quelle est la plage privée qui commence par 172 (notation CIDR) ?",["172.16.0.0/12"],"/12, pas /16"],
["À quelle classe historique appartient 150.20.3.4 ?",["b","classeb"],"Premier octet entre 128 et 191"],
["172.32.0.5 est-elle publique ou privée ?",["publique","unepublique","adressepublique"],"Lis bien le piège classique"],
["Par quel nombre commence la plage multicast (1er octet) ?",["224"],"Classe D"]],
rf:[["10.255.0.1 est :",["Privée","Publique"],0,"Toute la plage 10.0.0.0/8 est privée."],
["172.15.0.1 est :",["Privée","Publique"],1,"La plage privée commence à 172.16."],
["127.0.0.1 désigne :",["La passerelle","La machine elle-même","Le serveur DNS"],1,"C'est l'adresse de loopback, « localhost »."],
["Une adresse 169.254.x.x apparaît quand :",["Le DHCP ne répond pas","Le Wi-Fi est trop rapide","IPv6 est activé"],0,"Windows s'attribue alors une adresse APIPA."],
["192.168.300.1 est :",["Une adresse privée","Une adresse invalide","Une adresse publique"],1,"Un octet ne peut pas dépasser 255."]]},

{h:"IPv6 en bref",
c:`<p>IPv4 n'offre qu'environ 4,3 milliards d'adresses, épuisées depuis longtemps. <b>IPv6</b> utilise <b>128 bits</b>, écrits en <b>8 groupes de 4 chiffres hexadécimaux</b> séparés par « : ».</p>
<p><code>2001:0db8:0000:0000:0000:0000:0000:0001</code> se simplifie en deux règles :</p>
<ol><li>On supprime les zéros en tête de chaque groupe : <code>0db8</code> → <code>db8</code>.</li><li>On remplace <b>une seule</b> suite de groupes à zéro par <code>::</code>.</li></ol>
<p>Résultat : <code>2001:db8::1</code>.</p>
<table><tr><th>Type</th><th>Préfixe</th></tr><tr><td>Global unicast (routable sur Internet)</td><td>2000::/3</td></tr><tr><td>Link-local (valable sur le lien local seulement)</td><td>fe80::/10</td></tr><tr><td>Loopback</td><td>::1</td></tr></table>
<p>IPv6 n'a <b>pas de broadcast</b> : il utilise le multicast. Un sous-réseau IPv6 standard est un <b>/64</b>, et une machine peut se configurer seule (SLAAC).</p>`,
qs:[["Simplifie 2001:0db8:0000:0000:0000:0000:0000:0001",["2001:db8::1"],"Deux règles : zéros en tête, puis ::"],
["Quel est le préfixe des adresses link-local IPv6 ?",["fe80::/10","fe80::","fe80"],"Commence par fe"],
["Quelle est l'adresse loopback IPv6 ?",["::1"],"Deux deux-points et un chiffre"]],
rf:[["Une adresse IPv6 compte combien de groupes ?",["4","8","16"],1,"8 groupes de 16 bits = 128 bits."],
["Le :: peut apparaître :",["Une seule fois par adresse","Autant de fois qu'on veut"],0,"Sinon on ne saurait plus combien de zéros il remplace."],
["IPv6 utilise-t-il le broadcast ?",["Oui","Non, il utilise le multicast"],1,"Le broadcast a été supprimé en IPv6."],
["Taille standard d'un sous-réseau IPv6 :",["/24","/64","/128"],1,"Le /64 est la norme pour un LAN."]]}
]},

/* ───────────── SALLE 6 ───────────── */
{l:'B',t:"Masques et sous-réseaux",lab:'subnet',tasks:[
{h:"Le masque et l'adresse réseau",
c:`<p>Le <b>masque</b> indique quels bits de l'adresse désignent le <b>réseau</b> (bits à 1) et lesquels désignent l'<b>hôte</b> (bits à 0). <code>255.255.255.0</code> = 24 bits à 1, noté <b>/24</b> (notation CIDR).</p>
<p>Pour trouver l'<b>adresse réseau</b>, on fait un <b>ET logique</b> entre l'adresse et le masque (1 ET 1 = 1, sinon 0). En pratique, on utilise la méthode du <b>nombre magique</b> :</p>
<ol><li>Repère l'octet du masque qui n'est ni 255 ni 0 (l'octet « intéressant »).</li><li>Nombre magique = 256 − cette valeur. C'est la taille de chaque bloc.</li><li>Les réseaux commencent aux multiples du nombre magique.</li></ol>
<div class="ex"><b>Exemple complet : 192.168.10.77/26.</b><br>/26 = 255.255.255.<b>192</b>. Nombre magique = 256 − 192 = <b>64</b>. Blocs : .0, .64, .128, .192. 77 tombe dans le bloc qui commence à 64.<br>→ Réseau : <b>192.168.10.64</b> · Broadcast : <b>192.168.10.127</b> (bloc suivant − 1) · Hôtes : <b>.65 à .126</b>, soit 62.</div>
<table><tr><th>CIDR</th><th>Dernier octet du masque</th><th>Nombre magique</th></tr><tr><td>/25</td><td>128</td><td>128</td></tr><tr><td>/26</td><td>192</td><td>64</td></tr><tr><td>/27</td><td>224</td><td>32</td></tr><tr><td>/28</td><td>240</td><td>16</td></tr><tr><td>/29</td><td>248</td><td>8</td></tr><tr><td>/30</td><td>252</td><td>4</td></tr></table>`,
qs:[["Masque /27 en notation décimale ?",["255.255.255.224"],"3 bits à 1 dans le dernier octet"],
["Quel est le nombre magique (taille de bloc) d'un /27 ?",["32"],"256 − 224"],
["Adresse réseau de 192.168.5.100/27 ?",["192.168.5.96"],"Multiples de 32 : 0, 32, 64, 96, 128…"],
["Adresse de broadcast de 192.168.5.100/27 ?",["192.168.5.127"],"Bloc suivant moins 1"]],
rf:[["/25 correspond au masque :",["255.255.255.128","255.255.255.192"],0,"Un seul bit à 1 dans le dernier octet : 128."],
["Le nombre magique d'un /28 est :",["16","8","32"],0,"256 − 240 = 16."],
["L'adresse réseau a tous ses bits hôte à :",["0","1"],0,"Le broadcast, lui, a tous ses bits hôte à 1."],
["Réseau de 10.0.0.70/26 :",["10.0.0.64","10.0.0.0","10.0.0.70"],0,"Blocs de 64 : 70 est dans le bloc 64–127."]]},

{h:"Compter et découper",
c:`<p><b>Nombre d'hôtes utilisables</b> = 2<sup>(bits hôte)</sup> − 2, avec bits hôte = 32 − préfixe. On retire l'adresse réseau et le broadcast.</p>
<p><b>Découper un réseau</b> : on « emprunte » des bits à la partie hôte. Emprunter n bits crée <b>2<sup>n</sup> sous-réseaux</b>. Pour découper 192.168.1.0/24 en 4 : 2² = 4, donc 2 bits empruntés → <b>/26</b> (blocs de 64).</p>
<p><b>Choisir un préfixe selon un besoin</b> : pour 50 hôtes, il faut 2<sup>h</sup> − 2 ≥ 50 → h = 6 (62 hôtes) → préfixe 32 − 6 = <b>/26</b>.</p>
<p><b>Quand l'octet intéressant est le 3e</b> : 172.16.4.0/22. Masque 255.255.<b>252</b>.0, nombre magique 4 sur le 3e octet. Le réseau va de 172.16.4.0 à <b>172.16.7.255</b>, avec 2<sup>10</sup> − 2 = <b>1022</b> hôtes.</p>
<div class="key"><b>À retenir.</b> /30 = 2 hôtes (liaison entre deux routeurs). /24 = 254. /22 = 1022. /16 = 65 534.</div>`,
qs:[["Combien d'hôtes utilisables dans un /22 ?",["1022"],"2¹⁰ − 2"],
["Quel est le plus grand préfixe (le plus petit réseau) qui permet 100 hôtes ? (ex. /24)",["/25","25"],"2⁷ − 2 = 126"],
["Tu découpes 10.0.0.0/24 en 8 sous-réseaux égaux. Quel préfixe ?",["/27","27"],"2³ = 8 : on emprunte 3 bits"],
["Adresse de broadcast de 172.16.4.0/22 ?",["172.16.7.255"],"Nombre magique 4 sur le 3e octet"]],
rf:[["Emprunter 3 bits donne combien de sous-réseaux ?",["3","6","8"],2,"2³ = 8."],
["Pour 30 hôtes, le plus petit réseau possible est un :",["/27","/26","/28"],0,"/27 = 2⁵ − 2 = 30 hôtes."],
["Un /29 offre combien d'hôtes utilisables ?",["6","8","14"],0,"2³ − 2 = 6."],
["Un /23 a un nombre magique sur le 3e octet de :",["2","4","8"],0,"/23 = 255.255.254.0, 256 − 254 = 2."]]}
]}
);
