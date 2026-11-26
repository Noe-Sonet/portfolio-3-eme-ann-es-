// ─────────────────────────────────────────────────────────────
//  CONTENU DU PORTFOLIO — « Système Noé »
//  Tout le texte du site est ici : pas besoin de toucher aux
//  pages pour modifier le contenu.
//  Les champs marqués « TODO » sont à compléter / vérifier.
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: 'Noé',
  lastName: 'Sonet',
  role: 'Développeur web junior',
  tagline: 'Système Noé',
  location: 'Belfort · Franche-Comté',
  intro:
    "Étudiant en BUT Informatique, je conçois des sites et des applications web clairs, rapides et accessibles. Bienvenue dans mon système : chaque planète vous présente une facette de mon travail.",
  availability: 'Stage de 14 à 16 semaines · dès le 11 janvier 2027',
  email: 'noe.sonet@edu.univ-fcomte.fr',
  github: 'https://github.com/Noe-Sonet/',
  linkedin: '', // TODO : URL LinkedIn
  cv: 'cv/CV_Noe_Sonet.pdf',
}

// ── Les planètes = les pages du site ──────────────────────────
// name    : nom « spatial »          section : nom classique (lisible)
// orbit   : 0 = soleil, puis du plus proche au plus éloigné
// angle   : position de départ sur l'orbite (degrés)
// period  : durée d'une révolution (secondes)
export const planets = [
  {
    id: 'soleil',
    path: '/a-propos',
    name: 'Le Soleil',
    section: 'À propos',
    color: '#ffb347',
    glow: '#ff7b00',
    orbit: 0,
    size: 1,
    coords: 'Centre du système',
    teaser: 'Qui je suis et mon parcours.',
  },
  {
    id: 'projets',
    path: '/projets',
    name: 'Planète Projets',
    section: 'Projets',
    color: '#9a8cff',
    glow: '#5b45ff',
    orbit: 1,
    angle: 20,
    period: 60,
    size: 0.62,
    ringed: true,
    coords: 'Orbite 1',
    teaser: 'Mes réalisations, dont mon stage.',
  },
  {
    id: 'arsenal',
    path: '/competences',
    name: 'Arsenal',
    section: 'Compétences',
    color: '#4fd1ff',
    glow: '#0a84c6',
    orbit: 2,
    angle: 160,
    period: 85,
    size: 0.5,
    coords: 'Orbite 2',
    teaser: 'Techniques et transversales, reliées à mes projets.',
  },
  {
    id: 'endurance',
    path: '/pilote',
    name: 'Endurance',
    section: 'Profil pilote',
    color: '#ff8a65',
    glow: '#d9411e',
    orbit: 3,
    angle: 280,
    period: 110,
    size: 0.46,
    coords: 'Orbite 3',
    teaser: 'Sport, jeux vidéo et savoir-être.',
  },
  {
    id: 'radar',
    path: '/veille',
    name: 'Station Radar',
    section: 'Veille',
    color: '#5eead4',
    glow: '#0f9d8a',
    orbit: 4,
    angle: 60,
    period: 140,
    size: 0.4,
    station: true,
    coords: 'Orbite 4',
    teaser: 'Les transmissions tech que je capte.',
  },
  {
    id: 'contact',
    path: '/contact',
    name: 'Base Contact',
    section: 'Contact',
    color: '#f9a8d4',
    glow: '#db2777',
    orbit: 5,
    angle: 210,
    period: 170,
    size: 0.44,
    coords: 'Orbite 5',
    teaser: 'Envoyez-moi un signal.',
  },
]

export const planetById = (id) => planets.find((p) => p.id === id)

