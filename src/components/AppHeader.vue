<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { planets, profile } from '../data/portfolio.js'
import { visitedCount, totalPlanets, exploration } from '../store/exploration.js'

const route = useRoute()
const menuOpen = ref(false)
const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 10
}
function onKey(e) {
  if (e.key === 'Escape') menuOpen.value = false
}

watch(() => route.fullPath, () => (menuOpen.value = false))
watch(menuOpen, (open) => (document.body.style.overflow = open ? 'hidden' : ''))

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <header class="header" :class="{ 'is-scrolled': scrolled || menuOpen }">
    <div class="header__inner container">
      <RouterLink class="logo" to="/" aria-label="Noé Sonet — carte du système (accueil)">
        <span class="logo__sun" aria-hidden="true"></span>
        <span class="logo__text">
          <strong>{{ profile.firstName }} {{ profile.lastName }}</strong>
          <span class="logo__sub">{{ profile.role }}</span>
        </span>
      </RouterLink>

      <button
        class="burger"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="menu-principal"
        @click="menuOpen = !menuOpen"
      >
        <span class="sr-only">{{ menuOpen ? 'Fermer le menu' : 'Ouvrir le menu' }}</span>
        <span class="burger__bar" aria-hidden="true"></span>
        <span class="burger__bar" aria-hidden="true"></span>
        <span class="burger__bar" aria-hidden="true"></span>
      </button>

      <nav id="menu-principal" class="nav" :class="{ 'is-open': menuOpen }" aria-label="Menu principal">
        <ul class="nav__list">
          <li v-for="p in planets" :key="p.id">
            <RouterLink class="nav__link" :to="p.path" :style="{ '--dot': p.color }">
              <span class="nav__dot" aria-hidden="true">
                <span v-if="exploration.visited.includes(p.id)" class="nav__check">✓</span>
              </span>
              <span class="nav__txt">
                <span class="nav__label">{{ p.section }}</span>
                <span class="nav__hint">{{ p.name }}</span>
              </span>
            </RouterLink>
          </li>
        </ul>

        <div class="nav__side">
          <p class="nav__progress mono" :title="`${visitedCount} planètes visitées sur ${totalPlanets}`">
            <span class="sr-only">Exploration :</span>
            <span aria-hidden="true">◉</span> {{ visitedCount }}/{{ totalPlanets }}
          </p>
          <a class="btn btn--primary nav__cv" :href="profile.cv" download>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M12 3v12m0 0l-5-5m5 5l5-5M4 21h16" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            CV
          </a>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  height: var(--header-h);
  border-bottom: 1px solid transparent;
  transition: background-color 0.3s, border-color 0.3s;
}
.header.is-scrolled {
  background: rgba(6, 9, 20, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom-color: var(--line);
}
.header__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

/* Logo */
.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--ink);
  flex-shrink: 0;
}
.logo:hover {
  text-decoration: none;
}
.logo__sun {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: radial-gradient(circle at 40% 38%, #fff6dc, var(--sun) 45%, #ff7b00 90%);
  box-shadow: 0 0 18px 2px rgba(255, 179, 71, 0.55);
}
.logo__text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}
.logo__text strong {
  font-family: var(--font-display);
  font-size: 0.95rem;
  letter-spacing: 0.04em;
}
.logo__sub {
  font: 0.72rem var(--font-mono);
  color: var(--ink-soft);
}

/* Nav desktop */
.nav {
  display: flex;
  align-items: center;
  gap: 16px;
}
.nav__list {
  display: flex;
  gap: 2px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.nav__link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 10px;
  color: var(--ink);
  border: 1px solid transparent;
  transition: background-color 0.2s, border-color 0.2s;
}
.nav__link:hover {
  text-decoration: none;
  background: rgba(255, 255, 255, 0.06);
}
.nav__link.router-link-active {
  border-color: var(--dot);
  background: color-mix(in srgb, var(--dot) 12%, transparent);
}
.nav__dot {
  display: grid;
  place-items: center;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--dot);
  box-shadow: 0 0 8px var(--dot);
}
.nav__check {
  font-size: 9px;
  font-weight: 800;
  color: #060914;
  line-height: 1;
}
.nav__txt {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}
.nav__label {
  font-weight: 600;
  font-size: 0.92rem;
}
.nav__hint {
  font: 0.66rem var(--font-mono);
  color: var(--ink-soft);
  white-space: nowrap;
}

.nav__side {
  display: flex;
  align-items: center;
  gap: 12px;
}
.nav__progress {
  margin: 0;
  font-size: 0.8rem;
  color: var(--hud);
  white-space: nowrap;
}
.nav__cv {
  min-height: 42px;
  padding: 0.5em 1.1em;
  font-size: 0.92rem;
}

/* Burger */
.burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 48px;
  height: 48px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  cursor: pointer;
}
.burger__bar {
  height: 2px;
  background: var(--ink);
  border-radius: 2px;
  transition: transform 0.25s, opacity 0.25s;
}
.burger[aria-expanded='true'] .burger__bar:nth-child(2) {
  transform: translateY(7px) rotate(45deg);
}
.burger[aria-expanded='true'] .burger__bar:nth-child(3) {
  opacity: 0;
}
.burger[aria-expanded='true'] .burger__bar:nth-child(4) {
  transform: translateY(-7px) rotate(-45deg);
}

.header__inner.container {
  max-width: 1360px;
}

@media (max-width: 1380px) {
  .nav__hint,
  .logo__sub {
    display: none;
  }
}

@media (max-width: 1140px) {
  .burger {
    display: flex;
  }
  .nav {
    position: fixed;
    top: var(--header-h);
    left: 0;
    right: 0;
    height: calc(100dvh - var(--header-h));
    flex-direction: column;
    align-items: stretch;
    gap: 24px;
    padding: 20px var(--gutter) 40px;
    background: rgba(6, 9, 20, 0.97);
    overflow-y: auto;
    visibility: hidden;
    opacity: 0;
    transform: translateY(-10px);
    transition: opacity 0.25s, transform 0.25s, visibility 0.25s;
  }
  .nav.is-open {
    visibility: visible;
    opacity: 1;
    transform: none;
  }
  .nav__list {
    flex-direction: column;
    gap: 6px;
  }
  .nav__link {
    padding: 14px;
    gap: 14px;
  }
  .nav__dot {
    width: 20px;
    height: 20px;
  }
  .nav__label {
    font-size: 1.15rem;
  }
  .nav__hint {
    display: block;
    font-size: 0.75rem;
  }
  .nav__side {
    justify-content: space-between;
  }
  .nav__cv {
    flex: 1;
    min-height: 52px;
  }
}
</style>
