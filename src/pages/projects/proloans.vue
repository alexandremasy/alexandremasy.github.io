<template>
  <div class="case-g -proloans flow proloans">
    <!-- Intro -->
    <section class="intro bg-forest-10 pb-12 md:pb-24">
      <div class="container-col-2 figures-grid">
        <div class="flow-s">
        <h1 class="h1 text-light-90">
          <div class="text-forest-50">Pro Loans Ecosystem</div>
          <div>One credit, many hands.</div>
        </h1>

        <div class="body1 text-light-60 md:pr-col-2 flow-xs">
          <p>Professional loans fund the projects of entrepreneurs and companies: a van, a new workshop, an acquisition. At BNP Paribas Fortis, <span class="text-forest-50">hundreds of people work on producing them</span>, from the advisor to risk, operations and IT.</p>
          <p>Yet the tools and rules they used depended on the type of credit, and <span class="text-forest-50">nobody could say for sure which credit went where</span>. Data was entered again and again, and every credit cost time and money at each handover. <span class="text-forest-50">I built the case that launched a transformation programme of the whole chain</span>, then led the work that gave it one target picture.</p>
        </div>

        <div class="flex flex-column md:flex-row gap-2 md:gap-28">
          <div class="item">
            <h2 class="h4 text-light-70">Role</h2>
            <ul class="mt-4 flow-xs2">
              <li class="body3 text-light-60">Business Designer</li>
              <li class="body3 text-light-60 mt-1">Ideation lead</li>
            </ul>
          </div>
          <div class="item">
            <h2 class="h4 text-light-70">Context</h2>
            <ul class="mt-4 flow-xs2">
              <li class="body3 text-light-60">BNP Paribas Fortis</li>
              <li class="body3 text-light-60 mt-1">Professional lending</li>
              <li class="body3 text-light-60 mt-1">2025 - 2026</li>
            </ul>
          </div>
        </div>
        </div>

        <case-figures :items="figures" />
      </div>
    </section>

    <!-- Hero: a tilted wall of the material, sliding forever -->
    <div class="proloans__wall" aria-hidden="true">
      <div class="proloans__wall-rotor">
        <div
          v-for="(row, r) in wallRows"
          :key="r"
          class="proloans__wall-row"
          :class="{ 'proloans__wall-row--shifted': r % 2 === 1 }">
          <img
            v-for="(tile, t) in row"
            :key="t"
            class="proloans__tile"
            :src="`/statics/projects/proloans/tile-${tile}.webp`"
            alt=""
            width="380"
            height="240">
        </div>
      </div>
    </div>

    <!-- Challenges -->
    <section>
      <div class="container-col-2 flow-s">
        <p class="h1">
          <span class="text-light-60">A client asking for a credit met a different person at every step, and told the same story each time.</span>
          <span class="block text-light-90 mt-3 md:mt-4">And the moment a request got complex, the digital journey stopped and the waiting started.</span>
        </p>

        <div class="flow-xs">
          <h2 class="h3 text-forest-50">The business wanted</h2>
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-x-12 md:gap-y-12">
            <li class="proloans__goal">
              <div class="proloans__goal-icon"><icon glyph="hierarchy" /></div>
              <p class="body2 text-light-60">Reinvent the way professional credit is produced: one ecosystem in place of scattered tools and rules, designed in the light of AI automation.</p>
            </li>
            <li class="proloans__goal">
              <div class="proloans__goal-icon"><icon glyph="users" /></div>
              <p class="body2 text-light-60">Clients with more of the journey in their own hands, and always knowing where their request stands.</p>
            </li>
            <li class="proloans__goal">
              <div class="proloans__goal-icon"><icon glyph="calendar" /></div>
              <p class="body2 text-light-60">Advisors freed from routine work, to focus on advice.</p>
            </li>
            <li class="proloans__goal">
              <div class="proloans__goal-icon"><icon glyph="time" /></div>
              <p class="body2 text-light-60">Lower costs and a faster time to credit, to lift client satisfaction.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Marquee: the pain points -->
    <marquee-text
      :repeat="5"
      :duration="22"
      class="h1 text-forest-50 py-4">Overlapping tools &nbsp;·&nbsp; Unclear rules &nbsp;·&nbsp; Data typed twice &nbsp;·&nbsp; Manual bottlenecks &nbsp;·&nbsp; No view on progress &nbsp;·&nbsp; Complex requests offline &nbsp;·&nbsp; Tools not ready for AI &nbsp;·&nbsp;</marquee-text>

    <!-- Making the case -->
    <section>
      <div class="container-col-2 flow-s">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Making the case</div>
          <div>A hunch that turned out much bigger.</div>
        </h2>

        <div class="body2 text-light-60 md:pr-col-2 flow-xs">
          <p>It started as a hunch from interviews: advisors unsure which tool a credit belonged in.</p>
          <p>So we kept digging, for a year. <span class="text-forest-50">It was the tip of a much deeper problem.</span> Every type of credit had its own path, the paths overlapped, and each overlap meant duplicated data and another wait. I raised the flag, and with some of the product leaders we put the whole picture on one page: <span class="text-forest-50">how advisors actually worked, where the client journey broke off, and how old the tools underneath were</span>.</p>
          <p>And I didn't stop at the problem. I sketched a first target, <span class="text-forest-50">with future journeys and mockups so leadership could see where it led</span>, and laid out the options and the decisions to take.</p>
          <p>It gave leadership something concrete to decide on, and <span class="text-forest-50">they launched a transformation programme</span>.</p>
        </div>

        <figure class="flow-xs">
          <div class="proloans__gallery proloans__split">
            <img class="proloans__img" src="/statics/projects/proloans/case-tools.webp" alt="Employees juggling several tools" loading="lazy">
            <div class="proloans__stack">
              <img class="proloans__img" src="/statics/projects/proloans/case-client-journey.webp" alt="An incomplete client journey" loading="lazy">
              <img class="proloans__img" src="/statics/projects/proloans/case-service-modes.webp" alt="Three ways to serve a credit request" loading="lazy">
            </div>
          </div>
          <figcaption class="proloans__legend body4 text-light-40 text-center">The burning platform: what clients and advisors lived through, and a first sketch of the target</figcaption>
        </figure>
      </div>
    </section>

    <!-- Setting up the programme -->
    <section class="bg-forest-10 py-12 md:py-24">
      <div class="container-col-2 flow-s">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Setting up the programme</div>
          <div>Built to move, starting with one shared direction.</div>
        </h2>

        <div class="body2 text-light-60 md:pr-col-2 flow-xs">
          <p>A green light is only a start, so I brought the product leaders around one plan. <span class="text-forest-50">Two tracks: one to define the target, then deliver it in steps, and one for the foundations</span> that could start right away. A small core team ran it: an initiative owner, business analysts, product experts, IT architects, and me on business design.</p>
          <p>Defining the target came first, and I led that ideation. The burning platform came from a handful of people, the target had to be built with everyone who would use it or be impacted by it. So I split the work into <span class="text-forest-50">four streams, one question each</span>: how to measure success, who we design for, what the future looks like, and what data should serve.</p>
          <p><span class="text-forest-50">More than fifty people took part</span>: sales people from every client segment, credit risk, back office, data and AI, and IT architecture. I facilitated every workshop, from September to the end of March.</p>
        </div>

        <figure class="flow-xs">
          <div class="proloans__gallery proloans__gallery--column">
            <img class="proloans__img" src="/statics/projects/proloans/programme-photo-room.webp" alt="A workshop session in the amphitheatre" loading="lazy">
            <div class="proloans__group proloans__photos">
              <img class="proloans__img" src="/statics/projects/proloans/programme-photo-wall.webp" alt="A wall of post-its" loading="lazy">
              <img class="proloans__img" src="/statics/projects/proloans/programme-photo-table.webp" alt="Table work, seen from above" loading="lazy">
              <img class="proloans__img" src="/statics/projects/proloans/programme-photo-team.webp" alt="Teams at the wall" loading="lazy">
            </div>
            <div class="proloans__group proloans__thirds">
              <img class="proloans__img" src="/statics/projects/proloans/programme-plan.webp" alt="The high-level plan" loading="lazy">
              <img class="proloans__img" src="/statics/projects/proloans/programme-streams.webp" alt="The four ideation streams" loading="lazy">
              <img class="proloans__img" src="/statics/projects/proloans/programme-calendar.webp" alt="The workshop calendar" loading="lazy">
            </div>
          </div>
          <figcaption class="proloans__legend body4 text-light-40 text-center">More than fifty people across the workshops, and the plan that framed them: two tracks, four streams, one calendar</figcaption>
        </figure>
      </div>
    </section>

    <!-- Making ideas tangible -->
    <section>
      <div class="container-col-2 flow-s">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Making ideas tangible</div>
          <div>Concepts the teams could point at.</div>
        </h2>

        <div class="body2 text-light-60 md:pr-col-2 flow-xs">
          <p>In those workshops, my job was twofold: turn ideas into something people could see and push back on, and <span class="text-forest-50">align many stakeholders on one shared direction</span>. We started with <span class="text-forest-50">guiding principles</span>, so every later choice had something to be tested against.</p>
          <p>Then we built the target picture, layer by layer: objectives and KPIs, personae, products and services, internal and external capabilities, data and AI. <span class="text-forest-50">One servicing model held the layers together</span>: every actor along the production chain, from the client to the advisor, the systems and AI. We drew it live with the participants and reworked it version after version, until every phase showed who does what.</p>
          <p>Drawing that model forced the hard questions. Two of them shaped the rest.</p>
          <p><span class="text-forest-50">Why treat every credit the same way?</span> The burning platform had split simple and complex requests into two flows. The workshops showed the real difference was how people work on them. So we designed <span class="text-forest-50">two ways of working in one shared servicing model</span>.</p>
          <p><span class="text-forest-50">And where should automation step in?</span> From scripted steps to AI agents, the options were many. I put each activity on a criticality scale, from reversible to binding for the client, and let the participants place them. Everyone argued from the same map, and the answer went back to the teams until it fit.</p>
          <p>Last came the test outside the bank. <span class="text-forest-50">I took part in the client interviews that checked the target against the market</span>, and they fed the next round of iterations.</p>
        </div>

        <figure class="flow-xs">
          <div class="proloans__gallery proloans__gallery--column">
            <div class="proloans__cascade">
              <img class="proloans__img proloans__cascade-card" src="/statics/projects/proloans/tangible-board-v1.webp" alt="The first board of the servicing model" loading="lazy">
              <img class="proloans__img proloans__cascade-card" src="/statics/projects/proloans/tangible-board-v3.webp" alt="A later version, for complex credit" loading="lazy">
              <img class="proloans__img proloans__cascade-card" src="/statics/projects/proloans/tangible-board-clean.webp" alt="The clean end-to-end servicing model" loading="lazy">
            </div>
            <div class="proloans__group proloans__split">
              <img class="proloans__img" src="/statics/projects/proloans/tangible-two-ways.webp" alt="Two ways of working" loading="lazy">
              <div class="proloans__stack">
                <img class="proloans__img" src="/statics/projects/proloans/tangible-principles.webp" alt="Guiding principles" loading="lazy">
                <img class="proloans__img" src="/statics/projects/proloans/tangible-autonomy.webp" alt="The autonomy ladder" loading="lazy">
              </div>
            </div>
            <div class="proloans__group proloans__pair">
              <img class="proloans__img" src="/statics/projects/proloans/tangible-awareness.webp" alt="One phase of the servicing model in detail" loading="lazy">
              <img class="proloans__img" src="/statics/projects/proloans/tangible-screen.webp" alt="An illustrative screen" loading="lazy">
            </div>
          </div>
          <figcaption class="proloans__legend body4 text-light-40 text-center">From the first board to the detailed servicing model, version after version</figcaption>
        </figure>
      </div>
    </section>

    <!-- Marquee: the production -->
    <marquee-text
      :repeat="5"
      :duration="34"
      class="h1 text-forest-50 py-4">50+ participants &nbsp;·&nbsp; Client interviews &nbsp;·&nbsp; Personae &nbsp;·&nbsp; OKRs and KPIs &nbsp;·&nbsp; Future journeys &nbsp;·&nbsp; Mockups &nbsp;·&nbsp; Servicing model &nbsp;·&nbsp; Automation framework &nbsp;·&nbsp; Signal and routing model &nbsp;·&nbsp; Capability map &nbsp;·&nbsp; Future products and services &nbsp;·&nbsp; Guiding principles &nbsp;·&nbsp;</marquee-text>

    <!-- Showcase: the end-to-end servicing model, bleeding off the right edge -->
    <figure class="proloans__model">
      <img class="proloans__img" src="/statics/projects/proloans/impact-model.webp" alt="The end-to-end servicing model" loading="lazy">
    </figure>

    <!-- Impact -->
    <section class="bg-forest-10 py-12 md:py-24">
      <div class="container-col-2 flow-s">
        <div class="figures-grid">
        <div class="flow-s">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Impact</div>
          <div>One picture, now in delivery.</div>
        </h2>

        <div class="body2 text-light-60 md:pr-col-2 flow-xs">
          <p>At the end of the ideation, I handed leadership <span class="text-forest-50">a phased roadmap built on the servicing model</span>, with the first release ready to start. From there, delivery took over, and my part ended.</p>
          <p><span class="text-forest-50">Competing project requests gave way to one product direction</span>, kept on track by a governance body that arbitrates priorities against the guiding principles. Delivery now builds on one data model and one experience for clients and employees, and time-to-credit drops with every release.</p>
          <p>And the model travels: <span class="text-forest-50">it is now being extended across the BNP Paribas Group.</span></p>
        </div>
        </div>

        <case-figures :items="figures" />
        </div>

        <div class="flow-xs pt-8">
          <h3 class="h4 text-light-70">Some of the deliverables</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10">
            <div v-for="group in deliverables" :key="group.name" class="flow-xs">
              <h4 class="body3 text-light-70">{{ group.name }}</h4>
              <ul class="flow-xs2">
                <li
                  v-for="item in group.items"
                  :key="item.label"
                  class="flex items-center body3 text-light-60">
                  <div class="flex flex-col justify-center bg-white rounded-full p-2 shrink-0">
                    <icon class="leading-none text-forest-50" :glyph="item.glyph" />
                  </div>
                  <span class="ml-2">{{ item.label }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Next case -->
    <next-case
      to="case-myexperts"
      name="MyExperts"
      line="Advisors now open client conversations with the bank’s platform, reaching more clients in every segment."
      hue="gold" />
  </div>
</template>

<script>
import CaseFigures from '../../components/cases/figures.vue'
import NextCase from '../../components/navigations/next-case.vue'
import MarqueeText from 'vue-marquee-text-component'
import Events from '../../utils/events'

// The three sets of the hero wall; rows cycle A, B, C.
const WALL_SETS = [
  ['s18', 'p4', 's24', 'k10', 's19', 'g13'],
  ['p1', 's21', 's20', 'w08', 'p6', 's22'],
  ['s25', 'p5', 's23', 's16', 'p3', 'k12'],
]
const WALL_ROWS = 9

export default {
  components: {
    CaseFigures,
    NextCase,
    MarqueeText
  },

  computed: {
    figures(){
      return [
        { prefix: '€', value: 68, unit: 'B', label: 'in loans that help businesses keep the Belgian economy running' },
        { value: 87, unit: 'k', label: 'companies served every year, from family businesses to large groups' },
        { value: 64, label: 'countries in the Group, where the model now starts to travel' }
      ]
    },

    // Each row repeats its six tiles three times, so a 2400px slide loops without a seam.
    wallRows(){
      return Array.from({ length: WALL_ROWS }, (_, r) => {
        let set = WALL_SETS[r % WALL_SETS.length]
        return [...set, ...set, ...set]
      })
    },

    deliverables(){
      return [
        {
          name: 'Understand',
          items: [
            { glyph: 'map', label: 'Stakeholder landscape' },
            { glyph: 'microphone', label: 'Client interviews' },
            { glyph: 'directions', label: 'AS-IS client and employee journeys' },
            { glyph: 'map-pin', label: 'Pain point mapping' },
            { glyph: 'users', label: 'Personae' },
          ]
        },
        {
          name: 'Align',
          items: [
            { glyph: 'flame', label: 'Burning platform' },
            { glyph: 'users', label: 'Workshop series' },
            { glyph: 'target', label: 'OKRs and KPIs' },
            { glyph: 'compass', label: 'Guiding principles' },
          ]
        },
        {
          name: 'Design',
          items: [
            { glyph: 'directions', label: 'Future customer journeys with mockups' },
            { glyph: 'arrows-split', label: 'Two ways of working' },
            { glyph: 'hierarchy', label: 'Servicing model, from first board to detailed phases' },
            { glyph: 'layout-grid', label: 'Future products and services' },
            { glyph: 'map', label: 'Internal and external capability map' },
            { glyph: 'filter', label: 'Signal and routing model' },
            { glyph: 'bolt', label: 'Automation framework (criticality scale, autonomy ladder, posture matrix)' },
          ]
        },
        {
          name: 'Build',
          items: [
            { glyph: 'layout', label: 'Illustrative screens' },
            { glyph: 'file', label: 'Ideation report' },
          ]
        },
        {
          name: 'Run',
          items: [
            { glyph: 'calendar', label: 'Programme plan' },
            { glyph: 'list-check', label: 'Ideation plan in four streams' },
            { glyph: 'calendar', label: 'Workshop calendar' },
            { glyph: 'git-branch', label: 'Phased roadmap built on the servicing model' },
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
.proloans {
  // On mobile the site's container is full-bleed; the case text keeps a one-column margin.
  .container {
    padding-left: var(--col-1);
    padding-right: var(--col-1);
  }

  // The hero and the model band run edge to edge, right under the section before them.
  & > .intro + .proloans__wall,
  & > .proloans__model,
  & > .proloans__model + section,
  & > .nav-next-case {
    margin-top: 0;
  }

  // Hero: a wall of tiles tilted 32deg, each row sliding toward the upper right.
  &__wall {
    --tile-scale: 1;
    position: relative;
    overflow: hidden;
    height: min(62.5vw, 900px);
    background: theme('colors.forest.50');

    @media (max-width: 767px) {
      --tile-scale: 0.7;
    }
  }

  &__wall-rotor {
    position: absolute;
    left: 50%;
    top: 50%;
    display: flex;
    flex-direction: column;
    gap: 20px;
    width: 7200px;
    transform: translate(-50%, -50%) scale(var(--tile-scale)) rotate(-32deg);
  }

  &__wall-row {
    display: flex;
    gap: 20px;
    width: 7200px;
    will-change: transform;
    animation: proloans-wall 26s linear infinite;

    &--shifted {
      margin-left: 200px;
    }
  }

  &__tile {
    flex: none;
    width: 380px;
    height: 240px;
    object-fit: cover;
    border-radius: 10px;
    box-shadow: 0 24px 48px -10px rgba(0, 20, 13, 0.25);
  }

  @media (prefers-reduced-motion: reduce) {
    &__wall-row {
      animation: none;
      transform: translateX(-1200px);
    }
  }

  // Visuals stack in one column on mobile; on desktop they follow the Figma layout.
  &__gallery {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  @screen md {
    &__split {
      display: grid;
      grid-template-columns: 799fr 385fr;
      gap: 16px;
    }

    &__photos {
      display: grid;
      grid-template-columns: 480fr 270fr 418fr;
      gap: 16px;
    }

    &__thirds {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }

    &__pair {
      display: grid;
      grid-template-columns: 660fr 524fr;
      gap: 16px;
    }
  }

  // Mobile only, so the grids above take over on desktop.
  @media (max-width: 767px) {
    // A split that is itself the gallery keeps its column and gap.
    &__group,
    &__split:not(&__gallery),
    &__stack {
      display: contents;
    }
  }

  // Three versions of the servicing model, each overlapping the previous one, the latest on top.
  &__cascade {
    display: flex;
    flex-direction: column;
    gap: 16px;

    @screen md {
      position: relative;
      aspect-ratio: 1199 / 487;

      & > img {
        position: absolute;
        width: 47.79%;

        &:nth-child(1) { left: 0; top: 0; }
        &:nth-child(2) { left: 26.11%; top: 11.5%; }
        &:nth-child(3) { left: 52.21%; top: 23%; }
      }
    }
  }

  // Before Impact: the model on deep green, bleeding off the right edge.
  &__model {
    overflow: hidden;
    background: theme('colors.forest.90');
    padding: 6.667vw 0 6.667vw 8.333vw;

    img {
      display: block;
      width: 104.17vw;
      max-width: none;
    }
  }

  &__legend {
    @apply mt-2;
  }

  &__goal {
    @apply flex items-center gap-4;

    @screen md {
      @apply block;

      & > * + * { @apply mt-6; }
    }
  }

  &__goal-icon {
    @apply flex shrink-0 items-center justify-center;
    @apply w-8 h-8 rounded-full bg-forest-50 text-white text-lg leading-none;

    @screen md {
      @apply w-10 h-10 text-2xl;
    }
  }

  &__img {
    display: block;
    width: 100%;
    border-radius: 12px;
    box-shadow:
      0 2px 6px rgba(0, 26, 15, 0.06),
      0 28px 56px -12px rgba(0, 26, 15, 0.16);
  }
}

@keyframes proloans-wall {
  from { transform: translateX(-2400px); }
  to { transform: translateX(0); }
}
</style>
