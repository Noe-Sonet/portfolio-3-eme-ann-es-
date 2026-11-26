<script setup>
import { ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import StarField from './components/StarField.vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import AchievementToast from './components/AchievementToast.vue'

// Après un changement de page, on place le focus sur le contenu
// pour que les lecteurs d'écran annoncent la nouvelle page.
const main = ref(null)
const router = useRouter()
let first = true
router.afterEach(async () => {
  if (first) {
    first = false
    return
  }
  await nextTick()
  main.value?.focus({ preventScroll: true })
})
</script>

<template>
  <a class="skip-link" href="#contenu" @click.prevent="main?.focus()">Aller au contenu</a>
  <StarField />
  <AppHeader />
  <main id="contenu" ref="main" tabindex="-1" class="main">
    <RouterView v-slot="{ Component, route }">
      <Transition name="warp" mode="out-in">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>
  <AppFooter />
  <AchievementToast />
</template>

<style>
.main {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  outline: none;
}
</style>
