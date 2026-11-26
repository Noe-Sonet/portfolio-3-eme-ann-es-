<script setup>
// Planète dessinée en CSS (dégradés) : rapide à charger, aucune image.
defineProps({
  color: { type: String, required: true },
  glow: { type: String, required: true },
  size: { type: Number, default: 80 }, // en px
  ringed: { type: Boolean, default: false },
  station: { type: Boolean, default: false },
  sun: { type: Boolean, default: false },
  spin: { type: Boolean, default: true },
})
</script>

<template>
  <span
    class="sphere"
    :class="{ 'sphere--ring': ringed, 'sphere--station': station, 'sphere--sun': sun, 'sphere--spin': spin }"
    :style="{ '--c': color, '--g': glow, '--s': size + 'px' }"
    aria-hidden="true"
  >
    <span class="sphere__body"></span>
  </span>
</template>

<style scoped>
.sphere {
  position: relative;
  display: inline-block;
  width: var(--s);
  height: var(--s);
  flex-shrink: 0;
}
.sphere__body {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background:
    radial-gradient(circle at 32% 30%, rgba(255, 255, 255, 0.55), transparent 28%),
    radial-gradient(circle at 40% 40%, var(--c), var(--g) 70%, #05060f 100%);
  box-shadow:
    inset -8px -10px 18px rgba(0, 0, 0, 0.55),
    0 0 calc(var(--s) * 0.35) -4px var(--g);
  overflow: hidden;
}
/* Bandes de surface qui défilent : impression de rotation */
.sphere__body::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: repeating-linear-gradient(
    170deg,
    transparent 0 14%,
    rgba(255, 255, 255, 0.08) 14% 20%,
    transparent 20% 30%,
    rgba(0, 0, 0, 0.12) 30% 36%
  );
  background-size: 200% 100%;
  mix-blend-mode: overlay;
}
.sphere--spin .sphere__body::after {
  animation: spin 18s linear infinite;
}
@keyframes spin {
  to {
    background-position: -200% 0;
  }
}

/* Anneaux */
.sphere--ring::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 190%;
  height: 46%;
  border-radius: 50%;
  border: calc(var(--s) * 0.05) solid color-mix(in srgb, var(--c) 70%, white);
  border-top-color: transparent;
  transform: translate(-50%, -50%) rotate(-18deg);
  opacity: 0.85;
  z-index: 2;
  box-shadow: 0 0 12px -2px var(--c);
}
.sphere--ring::after {
  /* partie arrière de l'anneau, derrière la planète */
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 190%;
  height: 46%;
  border-radius: 50%;
  border: calc(var(--s) * 0.05) solid color-mix(in srgb, var(--c) 50%, transparent);
  border-bottom-color: transparent;
  transform: translate(-50%, -50%) rotate(-18deg);
  z-index: -1;
}

/* Station : planète + antenne + panneaux */
.sphere--station .sphere__body {
  border-radius: 30%;
  background:
    radial-gradient(circle at 50% 50%, #fff 0 8%, transparent 9%),
    radial-gradient(circle at 50% 50%, transparent 0 30%, var(--c) 31% 36%, transparent 37%),
    linear-gradient(135deg, #2a3560, #0d1330);
  border: 2px solid var(--c);
}
.sphere--station::before,
.sphere--station::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 55%;
  height: 26%;
  transform: translateY(-50%);
  background: repeating-linear-gradient(90deg, var(--c) 0 2px, transparent 2px 7px), rgba(94, 234, 212, 0.15);
  border: 1px solid var(--c);
  border-radius: 3px;
}
.sphere--station::before {
  right: 92%;
}
.sphere--station::after {
  left: 92%;
}

/* Soleil */
.sphere--sun .sphere__body {
  background: radial-gradient(circle at 42% 40%, #fff6dc, var(--c) 45%, var(--g) 85%);
  box-shadow:
    0 0 calc(var(--s) * 0.25) calc(var(--s) * 0.04) rgba(255, 179, 71, 0.6),
    0 0 calc(var(--s) * 0.7) calc(var(--s) * 0.1) rgba(255, 123, 0, 0.3);
  animation: pulse 5s ease-in-out infinite;
}
.sphere--sun .sphere__body::after {
  mix-blend-mode: soft-light;
}
@keyframes pulse {
  50% {
    box-shadow:
      0 0 calc(var(--s) * 0.3) calc(var(--s) * 0.06) rgba(255, 179, 71, 0.7),
      0 0 calc(var(--s) * 0.9) calc(var(--s) * 0.14) rgba(255, 123, 0, 0.35);
  }
}
</style>
