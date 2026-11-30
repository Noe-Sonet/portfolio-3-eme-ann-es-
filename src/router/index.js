import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { visit, unlock } from '../store/exploration.js'
import { planetById, projects, articles } from '../data/portfolio.js'

// Historique « hash » (/#/projets) : fonctionne sur n'importe quel
// hébergement statique (GitHub Pages, Netlify…) sans configuration,
// donc aucun lien cassé au rechargement d'une page.
const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Carte du système' } },
  {
    path: '/a-propos',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: { planet: 'soleil' },
  },
  {
    path: '/projets',
    name: 'projects',
    component: () => import('../views/ProjectsView.vue'),
    meta: { planet: 'projets' },
  },
  {
    path: '/projets/:id',
    name: 'project',
    component: () => import('../views/ProjectDetailView.vue'),
    meta: { planet: 'projets' },
    beforeEnter: (to) => (projects.some((p) => p.id === to.params.id) ? true : { name: 'not-found' }),
  },
  {
    path: '/competences',
    name: 'skills',
    component: () => import('../views/SkillsView.vue'),
    meta: { planet: 'arsenal' },
  },
  {
    path: '/centres-interet',
    name: 'interests',
    component: () => import('../views/InterestsView.vue'),
    meta: { planet: 'endurance' },
  },
  // Ancienne adresse de la page : on redirige pour ne casser aucun lien
  { path: '/pilote', redirect: '/centres-interet' },
  {
    path: '/veille',
    name: 'watch',
    component: () => import('../views/WatchView.vue'),
    meta: { planet: 'radar' },
  },
  {
    path: '/veille/:id',
    name: 'article',
    component: () => import('../views/ArticleView.vue'),
    meta: { planet: 'radar' },
    beforeEnter: (to) => (articles.some((a) => a.id === to.params.id) ? true : { name: 'not-found' }),
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/ContactView.vue'),
    meta: { planet: 'contact' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: { title: 'Perdu dans l’espace' },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const planet = planetById(to.meta.planet)
  let title = to.meta.title
  if (planet) title = planet.section
  if (to.name === 'project') {
    title = projects.find((p) => p.id === to.params.id)?.title ?? title
    unlock('lunes')
  }
  if (to.name === 'article') {
    title = articles.find((a) => a.id === to.params.id)?.title ?? title
  }
  document.title = `${title} — Noé Sonet, développeur web junior`
  visit(to.meta.planet)
})

export default router
