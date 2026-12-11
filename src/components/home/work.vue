<template>
  <section class="work g-wrap g-motion" aria-label="Work">
    <div class="work__grid g-cols" @click="onCaseClick">

      <!-- Business lending: shared on request, no link -->
      <article
        class="work__card -wide"
        tabindex="0"
        @mouseenter="revealed = true; onOver($event, 'forest')"
        @mouseleave="revealed = false; onOut()"
        @focusin="revealed = true"
        @focusout="revealed = false"
        @click="revealed = true">
        <div class="work__text">
          <p class="t-meta work__sector">Banking · BNP Paribas Fortis</p>
          <h3 class="t-card work__title">Business loans are being rebuilt with AI as one experience for clients and advisors, with time to credit dropping at every release until 2030.</h3>
          <p class="t-body work__role">I built the case that launched the programme, then carried it with the product leaders: an ideation with more than fifty people, client interviews against the market, and a roadmap ready for the first release.</p>
        </div>
        <figure class="work__visual">
          <img class="work__cover" src="/statics/home/work-bnp.jpg" alt="Pro Loans ecosystem workshop" loading="lazy">
          <on-request name="Pro Loans Ecosystem" :revealed="revealed" />
        </figure>
      </article>

      <router-link class="work__card" :to="{ name: 'case-myexperts' }" data-case="MyExperts" @mouseenter="onOver($event, 'gold')" @mouseleave="onOut">
        <div class="work__text">
          <p class="t-meta work__sector">Private banking and wealth · BNP Paribas Fortis</p>
          <h3 class="t-card work__title">Advisors now open client conversations with the bank’s platform, reaching more clients in every segment.</h3>
          <p class="t-body work__role">I found out why clients left after one article, then reshaped the platform with the teams who run it.</p>
        </div>
        <figure class="work__visual -myexperts">
          <i class="work__blob -b1"></i><i class="work__blob -b2"></i><i class="work__blob -b3"></i>
          <div class="work__phone">
            <div class="work__screen">
              <div class="work__screens">
                <img src="/statics/home/work-myexperts-screen-1.png" alt="MyExperts home">
                <img src="/statics/home/work-myexperts-screen-2.png" alt="MyExperts article">
                <img src="/statics/home/work-myexperts-screen-3.png" alt="MyExperts course">
              </div>
            </div>
          </div>
        </figure>
      </router-link>

      <router-link class="work__card" :to="{ name: 'case-sayl' }" data-case="Sayl" @mouseenter="onOver($event, 'teal')" @mouseleave="onOut">
        <div class="work__text">
          <p class="t-meta work__sector">Hospitality · Sayl</p>
          <h3 class="t-card work__title">During the Covid lockdowns, restaurants switched to pickup and delivery at the press of a button, and stayed open.</h3>
          <p class="t-body work__role">I designed one platform around how restaurants sell, cook and bring guests back. When I left, it ran 100+ restaurants and 10.000+ orders a week.</p>
        </div>
        <figure class="work__visual -sayl">
          <img class="work__mark -m1" src="/statics/home/sayl-mark.svg" alt="" aria-hidden="true">
          <img class="work__mark -m2" src="/statics/home/sayl-mark.svg" alt="" aria-hidden="true">
          <img class="work__logo" src="/statics/home/sayl-logo.svg" alt="Sayl">
        </figure>
      </router-link>

      <router-link class="work__card" :to="{ name: 'case-idf' }" data-case="International Duty Free" @mouseenter="onOver($event, 'orange')" @mouseleave="onOut">
        <div class="work__text">
          <p class="t-meta work__sector">Travel retail · International Duty Free</p>
          <h3 class="t-card work__title">Travellers now shop their duty free before the trip and collect it at the airport.</h3>
          <p class="t-body work__role">I designed the e-shop, aligned the operator, airports and brands on it, and followed it through to delivery.</p>
        </div>
        <figure class="work__visual -idf">
          <i class="work__blob -b1"></i><i class="work__blob -b2"></i><i class="work__blob -b3"></i>
          <div class="work__browser">
            <div class="work__chrome"><i></i><i></i><i></i></div>
            <div class="work__viewport">
              <img class="work__page" src="/statics/home/work-idf-page.jpg" alt="International Duty Free e-shop" loading="lazy">
            </div>
          </div>
        </figure>
      </router-link>

      <router-link class="work__card" :to="{ name: 'case-cdm' }" data-case="Actiris" @mouseenter="onOver($event, 'blue')" @mouseleave="onOut">
        <div class="work__text">
          <p class="t-meta work__sector">Public service · Actiris, Brussels</p>
          <h3 class="t-card work__title">A team new to design now builds and runs its own guidance service, online and on site.</h3>
          <p class="t-body work__role">I brought design methods into Actiris and coached the team until they could run the service alone.</p>
        </div>
        <figure class="work__visual -cdm">
          <i class="work__blob -b1"></i><i class="work__blob -b2"></i><i class="work__blob -b3"></i>
          <div class="work__tile">
            <img class="work__tiles" src="/statics/home/work-cdm-screens.png" alt="Cité des Métiers screens" loading="lazy">
          </div>
        </figure>
      </router-link>

    </div>
  </section>
