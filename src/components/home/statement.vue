<template>
  <header class="statement g-wrap g-motion">
    <div class="statement__headline">
      <p class="t-eyebrow statement__eyebrow">Senior Service and Experience Strategist</p>
      <h1 class="t-display statement__title">
        <span class="statement__line">The <span class="statement__circled">outside<svg class="statement__circle" viewBox="0 0 381 122" fill="none" preserveAspectRatio="none" aria-hidden="true"><path d="M11.593 75.9472C-13.8231 14.331 210.686 -12.0759 342.002 11.3969C409.778 26.0675 392.834 102.354 231.866 117.025C104.785 128.761 -13.8231 111.156 3.12098 58.3426C20.065 14.331 189.506 -3.27358 371.654 2.59462" stroke-width="3" stroke-linecap="round" stroke="currentColor" vector-effect="non-scaling-stroke" pathLength="1"/></svg></span> view</span><br>
        <span class="statement__line">inside the company.</span>
      </h1>
    </div>

    <p class="statement__lead">Twenty years reading markets and turning them into experience strategies that ship, from restaurants to public services to banking.</p>

    <a class="statement__cta t-meta" href="#how-i-work">
      <span class="statement__cta-line" aria-hidden="true"></span>
      SEE HOW I WORK
    </a>
  </header>
</template>

<style lang="scss" scoped>
.statement {
  padding-top: 40px;
  padding-bottom: 64px;

  @media (min-width: 768px) {
    padding-top: 72px;
    padding-bottom: 96px;
  }

  // Entrance: each line rises in turn, then the circle draws itself.
  &__eyebrow,
  &__line,
  &__lead,
  &__cta {
    animation: statement-rise 1.1s var(--ease-out) both;
  }

  &__line { display: inline-block; }

  &__eyebrow { animation-delay: .1s; }
  &__line:first-child { animation-delay: .2s; }
  &__line + br + &__line { animation-delay: .32s; }
  &__lead { animation-delay: .5s; }
  &__cta { animation-delay: .62s; }

  &__circle path {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: statement-draw 1.3s var(--ease-in-out) .95s forwards;
  }

  &__eyebrow { color: var(--g-green); }

  &__title {
    margin-top: 24px;
    color: var(--g-ink-soft);
  }

  &__circled {
    position: relative;
    white-space: nowrap;
  }

  &__circle {
    position: absolute;
    left: -.1em;
    top: -.02em;
    width: calc(100% + .3em);
    height: 1.2em;
    color: var(--g-green);
    pointer-events: none;
  }

  &__lead {
    margin-top: 36px;
    max-width: 760px;
    color: var(--g-ink-soft);
    font-family: 'Barlow', sans-serif;
    font-size: 20px;
    line-height: 1.4;

    @media (min-width: 768px) { font-size: 26px; line-height: 1.38; }
  }

  &__cta {
    margin-top: 36px;
    display: inline-flex;
    align-items: center;
    gap: 14px;
    color: var(--g-ink-soft);
    letter-spacing: .02em;
  }

  &__cta-line {
    width: 28px;
    height: 1.5px;
    background: var(--g-green);
    transition: width .3s ease;
  }

  &__cta:hover &__cta-line { width: 44px; }
  &__cta { transition: color .3s ease; }
  &__cta:hover { color: var(--g-green); }
}

@keyframes statement-rise {
  from { opacity: 0; transform: translate3d(0, 40px, 0); }
  to { opacity: 1; transform: none; }
}

@keyframes statement-draw {
  to { stroke-dashoffset: 0; }
}
</style>
