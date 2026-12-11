<template>
  <section id="how-i-work" class="hiw g-motion" aria-labelledby="hiw-title" ref="root">
    <div class="hiw__band" aria-hidden="true"></div>

    <div class="hiw__frame">
      <header class="hiw__header">
        <p class="t-eyebrow hiw__eyebrow">How I work</p>
        <h2 id="hiw-title" class="t-section hiw__title">From the business need to the first release.</h2>
      </header>

      <div class="hiw__process">
        <!-- Timeline: four steps on a track, the progress line runs from one mark to the next -->
        <ol class="hiw__steps">
          <span class="hiw__track" aria-hidden="true"></span>
          <span class="hiw__progress" aria-hidden="true" :style="progressStyle"></span>

          <li
            v-for="(step, i) in steps"
            :key="i"
            class="hiw__step"
            :class="{ 'is-active': i === active, 'is-done': i < active }"
            @click="go(i)">
            <span class="hiw__mark t-meta">{{ i + 1 }}</span>
            <div class="hiw__text">
              <p class="t-card hiw__step-title">{{ step.title }}</p>
              <p class="t-body hiw__step-desc">{{ step.desc }}</p>
            </div>
          </li>
        </ol>

        <!-- Stage: one visual per step, the older ones recede behind -->
        <div class="hiw__stage">
          <figure
            v-for="(step, i) in steps"
            :key="i"
            class="hiw__visual"
            :style="visualStyle(i)">
            <img :src="step.visual" :alt="step.alt" loading="lazy">
            <span class="hiw__shade" :style="{ opacity: shade(i) }"></span>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
const STEP = 4000

export default {
  name: 'HomeHowIWork',

  data(){
    return {
      active: 0,
      running: false,
      filling: false,
      steps: [
        { title: 'I start from the business question.', desc: 'What leadership has to decide, and what it is worth.', visual: '/statics/home/hiw-1.jpg', alt: 'A team framing the question on a wall of notes' },
        { title: 'I read the market from outside.', desc: 'Customers, competitors and other markets show where demand is going.', visual: '/statics/home/hiw-2.jpg', alt: 'A market trend slide' },
        { title: 'I align people on one direction.', desc: 'A vision and a roadmap that leadership, sometimes several companies, can share.', visual: '/statics/home/hiw-3.jpg', alt: 'An alignment session in an amphitheatre' },
        { title: 'I translate it into what gets built.', desc: 'The business case, the operating model and the channels that carry it.', visual: '/statics/home/hiw-4.jpg', alt: 'An app concept, blurred' }
      ]
    }
  },

  computed: {
    // The line fills the segment towards the next mark while a step is shown,
    // and runs to the end of the track on the last one.
    progressStyle(){
      const target = this.filling ? this.active + 1 : this.active
      const width = target >= this.steps.length
        ? '100%'
        : `calc(${target} * (var(--step) + var(--gap)) + 16px)`
      return {
        '--w': width,
        transition: this.filling ? `width ${STEP - 800}ms cubic-bezier(.45,0,.55,1) 400ms` : 'width .8s cubic-bezier(.45,0,.55,1)'
      }
    }
  },

  mounted(){
    this.observer = new IntersectionObserver(([entry]) => {
      entry.isIntersecting ? this.start() : this.stop()
    }, { threshold: .25 })
    this.observer.observe(this.$refs.root)
  },

  beforeUnmount(){
    this.stop()
    this.observer && this.observer.disconnect()
  },

  methods: {
    depth(i){ return this.active - i },

    visualStyle(i){
      const d = this.depth(i)
      if (d < 0) return { opacity: 0, transform: 'translateY(48px) scale(.97)', zIndex: 10 + i }
      return {
        opacity: 1,
        transform: `translateY(${-22 * d}px) scale(${1 - .05 * d})`,
        zIndex: 10 + i
      }
    },

    shade(i){
      const d = this.depth(i)
      return d > 0 ? Math.min(.55, .28 * d) : 0
    },

    start(){
      if (this.running) return
      this.running = true
      this.tick()
    },

    stop(){
      this.running = false
      clearTimeout(this.timer)
      this.filling = false
    },

    tick(){
      clearTimeout(this.timer)
      this.filling = false
      requestAnimationFrame(() => requestAnimationFrame(() => { if (this.running) this.filling = true }))
      this.timer = setTimeout(() => this.go((this.active + 1) % this.steps.length), STEP)
    },

    go(i){
      this.active = i
      if (this.running) this.tick()
    }
  }
}
</script>