// ── À propos (Le Soleil) ──────────────────────────────────────
export const about = {
  // TODO : relire et ajuster avec tes propres mots
  paragraphs: [
    "Je m'appelle Noé, j'ai 20 ans et je suis en troisième année de BUT Informatique à l'IUT Nord Franche-Comté, à Belfort, parcours Réalisation d'applications. Je me spécialise dans le développement web.",
    "Ce qui me plaît : partir d'un besoin concret, le transformer en interface simple à utiliser, et voir des gens s'en servir. Pendant mon stage chez Sexploration by N, j'ai été le seul développeur du projet : du cahier des charges à la mise en ligne, en passant par la documentation pour que le dirigeant puisse le reprendre sans moi.",
  ],
  softSkills: ['Autonomie', 'Travail en équipe', 'Rigueur', 'Curiosité', 'Communication'],
  education: [
    {
      period: '2024 — 2027',
      title: 'BUT Informatique',
      place: 'IUT Nord Franche-Comté · Belfort',
      detail: "Parcours Réalisation d'applications : conception, développement, validation",
    },
    {
      period: '2024',
      title: 'Baccalauréat STI2D — spécialité SIN',
      place: 'Lycée Raoul Follereau',
      detail: "Systèmes d'Information et Numérique",
    },
  ],
  experience: [
    {
      period: 'Avril — mai 2026', // TODO : vérifier les dates exactes du stage
      title: 'Stage de développement web',
      place: 'Sexploration by N · Luze',
      detail: 'Création de Sexplore, plateforme de jeux de cartes interactifs, et de Sexo\'Quiz Live.',
      link: '/projets/sexplore',
    },
    {
      period: '2023 — 2026 · étés',
      title: 'Emploi saisonnier — toiture & terrasse',
      place: 'Beaume Toiture Terrasse SARL',
      detail: 'Travail en équipe sur chantier, respect des délais et des consignes de sécurité.',
    },
  ],
}

