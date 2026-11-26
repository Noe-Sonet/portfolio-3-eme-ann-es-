<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projects, softSkills, planetById } from '../data/portfolio.js'

const route = useRoute()
const planet = planetById('projets')
const project = computed(() => projects.find((p) => p.id === route.params.id))
const soft = computed(() => softSkills.filter((s) => s.projects.includes(route.params.id)))
const others = computed(() => projects.filter((p) => p.id !== route.params.id))
</script>

<template>
  <div v-if="project" class="page" :style="{ '--accent': planet.color }">
    <div class="container">
      <RouterLink to="/projets" class="back mono">← Retour à la Planète Projets</RouterLink>

      <header class="pd__head">
        <p class="hud-label">
          {{ project.moon }} · {{ project.context }}
          <span v-if="project.featured" class="badge">Stage</span>
        </p>
        <h1 class="pd__title">{{ project.title }}</h1>
        <p class="pd__summary">{{ project.summary }}</p>
      </header>

      <div class="pd">
        <div class="pd__main">
          <figure class="pd__visual panel">
            <img
              v-if="project.image"
              :src="project.image"
              :alt="project.imageAlt || `Capture d'écran du projet ${project.title}`"
              width="1280"
              height="960"
            />
            <div v-else class="pd__ph mono" aria-hidden="true">Capture d'écran à venir</div>
          </figure>

          <section v-if="project.features?.length" class="pd__block" aria-labelledby="fonc">
            <h2 id="fonc" class="pd__h2">Fonctionnalités principales</h2>
            <ul class="checks">
              <li v-for="f in project.features" :key="f">{{ f }}</li>
            </ul>
          </section>

          <section class="pd__block" aria-labelledby="defis">
            <h2 id="defis" class="pd__h2">Défis rencontrés &amp; solutions</h2>
            <p v-if="project.challenges">{{ project.challenges }}</p>
            <p v-else class="todo">À compléter : un problème concret rencontré et comment tu l'as résolu.</p>
          </section>

          <section class="pd__block" aria-labelledby="role">
            <h2 id="role" class="pd__h2">Mon rôle</h2>
            <p v-if="project.role">{{ project.role }}</p>
            <p v-else class="todo">À compléter : ce que tu as fait personnellement.</p>
          </section>

          <section v-if="soft.length" class="pd__block" aria-labelledby="transv">
            <h2 id="transv" class="pd__h2">Compétences transversales mobilisées</h2>
            <ul class="soft-list">
              <li v-for="s in soft" :key="s.title">
                <strong>{{ s.title }}</strong> — {{ s.text }}
              </li>
            </ul>
          </section>
        </div>

        <!-- Fiche technique -->
        <aside class="pd__side panel panel--hud" aria-labelledby="fiche">
          <h2 id="fiche" class="pd__side-title mono">Fiche technique</h2>
          <dl class="specs">
            <div><dt>Cadre</dt><dd>{{ project.context }}</dd></div>
            <div><dt>Client</dt><dd>{{ project.client }}</dd></div>
            <div><dt>Date</dt><dd>{{ project.period }}</dd></div>
            <div><dt>Équipe</dt><dd>{{ project.team }}</dd></div>
            <div><dt>Statut</dt><dd class="ok">{{ project.status }}</dd></div>
          </dl>

          <h3 class="pd__side-title mono">Technologies</h3>
          <ul class="tags">
            <li v-for="t in project.stack" :key="t" class="tag">{{ t }}</li>
          </ul>
          <p class="pd__skills-link">
            <RouterLink to="/competences">Toutes mes compétences →</RouterLink>
          </p>

          <div class="pd__links">
            <a v-if="project.demo" class="btn btn--primary" :href="project.demo" target="_blank" rel="noopener">
              {{ project.demoLabel || 'Voir le projet en ligne' }}<span class="sr-only"> (nouvel onglet)</span>
            </a>
            <a v-if="project.repo" class="btn btn--ghost" :href="project.repo" target="_blank" rel="noopener">
              Code sur GitHub<span class="sr-only"> (nouvel onglet)</span>
            </a>
            <p v-if="!project.demo && !project.repo" class="todo">Liens (démo / GitHub) à ajouter.</p>
          </div>
        </aside>
      </div>

      <nav class="moons" aria-label="Autres projets">
        <h2 class="pd__h2">Autres lunes à explorer</h2>
        <ul>
          <li v-for="o in others" :key="o.id">
            <RouterLink :to="`/projets/${o.id}`" class="moon panel">
              <span class="moon__dot" aria-hidden="true"></span>
              <span>
                <strong>{{ o.title }}</strong>
                <span class="moon__ctx mono">{{ o.context }}</span>
              </span>
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.back {
  display: inline-block;
  margin-bottom: 28px;
  padding: 8px 0;
  font-size: 0.85rem;
  color: var(--accent);
}
.pd__head {
  max-width: 760px;
  margin-bottom: 40px;
}
.badge {
  margin-left: 8px;
  padding: 1px 8px;
  border-radius: 4px;
  background: var(--sun);
  color: var(--sun-ink);
}
.pd__title {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 6vw, 3.4rem);
  font-weight: 800;
  margin: 10px 0 14px;
}
.pd__summary {
  font-size: 1.18rem;
  color: var(--ink-soft);
  margin: 0;
}

