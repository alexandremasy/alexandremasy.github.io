<template>
  <header class="nav-header">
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
      size: 'm'
    }
  },

  methods: {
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