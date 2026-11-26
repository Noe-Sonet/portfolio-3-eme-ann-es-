<script setup>
import { exploration, dismissToast } from '../store/exploration.js'
</script>

<template>
  <div class="toast-zone" role="status" aria-live="polite">
    <Transition name="toast">
      <div v-if="exploration.toast" :key="exploration.toast.id" class="toast">
        <span class="toast__icon" aria-hidden="true">★</span>
        <div class="toast__txt">
          <p class="toast__kicker mono">Succès débloqué</p>
          <p class="toast__title">{{ exploration.toast.title }}</p>
          <p class="toast__desc">{{ exploration.toast.text }}</p>
        </div>
        <button class="toast__close" type="button" @click="dismissToast">
          <span aria-hidden="true">×</span>
          <span class="sr-only">Fermer la notification</span>
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.toast-zone {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 200;
  max-width: calc(100vw - 32px);
}
.toast {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  width: 340px;
  max-width: 100%;
  padding: 14px 14px 14px 16px;
  background: rgba(18, 24, 52, 0.96);
  border: 1px solid rgba(255, 179, 71, 0.6);
  border-radius: 14px;
  box-shadow: 0 0 30px -8px rgba(255, 179, 71, 0.6), 0 20px 40px -20px #000;
}
.toast__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--sun);
  color: var(--sun-ink);
  font-size: 1.2rem;
}
.toast__txt {
  flex: 1;
  min-width: 0;
}
.toast p {
  margin: 0;
}
.toast__kicker {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--sun);
}
.toast__title {
  font-weight: 700;
}
.toast__desc {
  font-size: 0.88rem;
  color: var(--ink-soft);
  line-height: 1.4;
}
.toast__close {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--ink-soft);
  font-size: 1.3rem;
  cursor: pointer;
}
.toast__close:hover {
  background: rgba(255, 255, 255, 0.08);
  color: var(--ink);
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(16px) scale(0.96);
}
</style>
