<script setup>
defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <article class="card panel panel--hud" :class="{ 'card--featured': project.featured }">
    <div class="card__visual">
      <img
        v-if="project.image"
        :src="project.image"
        :alt="project.imageAlt || `Capture d'écran du projet ${project.title}`"
        loading="lazy"
        decoding="async"
        width="1280"
        height="960"
      />
      <div v-else class="card__ph" aria-hidden="true">
        <span class="card__moon"></span>
        <span class="mono">Capture à venir</span>
      </div>
      <span class="card__status mono">{{ project.status }}</span>
    </div>

    <div class="card__body">
      <p class="card__kicker mono">
        {{ project.context }} · {{ project.period }} · {{ project.team }}
        <span v-if="project.featured" class="card__badge">Stage</span>
      </p>
      <h2 class="card__title">
        <RouterLink :to="`/projets/${project.id}`" class="card__link">{{ project.title }}</RouterLink>
      </h2>
      <p class="card__summary">{{ project.summary }}</p>

      <ul class="tags card__tags" :aria-label="`Technologies : ${project.title}`">
        <li v-for="t in project.stack" :key="t" class="tag">{{ t }}</li>
      </ul>

      <p class="card__more mono" aria-hidden="true">Voir le projet →</p>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
}
.card:hover,
.card:focus-within {
  transform: translateY(-4px);
  border-color: var(--accent);
  box-shadow: 0 0 40px -16px var(--accent);
}
.card--featured {
  border-color: color-mix(in srgb, var(--sun) 55%, transparent);
}

.card__visual {
  position: relative;
  aspect-ratio: 16 / 9;
  border-bottom: 1px solid var(--line);
  background: var(--space-2);
}
.card__visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}
.card__ph {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-size: 0.78rem;
  color: var(--ink-soft);
  background: radial-gradient(ellipse at 50% 120%, color-mix(in srgb, var(--accent) 25%, transparent), transparent 70%);
}
.card__moon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background:
    radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.5), transparent 30%),
    radial-gradient(circle at 65% 60%, rgba(0, 0, 0, 0.25) 0 10%, transparent 11%),
    radial-gradient(circle at 35% 70%, rgba(0, 0, 0, 0.2) 0 7%, transparent 8%),
    radial-gradient(circle, #d7d9e8, #7c80a0);
  box-shadow: inset -8px -8px 14px rgba(0, 0, 0, 0.5), 0 0 24px -6px #c6c9ff;
}
.card__status {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(6, 9, 20, 0.85);
  border: 1px solid var(--ok);
  color: var(--ok);
  font-size: 0.72rem;
}

.card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: clamp(20px, 3vw, 26px);
}
.card__kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0 0 6px;
  font-size: 0.75rem;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.card__badge {
  padding: 1px 8px;
  border-radius: 4px;
  background: var(--sun);
  color: var(--sun-ink);
  font-weight: 600;
}
.card__title {
  font-size: 1.5rem;
  margin-bottom: 8px;
}
.card__link {
  color: var(--ink);
}
/* toute la carte est cliquable */
.card__link::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
}
.card__link:focus-visible {
  outline: none;
}
.card:has(.card__link:focus-visible) {
  outline: 2px solid var(--sun);
  outline-offset: 3px;
}
.card__summary {
  color: var(--ink-soft);
}
.card__tags {
  margin-top: auto;
}
.card__more {
  margin: 16px 0 0;
  font-size: 0.8rem;
  color: var(--accent);
}
</style>
