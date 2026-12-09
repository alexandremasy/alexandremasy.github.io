<template>
  <!-- Overlay for a cover whose case is shared on request: a badge, and a veil with the way to ask once someone tries to open it. -->
  <div class="on-request" :class="{ '-revealed': revealed }">
    <span class="on-request__badge">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      {{ label }}
    </span>

    <div class="on-request__veil" :aria-hidden="!revealed">
      <p class="h3 text-light-90">{{ title }}</p>
      <p class="on-request__text text-light-60">{{ text }}</p>
      <a
        :href="mailto"
        class="on-request__cta"
        :tabindex="revealed ? 0 : -1"
        @click.stop>
        {{ cta }}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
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
    title: { type: String, default: 'This case is shared on request' },
    text: { type: String, default: 'It covers confidential work. Ask me and I will send you the link.' },
    cta: { type: String, default: 'Ask for the case' },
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
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 24px;
    text-align: center;
    background: rgba(251, 252, 252, .82);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    opacity: 0;
    transition: opacity .4s;
  }

  &__text {
    max-width: 34ch;
    font-size: 1rem;
  }

  &__cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 12px;
    padding: 12px 20px 12px 24px;
    border-radius: 9999px;
    background: theme('colors.light.90');
    color: theme('colors.light.00');
    font-weight: 500;
    transition: background-color .3s;

    &:hover { background-color: theme('colors.light.70'); }
  }

  &.-revealed {
    .on-request__badge { opacity: 0; }
    .on-request__veil { opacity: 1; pointer-events: auto; }
  }
}
</style>
