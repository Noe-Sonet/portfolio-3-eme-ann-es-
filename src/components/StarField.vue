<script setup>
// Fond étoilé léger en <canvas> : quelques centaines d'étoiles qui
// scintillent. Image fixe si « réduire les animations » est activé.
import { ref, onMounted, onBeforeUnmount } from 'vue'

const canvas = ref(null)
let ctx, stars = [], raf, w, h, dpr, resizeTimer
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function build() {
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  w = window.innerWidth
  h = window.innerHeight
  canvas.value.width = w * dpr
  canvas.value.height = h * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  const count = Math.min(380, Math.round((w * h) / 4500))
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.2 + 0.2,
    a: Math.random() * 0.6 + 0.3,
    s: Math.random() * 0.02 + 0.004, // vitesse de scintillement
    p: Math.random() * Math.PI * 2,
    hue: Math.random() < 0.12 ? (Math.random() < 0.5 ? '255,214,170' : '170,200,255') : '255,255,255',
  }))
}

function draw(t = 0) {
  ctx.clearRect(0, 0, w, h)
  for (const s of stars) {
    const alpha = reduced ? s.a : s.a * (0.65 + 0.35 * Math.sin(s.p + t * s.s * 0.06))
    ctx.beginPath()
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(${s.hue},${alpha})`
    ctx.fill()
  }
  if (!reduced) raf = requestAnimationFrame(draw)
}

function onResize() {
  clearTimeout(resizeTimer)
  resizeTimer = setTimeout(() => {
    cancelAnimationFrame(raf)
    build()
    draw()
  }, 150)
}

onMounted(() => {
  ctx = canvas.value.getContext('2d')
  build()
  draw()
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <canvas ref="canvas" class="stars" aria-hidden="true"></canvas>
</template>

<style scoped>
.stars {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}
</style>
