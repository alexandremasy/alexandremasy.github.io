<template>
  <section class="whatif g-wrap" aria-labelledby="whatif-title">
    <h2 id="whatif-title" class="t-section whatif__title">See your market<br>the way your clients do.</h2>

    <div class="whatif__grid g-cols">
      <p class="t-eyebrow whatif__label">What if…</p>
      <ul class="whatif__questions">
        <li v-for="q in questions" :key="q" class="t-lead whatif__question">{{ q }}</li>
      </ul>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HomeWhatIf',

  data(){
    return {
      questions: [
        'You knew where your market will be in three years, and your place in it?',
        'Your experience strategy answered the business goals, and not only the next release?',
        'Leadership had one direction it could defend and act on?',
        'Your teams saw the market from the outside, through real clients and real studies?',
        'Someone stayed after the strategy, and carried it until it ships?'
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.whatif {
  padding-top: 80px;
  padding-bottom: 80px;

  @media (min-width: 768px) {
    padding-top: 120px;
    padding-bottom: 120px;
  }

  &__title {
    color: var(--g-ink);
    margin-bottom: 40px;

    @media (min-width: 768px) { margin-bottom: 56px; }
  }

  &__label { color: var(--g-green); }

  &__questions {
    display: grid;
    gap: 32px var(--g-gap);
    grid-template-columns: minmax(0, 1fr);
    list-style: none;

    @media (min-width: 600px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @media (min-width: 900px) { grid-column: 2 / span 2; }
  }

  &__question {
    position: relative;
    padding: 16px 24px 0 0;
    border-top: 1px solid var(--g-line);
    color: var(--g-ink);
    transition: color .4s ease;

    // A green rule runs along the top on hover.
    &::before {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      top: -1px;
      height: 2px;
      background: var(--g-green);
      transform: scaleX(0);
      transform-origin: left center;
      transition: transform .7s var(--ease-out);
    }

    &:hover { color: var(--g-green); }
    &:hover::before { transform: scaleX(1); }
  }
}
</style>
