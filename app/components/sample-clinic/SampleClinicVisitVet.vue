<script setup lang="ts">
import type { SampleAppointment, Vet } from '~/utils/sample-clinic/types'
import {
  describeVetClash,
  NO_VET,
  VET_OPTIONS
} from '~/utils/sample-clinic/vets'

/** Who a visit is with, and a warning when they're already booked. */
const { clashes } = defineProps<{ clashes: SampleAppointment[] }>()
const vet = defineModel<Vet | null>({ required: true })

const selected = computed({
  get: () => vet.value ?? NO_VET,
  set: (value) => {
    vet.value = value === NO_VET ? null : value
  }
})
</script>

<template>
  <UFormField label="Vet">
    <USelect
      v-model="selected"
      :items="VET_OPTIONS"
      icon="i-lucide-stethoscope"
      class="w-full"
    />
  </UFormField>
  <UAlert
    v-if="clashes.length"
    role="alert"
    color="warning"
    variant="soft"
    icon="i-lucide-triangle-alert"
    :title="`${vet} is already booked at this time`"
    class="sm:col-span-2"
  >
    <template #description>
      <ul class="list-disc ps-4">
        <li
          v-for="clash in clashes"
          :key="clash.id"
        >
          {{ describeVetClash(clash) }}
        </li>
      </ul>
      <p>You can still save this visit.</p>
    </template>
  </UAlert>
</template>
