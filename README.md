# Notre jeu : Bruxelles, notre étage en 3D

Un jeu 3D à la troisième personne, dans le navigateur. On se balade librement dans un quartier de Bruxelles (à pied, en voiture, en bus, en tram, en métro), ou on suit une histoire en missions autour d'une centrale inventée.

Tout ce qui touche à la centrale est fictif.

## Jouer

- **En ligne** : avec le lien du site, une fois GitHub Pages activé.
- **Sur ton ordinateur** : ne double-clique pas sur `index.html`, les voix et certains personnages ne se chargeraient pas. Ouvre un terminal dans ce dossier et lance :

  ```bash
  python3 -m http.server 8000
  ```

  Puis ouvre <http://localhost:8000>.

Il faut une connexion internet : la bibliothèque 3D (Three.js r128) est chargée en ligne. Le premier chargement peut être long. La partie est enregistrée dans le navigateur de chaque joueur.

## Organisation

| Élément | Contenu |
|---|---|
| `index.html` | Tout le jeu : présentation, code, décor et missions |
| `persos/` | Les personnages en 3D |
| `voix/` | Les voix enregistrées ; `index.json` relie chaque phrase à son fichier |
| `img/` | Les images de l'écran d'accueil |
| `outils/test.js` | Le test automatique de démarrage |
| `CLAUDE.md` | Les règles que nos deux Claude suivent |

Il n'y a rien à construire : ce qui est sur `main` est le jeu.
