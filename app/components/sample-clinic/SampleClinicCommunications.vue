<script setup lang="ts">
import { formatDateTime, toDateTimeInput } from '~/utils/sample-clinic/format'
import {
  CHANNEL_ICON,
  CHANNEL_LABEL,
  CHANNEL_OPTIONS
} from '~/utils/sample-clinic/labels'
import type {
  CommunicationChannel,
  SampleClient
} from '~/utils/sample-clinic/types'

const { client } = defineProps<{ client: SampleClient }>()

const { data, logCommunication } = useSampleClinic()
const SUMMARY_ROWS = 3

/** Newest first. */
const entries = computed(() =>
  data.communications
    .filter(({ clientId }) => clientId === client.id)
    .sort((a, b) => b.occurredAt.getTime() - a.occurredAt.getTime())
)

const isLogging = ref(false)
const channel = ref<CommunicationChannel>('phone')
const summary = ref('')
const occurredAt = ref('')

function openForm() {
  channel.value = 'phone'
  summary.value = ''
  occurredAt.value = toDateTimeInput(new Date())
  isLogging.value = true
}

function save() {
  logCommunication({
    clientId: client.id,
    channel: channel.value,
    summary: summary.value.trim(),
    occurredAt: new Date(occurredAt.value)
  })
  isLogging.value = false
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <UButton
      label="Log Communication"
      icon="i-lucide-plus"
      variant="soft"
      size="sm"
      class="self-end"
      @click="openForm"
    />

    <UEmpty
      v-if="!entries.length"
      icon="i-lucide-message-square-dashed"
      title="No communications yet"
      description="Log a call, email, SMS, or internal note to start the timeline."
      variant="naked"
      size="sm"
    />

    <ul
      v-else
      class="divide-y divide-default"
    >
      <li
        v-for="entry in entries"
        :key="entry.id"
        class="flex gap-3 py-4 first:pt-0"
      >
        <UIcon
          :name="CHANNEL_ICON[entry.channel]"
          class="mt-0.5 size-5 shrink-0 text-muted"
        />
        <div class="flex min-w-0 flex-1 flex-col gap-1">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <UBadge
              :label="CHANNEL_LABEL[entry.channel]"
              color="neutral"
              variant="soft"
              size="sm"
            />
            <span class="text-xs text-muted">{{ formatDateTime(entry.occurredAt) }}</span>
          </div>
          <p class="text-sm break-words text-default">
            {{ entry.summary }}
          </p>
          <p class="text-xs text-muted">
            Logged by {{ entry.loggedBy }}
          </p>
        </div>
      </li>
    </ul>

    <UModal
      v-model:open="isLogging"
      title="Log Communication"
      :description="`With ${client.firstName} ${client.lastName}. This only keeps a record. Nothing is sent.`"
      :ui="{ footer: 'justify-end' }"
    >
      <template #body>
        <form
          id="log-communication"
          class="flex flex-col gap-4"
          @submit.prevent="save"
        >
          <UFormField label="Channel">
            <USelect
              v-model="channel"
              :items="CHANNEL_OPTIONS"
              class="w-full"
            />
          </UFormField>
          <UFormField
            label="Summary"
            required
          >
            <UTextarea
              v-model="summary"
              :rows="SUMMARY_ROWS"
              required
              class="w-full"
            />
          </UFormField>
          <UFormField
            label="Date & Time"
            required
          >
            <UInput
              v-model="occurredAt"
              type="datetime-local"
              required
              class="w-full"
            />
          </UFormField>
        </form>
      </template>
      <template #footer>
        <UButton
          label="Cancel"
          color="neutral"
          variant="ghost"
          @click="isLogging = false"
        />
        <UButton
          type="submit"
          form="log-communication"
          label="Log Entry"
        />
      </template>
    </UModal>
  </div>
</template>
