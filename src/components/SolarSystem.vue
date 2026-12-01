<script setup>
// Système solaire interactif : le soleil (À propos) au centre,
// chaque planète = une page. Les orbites tournent en CSS pur.
// - pause au survol / au focus clavier + bouton pause (accessibilité)
// - positions fixes si « réduire les animations » est activé
import { ref, computed } from 'vue'
import PlanetSphere from './PlanetSphere.vue'
import { planets } from '../data/portfolio.js'
import { exploration } from '../store/exploration.js'

const sun = planets.find((p) => p.orbit === 0)
const orbiting = planets.filter((p) => p.orbit > 0)

// Rayon de chaque orbite en % de la taille du système
const radius = (orbit) => 13 + orbit * 7.2

const paused = ref(false)
const target = ref(null) // planète survolée / focus clavier
const shown = computed(() => target.value ?? null)
</script>

<template>
  <div class="system-wrap">
    <div class="system" :class="{ 'is-paused': paused }">
      <!-- Orbites + planètes -->
      <div
        v-for="p in orbiting"
        :key="p.id"
        class="orbit"
        :style="{
          '--r': radius(p.orbit) + '%',
          '--a': p.angle + 'deg',
          '--t': p.period + 's',
          '--c': p.color,
          '--k': p.size,
        }"
      >
        <div class="orbit__arm">
          <RouterLink
            :to="p.path"
            class="planet"
            :class="{ 'is-target': target?.id === p.id }"
            :aria-label="`${p.section} — ${p.name}`"
            @mouseenter="target = p"
            @mouseleave="target = null"
            @focus="target = p"
            @blur="target = null"
          >
            <span class="planet__upright">
              <PlanetSphere
                :color="p.color"
                :glow="p.glow"
                :size="Math.round(p.size * 72)"
                :ringed="p.ringed"
                :station="p.station"
                class="planet__sphere"
              />
              <span class="planet__label" aria-hidden="true">
                {{ p.section }}
                <span v-if="exploration.visited.includes(p.id)" class="planet__seen">✓</span>
              </span>
            </span>
          </RouterLink>
        </div>
      </div>

      <!-- Le soleil = À propos -->
      <RouterLink
        :to="sun.path"
        class="sun"
        :aria-label="`${sun.section} — ${sun.name}`"
        @mouseenter="target = sun"
        @mouseleave="target = null"
        @focus="target = sun"
        @blur="target = null"
      >
        <PlanetSphere :color="sun.color" :glow="sun.glow" :size="120" sun class="sun__sphere" />
        <span class="sun__label" aria-hidden="true">À propos</span>
      </RouterLink>
    </div>

    <!-- Panneau HUD : info sur la cible -->
    <div class="hud panel" aria-live="polite">
      <template v-if="shown">
        <p class="hud__kicker mono" :style="{ color: shown.color }">◎ Cible verrouillée · {{ shown.coords }}</p>
        <p class="hud__title">{{ shown.name }} <span>· {{ shown.section }}</span></p>
        <p class="hud__text">{{ shown.teaser }}</p>
      </template>
      <template v-else>
        <p class="hud__kicker mono">◎ Radar actif</p>
        <p class="hud__text">Survolez ou sélectionnez une planète pour voir sa destination.</p>
      </template>
    </div>

    <button class="pause" type="button" :aria-pressed="paused" @click="paused = !paused">
      <span aria-hidden="true">{{ paused ? '▶' : '❚❚' }}</span>
      {{ paused ? 'Relancer les orbites' : 'Mettre en pause' }}
    </button>
  </div>
</template>

<style scoped>
.system-wrap {
  position: relative;
  width: 100%;
}
.system {
  --sys: min(100%, 76vh, 720px);
  position: relative;
  width: var(--sys);
  aspect-ratio: 1;
  margin-inline: auto;
  container-type: inline-size;
}

