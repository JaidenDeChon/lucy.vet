import type { RouterConfig } from '@nuxt/schema'
import { START_LOCATION } from 'vue-router'

// Scrolling between pages. Page changes play a blur transition (see
// experimental.viewTransition in nuxt.config.ts and the page-blur keyframes in
// main.css), so the new page should appear from its top, and a hash link to
// another page (the footer's /features#scheduling, for example) should then
// scroll smoothly down to its section.
//
// Nuxt's own default scrolls as soon as the new page reports it has finished,
// but the lazy demos on /features keep growing the page after that, so the
// scroll used to stop short of the section. These options wait for the page
// to stop changing height first.

/** How long the page's height must hold still before scrolling. */
const STABLE_FOR_MS = 200
/** Never hold a scroll back for longer than this. */
const MAX_WAIT_MS = 2000

function waitForStableHeight(): Promise<void> {
  return new Promise((resolve) => {
    const startedAt = performance.now()
    let lastHeight = -1
    let stableSince = startedAt

    const check = () => {
      const now = performance.now()
      const height = document.documentElement.scrollHeight
      if (height !== lastHeight) {
        lastHeight = height
        stableSince = now
      }
      const settled = now - stableSince >= STABLE_FOR_MS
      if (settled || now - startedAt >= MAX_WAIT_MS) {
        resolve()
        return
      }
      requestAnimationFrame(check)
    }

    requestAnimationFrame(check)
  })
}

/** Matches Nuxt's own default: honour a section's scroll-margin-top. */
function scrollMarginTop(hash: string): number {
  try {
    const el = document.querySelector(hash)
    if (el) {
      const page = getComputedStyle(document.documentElement)
      return (
        (Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0) +
        (Number.parseFloat(page.scrollPaddingTop) || 0)
      )
    }
  } catch {
    // An invalid selector just scrolls to the top of the element.
  }
  return 0
}

export default {
  async scrollBehavior(to, from, savedPosition) {
    const samePage = to.path.replace(/\/$/, '') === from.path.replace(/\/$/, '')

    if (samePage) {
      if (to.hash) {
        return {
          el: to.hash,
          top: scrollMarginTop(to.hash),
          behavior: 'smooth'
        }
      }
      if (from.hash) return { left: 0, top: 0 }
      return false
    }

    if (to.meta.scrollToTop === false) return false

    // On the first load the browser has already handled the hash.
    if (from !== START_LOCATION) {
      const nuxtApp = useNuxtApp()
      await new Promise<void>((resolve) => {
        // page:finish is also when the blur transition captures the new page,
        // so moving to the top here means the new page blurs in at its top
        // rather than wherever the old page was scrolled to. Back and forward
        // keep their saved position instead.
        nuxtApp.hooks.hookOnce('page:finish', () => {
          if (!savedPosition) {
            window.scrollTo({ left: 0, top: 0, behavior: 'instant' })
          }
          resolve()
        })
        setTimeout(resolve, MAX_WAIT_MS)
      })
    }

    if (savedPosition) return savedPosition
    if (!to.hash) return { left: 0, top: 0, behavior: 'instant' }

    await waitForStableHeight()
    return { el: to.hash, top: scrollMarginTop(to.hash), behavior: 'smooth' }
  }
} satisfies RouterConfig
