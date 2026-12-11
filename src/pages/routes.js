import { createWebHistory, createRouter } from "vue-router";
import Events from '../utils/events'
import seo from '../seo.json'

import HomePage from './home.vue'
import SaylPage from './projects/sayl.vue'
import IDFPage from './projects/idf.vue'
import CDMPage from './projects/cdm.vue'
import MyExpertsPage from './projects/myexperts.vue'

const routes = [
  // Home
  { 
    path: '/', 
    component: HomePage, 
    name: 'home',
    meta: {
      hue: 'orange',
      ground: '#f4f3ee',
      canvas: '#f4f3ee',
      footerLead: 'If one of these questions is yours, let’s find out together where your market is moving.'
    }
  },

  // Sayl
  { 
    path: '/cases/sayl', 
    component: SaylPage, 
    name: 'case-sayl',
    meta: {
      hue: 'teal',
      ground: '#f4f3ee'
    }
  },
  
  // IDF
  { 
    path: '/cases/idf', 
    component: IDFPage, 
    name: 'case-idf',
    meta: {
      hue: 'orange',
      ground: '#f4f3ee'
    }
  },
  

  // CDM
  { 
    path: '/cases/cdm', 
    component: CDMPage, 
    name: 'case-cdm',
    meta: {
      hue: 'blue',
      ground: '#f4f3ee'
    }
  },

  // MyExperts
  {
    path: '/cases/myexperts',
    component: MyExpertsPage,
    name: 'case-myexperts',
    meta: {
      hue: 'gold',
      ground: '#f4f3ee'
    }
  },

  // Pro Loans Ecosystem: shared on demand only. The path is random, never
  // linked from the site, and kept out of the sitemap, robots.txt and llms.txt.
  {
    path: '/cases/c7a97456c8',
    component: () => import('./projects/proloans.vue'),
    name: 'case-proloans',
    meta: {
      hue: 'forest',
      ground: '#f4f3ee',
      contact: '#006E4A'
    }
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  // The page transition in App.vue resets the scroll between the leave and the enter.
  scrollBehavior(){
    return false
  }
});

router.beforeEach(() => {
  Events.$emit('cursor.leave')
})

// Keep the tab title and description right when navigating inside the app.
router.afterEach((to) => {
  const page = seo.pages.find(p => p.path === to.path) || seo.pages[0]
  document.title = page.title
  const description = document.querySelector('meta[name="description"]')
  if (description) {
    description.setAttribute('content', page.description)
  }
})


export default router