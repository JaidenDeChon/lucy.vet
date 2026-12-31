<script setup lang="ts">
definePageMeta({ layout: false })

const title = 'Try Lucy VPMS'
const description =
  'Click around a sample veterinary clinic in Lucy VPMS. No sign-up, and nothing you do is saved.'

useSeoMeta({
  titleTemplate: '',
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

// Gives this page, and the menus and dialogs it opens, the app's own colors.
useHead({ htmlAttrs: { class: 'sample-clinic' } })
</script>

<template>
  <!-- Dates count from the visitor's own day, so the clinic is built in their
  browser rather than when the site is. -->
  <ClientOnly>
    <LazySampleClinicApp />

    <template #fallback>
      <main class="flex min-h-svh flex-col items-center justify-center gap-3 p-6 text-center">
        <AppLogo class="h-12 w-12" />
        <h1 class="text-xl font-semibold text-highlighted">
          Opening the sample clinic
        </h1>
        <p class="text-sm text-muted">
          It runs in your browser, so it needs JavaScript turned on.
        </p>
      </main>
    </template>
  </ClientOnly>
</template>
