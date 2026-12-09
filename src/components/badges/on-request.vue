<template>
  <!-- Overlay for a cover whose case is shared on request: a badge, and a veil once someone tries to open it. -->
  <div class="on-request" :class="{ '-revealed': revealed }">
    <span class="on-request__badge">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      {{ label }}
    </span>

    <div class="on-request__veil" :aria-hidden="!revealed">
      <span class="on-request__lock">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </span>
      <span class="on-request__message">{{ message }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OnRequest',

  props: {
    label: { type: String, default: 'On request' },
    message: { type: String, default: 'Shared on request' },
    revealed: { type: Boolean, default: false }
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
    gap: 10px;
    background: rgba(0, 65, 44, .35);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    color: theme('colors.white');
    opacity: 0;
    transition: opacity .4s;
  }

  &__lock {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    border-radius: 9999px;
    background: theme('colors.white');
    color: theme('colors.forest.90');
  }

  &__message {
    font-size: 18px;
    font-weight: 500;
  }

  &.-revealed {
    .on-request__badge { opacity: 0; }
    .on-request__veil { opacity: 1; }
  }
}
</style>
