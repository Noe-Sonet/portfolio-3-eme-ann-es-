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
| 6 | Contact — Formspree, LinkedIn, profil GitHub et README | ⏳ suivante |
| 7 | Style et ergonomie — liens soulignés, libellés, polices, lazy load, orthographe | à faire |
| 8 | CV — fautes, style du site, lien vers le portfolio | à faire |
| 9 | Hébergement, nom de domaine, PageSpeed, dépôt Moodle | à faire |

## ▶ Reprendre ici (nouvelle session)
Dernière session : 30/11 au soir — sections 3, 4 et 5 terminées et poussées sur la branche `sections-3-a-5`.
**Prochaine étape : section 6 (Contact).** Infos à demander à Noé au démarrage :
1. URL de son profil LinkedIn (s'il en a un ; sinon on retire le champ `linkedin`)
2. Créer un compte Formspree gratuit → récupérer l'identifiant du formulaire (`https://formspree.io/f/xxxxxx`)
3. Profil GitHub `Noe-Sonet` : README de profil + README clairs sur les dépôts liés (§7.4, note 2)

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

## À traiter en section 7 (style)
- Typographie française : espace insécable avant « : » (un « : » se retrouve en début de ligne dans les articles)
- Vérifier le rendu à 360–390 px dans les outils du navigateur (Chrome headless ne descend pas sous ~500 px, capture non fiable)
- Le toast « Succès débloqué » recouvre la fiche technique pendant quelques secondes (§9.2)

## À traiter en section 8 (CV)
- Le CV décrit Golden Coast avec « Java, MongoDB » alors que le site (vérifié sur les commits) dit Node.js / Express / PostgreSQL → corriger le CV
- Le CV doit lister les mêmes compétences que le site (JavaFX, JUnit, Node.js, Express…)
