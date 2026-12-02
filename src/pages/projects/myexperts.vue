<template>
  <div class="flow myexperts">
    <!-- Intro -->
    <section class="intro bg-ground-10 pt-10 md:pt-16">
      <div class="container flow-s">
        <h1 class="h1 text-light-90">
          <div class="text-gold-50">MyExperts</div>
          <div>From newsletter to platform.</div>
        </h1>

        <div class="body1 text-light-60 md:pr-col-2 flow-xs">
          <p>MyExperts is BNP Paribas Fortis’ <span class="text-gold-50">exclusive content hub for priority, private and wealth clients</span>: economy, investment and wealth planning, explained by internal and external experts.</p>
          <p>The platform had been <span class="text-gold-50">stalling for a few years</span> when I was <span class="text-gold-50">asked to rethink it</span>. <span class="text-gold-50">I made the case for its hidden value</span>, for a platform where <span class="text-gold-50">clients learn from these experts</span>, and <span class="text-gold-50">advisors bring it into the client conversation</span>.</p>
        </div>

        <div class="flex flex-column md:flex-row gap-2 md:gap-28">
          <div class="item">
            <h2 class="h4 text-light-70">Role</h2>
            <ul class="mt-4 flow-xs2">
              <li class="body3 text-light-60">Concept Designer</li>
              <li class="body3 text-light-60 mt-1">Service Designer</li>
            </ul>
          </div>
          <div class="item">
            <h2 class="h4 text-light-70">Context</h2>
            <ul class="mt-4 flow-xs2">
              <li class="body3 text-light-60">BNP Paribas Fortis</li>
              <li class="body3 text-light-60 mt-1">CCE-I Concept &amp; UX</li>
              <li class="body3 text-light-60 mt-1">2022 - 2023</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Hero: the new home, mobile and desktop -->
    <figure class="myexperts__showcase">
      <div class="container">
        <div class="myexperts__band">
          <img class="myexperts__mobile" src="/statics/projects/myexperts/hero-mobile.png" alt="The new MyExperts home on mobile">
          <img class="myexperts__desktop" src="/statics/projects/myexperts/hero-desktop.png" alt="The new MyExperts home on desktop">
        </div>
        <figcaption class="myexperts__legend">The new MyExperts home</figcaption>
      </div>
    </figure>

    <!-- Challenges -->
    <section>
      <div class="container flow-s">
        <p class="h2 md:text-5xl">
          <span class="text-light-60">Only a fraction of eligible clients had joined the platform, and most of those read it as a newsletter.</span>
          <span class="block text-light-90">They came from the email, read one article and left.</span>
        </p>

        <div class="flow-xs">
          <h2 class="myexperts__label">The business wanted</h2>
          <ul class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
            <li class="myexperts__goal">
              <div class="myexperts__goal-icon"><icon glyph="users" /></div>
              <p class="body1 text-light-80">More clients using the platform, and coming back to it.</p>
            </li>
            <li class="myexperts__goal">
              <div class="myexperts__goal-icon"><icon glyph="chart-bar" /></div>
              <p class="body1 text-light-80">Clients confident in their investment choices.</p>
            </li>
            <li class="myexperts__goal">
              <div class="myexperts__goal-icon"><icon glyph="calendar" /></div>
              <p class="body1 text-light-80">Advisors with more time to sell, thanks to better-informed clients.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Marquee: the figures -->
    <marquee-text
      :repeat="5"
      class="h1 text-light-50 py-4">
      <span class="text-gold-50">89%</span> of visits came from email &nbsp;·&nbsp; <span class="text-gold-50">0,25%</span> used personalisation &nbsp;·&nbsp; <span class="text-gold-50">15 to 40%</span> of the audience reached &nbsp;·&nbsp;
    </marquee-text>

    <!-- Making the case -->
    <section>
      <div class="container flow-s">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Making the case</div>
          <div>A stalling platform, a hidden value.</div>
        </h2>

        <div class="body2 text-light-60 md:pr-col-2 flow-xs">
          <p>The numbers told me what clients did: open the email, read one article, leave. <span class="text-gold-50">The interviews told me why.</span> They hadn't lost interest. <span class="text-gold-50">They wanted to learn at their own pace</span>, on topics that mattered to their lives, and nobody had shown them the platform could do that.</p>
          <p>And <span class="text-gold-50">the audience was getting older</span>, while the next generation barely showed up.</p>
          <p><span class="text-gold-50">Every concept started from a finding.</span> Two examples out of several: clients wanted to learn, and that became <span class="text-gold-50">an e-learning concept</span>. They got lost on the platform, and that became <span class="text-gold-50">a rework of its navigation and pages</span>.</p>
        </div>

        <figure class="flow-xs">
          <div class="myexperts__gallery md:flex-row md:justify-center">
            <img class="myexperts__img myexperts__item myexperts__item--audit" src="/statics/projects/myexperts/case-audit.png" alt="Platform audit: what clients did">
            <div class="myexperts__group md:flex md:flex-col md:gap-4 md:w-[25%]">
              <img class="myexperts__img myexperts__item" src="/statics/projects/myexperts/case-missed.png" alt="Who was missing">
              <img class="myexperts__img myexperts__item md:px-[3.7%]" src="/statics/projects/myexperts/case-ageing.png" alt="An ageing audience">
            </div>
          </div>
          <figcaption class="myexperts__legend">What clients did, who was missing, an ageing audience</figcaption>
        </figure>
      </div>
    </section>

    <!-- Making ideas tangible -->
    <section class="bg-ground-10 py-12 md:py-24">
      <div class="container flow-s">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Making ideas tangible</div>
          <div>Concepts people could see, test and decide on.</div>
        </h2>

        <div class="body2 text-light-60 md:pr-col-2 flow-xs">
          <p><span class="text-gold-50">Nobody can judge an idea on a whiteboard</span>, so I made each concept concrete.</p>
          <p><span class="text-gold-50">Journeys, mockups and prototypes</span> showed what clients would see. <span class="text-gold-50">Production journeys and publication calendars</span>, built with the experts and producers, showed how the service would run behind the screen.</p>
          <p>Then back to clients and teams, <span class="text-gold-50">again and again, until it fit</span>.</p>
        </div>

        <figure class="flow-xs">
          <div class="myexperts__gallery md:flex-col">
            <img class="myexperts__img myexperts__item" src="/statics/projects/myexperts/tangible-journey.png" alt="Customer journey map">
            <div class="myexperts__group md:grid md:grid-cols-3 md:gap-4">
              <img class="myexperts__img myexperts__item" src="/statics/projects/myexperts/tangible-1.png" alt="Concept work">
              <img class="myexperts__img myexperts__item" src="/statics/projects/myexperts/tangible-2.png" alt="Concept work">
              <img class="myexperts__img myexperts__item" src="/statics/projects/myexperts/tangible-3.png" alt="Concept work">
            </div>
            <div class="myexperts__group md:flex md:flex-row md:justify-between md:gap-4">
              <img class="myexperts__img myexperts__item myexperts__item--production" src="/statics/projects/myexperts/tangible-production.png" alt="Production journey">
              <div class="myexperts__group md:flex md:justify-around md:gap-4 md:w-[30%]">
                <img class="myexperts__img myexperts__item myexperts__item--phone" src="/statics/projects/myexperts/tangible-mobile-1.png" alt="Mobile prototype">
                <img class="myexperts__img myexperts__item myexperts__item--phone" src="/statics/projects/myexperts/tangible-mobile-2.png" alt="Mobile prototype">
              </div>
            </div>
          </div>
          <figcaption class="myexperts__legend">From customer journeys to prototypes</figcaption>
        </figure>
      </div>
    </section>

    <!-- Marquee: the production -->
    <marquee-text
      :repeat="5"
      class="h1 text-gold-50 py-4">11 client interviews &nbsp;·&nbsp; Customer journeys &nbsp;·&nbsp; Production journeys &nbsp;·&nbsp; Mockups &nbsp;·&nbsp; Prototypes &nbsp;·&nbsp; Build-ready screens &nbsp;·&nbsp;</marquee-text>

    <!-- Bringing stakeholders along -->
    <section>
      <div class="container flow-s">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Bringing stakeholders along</div>
          <div>Built with the people who would carry it, through the same gates.</div>
        </h2>

        <div class="body2 text-light-60 md:pr-col-2 flow-xs">
          <p>I shaped each concept in <span class="text-gold-50">workshops with the teams who would carry it</span>, with enterprise architecture and the product squad <span class="text-gold-50">checking early that it could actually be built</span>.</p>
          <p>And I kept the project on rails: clear stages, clear priorities, and <span class="text-gold-50">the same gates for every concept</span>. Client tests, feasibility, the decision committee, budgeting.</p>
          <p>Back to the two examples: the platform rework made it through and <span class="text-gold-50">shipped in steps</span>. The e-learning concept <span class="text-gold-50">stopped at budgeting</span>. <span class="text-gold-50">Same gates, same evidence, a different answer.</span></p>
        </div>

        <figure class="flow-xs">
          <div class="myexperts__gallery md:flex-col">
            <div class="myexperts__group md:grid md:grid-cols-2 md:gap-4">
              <img class="myexperts__img myexperts__item" src="/statics/projects/myexperts/stakeholders-workshop.png" alt="Workshop board">
              <img class="myexperts__img myexperts__item" src="/statics/projects/myexperts/stakeholders-map.png" alt="Stakeholder map">
            </div>
            <div class="myexperts__group md:grid md:grid-cols-3 md:gap-4">
              <img class="myexperts__img myexperts__item" src="/statics/projects/myexperts/stakeholders-timeline.png" alt="Project timeline">
              <img class="myexperts__img myexperts__item" src="/statics/projects/myexperts/stakeholders-tests.png" alt="Client tests">
              <img class="myexperts__img myexperts__item" src="/statics/projects/myexperts/stakeholders-moscow.png" alt="MoSCoW prioritisation">
            </div>
          </div>
          <figcaption class="myexperts__legend">Workshops with the teams, and the gates every concept went through</figcaption>
        </figure>
      </div>
    </section>

    <!-- Showcase: an article, mobile and desktop -->
    <figure class="myexperts__showcase">
      <div class="container">
        <div class="myexperts__band">
          <img class="myexperts__mobile" src="/statics/projects/myexperts/article-mobile.png" alt="A MyExperts article on mobile">
          <img class="myexperts__desktop" src="/statics/projects/myexperts/article-desktop.png" alt="A MyExperts article on desktop">
        </div>
      </div>
    </figure>

    <!-- Impact -->
    <section class="bg-ground-10 py-12 md:py-24">
      <div class="container flow-s">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Impact</div>
          <div>Into the client conversation.</div>
        </h2>

        <div class="body2 text-light-60 md:pr-col-2 flow-xs">
          <p>Part of the work went live, and MyExperts <span class="text-gold-50">reached more clients in every segment</span> as the project moved forward.</p>
          <p>More telling: <span class="text-gold-50">advisors now use it during client contacts</span>, to document a topic and open the conversation. <span class="text-gold-50">The platform finally does what it was built for.</span></p>
        </div>

        <div class="flow-xs pt-8">
          <h3 class="h4 text-light-70">Some of the deliverables</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10">
            <div v-for="group in deliverables" :key="group.name" class="flow-xs">
              <h4 class="body3 font-medium text-light-70">{{ group.name }}</h4>
              <ul class="flow-xs2">
                <li
                  v-for="item in group.items"
                  :key="item.label"
                  class="flex items-center body3 text-light-60">
                  <div class="flex flex-col justify-center bg-white rounded-full p-2 shrink-0">
                    <icon class="leading-none text-gold-50" :glyph="item.glyph" />
                  </div>
                  <span class="ml-2">{{ item.label }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Next :: Sayl -->
    <footer class="nav-next-case">
      <div class="container-col-2">
        <router-link
          :to="{ name: 'case-sayl' }"
          class="nav-next-case__link"
          @mouseenter="onMouseOver($event, 'teal')"
          @mouseleave="onMouseOut">
          <span class="nav-next-case__intro">
            <span>Read the next case</span>
            <icon
              class="ml-2 text-ground-40"
              glyph="arrow-right"
              />
          </span>
          <h3 class="nav-next-case__label">
            <div class="text-teal-60">Sayl</div>
            <div>Serve better. Serve more.</div>
          </h3>
        </router-link>
      </div>
    </footer>
  </div>
</template>

<script>
import MarqueeText from 'vue-marquee-text-component'
import Events from '../../utils/events'

export default {
  components: {
    MarqueeText
  },

  computed: {
    deliverables(){
      return [
        {
          name: 'Understand',
          items: [
            { glyph: 'chart-bar', label: 'Platform audit with usage analytics' },
            { glyph: 'chart-bar', label: 'Survey analysis' },
            { glyph: 'users', label: 'Audience analysis' },
            { glyph: 'microphone', label: 'Client interviews' },
            { glyph: 'git-compare', label: 'E-learning benchmark' },
          ]
        },
        {
          name: 'Align',
          items: [
            { glyph: 'map', label: 'Stakeholder map' },
            { glyph: 'users', label: 'Workshop series' },
            { glyph: 'users', label: 'Audience definition' },
            { glyph: 'compass', label: 'Guiding principles' },
            { glyph: 'list-check', label: 'Feasibility review' },
            { glyph: 'file', label: 'Concept report' },
          ]
        },
        {
          name: 'Design',
          items: [
            { glyph: 'directions', label: 'Customer journey maps' },
            { glyph: 'directions', label: 'Production journey' },
            { glyph: 'filter', label: 'Educational funnel' },
            { glyph: 'hierarchy', label: 'Content structure and information architecture' },
            { glyph: 'map', label: 'Navigation map' },
            { glyph: 'calendar', label: 'Publication strategy and calendar' },
            { glyph: 'directions', label: 'User flows' },
          ]
        },
        {
          name: 'Build',
          items: [
            { glyph: 'layout', label: 'Mobile prototype' },
            { glyph: 'layout', label: 'Build-ready screens, happy and unhappy flows' },
          ]
        },
        {
          name: 'Run',
          items: [
            { glyph: 'calendar', label: 'Project timeline' },
            { glyph: 'list-check', label: 'MoSCoW prioritisation' },
            { glyph: 'flask', label: 'Client tests' },
          ]
        },
      ]
    }
  },

  methods: {
    onMouseOver(event, hue){
      Events.$emit('cursor.enter', event.target, hue)
    },

    onMouseOut(){
      Events.$emit('cursor.leave')
    }
  }
}
</script>

<style lang="scss" scoped>
.myexperts {
  // On mobile the site's container is full-bleed; the case text keeps a one-column margin.
  .container {
    padding-left: var(--col-1);
    padding-right: var(--col-1);
  }

  // The intro sits on cream, which runs down to the middle of the hero band.
  & > .intro + .myexperts__showcase {
    margin-top: 0;
    background: linear-gradient(to bottom, theme('colors.ground.10') 50%, transparent 50%);
  }

  &__band {
    @apply flex justify-center items-end gap-4;
    @apply bg-gold-50 rounded overflow-hidden;
    @apply pt-6 md:pt-8 px-4;
  }

  &__mobile {
    width: 22.3%;
    @apply rounded-t;
  }

  &__desktop {
    width: 63.6%;
    @apply rounded-t;
  }

  &__legend {
    @apply mt-3 text-sm text-light-50 text-center;
  }

  // Mobile: each figure's visuals become one swipeable row, the next one peeking.
  // Desktop: the row returns to the Figma layout; the inner groups take their own grid.
  &__gallery {
    @apply flex gap-4 overflow-x-auto snap-x snap-mandatory;
    margin-left: calc(var(--col-1) * -1);
    margin-right: calc(var(--col-1) * -1);
    padding-left: var(--col-1);
    padding-right: var(--col-1);
    scroll-padding-left: var(--col-1);
    scrollbar-width: none;

    &::-webkit-scrollbar { display: none; }

    @screen md {
      @apply overflow-visible;
      margin-left: 0;
      margin-right: 0;
      padding-left: 0;
      padding-right: 0;
    }
  }

  // Mobile only, so the md: grid/flex utilities on the groups take over on desktop.
  @media (max-width: 767px) {
    &__group {
      display: contents;
    }
  }

  // Mobile: every visual shares one height, so slides and phones line up in the row.
  &__item {
    @apply shrink-0 snap-start;
    height: 14rem;
    width: auto;
    max-width: none;

    @screen md {
      @apply shrink;
      height: auto;
      width: 100%;
    }
  }

  &__item--phone {
    @screen md {
      width: 13.3vw;
      max-width: 160px;
    }
  }

  @screen md {
    &__item--audit { width: 63.6%; }
    &__item--production { width: 66%; }
  }

  &__goal {
    @apply flex items-center gap-4;

    @screen md {
      @apply block;

      & > * + * { @apply mt-6; }
    }
  }

  &__label {
    @apply font-sans font-semibold uppercase text-gold-50;
    @apply text-base md:text-xl;
  }

  &__goal-icon {
    @apply flex items-center justify-center;
    @apply w-10 h-10 rounded-full bg-gold-50 text-white text-2xl leading-none;
  }

  &__img {
    @apply rounded-lg;
    @apply h-auto;
  }
}
</style>
