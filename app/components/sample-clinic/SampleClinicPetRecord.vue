<script setup lang="ts">
import { petFormSchema } from '~/utils/sample-clinic/pet-form'
import type { SamplePet } from '~/utils/sample-clinic/types'

const { pet } = defineProps<{ pet: SamplePet }>()

const { updatePet } = useSampleClinic()
const toast = useToast()
const form = ref({ ...pet })

function save() {
  updatePet(form.value)
  toast.add({
    title: `${form.value.name}'s record is updated`,
    icon: 'i-lucide-circle-check',
    color: 'success'
  })
}
</script>

<template>
  <UForm
    :schema="petFormSchema"
    :state="form"
    autocomplete="off"
    class="flex flex-col gap-6 p-4 sm:p-6"
    @submit="save"
  >
    <SampleClinicPetFields v-model="form" />
    <UButton
      type="submit"
      label="Save Changes"
      class="self-end"
    />
  </UForm>
</template>
