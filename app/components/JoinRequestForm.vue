<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { z } from 'zod'

/**
 * "Ask to join the pre-alpha" form. Requests go to Netlify Forms, which knows
 * the form from its static copy in public/join-request-form.html: keep the form
 * name and field names the same in both files.
 */
const FORM_NAME = 'join-request'
const FORM_ACTION = '/join-request-form.html'

const MAX_SHORT_FIELD_LENGTH = 120
const MAX_EMAIL_LENGTH = 254
const MAX_NOTE_LENGTH = 1000
const NOTE_ROWS = 4

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Enter your name.')
    .max(MAX_SHORT_FIELD_LENGTH),
  clinic: z
    .string()
    .trim()
    .min(1, "Enter your clinic's name.")
    .max(MAX_SHORT_FIELD_LENGTH),
  email: z.email('Enter a valid email address.').max(MAX_EMAIL_LENGTH),
  note: z.string().trim().max(MAX_NOTE_LENGTH)
})

type JoinRequest = z.output<typeof schema>

const state = reactive<JoinRequest>({
  name: '',
  clinic: '',
  email: '',
  note: ''
})

/** Hidden from people; Netlify drops any request that fills it in. */
const honeypot = ref('')

const isSending = ref(false)
const isSent = ref(false)
const hasFailed = ref(false)

const statusRegion = useTemplateRef<HTMLElement>('statusRegion')

async function sendRequest({ data }: FormSubmitEvent<JoinRequest>) {
  isSending.value = true
  hasFailed.value = false

  try {
    await $fetch(FORM_ACTION, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        'form-name': FORM_NAME,
        website: honeypot.value,
        ...data
      }).toString()
    })
    isSent.value = true
    // The focused submit button leaves with the form, so move focus to the news.
    await nextTick()
    statusRegion.value?.focus()
  } catch {
    hasFailed.value = true
  } finally {
    isSending.value = false
  }
}
</script>

<template>
  <div>
    <!-- Always rendered, so screen readers notice when the message arrives. -->
    <div
      ref="statusRegion"
      role="status"
      tabindex="-1"
      class="outline-none"
    >
      <UAlert
        v-if="isSent"
        color="success"
        variant="subtle"
        icon="i-lucide-circle-check"
        title="Request sent"
        description="We'll email you back to book your guided demo."
      />
    </div>

    <UPageCard
      v-if="!isSent"
      variant="subtle"
    >
      <UForm
        :schema="schema"
        :state="state"
        class="flex flex-col gap-5"
        @submit="sendRequest"
      >
        <UFormField
          label="Your name"
          name="name"
          required
        >
          <UInput
            v-model="state.name"
            autocomplete="name"
            :maxlength="MAX_SHORT_FIELD_LENGTH"
            class="w-full"
          />
        </UFormField>

        <UFormField
          label="Clinic"
          name="clinic"
          required
        >
          <UInput
            v-model="state.clinic"
            autocomplete="organization"
            :maxlength="MAX_SHORT_FIELD_LENGTH"
            class="w-full"
          />
        </UFormField>

        <UFormField
          label="Email"
          name="email"
          required
        >
          <UInput
            v-model="state.email"
            type="email"
            autocomplete="email"
            :maxlength="MAX_EMAIL_LENGTH"
            class="w-full"
          />
        </UFormField>

        <UFormField
          label="Anything we should know?"
          name="note"
          hint="Optional"
        >
          <UTextarea
            v-model="state.note"
            :rows="NOTE_ROWS"
            :maxlength="MAX_NOTE_LENGTH"
            class="w-full"
          />
        </UFormField>

        <div
          class="sr-only"
          aria-hidden="true"
        >
          <label>
            Leave this empty
            <input
              v-model="honeypot"
              type="text"
              name="website"
              tabindex="-1"
              autocomplete="off"
            >
          </label>
        </div>

        <UAlert
          v-if="hasFailed"
          role="alert"
          color="error"
          variant="subtle"
          icon="i-lucide-circle-alert"
          title="Your request didn't send"
          description="Please try again in a few minutes."
        />

        <UButton
          type="submit"
          label="Send request"
          size="lg"
          class="self-start"
          :loading="isSending"
        />
      </UForm>
    </UPageCard>
  </div>
</template>