// ── Projets (Planète Projets → chaque projet est une lune) ───
// stack : noms EXACTS des compétences de la page Compétences
//         (c'est ce qui relie automatiquement compétences ↔ projets)
export const projects = [
  {
    id: 'sexplore',
    title: 'Sexplore',
    short: 'Sexplore',
    moon: 'Lune I',
    context: 'Stage de 2e année',
    client: 'Sexploration by N (Luze)',
    period: 'Avril — mai 2026', // TODO : vérifier
    team: 'Seul, avec le dirigeant',
    status: 'En ligne',
    featured: true,
    summary:
      "Transformer trois jeux de cartes physiques (Sexo'Quiz, Sexotitude Game et Sexo'Act) en jeux interactifs jouables en ligne, directement sur le site de l'entreprise.",
    features: [
      'Cartes interactives : on répond au recto, le verso affiche la réponse et une explication',
      'Contenus des cartes stockés en JSON, modifiables sans toucher au code',
      'Affichage adapté au téléphone, à la tablette et à l’ordinateur',
      'Version gratuite (10 premières cartes) et version complète réservée aux abonnés',
      'Intégration au site existant (e-monsite) en respectant son identité visuelle',
    ],
    challenges:
      "Le dirigeant avait une idée précise du résultat, mais pas de cadre technique : j'ai rédigé avec lui un cahier des charges pour transformer cette idée en fonctionnalités concrètes. Côté technique, le plus difficile a été de garder la carte, les réponses et le texte du verso lisibles sur petit écran. J'ai rendu le placement des réponses paramétrable dans le JSON (top, left, width, gap) et ajusté le CSS responsive carte par carte.",
    role:
      "Seul développeur du projet : cadrage et cahier des charges, maquettes Figma, développement, tests, intégration sur e-monsite, mise en ligne, puis rédaction d'une documentation de reprise pour que le dirigeant puisse gérer le site en autonomie.",
    stack: ['HTML', 'CSS', 'JavaScript', 'JSON', 'Responsive design', 'Git / GitHub', 'e-monsite'],
    image: 'img/sexplore.webp',
    imageAlt:
      "Capture annotée de la plateforme Sexplore : page de présentation des trois jeux, page de jeu gratuite, et fenêtre invitant à passer à la version payante",
    demo: 'https://www.sexploration.fr',
    demoLabel: 'Voir le site de l’entreprise',
    repo: 'https://github.com/Noe-Sonet/Stage',
  },
  {
    id: 'sexoquiz-live',
    title: "Sexo'Quiz Live",
    short: 'Quiz Live',
    moon: 'Lune II',
    context: 'Stage de 2e année',
    client: 'Sexploration by N (Luze)',
    period: 'Mai 2026',
    team: 'Seul',
    status: 'En ligne',
    featured: true,
    summary:
      "Une version « grand écran » de Sexo'Quiz pour animer des parties en groupe, façon Kahoot : l'animateur projette les questions, les équipes répondent depuis leur téléphone.",
    features: [
      'Les équipes rejoignent la partie avec un code ou un QR code',
      "Choix d'un nom d'équipe et d'un avatar",
      'Interface animateur protégée par mot de passe',
      'Questions chronométrées et tableau des scores en direct',
      'Hébergé en ligne sur Render',
    ],
    challenges:
      "Passer d'une page interactive à un système multi-joueurs. Le serveur Node.js (sans framework ni base de données) garde l'état de la partie en mémoire : équipes, question en cours, chrono et scores. Les écrans des joueurs et de l'animateur sont mis à jour instantanément grâce aux Server-Sent Events, sans avoir à recharger la page.",
    role:
      "Conception et développement complets : serveur et API, interfaces joueur et animateur, déploiement sur Render. J'ai aussi rédigé un manuel technique et une version vulgarisée pour que le projet puisse être repris.",
    stack: ['Node.js', 'API REST', 'JavaScript', 'HTML', 'CSS', 'JSON', 'Render', 'Git / GitHub'],
    image: 'img/sexoquiz-live.webp',
    imageAlt:
      "Capture annotée de Sexo'Quiz Live : interface joueur pour rejoindre la partie, interface animateur avec code et QR code, et tableau des scores",
    demo: 'https://sexoquiz-live.onrender.com',
    demoLabel: 'Tester le quiz en ligne',
    repo: 'https://github.com/Noe-Sonet/sexoquiz-live-api',
  },
  {
    id: 'golden-coast',
    title: 'Golden Coast Festival',
    short: 'Golden Coast',
    moon: 'Lune III',
    context: 'Projet universitaire · SAÉ S3',
    client: 'IUT Nord Franche-Comté',
    period: 'Sept. 2025 — avril 2026',
    team: 'Équipe de 4',
    status: 'Livré',
    summary:
      "Application web complète pour un festival : billetterie, réservation de services, carte des emplacements, avis des festivaliers, espace prestataires et tableau de bord pour les organisateurs.",
    features: [
      'API REST documentée avec Swagger',
      'Authentification sécurisée (JWT, mots de passe chiffrés) et gestion des rôles',
      'Panier, paiement et suivi des réservations',
      'Carte interactive des emplacements du festival',
      'Site bilingue français / anglais',
      'Statistiques pour les organisateurs',
    ],
    challenges: '', // TODO : un problème rencontré (ex. synchronisation panier / API, travail à 4 sur Git…)
    role:
      "Principalement le front-end en Vue.js : page d'accueil (carrousel, filtres, carte), page d'informations, panier et paiement, page d'avis, réservation du terrain de basket et pied de page. J'ai aussi corrigé le système d'inscription et la gestion des utilisateurs.",
    stack: ['Vue.js', 'Pinia', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Express', 'API REST', 'SQL / PostgreSQL', 'JWT', 'Swagger', 'Git / GitHub'],
    image: '', // TODO : capture d'écran → public/img/golden-coast.webp
    imageAlt: '',
    demo: '',
    repo: 'https://github.com/EthanRTZ/SAE_S3', // TODO : vérifier que le dépôt est public
  },
  {
    id: 'puissance-x',
    title: 'Puissance X',
    short: 'Puissance X',
    moon: 'Lune IV',
    context: 'Projet universitaire',
    client: 'IUT Nord Franche-Comté',
    period: '2025', // TODO
    team: 'Équipe', // TODO
    status: 'Livré',
    summary:
      'Jeu de Puissance X avec un bot qui choisit ses coups grâce à un algorithme, et une interface graphique réactive.',
    features: ['Bot / IA de jeu', 'Règles configurables', 'Interface graphique'],
    challenges: '', // TODO
    role: '', // TODO
    stack: ['Java'], // TODO : vérifier
    image: '',
    imageAlt: '',
    demo: '',
    repo: '',
  },
]

export const projectById = (id) => projects.find((p) => p.id === id)

// ── Compétences techniques (Arsenal = équipement du vaisseau) ─
// Les projets associés sont calculés automatiquement à partir du
// champ « stack » de chaque projet : il suffit que le nom corresponde.
// Une compétence utilisée dans aucun projet n'est pas affichée.
export const skills = [
  {
    module: 'A',
    title: 'Front-end',
    subtitle: 'Cockpit & interfaces',
    items: ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'Pinia', 'Responsive design'],
  },
  {
    module: 'B',
    title: 'Back-end & données',
    subtitle: 'Moteurs & soute',
    items: ['Node.js', 'Express', 'API REST', 'JSON', 'SQL / PostgreSQL', 'JWT', 'Java'],
  },
  {
    module: 'C',
    title: 'Outils & déploiement',
    subtitle: 'Instruments de bord',
    items: ['Git / GitHub', 'Swagger', 'Render', 'e-monsite'],
  },
]

