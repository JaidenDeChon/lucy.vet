// Records each page transition so pages can wait for it to finish
// (see usePageTransitionFinished).
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('page:view-transition:start', (transition) => {
    trackPageTransition(transition)
  })
})
