<template>
  <!-- Overlay for a cover whose case is shared on request: a badge, and once someone clicks, a blurred veil with one button to ask for access. -->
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
        @click.stop>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        {{ cta }}
      </a>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OnRequest',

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
    transition: opacity .3s;
  }

  &__veil {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: rgba(0, 65, 44, .25);
    backdrop-filter: blur(28px);
    -webkit-backdrop-filter: blur(28px);
    opacity: 0;
    transition: opacity .4s;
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
    transition: background-color .3s;

    &:hover { background-color: theme('colors.light.10'); }
  }

  &.-revealed {
    .on-request__badge { opacity: 0; }
    .on-request__veil { opacity: 1; pointer-events: auto; }
  }
}
</style>
