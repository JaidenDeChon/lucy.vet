// Tracks the blur transition between pages (experimental.viewTransition in
// nuxt.config.ts) so a page can hold its own entrance animation until the
// transition has finished. The view-transition-tracker plugin feeds it.

let runningTransition: Promise<void> | undefined

/** Called by the plugin each time a page transition starts. */
export function trackPageTransition(transition: ViewTransition) {
  const finished = transition.finished.then(
    () => undefined,
    () => undefined
  )
  runningTransition = finished
  finished.then(() => {
    if (runningTransition === finished) runningTransition = undefined
  })
}

/**
 * Becomes true once the page has mounted and any page transition into it has
 * finished playing. On a fresh load, with reduced motion, or in a browser
 * without view transitions, that is as soon as the page mounts.
 */
export function usePageTransitionFinished() {
  const finished = ref(false)

  onMounted(() => {
    const pending = runningTransition
    if (!pending) {
      finished.value = true
      return
    }
    pending.then(() => {
      finished.value = true
    })
  })

  return finished
}
