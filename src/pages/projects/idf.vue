<template>
  <div class="case-g -idf flow">
    <!-- Intro -->
    <section class="intro">
      <div class="container-col-2 figures-grid">
        <div class="flow-s">
          <h1 class="h1 text-light-90">
            <div>International Duty Free</div>
            <div class="text-ground-40">Lagardère Travel Retail Belgium</div>
          </h1>

          <div class="body1 text-light-60 md:pr-col-2 flow-xs">
            <p>Lagardère Travel Retail Belgium is the <span class="text-ground-40">second oldest duty free operator in the world</span>. It opened the first duty free shops at Brussels Airport and Brussels South Charleroi Airport, and runs a shop at Brussels-South station.</p>
            <p>It wanted travellers <span class="text-ground-40">to shop before the trip</span>. I designed the e-shop that lets them do it, <span class="text-ground-40">aligned the operator, the airports and the brands on it</span>, and followed it through to delivery.</p>
          </div>

          <div class="flex flex-column md:flex-row gap-2 md:gap-28">
            <div class="item">
              <h2 class="h4 text-light-70">Role</h2>
              <ul class="mt-4">
                <li class="body3 text-light-60">User experience design</li>
                <li class="body3 text-light-60 mt-1">Visual design</li>
                <li class="body3 text-light-60 mt-1">Web design</li>
              </ul>
            </div>
            <div class="item">
              <h2 class="h4 text-light-70">Context</h2>
              <ul class="mt-4">
                <li class="body3 text-light-60">Start-up to scale-up</li>
                <li class="body3 text-light-60 mt-1">8 months</li>
                <li class="body3 text-light-60 mt-1">2019</li>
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
      container-classes="bg-ground-30"
      legend='The home of the duty free e-shop'
      src="/statics/projects/idf/idf-home.jpg"
      />

    <!-- Approach -->
    <section>
      <div class="container-col-2 flow">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Shaping the e-shop</div>
          <div>Room for luxury, in a fast journey.</div>
        </h2>

        <div class="flow-xs">
          <h3 class="h3 text-light-80">The brief</h3>
          <p class="body2 text-light-60 md:pr-col-2">What if travellers could <span class="text-ground-40">buy their duty free before the trip</span>, and find it ready at the airport? Or waiting for them when they land back home?</p>
          <p class="body2 text-light-60 md:pr-col-2">Duty free sits where <span class="text-ground-40">luxury brands meet special tax rules</span>. Bringing both into one e-shop meant taking care of three things:</p>
          <ul class="list-disc list-inside">
            <li class="body2 text-light-60"><span class="text-ground-40">one consistent shopping experience</span> on web, mobile and kiosk, across a very wide range of products and categories;</li>
            <li class="body2 text-light-60"><span class="text-ground-40">what makes duty free different online</span>, like double pricing and its own purchase flows;</li>
            <li class="body2 text-light-60"><span class="text-ground-40">a premium look and feel</span>, worthy of the brands on the shelves.</li>
          </ul>
        </div>

        <div class="flow-xs">
          <h3 class="h3 text-light-80">The approach</h3>
          <div class="flow-xs">
            <p class="body2 text-light-60 md:pr-col-2">I let <span class="text-ground-40">the brands’ own imagery carry the e-shop</span>, set against a calm product display. <span class="text-ground-40">Dark and light sections alternate</span>, so the products stand out. The navigation pairs a fashion-style menu, in the spirit of Zara, with category cards, to move easily from browsing to buying.</p>
            <p class="body2 text-light-60 md:pr-col-2">I started with <span class="text-ground-40">wireframes and one fully designed page</span> to show the intent. That was enough to gather feedback and <span class="text-ground-40">get the operator, the airports and the brands on board</span>, before designing the whole site.</p>
            <p class="body2 text-light-60 md:pr-col-2">I then worked closely with the developers, so <span class="text-ground-40">what went live matched what was designed</span>.</p>
            <p class="body2 text-light-60 md:pr-col-2">The result is a highly visual e-shop that <span class="text-ground-40">travellers praised</span>. Dior, a very selective brand, <span class="text-ground-40">approved it as one of the few online shops allowed to sell its products</span>.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Branding -->
    <section class="border-solid border-t border-light-10 pt-10">
      <div class="container-col-2 flow">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Evolving the brand language</div>
          <div>A warmer, more human brand.</div>
        </h2>

        <div class="flow-xs">
          <p class="body2 text-light-60 md:pr-col-2">The brand came with <span class="text-ground-40">very little to work with</span>: a logo, three colours (black, white and a navy blue), no typeface, and a simple presentation website.</p>
          <p class="body2 text-light-60 md:pr-col-2">The blue of the logo was too vibrant and too strongly connoted, so I looked for a new colour: <span class="text-ground-40">a skin tone, set against a sharp black and white contrast</span>. It stays true to the brand, with a more human touch. For headings, I chose <span class="text-ground-40">Lora, a well-balanced serif</span>; the body uses each device’s own system font.</p>
        </div>

        <div class="flex flex-column md:flex-row gap-4">
          <media-image 
            class="grow rounded h-40 md:h-80 w-1/2"
            container-classes="flex h-full p-4 justify-center align-middle bg-light-10"
            legend="The original logo with a vibrant blue"
            spread="full"
            src="/statics/projects/idf/idf-logo-old.svg"
            />
          
          <media-image 
            class="grow rounded h-40 md:h-80 w-1/2"
            container-classes="flex h-full p-4 justify-center align-middle bg-light-10"
            legend="An evolved palette with a human touch"
            spread="full"
            src="/statics/projects/idf/idf-colors.svg"
            />
        </div>

        <media-image 
          class=""
          container-classes="bg-ground-40 rounded py-12"
          legend="Lora is a well-balanced contemporary serif with roots in calligraphy"
          spread="full"
          src="/statics/projects/idf/idf-lora.svg"
          />

      </div>
    </section>

    <!-- UI/UX -->
    <section class="border-solid border-t border-light-10 pt-10">
      <div class="container-col-2 flow">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">From wireframe to final design</div>
          <div>Then the brands could shine.</div>
        </h2>

        <div class="flex flex-column md:flex-row gap-4">
          <media-image 
            class="grow rounded w-1/2"
            spread="full"
            src="/statics/projects/idf/idf-wireframe.png"
            />
          
          <media-image 
            class="grow rounded w-1/2"
            spread="full"
            src="/statics/projects/idf/idf-desktop.png"
            />
        </div>

        <media-image 
          spread="full"
          src="/statics/projects/idf/idf-mobile.png"
          />

        <div class="flex flex-column md:flex-row gap-4">
          <media-image 
            class="grow rounded w-1/2"
            legend="Large product cards that let each brand shine"
            spread="full"
            src="/statics/projects/idf/idf-cards.png"
            />
          
          <media-image 
            class="grow rounded w-1/2"
            legend="Prices inside and outside Europe"
            spread="full"
            src="/statics/projects/idf/idf-products.png"
            />
        </div>

        <media-image 
          spread="full"
          src="/statics/projects/idf/idf-overview.png"
          />
      </div>
    </section>

    <!-- Next case -->
    <next-case
      to="case-cdm"
      name="La Cité des Métiers, Actiris"
      line="A team new to design now builds and runs its own guidance service, online and on site."
      hue="blue" />
  </div>
</template>

<script>
import CaseFigures from '../../components/cases/figures.vue'
import NextCase from '../../components/navigations/next-case.vue'
import MediaImage from '../../components/media/image.vue'
import Events from '../../utils/events'

export default { 
  components: {
    CaseFigures,
    NextCase,
    MediaImage
  },

  computed: {
    figures(){
      return [
        { value: 30, unit: 'M', label: 'travellers a year, who can now shop before the trip' },
        { prefix: '€', value: 217, unit: 'M', label: 'in yearly sales, in shops and online' },
        { value: 30, unit: '+', label: 'shops in airports and stations, now joined by an online store' }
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