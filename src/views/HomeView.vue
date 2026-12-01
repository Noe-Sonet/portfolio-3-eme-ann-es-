<script setup>
import SolarSystem from '../components/SolarSystem.vue'
import PlanetSphere from '../components/PlanetSphere.vue'
import { planets, profile } from '../data/portfolio.js'
import { exploration } from '../store/exploration.js'
</script>

<template>
  <div class="home">
    <section class="hero container" aria-labelledby="hero-title">
      <div class="hero__text">
        <p class="hero__status mono">
          <span class="dot" aria-hidden="true"></span>
          {{ profile.availability }}
        </p>
        <h1 id="hero-title" class="hero__title">
          <span class="hero__name">{{ profile.firstName }} {{ profile.lastName }}</span>
          <span class="hero__role">{{ profile.role }}</span>
        </h1>
        <p class="hero__intro">{{ profile.intro }}</p>
        <div class="hero__cta">
          <RouterLink class="btn btn--primary" to="/projets">Voir mes projets</RouterLink>
          <a class="btn btn--ghost" :href="profile.cv" download>Télécharger mon CV</a>
        </div>
      </div>

      <div class="hero__system">
        <SolarSystem />
      </div>
    </section>

    <!-- Liste des destinations : accès direct et lisible (mobile, clavier, recruteur pressé) -->
    <section class="dests container" aria-labelledby="dests-title">
      <h2 id="dests-title" class="dests__title">
        <span class="hud-label">Carte des destinations</span>
        Tout le portfolio en un coup d'œil
      </h2>
      <ul class="dests__grid">
        <li v-for="p in planets" :key="p.id">
          <RouterLink :to="p.path" class="dest panel" :style="{ '--c': p.color }">
            <PlanetSphere
              :color="p.color"
              :glow="p.glow"
              :size="52"
              :ringed="p.ringed"
              :station="p.station"
              :sun="p.id === 'soleil'"
              :spin="false"
            />
            <span class="dest__txt">
              <span class="dest__section">{{ p.section }}</span>
              <span class="dest__name mono">{{ p.name }}</span>
              <span class="dest__teaser">{{ p.teaser }}</span>
            </span>
            <span v-if="exploration.visited.includes(p.id)" class="dest__seen mono">✓ Visitée</span>
          </RouterLink>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.home {
  padding-top: calc(var(--header-h) + 24px);
  padding-bottom: clamp(64px, 8vw, 96px);
}
.hero {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  align-items: center;
  gap: clamp(24px, 4vw, 56px);
  min-height: calc(100svh - var(--header-h) - 24px);
  max-width: 1360px;
}

.hero__status {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 22px;
  padding: 6px 14px;
  border: 1px solid rgba(126, 240, 176, 0.4);
  border-radius: 999px;
  font-size: 0.8rem;
  color: var(--ok);
  background: rgba(126, 240, 176, 0.06);
}
.dot {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--ok);
  animation: ping 2s infinite;
}
@keyframes ping {
  0% { box-shadow: 0 0 0 0 rgba(126, 240, 176, 0.6); }
  70%, 100% { box-shadow: 0 0 0 8px rgba(126, 240, 176, 0); }
}

.hero__title {
  margin-bottom: 18px;
}
.hero__name {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(2.6rem, 6.5vw, 4.6rem);
  font-weight: 800;
  line-height: 1.05;
  background: linear-gradient(100deg, #fff 30%, var(--sun) 75%, #ff7b00);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hero__role {
  display: block;
  margin-top: 10px;
  font-size: clamp(1.2rem, 2.6vw, 1.6rem);
  font-weight: 500;
  color: var(--ink-soft);
  letter-spacing: 0;
}
.hero__intro {
  max-width: 520px;
  font-size: 1.12rem;
  color: var(--ink-soft);
  margin-bottom: 28px;
}
.hero__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
}

/* Destinations */
.dests {
  margin-top: clamp(48px, 8vw, 96px);
}
.dests__title {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: clamp(1.5rem, 3.4vw, 2.1rem);
  margin-bottom: 28px;
}
.dests__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.dest {
  position: relative;
  display: flex;
  align-items: center;
  gap: 18px;
  height: 100%;
  padding: 20px;
  color: var(--ink);
  transition: border-color 0.2s, transform 0.2s, background-color 0.2s;
}
.dest:hover {
  text-decoration: none;
  border-color: var(--c);
  transform: translateY(-3px);
  background: color-mix(in srgb, var(--c) 8%, var(--panel));
}
.dest > .sphere {
  /* place pour l’anneau et les panneaux de la station */
  flex-shrink: 0;
  margin-inline: 22px;
}
.dest__txt {
  display: flex;
  flex-direction: column;
}
.dest__section {
  font-size: 1.15rem;
  font-weight: 700;
}
.dest__name {
  font-size: 0.75rem;
  color: var(--c);
}
.dest__teaser {
  margin-top: 4px;
  font-size: 0.92rem;
  color: var(--ink-soft);
}
.dest__seen {
  position: absolute;
  top: 10px;
  right: 12px;
  font-size: 0.68rem;
  color: var(--ok);
}

@media (max-width: 1000px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: 0;
  }
  .dests__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .dests__grid {
    grid-template-columns: 1fr;
  }
  .hero__cta .btn {
    flex: 1 1 100%;
  }
}
</style>
