<script setup>
import PageHeader from '../components/PageHeader.vue'
import NextDestination from '../components/NextDestination.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { projects, planetById } from '../data/portfolio.js'

const planet = planetById('projets')
</script>

<template>
  <div class="page" :style="{ '--accent': planet.color }">
    <div class="container">
      <PageHeader
        planet="projets"
        lead="Chaque lune de cette planète est un projet que j'ai réalisé : le contexte, ce qu'il fait, les technologies utilisées et le résultat."
      />

      <ul class="projects">
        <li v-for="(p, i) in projects" :key="p.id" v-reveal="(i % 2) * 100">
          <ProjectCard :project="p" />
        </li>
      </ul>

      <NextDestination planet="projets" />
    </div>
  </div>
</template>

<style scoped>
.projects {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(20px, 3vw, 28px);
  list-style: none;
  margin: 0;
  padding: 0;
}
@media (max-width: 820px) {
  .projects {
    grid-template-columns: 1fr;
  }
}
</style>
