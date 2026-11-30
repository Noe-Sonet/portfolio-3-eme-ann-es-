<script setup>
import { ref, computed } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import NextDestination from '../components/NextDestination.vue'
import { skills, softSkills, otherSkills, languages, projects, projectById, planetById } from '../data/portfolio.js'

const planet = planetById('arsenal')

// Une couleur par projet (pastilles + filtre)
const moonColors = ['#ffb347', '#f9a8d4', '#9a8cff', '#7ef0b0', '#5eead4', '#ff8a65']
const colorOf = (id) => moonColors[projects.findIndex((p) => p.id === id) % moonColors.length]

// Compétence technique → projets qui l'utilisent (d'après project.stack)
const projectsFor = (skill) => projects.filter((p) => p.stack.includes(skill))

// Filtre « voir les compétences d'un projet »
const selected = ref(null)
const selectedProject = computed(() => (selected.value ? projectById(selected.value) : null))
function toggle(id) {
  selected.value = selected.value === id ? null : id
}
// On n'affiche que les compétences utilisées dans au moins un projet,
// et, si un projet est sélectionné, uniquement celles de ce projet.
const visibleModules = computed(() =>
  skills
    .map((m) => ({
      ...m,
      items: m.items.filter((s) =>
        selected.value ? selectedProject.value.stack.includes(s) : projectsFor(s).length > 0,
      ),
    }))
    .filter((m) => m.items.length > 0),
)
const visibleSoft = computed(() =>
  softSkills.filter((s) => !selected.value || s.projects.includes(selected.value)),
)

const counts = computed(() => {
  if (!selectedProject.value) return null
  const tech = visibleModules.value.reduce((n, m) => n + m.items.length, 0)
  return { tech, soft: visibleSoft.value.length }
})

// Pictogrammes au trait pour les compétences transversales
const icons = {
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 12h.01',
  chart: 'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
  chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z M8 12h.01 M12 12h.01 M16 12h.01',
  team: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21v-1a6 6 0 0 1 12 0v1 M17 11a3 3 0 1 0 0-6 M22 21v-1a5 5 0 0 0-4-4.9',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M15.5 8.5l-2 5-5 2 2-5z',
  doc: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z M14 3v6h6 M8 13h8 M8 17h5',
  rocket: 'M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2 M9 13l2 2 M14 4c3-1 6-1 6-1s0 3-1 6l-6 6-5-5z M15 9h.01',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4',
}
</script>

<template>
  <div class="page" :style="{ '--accent': planet.color }">
    <div class="container">
      <PageHeader
        planet="arsenal"
        lead="Les langages, outils et qualités que j'ai mis en pratique. Pour chaque compétence, vous voyez dans quels projets je l'ai réellement utilisée : cliquez sur un projet pour l'ouvrir."
      />

      <!-- Filtre par projet -->
      <div class="filter panel" role="group" aria-labelledby="filter-label">
        <p id="filter-label" class="filter__label mono">Afficher les compétences d'un projet</p>
        <div class="filter__btns">
          <button
            type="button"
            class="fbtn"
            :class="{ 'is-on': !selected }"
            :aria-pressed="!selected"
            @click="selected = null"
          >
            Toutes
          </button>
          <button
            v-for="p in projects"
            :key="p.id"
            type="button"
            class="fbtn"
            :class="{ 'is-on': selected === p.id }"
            :style="{ '--m': colorOf(p.id) }"
            :aria-pressed="selected === p.id"
            @click="toggle(p.id)"
          >
            <span class="dot" aria-hidden="true"></span>
            {{ p.short }}
          </button>
        </div>
        <p class="filter__status" aria-live="polite">
          <template v-if="counts">
            <strong>{{ selectedProject.title }}</strong> : {{ counts.tech }} compétences techniques et
            {{ counts.soft }} transversales mobilisées.
            <RouterLink :to="`/projets/${selectedProject.id}`">Voir le projet →</RouterLink>
          </template>
          <template v-else>Toutes les compétences sont affichées.</template>
        </p>
      </div>

      <!-- Compétences techniques -->
      <section aria-labelledby="tech-title" class="block">
        <h2 id="tech-title" class="section-h">Compétences techniques</h2>
        <div class="modules">
          <section
            v-for="(m, i) in visibleModules"
            :key="m.title"
            class="module panel panel--hud"
            :aria-labelledby="`mod-${i}`"
          >
            <header class="module__head">
              <span class="module__id mono" aria-hidden="true">{{ m.module }}</span>
              <div>
                <h3 :id="`mod-${i}`" class="module__title">{{ m.title }}</h3>
                <p class="module__sub mono">{{ m.subtitle }}</p>
              </div>
            </header>

            <ul class="skills">
              <li v-for="s in m.items" :key="s" class="skill">
                <span class="skill__name">{{ s }}</span>
                <span class="skill__where">
                  <RouterLink
                    v-for="p in projectsFor(s)"
                    :key="p.id"
                    :to="`/projets/${p.id}`"
                    class="chip"
                    :class="{ 'is-current': selected === p.id }"
                    :style="{ '--m': colorOf(p.id) }"
                  >
                    <span class="dot" aria-hidden="true"></span>{{ p.short }}
                  </RouterLink>
                </span>
              </li>
            </ul>
          </section>
        </div>
      </section>

      <!-- Compétences transversales -->
      <section aria-labelledby="soft-title" class="block">
        <h2 id="soft-title" class="section-h">Compétences transversales</h2>
        <p class="block__lead">
          Ce que l'on ne voit pas dans le code, mais qui fait avancer un projet. Elles viennent de mon stage,
          des projets en équipe à l'IUT, du sport et de mes étés sur les chantiers.
        </p>
        <ul class="softs">
          <li v-for="s in visibleSoft" :key="s.title" class="soft panel">
            <svg class="soft__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path :d="icons[s.icon]" />
            </svg>
            <h3 class="soft__title">{{ s.title }}</h3>
            <p class="soft__text">{{ s.text }}</p>
            <p class="soft__where">
              <RouterLink
                v-for="id in s.projects"
                :key="id"
                :to="`/projets/${id}`"
                class="chip"
                :class="{ 'is-current': selected === id }"
                :style="{ '--m': colorOf(id) }"
              >
                <span class="dot" aria-hidden="true"></span>{{ projectById(id).short }}
              </RouterLink>
              <span v-for="e in s.extras" :key="e" class="chip chip--course">{{ e }}</span>
            </p>
          </li>
        </ul>
      </section>

      <!-- Autres compétences et langues (sans lien avec un projet du site) -->
      <section v-if="!selected" aria-labelledby="other-title" class="block">
        <h2 id="other-title" class="section-h">Autres compétences</h2>
        <p class="block__lead">{{ otherSkills.lead }}</p>
        <div class="others">
          <div v-for="g in otherSkills.groups" :key="g.title" class="other panel">
            <h3 class="other__title">{{ g.title }}</h3>
            <ul class="tags">
              <li v-for="s in g.items" :key="s" class="tag">{{ s }}</li>
            </ul>
          </div>
          <div class="other panel">
            <h3 class="other__title">Langues</h3>
            <ul class="langs">
              <li v-for="l in languages" :key="l.name">
                <strong>{{ l.name }}</strong> <span class="tag">{{ l.level }}</span>
                <span class="langs__detail">{{ l.detail }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <NextDestination planet="arsenal" />
    </div>
  </div>
</template>

<style scoped>
.block {
  margin-top: clamp(40px, 6vw, 64px);
}
.block__lead {
  max-width: 680px;
  margin-top: -8px;
  color: var(--ink-soft);
}

/* Filtre */
.filter {
  position: sticky;
  top: calc(var(--header-h) + 8px);
  z-index: 5;
  padding: 16px 20px;
  background: rgba(12, 17, 38, 0.92);
}
.filter__label {
  margin: 0 0 10px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--accent);
}
.filter__btns {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.fbtn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 6px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  font: 600 0.9rem var(--font-sans);
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s;
}
.fbtn:hover {
  border-color: var(--m, var(--accent));
}
.fbtn.is-on {
  border-color: var(--m, var(--accent));
  background: color-mix(in srgb, var(--m, var(--accent)) 20%, transparent);
}
.filter__status {
  margin: 10px 0 0;
  font-size: 0.9rem;
  color: var(--ink-soft);
}
.filter__status strong {
  color: var(--ink);
}

