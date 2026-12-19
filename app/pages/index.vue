<script setup lang="ts">
const { data: page } = await useAsyncData('index', () =>
  queryCollection('index').first()
)

const isVerticalLayout = useMediaQuery('(max-width: 1023px)')
type IndexPageContentExtras = {
  hero?: { badge?: { label?: string } }
  demo?: { title?: string }
}

const heroBadgeLabel = computed(() =>
  (
    (page.value as unknown as IndexPageContentExtras | null)?.hero?.badge
      ?.label ?? ''
  ).trim()
)
const demoSectionTitle = computed(() =>
  (
    (page.value as unknown as IndexPageContentExtras | null)?.demo?.title ??
    'Watch the demo'
  ).trim()
)

// Hero photo of Lucy. The files in public/hero/ are resized from
// public/lucy.png (1495x1576, about 3 MB), so the page never waits on an
// image service to make them. It shows at most 320px wide on phones and 512px
// on large screens, and the 1024px files cover 2x and 3x screens.
const HERO_IMAGE_WIDTHS = [480, 640, 768, 1024] as const
const heroImageSizes = '(min-width: 1024px) 512px, 320px'
const heroImageSrcset = (format: 'avif' | 'webp') =>
  HERO_IMAGE_WIDTHS.map((w) => `/hero/lucy-${w}.${format} ${w}w`).join(', ')

useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      type: 'image/avif',
      imagesrcset: heroImageSrcset('avif'),
      imagesizes: heroImageSizes,
      fetchpriority: 'high'
    }
  ]
})

const heroImageHidden = { scale: 1.1, opacity: 0, filter: 'blur(20px)' }
const heroImageShown = { scale: 1, opacity: 1, filter: 'blur(0px)' }
const heroImage = useTemplateRef<HTMLImageElement>('heroImage')
const heroImageReady = ref(false)
const heroImageDelay = ref(0)
let heroMountedAt = 0

// Keep the photo's usual place in the hero's sequence when it is already
// there, and play its animation straight away when it arrives late.
function showHeroImage() {
  if (heroImageReady.value) return
  const usualDelay = isVerticalLayout.value ? 0.1 : 0.4
  const waited = heroMountedAt ? (performance.now() - heroMountedAt) / 1000 : 0
  heroImageDelay.value = Math.max(0, usualDelay - waited)
  heroImageReady.value = true
}

onMounted(() => {
  heroMountedAt = performance.now()
  // The prerendered page may finish loading the photo before Vue hydrates and
  // starts listening for its load event.
  if (heroImage.value?.complete) showHeroImage()
})

const title = page.value?.seo?.title || page.value?.title
const description = page.value?.seo?.description || page.value?.description

useSeoMeta({
  titleTemplate: '',
  title,
  ogTitle: title,
  description,
  ogDescription: description
})
</script>

