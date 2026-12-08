# Réseau 101

Plateforme d'apprentissage des bases du réseau, inspirée de TryHackMe.
12 salles sur 4 lignes de métro : cours détaillés, questions pointues, renfort après chaque erreur, labs interactifs, XP et rangs.

## Fonctionnement
- Les salles s'ouvrent dans l'ordre : une salle se débloque quand la précédente est terminée (questions + lab).
- Dans une salle, les questions se débloquent une par une.
- Une mauvaise réponse ouvre des questions de renfort (QCM) sur le même thème : il faut en réussir 2 avant de réessayer.
- 10 XP par question réussie du premier coup, 5 XP après renfort, 30 XP par lab.

## Contenu
- **Ligne A, Fondations** : réseaux, équipements, modèle OSI
- **Ligne B, Modèles et adressage** : TCP/IP, IPv4 et binaire, IPv6, sous-réseaux
- **Ligne C, Acheminement** : Ethernet, MAC et ARP, routage et NAT, TCP/UDP et ports
- **Ligne D, Services et défense** : DNS/DHCP/HTTP, outils de dépannage, sécurité réseau

## Fichiers
- `index.html` : la page et ses styles
- `js/salles-a.js`, `js/salles-b.js` : le contenu des cours et des questions (facile à modifier)
- `js/app.js` : le moteur (progression, renfort, labs)

## Utilisation
Ouvre `index.html` dans un navigateur, ou publie le dépôt avec GitHub Pages
(Settings → Pages → Deploy from a branch → main / root).
La progression est enregistrée dans le navigateur (localStorage).