.dot {
  width: 9px;
  height: 9px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--m);
  box-shadow: 0 0 6px var(--m);
}

/* Modules techniques */
.modules {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(16px, 2.5vw, 22px);
  align-items: start;
}
.module {
  padding: 22px;
}
.module__head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}
.module__id {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border: 2px solid var(--accent);
  border-radius: 12px;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--accent);
  box-shadow: inset 0 0 14px -4px var(--accent);
}
.module__title {
  margin: 0;
  font-size: 1.2rem;
}
.module__sub {
  margin: 0;
  font-size: 0.7rem;
  color: var(--ink-soft);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.skills {
  list-style: none;
  margin: 0;
  padding: 0;
}
.skill {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 8px;
  margin-inline: -8px;
  border-radius: 8px;
  border-bottom: 1px dashed var(--line);
  transition: opacity 0.25s, background-color 0.25s;
}
.skill:last-child {
  border-bottom: 0;
}
.skill__name {
  font-weight: 600;
}
.skill__where,
.soft__where {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 10px;
  border: 1px solid color-mix(in srgb, var(--m) 50%, transparent);
  border-radius: 999px;
  font: 500 0.75rem/1.6 var(--font-mono);
  color: var(--ink);
  background: color-mix(in srgb, var(--m) 10%, transparent);
  transition: background-color 0.2s;
}
.chip:hover {
  text-decoration: none;
  background: color-mix(in srgb, var(--m) 28%, transparent);
}
.chip--course {
  border-color: var(--line-strong);
  background: transparent;
  color: var(--ink-soft);
}

/* Projet sélectionné dans le filtre : sa pastille ressort */
.chip.is-current {
  border-color: var(--m);
  background: color-mix(in srgb, var(--m) 30%, transparent);
  font-weight: 600;
}

/* Transversales */
.softs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.soft {
  display: flex;
  flex-direction: column;
  padding: 20px;
  transition: opacity 0.25s, border-color 0.25s;
}
.soft__icon {
  width: 44px;
  height: 44px;
  padding: 10px;
  margin-bottom: 12px;
  border-radius: 12px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
}
.soft__title {
  margin: 0 0 6px;
  font-size: 1.05rem;
}
.soft__text {
  flex: 1;
  margin: 0 0 14px;
  font-size: 0.92rem;
  color: var(--ink-soft);
}
.soft__where {
  margin: 0;
}

/* Autres compétences */
.others {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.other {
  padding: 20px;
}
.other__title {
  margin: 0 0 12px;
  font-size: 1.05rem;
}
.tags,
.langs {
  list-style: none;
  margin: 0;
  padding: 0;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tag {
  display: inline-block;
  padding: 2px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  font: 500 0.85rem/1.6 var(--font-mono);
  color: var(--ink);
}
.langs__detail {
  display: block;
  margin-top: 6px;
  font-size: 0.92rem;
  color: var(--ink-soft);
}

@media (max-width: 1050px) {
  .softs,
  .others {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 640px) {
  .modules,
  .softs,
  .others {
    grid-template-columns: 1fr;
  }
  .filter {
    position: static;
  }
}
</style>
