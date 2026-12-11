<template>
  <main class="home">
    <home-statement />
    <home-work />
    <home-insights />
    <home-how-i-work />
    <home-what-if />
  </main>
</template>

<script>
import HomeStatement from '../components/home/statement.vue'
import HomeWork from '../components/home/work.vue'
import HomeInsights from '../components/home/insights.vue'
import HomeHowIWork from '../components/home/how-i-work.vue'
import HomeWhatIf from '../components/home/what-if.vue'

export default {
  name: 'HomeView',

  components: {
    HomeStatement,
    HomeWork,
    HomeInsights,
    HomeHowIWork,
    HomeWhatIf
  }
}
</script>

<style lang="scss" scoped>
.home {
  background: var(--g-canvas);
}
</style>
