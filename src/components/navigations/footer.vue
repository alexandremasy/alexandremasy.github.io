<template>
  <footer class="nav-footer pt-12 md:pt-20 pb-8 md:pb-10">
    <div class="container-col-2 flow-s">
      <!-- Contact -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <h2 class="h1 text-light-90">Wanna talk?</h2>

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

      <!-- Copyright -->
      <div class="flex items-center gap-4 border-t border-t-light-10 pt-6">
        <branding-logo size="s" />
        <p class="body4 text-light-40">©2006 - {{ currentYear }} Alexandre Masy</p>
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
  &__actions {
    display: flex;
    align-items: center;
    gap: 8px;

    @screen md { gap: 12px; }
  }

  &__mail {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px 12px 20px;
    border-radius: 9999px;
    background: theme('colors.light.90');
    color: theme('colors.light.00');
    font-family: theme('fontFamily.sans');
    font-size: .875rem;
    font-weight: 500;
    line-height: 1.5;
    white-space: nowrap;
    transition: background-color .3s;

    &:hover { background-color: theme('colors.light.70'); }

    @screen md {
      padding: 12px 20px 12px 24px;
      font-size: 1rem;
    }
  }

  &__social {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;

    @screen md {
      width: 50px;
      height: 50px;
    }
    border-radius: 9999px;
    border: 1px solid theme('colors.light.20');
    color: theme('colors.light.70');
    transition: border-color .3s, color .3s;

    &:hover {
      border-color: theme('colors.light.70');
      color: theme('colors.light.90');
    }
  }
}
</style>