</template>

<script>
import OnRequest from '../badges/on-request.vue'
import track from '../../utils/track'
import Events from '../../utils/events'

export default {
  name: 'HomeWork',
  components: { OnRequest },

  data(){
    return { revealed: false }
  },

  methods: {
    onOver(event, hue){
      Events.$emit('cursor.enter', event.currentTarget, hue)
    },

    onOut(){
      Events.$emit('cursor.leave')
    },

    onCaseClick(event){
      const link = event.target.closest('a.work__card')
      if (!link) return
      track('select_case', {
        case_name: link.dataset.case || link.getAttribute('href'),
        link_url: link.getAttribute('href')
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.work {
  padding-top: 24px;
  padding-bottom: 96px;

  @media (min-width: 768px) { padding-bottom: 120px; }

  &__card {
    display: flex;
    flex-direction: column;
    background: var(--g-white);
    border-radius: var(--g-radius);
    overflow: hidden;
    position: relative;
    outline: none;
    transform: translateZ(0);
    transition: transform .6s var(--ease-out);

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      box-shadow: 0 24px 60px rgba(18, 21, 18, .12);
      opacity: 0;
      transition: opacity .6s var(--ease-out);
      pointer-events: none;
    }

    &:hover,
    &:focus-visible {
      transform: translate3d(0, -4px, 0);

      &::after { opacity: 1; }
    }

    &.-wide {
      @media (min-width: 900px) { grid-column: span 2; }
    }
  }

  &__text {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 24px 20px 24px 24px;

    @media (min-width: 768px) { padding: 24px 20px 24px 28px; }
  }

  &__sector { color: var(--g-green); }
  &__title {
    color: var(--g-ink);
    transition: color .4s ease;
  }

  &__card:hover &__title { color: var(--g-green); }
  &__role { color: var(--g-muted); }

  &__visual {
    position: relative;
    flex: 0 0 auto;
    height: 300px;
    overflow: hidden;
    background-size: cover;
    background-position: center;

    @media (min-width: 768px) { height: 360px; }
  }

  &__cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.2s var(--ease-out);
  }

  &__card:hover &__cover { transform: scale(1.04); }

  // Devices float up a little on hover.
  &__phone,
  &__browser,
  &__tile { transition: transform .8s var(--ease-out); }
  &__card:hover &__phone,
  &__card:hover &__browser,
  &__card:hover &__tile { transform: translate3d(0, -8px, 0); }

  // Live gradient backgrounds: three soft blobs drifting on a 16 s loop (Figma motion).
  &__visual.-myexperts { background: linear-gradient(170deg, #f7ebcb, #e9b86a); --c1: #f07d4a; --c2: #ffe7b0; --c3: #e8577a; }
  &__visual.-idf { background: linear-gradient(170deg, #fbe3d3, #ee9a86); --c1: #f6a04d; --c2: #ffd9c9; --c3: #c84fa8; }
  &__visual.-cdm { background: linear-gradient(170deg, #e3e8fa, #8fa2ec); --c1: #5f74f0; --c2: #e1e8ff; --c3: #b48bf5; }

  &__blob {
    position: absolute;
    border-radius: 50%;
    will-change: transform;

    &.-b1 {
      left: -35%; top: 25%; width: 110%; aspect-ratio: 1;
      background: radial-gradient(closest-side, var(--c1), transparent);
      animation: work-blob-1 16s ease-in-out infinite;
    }

    &.-b2 {
      left: 45%; top: -33%; width: 93%; aspect-ratio: 1;
      background: radial-gradient(closest-side, var(--c2), transparent);
      animation: work-blob-2 16s ease-in-out infinite;
    }

    &.-b3 {
      left: 10%; top: 55%; width: 77%; aspect-ratio: 1;
      background: radial-gradient(closest-side, var(--c3), transparent);
      animation: work-blob-3 16s ease-in-out infinite;
    }
  }

  // Sayl: the two background marks turn slowly, the logo breathes.
  &__visual.-sayl { background: linear-gradient(170deg, #0b6e78, #18aeb2); }

  &__mark {
    position: absolute;
    opacity: .1;
    max-width: none;
    will-change: transform;

    &.-m1 { left: -25%; top: 15%; width: 87%; animation: work-mark-1 16s ease-in-out infinite; }
    &.-m2 { left: 55%; top: -35%; width: 67%; opacity: .08; animation: work-mark-2 16s ease-in-out infinite; }
  }

  &__logo {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 54%;
    max-width: 211px;
    transform: translate(-50%, -50%);
    animation: work-logo 16s ease-in-out infinite;
  }

  &__card:hover &__logo { animation-play-state: paused; }

  // MyExperts: phone with three screens sliding by
  &__phone {
    position: absolute;
    left: 50%;
    top: 20px;
    width: 156px;
    height: 320px;
    margin-left: -78px;
    padding: 6px;
    border-radius: 28px;
    background: #16181a;
    box-shadow: 0 20px 40px rgba(20, 20, 60, .25);
  }

  &__screen {
    width: 144px;
    height: 308px;
    border-radius: 22px;
    overflow: hidden;
    background: #fff;
  }

  &__screens {
    display: flex;
    width: 432px;
    animation: work-screens 16s infinite;

    img { width: 144px; flex: 0 0 144px; align-self: flex-start; }
  }

  // International Duty Free: browser scrolling down the e-shop
  &__browser {
    position: absolute;
    left: 50%;
    top: 40px;
    width: 314px;
    height: 330px;
    margin-left: -157px;
    border-radius: var(--g-radius);
    overflow: hidden;
    background: #fff;
    box-shadow: 0 20px 40px rgba(60, 30, 10, .2);
  }

  &__chrome {
    display: flex;
    gap: 5px;
    padding: 9px 12px;

    i { width: 7px; height: 7px; border-radius: 50%; background: #d9d6ce; }
  }

  &__viewport {
    height: 305px;
    overflow: hidden;
  }

  &__page {
    width: 314px;
    animation: work-page 16s infinite;
  }

  // Actiris: tile panning across the screens
  &__tile {
    position: absolute;
    left: 50%;
    top: 36px;
    width: 316px;
    height: 316px;
    margin-left: -158px;
    border-radius: var(--g-radius);
    overflow: hidden;
    box-shadow: 0 20px 40px rgba(10, 30, 60, .2);
  }

  &__tiles {
    width: 426px;
    max-width: none;
    height: 426px;
    animation: work-tiles 16s infinite;
  }
}

$ease: cubic-bezier(.65, 0, .35, 1);

@keyframes work-blob-1 {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
  50% { transform: translate3d(18%, -12%, 0) scale(1.15) rotate(40deg); }
}

@keyframes work-blob-2 {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(-22%, 16%, 0) scale(.9); }
}

@keyframes work-blob-3 {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(20%, -18%, 0) scale(1.2); }
}

@keyframes work-mark-1 {
  0%, 100% { transform: rotate(0deg) translate3d(0, 0, 0); }
  50% { transform: rotate(-14deg) translate3d(6%, -4%, 0); }
}

@keyframes work-mark-2 {
  0%, 100% { transform: rotate(0deg) translate3d(0, 0, 0); }
  50% { transform: rotate(18deg) translate3d(-6%, 6%, 0); }
}

@keyframes work-logo {
  0%, 40%, 60%, 100% { transform: translate(-50%, -50%) scale(1); }
  50% { transform: translate(-50%, -50%) scale(1.04); }
}

@keyframes work-screens {
  0%, 18.75% { transform: translateX(0); animation-timing-function: $ease; }
  26.25%, 45% { transform: translateX(-144px); animation-timing-function: $ease; }
  52.5%, 71.25% { transform: translateX(-288px); animation-timing-function: $ease; }
  100% { transform: translateX(0); }
}

@keyframes work-page {
  0%, 18.75% { transform: translateY(0); animation-timing-function: $ease; }
  28.75%, 47.5% { transform: translateY(-209px); animation-timing-function: $ease; }
  57.5%, 76.25% { transform: translateY(-427px); animation-timing-function: $ease; }
  100% { transform: translateY(0); }
}

@keyframes work-tiles {
  0%, 18.75% { transform: translate(0, 0); animation-timing-function: $ease; }
  28.75%, 47.5% { transform: translate(-111px, 0); animation-timing-function: $ease; }
  57.5%, 76.25% { transform: translate(-111px, -95px); animation-timing-function: $ease; }
  100% { transform: translate(0, 0); }
}
</style>