// ── Compétences transversales ─────────────────────────────────
// Ici les projets sont indiqués à la main (champ « projects »).
export const softSkills = [
  {
    icon: 'target',
    title: 'Analyse des besoins',
    text: "Écouter une demande, la reformuler et en faire un cahier des charges avec des objectifs clairs.",
    projects: ['sexplore'],
  },
  {
    icon: 'chart',
    title: 'Gestion de projet',
    text: 'Découper le travail, suivre l’avancement semaine après semaine et gérer les priorités.',
    projects: ['sexplore', 'golden-coast'],
  },
  {
    icon: 'chat',
    title: 'Communication professionnelle',
    text: 'Échanger régulièrement avec un client, présenter l’avancement et intégrer ses retours.',
    projects: ['sexplore', 'sexoquiz-live'],
  },
  {
    icon: 'team',
    title: 'Travail en équipe',
    text: 'Se répartir les tâches à plusieurs, travailler sur le même dépôt Git et s’entraider.',
    projects: ['golden-coast'],
    extra: 'Handball depuis 6 ans',
  },
  {
    icon: 'compass',
    title: 'Autonomie & initiative',
    text: "Seul développeur dans une petite structure : chercher des solutions et proposer des idées, comme Sexo'Quiz Live.",
    projects: ['sexplore', 'sexoquiz-live'],
  },
  {
    icon: 'doc',
    title: 'Documentation & vulgarisation',
    text: 'Expliquer un projet avec des mots simples pour qu’une personne non technique puisse le reprendre.',
    projects: ['sexplore', 'sexoquiz-live'],
  },
  {
    icon: 'rocket',
    title: 'Mise en ligne & livraison',
    text: 'Livrer une version réellement utilisable, vérifier le parcours utilisateur et la mettre en production.',
    projects: ['sexplore', 'sexoquiz-live'],
  },
]

// ── Profil pilote (Endurance = centres d'intérêt) ─────────────
// value sur 100 : c'est un clin d'œil, pas une mesure scientifique.
export const pilot = {
  class: 'Développeur web',
  level: 'BUT 3',
  stats: [
    { label: "Esprit d'équipe", value: 90, source: 'Handball depuis 6 ans' },
    { label: 'Endurance', value: 80, source: 'Course à pied + 4 étés sur chantier' },
    { label: 'Discipline', value: 85, source: 'Musculation, régularité' },
    { label: 'Curiosité', value: 88, source: 'Veille tech quotidienne' },
    { label: 'Résolution de problèmes', value: 82, source: 'Jeux vidéo… et bugs' },
  ],
  hobbies: [
    {
      icon: 'hand',
      title: 'Handball',
      since: 'depuis 6 ans',
      text: 'Le collectif avant tout : on gagne ensemble, on perd ensemble, et on communique en permanence.',
    },
    {
      icon: 'run',
      title: 'Course à pied',
      since: 'depuis 1 an',
      text: 'Progresser un peu à chaque sortie. La régularité bat le talent.',
    },
    {
      icon: 'gym',
      title: 'Musculation',
      since: 'depuis 1 an',
      text: 'Un programme, un suivi, des objectifs mesurables : presque de la gestion de projet.',
    },
    {
      icon: 'game',
      title: 'Jeux vidéo',
      since: 'depuis toujours',
      text: "Ce qui m'a donné envie de comprendre comment fonctionnent les programmes.",
    },
  ],
}

// ── Veille (Station Radar = transmissions captées) ───────────
export const articles = [
  {
    id: 'tx-001',
    date: '2026-11',
    tag: 'À rédiger',
    title: 'Titre du premier article de veille',
    excerpt: "TODO : un sujet tech qui t'a marqué récemment (Reddit, newsletters…).",
    url: '',
  },
  {
    id: 'tx-002',
    date: '2026-11',
    tag: 'À rédiger',
    title: 'Titre du deuxième article',
    excerpt: 'TODO : résumé en deux lignes.',
    url: '',
  },
  {
    id: 'tx-003',
    date: '2026-11',
    tag: 'À rédiger',
    title: 'Titre du troisième article',
    excerpt: 'TODO : résumé en deux lignes.',
    url: '',
  },
]

export const watchSources = ['Reddit (r/webdev, r/programming, r/vuejs)', 'Newsletters tech', 'GitHub Trending'] // TODO : préciser