<style lang="scss" scoped>
$ease: cubic-bezier(.22, .61, .36, 1);
$off: #2c302d;

.hiw {
  position: relative;
  padding: 0 8px;

  @media (min-width: 768px) { padding: 0 24px; }
  @media (min-width: 1200px) { padding: 0 72px; }

  // White band behind the top of the block: the dark frame overlaps the end of Market insights.
  &__band {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 200px;
    background: var(--g-white);
  }

  &__frame {
    position: relative;
    max-width: 1296px;
    margin: 0 auto;
    padding: 56px 16px 48px;
    border-radius: var(--g-radius);
    background: var(--g-dark);
    color: #fff;

    @media (min-width: 768px) { padding: 72px 24px 72px; }
    @media (min-width: 1200px) { padding: 88px 40px 96px; }
  }

  &__header {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-bottom: 48px;

    @media (min-width: 768px) { margin-bottom: 72px; }
  }

  &__eyebrow { color: var(--g-beige); }

  &__steps {
    --gap: 16px;
    --step: calc((100% - 3 * var(--gap)) / 4);
    position: relative;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--gap);
    padding-bottom: 40px;
    list-style: none;
  }

  &__track,
  &__progress {
    position: absolute;
    left: 0;
    top: 15px;
    height: 2px;
  }

  &__track { width: 100%; background: rgba(255, 255, 255, .12); }
  &__progress { width: var(--w); background: var(--g-accent); }

  &__step {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 20px;
    cursor: pointer;
  }

  &__mark {
    width: 32px;
    height: 32px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: $off;
    color: #fff;
    transition: background-color .5s ease, color .5s ease, transform .5s $ease;
  }

  .is-active &__mark,
  .is-done &__mark {
    background: var(--g-accent);
    color: var(--g-ink);
  }

  .is-active &__mark { animation: hiw-pop .5s $ease; }

  &__text {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-right: 24px;
  }

  &__step-title { color: #7a827c; transition: color .6s ease; }
  &__step-desc { color: #626a64; transition: color .6s ease; }
  &__step:hover &__step-title { color: #d8ddd9; }
  &__step:hover &__mark { transform: scale(1.1); }
  .is-active &__step-title { color: #fff; }
  .is-active &__step-desc { color: #b4bcb7; }

  &__stage {
    position: relative;
    aspect-ratio: 1216 / 750;
  }

  &__visual {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    aspect-ratio: 16 / 9;
    border-radius: var(--g-radius);
    overflow: hidden;
    transform-origin: 50% 50%;
    box-shadow: 0 -8px 32px rgba(0, 0, 0, .45);
    transition: transform 1s var(--ease-out), opacity .8s ease;
    will-change: transform, opacity;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__shade {
    position: absolute;
    inset: 0;
    background: #000;
    transition: opacity .9s $ease;
  }

  // Mobile: the steps stack, the track turns vertical.
  @media (max-width: 899px) {
    &__steps {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
      padding-bottom: 32px;
    }

    &__track,
    &__progress { display: none; }

    &__step {
      flex-direction: row;
      gap: 16px;
    }

    &__mark { flex: 0 0 32px; }
    &__text { padding-right: 0; }

    &__stage { aspect-ratio: 16 / 10; }
  }
}

@keyframes hiw-pop {
  0% { transform: scale(1); }
  45% { transform: scale(1.18); }
  100% { transform: scale(1); }
}
</style>
