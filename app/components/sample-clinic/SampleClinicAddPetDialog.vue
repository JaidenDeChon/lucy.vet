<script setup lang="ts">
import { emptyPetForm, petFormSchema } from '~/utils/sample-clinic/pet-form'
import type { SamplePet } from '~/utils/sample-clinic/types'

const { clientId } = defineProps<{ clientId: string }>()
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ added: [pet: SamplePet] }>()

const { addPet } = useSampleClinic()
const form = ref(emptyPetForm())

watch(open, (isOpen) => {
  if (isOpen) form.value = emptyPetForm()
})

function save() {
  const pet = addPet({ ...form.value, clientId })
  open.value = false
  emit('added', pet)
}
</script>

<template>
  <UModal
    v-model:open="open"
    title="Add Pet"
    description="Create a new patient record under this client."
    :ui="{ content: 'sm:max-w-2xl', footer: 'justify-end' }"
  >
    <template #body>
      <UForm
        id="add-pet"
        :schema="petFormSchema"
        :state="form"
        autocomplete="off"
        @submit="save"
      >
        <SampleClinicPetFields v-model="form" />
      </UForm>
    </template>

    <template #footer>
      <UButton
        label="Cancel"
        color="neutral"
        variant="ghost"
        @click="open = false"
      />
      <UButton
        type="submit"
        form="add-pet"
        label="Add Pet"
        icon="i-lucide-paw-print"
      />
    </template>
  </UModal>
</template>
