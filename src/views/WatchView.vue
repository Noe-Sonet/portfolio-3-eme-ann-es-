<script setup>
import PageHeader from '../components/PageHeader.vue'
import NextDestination from '../components/NextDestination.vue'
import { articles, watchSources, planetById } from '../data/portfolio.js'

const planet = planetById('radar')

function formatDate(iso) {
  const [y, m] = iso.split('-').map(Number)
  return new Date(y, (m || 1) - 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
}
</script>

<template>
  <div class="page" :style="{ '--accent': planet.color }">
    <div class="container">
      <PageHeader
        planet="radar"
        title="Veille technologique"
        lead="Chaque semaine, je suis l'actualité du développement web. En ce moment, je m'intéresse surtout à l'IA et à la cybersécurité : voici les sujets qui m'ont marqué, et ce que j'en retiens pour mon travail."
      >
        <div class="sources">
          <p class="sources__k mono">Mes sources</p>
          <ul class="tags">
            <li v-for="s in watchSources" :key="s" class="tag">{{ s }}</li>
          </ul>
        </div>
      </PageHeader>

      <ol class="feed">
        <li v-for="(a, i) in articles" :key="a.id" v-reveal="i * 80">
          <article class="tx panel">
            <div class="tx__signal" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
            <div class="tx__body">
              <p class="tx__meta mono">
                <span class="tx__tag">{{ a.tag }}</span>
                <time :datetime="a.date">{{ formatDate(a.date) }}</time>
                <span>Lecture : {{ a.readTime }}</span>
              </p>
              <h2 class="tx__title">
                <RouterLink :to="`/veille/${a.id}`" class="tx__link">{{ a.title }}</RouterLink>
              </h2>
              <p class="tx__excerpt">{{ a.excerpt }}</p>
              <p class="tx__more" aria-hidden="true">Lire l'article →</p>
            </div>
          </article>
        </li>
      </ol>

      <NextDestination planet="radar" />
    </div>
  </div>
</template>

<style scoped>
.sources {
  margin-top: 24px;
}
.sources__k {
  margin: 0 0 10px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--accent);
}

.feed {
  display: grid;
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
  max-width: 860px;
}
.tx {
  display: flex;
  gap: 22px;
  padding: 22px 24px;
  transition: border-color 0.2s;
}
.tx:hover,
.tx:focus-within {
  border-color: var(--accent);
}
/* Petite antenne qui émet */
.tx__signal {
  position: relative;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  margin-top: 4px;
}
.tx__signal span {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid var(--accent);
  opacity: 0;
  animation: wave 2.4s ease-out infinite;
}
.tx__signal span:nth-child(2) { animation-delay: 0.8s; }
.tx__signal span:nth-child(3) { animation-delay: 1.6s; }
.tx__signal::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 10px;
  height: 10px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}
@keyframes wave {
  from { transform: scale(0.2); opacity: 1; }
  to { transform: scale(1); opacity: 0; }
}
.tx__body {
  flex: 1;
  min-width: 0;
}
.tx__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  margin: 0 0 8px;
  font-size: 0.75rem;
  color: var(--ink-soft);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.tx__tag {
  color: var(--sun);
}
.tx__title {
  font-size: 1.3rem;
  margin-bottom: 6px;
}
.tx__link {
  color: var(--ink);
}
.tx__excerpt {
  margin: 0;
  color: var(--ink-soft);
}
.tx__more {
  margin: 10px 0 0;
  font-weight: 600;
  color: var(--accent);
}
/* Toute la carte est cliquable (le lien du titre s'étend dessus) */
.tx {
  position: relative;
}
.tx__link::after {
  content: '';
  position: absolute;
  inset: 0;
}

@media (max-width: 520px) {
  .tx {
    flex-direction: column;
    gap: 12px;
  }
}
</style>
