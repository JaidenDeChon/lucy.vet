<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { z } from 'zod'
import type { SampleClient } from '~/utils/sample-clinic/types'

const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ added: [client: SampleClient] }>()

const { addClient } = useSampleClinic()

const schema = z.object({
  firstName: z.string().trim().min(1, 'Enter a first name.'),
  lastName: z.string().trim().min(1, 'Enter a last name.'),
  phone: z.string().trim(),
  email: z.union([
    z.literal(''),
    z.email('Enter an email address like name@example.com.')
  ])
})
type ClientForm = z.output<typeof schema>

const emptyForm = (): ClientForm => ({
  firstName: '',
  lastName: '',
  phone: '',
  email: ''
})
const form = reactive(emptyForm())

watch(open, (isOpen) => {
  if (isOpen) Object.assign(form, emptyForm())
})

function save({ data }: FormSubmitEvent<ClientForm>) {
  const client = addClient({
    ...data,
    addressLineOne: '',
    addressLineTwo: '',
    city: '',
    stateProvince: '',
    zipCode: '',
    notes: ''
  })
  open.value = false
  emit('added', client)
}
</script>

<template>
  <UModal
    v-model:open="open"
    title="Create Client Account"
    description="Add a new client to the sample clinic. Make someone up."
    :ui="{ content: 'sm:max-w-2xl', footer: 'justify-end' }"
  >
    <template #body>
      <UForm
        id="add-client"
        :schema="schema"
        :state="form"
        autocomplete="off"
        class="grid gap-4 sm:grid-cols-2"
        @submit="save"
      >
        <UFormField
          label="First Name"
          name="firstName"
          required
        >
          <UInput
            v-model="form.firstName"
            autocomplete="off"
            class="w-full"
          />
        </UFormField>
        <UFormField
          label="Last Name"
          name="lastName"
          required
        >
          <UInput
            v-model="form.lastName"
            autocomplete="off"
            class="w-full"
          />
        </UFormField>
        <UFormField
          label="Phone"
          name="phone"
        >
          <UInput
            v-model="form.phone"
            type="tel"
            autocomplete="off"
            class="w-full"
          />
        </UFormField>
        <UFormField
          label="Email"
          name="email"
        >
          <UInput
            v-model="form.email"
            type="email"
            autocomplete="off"
            class="w-full"
          />
        </UFormField>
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
        form="add-client"
        label="Create Client"
      />
    </template>
  </UModal>
</template>
