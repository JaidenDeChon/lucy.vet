<script setup lang="ts">
const clinic = useSampleClinic()
const { linkTo } = useSampleClinicView()
const toast = useToast()

async function startOver() {
  clinic.startOver()
  await navigateTo(linkTo('home'))
  toast.add({
    title: 'The sample clinic is back to how it started',
    icon: 'i-lucide-circle-check',
    color: 'success'
  })
}
</script>

<template>
  <section
    aria-label="About this sample clinic"
    class="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-default bg-selected px-4 py-2 text-sm sm:px-6"
  >
    <p class="min-w-0 flex-1 basis-56 text-default">
      <strong class="font-semibold">Sample clinic.</strong>
      Everyone here is made up. Your changes stay in this tab and are gone when you close it.
    </p>

    <div class="-ms-2.5 flex flex-wrap items-center gap-1 sm:ms-0">
      <UButton
        label="Start over"
        icon="i-lucide-rotate-ccw"
        color="neutral"
        variant="ghost"
        size="sm"
        @click="startOver"
      />
      <UButton
        label="Ask for a demo"
        icon="i-lucide-calendar-plus"
        color="neutral"
        variant="ghost"
        size="sm"
        to="/get-started#join"
      />
      <UButton
        label="Back to lucy.vet"
        icon="i-lucide-log-out"
        color="neutral"
        variant="ghost"
        size="sm"
        to="/"
      />
    </div>
  </section>
</template>