<template>
  <div v-if="page">
    <UPageHero
      :links="page.hero.links"
      orientation="horizontal"
      :ui="{ headline: '-mt-34' }"
    >
      <template #top>
        <HeroBackground />
      </template>

      <template #title>
        <Motion
          :initial="{
            scale: 1.1,
            opacity: 0,
            filter: 'blur(20px)'
          }"
          :animate="{
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)'
          }"
          :transition="{
            duration: 0.6,
            delay: isVerticalLayout ? 0.3 : 0.2
          }"
        >
          <MDC
            :value="page.title"
            unwrap="p"
          />
        </Motion>
      </template>

      <template #description>
        <Motion
          :initial="{
            scale: 1.1,
            opacity: 0,
            filter: 'blur(20px)'
          }"
          :animate="{
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)'
          }"
          :transition="{
            duration: 0.6,
            delay: isVerticalLayout ? 0.3 : 0.2
          }"
        >
          <p>{{ page.description }}</p>
        </Motion>
      </template>

      <template #headline>
        <Motion
          :initial="{
            scale: 1.1,
            opacity: 0,
            filter: 'blur(20px)'
          }"
          :animate="{
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)'
          }"
          :transition="{
            duration: 0.6,
            delay: isVerticalLayout ? 0.2 : 0.1
          }"
        >
          <UBadge
            color="primary"
            variant="subtle"
            size="md"
          >
            {{ heroBadgeLabel }}
          </UBadge>
        </Motion>
      </template>

      <template #links>
        <Motion
          v-for="(link, index) in page.hero.links"
          :key="index"
          :initial="{
            scale: 1.1,
            opacity: 0,
            filter: 'blur(20px)'
          }"
          :animate="{
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)'
          }"
          :transition="{
            duration: 0.6,
            delay: 0.4
          }"
        >
          <UButton
            v-bind="link"
          />
        </Motion>
      </template>

      <!-- Lucy stays hidden until her photo has loaded, so the blur-in plays on
      the real image even when it lands after the rest of the hero. -->
      <Motion
        class="order-first lg:order-last"
        :initial="heroImageHidden"
        :animate="heroImageReady ? heroImageShown : heroImageHidden"
        :transition="{
          duration: 0.6,
          delay: heroImageDelay
        }"
      >
        <picture>
          <source
            type="image/avif"
            :srcset="heroImageSrcset('avif')"
            :sizes="heroImageSizes"
          >
          <source
            type="image/webp"
            :srcset="heroImageSrcset('webp')"
            :sizes="heroImageSizes"
          >
          <img
            ref="heroImage"
            src="/hero/lucy-640.webp"
            alt="Lucy, a gray and white dog in a green tutu"
            width="1024"
            height="1079"
            fetchpriority="high"
            decoding="async"
            class="-mt-12 mx-auto max-w-xs w-full h-auto lg:max-w-lg lg:-mt-16"
            @load="showHeroImage"
            @error="showHeroImage"
          >
        </picture>
      </Motion>
    </UPageHero>

    <UPageSection
      id="watch-the-demo"
      :title="demoSectionTitle"
    >
      <ImagePlaceholder />
    </UPageSection>

    <UPageSection
      v-for="(section, index) in page.sections"
      :key="index"
      :title="section.title"
      :description="section.description"
      :orientation="section.orientation"
      :reverse="section.reverse"
      :features="section.features"
    >
      <LazyDemoClinicShowcase v-if="section.demo === 'clinic-showcase'" />
      <LazyDemoPatientWorkspace v-else-if="section.demo === 'patient-workspace'" />
      <NuxtImg
        v-else-if="section.image"
        :src="section.image.src"
        :alt="section.image.alt"
        width="1920"
        height="1005"
        class="w-full rounded-lg ring ring-default shadow-2xl"
      />
      <ImagePlaceholder v-else />
    </UPageSection>

    <UPageSection
      :title="page.features.title"
      :description="page.features.description"
    >
      <UPageGrid>
        <UPageCard
          v-for="(item, index) in page.features.items"
          :key="index"
          v-bind="item"
          spotlight
        />
      </UPageGrid>
    </UPageSection>

    <!-- Testimonials are disabled until we have real customer reviews.
    <UPageSection
      id="testimonials"
      :headline="page.testimonials.headline"
      :title="page.testimonials.title"
      :description="page.testimonials.description"
    >
      <UPageColumns class="xl:columns-4">
        <UPageCard
          v-for="(testimonial, index) in page.testimonials.items"
          :key="index"
          variant="subtle"
          :description="testimonial.quote"
          :ui="{ description: 'before:content-[open-quote] after:content-[close-quote]' }"
        >
          <template #footer>
            <UUser
              v-bind="testimonial.user"
              size="lg"
            />
          </template>
        </UPageCard>
      </UPageColumns>
    </UPageSection>
    -->

    <USeparator />

    <UPageCTA
      v-bind="page.cta"
      variant="naked"
      class="overflow-hidden"
    >
      <LazyStarsBg />
    </UPageCTA>
  </div>
</template>
