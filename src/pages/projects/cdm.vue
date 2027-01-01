<template>
  <div class="case-g -cdm flow">
    <!-- Intro -->
    <section class="intro">
      <div class="container-col-2 figures-grid">
        <div class="flow-s">
          <h1 class="h1 text-light-90">
            <div>A digital home for</div>
            <div class="text-cdm-60">La Cité des Métiers, Brussels</div>
          </h1>

          <div class="body1 text-light-60 md:pr-col-2 flow-xs">
            <p>Actiris, the Brussels employment service, created La Cité des Métiers as <span class="text-cdm-60">a place where anyone can get career guidance</span>, whatever their situation, age, status or qualifications.</p>
            <p>I joined Actiris as an external consultant to <span class="text-cdm-60">design its digital home, online and on site</span>, and to <span class="text-cdm-60">bring the team along until they could run it themselves</span>.</p>
          </div>

          <div class="flex flex-column md:flex-row gap-2 md:gap-28">
            <div class="item">
              <h2 class="h4 text-light-70">Role</h2>
              <ul class="mt-4 flow-xs2">
                <li class="body3 text-light-60">User experience design</li>
                <li class="body3 text-light-60 mt-1">Visual design</li>
                <li class="body3 text-light-60 mt-1">Web design</li>
              </ul>
            </div>
            <div class="item">
              <h2 class="h4 text-light-70">Context</h2>
              <ul class="mt-4 flow-xs2">
                <li class="body3 text-light-60">Consultant</li>
                <li class="body3 text-light-60 mt-1">8 months</li>
                <li class="body3 text-light-60 mt-1">2017 - 2018</li>
              </ul>
            </div>
          </div>
        </div>

        <case-figures :items="figures" />
      </div>
    </section>

    <!-- Demo -->
    <media-image
      container-classes="bg-cdm-50 pb-4 md:pb-12"
      spread="12cols"
      src="/statics/projects/cdm/cdm-splash.png"
      />

    <!-- Approach -->
    <section>
      <div class="container-col-2 flow">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Bringing design into Actiris</div>
          <div>A service for everyone, built with the team who runs it.</div>
        </h2>

        <div class="flow-xs">
          <h3 class="h3 text-light-80">The brief</h3>
          <p class="body2 text-light-60  md:pr-col-2">I was part of a team of external consultants working inside Actiris. The first goal was to <span class="text-cdm-60">get everyone on board with the design method</span>, from management to the developers: discover, explore, test, listen.</p>
          <p class="body2 text-light-60  md:pr-col-2">The second was to <span class="text-cdm-60">design the digital experience of La Cité des Métiers</span>, with a UX architect and a brand designer.</p>
          <p class="body2 text-light-60  md:pr-col-2">The third was to <span class="text-cdm-60">bring Actiris’ own design and development team into the process</span>, so they would gain the experience to carry it on.</p>
        </div>

        <div class="flow-xs">
          <div class="h3 text-light-80">The approach</div>
          <div class="flow-xs">
            <p class="body2 text-light-60 md:pr-col-2">With a few colleagues, <span class="text-cdm-60">we ran workshops</span> to show the Actiris team how the method works. A little theory first, then real examples from our past projects. <span class="text-cdm-60">The closer the examples came to their own case</span>, the faster the team saw what the method could bring.</p>
            <p class="body2 text-light-60 md:pr-col-2">With the UX architect, I ran ideation sessions. From what they surfaced, <span class="text-cdm-60">I designed the experience online and on site, kiosks included</span>: lo-fi wireframes first, then step by step to the final mobile and desktop design. With the brand designer, I made sure <span class="text-cdm-60">the digital and the physical felt like one place</span>.</p>
            <p class="body2 text-light-60 md:pr-col-2">As the project went on, <span class="text-cdm-60">I coached the Actiris team in the new practices and mindset</span>, until they could build and maintain the service themselves.</p>
          </div>
        </div>
      </div>
    </section>


    <!-- Branding -->
    <section>
      <div class="container-col-2 flow-xs">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Bringing the brand in</div>
          <div>One identity, online and on site.</div>
        </h2>

        <div>
          <div class="flow-xs2">
            <div class="flex flex-column md:flex-row gap-4">
              <media-image 
                class="grow"
                container-classes="bg-light-00 flex justify-center align-middle"
                spread="full"
                src="/statics/projects/cdm/cdm-icons.svg"
                />
              <media-image 
                class="grow"
                container-classes="bg-light-00 flex justify-center align-middle"
                spread="full"
                src="/statics/projects/cdm/cdm-illustration.svg"
                />
            </div>
            <div class="body4 text-light-40 text-center">Icons tied to the brand, with thick strokes and the dot accent</div>
          </div>

          <media-image 
            class="grow"
            container-classes="bg-light-00"
            legend="A small design system to build on"
            spread="full"
            src="/statics/projects/cdm/cdm-dsm.png"
            />

          <media-image 
            class="grow"
            container-classes="bg-light-00"
            legend="A human touch, in all its diversity"
            spread="full"
            src="/statics/projects/cdm/cdm-photo.png"
            />
        </div>
      </div>
    </section>

    <section class="border-solid border-t border-light-10 py-8 md:py-20">
      <div class="container-col-2 flow-xs">
        <h2 class="h1 text-light-90 flow-xs2">
          <div class="text-light-50">Telling the story</div>
          <div>From the first wireframe to the final screens.</div>
        </h2>

        <div class="flex flex-column md:flex-row gap-4">
          <media-image 
            class="grow"
            spread="full"
            src="/statics/projects/cdm/cdm-wireframe.png"
            />
          <media-image 
            class="grow"
            spread="full"
            src="/statics/projects/cdm/cdm-flow.png"
            />
        </div>
        
        <div class="flex flex-column md:flex-row gap-4">
          <media-image 
            class="grow bg-cdm-50"
            spread="full"
            src="/statics/projects/cdm/cdm-desktop.png"
            />
          <media-image 
            class="grow bg-cdm-50"
            spread="full"
            src="/statics/projects/cdm/cdm-mobile.png"
            />
        </div>

        <media-image 
          class="grow"
          spread="full"
          src="/statics/projects/cdm/cdm-preview.png"
          />

      </div>
    </section>

    <!-- Next case -->
    <next-case
      to="case-proloans"
      name="Pro Loans Ecosystem"
      line="Business loans are being rebuilt with AI as one experience for clients and advisors, with time to credit dropping at every release until 2030."
      hue="forest" />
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
        { value: 56, unit: 'k', label: 'visitors a year, looking for a job or a new direction' },
        { value: 9, unit: ' in 10', label: 'visitors left with the answer they came looking for' }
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