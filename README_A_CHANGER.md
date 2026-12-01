# À changer avant le rendu

Rendu : **lundi 1/12 à 23h59**, lien du site sur Moodle.
Revue faite le 1/12 en relisant `docs/Portfolio – book à créer.pdf` et tout le projet. Mise à jour le 1/12 au soir : tout ce qui pouvait se faire sans toi est fait (marqué ✅). Il reste les points marqués ☐.

---

## 1. À faire avant 23h59

### ☐ 1.1 Remettre le site en ligne (c'est toi qui dois pousser)
La build est faite (`index-C5lGm-uJ.js`) et déjà copiée dans un clone du dépôt Pages, mais Claude n'a pas eu le droit de pousser. Le plus simple :

```bash
npm run build
git clone https://github.com/Noe-Sonet/noe-sonet.github.io.git pages
cd pages
git rm -rq assets cv img index.html favicon.svg
cp -r ../dist/. .
git add -A
git commit -m "Textes reformulés, veille relue, libellé Localisation"
git push
```

Puis attendre 1 à 2 minutes et vérifier https://noe-sonet.github.io/#/veille (le site doit servir `index-C5lGm-uJ.js`).

Pousser aussi le dépôt du portfolio : `git push` sur la branche `sections-3-a-5`.

### ✅ 1.2 Les 3 articles de veille (§9.1)
- Les deux nuances ont été vérifiées dans les sources :
  - Artex : Le Monde Informatique écrit « Microsoft rapporte des intrusions » avec des privilèges élevés obtenus en moins de trois heures. Le texte dit maintenant ça (avant : « droits d'administrateur », pas tout à fait exact).
  - NGINX : Tomer Schwartz parle de failles découvertes plus vite que l'infrastructure actuelle ne peut l'absorber, et du travail manuel qui reste après le correctif. Le texte suit maintenant la citation.
- Fin de l'article sur la prompt injection : la phrase-slogan « on ne fait jamais confiance à ce qui vient de l'extérieur » a été remplacée.

☐ Relis quand même les parties « Ce que j'en retiens » : c'est ton avis, il doit sonner comme toi.

### ☐ 1.3 Vérifier le dépôt Moodle
`PLAN.md` se contredit (tableau : « lien déposé », liste : « à faire »). Vérifie sur Moodle que `Lien_portfolio_Noe_Sonet.txt` est bien déposé.

---

## 2. ✅ Textes génériques réécrits (§9.1)

| Où | Avant | Maintenant |
|---|---|---|
| `profile.intro` (accueil) | « clairs, rapides et accessibles… une facette de mon travail » | « je fais surtout du développement web : du front-end en JavaScript et Vue.js, et du Node.js côté serveur. Chaque planète de ce système mène à une rubrique du portfolio. » |
| `about.paragraphs[4]` | « la rigueur, la sécurité et le respect des délais » | « à soigner mon travail et à finir dans les temps », avec le clin d'œil toit / fondations |
| `experience` (toiture) | « respect des délais et des consignes de sécurité » | « Chantiers de toiture en équipe, avec le travail en hauteur et les règles de sécurité qui vont avec. » |
| Carte « Rigueur & endurance » | même trio | « Rester concentré jusqu'à la fin d'une longue journée de chantier, et tenir sur un projet qui dure plusieurs mois. » |
| `AboutView.vue`, `lead` | « qui je suis, ce que j'aime construire et le chemin parcouru » | « qui je suis et mon parcours. » |
| Handball | « on gagne ensemble, on perd ensemble » | phrase sur la communication en défense |
| Course à pied | « La régularité bat le talent. » | « Je sors courir régulièrement et j'essaie d'aller un peu plus loin ou un peu plus vite à chaque fois. » |

☐ Si tu veux faire encore mieux : ajoute un vrai détail perso au handball (poste, club, niveau) et à la course (distance, objectif). Claude ne les connaît pas, donc rien n'a été inventé.

---

## 3. Libellés (§6.2)

- ✅ 3.1 Cartes « Planète précédente / Prochaine destination » : c'était déjà corrigé dans le code (`NextDestination.vue` affiche la rubrique en gros et le nom spatial en petit). Seul le site en ligne était en retard : réglé par le point 1.1.
- ✅ 3.2 Page Contact : « Secteur » remplacé par « Localisation ».

---

## 4. GitHub (§7.4, note 2)

- ✅ 4.1 `README.md` à jour : « Centres d'intérêt » au lieu de « profil », veille en mini-blog, une page par projet, Formspree, lien du site, hébergement GitHub Pages.
- ☐ 4.2 Dépôts des SAÉ (`EthanRTZ/SAE_S3`, `EthanRTZ/SAE_2.126`) : README faibles. Si tu as le temps, demande à Ethan au moins un paragraphe de présentation et la commande de lancement.
- ☐ 4.3 Formspree : fais un envoi de test depuis le site en ligne et clique sur le mail de confirmation, sinon le formulaire ne transmet rien.

---

## 5. Ce qui est déjà conforme

| Critère des consignes | État |
|---|---|
| Site codé soi-même, responsive (§2, §4) | Vue 3 + Vite, vérifié à 375 px |
| Nom de domaine court et sérieux (§5) | `noe-sonet.github.io` |
| Mots-clés dans le titre et la description (§5) | `index.html` |
| Navigation : menu flottant, clavier, liens soulignés (§6.2, §9.1) | Fait en section 7 |
| Vitesse (§6.3) | PageSpeed 99 à 100, images en WebP, lazy load |
| À propos avec photo, ton sérieux, clin d'œil (§7.1) | Fait |
| Projets avec stage, contexte, captures, liens (§7.2) | 4 projets, dont le stage |
| Compétences techniques et personnelles (§7.3, §9.3) | Page Compétences + « Mes points forts » |
| Formation (§9.3) | Dans À propos |
| Veille en blog (§9.3) | 3 articles, une page chacun |
| Contact : formulaire, mail, GitHub, message d'accueil (§7.4) | Fait |
| CV PDF avec lien vers le portfolio (§7.5, §9.3) | Fait |
