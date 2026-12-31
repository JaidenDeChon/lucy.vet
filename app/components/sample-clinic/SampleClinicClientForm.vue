<script setup lang="ts">
import type { SampleClient } from '~/utils/sample-clinic/types'

const { client } = defineProps<{ client: SampleClient }>()

const { updateClient } = useSampleClinic()
const toast = useToast()

type TextField = Exclude<keyof SampleClient, 'id' | 'notes'>
const FIELDS: { name: TextField; label: string; type?: string }[] = [
  { name: 'firstName', label: 'First Name' },
  { name: 'lastName', label: 'Last Name' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'addressLineOne', label: 'Address Line 1' },
  { name: 'addressLineTwo', label: 'Address Line 2' },
  { name: 'city', label: 'City' },
  { name: 'stateProvince', label: 'State / Province' },
  { name: 'zipCode', label: 'Zip Code' }
]
const NOTE_ROWS = 4

const form = reactive({ ...client })

function save() {
  updateClient(form)
  toast.add({
    title: `${form.firstName} ${form.lastName}'s account is updated`,
    icon: 'i-lucide-circle-check',
    color: 'success'
  })
}
</script>

<template>
  <form
    autocomplete="off"
    class="flex flex-col gap-4"
    @submit.prevent="save"
  >
    <UFormField
      v-for="field in FIELDS"
      :key="field.name"
      :label="field.label"
    >
      <UInput
        v-model="form[field.name]"
        :type="field.type"
        autocomplete="off"
        class="w-full"
      />
    </UFormField>
    <UFormField label="Notes">
      <UTextarea
        v-model="form.notes"
        :rows="NOTE_ROWS"
        class="w-full"
      />
    </UFormField>
    <UButton
      type="submit"
      label="Save Changes"
      class="self-end"
    />
  </form>
</template>
