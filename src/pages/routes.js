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
      hue: 'orange'
    }
  },

  // Sayl
  { 
    path: '/cases/sayl', 
    component: SaylPage, 
    name: 'case-sayl',
    meta: {
      hue: 'teal'
    }
  },
  
  // IDF
  { 
    path: '/cases/idf', 
    component: IDFPage, 
    name: 'case-idf',
    meta: {
      hue: 'orange'
    }
  },
  

  // CDM
  { 
    path: '/cases/cdm', 
    component: CDMPage, 
    name: 'case-cdm',
    meta: {
      hue: 'blue'
    }
  },

  // MyExperts
  {
    path: '/cases/myexperts',
    component: MyExpertsPage,
    name: 'case-myexperts',
    meta: {
      hue: 'gold',
      ground: '#FBF9F5'
    }
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition){
    window.scrollTo(0, 0);
    return {x: 0, y: 0}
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