/* Orbite : cercle centré, de rayon --r */
.orbit {
  position: absolute;
  left: calc(50% - var(--r));
  top: calc(50% - var(--r));
  width: calc(var(--r) * 2);
  height: calc(var(--r) * 2);
  border-radius: 50%;
  border: 1px dashed color-mix(in srgb, var(--c) 35%, transparent);
  pointer-events: none;
}
/* Bras tournant : porte la planète en haut */
.orbit__arm {
  position: absolute;
  inset: 0;
  transform: rotate(var(--a));
  animation: orbit var(--t) linear infinite;
}
@keyframes orbit {
  from { transform: rotate(var(--a)); }
  to { transform: rotate(calc(var(--a) + 360deg)); }
}
.planet {
  position: absolute;
  left: 50%;
  top: 0;
  transform: translate(-50%, -50%);
  pointer-events: auto;
  color: var(--ink);
  border-radius: 50%;
}
.planet:hover {
  text-decoration: none;
}
/* Contre-rotation : la planète et son texte restent à l'endroit */
.planet__upright {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  transform: rotate(calc(-1 * var(--a)));
  animation: counter var(--t) linear infinite;
}
@keyframes counter {
  from { transform: rotate(calc(-1 * var(--a))); }
  to { transform: rotate(calc(-1 * var(--a) - 360deg)); }
}
.planet__sphere {
  /* taille proportionnelle au système (unité de conteneur) */
  --s: calc(var(--k) * 10cqw) !important;
  transition: transform 0.25s, filter 0.25s;
}
.planet:hover .planet__sphere,
.planet:focus-visible .planet__sphere,
.planet.is-target .planet__sphere {
  transform: scale(1.25);
  filter: brightness(1.2) drop-shadow(0 0 12px var(--c));
}
.planet__label {
  position: absolute;
  top: 100%;
  margin-top: 6px;
  padding: 2px 10px;
  border-radius: 999px;
  background: rgba(6, 9, 20, 0.75);
  border: 1px solid color-mix(in srgb, var(--c) 45%, transparent);
  font-size: 0.82rem;
  font-weight: 600;
  white-space: nowrap;
}
.planet__seen {
  color: var(--ok);
  margin-left: 2px;
}
.planet:focus-visible {
  outline-offset: 6px;
}

/* Pause : survol du système, focus clavier ou bouton */
.system:hover .orbit__arm,
.system:hover .planet__upright,
.system:focus-within .orbit__arm,
.system:focus-within .planet__upright,
.system.is-paused .orbit__arm,
.system.is-paused .planet__upright {
  animation-play-state: paused;
}

/* Soleil */
.sun {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 17%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: var(--sun-ink);
}
.sun:hover {
  text-decoration: none;
}
.sun__sphere {
  --s: 100% !important;
  position: absolute;
  inset: 0;
  transition: transform 0.3s;
}
.sun:hover .sun__sphere,
.sun:focus-visible .sun__sphere {
  transform: scale(1.08);
}
.sun__label {
  position: relative;
  font-family: var(--font-display);
  font-size: clamp(0.6rem, 1.6vw, 0.85rem);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

/* HUD */
.hud {
  max-width: 420px;
  margin: 8px auto 0;
  padding: 14px 18px;
  min-height: 96px;
}
.hud p {
  margin: 0;
}
.hud__kicker {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--hud);
  margin-bottom: 4px !important;
}
.hud__title {
  font-weight: 700;
  font-size: 1.05rem;
}
.hud__title span {
  font-weight: 400;
  color: var(--ink-soft);
}
.hud__text {
  font-size: 0.92rem;
  color: var(--ink-soft);
}

.pause {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 12px auto 0;
  min-height: 40px;
  padding: 6px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: transparent;
  color: var(--ink-soft);
  font: 500 0.8rem var(--font-mono);
  cursor: pointer;
}
.pause:hover {
  color: var(--ink);
  border-color: var(--hud);
}

/* Petits écrans : étiquettes masquées (la liste des destinations
   sous le système prend le relais) */
@media (max-width: 640px) {
  .sun__label {
    font-size: 0.5rem;
    letter-spacing: 0;
  }
  .planet__label {
    display: none;
  }
  .hud {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .orbit__arm,
  .planet__upright {
    animation: none !important;
  }
  .pause {
    display: none;
  }
}
</style>
