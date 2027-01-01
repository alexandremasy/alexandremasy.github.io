<template>
  <div class="case-figures" ref="root">
    <svg class="case-figures__ground" aria-hidden="true"><path :d="ground" /></svg>
    <p class="case-figures__tag t-meta" ref="tag">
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

const RADIUS = 8
const MARGIN = 4

// The box with a notch cut in its top edge, around the tag.
function notchedBox(width, height, tag){
  const r = RADIUS
  const left = tag.offsetLeft - MARGIN
  const right = tag.offsetLeft + tag.offsetWidth + MARGIN
  const depth = tag.offsetTop + tag.offsetHeight + MARGIN
  return `M${r} 0H${left}V${depth - r}a${r} ${r} 0 0 0 ${r} ${r}H${right - r}a${r} ${r} 0 0 0 ${r} ${-r}V0`
    + `H${width - r}a${r} ${r} 0 0 1 ${r} ${r}V${height - r}a${r} ${r} 0 0 1 ${-r} ${r}`
    + `H${r}a${r} ${r} 0 0 1 ${-r} ${-r}V${r}a${r} ${r} 0 0 1 ${r} ${-r}Z`
}

export default {
  props: {
    // { prefix, value, unit, label }
    items: { type: Array, required: true }
  },

  data(){
    return { progress: 0, ground: '' }
  },

  // The box rises first (see utils/reveal.js), then the figures count up.
  // With reduced motion nothing is revealed, so the final figures show at once.
  mounted(){
    const { root, tag } = this.$refs
    const draw = () => { this.ground = notchedBox(root.offsetWidth, root.offsetHeight, tag) }
    draw()
    this.resize = new ResizeObserver(draw)
    this.resize.observe(root)
    this.resize.observe(tag)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.progress = 1
      return
    }
    root.addEventListener('reveal', this.count, { once: true })
  },

  beforeUnmount(){
    this.resize.disconnect()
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

  // The shape is drawn, so its soft edge follows the notch too.
  &__ground {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    fill: var(--g-white);
    filter: drop-shadow(0 1px 3px rgba(19, 20, 21, .04)) drop-shadow(0 4px 12px rgba(19, 20, 21, .07));
  }

  &__list { position: relative; }

  // Sits in the notch.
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
    color: var(--g-white);
    text-transform: uppercase;
    white-space: nowrap;
  }

  &__item {
    padding: 12px 32px 20px;

    &:first-child { padding-top: 24px; padding-bottom: 16px; }
    & + & { border-top: 1px solid var(--g-canvas); }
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

  // Tablet: one row under the text.
  @media (min-width: 768px) and (max-width: 1199px) {
    &__list { display: flex; }

    &__item,
    &__item:first-child {
      flex: 1;
      padding: 24px 24px 16px;
    }

    &__item:first-child { padding-left: 32px; }
    &__item + &__item { border-top: 0; border-left: 1px solid var(--g-canvas); }
  }
}
</style>