.pd {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: clamp(24px, 4vw, 48px);
  align-items: start;
}
.pd__visual {
  margin: 0 0 40px;
  overflow: hidden;
}
.pd__visual img {
  width: 100%;
  height: auto;
}
.pd__ph {
  aspect-ratio: 16 / 9;
  display: grid;
  place-items: center;
  color: var(--ink-soft);
  font-size: 0.85rem;
  background: radial-gradient(ellipse at 50% 120%, color-mix(in srgb, var(--accent) 25%, transparent), transparent 70%);
}
.pd__block {
  margin-bottom: 36px;
}
.pd__h2 {
  font-size: 1.35rem;
  margin-bottom: 14px;
}
.checks {
  list-style: none;
  margin: 0;
  padding: 0;
}
.checks li {
  position: relative;
  padding-left: 28px;
  margin-bottom: 8px;
}
.checks li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--ok);
  font-weight: 700;
}
.soft-list {
  margin: 0;
  padding-left: 20px;
  color: var(--ink-soft);
}
.soft-list li {
  margin-bottom: 8px;
}
.soft-list strong {
  color: var(--ink);
}
.pd__skills-link {
  margin: 12px 0 0;
  font-size: 0.9rem;
}
.todo {
  padding: 10px 14px;
  border: 1px dashed var(--line-strong);
  border-radius: 10px;
  font-size: 0.9rem;
  font-style: italic;
  color: var(--ink-soft);
}

.pd__side {
  position: sticky;
  top: calc(var(--header-h) + 20px);
  padding: 24px;
}
.pd__side-title {
  margin: 0 0 12px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--accent);
}
.specs {
  margin: 0 0 24px;
}
.specs div {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 9px 0;
  border-bottom: 1px dashed var(--line);
}
.specs dt {
  color: var(--ink-soft);
  font-size: 0.9rem;
}
.specs dd {
  margin: 0;
  font-weight: 600;
  text-align: right;
}
.specs .ok {
  color: var(--ok);
}
.pd__links {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 24px;
}
.pd__links .todo {
  margin: 0;
}

.moons {
  margin-top: clamp(48px, 7vw, 80px);
}
.moons ul {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.moon {
  display: flex;
  align-items: center;
  gap: 14px;
  height: 100%;
  padding: 16px 18px;
  color: var(--ink);
  transition: border-color 0.2s, transform 0.2s;
}
.moon:hover {
  text-decoration: none;
  border-color: var(--accent);
  transform: translateY(-3px);
}
.moon__dot {
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #fff8, transparent 35%), radial-gradient(circle, #d7d9e8, #7c80a0);
  box-shadow: inset -4px -4px 8px rgba(0, 0, 0, 0.5);
}
.moon strong {
  display: block;
}
.moon__ctx {
  font-size: 0.72rem;
  color: var(--ink-soft);
}

@media (max-width: 900px) {
  .pd {
    grid-template-columns: 1fr;
  }
  .pd__side {
    position: static;
  }
  .moons ul {
    grid-template-columns: 1fr;
  }
}
</style>
