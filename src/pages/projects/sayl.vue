<template>
  <div class="case-g -sayl flow">
    <!-- Intro -->
    <section class="intro">
      <div class="container-col-2 figures-grid">
        <div class="flow-s">
          <h1 class="h1 text-light-90">
            <div class="text-teal-60">Sayl</div>
            <div>Serve better.</div>
            <div>Sell more.</div>
          </h1>

          <div class="body1 text-light-60 md:pr-col-2 flow-xs">
            <p>Sayl is a platform that lets restaurants, bars and shops <span class="text-teal-60">take orders online and in the venue</span>, run their kitchen and <span class="text-teal-60">bring their guests back</span>.</p>
            <p>I joined the small team behind it as <span class="text-teal-60">its product owner and only designer</span>, and shaped the product for three and a half years, from the first flows to the brand.</p>
          </div>

          <div class="flex flex-column md:flex-row gap-2 md:gap-28">
            <div class="item">
              <h2 class="h4 text-light-70">Role</h2>
              <ul class="mt-4 flow-xs2">
                <li class="body3 text-light-60">Product Owner</li>
                <li class="body3 text-light-60 mt-1">Product Design</li>
                <li class="body3 text-light-60 mt-1">Brand Design</li>
              </ul>
            </div>
            <div class="item">
              <h2 class="h4 text-light-70">Context</h2>
              <ul class="mt-4 flow-xs2">
                <li class="body3 text-light-60">Start-up to scale-up</li>
                <li class="body3 text-light-60 mt-1">42 months</li>
                <li class="body3 text-light-60 mt-1">2018 - 2021</li>
              </ul>
            </div>
          </div>
        </div>

        <case-figures :items="figures" />
      </div>
    </section>

    <!-- Demo -->
    <media-image
      animated
      container-classes="bg-teal-60"
      legend='The home of <a href="https://saylcloud.com" target="_blank" rel="nofollow noopener">saylcloud.com</a>'
      spread="12cols"
      src="/statics/projects/sayl/sayl-home.png"
      />

    <!-- Approach -->
    <section>
      <div class="container-col-2 flow">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Shaping the product</div>
          <div>One platform that follows how a restaurant works.</div>
        </h2>

        <div class="flow-xs">
          <h3 class="h3 text-light-80">The brief</h3>
          <p class="body2 text-light-60  md:pr-col-2">An ambitious one for a small team: <span class="text-teal-60">one ecosystem</span> that would let hospitality businesses sell online with a <span class="text-teal-60">premium ordering experience</span>, and <span class="text-teal-60">know each guest and bring them back</span>, whatever the channel they ordered from.</p>
        </div>

        <div class="flow-xs">
          <div class="h3 text-light-80">The approach</div>
          <div class="flow-xs">
            <p class="body2 text-light-60 md:pr-col-2">I built the platform around <span class="text-teal-60">the merchant’s own workflow: sell, operate, engage</span>. An ordering experience online and in the venue, a kitchen display, and a management application to run it all.</p>
            <p class="body2 text-light-60 md:pr-col-2">Every part went through <span class="text-teal-60">the same loop</span>: research, wireframes, design, prototypes, tests, and back again. As the only designer in the team, I took each one from the first sketch to the screen in production.</p>
            <p class="body2 text-light-60 md:pr-col-2">With the engineers, I set up <span class="text-teal-60">the frontend architecture</span> that carried this ambition, and <span class="text-teal-60">the process that took each request from intake to delivery</span>.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Marquee -->
    <marquee-text 
      :repeat="5"
      class="h1 text-teal-60 flow">100+ restaurants across Europe &nbsp;·&nbsp; 10.000+ orders a week &nbsp;·&nbsp;</marquee-text>
  
    <!-- Resto -->
    <!-- Sayl Resto carries its own red, label included -->
    <section class="bg-ground-10 py-12 -resto">
      <div class="container-col-2 flow-xs">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Sayl Resto</div>
          <div>An ordering experience in each restaurant’s colours.</div>
        </h2>
        <div class="flow-xs">
          <p class="body2 text-light-60 md:pr-col-2">Sayl Resto is the web application guests use to order, at home or at the table. Each restaurant makes it <span class="text-red-50">its own, from branding to layout</span>, and switches on <span class="text-red-50">the features that fit how it works</span>.</p>
          <p class="body2 text-light-60 md:pr-col-2">Some of the features I designed that restaurants valued most:</p>
          <ul class="columns-2 md:columns-3 flow-xs2 pt-4">
            <li class="flex align-middle body3 text-light-60">
              <div class="flex flex-col align-middle justify-center bg-white rounded-full p-2">
                <icon class="leading-none text-red-50" glyph="building-store" /> 
              </div>
              <span class="ml-2">Multiple locations</span>
            </li>
            <li class="flex align-middle body3 text-light-60">
              <div class="flex flex-col align-middle justify-center bg-white rounded-full p-2">
                <icon class="leading-none text-red-50" glyph="glass" /> 
              </div>
              <span class="ml-2">Online and in-venue ordering</span>
            </li>
            <li class="flex align-middle body3 text-light-60">
              <div class="flex flex-col align-middle justify-center bg-white rounded-full p-2">
                <icon class="leading-none text-red-50" glyph="percent" /> 
              </div>
              <span class="ml-2">Vouchers and discounts</span>
            </li>
            <li class="flex align-middle body3 text-light-60">
              <div class="flex flex-col align-middle justify-center bg-white rounded-full p-2">
                <icon class="leading-none text-red-50" glyph="rocket" /> 
              </div>
              <span class="ml-2">Gift cards</span>
            </li>
            <li class="flex align-middle body3 text-light-60">
              <div class="flex flex-col align-middle justify-center bg-white rounded-full p-2">
                <icon class="leading-none text-red-50" glyph="award" /> 
              </div>
              <span class="ml-2">Loyalty</span>
            </li>
            <li class="flex align-middle body3 text-light-60">
              <div class="flex flex-col align-middle justify-center bg-white rounded-full p-2">
                <icon class="leading-none text-red-50" glyph="directions" /> 
              </div>
              <span class="ml-2">Dynamic pricing and visibility</span>
            </li>
          </ul>
        </div>

        <!-- Video -->
        <media-video
          legend="Ordering with Sayl Resto, as a guest sees it"
          src="https://www.youtube.com/embed/Camr5Ex9Krs?controls=0&autoplay=1&loop=1&mute=1&modestbranding=1&playsinline=1&start=0&fs=0&disablekb=1&playlist=Camr5Ex9Krs"
          />
      </div>
    </section>

    <!-- Admin -->
    <section>
      <div class="container-col-2 flow-xs">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Identify, understand, activate</div>
          <div>Knowing every guest, whatever the channel.</div>
        </h2>
        <p class="body2 text-light-60 md:pr-col-2">For a long time, many hospitality businesses kept technology out of their kitchen. Then the lockdowns came, and <span class="text-teal-60">going digital became a matter of survival</span>. Guests were already asking for it: ordering online, dark kitchens, new loyalty programmes.</p>
        <p class="body2 text-light-60 md:pr-col-2">We wanted each merchant <span class="text-teal-60">to own their guest experience</span>, and to grow into it at their own pace, <span class="text-teal-60">from a simple e-shop to a fully automated CRM</span>. That meant introducing each capability gently, and showing what it could do for them.</p>
        <p class="body2 text-light-60 md:pr-col-2">Some of the features I designed on that path:</p>
        <ul class="list-disc list-inside flow-xs2">
          <li class="body2 text-light-60 md:pr-col-2"><span class="text-teal-60">An interaction builder</span>: merchants assemble blocks, like Lego, to react to what their guests do;</li>
          <li class="body2 text-light-60 md:pr-col-2"><span class="text-teal-60">Real-time segmentation</span> of their audience;</li>
          <li class="body2 text-light-60 md:pr-col-2"><span class="text-teal-60">A loyalty programme</span> that works for the guest and for the merchant;</li>
          <li class="body2 text-light-60 md:pr-col-2"><span class="text-teal-60">Dynamic pricing</span>, for a bar’s happy hour or a discount on a given day;</li>
          <li class="body2 text-light-60 md:pr-col-2"><span class="text-teal-60">Daily operations</span>, from product forecasts to sending orders to the till.</li>
        </ul>
        <p class="body2 text-light-60 md:pr-col-2">Looking back, this is <span class="text-teal-60">what kept many restaurants open through the lockdowns</span>: at the press of a button, they switched from eat-in to pickup and delivery.</p>

        <!-- Demo -->
        <media-grid
          class="bg-light-50"
          :value="adminGrid"
          />

      </div>

      <!-- Marquee -->
      <marquee-text 
      :repeat="5"
      class="h1 text-teal-60 py-12">50+ user flows &nbsp;·&nbsp; 20 tested prototypes &nbsp;·&nbsp; 200+ designed views &nbsp;·&nbsp; 5 languages &nbsp;·&nbsp; 100+ components &nbsp;·&nbsp; 500+ icons &nbsp;·&nbsp; One design language &nbsp;·&nbsp;</marquee-text>

      <!-- Demo -->
      <media-image
        container-classes="bg-teal-80"
        spread="12cols"
        src="/statics/projects/sayl/sayl-admin-customers-desktop.png"
        />
    </section>

    <!-- Branding -->
    <section class="border-solid border-t border-light-10 pt-10">
      <div class="container-col-2 flow-xs">
         <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Branding and visual identity</div>
          <div>A face for the movement.</div>
        </h2>
        
        <p class="body2 text-light-60 md:pr-col-2">The identity is built on one image: <span class="text-teal-60">a boat at sea</span>. Along the guest journey, data piles up: orders, visits, habits. Without guidance, it stays unused. <span class="text-teal-60">Sayl is the boat that helps merchants navigate it</span>, and reach the right guest.</p>
        <p class="body2 text-light-60 md:pr-col-2">The mark follows <span class="text-teal-60">the golden ratio, with a slant</span>, and every corner and curve uses the same two radii.</p>
        <p class="body2 text-light-60 md:pr-col-2">The design system gives <span class="text-teal-60">each hue its own palette</span>, plus two for the light and dark themes. A primary palette brings contrast to whatever should catch the user’s eye.</p>

        <div class="flow-xs pt-8">
          <h3 class="h4 text-light-70">Some of the deliverables</h3>
          <ul class="flow-xs2 columns-2 md:columns-3">
            <li class="flex align-middle body3 text-light-60">
              <div class="flex flex-col align-middle justify-center bg-white rounded-full p-2">
                <icon class="leading-none text-teal-50" glyph="flask" /> 
              </div>
              <span class="ml-2">Brand strategy</span>
            </li>
            <li class="flex align-middle body3 text-light-60">
              <div class="flex flex-col align-middle justify-center bg-white rounded-full p-2">
                <icon class="leading-none text-teal-50" glyph="book" /> 
              </div>
              <span class="ml-2">Brand guide</span>
            </li>
            <li class="flex align-middle body3 text-light-60">
              <div class="flex flex-col align-middle justify-center bg-white rounded-full p-2">
                <icon class="leading-none text-teal-50" glyph="heart" /> 
              </div>
              <span class="ml-2">Product design</span>
            </li>
            <li class="flex align-middle body3 text-light-60">
              <div class="flex flex-col align-middle justify-center bg-white rounded-full p-2">
                <icon class="leading-none text-teal-50" glyph="ghost" /> 
              </div>
              <span class="ml-2">Iconography</span>
            </li>
            <li class="flex align-middle body3 text-light-60">
              <div class="flex flex-col align-middle justify-center bg-white rounded-full p-2">
                <icon class="leading-none text-teal-50" glyph="power" /> 
              </div>
              <span class="ml-2">Website</span>
            </li>
            <li class="flex align-middle body3 text-light-60">
              <div class="flex flex-col align-middle justify-center bg-white rounded-full p-2">
                <icon class="leading-none text-teal-50" glyph="pizza" /> 
              </div>
              <span class="ml-2">Design system</span>
            </li>
          </ul>
        </div>

        <div>
          <div class="flex flex-column md:flex-row gap-4">
            <media-image 
              class="grow rounded-tl h-40 md:h-80 w-1/2 bg-teal-60 flex justify-center align-middle"
              container-classes="flex justify-center align-middle"
              spread="full"
              src="/statics/projects/sayl/sayl-logomark.svg"
              />

            <media-image 
              class="grow rounded-tr h-40 md:h-80 w-1/2 border border-solid border-light-10 flex justify-center align-middle"
              container-classes="flex justify-center align-middle"
              spread="full"
              src="/statics/projects/sayl/sayl-logo.svg"
              />
          </div>

          <media-grid 
            class="bg-light-50 mt-4"
            direction="h"
            transform="rotate(-15deg) translate(-10%, -66%)"
            :value="brandingGrid"
          />
          
        </div>
      </div>
    </section>

    <!-- Next case -->
    <next-case
      to="case-idf"
      name="International Duty Free"
      line="Travellers now shop their duty free before the trip and collect it at the airport."
      hue="orange" />
  </div>
