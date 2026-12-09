<template>
  <!-- Overlay for a cover whose case is shared on request: a badge, and on hover a blurred veil with one button to ask for access. -->
  <div class="on-request" :class="{ '-revealed': revealed }">
    <span class="on-request__badge">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      {{ label }}
    </span>

    <div class="on-request__veil" :aria-hidden="!revealed">
      <a
        :href="mailto"
        class="on-request__cta"
        :tabindex="revealed ? 0 : -1"
        @click.stop="onRequest">
        <svg class="on-request__lock" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" stroke-width="2"/>
          <path class="on-request__shackle" d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        {{ cta }}
      </a>
    </div>
  </div>
</template>

<script>
import track from '../../utils/track'

export default {
  name: 'OnRequest',

  data(){
    return { seen: false }
  },

  watch: {
    // Interest signal: someone opened the veil (counted once per page view).
    revealed(value){
      if (value && !this.seen) {
        this.seen = true
        track('view_on_request', { case_name: this.name })
      }
    }
  },

  methods: {
    onRequest(){
      track('request_access', { case_name: this.name })
    }
  },

  props: {
    // The case name, used in the subject of the request email.
    name: { type: String, required: true },
    label: { type: String, default: 'On request' },
    cta: { type: String, default: 'Request access by email' },
    revealed: { type: Boolean, default: false }
  },

  computed: {
    mailto(){
      return `mailto:hello@alexandremasy.com?subject=${ encodeURIComponent(`Case request: ${ this.name }`) }`
    }
  }
}
</script>

<style lang="scss" scoped>
// Motion: going in is unhurried (the veil settles, then the button arrives),
// going out is quick and all at once, so leaving the card never feels sticky.
$ease-out: cubic-bezier(.22, 1, .36, 1);
$ease-back: cubic-bezier(.34, 1.4, .64, 1);

.on-request {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 24px;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;

  &__badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px 6px 10px;
    border-radius: 4px;
    background: theme('colors.light.90');
    color: theme('colors.white');
    font-size: 13px;
    font-weight: 600;
    letter-spacing: .02em;
    transition: opacity .35s $ease-out .1s, transform .45s $ease-out .1s;
  }

  &__veil {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: rgba(0, 65, 44, 0);
    backdrop-filter: blur(0);
    -webkit-backdrop-filter: blur(0);
    transition:
      backdrop-filter .3s ease-out,
      -webkit-backdrop-filter .3s ease-out,
      background-color .3s ease-out;
  }

  &__cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 24px 12px 20px;
    border-radius: 9999px;
    background: theme('colors.white');
    color: theme('colors.light.90');
    font-size: 1rem;
    font-weight: 500;
    box-shadow: 0 12px 32px -12px rgba(0, 26, 15, .45);
    opacity: 0;
    transform: translateY(12px) scale(.94);
    transition:
      opacity .2s ease-out,
      transform .25s ease-out,
      background-color .3s;

    &:hover {
      background-color: theme('colors.light.00');

      .on-request__shackle { transform: translateY(-3px) rotate(-12deg); }
    }
  }

  &__shackle {
    transform-box: fill-box;
    transform-origin: 100% 100%;
    transition: transform .35s $ease-back;
  }

  &.-revealed {
    .on-request__badge {
      opacity: 0;
      transform: translateY(-12px);
      transition: opacity .2s ease-out, transform .3s $ease-out;
    }

    .on-request__veil {
      pointer-events: auto;
      background: rgba(0, 65, 44, .25);
      backdrop-filter: blur(28px);
      -webkit-backdrop-filter: blur(28px);
      transition:
        backdrop-filter .6s $ease-out,
        -webkit-backdrop-filter .6s $ease-out,
        background-color .6s $ease-out;
    }

    .on-request__cta {
      opacity: 1;
      transform: none;
      transition:
        opacity .35s $ease-out .15s,
        transform .55s $ease-back .15s,
        background-color .3s;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &__badge,
    &__veil,
    &__cta,
    &.-revealed .on-request__badge,
    &.-revealed .on-request__veil,
    &.-revealed .on-request__cta {
      transform: none;
      transition-property: opacity, backdrop-filter, -webkit-backdrop-filter, background-color;
      transition-duration: .2s;
      transition-delay: 0s;
    }
  }
}
</style>
