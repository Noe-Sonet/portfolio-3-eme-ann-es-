<script setup>
import PageHeader from '../components/PageHeader.vue'
import NextDestination from '../components/NextDestination.vue'
import { interests, planetById } from '../data/portfolio.js'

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
      <PageHeader planet="endurance" :lead="interests.lead" />

      <ul class="hobbies">
        <li v-for="(h, i) in interests.hobbies" :key="h.title" class="hobby panel" v-reveal="i * 80">
          <svg class="hobby__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path :d="icons[h.icon]" />
          </svg>
          <div class="hobby__body">
            <h2 class="hobby__title">
              {{ h.title }} <span class="hobby__since mono">{{ h.since }}</span>
            </h2>
            <p class="hobby__text">{{ h.text }}</p>
            <p class="hobby__brings">
              <span class="hobby__label">Ce que ça m'apporte :</span> <strong>{{ h.brings }}</strong>
            </p>
          </div>
        </li>
      </ul>

      <NextDestination planet="endurance" />
    </div>
  </div>
</template>

<style scoped>
.hobbies {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(14px, 2vw, 20px);
  list-style: none;
  margin: 0;
  padding: 0;
}
.hobby {
  display: flex;
  gap: 18px;
  padding: clamp(18px, 2.5vw, 26px);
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
.hobby__body {
  display: flex;
  flex-direction: column;
}
.hobby__title {
  margin: 0 0 6px;
  font-size: 1.2rem;
}
.hobby__since {
  font-size: 0.72rem;
  font-weight: 400;
  color: var(--accent);
}
.hobby__text {
  flex: 1;
  margin: 0 0 14px;
  color: var(--ink-soft);
  font-size: 0.95rem;
}
.hobby__brings {
  margin: 0;
  padding-top: 12px;
  border-top: 1px solid var(--line);
  font-size: 0.92rem;
}
.hobby__label {
  color: var(--ink-soft);
}
.hobby__brings strong {
  color: var(--accent);
}

@media (max-width: 760px) {
  .hobbies {
    grid-template-columns: 1fr;
  }
}
</style>
