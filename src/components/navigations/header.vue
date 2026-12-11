<template>
  <header
    class="nav-header"
    :style="groundStyle">
    <div class="g-wrap">
      <router-link 
        class="inline-block"
        :to="{ name: 'home' }"
        @click="onLogo"
        @mouseenter="onMouseOver"
        @mouseleave="onMouseOut">
        <brand-logo 
          :size="size"
          />
      </router-link>
    </div>
  </header>
</template>

<script>
import BrandLogo from '../brandings/logo.vue'
import Events from '../../utils/events'

export default {
  components: {
    BrandLogo
  },

  data(){
    return {
      size: 'm',
      atTop: true
    }
  },

  computed: {
    // A page whose first section sits on a colour (route meta `ground`)
    // carries that colour into the header while the page is at the top.
    groundStyle(){
      let ground = this.$route.meta && this.$route.meta.ground
      return ground && this.atTop ? { background: ground } : null
    }
  },

  mounted(){
    this.onScroll()
    window.addEventListener('scroll', this.onScroll, { passive: true })
  },

  beforeUnmount(){
    window.removeEventListener('scroll', this.onScroll)
  },

  methods: {
    onScroll(){
      this.atTop = window.scrollY <= 0
    },

    // Already home: the logo glides back to the top (other pages reset the scroll on entering).
    onLogo(){
      if (this.$route.name === 'home') Events.$emit('scroll.top')
    },

    onMouseOver(event){
      Events.$emit('cursor.enter', event.target)
    },

    onMouseOut(){
      Events.$emit('cursor.leave')
    }
  }
}
</script>