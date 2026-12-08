/* Réseau 101 — contenu des salles 7 à 12 (même format que salles-a.js) */
window.SALLES = window.SALLES || [];
window.SALLES.push(

/* ───────────── SALLE 7 ───────────── */
{l:'C',t:"Ethernet, MAC et ARP",tasks:[
{h:"La trame Ethernet et l'adresse MAC",
c:`<p>Sur un LAN, les données voyagent dans des <b>trames Ethernet</b>. Leur structure :</p>
<table><tr><th>Champ</th><th>Taille</th><th>Rôle</th></tr>
<tr><td>Préambule</td><td>8 octets</td><td>Synchronise les cartes réseau</td></tr>
<tr><td>MAC destination</td><td>6 octets</td><td>À qui est destinée la trame (vient en premier)</td></tr>
<tr><td>MAC source</td><td>6 octets</td><td>Qui l'envoie</td></tr>
<tr><td>EtherType</td><td>2 octets</td><td>Ce que contient la trame : <code>0x0800</code> IPv4, <code>0x0806</code> ARP, <code>0x86DD</code> IPv6</td></tr>
<tr><td>Données</td><td>46 à 1500 octets</td><td>Le paquet IP</td></tr>
<tr><td>FCS</td><td>4 octets</td><td>Contrôle d'erreur (CRC)</td></tr></table>
<p>L'<b>adresse MAC</b> fait <b>48 bits</b>, écrits en 12 chiffres hexadécimaux : <code>3C:52:82:4A:1F:07</code>. Les <b>24 premiers bits</b> forment l'<b>OUI</b>, qui identifie le fabricant ; les 24 suivants sont un numéro de série.</p>
<p>Trois types de destination : <b>unicast</b> (une seule carte), <b>multicast</b> (un groupe), <b>broadcast</b> <code>FF:FF:FF:FF:FF:FF</code> (tout le LAN).</p>
<div class="ex"><b>Bon à savoir.</b> Une MAC peut être modifiée par logiciel. Les téléphones récents utilisent même une MAC aléatoire par réseau Wi-Fi pour protéger la vie privée. Une MAC ne prouve donc pas l'identité d'un appareil.</div>`,
qs:[["Quelle valeur d'EtherType indique un paquet IPv4 ?",["0x0800","0800","800"],"0x0…"],
["Combien de bits forment l'OUI (identifiant fabricant) d'une MAC ?",["24"],"La moitié de 48"],
["Écris l'adresse MAC de broadcast.",["ff:ff:ff:ff:ff:ff","ffffffffffff"],"Que des F"]],
rf:[["L'OUI identifie :",["Le fabricant","Le pays","Le VLAN"],0,"Les 3 premiers octets sont attribués à chaque fabricant."],
["Une adresse MAC s'écrit en :",["Décimal","Hexadécimal","Binaire pointé"],1,"12 chiffres hexadécimaux."],
["Dans la trame, la MAC de destination arrive :",["Avant la MAC source","Après la MAC source"],0,"Le switch peut ainsi décider très vite où envoyer la trame."],
["EtherType 0x0806 désigne :",["ARP","IPv6"],0,"0x86DD désigne IPv6."]]},

{h:"La table MAC du switch",
c:`<p>Le switch tient une <b>table MAC</b> (ou table CAM) qui associe chaque adresse MAC à un port. Son fonctionnement :</p>
<ol><li><b>Apprentissage</b> : à chaque trame reçue, il note « telle MAC source est derrière tel port ».</li>
<li><b>Transfert</b> : si la MAC de destination est connue, la trame part uniquement sur le port associé.</li>
<li><b>Inondation</b> : si la destination est inconnue, ou si c'est un broadcast, la trame part sur tous les ports sauf celui d'arrivée.</li>
<li><b>Vieillissement</b> : une entrée inutilisée est effacée après un délai, souvent <b>300 secondes</b> par défaut.</li></ol>
<p><b>Attaque MAC flooding</b> : un attaquant envoie des milliers de trames avec des MAC sources inventées pour remplir la table. Le switch, saturé, inonde alors tout le trafic, que l'attaquant peut écouter. La parade : le <b>port security</b>, qui limite le nombre de MAC autorisées par port et peut désactiver le port en cas d'abus.</p>`,
qs:[["Durée de vieillissement par défaut d'une entrée de table MAC sur beaucoup de switchs (en secondes) ?",["300","300s"],"5 minutes"],
["Fonction de switch qui limite le nombre d'adresses MAC par port ?",["portsecurity","port-security","securitedeport"],"Port …"]],
rf:[["Un switch reçoit une trame broadcast. Il l'envoie :",["Sur tous les ports sauf celui d'arrivée","Nulle part","Seulement au routeur"],0,"Le broadcast concerne tout le LAN."],
["Une attaque MAC flooding vise à :",["Remplir la table MAC pour que le switch inonde tout","Couper le courant du switch"],0,"Le switch se comporte alors comme un hub."],
["Le switch apprend les MAC à partir de l'adresse :",["Source","Destination"],0,"Il note qui parle depuis quel port."],
["Destination connue : le switch envoie la trame :",["Sur le seul port associé","Sur tous les ports"],0,"C'est tout l'intérêt du switch."]]},

{h:"ARP, le traducteur IP → MAC",
c:`<p>Ton PC connaît l'IP de destination, mais pour fabriquer la trame il lui faut une MAC. C'est le rôle d'<b>ARP</b> :</p>
<ol><li>Le PC envoie une <b>requête ARP en broadcast</b> : « Qui a 192.168.1.1 ? Réponds à 192.168.1.25. »</li>
<li>Seule la machine concernée répond, en <b>unicast</b> : « 192.168.1.1, c'est moi, ma MAC est 00:1a:2b:3c:4d:5e. »</li>
<li>Le PC garde la réponse dans son <b>cache ARP</b> (commande <code>arp -a</code>) pour ne pas redemander à chaque trame.</li></ol>
<p>Si la destination est sur un <b>autre réseau</b>, le PC ne demande pas la MAC du serveur lointain (inaccessible directement) : il demande celle de sa <b>passerelle</b>.</p>
<p><b>Faiblesse</b> : ARP accepte toutes les réponses sans vérification, même non sollicitées. Un attaquant peut annoncer « la passerelle, c'est moi » : tout le trafic passe par lui. C'est l'<b>ARP spoofing</b> (empoisonnement ARP), base d'une attaque de l'<b>homme du milieu</b>. Les défenses : la <b>DAI</b> (Dynamic ARP Inspection) sur les switchs, qui vérifie les réponses ARP, et des entrées ARP statiques pour les équipements critiques.</p>`,
qs:[["La requête ARP est-elle envoyée en unicast ou en broadcast ?",["broadcast","enbroadcast"],"On ne sait pas encore à qui parler"],
["Ton PC veut joindre 8.8.8.8. Il fait une requête ARP pour l'adresse de 8.8.8.8 ou pour celle de sa passerelle ?",["passerelle","lapasserelle","celledelapasserelle","gateway","routeur"],"8.8.8.8 n'est pas sur ton LAN"],
["Sigle de la fonction de switch qui vérifie les réponses ARP ?",["dai","dynamicarpinspection"],"Dynamic ARP Inspection"]],
rf:[["La réponse ARP est envoyée en :",["Unicast","Broadcast"],0,"On connaît maintenant le demandeur, on lui répond directement."],
["L'ARP spoofing permet :",["Une attaque de l'homme du milieu","D'accélérer le réseau"],0,"Le trafic passe par la machine de l'attaquant."],
["Commande pour voir le cache ARP :",["arp -a","ipconfig /arp","ping -arp"],0,"Elle fonctionne sous Windows et Linux."],
["ARP fait le lien entre :",["IP et MAC","Nom et IP","Port et service"],0,"Nom → IP, c'est le rôle du DNS."]]}
]},

/* ───────────── SALLE 8 ───────────── */
{l:'C',t:"Routage et NAT",tasks:[
{h:"Local ou distant ? La passerelle",
c:`<p>Avant chaque envoi, ton PC se pose une question : <b>la destination est-elle sur mon réseau ?</b> Il applique son masque à sa propre IP et à l'IP de destination. Si les deux adresses réseau sont identiques, il envoie directement ; sinon il envoie à sa <b>passerelle par défaut</b>.</p>
<div class="ex"><b>Exemple.</b> PC 192.168.1.25/24.<br>→ vers 192.168.1.40 : même réseau 192.168.1.0, envoi direct.<br>→ vers 192.168.2.10 : réseau 192.168.2.0, différent, envoi à la passerelle.</div>
<p>Le routeur consulte sa <b>table de routage</b>, qui contient trois sortes de routes :</p>
<ul><li><b>Connectées</b> : les réseaux de ses propres interfaces, ajoutés automatiquement.</li>
<li><b>Statiques</b> : saisies à la main par l'administrateur.</li>
<li><b>Dynamiques</b> : apprises auprès des autres routeurs par un protocole de routage.</li></ul>
<p>Si plusieurs routes correspondent, le routeur prend la plus précise : c'est la règle du <b>plus long préfixe</b>. La <b>route par défaut</b> <code>0.0.0.0/0</code> correspond à tout et sert quand rien de plus précis n'existe.</p>
<p>À chaque routeur, le <b>TTL</b> du paquet baisse de 1. À 0, le paquet est détruit et un message ICMP « Time Exceeded » est renvoyé à l'expéditeur. C'est ce qui évite qu'un paquet tourne en boucle à l'infini, et c'est ce que <code>tracert</code> exploite.</p>`,
qs:[["Le PC 192.168.1.25/24 veut joindre 192.168.2.10. Il envoie directement ou à la passerelle ?",["passerelle","alapasserelle","lapasserelle","gateway"],"Compare les adresses réseau"],
["Un routeur connaît 10.0.0.0/8 et 10.1.0.0/16. Quelle route utilise-t-il pour 10.1.2.3 ? (notation CIDR)",["10.1.0.0/16"],"Le plus long préfixe gagne"],
["Que renvoie un routeur quand le TTL d'un paquet atteint 0 ? (protocole)",["icmp","timeexceeded","icmptimeexceeded"],"Le protocole de ping"]],
rf:[["Entre plusieurs routes possibles, le routeur choisit :",["Le plus long préfixe","La plus petite adresse","La première saisie"],0,"La route la plus précise l'emporte."],
["Une route statique est :",["Saisie à la main","Apprise par un protocole"],0,"Elle ne s'adapte pas toute seule aux pannes."],
["Le PC 10.0.5.3/16 veut joindre 10.0.200.8 :",["Envoi direct","Envoi à la passerelle"],0,"Avec /16, les deux sont dans 10.0.0.0."],
["Une route « directement connectée » est :",["Le réseau d'une interface du routeur","La route vers Internet"],0,"Elle est créée dès qu'on configure une IP sur une interface."]]},

{h:"Le routage dynamique",
c:`<p>Dans un grand réseau, saisir toutes les routes à la main est impossible. Les routeurs échangent leurs routes grâce à des <b>protocoles de routage</b> :</p>
<table><tr><th>Protocole</th><th>Principe</th><th>Usage</th></tr>
<tr><td><b>RIP</b></td><td>Compte les sauts (routeurs traversés). Maximum <b>15</b> ; 16 = injoignable.</td><td>Petits réseaux, ancien</td></tr>
<tr><td><b>OSPF</b></td><td>État de liens : chaque routeur connaît toute la carte et calcule le chemin au plus faible <b>coût</b> (lié à la bande passante).</td><td>Réseaux d'entreprise</td></tr>
<tr><td><b>BGP</b></td><td>Échange de routes entre <b>systèmes autonomes</b> (AS : le réseau d'un opérateur ou d'une grande organisation).</td><td>Internet, entre opérateurs</td></tr></table>
<div class="key"><b>À retenir.</b> RIP = sauts. OSPF = coût. BGP = Internet.</div>`,
qs:[["Quel protocole de routage relie les opérateurs entre eux sur Internet ?",["bgp"],"3 lettres, Border…"],
["Nombre maximum de sauts pour RIP ?",["15","quinze"],"16 veut dire injoignable"],
["Quel protocole à état de liens est très utilisé en entreprise ?",["ospf"],"Open Shortest Path First"]],
rf:[["RIP choisit un chemin selon :",["Le nombre de sauts","La bande passante"],0,"Il ignore la vitesse des liens."],
["OSPF choisit un chemin selon :",["Un coût lié à la bande passante","Le hasard"],0,"Un lien rapide a un coût faible."],
["AS signifie :",["Système autonome","Adresse secondaire"],0,"Un ensemble de réseaux sous une même administration."],
["BGP est utilisé surtout :",["Entre opérateurs Internet","Dans un petit LAN domestique"],0,"C'est le protocole qui tient Internet ensemble."]]},

{h:"Le NAT",
c:`<p>Les adresses privées ne sont pas routées sur Internet. Le <b>NAT</b> (traduction d'adresses), réalisé par la box ou le pare-feu, remplace l'IP privée par une IP publique à la sortie et fait l'inverse au retour.</p>
<ul><li><b>NAT statique</b> : une IP privée ↔ une IP publique, en permanence. Sert à publier un serveur.</li>
<li><b>NAT dynamique</b> : un groupe d'IP publiques attribuées à la demande.</li>
<li><b>PAT</b> (NAT overload) : toutes les machines sortent avec <b>une seule IP publique</b> ; la box les distingue grâce au <b>port source</b>, qu'elle peut réécrire. C'est le cas de toutes les box.</li></ul>
<div class="ex"><b>Table de traduction PAT.</b><br>192.168.1.25:50123 → 41.85.10.20:50123<br>192.168.1.40:50123 → 41.85.10.20:50124 (port réécrit pour éviter le conflit)</div>
<p>Par défaut, une connexion qui arrive d'Internet ne correspond à aucune entrée de la table : elle est rejetée. Pour rendre un serveur interne joignable, on configure une <b>redirection de port</b> (port forwarding). Certains opérateurs font aussi du <b>CGNAT</b> : un NAT chez eux, partagé entre plusieurs clients.</p>`,
qs:[["Quel type de NAT distingue les machines grâce aux ports ? (sigle)",["pat","natoverload"],"Port Address Translation"],
["Pour rendre un serveur interne joignable depuis Internet sur le port 443, on configure une … de port.",["redirection","redirectiondeport","portforwarding","forwarding"],"En anglais : port forwarding"],
["Quel NAT associe en permanence une IP privée à une IP publique ?",["statique","natstatique","lenatstatique"],"Le contraire de dynamique"]],
rf:[["Après NAT, quelle IP source le serveur web voit-il ?",["L'IP privée du PC","L'IP publique de la box"],1,"L'IP privée a été remplacée à la sortie."],
["Le PAT peut modifier :",["L'IP source et le port source","La MAC du serveur"],0,"C'est ce qui lui permet de distinguer les machines."],
["Sans redirection de port, une connexion entrante depuis Internet est :",["Rejetée","Envoyée à tous les PC"],0,"Aucune entrée de la table NAT ne lui correspond."],
["Le CGNAT est un NAT réalisé par :",["L'opérateur, pour plusieurs clients","Le switch"],0,"Carrier-Grade NAT."]]}
]},

/* ───────────── SALLE 9 ───────────── */
{l:'C',t:"TCP, UDP et ports",lab:'hs',tasks:[
{h:"TCP, le transport fiable",
c:`<p><b>TCP</b> garantit que les données arrivent complètes, dans l'ordre, sans doublon. Pour cela :</p>
<ul><li><b>Connexion</b> : ouverte par la poignée de main en 3 temps : <b>SYN</b> → <b>SYN-ACK</b> → <b>ACK</b>.</li>
<li><b>Numéros de séquence</b> : chaque octet envoyé est numéroté. Le destinataire répond avec un <b>ACK</b> qui annonce le prochain numéro attendu. Si le client envoie seq=100 (SYN), le serveur répond ack=<b>101</b>.</li>
<li><b>Retransmission</b> : un segment non acquitté à temps est renvoyé.</li>
<li><b>Fenêtre</b> : le récepteur annonce combien il peut recevoir d'un coup. C'est le <b>contrôle de flux</b>.</li></ul>
<p><b>Les drapeaux</b> (flags) de l'en-tête : SYN (ouverture), ACK (acquittement), <b>FIN</b> (fermeture propre, en 4 échanges : FIN, ACK, FIN, ACK), <b>RST</b> (coupure brutale, par exemple quand on contacte un port fermé), PSH, URG.</p>
<div class="ex"><b>Côté défense.</b> Un flot de SYN sans jamais de ACK final remplit les files du serveur : c'est l'attaque <b>SYN flood</b>.</div>`,
qs:[["Quel message forme la 2e étape de la poignée de main TCP ?",["syn-ack","synack","syn/ack"],"Il combine deux drapeaux"],
["Quel drapeau sert à fermer proprement une connexion ?",["fin"],"Comme la fin d'un film"],
["Le client envoie un SYN avec seq=100. Quelle valeur d'ack le serveur renvoie-t-il ?",["101"],"Le prochain numéro attendu"],
["Quel drapeau coupe brutalement une connexion ?",["rst","reset"],"Reset"]],
rf:[["Combien d'étapes pour ouvrir une connexion TCP ?",["2","3","4"],1,"SYN, SYN-ACK, ACK."],
["La fenêtre TCP sert à :",["Contrôler le flux","Chiffrer les données"],0,"Le récepteur évite d'être submergé."],
["En TCP, un segment perdu :",["Est retransmis","Est ignoré"],0,"C'est ce qui rend TCP fiable."],
["L'attaque SYN flood exploite :",["Des poignées de main jamais terminées","Des câbles trop longs"],0,"Le serveur garde en mémoire chaque connexion à moitié ouverte."]]},

{h:"UDP, le transport rapide",
c:`<p><b>UDP</b> envoie sans connexion, sans numérotation, sans retransmission. Son en-tête ne fait que <b>8 octets</b> (contre <b>20 octets minimum</b> pour TCP). Il est plus léger et ajoute moins de délai.</p>
<p>On le choisit quand <b>une donnée en retard ne sert plus à rien</b> (voix, vidéo en direct, jeux) ou quand l'échange tient en une question et une réponse (DNS, DHCP, NTP, SNMP). Dans ce cas, c'est l'application qui redemande si besoin.</p>
<table><tr><th></th><th>TCP</th><th>UDP</th></tr><tr><td>Connexion</td><td>Oui</td><td>Non</td></tr><tr><td>Fiabilité, ordre</td><td>Garantis</td><td>Non garantis</td></tr><tr><td>En-tête</td><td>20 octets min.</td><td>8 octets</td></tr><tr><td>Exemples</td><td>HTTP/1.1 et 2, SSH, SMTP, Modbus TCP</td><td>DNS, DHCP, VoIP, NTP, SNMP</td></tr></table>
<p>Fait récent : <b>HTTP/3</b> abandonne TCP pour <b>QUIC</b>, qui fonctionne au-dessus d'<b>UDP</b> et refait lui-même la fiabilité, plus rapidement.</p>`,
qs:[["Taille de l'en-tête UDP, en octets ?",["8"],"Très petit"],
["Taille minimale de l'en-tête TCP, en octets ?",["20"],"Plus du double de celui d'UDP"],
["Sur quel protocole de transport repose HTTP/3 (via QUIC) ?",["udp"],"Surprenant pour le web"]],
rf:[["DHCP utilise :",["UDP","TCP"],0,"Ports 67 et 68 en UDP."],
["Pour transférer un fichier qui doit arriver intact :",["TCP","UDP"],0,"TCP garantit l'intégrité de la livraison."],
["UDP garantit-il l'ordre d'arrivée ?",["Oui","Non"],1,"Aucune numérotation en UDP."],
["Pour un appel vidéo, on préfère :",["Perdre un peu plutôt que retarder : UDP","Tout retransmettre : TCP"],0,"Une image en retard est inutile."]]},

{h:"Les ports et les sockets",
c:`<p>L'IP désigne la machine ; le <b>port</b> (0 à 65 535) désigne l'application. La paire <b>IP:port</b> forme un <b>socket</b>, par exemple <code>192.168.1.25:50123</code>.</p>
<ul><li><b>0 à 1023</b> : ports bien connus (services standards).</li><li><b>1024 à 49151</b> : ports enregistrés (applications).</li><li><b>49152 à 65535</b> : ports dynamiques ou éphémères, pris au hasard par les clients.</li></ul>
<table><tr><th>Port</th><th>Service</th><th>Port</th><th>Service</th></tr>
<tr><td>20/21</td><td>FTP</td><td>123 UDP</td><td>NTP (heure)</td></tr>
<tr><td>22</td><td>SSH</td><td>143</td><td>IMAP</td></tr>
<tr><td>23</td><td>Telnet (en clair)</td><td>161 UDP</td><td>SNMP</td></tr>
<tr><td>25</td><td>SMTP</td><td>443</td><td>HTTPS</td></tr>
<tr><td>53</td><td>DNS</td><td>445</td><td>SMB (partage Windows)</td></tr>
<tr><td>67/68 UDP</td><td>DHCP (serveur/client)</td><td>502</td><td>Modbus TCP</td></tr>
<tr><td>80</td><td>HTTP</td><td>3389</td><td>RDP</td></tr>
<tr><td>110</td><td>POP3</td><td>4840</td><td>OPC UA</td></tr></table>`,
qs:[["Port de NTP ?",["123"],"Facile à retenir : 1, 2, 3"],
["Port de SMB (partage de fichiers Windows) ?",["445"],"Juste après 443… ou presque"],
["À quel numéro commence la plage des ports éphémères ?",["49152"],"Après 49151"],
["Port du serveur DHCP ?",["67"],"Le client est sur 68"]],
rf:[["Port de SNMP :",["161","25","110"],0,"SNMP sert à superviser les équipements."],
["Un socket est :",["IP + port","MAC + IP"],0,"Il identifie une extrémité d'une connexion."],
["Le port 23 correspond à :",["Telnet","SSH"],0,"SSH est sur 22."],
["Le port 3389 correspond à :",["RDP","MySQL"],0,"MySQL utilise 3306."],
["Port d'OPC UA :",["4840","502"],0,"502 est Modbus TCP."]]}
]},

/* ───────────── SALLE 10 ───────────── */
{l:'D',t:"DNS, DHCP et HTTP",tasks:[
{h:"DNS, l'annuaire d'Internet",
c:`<p>Le <b>DNS</b> traduit les noms en adresses IP. Il est organisé en arbre :</p>
<ul><li>la <b>racine</b>, notée « . » ;</li><li>les <b>TLD</b> (domaines de premier niveau) : .com, .org, .bj, .fr ;</li><li>les <b>domaines</b> : exemple.bj ;</li><li>les <b>sous-domaines</b> et noms d'hôtes : www.exemple.bj.</li></ul>
<p>Ton PC interroge un <b>résolveur</b> (souvent ta box ou le DNS de l'entreprise), qui fait le travail : il demande à la racine, puis au serveur du TLD, puis au <b>serveur faisant autorité</b> pour le domaine. La réponse est gardée en <b>cache</b> pendant la durée de son <b>TTL</b>. Avant tout, le PC consulte son fichier local <b>hosts</b>.</p>
<table><tr><th>Type</th><th>Contenu</th></tr><tr><td>A</td><td>Adresse IPv4</td></tr><tr><td>AAAA</td><td>Adresse IPv6</td></tr><tr><td>CNAME</td><td>Alias vers un autre nom</td></tr><tr><td>MX</td><td>Serveurs de messagerie</td></tr><tr><td>NS</td><td>Serveurs DNS faisant autorité pour le domaine</td></tr><tr><td>TXT</td><td>Texte libre (vérifications, SPF anti-usurpation de mail)</td></tr><tr><td>PTR</td><td>Résolution inverse : IP → nom</td></tr></table>
<p>Le DNS utilise le port <b>53</b>, en UDP pour les requêtes courantes et en TCP pour les grosses réponses et les transferts de zone.</p>`,
qs:[["Quel type d'enregistrement sert à la résolution inverse (IP → nom) ?",["ptr"],"Pointer"],
["Quel type d'enregistrement indique les serveurs DNS faisant autorité pour un domaine ?",["ns"],"Name Server"],
["Dans www.exemple.bj, quel est le TLD ?",["bj",".bj"],"La partie la plus à droite"],
["Quel fichier local le PC consulte-t-il avant d'interroger le DNS ?",["hosts","lefichierhosts","fichierhosts"],"Un fichier texte dans le système"]],
rf:[["La racine du DNS est notée :",[".","www","@"],0,"Un simple point."],
["Un enregistrement CNAME est :",["Un alias","Un serveur mail","Une adresse IPv6"],0,"Il renvoie vers un autre nom."],
["Le TTL d'un enregistrement DNS indique :",["Sa durée de mise en cache","Le nombre de routeurs"],0,"Même sigle que dans IP, sens différent."],
["Les transferts de zone DNS utilisent :",["TCP 53","UDP 67"],0,"Les gros volumes passent en TCP."]]},

{h:"DHCP, la configuration automatique",
c:`<p>Le <b>DHCP</b> fournit à chaque appareil son IP, son masque, sa passerelle (option <b>3</b>), ses serveurs DNS (option <b>6</b>) et la durée du <b>bail</b>. L'échange <b>DORA</b> :</p>
<ol><li><b>Discover</b> : le client, sans adresse, crie en broadcast de 0.0.0.0 vers 255.255.255.255 : « Y a-t-il un serveur DHCP ? »</li>
<li><b>Offer</b> : le serveur propose une adresse.</li>
<li><b>Request</b> : le client accepte, en broadcast pour prévenir les autres serveurs éventuels.</li>
<li><b>Acknowledge</b> : le serveur confirme. L'adresse est attribuée.</li></ol>
<p>À <b>50 %</b> du bail, le client tente de le renouveler. Une <b>réservation</b> associe toujours la même IP à une adresse MAC (pratique pour une imprimante). Le broadcast ne traverse pas les routeurs : pour servir un autre sous-réseau, on configure un <b>relais DHCP</b> sur le routeur.</p>
<p><b>Côté sécurité</b> : un faux serveur DHCP (rogue DHCP) peut distribuer une fausse passerelle et intercepter tout le trafic. La parade est le <b>DHCP snooping</b> sur les switchs, qui n'autorise les réponses DHCP que sur les ports de confiance.</p>`,
qs:[["À quel pourcentage de la durée du bail le client tente-t-il de le renouveler ?",["50","50%"],"La moitié"],
["Quel numéro d'option DHCP donne la passerelle (routeur) ?",["3"],"Un petit chiffre"],
["Quelle fonction de switch bloque les faux serveurs DHCP ?",["dhcpsnooping","snooping"],"DHCP s…"],
["Pour servir un autre sous-réseau, on configure un … DHCP sur le routeur.",["relais","relaisdhcp","relay","iphelper"],"Il fait suivre les demandes"]],
rf:[["Le DHCP Discover part de l'adresse source :",["0.0.0.0","127.0.0.1"],0,"Le client n'a encore aucune adresse."],
["Une réservation DHCP associe :",["Une IP fixe à une adresse MAC","Un nom à une IP"],0,"Le serveur donne toujours la même IP à cet appareil."],
["Un serveur DHCP pirate peut :",["Distribuer une fausse passerelle pour intercepter le trafic","Réparer le réseau"],0,"D'où l'intérêt du DHCP snooping."],
["Ports utilisés par DHCP :",["67 et 68 en UDP","53 en TCP"],0,"67 serveur, 68 client."]]},

{h:"HTTP et HTTPS",
c:`<p>Une requête <b>HTTP</b> contient une <b>méthode</b>, un chemin, des <b>en-têtes</b> (dont <code>Host</code>, le nom du site demandé, qui permet d'héberger plusieurs sites sur une même IP) et parfois un corps.</p>
<ul><li><b>GET</b> : lire une ressource. <b>POST</b> : envoyer des données (formulaire). <b>PUT</b> : remplacer. <b>DELETE</b> : supprimer.</li></ul>
<table><tr><th>Famille</th><th>Sens</th><th>Exemples</th></tr><tr><td>2xx</td><td>Succès</td><td>200 OK</td></tr><tr><td>3xx</td><td>Redirection</td><td>301 permanente, 302 temporaire</td></tr><tr><td>4xx</td><td>Erreur du client</td><td>401 non authentifié, <b>403 interdit</b>, 404 introuvable</td></tr><tr><td>5xx</td><td>Erreur du serveur</td><td>500 erreur interne, 503 indisponible</td></tr></table>
<p><b>HTTPS</b> = HTTP dans un tunnel <b>TLS</b> (port 443). TLS assure la confidentialité (chiffrement), l'intégrité et l'<b>authentification du serveur</b> grâce à un <b>certificat</b> signé par une <b>autorité de certification</b> (CA) reconnue par le navigateur. Un certificat expiré ou au mauvais nom déclenche une alerte : ne jamais l'ignorer sur un site sensible.</p>`,
qs:[["Quelle famille de codes HTTP signale une erreur côté serveur ?",["5xx","500"],"Elle commence par 5"],
["Quel code HTTP signifie « accès interdit » ?",["403"],"4xx, pas 404"],
["Qui signe un certificat TLS pour qu'il soit reconnu par les navigateurs ?",["autoritedecertification","ca","ac","uneautoritedecertification","lautoritedecertification"],"Une autorité de…"],
["Quelle méthode HTTP utilise-t-on pour envoyer un formulaire ?",["post"],"Comme la poste"]],
rf:[["Le code 301 signifie :",["Redirection permanente","Erreur serveur"],0,"La ressource a changé d'adresse définitivement."],
["Les codes 2xx indiquent :",["Un succès","Une erreur du client"],0,"200 OK est le plus courant."],
["HTTPS protège :",["La confidentialité et l'intégrité des échanges","La vitesse du réseau"],0,"Grâce à TLS."],
["L'en-tête Host indique :",["Le nom du site demandé","L'adresse MAC du client"],0,"Plusieurs sites peuvent partager une IP."]]}
]},

/* ───────────── SALLE 11 ───────────── */
{l:'D',t:"Outils et dépannage",lab:'term',tasks:[
{h:"La boîte à outils",
c:`<table><tr><th>Windows</th><th>Linux</th><th>Utilité</th></tr>
<tr><td><code>ipconfig</code> · <code>ipconfig /all</code></td><td><code>ip a</code></td><td>IP, masque, passerelle ; <code>/all</code> ajoute MAC, DNS, bail DHCP</td></tr>
<tr><td><code>ipconfig /release</code> puis <code>/renew</code></td><td><code>dhclient</code></td><td>Rendre puis redemander une adresse DHCP</td></tr>
<tr><td><code>ipconfig /flushdns</code></td><td><code>resolvectl flush-caches</code></td><td>Vider le cache DNS</td></tr>
<tr><td><code>ping</code> (<code>-t</code> en continu, <code>-n 10</code> pour 10 envois)</td><td><code>ping</code> (<code>-c 10</code>)</td><td>Tester la joignabilité (ICMP echo)</td></tr>
<tr><td><code>tracert</code> (<code>-d</code> sans résolution de noms)</td><td><code>traceroute</code></td><td>Lister les routeurs traversés</td></tr>
<tr><td><code>nslookup</code></td><td><code>dig</code>, <code>nslookup</code></td><td>Interroger le DNS</td></tr>
<tr><td><code>arp -a</code></td><td><code>ip neigh</code></td><td>Voir le cache ARP</td></tr>
<tr><td><code>netstat -an</code> (<code>-ano</code> ajoute le PID)</td><td><code>ss -tulpn</code></td><td>Ports en écoute et connexions</td></tr>
<tr><td><code>route print</code></td><td><code>ip route</code></td><td>Table de routage du PC</td></tr></table>
<p>Lecture d'un <code>ping</code> : le <b>temps</b> (latence en ms) et le <b>TTL</b> reçu. Un TTL proche de 128 indique souvent une machine Windows, proche de 64 une machine Linux ou un équipement réseau.</p>`,
qs:[["Quel protocole utilise ping ?",["icmp"],"4 lettres, couche 3"],
["Commande Windows pour vider le cache DNS ?",["ipconfig/flushdns","ipconfig /flushdns"],"ipconfig avec une option"],
["Équivalent Linux moderne de ipconfig ?",["ipa","ipaddr","ipaddress","ip a","ip addr"],"Deux lettres et une option"],
["Option de netstat qui affiche aussi le PID du processus ?",["-ano","ano"],"On ajoute une lettre à -an"]],
rf:[["ipconfig /all affiche en plus :",["L'adresse MAC et les serveurs DNS","La table de routage"],0,"La table de routage, c'est route print."],
["L'équivalent Linux de tracert est :",["traceroute","trace","pathping"],0,"Même principe : il exploite le TTL."],
["dig sert à :",["Interroger le DNS","Scanner les ports"],0,"C'est l'outil DNS de référence sous Linux."],
["Une réponse ping avec TTL=128 vient souvent :",["D'une machine Windows","D'un routeur Cisco"],0,"Windows part de 128, Linux de 64."]]},

{h:"Enquête dans le terminal",
c:`<p>Méthode de dépannage, en remontant les couches :</p>
<ol><li><b>Physique</b> : câble branché ? voyant allumé ? Wi-Fi connecté ?</li>
<li><code>ipconfig</code> : une adresse en <b>169.254.x.x</b> → le DHCP ne répond pas. Pas de passerelle → configuration incomplète.</li>
<li><code>ping</code> de la passerelle : échec → problème dans le LAN (câble, switch, VLAN, IP).</li>
<li><code>ping 8.8.8.8</code> : échec alors que la passerelle répond → problème après la box (routage, opérateur, pare-feu).</li>
<li><code>ping</code> d'un nom (google.com) : échec alors que 8.8.8.8 répond → problème <b>DNS</b>.</li>
<li><code>tracert</code> : voir à quel saut ça bloque.</li></ol>
<p><b>À toi de jouer.</b> Le terminal simulé plus bas représente un poste de bureau. Lance les commandes pour répondre aux questions. Les adresses sont fictives.</p>`,
qs:[["Quelle est la passerelle par défaut du poste ?",["192.168.1.1"],"Tape ipconfig"],
["Quelle IP le DNS renvoie-t-il pour intranet.local ?",["10.0.0.15"],"Tape nslookup intranet.local"],
["Combien de sauts pour atteindre 8.8.8.8 ?",["6","six"],"Tape tracert 8.8.8.8 et compte les lignes"],
["Quel port est en écoute pour le bureau à distance ?",["3389"],"Tape netstat -an"],
["ping 8.8.8.8 répond mais ping google.com échoue. Quel service est en cause ?",["dns","leserveurdns","ledns"],"Celui qui traduit les noms"]],
rf:[["Une IP en 169.254.x.x fait suspecter :",["Le DHCP","Le DNS"],0,"Le poste n'a reçu aucune offre DHCP."],
["Le ping de la passerelle échoue. Le problème est probablement :",["Local : câble, switch, VLAN ou IP","Le DNS"],0,"On n'arrive même pas au premier routeur."],
["On commence toujours le dépannage par :",["Le physique et la configuration IP","Réinstaller Windows"],0,"Du bas vers le haut."],
["tracert s'arrête au 3e saut. Cela indique :",["Un blocage ou une panne à partir de ce routeur","Que le PC n'a pas d'IP"],0,"Les deux premiers sauts fonctionnent."]]}
]},

/* ───────────── SALLE 12 ───────────── */
{l:'D',t:"Sécurité réseau (défense)",tasks:[
{h:"Objectifs et menaces",
c:`<p>La sécurité vise trois objectifs, la triade <b>CIA</b> (en français DIC) :</p>
<ul><li><b>Confidentialité</b> : seules les personnes autorisées accèdent aux données.</li><li><b>Intégrité</b> : les données ne sont pas modifiées à l'insu de leur propriétaire.</li><li><b>Disponibilité</b> : le service répond quand on en a besoin. En industrie, c'est souvent la priorité n° 1.</li></ul>
<table><tr><th>Menace</th><th>Principe</th><th>Objectif touché</th></tr>
<tr><td>Écoute (sniffing)</td><td>Capturer le trafic non chiffré (Telnet, HTTP, FTP)</td><td>Confidentialité</td></tr>
<tr><td>Homme du milieu (MITM)</td><td>Se placer entre deux machines (ARP spoofing, faux DHCP)</td><td>Confidentialité, intégrité</td></tr>
<tr><td>Usurpation (spoofing)</td><td>Se faire passer pour une autre IP ou MAC</td><td>Intégrité</td></tr>
<tr><td>DoS / DDoS</td><td>Saturer un service, depuis une ou des milliers de machines</td><td>Disponibilité</td></tr>
<tr><td>Force brute</td><td>Essayer des milliers de mots de passe (SSH, RDP exposés)</td><td>Confidentialité</td></tr></table>
<p>Deux principes guident la défense : la <b>défense en profondeur</b> (plusieurs couches de protection, pour qu'une seule faille ne suffise pas) et le <b>moindre privilège</b> (chaque utilisateur, machine ou flux n'a que les droits strictement nécessaires).</p>`,
qs:[["Quelle attaque sature un service avec des requêtes venant de milliers de machines ? (sigle)",["ddos"],"Déni de service distribué"],
["Quel principe consiste à n'accorder que les droits strictement nécessaires ?",["moindreprivilege","leprincipedumoindreprivilege","principedumoindreprivilege","lemoindreprivilege"],"Le moindre…"],
["Comment s'appelle le principe qui superpose plusieurs couches de protection ?",["defenseenprofondeur","ladefenseenprofondeur"],"Comme les remparts d'un château"]],
rf:[["Modifier un paquet en transit porte atteinte à :",["L'intégrité","La disponibilité"],0,"Les données ne sont plus celles envoyées."],
["Un serveur rendu injoignable porte atteinte à :",["La disponibilité","La confidentialité"],0,"Le service ne répond plus."],
["Capturer du trafic non chiffré s'appelle :",["Le sniffing","Le phishing"],0,"Le phishing est une arnaque par e-mail."],
["Telnet est dangereux parce que :",["Les mots de passe circulent en clair","Il est trop lent"],0,"Utiliser SSH à la place."]]},

{h:"Pare-feu et segmentation",
c:`<p>Un <b>pare-feu</b> applique une liste de règles <b>lues de haut en bas</b> : la première règle qui correspond s'applique, et à la fin une règle implicite refuse tout le reste (<b>deny implicite</b>). Un pare-feu <b>stateless</b> examine chaque paquet isolément ; un pare-feu <b>stateful</b> suit l'état des connexions et laisse passer automatiquement les réponses d'une connexion autorisée.</p>
<p>La <b>DMZ</b> est une zone isolée qui héberge les serveurs exposés à Internet (site web, relais mail). S'ils sont compromis, l'attaquant n'est pas pour autant dans le LAN interne.</p>
<p>Les <b>VLAN</b> découpent un switch en plusieurs réseaux logiques séparés. La norme <b>802.1Q</b> ajoute à la trame une étiquette de 4 octets contenant un <b>VLAN ID sur 12 bits</b> (jusqu'à 4094 VLAN utilisables). Un port <b>access</b> appartient à un seul VLAN, sans étiquette ; un port <b>trunk</b> transporte plusieurs VLAN étiquetés entre switchs.</p>
<p><b>Réseaux industriels.</b> La norme <b>IEC 62443</b> recommande de séparer l'OT (automates, SCADA) de l'IT (bureautique) en <b>zones</b>, reliées par des <b>conduits</b> contrôlés (pare-feu, règles strictes). Le modèle de <b>Purdue</b> décrit ces niveaux, du capteur (niveau 0) à l'informatique de gestion (niveau 4-5).</p>`,
qs:[["Sur combien de bits est codé le VLAN ID ?",["12"],"Il permet environ 4000 VLAN"],
["Quel nom porte la zone qui héberge les serveurs exposés à Internet, isolée du LAN ? (sigle)",["dmz"],"Zone démilitarisée"],
["Un pare-feu qui suit l'état des connexions est-il stateless ou stateful ?",["stateful"],"State = état"],
["Comment s'appelle un port de switch qui transporte plusieurs VLAN étiquetés ?",["trunk","untrunk","porttrunk"],"Comme un tronc"],
["Quelle norme encadre la cybersécurité des systèmes industriels ? (ex. IEC 12345)",["iec62443","62443","cei62443","isa/iec62443","isa62443"],"IEC 6…"]],
rf:[["Les règles d'un pare-feu sont lues :",["De haut en bas, la première qui correspond s'applique","Au hasard"],0,"L'ordre des règles est donc crucial."],
["Un port access transporte :",["Un seul VLAN, sans étiquette","Plusieurs VLAN étiquetés"],0,"C'est le port où l'on branche un PC."],
["Dans l'IEC 62443, un conduit est :",["Un canal de communication contrôlé entre zones","Un câble électrique"],0,"Les flux entre zones passent par des conduits filtrés."],
["Le deny implicite signifie :",["Tout ce qui n'est pas autorisé est refusé","Tout est permis par défaut"],0,"C'est la politique recommandée."]]},

{h:"Surveiller et détecter",
c:`<ul><li><b>IDS</b> : détecte et alerte, sans bloquer. <b>IPS</b> : détecte et bloque, placé en coupure. La détection se fait par <b>signatures</b> (attaques connues) ou par <b>comportement</b> (écart par rapport à la normale).</li>
<li><b>Journaux</b> : les équipements envoient leurs événements par <b>syslog</b> (port <b>514</b>, UDP). Un <b>SIEM</b> centralise tous les journaux, les corrèle et lève des alertes. C'est l'outil central d'un SOC.</li>
<li><b>Supervision</b> : <b>SNMP</b> (port 161) et des outils comme Zabbix surveillent l'état des équipements (CPU, liens, températures). Une coupure de lien inhabituelle est aussi un signal de sécurité.</li>
<li><b>Wireshark</b> capture et décode les paquets. Filtres utiles : <code>ip.addr==10.0.0.5</code>, <code>tcp.port==443</code>, <code>dns</code>, <code>arp</code>.</li>
<li><b>Nmap</b> scanne les ports ouverts. Un défenseur l'utilise sur <b>son propre réseau, avec autorisation écrite</b>, pour repérer les services inutiles. Scanner le réseau d'autrui sans autorisation est interdit.</li>
<li><b>Honeypot</b> : leurre volontairement exposé pour attirer et étudier les attaquants.</li></ul>`,
qs:[["Filtre Wireshark pour n'afficher que le trafic du port TCP 443 ?",["tcp.port==443","tcp.port eq 443","tcp.porteq443"],"protocole.port==numéro"],
["Port standard de syslog ?",["514"],"Juste après 513"],
["Quel outil centralise et corrèle les journaux de sécurité ? (sigle)",["siem"],"4 lettres, cœur du SOC"],
["Quel système détecte ET bloque les attaques ? (sigle)",["ips"],"Prevention"]],
rf:[["Un IDS à signatures détecte :",["Les attaques connues","Toutes les attaques futures"],0,"Il compare le trafic à une base de motifs connus."],
["Filtre Wireshark pour une adresse IP :",["ip.addr==10.0.0.5","adresse 10.0.0.5"],0,"Syntaxe protocole.champ==valeur."],
["Scanner un réseau sans autorisation est :",["Interdit","Recommandé"],0,"Uniquement sur ton réseau, avec autorisation écrite."],
["Un honeypot est :",["Un leurre pour attirer et étudier les attaquants","Un antivirus"],0,"Toute connexion vers lui est suspecte par définition."]]}
]}
);
