<script setup lang="ts">
import {
  REPRODUCTIVE_STATUS_OPTIONS,
  SEX_OPTIONS,
  SPECIES_OPTIONS
} from '~/utils/sample-clinic/labels'
import type { SamplePet } from '~/utils/sample-clinic/types'

/** The fields a pet's record has, shared by adding a pet and editing one. */
const pet = defineModel<Omit<SamplePet, 'id' | 'clientId'>>({ required: true })

const WEIGHT_STEP_KG = 0.1
const NOTE_ROWS = 3
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <UFormField
      label="Name"
      name="name"
      required
      class="sm:col-span-2"
    >
      <UInput
        v-model="pet.name"
        autocomplete="off"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Species"
      name="species"
    >
      <USelect
        v-model="pet.species"
        :items="SPECIES_OPTIONS"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Sex"
      name="sex"
    >
      <USelect
        v-model="pet.sex"
        :items="SEX_OPTIONS"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Reproductive Status"
      name="reproductiveStatus"
      class="sm:col-span-2"
    >
      <USelect
        v-model="pet.reproductiveStatus"
        :items="REPRODUCTIVE_STATUS_OPTIONS"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Breed"
      name="breed"
    >
      <UInput
        v-model="pet.breed"
        autocomplete="off"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Color"
      name="color"
    >
      <UInput
        v-model="pet.color"
        autocomplete="off"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Date of Birth"
      name="dateOfBirth"
      required
    >
      <UInput
        v-model="pet.dateOfBirth"
        type="date"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Weight (kg)"
      name="weightKg"
      required
    >
      <UInput
        v-model.number="pet.weightKg"
        type="number"
        min="0"
        :step="WEIGHT_STEP_KG"
        class="w-full"
      />
    </UFormField>
    <UFormField
      label="Notes"
      name="notes"
      class="sm:col-span-2"
    >
      <UTextarea
        v-model="pet.notes"
        :rows="NOTE_ROWS"
        class="w-full"
      />
    </UFormField>
  </div>
</template>
