<script setup>
import { profile } from '../data/portfolio.js'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer__inner container">
      <p class="footer__sign">
        <strong>{{ profile.firstName }} {{ profile.lastName }}</strong>
        <span class="mono"> · Développeur web junior · {{ profile.location }}</span>
      </p>
      <nav class="footer__links" aria-label="Liens secondaires">
        <RouterLink to="/">Carte du système</RouterLink>
        <a :href="profile.github" target="_blank" rel="noopener">GitHub<span class="sr-only"> (nouvel onglet)</span></a>
        <a :href="`mailto:${profile.email}`">E-mail</a>
        <a :href="profile.cv" download>CV (PDF)</a>
      </nav>
      <p class="footer__meta mono">Conçu et codé par Noé Sonet avec Vue.js &amp; Vite · © {{ year }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  z-index: 1;
  padding-block: 28px;
  border-top: 1px solid var(--line);
  background: rgba(6, 9, 20, 0.85);
}
.footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;
}
.footer p {
  margin: 0;
}
.footer__sign .mono {
  font-size: 0.82rem;
  color: var(--ink-soft);
}
.footer__links {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 20px;
}
.footer__links a {
  display: inline-block;
  padding: 8px 0;
}
.footer__meta {
  width: 100%;
  font-size: 0.75rem;
  color: var(--ink-soft);
}
</style>
