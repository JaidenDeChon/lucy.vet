<script setup lang="ts">
import {
  REPRODUCTIVE_STATUS_LABEL,
  SEX_BADGE_CLASS,
  SEX_ICON,
  SEX_LABEL,
  SPECIES_ICON,
  SPECIES_LABEL
} from '~/utils/sample-clinic/labels'
import type { SamplePet } from '~/utils/sample-clinic/types'

defineProps<{
  pet: SamplePet
  /** Also say whether the pet is spayed, neutered or intact. */
  showReproductiveStatus?: boolean
}>()
</script>

<template>
  <span class="flex flex-wrap items-center gap-2">
    <UBadge
      color="info"
      variant="soft"
      :icon="SEX_ICON[pet.sex]"
      class="rounded-full"
      :class="SEX_BADGE_CLASS[pet.sex]"
    >
      {{ SEX_LABEL[pet.sex] }}
    </UBadge>
    <UBadge
      color="info"
      variant="soft"
      :icon="SPECIES_ICON[pet.species]"
      class="rounded-full"
    >
      {{ SPECIES_LABEL[pet.species] }}
    </UBadge>
    <UBadge
      v-if="pet.breed"
      color="info"
      variant="soft"
      class="rounded-full"
    >
      {{ pet.breed }}
    </UBadge>
    <UBadge
      v-if="showReproductiveStatus && pet.reproductiveStatus !== 'unknown'"
      color="neutral"
      variant="soft"
      icon="i-lucide-scissors"
      class="rounded-full"
    >
      {{ REPRODUCTIVE_STATUS_LABEL[pet.reproductiveStatus] }}
    </UBadge>
  </span>
</template>
