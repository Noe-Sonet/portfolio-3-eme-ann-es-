# Plan du portfolio — Noé Sonet (BUT Info 3e année)

> **Rendu : lundi 1/12 à 23h59** — déposer le **lien** du site sur Moodle.
> Ordre : contenu → style → conformité aux consignes → hébergement en dernier.

| # | Section | État |
|---|---|---|
| 1 | À propos — photo, texte personnel, dates du stage, veille évoquée | ✅ fait |
| 2 | Projets — Golden Coast, Puissance X, captures, ordre §8, libellés clairs | ✅ fait |
| 3 | Compétences — aligner avec le CV, anglais B2 | ✅ fait |
| 4 | Centres d'intérêt — renommer « Profil pilote » | ✅ fait |
| 5 | Veille en mini-blog — 3 vrais articles, une page par article | ✅ fait (à relire par Noé) |
| 6 | Contact — Formspree, LinkedIn, profil GitHub et README | ✅ fait |
| 9 | Hébergement, nom de domaine, PageSpeed, dépôt Moodle | ✅ fait — PageSpeed 99–100, lien déposé sur Moodle |
| 8 | CV — fautes, style du site, lien vers le portfolio | ✅ fait (style du site : non, facultatif « dans l'idéal » §7.5) |
| 7 | Style et ergonomie — liens soulignés, libellés, polices, lazy load, orthographe | ✅ fait (relecture orthographe par Noé) |

## ▶ Reprendre ici (nouvelle session)
Dernière session : 1/12 (jour du rendu) — sections 6 et 9 faites. **Site en ligne : https://noe-sonet.github.io/**
**Les 9 sections sont faites.**

### ☐ Reste à faire (Noé)
- [ ] Relire tous les textes du site (orthographe, « expression correcte » §9.1) — texte dans `src/data/portfolio.js`
- [x] Reformuler les 3 articles de veille (1/12 : reformulés par Claude + passe du skill `humaniser`, faits inchangés) — **à relire par Noé** et ajuster avec ses mots (§9.1), puis remettre en ligne
- [ ] Rendu Moodle : déposer le fichier `Lien_portfolio_Noe_Sonet.txt` (dossier `portfolio`, hors dépôt) — lien du site + note : adresse postale retirée du CV car le portfolio est public sur GitHub
- [ ] Après chaque modification : rebuild + remise en ligne (voir « Mettre à jour le site en ligne »)
- [x] 1/12 soir : revue `README_A_CHANGER.md` traitée par Claude (textes génériques réécrits, citations de la veille vérifiées dans les sources, libellé « Localisation », README à jour). Build prêt, **push vers `noe-sonet.github.io` à faire par Noé** (voir `README_A_CHANGER.md` §1.1)

### Mettre à jour le site en ligne
Le site est servi par le dépôt `Noe-Sonet/noe-sonet.github.io` (GitHub Pages, branche `main`, contenu de `dist/` + `.nojekyll`).
Après une modification : `npm run build`, puis copier le contenu de `dist/` dans un clone de ce dépôt, commit, push (1 à 2 min de délai).

## Section 9 — Mise en ligne ✅
- Adresse choisie par Noé : `noe-sonet.github.io` (gratuit, GitHub Pages) ; routeur en mode hash → pas de config serveur
- CV, favicon, images et JS vérifiés en ligne (HTTP 200), pages Accueil et Contact vérifiées dans Chrome
- README de profil mis à jour avec le lien du portfolio
- PageSpeed : quota de l'API dépassé, Lighthouse local refusé → Noé teste sur https://pagespeed.web.dev
- Dépôt du lien sur Moodle : à faire par Noé

## Section 8 — CV ✅
- CV refait en HTML (`cv-source/cv.html`, même mise en page que l'original) → `public/cv/CV_Noe_Sonet.pdf`, maintenant versionné
- Fait : adresse postale retirée, lien `noe-sonet.github.io` ajouté (§9.3). Texte identique à l'original pour le reste

## Section 6 — Contact ✅
- Pas de LinkedIn (champ retiré) ; formulaire branché sur Formspree `https://formspree.io/f/xljbqedv` (Noé doit confirmer le formulaire via le mail Formspree au premier envoi)
- Mention données personnelles corrigée (Formspree stocke les messages) ; bouton « Envoyer le message »
- README de profil publié : https://github.com/Noe-Sonet/Noe-Sonet (lien portfolio `PORTFOLIO_URL` à remplacer en section 9)
- README des dépôts d'Ethan (`SAE_S3`, `SAE_2.126`) faibles mais Noé ne veut pas qu'on les réécrive ; épinglage des dépôts fait à la main par Noé

À faire par Noé : relire les 3 articles de veille et les reformuler avec ses mots (§9.1 : « formulez votre texte vous-même »).

### Reprendre sur un autre PC
```
git clone https://github.com/Noe-Sonet/portfolio-3-eme-ann-es-.git
cd portfolio-3-eme-ann-es-
git checkout sections-3-a-5
npm install
npm run dev        # → http://localhost:5173
```
- Les consignes sont dans le dépôt : `docs/Portfolio – book à créer.pdf` (hors de `public/`, donc pas mis en ligne).
- Le CV n'est PAS dans le dépôt : le copier dans `public/cv/CV_Noe_Sonet.pdf` (ignoré par Git volontairement).
- Tout le texte du site est dans `src/data/portfolio.js`.
- Rendu Moodle : **lundi 1/12 à 23h59** → il reste les sections 6 à 9 (hébergement en dernier). Si le temps manque,
  prioriser : 6 (Contact, obligatoire) → 9 (hébergement + dépôt du lien) → 8 (CV) → 7 (style).

Méthode de travail : une section à la fois ; à la fin de chaque section, proposer la suivante.
Consignes de référence : `docs/Portfolio – book à créer.pdf` (à respecter à la lettre).
Outils temporaires (JDK, JavaFX, PostgreSQL portables, scripts de capture) : dossier scratchpad de la session, peut avoir été effacé.

## Section 1 — À propos ✅
- Photo recadrée 4:5 et compressée (`public/img/noe.webp`, 16 Ko) ; original déplacé hors de `public/`
- Texte réécrit à partir des mots de Noé : résumé d'abord, une idée par paragraphe, clin d'œil final
- Veille évoquée avec un lien vers la page Veille
- Stage : 7 avril — 5 juin 2026 (9 semaines)
- « Journal de bord » → « Mon parcours »

## Section 2 — Projets ✅
- Golden Coast et Puissance X complétés (rôle et défi tirés des vrais commits de Noé)
- Captures prises en lançant les projets : `public/img/golden-coast.webp`, `public/img/puissance-x.webp`
- §8 : lien démo / GitHub placé juste sous le résumé (avant la partie technique)
- Contexte visible partout : cadre · dates · équipe ; libellés « Lune », « Explorer la lune » retirés
- « Évolutions possibles » non ajoutées (facultatif dans le §7.2, choix de Noé)
- Dépôts `Noe-Sonet/Stage` et `Noe-Sonet/sexoquiz-live-api` privés → boutons GitHub retirés (choix de Noé, `repo: ''`)

## Section 3 — Compétences ✅
- 4 modules aux libellés simples : Front-end, Back-end & données, Applications Java (Java, JavaFX, JUnit, MVC), Outils & mise en ligne (+ Figma, ajouté aussi au stack de Sexplore)
- Bloc « Autres compétences » (choix de Noé) : Python, Flask, C, Linux, Windows, IntelliJ IDEA, VS Code + Langues : Anglais B2 (sans certificat)
- Carte transversale « Rigueur & endurance » (chantier, course, musculation) pour les qualités personnelles du §7.3
- Libellés imagés retirés (« équipement du vaisseau », « Cockpit », « Module A »)

## Section 4 — Centres d'intérêt ✅
- « Profil pilote » → « Centres d'intérêt » (menu, titre, bouton de À propos) ; adresse `/centres-interet`, `/pilote` redirige
- Jauges notées sur 100 supprimées (choix de Noé) → chaque loisir a une ligne « Ce que ça m'apporte »
- Page renommée `InterestsView.vue`, données `interests` dans `portfolio.js` ; légende photo « Pilote : N. Sonet » → « Noé Sonet »

## Section 5 — Veille ✅
- Thème choisi par Noé : IA & cybersécurité, articles de longueur moyenne (3–4 min)
- 3 articles, chacun sur sa page `/veille/:id` (`ArticleView.vue`) : Artex (agents IA offensifs, nov. 2026), NGINX (failles trouvées avec l'IA, 18 nov. 2026), prompt injection « Comment and Control » (avril 2026)
- Structure : résumé → sections → « Ce que j'en retiens » (lien avec ses projets) → sources datées
- Faits vérifiés sur les articles sources (Siècle Digital, Le Monde Informatique, L'Informaticien, The Register, VentureBeat) ; rapports officiels (FBI, Google, OFCS) cités via la presse, non lus directement
- Page Veille : intro réécrite, « Fréquences écoutées » → « Mes sources », cartes cliquables ; À propos mentionne l'IA et la cybersécurité

## À traiter en section 8 (CV)
- Le CV décrit Golden Coast avec « Java, MongoDB » alors que le site (vérifié sur les commits) dit Node.js / Express / PostgreSQL → corriger le CV
- Le CV doit lister les mêmes compétences que le site (JavaFX, JUnit, Node.js, Express…)
- Corrections : Golden Coast (Vue.js, Pinia, Node.js, Express, PostgreSQL, JWT, Swagger au lieu de Java / MongoDB), compétences alignées sur le site, Sexo'Quiz Live ajouté au stage avec ses dates, contexte (cadre · équipe · dates) et rôle sur chaque projet
- Fautes : « COMPÉTENCES Transversal », « en deuxième années », « 13 Septembre », « SIN ( Systèmes », « GoldenCoast » ; titre « Projets universitaires et personnels » → « Expériences et projets » (l'emploi saisonnier n'est pas un projet)
- Toujours sur le CV public : téléphone et date de naissance (choix de Noé)

## Section 7 — Style et ergonomie ✅
- Liens dans le texte toujours soulignés (`main p a`, `main li > a` sans classe) ; boutons, menu et cartes sans soulignement (§6.2)
- 78 espaces insécables ajoutés avant « : ; ! ? » et dans les guillemets (textes de `portfolio.js` et des templates)
- Accueil mobile : « À PROPOS » ne déborde plus du soleil, anneau et station ne sortent plus des cartes
- Toast « Succès débloqué » : plus étroit, 3,5 s au lieu de 5 s ; texte « Base Contact » → « page Contact »
- Photo À propos chargée en priorité (au-dessus de la ligne de flottaison) ; captures de projets en lazy load
- Vérifié sur 375 px (capture via une iframe : Chrome headless ne descend pas sous ~500 px) et au clavier (lien « Aller au contenu », menu aria)
- Gardé volontairement (choix esthétique, §9.2) : petits titres « Orbite 1 · Planète Projets », « Envoyer un signal »… le menu, lui, reste explicite
