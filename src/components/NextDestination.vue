<script setup>
// Liens « destination précédente / suivante » en bas de chaque page :
// on peut parcourir tout le portfolio sans repasser par le menu.
import { computed } from 'vue'
import PlanetSphere from './PlanetSphere.vue'
import { planets } from '../data/portfolio.js'

const props = defineProps({
  planet: { type: String, required: true },
})

const index = computed(() => planets.findIndex((p) => p.id === props.planet))
const prev = computed(() => planets[(index.value - 1 + planets.length) % planets.length])
const next = computed(() => planets[(index.value + 1) % planets.length])
</script>

<template>
  <nav class="dest" aria-label="Navigation entre les planètes">
    <RouterLink class="dest__card dest__card--prev panel" :to="prev.path">
      <span class="dest__dir mono">← Planète précédente</span>
      <span class="dest__row">
        <PlanetSphere :color="prev.color" :glow="prev.glow" :size="36" :ringed="prev.ringed" :station="prev.station" :sun="prev.id === 'soleil'" :spin="false" />
        <span>
          <strong>{{ prev.section }}</strong>
          <span class="dest__name">{{ prev.name }}</span>
        </span>
      </span>
    </RouterLink>

    <RouterLink class="dest__card dest__card--next panel" :to="next.path">
      <span class="dest__dir mono">Prochaine destination →</span>
      <span class="dest__row">
        <PlanetSphere :color="next.color" :glow="next.glow" :size="36" :ringed="next.ringed" :station="next.station" :sun="next.id === 'soleil'" :spin="false" />
        <span>
          <strong>{{ next.section }}</strong>
          <span class="dest__name">{{ next.name }}</span>
        </span>
      </span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.dest {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: clamp(56px, 8vw, 96px);
}
.dest__card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px 22px;
  color: var(--ink);
  transition: border-color 0.2s, transform 0.2s;
}
.dest__card:hover {
  text-decoration: none;
  border-color: var(--accent);
  transform: translateY(-3px);
}
.dest__card--next {
  text-align: right;
  align-items: flex-end;
}
.dest__card--next .dest__row {
  flex-direction: row-reverse;
}
.dest__dir {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--ink-soft);
}
.dest__row {
  display: flex;
  align-items: center;
  gap: 14px;
}
.dest__row strong {
  display: block;
  font-size: 1.15rem;
}
.dest__name {
  font: 0.78rem var(--font-mono);
  color: var(--ink-soft);
}

@media (max-width: 560px) {
  .dest {
    grid-template-columns: 1fr;
  }
}
</style>
