<script setup>
import PageHeader from '../components/PageHeader.vue'
import NextDestination from '../components/NextDestination.vue'
import { pilot, profile, planetById } from '../data/portfolio.js'

const planet = planetById('endurance')

// Pictogrammes au trait
const icons = {
  hand: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3.5 9.5c3 1 6 .5 8.5-2 M20.5 14.5c-3-1-6-.5-8.5 2 M8 4.5c1 3 .5 7-2 10 M16 19.5c-1-3-.5-7 2-10',
  run: 'M13 4a2 2 0 1 0 0 .1 M7 21l3-6 3 2v5 M10 15l1-5 4 2 3-1 M11 10L8 9l-2 3',
  gym: 'M3 10v4 M6 7v10 M18 7v10 M21 10v4 M6 12h12',
  game: 'M6 9h12a4 4 0 0 1 4 4v1a3 3 0 0 1-5.5 1.7L15 14H9l-1.5 1.7A3 3 0 0 1 2 14v-1a4 4 0 0 1 4-4z M7 11v3 M5.5 12.5h3 M16 12h.01 M18 13.5h.01',
}
</script>

<template>
  <div class="page" :style="{ '--accent': planet.color }">
    <div class="container">
      <PageHeader
        planet="endurance"
        lead="Ce qui me définit en dehors du code : le sport, les jeux vidéo et les qualités qu'ils m'ont apportées."
      />

      <div class="pilot">
        <!-- Fiche personnage -->
        <section class="sheet panel panel--hud" aria-labelledby="fiche-pilote" v-reveal>
          <header class="sheet__head">
            <div class="sheet__avatar" aria-hidden="true">NS</div>
            <div>
              <h2 id="fiche-pilote" class="sheet__name">{{ profile.firstName }} {{ profile.lastName }}</h2>
              <p class="sheet__class mono">
                Classe : {{ pilot.class }} · Niveau : {{ pilot.level }}
              </p>
            </div>
          </header>

          <h3 class="sheet__h mono">Statistiques</h3>
          <ul class="stats">
            <li v-for="s in pilot.stats" :key="s.label" class="stat">
              <div class="stat__top">
                <span class="stat__label">{{ s.label }}</span>
                <span class="stat__val mono">{{ s.value }}</span>
              </div>
              <div
                class="stat__bar"
                role="meter"
                :aria-label="s.label"
                aria-valuemin="0"
                aria-valuemax="100"
                :aria-valuenow="s.value"
              >
                <span class="stat__fill" :style="{ width: s.value + '%' }"></span>
              </div>
              <p class="stat__src">{{ s.source }}</p>
            </li>
          </ul>
          <p class="sheet__disclaimer">Des valeurs données avec un clin d'œil, pas un test scientifique.</p>
        </section>

        <!-- Centres d'intérêt -->
        <section aria-labelledby="interets">
          <h2 id="interets" class="section-h">Centres d'intérêt</h2>
          <ul class="hobbies">
            <li v-for="(h, i) in pilot.hobbies" :key="h.title" class="hobby panel" v-reveal="i * 80">
              <svg class="hobby__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path :d="icons[h.icon]" />
              </svg>
              <div>
                <h3 class="hobby__title">
                  {{ h.title }} <span class="hobby__since mono">{{ h.since }}</span>
                </h3>
                <p class="hobby__text">{{ h.text }}</p>
              </div>
            </li>
          </ul>
        </section>
      </div>

      <NextDestination planet="endurance" />
    </div>
  </div>
</template>

<style scoped>
.pilot {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(28px, 4vw, 48px);
  align-items: start;
}

.sheet {
  padding: clamp(20px, 3vw, 30px);
}
.sheet__head {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 20px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--line);
}
.sheet__avatar {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  border-radius: 14px;
  border: 2px solid var(--accent);
  font: 800 1.2rem var(--font-display);
  color: var(--accent);
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 20%, transparent), transparent 70%);
}
.sheet__name {
  margin: 0;
  font-size: 1.4rem;
}
.sheet__class {
  margin: 2px 0 0;
  font-size: 0.8rem;
  color: var(--ink-soft);
}
.sheet__h {
  margin: 0 0 14px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--accent);
}
.stats {
  list-style: none;
  margin: 0;
  padding: 0;
}
.stat {
  margin-bottom: 16px;
}
.stat__top {
  display: flex;
  justify-content: space-between;
  font-weight: 600;
}
.stat__val {
  color: var(--accent);
}
.stat__bar {
  height: 10px;
  margin: 6px 0 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  overflow: hidden;
}
.stat__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 60%, #000), var(--accent));
  box-shadow: 0 0 12px var(--accent);
  transform-origin: left;
  animation: fill 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.stat:nth-child(2) .stat__fill { animation-delay: 0.1s; }
.stat:nth-child(3) .stat__fill { animation-delay: 0.2s; }
.stat:nth-child(4) .stat__fill { animation-delay: 0.3s; }
.stat:nth-child(5) .stat__fill { animation-delay: 0.4s; }
@keyframes fill {
  from {
    transform: scaleX(0);
  }
}
.stat__src {
  margin: 0;
  font-size: 0.85rem;
  color: var(--ink-soft);
}
.sheet__disclaimer {
  margin: 8px 0 0;
  font-size: 0.78rem;
  font-style: italic;
  color: var(--ink-soft);
}

.hobbies {
  display: grid;
  gap: 14px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.hobby {
  display: flex;
  gap: 18px;
  padding: 20px;
}
.hobby__icon {
  width: 46px;
  height: 46px;
  padding: 10px;
  flex-shrink: 0;
  border-radius: 12px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
}
.hobby__title {
  margin: 0 0 4px;
  font-size: 1.1rem;
}
.hobby__since {
  font-size: 0.72rem;
  font-weight: 400;
  color: var(--accent);
}
.hobby__text {
  margin: 0;
  color: var(--ink-soft);
  font-size: 0.95rem;
}

@media (max-width: 900px) {
  .pilot {
    grid-template-columns: 1fr;
  }
}
</style>
