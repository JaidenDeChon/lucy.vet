import type { RouterConfig } from '@nuxt/schema'
import { START_LOCATION } from 'vue-router'

// A hash link to another page (the footer's /features#scheduling, for
// example) used to land in the wrong place the first time. Nuxt scrolls as
// soon as the new page reports it has finished, but the lazy demos on
// /features keep growing the page after that, and the smooth scroll from
// html { scroll-behavior: smooth } is aimed at where the section was when it
// started. These options wait for the page to stop changing height, then jump
// straight to the section. Links within the same page keep the smooth scroll.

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
      return (
        Number.parseFloat(getComputedStyle(el).scrollMarginTop) +
        Number.parseFloat(
          getComputedStyle(document.documentElement).scrollPaddingTop
        )
      )
    }
  } catch {
    // An invalid selector just scrolls to the top of the element.
  }
  return 0
}

export default {
  async scrollBehavior(to, from, savedPosition) {
    const samePage =
      to.path.replace(/\/$/, '') === from.path.replace(/\/$/, '')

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
        nuxtApp.hooks.hookOnce('page:loading:end', () => resolve())
        setTimeout(resolve, MAX_WAIT_MS)
      })
    }

    if (savedPosition) return savedPosition
    if (!to.hash) return { left: 0, top: 0 }

    // Show the new page from its top while its demos finish loading, rather
    // than wherever the old page was scrolled to.
    if (from !== START_LOCATION) {
      window.scrollTo({ left: 0, top: 0, behavior: 'instant' })
    }
    await waitForStableHeight()
    return { el: to.hash, top: scrollMarginTop(to.hash), behavior: 'instant' }
  }
} satisfies RouterConfig
