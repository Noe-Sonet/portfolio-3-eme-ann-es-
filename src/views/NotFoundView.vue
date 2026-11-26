<template>
  <div class="page lost">
    <div class="container lost__inner">
      <div class="lost__astro" aria-hidden="true">🧑‍🚀</div>
      <p class="hud-label">Erreur 404 · Signal perdu</p>
      <h1 class="lost__title">Perdu dans l'espace</h1>
      <p class="lost__text">Cette page n'existe pas, ou elle a dérivé hors de son orbite.</p>
      <RouterLink class="btn btn--primary" to="/">Retour à la carte du système</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.lost__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-height: 60vh;
  justify-content: center;
}
.lost__astro {
  font-size: 4.5rem;
  margin-bottom: 16px;
  animation: drift 6s ease-in-out infinite;
}
@keyframes drift {
  50% {
    transform: translate(10px, -12px) rotate(12deg);
  }
}
.lost__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 6vw, 3.2rem);
  margin: 10px 0;
}
.lost__text {
  color: var(--ink-soft);
  margin-bottom: 28px;
}
</style>
