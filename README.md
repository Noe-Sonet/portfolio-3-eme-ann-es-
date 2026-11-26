# Système Noé — Portfolio de Noé Sonet

Portfolio de **Noé Sonet**, étudiant en BUT Informatique (IUT Nord Franche-Comté, Belfort) et développeur web junior.
Je recherche un **stage de 14 à 16 semaines à partir du 11 janvier 2027**.

Le site est présenté comme un système solaire : le soleil, c'est la page « À propos », et chaque planète correspond à une rubrique (projets, compétences, profil, veille, contact).

## Fonctionnalités

- Système solaire interactif en CSS : les orbites se mettent en pause au survol, au clavier ou avec un bouton
- Une page par rubrique (Vue Router), avec un effet de transition entre les pages
- Compétences reliées automatiquement aux projets où elles ont été utilisées, avec un filtre par projet
- Succès à débloquer en visitant les planètes, sauvegardés dans le navigateur
- Responsive, navigable au clavier, compatible avec l'option « réduire les animations »
- Formulaire de contact avec validation des champs

## Technologies

Vue 3 · Vue Router · Vite · HTML · CSS (sans framework) · JavaScript

## Lancer le projet

```bash
npm install
npm run dev       # serveur de développement → http://localhost:5173
npm run build     # version de production dans dist/
npm run preview   # prévisualiser la version de production
```

## Modifier le contenu

Tout le texte du site se trouve dans [`src/data/portfolio.js`](src/data/portfolio.js).

## Structure

```text
src/
├── assets/main.css        styles globaux (thème spatial)
├── components/            système solaire, planètes, en-tête, etc.
├── data/portfolio.js      contenu du site
├── directives/reveal.js   apparition au défilement
├── router/index.js        une route par planète
├── store/exploration.js   planètes visitées et succès
└── views/                 une page par rubrique
```