</template>

<script>
import CaseFigures from '../../components/cases/figures.vue'
import NextCase from '../../components/navigations/next-case.vue'
import MediaGrid from '../../components/media/grid.vue'
import MediaImage from '../../components/media/image.vue'
import MediaVideo from '../../components/media/video.vue'
import MarqueeText from 'vue-marquee-text-component'
import Events from '../../utils/events'

export default {
  components: {
    CaseFigures,
    NextCase,
    MediaGrid,
    MediaImage,
    MediaVideo,
    MarqueeText
  },

  computed: {
    figures(){
      return [
        { value: 500, unit: 'k', label: 'orders a year, at the table, for pickup or delivered home' },
        { value: 100, unit: '+', label: 'restaurants across Europe, many kept open through the lockdowns' }
      ]
    },

    adminGrid(){
      return [
        [
          '/statics/projects/sayl/sayl-admin-1.png',
          '/statics/projects/sayl/sayl-admin-2.png',
          '/statics/projects/sayl/sayl-admin-3.png',
        ],
        [
          '/statics/projects/sayl/sayl-admin-4.png',
          '/statics/projects/sayl/sayl-admin-5.png',
          '/statics/projects/sayl/sayl-admin-6.png',
        ],
        [
          '/statics/projects/sayl/sayl-admin-7.png',
          '/statics/projects/sayl/sayl-admin-8.png',
          '/statics/projects/sayl/sayl-admin-9.png',
        ],
      ]
    },

    brandingGrid(){
      return [
        [
          '/statics/projects/sayl/sayl-branding-1.png',
        ],
        [
          '/statics/projects/sayl/sayl-branding-7.png',
          '/statics/projects/sayl/sayl-branding-6.png',
          '/statics/projects/sayl/sayl-branding-5.png',
        ],
        [
          '/statics/projects/sayl/sayl-branding-4.png',
          '/statics/projects/sayl/sayl-branding-3.png',
          '/statics/projects/sayl/sayl-branding-2.png',
        ],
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