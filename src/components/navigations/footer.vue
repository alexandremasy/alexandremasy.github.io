<template>
  <footer class="nav-footer">
    <!-- Let's talk: a white card riding on the top of the dark footer -->
    <div class="nav-footer__band g-wrap" :style="{ '--above': $route.meta.canvas || '#ffffff' }">
      <div class="nav-footer__card">
        <p class="t-body nav-footer__lead">{{ lead }}</p>
        <h2 class="t-section nav-footer__title">Let’s talk</h2>

        <div class="nav-footer__actions">
          <a
            href="mailto:hello@alexandremasy.com"
            class="nav-footer__mail"
            target="_blank"
            @click="onContact"
            @mouseenter="onMouseOver"
            @mouseleave="onMouseOut">
            hello@alexandremasy.com
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>

          <a
            href="https://www.linkedin.com/in/alexandremasy/"
            class="nav-footer__social"
            target="_blank"
            rel="nofollow noopener"
            aria-label="LinkedIn"
            @mouseenter="onMouseOver"
            @mouseleave="onMouseOut">
            <svg width="18" height="18" viewBox="0 0 16 17" fill="none" aria-hidden="true"><path d="M15.996 16.5V16.4993H16V10.6313C16 7.76065 15.382 5.54932 12.026 5.54932C10.4127 5.54932 9.33003 6.43465 8.88803 7.27399H8.84136V5.81732H5.65936V16.4993H8.9727V11.21C8.9727 9.81732 9.2367 8.47065 10.9614 8.47065C12.6607 8.47065 12.686 10.06 12.686 11.2993V16.5H15.996Z" fill="currentColor"/><path d="M0.263977 5.81812H3.58131V16.5001H0.263977V5.81812Z" fill="currentColor"/><path d="M1.92133 0.5C0.860667 0.5 0 1.36067 0 2.42133C0 3.482 0.860667 4.36067 1.92133 4.36067C2.982 4.36067 3.84267 3.482 3.84267 2.42133C3.842 1.36067 2.98133 0.5 1.92133 0.5Z" fill="currentColor"/></svg>
          </a>

          <a
            href="https://github.com/alexandremasy"
            class="nav-footer__social"
            target="_blank"
            rel="nofollow noopener"
            aria-label="GitHub"
            @mouseenter="onMouseOver"
            @mouseleave="onMouseOut">
            <svg width="18" height="18" viewBox="0 0 16 17" fill="none" aria-hidden="true"><path d="M7.999 0.666504C3.582 0.666504 0 4.2625 0 8.69851C0 12.2465 2.292 15.2565 5.472 16.3195C5.872 16.3935 6.018 16.1455 6.018 15.9325C6.018 15.7415 6.011 15.2365 6.007 14.5665C3.782 15.0515 3.312 13.4895 3.312 13.4895C2.949 12.5615 2.424 12.3145 2.424 12.3145C1.697 11.8165 2.478 11.8265 2.478 11.8265C3.281 11.8835 3.703 12.6545 3.703 12.6545C4.417 13.8815 5.576 13.5275 6.032 13.3215C6.104 12.8025 6.311 12.4485 6.54 12.2475C4.764 12.0445 2.896 11.3555 2.896 8.27851C2.896 7.40151 3.208 6.68451 3.72 6.12251C3.637 5.91951 3.363 5.1025 3.798 3.9975C3.798 3.9975 4.47 3.7815 5.998 4.82051C6.636 4.64251 7.32 4.5535 8.001 4.5505C8.68 4.5545 9.365 4.64251 10.004 4.82151C11.531 3.7825 12.202 3.9985 12.202 3.9985C12.638 5.10451 12.364 5.92051 12.282 6.12351C12.795 6.68551 13.104 7.40251 13.104 8.27951C13.104 11.3645 11.234 12.0435 9.452 12.2425C9.739 12.4905 9.995 12.9805 9.995 13.7295C9.995 14.8035 9.985 15.6695 9.985 15.9325C9.985 16.1475 10.129 16.3975 10.535 16.3185C13.71 15.2545 16 12.2455 16 8.69851C16 4.2625 12.418 0.666504 7.999 0.666504Z" fill="currentColor"/></svg>
          </a>
        </div>
      </div>
    </div>

    <!-- Copyright -->
    <div class="nav-footer__base">
      <div class="g-wrap">
        <div class="nav-footer__row">
          <branding-logo size="s" />
          <p class="t-meta-regular nav-footer__copy">© 2006 to {{ currentYear }} Alexandre Masy</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import BrandingLogo from '../brandings/logo.vue'
