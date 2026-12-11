<template>
  <section class="insights g-motion" aria-labelledby="insights-title" ref="root">
    <div class="g-wrap insights__wrap">
      <header class="insights__header">
        <p class="t-eyebrow insights__eyebrow">From market insights to business changes</p>
        <h2 id="insights-title" class="t-section insights__title">What changed once the market was read.</h2>
      </header>

      <div class="insights__slides g-cols">
        <!-- Card: photo, client, the claim -->
        <!-- Swipe or drag the card to move between markets -->
        <div
          ref="card"
          class="insights__card"
          :class="{ 'is-dragging': dragging }"
          :style="{ '--dir': dir }"
          @pointerdown="onDown"
          @pointermove="onMove"
          @pointerup="onUp"
          @pointercancel="onCancel"
          @lostpointercapture="onCancel">
          <article
            v-for="(item, i) in items"
            :key="item.key"
            class="insights__content"
            :class="state(i)"
            :style="slideStyle(i)"
            :aria-hidden="i !== active">
            <img class="insights__photo" :src="item.photo" alt="" loading="lazy">
            <div class="insights__tint"></div>
            <img class="insights__logo" src="/statics/home/logo-bnppf.svg" alt="BNP Paribas Fortis">
            <div class="insights__claim">
              <p class="t-eyebrow insights__context">{{ item.context }}</p>
              <p class="t-headline insights__headline">{{ item.claim }}</p>
            </div>
          </article>
        </div>

        <!-- Changes: what the client did with it -->
        <div class="insights__changes">
          <div
            v-for="(item, i) in items"
            :key="item.key"
            class="insights__column"
            :class="state(i)"
            :aria-hidden="i !== active">
            <div class="insights__impacts">
              <div v-for="change in item.changes" :key="change[0]" class="insights__change">
                <p class="t-lead-strong">{{ change[0] }}</p>
                <p class="t-body insights__muted">{{ change[1] }}</p>
              </div>
            </div>
            <div class="insights__found">
              <p class="t-lead-strong">How I found it</p>
              <ul class="t-body insights__muted insights__list">
                <li v-for="line in item.found" :key="line">{{ line }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Markets: tabs with their progress line -->
      <div class="insights__markets g-cols" role="tablist">
        <button
          v-for="(item, i) in items"
          :key="item.key"
          class="insights__market t-lead-strong"
          :class="{ 'is-active': i === active }"
          role="tab"
          :aria-selected="i === active"
          :style="{ '--hue': item.hue }"
          @click="go(i)">
          <span class="insights__line"></span>
          <span class="insights__progress" :style="i === active ? progressStyle : null"></span>
          {{ item.market }}
        </button>
      </div>
    </div>
  </section>
</template>

<script>
const SLIDE = 5333

export default {
  name: 'HomeInsights',

  data(){
    return {
      active: 0,
      previous: null,
      running: false,
      progressStyle: null,
      items: [
        {
          key: 'lending',
          market: 'Business lending',
          hue: '#c7732e',
          photo: '/statics/home/insight-lending.jpg',
          context: 'Rethinking how a bank lends to entrepreneurs.',
          claim: 'Behind every business loan, clients and advisors wanted the same three things: less waiting, fewer repeats, and a clear view of where it stands.',
          changes: [
            ['One product direction', 'One governance body now holds it, in place of competing project requests.'],
            ['Faster at every release', 'Time to credit drops each time a new release goes live.']
          ],
          found: ['Client interviews', 'Advisor interviews', 'Workshops with 50+ people across the bank']
        },
        {
          key: 'payments',
          market: 'Everyday payments',
          hue: '#5c6b9e',
          photo: '/statics/home/insight-payments.jpg',
          context: 'Picturing how people will pay in the coming years.',
          claim: 'People are ready to let an AI agent shop for them. They still want to give the final yes before any money moves.',
          changes: [
            ['More transparency', 'Customers see what happens to each payment, in the bank’s app and website.'],
            ['More control', 'Customers manage their own payments in digital channels.']
          ],
          found: ['Customer interviews', 'Market research']
        },
        {
          key: 'insurance',
          market: 'Insurance',
          hue: '#548c8f',
          photo: '/statics/home/insight-insurance.jpg',
          context: 'Shaping the future of insurance sold by a bank.',
          claim: 'People’s lives change faster than their insurance. They move, work from home, share a car, and their contract stays the same until the renewal date.',
          changes: [
            ['Cover that moves with life', 'Adjusted, paused or extended when life changes, not once a year.'],
            ['Offered when it matters', 'When someone moves house, buys a car or has a child.']
          ],
          found: ['Market research in several countries', 'Strategic benchmarks']
        }
      ]
    }
  },

  mounted(){
    this.observer = new IntersectionObserver(([entry]) => {
      entry.isIntersecting ? this.start() : this.stop()
    }, { threshold: .3 })
    this.observer.observe(this.$refs.root)
  },

  beforeUnmount(){
    this.stop()
    this.observer && this.observer.disconnect()
  },

  methods: {
    state(i){
      if (i === this.active) return 'is-active'
      if (i === this.previous) return 'is-leaving'
      return 'is-waiting'
    },

    start(){
      if (this.running) return
      this.running = true
      this.schedule()
    },

    stop(){
      this.running = false
      clearTimeout(this.timer)
      this.progressStyle = null
    },

    schedule(){
      clearTimeout(this.timer)
      // Restart the progress line from zero, then let it run for one slide.
      this.progressStyle = { transform: 'scaleX(0)', transition: 'none' }
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!this.running) return
        this.progressStyle = { transform: 'scaleX(1)', transition: `transform ${SLIDE}ms linear` }
      }))
      this.timer = setTimeout(() => this.go((this.active + 1) % this.items.length), SLIDE)
    },

    go(i){
      if (i !== this.active){
        this.previous = this.active
        this.active = i
      }
      if (this.running) this.schedule()
    }
  }
}
</script>

