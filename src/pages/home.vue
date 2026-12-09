<template>
  <div class="flow">

    <!-- Header::Intro -->
    <header class="intro container-col-2">
      <div class="flow md-pr-col-3">
        <div class="intro__greetings inline-block px-4 py-2 rounded bg-light-00 body2 text-light-50">🖖 Hey There</div>
        <div>
          <h1 class="h1 text-light-90">Product and ecosystem leader.</h1>
          <p class="text-light-50 body2">Navigating complexity at the intersection of technology, design and business.</p>
        </div>
        <div class="intro__about body1 text-light-60 flow-xs">
          <p>I’m Alexandre, a creative product strategist with 20+ years across technology, design and business. I shape products, services and the ecosystems around them in complex, multi-stakeholder environments, turning ambiguous challenges and market shifts into product visions, operating models and roadmaps that organisations can deliver. From Human + AI transformation to hands-on product ownership, I connect strategy with execution.</p>
          <p>I work as a <span class="text-green-50">Business Designer at BNP Paribas Fortis</span> until December 2026.</p>
        </div>
      </div>
    </header>

    <!-- Section::Work -->
    <section class="work container">
      <div class="pl-col-1 pr-col-1 flow-s py-10 md:py-16 md:rounded bg-light-00">
        <header class="work__header">
          <h2 class="h2 flow-xs2">
            <div class="text-light-50">Craftsman for over 20 years</div>
            <div class="text-light-70" >Crafted over the past few years</div>
          </h2>
        </header>

        <div class="work__projects flow-xs" @click="onCaseClick">

          <!-- Project :: Pro Loans Ecosystem (no link: the case is shared on demand) -->
          <article
            class="work__project project"
            tabindex="0"
            @mouseenter="proloansRevealed = true; onMouseOver($event, 'forest')"
            @mouseleave="proloansRevealed = false; onMouseOut()"
            @focusin="proloansRevealed = true"
            @focusout="proloansRevealed = false"
            @click="proloansRevealed = true">
            <figure class="project__figure relative rounded">
              <img class="project__cover" src="/statics/projects/proloans/proloans-cover.png" alt="Pro Loans Ecosystem Cover">
              <on-request name="Pro Loans Ecosystem" :revealed="proloansRevealed" />
            </figure>

            <div class="project__content flow">
              <div class="flow-xs2">
                <div class="project__name">Pro Loans Ecosystem - BNP Paribas Fortis</div>
                <div class="project__about">Business Design - Service Design</div>
              </div>

              <span class="link -forest">One credit, many hands.</span>
            </div>
          </article>

          <div class="separator"></div>

          <!-- Project :: MyExperts -->
          <router-link
            class="work__project project"
            :to="{ name: 'case-myexperts' }"
            @mouseenter="onMouseOver($event, 'gold')"
            @mouseleave="onMouseOut">
            <figure class="project__figure">
              <img class="project__cover" src="/statics/projects/myexperts/myexperts-cover.png" alt="MyExperts Cover">
            </figure>

            <div class="project__content flow">
              <div class="flow-xs2">
                <div class="project__name">MyExperts - BNP Paribas Fortis</div>
                <div class="project__about">Concept Design - Service Design</div>
              </div>

              <a href="#" class="link -gold">From newsletter to platform.</a>
            </div>
          </router-link>

          <div class="separator"></div>

          <!-- Project :: Sayl -->
          <router-link 
            class="work__project project"
            tag="article" 
            :to="{ name: 'case-sayl' }"
            @mouseenter="onMouseOver($event, 'teal')"
            @mouseleave="onMouseOut">
            <figure class="project__figure">
              <img class="project__cover" src="/statics/projects/sayl/sayl-cover.png" alt="Sayl Cover">
            </figure>

            <div class="project__content flow">
              <div class="flow-xs2">
                <div class="project__name">Sayl</div>
                <div class="project__about">Product Ownership - Product Design - Branding</div>
              </div>

              <a href="#" class="link -teal">Serve Better. Serve More.</a>
            </div>
          </router-link>

          <div class="separator"></div>
          
          <!-- Project :: IDF -->
          <router-link 
            class="work__project project"
            tag="article" 
            :to="{ name: 'case-idf' }"
            @mouseenter="onMouseOver"
            @mouseleave="onMouseOut">
            <figure class="project__figure">
              <img class="project__cover" src="/statics/projects/idf/idf-cover.png" alt="IDF Cover">
            </figure>

            <div class="project__content flow">
              <div class="flow-xs2">
                <div class="project__name">International Duty Free</div>
                <div class="project__about">Experience Design - Stakeholder Alignment</div>
              </div>

              <a href="#" class="link -orange">Premium e-shop on the go.</a>
            </div>
          </router-link>

          <div class="separator"></div>

          <!-- Project :: CDM -->
          <router-link 
            class="work__project project"
            :to="{ name: 'case-cdm' }"
            @mouseenter="onMouseOver($event, 'blue')"
            @mouseleave="onMouseOut">
            <figure class="project__figure">
              <img class="project__cover" src="/statics/projects/cdm/cdm-cover.png" alt="CDM Cover">
            </figure>

            <div class="project__content flow">
              <div class="flow-xs2">
                <div class="project__name">La Cité des Métiers - Brussels</div>
                <div class="project__about">Experience Design - Design Methodology - Coaching</div>
              </div>

              <a href="#" class="link -blue">Get back to school.</a>
            </div>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Events from '../utils/events'
import OnRequest from '../components/badges/on-request.vue'
import track from '../utils/track'

export default {
  name: 'HomeView',

  components: {
    OnRequest
  },

  data(){
    return {
      proloansRevealed: false
    }
  },

  methods: {
    // One listener for every case card: which case people open from the home page.
    onCaseClick(event){
      let link = event.target.closest('a.work__project')
      if (!link) return
      let name = link.querySelector('.project__name')
      track('select_case', {
        case_name: name ? name.textContent.trim() : link.getAttribute('href'),
        link_url: link.getAttribute('href')
      })
    },

    onMouseOver(event, hue){
      Events.$emit('cursor.enter', event.target, hue)
    },

    onMouseOut(){
      Events.$emit('cursor.leave')
    }
  }

}
</script>