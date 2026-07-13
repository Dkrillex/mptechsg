import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'MPTECHSG — AI-Generated Content Solutions',
      description:
        'MPTECHSG delivers cutting-edge AIGC solutions — empowering businesses with AI-driven content generation, creative automation, and intelligent media production.',
    },
  },
  {
    path: '/about',
    name: 'about',
    // Lazy-loaded for smaller initial bundle
    component: () => import('@/views/AboutView.vue'),
    meta: {
      title: 'About Us — MPTECHSG',
      description:
        'Learn about MPTECHSG — a Singapore-based AIGC technology company empowering global brands with AI-driven content solutions.',
    },
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('@/views/ServicesView.vue'),
    meta: {
      title: 'Services & Solutions — MPTECHSG',
      description:
        "Explore MPTECHSG's full suite of AIGC services — from AI image generation to video production, copywriting, and enterprise API solutions.",
    },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/ContactView.vue'),
    meta: {
      title: 'Contact Us — MPTECHSG',
      description:
        'Get in touch with MPTECHSG. Whether you are exploring AIGC for your business or want to join our team — we would love to hear from you.',
    },
  },
  {
    path: '/app',
    name: 'studio',
    component: () => import('@/views/StudioView.vue'),
    meta: {
      embed: true,
      title: 'MPTECH AI Studio',
      description: 'Create with MPTECH AI — image, video, audio and more in one studio.',
    },
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: () => import('@/views/LegalView.vue'),
    meta: {
      title: 'Privacy Policy — MPTECHSG',
      description: 'How MPTECHSG collects, uses, and protects your data.',
    },
  },
  {
    path: '/terms',
    name: 'terms',
    component: () => import('@/views/LegalView.vue'),
    meta: {
      title: 'Terms of Service — MPTECHSG',
      description: 'The terms governing your use of the MPTECHSG platform and services.',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  linkExactActiveClass: 'active',
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

// Update document title & meta description per route
router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
  if (to.meta?.description) {
    let tag = document.querySelector('meta[name="description"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('name', 'description')
      document.head.appendChild(tag)
    }
    tag.setAttribute('content', to.meta.description)
  }
})

export default router