<style lang="scss" scoped>
$ease: cubic-bezier(.22, .61, .36, 1);

.insights {
  background: var(--g-white);
  overflow: hidden;
  padding-top: 80px;
  padding-bottom: 56px;

  @media (min-width: 768px) { padding-top: 120px; }
  @media (min-width: 900px) { padding-bottom: 0; }

  &__wrap {
    display: flex;
    flex-direction: column;
  }

  &__header {
    order: -2;
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 48px;

    @media (min-width: 768px) { margin-bottom: 96px; }
  }

  &__eyebrow { color: var(--g-green); }
  &__title { color: var(--g-ink); max-width: 1129px; }

  // On desktop the changes sit in the first column and the card spans the two others.
  &__slides { align-items: stretch; }

  &__changes {
    position: relative;
    display: grid;

    @media (min-width: 900px) {
      grid-column: 1;
      grid-row: 1;
    }
  }

  &__card {
    position: relative;
    box-shadow: 0 24px 48px rgba(18, 21, 18, .18);
    overflow: hidden;
    border-radius: var(--g-radius);
    background: var(--g-dark);
    height: 420px;

    @media (min-width: 768px) { height: 456px; }

    @media (min-width: 900px) {
      grid-column: 2 / span 2;
      grid-row: 1;
    }
  }

  // Slides: the active one in place, the previous one leaving, the others waiting on the right.
  &__content {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 24px;
    transition: transform .8s var(--ease-in-out);

    @media (min-width: 768px) { padding: 36px 36px 40px; }

    &.is-active { transform: translateX(0); }
    &.is-leaving { transform: translateX(-100%); }
    &.is-waiting { transform: translateX(100%); transition: none; }
  }

  &__photo,
  &__tint {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  &__photo {
    object-fit: cover;
    transform: scale(1.08);
    transition: transform 6s var(--ease-out);
  }

  .is-active &__photo { transform: scale(1); }

  &__logo,
  &__context,
  &__headline {
    opacity: 0;
    transform: translate3d(0, 20px, 0);
    transition: opacity .6s ease, transform .9s var(--ease-out);
  }

  .is-active &__logo { transition-delay: .25s; }
  .is-active &__context { transition-delay: .35s; }
  .is-active &__headline { transition-delay: .45s; }

  .is-active &__logo,
  .is-active &__context,
  .is-active &__headline {
    opacity: 1;
    transform: none;
  }
  &__tint { background: linear-gradient(180deg, rgba(0, 110, 74, 0) 0%, rgba(0, 28, 20, .92) 100%); }

  &__logo {
    position: relative;
    width: 160px;
    height: auto;

    @media (min-width: 768px) { width: 193px; }
  }

  &__claim {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: #fff;
  }

  &__context { color: rgba(255, 255, 255, .8); }

  &__column {
    grid-area: 1 / 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 32px;
    padding-top: 32px;
    transition: transform .8s var(--ease-out), opacity .6s ease;

    @media (min-width: 900px) { padding: 0 40px 0 0; }

    &.is-active { opacity: 1; transform: translateX(0); }
    &.is-leaving { opacity: 0; transform: translateX(-40px); }
    &.is-waiting { opacity: 0; transform: translateX(240px); transition: none; }
  }

  &__impacts {
    display: flex;
    flex-direction: column;
    gap: 32px;
  }

  &__change {
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: var(--g-ink);
  }

  &__found {
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: var(--g-ink);
  }

  &__muted { color: var(--g-list); }

  &__list {
    padding-left: 18px;
    list-style: disc;
  }

  &__markets {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-top: 32px;

    // Mobile: the tabs come first, then the card, then what changed.
    @media (max-width: 899px) {
      margin-top: 0;
      margin-bottom: 16px;
      order: -1;
    }
  }

  &__market {
    position: relative;
    padding: 16px 0;
    text-align: center;
    color: var(--g-ink);
    opacity: .45;
    transition: opacity .4s ease;
    font-size: 15px;

    @media (min-width: 768px) {
      padding: 48px 0 96px;
      font-size: 22px;
    }

    &:hover,
    &.is-active { opacity: 1; }

    &:hover .insights__line { background: var(--hue); opacity: .35; }
  }

  &__line,
  &__progress {
    position: absolute;
    left: 0;
    top: 0;
    height: 2px;
    background: var(--hue);
  }

  &__line {
    width: calc(100% + var(--g-gap));
    background: #e4e2da;
  }

  &__market:last-child &__line { width: 100%; }

  &__progress {
    width: 100%;
    transform: scaleX(0);
    transform-origin: left center;
  }
}
</style>
