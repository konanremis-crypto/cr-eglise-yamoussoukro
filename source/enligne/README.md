# CR Église de Yamoussoukro

Application de comptes rendus de l'église de Yamoussoukro et du Bélier.

- `index.html` : l'application complète. Chaque modification envoyée ici est en ligne quelques minutes plus tard.
- `lws/cr-eglise/` : le lanceur à déposer une seule fois sur le site LWS. Il ouvre toujours la dernière version de `index.html`, avec la même base.
- `source/drive/` : la copie Excel automatique dans Google Drive (Apps Script).
- `firestore.rules` : règles de sécurité de la base Firebase (Lecteur, Missionnaire, Responsable).
- `manifest.json`, `sw.js`, `icone-*.png` : installation sur téléphone et ouverture sans Internet.

Aucune donnée n'est dans ce dépôt : elles sont dans la base Firebase, accessibles seulement après connexion.

Pour modifier l'application : changer les fichiers de `source/`, lancer `source/construire.py` (la commande est en première ligne du fichier), puis envoyer le tout.
