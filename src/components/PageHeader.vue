<script setup>
import { computed } from 'vue'
import PlanetSphere from './PlanetSphere.vue'
import { planetById } from '../data/portfolio.js'

const props = defineProps({
  planet: { type: String, required: true },
  title: { type: String, default: '' }, // par défaut : nom classique de la section
  lead: { type: String, default: '' },
})
const p = computed(() => planetById(props.planet))
</script>

<template>
  <header class="ph">
    <div class="ph__text">
      <p class="hud-label ph__coords">
        <span class="ph__blink" aria-hidden="true"></span>
        {{ p.coords }} · {{ p.name }}
      </p>
      <h1 class="ph__title">{{ title || p.section }}</h1>
      <p v-if="lead" class="ph__lead">{{ lead }}</p>
      <slot />
    </div>
    <div class="ph__planet">
      <PlanetSphere
        :color="p.color"
        :glow="p.glow"
        :size="150"
        :ringed="p.ringed"
        :station="p.station"
        :sun="p.id === 'soleil'"
      />
    </div>
  </header>
</template>

<style scoped>
.ph {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 32px;
  margin-bottom: clamp(40px, 6vw, 72px);
}
.ph__coords {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}
.ph__blink {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
  animation: blink 1.6s ease-in-out infinite;
}
@keyframes blink {
  50% {
    opacity: 0.25;
  }
}
.ph__title {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 6vw, 3.6rem);
  font-weight: 800;
  letter-spacing: 0.01em;
  margin-bottom: 14px;
}
.ph__lead {
  max-width: 640px;
  font-size: 1.15rem;
  color: var(--ink-soft);
  margin: 0;
}
.ph__planet {
  padding: 30px 60px;
  animation: float 7s ease-in-out infinite;
}
@keyframes float {
  50% {
    transform: translateY(-10px);
  }
}

@media (max-width: 720px) {
  .ph {
    grid-template-columns: 1fr;
  }
  .ph__planet {
    order: -1;
    padding: 10px 40px;
    justify-self: start;
    transform-origin: left;
  }
  .ph__planet :deep(.sphere) {
    --s: 84px !important;
  }
}
</style>
