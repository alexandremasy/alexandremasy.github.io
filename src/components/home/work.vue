<template>
  <section class="work g-wrap g-motion" aria-label="Work">
    <div class="work__grid g-cols" @click="onCaseClick">

      <!-- Business lending: shared on request, no link -->
      <article
        class="work__card -wide"
        tabindex="0"
        @mouseenter="revealed = true"
        @mouseleave="revealed = false"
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

      <router-link class="work__card" :to="{ name: 'case-myexperts' }" data-case="MyExperts">
        <div class="work__text">
          <p class="t-meta work__sector">Private banking and wealth · BNP Paribas Fortis</p>
          <h3 class="t-card work__title">Advisors now open client conversations with the bank’s platform, reaching more clients in every segment.</h3>
          <p class="t-body work__role">I found out why clients left after one article, then reshaped the platform with the teams who run it.</p>
        </div>
        <figure class="work__visual" style="background-image: url(/statics/home/work-myexperts-bg.jpg)">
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

      <router-link class="work__card" :to="{ name: 'case-sayl' }" data-case="Sayl">
        <div class="work__text">
          <p class="t-meta work__sector">Hospitality · Sayl</p>
          <h3 class="t-card work__title">During the Covid lockdowns, restaurants switched to pickup and delivery at the press of a button, and stayed open.</h3>
          <p class="t-body work__role">I designed one platform around how restaurants sell, cook and bring guests back. When I left, it ran 100+ restaurants and 10.000+ orders a week.</p>
        </div>
        <figure class="work__visual">
          <img class="work__cover" src="/statics/home/work-sayl.png" alt="Sayl" loading="lazy">
        </figure>
      </router-link>

      <router-link class="work__card" :to="{ name: 'case-idf' }" data-case="International Duty Free">
        <div class="work__text">
          <p class="t-meta work__sector">Travel retail · International Duty Free</p>
          <h3 class="t-card work__title">Travellers now shop their duty free before the trip and collect it at the airport.</h3>
          <p class="t-body work__role">I designed the e-shop, aligned the operator, airports and brands on it, and followed it through to delivery.</p>
        </div>
        <figure class="work__visual" style="background-image: url(/statics/home/work-idf-bg.jpg)">
          <div class="work__browser">
            <div class="work__chrome"><i></i><i></i><i></i></div>
            <div class="work__viewport">
              <img class="work__page" src="/statics/home/work-idf-page.jpg" alt="International Duty Free e-shop" loading="lazy">
            </div>
          </div>
        </figure>
      </router-link>

      <router-link class="work__card" :to="{ name: 'case-cdm' }" data-case="Actiris">
        <div class="work__text">
          <p class="t-meta work__sector">Public service · Actiris, Brussels</p>
          <h3 class="t-card work__title">A team new to design now builds and runs its own guidance service, online and on site.</h3>
          <p class="t-body work__role">I brought design methods into Actiris and coached the team until they could run the service alone.</p>
        </div>
        <figure class="work__visual" style="background-image: url(/statics/home/work-cdm-bg.jpg)">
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

export default {
  name: 'HomeWork',
  components: { OnRequest },

  data(){
    return { revealed: false }
  },

  methods: {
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
    outline: none;
    transition: box-shadow .4s ease, transform .4s ease;

    &:hover,
    &:focus-visible {
      box-shadow: 0 18px 50px rgba(0, 0, 0, .08);
      transform: translateY(-2px);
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
  &__title { color: var(--g-ink); }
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
  }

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