import Events from '../../utils/events'
import track from '../../utils/track'

export default {
  components: {
    BrandingLogo
  },

  computed: {
    // Each page can set its own invitation through the route meta.
    lead(){
      return this.$route.meta.footerLead || 'Working on a project like this one? Let’s find out together where your market is moving.'
    },

    currentYear() {
      return new Date().getFullYear()
    }
  },

  methods: {
    onContact(){
      track('contact_email', { location: 'footer', page_path: this.$route.path })
    },

    onMouseOver(event){
      Events.$emit('cursor.enter', event.currentTarget)
    },

    onMouseOut(){
      Events.$emit('cursor.leave')
    }
  }
}
</script>

<style lang="scss" scoped>
.nav-footer {
  // Top half transparent so the card sits on the page, bottom half dark.
  &__band {
    position: relative;
    padding-top: 0;
    padding-bottom: 0;
    background: linear-gradient(180deg, var(--above) 50%, var(--g-dark) 50%);
    max-width: none;
  }

  &__card {
    max-width: 1216px;
    margin: 0 auto;
    padding: 32px 20px;
    border-radius: 8px;
    background: var(--g-white);
    border: 1px solid rgba(19, 20, 21, .08);
    display: grid;
    gap: 16px;

    @media (min-width: 768px) { padding: 72px 80px; }

    @media (min-width: 900px) {
      grid-template-columns: 1fr auto;
      column-gap: 40px;
    }
  }

  &__lead { color: var(--g-muted); max-width: 340px; }
  &__title { color: var(--g-ink); }
  &__lead, &__title { grid-column: 1; }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-top: 16px;

    @media (min-width: 768px) { gap: 12px; }

    @media (min-width: 900px) {
      grid-column: 2;
      grid-row: 1 / span 2;
      align-self: end;
      margin-top: 0;
    }
  }

  &__mail {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px 12px 20px;
    border-radius: 9999px;
    background: var(--g-ink);
    color: #fff;
    font-family: 'Barlow', sans-serif;
    font-size: .875rem;
    font-weight: 500;
    line-height: 1.5;
    white-space: nowrap;
    transition: background-color .4s ease;

    &:hover { background-color: var(--g-green); }

    svg { transition: transform .4s var(--ease-out); }
    &:hover svg { transform: translate3d(2px, -2px, 0); }

    @media (max-width: 419px) {
      svg { display: none; }
    }

    @media (min-width: 768px) {
      padding: 12px 20px 12px 24px;
      font-size: 1rem;
    }
  }

  &__social {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 9999px;
    border: 1px solid #d5d8d6;
    color: var(--g-ink);
    transition: border-color .3s, background-color .3s, color .3s;

    &:hover {
      border-color: var(--g-ink);
      background: var(--g-ink);
      color: #fff;
    }

    @media (min-width: 768px) {
      width: 50px;
      height: 50px;
    }
  }

  &__base {
    background: var(--g-dark);
    padding: 16px 0 40px;
  }

  &__row {
    display: flex;
    align-items: center;
    gap: 16px;
    padding-top: 24px;
    border-top: 1px solid rgba(255, 255, 255, .1);
  }

  &__copy { color: #9aa39d; }
}
</style>
