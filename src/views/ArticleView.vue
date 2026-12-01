<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { articles, articleById, planetById } from '../data/portfolio.js'

const route = useRoute()
const planet = planetById('radar')
const article = computed(() => articleById(route.params.id))
const others = computed(() => articles.filter((a) => a.id !== route.params.id))

function formatDate(iso) {
  const [y, m] = iso.split('-').map(Number)
  return new Date(y, (m || 1) - 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
}
</script>

<template>
  <div v-if="article" class="page" :style="{ '--accent': planet.color }">
    <div class="container">
      <RouterLink to="/veille" class="back mono">← Retour à la veille</RouterLink>

      <article class="art">
        <header class="art__head">
          <p class="art__meta mono">
            <span class="art__tag">{{ article.tag }}</span>
            <time :datetime="article.date">{{ formatDate(article.date) }}</time>
            <span>Lecture : {{ article.readTime }}</span>
          </p>
          <h1 class="art__title">{{ article.title }}</h1>
          <p class="art__lead">{{ article.excerpt }}</p>
        </header>

        <section v-for="(s, i) in article.sections" :key="s.title" :aria-labelledby="`s-${i}`">
          <h2 :id="`s-${i}`" class="art__h2">{{ s.title }}</h2>
          <p v-for="p in s.paragraphs" :key="p">{{ p }}</p>
        </section>

        <section class="art__takeaway panel" aria-labelledby="retiens">
          <h2 id="retiens" class="art__h2">Ce que j'en retiens</h2>
          <p v-for="p in article.takeaway" :key="p">{{ p }}</p>
        </section>

        <section aria-labelledby="sources">
          <h2 id="sources" class="art__h2 art__h2--small">Sources</h2>
          <ul class="art__sources">
            <li v-for="src in article.sources" :key="src.url">
              <a :href="src.url" target="_blank" rel="noopener">
                {{ src.label }}<span class="sr-only"> (nouvel onglet)</span>
              </a>
            </li>
          </ul>
        </section>
      </article>

      <nav class="more" aria-labelledby="more-title">
        <h2 id="more-title" class="art__h2 art__h2--small">À lire aussi</h2>
        <ul class="more__list">
          <li v-for="a in others" :key="a.id">
            <RouterLink :to="`/veille/${a.id}`" class="more__card panel">
              <span class="art__tag mono">{{ a.tag }}</span>
              <span class="more__title">{{ a.title }}</span>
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
  font-size: 0.85rem;
}
.art {
  max-width: 760px;
}
.art__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin: 0 0 12px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-soft);
}
.art__tag {
  color: var(--accent);
}
.art__title {
  margin: 0 0 16px;
  font-size: clamp(1.8rem, 4.5vw, 2.6rem);
  line-height: 1.15;
}
.art__lead {
  margin: 0 0 8px;
  font-size: 1.15rem;
  color: var(--ink);
}
.art p {
  line-height: 1.7;
}
.art__h2 {
  margin: 36px 0 12px;
  font-size: 1.35rem;
}
.art__h2--small {
  font-size: 1.1rem;
}
.art__takeaway {
  margin-top: 36px;
  padding: 4px 24px 12px;
  border-left: 3px solid var(--accent);
}
.art__takeaway .art__h2 {
  margin-top: 20px;
}
.art__sources {
  margin: 0;
  padding-left: 20px;
  font-size: 0.92rem;
}
.art__sources li + li {
  margin-top: 8px;
}

.more {
  margin-top: clamp(40px, 6vw, 64px);
}
.more__list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.more__card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  height: 100%;
  padding: 18px 20px;
  color: var(--ink);
  transition: border-color 0.2s;
}
.more__card:hover,
.more__card:focus-visible {
  border-color: var(--accent);
  text-decoration: none;
}
.more__card .art__tag {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.more__title {
  font-weight: 600;
}

@media (max-width: 640px) {
  .more__list {
    grid-template-columns: 1fr;
  }
}
</style>
