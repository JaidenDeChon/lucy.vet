<script setup lang="ts">
const { data: page } = await useAsyncData('get-started', () =>
  queryCollection('getStarted').first()
)

const title = page.value?.seo?.title || page.value?.title
const description = page.value?.seo?.description || page.value?.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})
</script>

<template>
  <div v-if="page">
    <UPageHero
      :title="page.title"
      :description="page.description"
      :links="page.links"
    >
      <template
        v-if="page.badge"
        #headline
      >
        <UBadge
          color="primary"
          variant="subtle"
          size="md"
        >
          {{ page.badge }}
        </UBadge>
      </template>
    </UPageHero>

    <UPageSection
      :title="page.paths.title"
      :description="page.paths.description"
    >
      <UPageGrid>
        <UPageCard
          v-for="(item, index) in page.paths.items"
          :key="index"
          v-bind="item"
          spotlight
        />
      </UPageGrid>
    </UPageSection>

    <USeparator />

    <UPageSection
      :id="page.join.id"
      class="scroll-mt-(--ui-header-height)"
      :title="page.join.title"
      :description="page.join.description"
    >
      <JoinRequestForm class="w-full max-w-xl mx-auto" />
    </UPageSection>

    <USeparator />

    <UPageSection
      :title="page.explore.title"
      :description="page.explore.description"
    >
      <UPageGrid>
        <UPageCard
          v-for="(item, index) in page.explore.items"
          :key="index"
          v-bind="item"
          variant="subtle"
        />
      </UPageGrid>
    </UPageSection>
  </div>
</template>
