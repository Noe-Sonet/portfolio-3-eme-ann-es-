<script setup>
import PageHeader from '../components/PageHeader.vue'
import NextDestination from '../components/NextDestination.vue'
import { about, profile, planetById } from '../data/portfolio.js'

const planet = planetById('soleil')
</script>

<template>
  <div class="page" :style="{ '--accent': planet.color }">
    <div class="container">
      <PageHeader
        planet="soleil"
        title="À propos"
        lead="Le centre de mon système : qui je suis, ce que j'aime construire et le chemin parcouru jusqu'ici."
      />

      <div class="about">
        <section class="about__intro" aria-labelledby="qui">
          <figure class="photo panel panel--hud" v-reveal>
            <img
              v-if="about.photo"
              class="photo__img"
              :src="about.photo"
              :alt="about.photoAlt"
              width="400"
              height="500"
              fetchpriority="high"
            />
            <div v-else class="photo__ph mono" aria-hidden="true">
              <span>PHOTO</span>
              <span>4 : 5</span>
            </div>
            <figcaption class="mono">Noé Sonet</figcaption>
          </figure>

          <div v-reveal="100">
            <h2 id="qui" class="section-h">Bonjour, moi c'est Noé.</h2>
            <p v-for="(p, i) in about.paragraphs" :key="i" :class="{ lead: i === 0 }">{{ p }}</p>
            <p>
              {{ about.watch }}
              <RouterLink to="/veille">Lire ma veille technologique</RouterLink>.
            </p>

            <h3 class="sub">Mes points forts</h3>
            <ul class="tags">
              <li v-for="s in about.softSkills" :key="s" class="tag">{{ s }}</li>
            </ul>

            <div class="about__cta">
              <a class="btn btn--primary" :href="profile.cv" download>Télécharger mon CV</a>
              <RouterLink class="btn btn--ghost" to="/centres-interet">Voir mes centres d'intérêt</RouterLink>
            </div>
          </div>
        </section>

        <!-- Parcours : formation + expérience -->
        <section class="log" aria-labelledby="parcours" v-reveal="150">
          <h2 id="parcours" class="section-h">Mon parcours</h2>

          <h3 class="sub">Formation</h3>
          <ol class="timeline">
            <li v-for="e in about.education" :key="e.title" class="timeline__item">
              <p class="timeline__date mono">{{ e.period }}</p>
              <h4 class="timeline__title">{{ e.title }}</h4>
              <p class="timeline__place">{{ e.place }}</p>
              <p class="timeline__detail">{{ e.detail }}</p>
            </li>
          </ol>

          <h3 class="sub">Expérience</h3>
          <ol class="timeline">
            <li v-for="e in about.experience" :key="e.title" class="timeline__item">
              <p class="timeline__date mono">{{ e.period }}</p>
              <h4 class="timeline__title">{{ e.title }}</h4>
              <p class="timeline__place">{{ e.place }}</p>
              <p class="timeline__detail">{{ e.detail }}</p>
              <p v-if="e.link" class="timeline__detail">
                <RouterLink :to="e.link">Voir le projet →</RouterLink>
              </p>
            </li>
          </ol>
        </section>
      </div>

      <NextDestination planet="soleil" />
    </div>
  </div>
</template>

<style scoped>
.about {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: clamp(32px, 5vw, 64px);
  align-items: start;
}
.about__intro {
  display: grid;
  grid-template-columns: 190px 1fr;
  gap: 32px;
  align-items: start;
}
.photo {
  margin: 0;
  padding: 10px;
}
.photo__ph {
  aspect-ratio: 4 / 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 0.8rem;
  color: var(--ink-soft);
  border-radius: 8px;
  background: radial-gradient(circle at 50% 35%, rgba(255, 179, 71, 0.25), transparent 60%), var(--space-2);
}
.photo__img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 8px;
}
.photo figcaption {
  margin-top: 8px;
  font-size: 0.72rem;
  text-align: center;
  color: var(--accent);
}
.about__intro p {
  color: var(--ink-soft);
}
.about__intro p.lead {
  font-size: 1.15rem;
  color: var(--ink);
}
.sub {
  margin: 28px 0 12px;
  font-size: 0.8rem;
  font-family: var(--font-mono);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--accent);
}
.log .sub:first-of-type {
  margin-top: 0;
}
.about__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

/* Frise */
.timeline {
  list-style: none;
  margin: 0;
  padding: 0 0 0 22px;
  border-left: 2px solid var(--line-strong);
}
.timeline__item {
  position: relative;
  padding-bottom: 22px;
}
.timeline__item::before {
  content: '';
  position: absolute;
  left: -30px;
  top: 6px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--space);
  border: 3px solid var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
.timeline p {
  margin: 0;
}
.timeline__date {
  font-size: 0.78rem;
  color: var(--accent);
}
.timeline__title {
  margin: 2px 0;
  font-size: 1.08rem;
}
.timeline__place {
  font-weight: 500;
}
.timeline__detail {
  font-size: 0.92rem;
  color: var(--ink-soft);
}

@media (max-width: 960px) {
  .about {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 600px) {
  .about__intro {
    grid-template-columns: 1fr;
  }
  .photo {
    max-width: 200px;
  }
}
</style>
