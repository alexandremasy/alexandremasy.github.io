<template>
  <div class="case-figures" :class="plain ? '-plain' : '-box'" ref="root">
    <p v-if="!plain" class="case-figures__tag t-meta">
      The scale of this case
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true"><path d="M3 4H10V12.5M6.5 9L10 12.5L13.5 9" stroke="currentColor" stroke-width="1.75"/></svg>
    </p>
    <ul class="case-figures__list">
      <li v-for="item in items" :key="item.label" class="case-figures__item">
        <span class="case-figures__number" aria-hidden="true">{{ item.prefix }}{{ Math.round(item.value * progress) }}{{ item.unit }}</span>
        <span class="sr-only">{{ item.prefix }}{{ item.value }}{{ item.unit }}</span>
        <span class="t-body case-figures__label">{{ item.label }}</span>
      </li>
    </ul>
  </div>
</template>

<script>
import { countUp } from '../../utils/count-up'

export default {
  props: {
    // { prefix, value, unit, label }
    items: { type: Array, required: true },
    // In Impact: the figures alone, in a row, without the box and its tag.
    plain: { type: Boolean, default: false }
  },

  data(){
    return { progress: 0 }
  },

  // The box rises first (see utils/reveal.js), then the figures count up.
  // With reduced motion nothing is revealed, so the final figures show at once.
  mounted(){
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.progress = 1
      return
    }
    this.$refs.root.addEventListener('reveal', this.count, { once: true })
  },

  beforeUnmount(){
    this.stopCount && this.stopCount()
  },

  methods: {
    count(event){
      this.stopCount = countUp(progress => { this.progress = progress }, { delay: event.detail.delay * 1000 + 250 })
    }
  }
}
</script>

<style lang="scss" scoped>
.case-figures {
  position: relative;

  &.-box {
    border-radius: 8px;
    background: var(--g-white);
    box-shadow: 0 1px 3px rgba(19, 20, 21, .04), 0 4px 12px rgba(19, 20, 21, .07);
  }

  &.-plain .case-figures__list {
    display: grid;
    gap: 16px 32px;

    @media (min-width: 768px) {
      grid-template-columns: repeat(3, minmax(0, 240px));
    }
  }

  // Set into the top edge: the page colour cuts the box around it.
  &__tag {
    position: absolute;
    top: -13px;
    left: 32px;
    display: flex;
    align-items: center;
    gap: 4px;
    height: 26px;
    padding: 0 8px 0 12px;
    border-radius: 4px;
    background: #14654e;
    box-shadow: 0 0 0 4px var(--g-canvas), inset 0 1px 3px rgba(0, 0, 0, .28);
    color: var(--g-white);
    text-transform: uppercase;
    white-space: nowrap;
  }

  &.-box &__item {
    padding: 12px 32px 20px;

    &:first-child { padding-top: 24px; padding-bottom: 16px; }
    & + .case-figures__item { border-top: 1px solid var(--g-line); }
  }

  &__number {
    display: block;
    color: var(--case-accent);
    font-family: 'Bitter', serif;
    font-weight: 400;
    font-size: 32px;
    line-height: 1.5;

    @media (min-width: 768px) { font-size: 40px; line-height: 52px; padding-top: 4px; margin-bottom: -4px; }
  }

  &__label {
    display: block;
    color: var(--g-ink);
  }

  // Tablet: one row under the intro.
  @media (min-width: 768px) and (max-width: 1199px) {
    &.-box &__list { display: flex; }

    &.-box &__item {
      flex: 1;
      padding: 24px 24px 16px;

      &:first-child { padding: 24px 24px 16px 32px; }
      & + .case-figures__item { border-top: 0; border-left: 1px solid var(--g-line); }
    }
  }
}
</style>
