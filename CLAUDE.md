# Règles pour Claude

Deux personnes travaillent sur ce jeu, chacune avec son Claude. Elles débutent : explique simplement, en français, une étape à la fois.

## Avant de commencer

1. Récupère la dernière version : `git fetch origin`, puis `git switch main` et `git pull --ff-only`.
2. Regarde ce que l'autre est en train de faire : branches récentes (`git branch -r --sort=-committerdate`) et pull requests ouvertes. Si quelqu'un touche déjà à la même partie du jeu, préviens avant de modifier.
3. Crée une branche pour ce travail : `git switch -c prenom/sujet-court`. Ne travaille jamais directement sur `main`.

### La liste des tâches

Ce qui reste à faire est dans les « Issues » de GitHub ; l'ordre conseillé est dans la tâche n° 17, « Plan pour finir le jeu ».

- Avant de commencer, montre les tâches ouvertes et dis lesquelles sont déjà prises (un nom dans « Assignees »).
- Mets le nom de la personne avec qui tu travailles sur la tâche choisie. Ne commence pas une tâche prise par l'autre sans demander.
- Un nouveau bug ou une nouvelle idée = une nouvelle tâche, courte et en français simple.
- Dans la pull request, écris `Closes #numéro` seulement si toute la tâche est finie et testée. Sinon, coche ce qui est fait et laisse-la ouverte.

## Pendant le travail

- `index.html` est la source du jeu. Modifie-le directement, par petits remplacements ciblés.
- Ne reformate pas `index.html`, ne le réécris pas en entier, et ne le remplace jamais par une copie venue d'ailleurs (artefact, téléchargement) : cela effacerait le travail de l'autre.
- Le fichier fait plus de 16 Mo et certaines lignes sont énormes. Cherche avec `grep -n -o ".\{80\}motif.\{80\}"` et coupe l'affichage avec `cut -c1-400`. Ne l'affiche jamais en entier.
- Aucun outil de construction. Three.js est en version r128 : n'utilise pas d'API plus récente.
- Si une phrase parlée change, son enregistrement dans `voix/` ne correspond plus : le jeu prend alors la voix de l'appareil. Signale-le.
- N'enlève pas une fonction qui marche pour simplifier le travail.
- Tout ce qui touche à la centrale reste inventé.
- Jamais de mot de passe, de clé, d'adresse ou de photo personnelle dans le dépôt.

## Tester avant d'envoyer

1. `node outils/test.js` : le jeu se charge et démarre sans erreur (il faut Playwright).
2. Lance `python3 -m http.server 8000`, ouvre <http://localhost:8000> et joue la partie modifiée.
3. Dis clairement ce qui a été testé et ce qui ne l'a pas été.

Si le test échoue, n'envoie pas sur `main`.

## Envoyer

1. Enregistre avec un message court qui dit ce qui change pour le joueur.
2. Récupère encore `main` dans ta branche : `git fetch origin`, puis `git merge origin/main`. Refais le test si quelque chose est arrivé.
3. En cas de conflit, garde les deux changements. Si ce n'est pas possible, demande ; ne choisis pas à la place des joueurs.
4. Envoie ta branche (`git push -u origin <branche>`) et propose une pull request. Elle est fusionnée quand la personne avec qui tu travailles est d'accord.

Interdit : `git push --force` sur `main`, et supprimer la branche de l'autre.

Quand GitHub Pages est activé, tout ce qui arrive sur `main` est mis en ligne en quelques minutes.
