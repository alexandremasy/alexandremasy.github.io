<template>
  <!-- End of a case: the next one, as three lines of text. -->
  <nav class="next-case g-wrap" aria-label="Next case">
    <router-link
      class="next-case__link"
      :to="{ name: to }"
      @mouseenter="onMouseOver"
      @mouseleave="onMouseOut">
      <span class="t-meta-regular next-case__intro">Read the next case <span class="next-case__arrow" aria-hidden="true">→</span></span>
      <span class="t-card next-case__name">{{ name }}</span>
      <span class="t-step next-case__line">{{ line }}</span>
    </router-link>
  </nav>
</template>

<script>
import Events from '../../utils/events'

export default {
  name: 'NextCase',

  props: {
    to: { type: String, required: true },
    name: { type: String, required: true },
    line: { type: String, required: true },
    hue: { type: String, default: null }
  },

  methods: {
    onMouseOver(event){
      Events.$emit('cursor.enter', event.currentTarget, this.hue)
    },

    onMouseOut(){
      Events.$emit('cursor.leave')
    }
  }
}
</script>

<style lang="scss" scoped>
.next-case {
  padding-top: 64px;
  padding-bottom: 72px;

  @media (min-width: 768px) {
    padding-top: 96px;
    padding-bottom: 112px;
  }

  &__link {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: 806px;
  }

  &__intro { color: var(--g-muted); }

  &__arrow {
    display: inline-block;
    transition: transform .5s var(--ease-out);
  }

  &__link:hover &__arrow { transform: translate3d(6px, 0, 0); }
  &__name { color: var(--g-ink); }

  &__line {
    color: var(--g-gold);
    transition: color .3s ease;
  }

  &__link:hover &__line { color: var(--g-ink); }
}
</style>
