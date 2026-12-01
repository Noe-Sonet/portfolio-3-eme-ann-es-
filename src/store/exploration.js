// Suivi de l'exploration : planètes visitées + succès débloqués.
// Sauvegardé dans le navigateur du visiteur (localStorage), avec
// try/catch car le stockage peut être bloqué (navigation privée…).
import { reactive, computed } from 'vue'
import { planets } from '../data/portfolio.js'

const KEY = 'systeme-noe:exploration'

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* stockage indisponible : on repart de zéro */
  }
  return null
}

const saved = load()

export const exploration = reactive({
  visited: saved?.visited ?? [],
  unlocked: saved?.unlocked ?? [],
  toast: null, // succès à afficher
})

function save() {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({ visited: exploration.visited, unlocked: exploration.unlocked }),
    )
  } catch {
    /* rien de grave */
  }
}

export const achievements = {
  decollage: { title: 'Décollage', text: 'Première planète visitée.' },
  lunes: { title: 'Cartographe', text: "Vous avez exploré la fiche détaillée d'un projet." },
  signal: { title: 'Signal émis', text: 'Merci pour votre message !' },
  explorateur: {
    title: 'Explorateur du système',
    text: 'Toutes les planètes visitées. Mon CV est à télécharger sur la page Contact.',
  },
}

let toastTimer
export function unlock(id) {
  if (exploration.unlocked.includes(id)) return
  exploration.unlocked.push(id)
  save()
  exploration.toast = { id, ...achievements[id] }
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (exploration.toast = null), 3500)
}

export function dismissToast() {
  exploration.toast = null
}

export function visit(planetId) {
  if (!planetId || exploration.visited.includes(planetId)) return
  exploration.visited.push(planetId)
  save()
  if (exploration.visited.length === 1) unlock('decollage')
  if (planets.every((p) => exploration.visited.includes(p.id))) unlock('explorateur')
}

export const visitedCount = computed(() => exploration.visited.length)
export const totalPlanets = planets.length
