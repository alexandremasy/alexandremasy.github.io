<template>
  <nav-header />
  <router-view v-slot="{ Component, route }">
    <transition
      name="page"
      mode="out-in"
      @before-enter="onBeforeEnter"
      @enter="onEnter">
      <component :is="Component" :key="route.path" />
    </transition>
  </router-view>
  <nav-footer />
  <branding-cursor />

  <div class="debug" v-if="false">
    <div class="debug__item"></div>
    <div class="debug__item"></div>
    <div class="debug__item"></div>
    <div class="debug__item"></div>
    <div class="debug__item"></div>
    <div class="debug__item"></div>
    <div class="debug__item"></div>
    <div class="debug__item"></div>
    <div class="debug__item"></div>
    <div class="debug__item"></div>
    <div class="debug__item"></div>
    <div class="debug__item"></div>
    <div class="debug__item"></div>
    <div class="debug__item"></div>
  </div>
</template>

<script setup>
import NavHeader from './components/navigations/header.vue'
import NavFooter from './components/navigations/footer.vue'

import BrandingCursor from './components/brandings/cursor.vue'

import { onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { autoReveal } from './utils/reveal'
import Events from './utils/events'

// What rises into view on each page. Elements nested in a match are skipped.
const REVEALED = [
  // Home
  '.work__card',
  '.insights__header > *', '.insights__card', '.insights__changes', '.insights__markets',
  '.hiw__header > *', '.hiw__step', '.hiw__stage',
  '.whatif__title', '.whatif__label', '.whatif__question',
  // Cases
  '.case-g .intro h1', '.case-g .intro .body1 > p', '.case-g .intro .body1 + div', '.case-figures',
  '.case-g > section h2', '.case-g > section p.h1', '.case-g > section .body2 > p',
  '.case-g > section h3', '.case-g > section ul > li', '.case-g > section figure',
  '.case-g > section .media-grid', '.case-g > figure', '.case-g > section:not(.intro) > div > div:not(.figures-grid) > div',
  '.next-case'
]

const router = useRouter()
let lenis = null
let frame = null

function raf(time){
  lenis.raf(time)
  frame = requestAnimationFrame(raf)
}

// In-page anchors (see how I work) glide instead of jumping.
function onAnchor(event){
  const link = event.target.closest('a[href^="#"]')
  if (!link || !lenis) return
  const target = document.querySelector(link.getAttribute('href'))
  if (!target) return
  event.preventDefault()
  lenis.scrollTo(target, { offset: -24, duration: 1.4 })
}

function onScrollTop(){
  if (lenis) lenis.scrollTo(0, { duration: 1.2 })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

function onBeforeEnter(){
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

// As the page comes in, not after: otherwise everything shows once, hides, then rises.
function onEnter(el){
  autoReveal(el, REVEALED)
}

onMounted(() => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis = new Lenis({ lerp: .1, smoothWheel: true })
    frame = requestAnimationFrame(raf)
  }
  document.addEventListener('click', onAnchor)
  Events.$on('scroll.top', onScrollTop)
  router.isReady().then(() => nextTick(() => {
    autoReveal(document.querySelector('main.home, .case-g'), REVEALED)
  }))
  autoReveal(document.querySelector('.nav-footer'), ['.nav-footer__card'])
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  lenis && lenis.destroy()
  document.removeEventListener('click', onAnchor)
})
</script>

<style lang="scss">
.page-enter-active,
.page-leave-active {
  transition: opacity .45s cubic-bezier(.65, 0, .35, 1), transform .45s cubic-bezier(.65, 0, .35, 1);
}

.page-enter-from {
  opacity: 0;
  transform: translate3d(0, 16px, 0);
}

.page-leave-to {
  opacity: 0;
}
</style>