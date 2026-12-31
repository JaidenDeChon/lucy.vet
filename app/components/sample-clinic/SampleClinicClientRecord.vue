<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'
import { initials } from '~/utils/sample-clinic/format'
import type { SampleClient } from '~/utils/sample-clinic/types'

const { client } = defineProps<{ client: SampleClient }>()

const { appointments, features } = useSampleClinic()

const tabs = computed(() =>
  [
    { label: 'General', slot: 'general', isShown: true },
    { label: 'Billing', slot: 'billing', isShown: features.billing },
    {
      label: 'Communications',
      slot: 'communications',
      isShown: features.communicationLog
    },
    { label: 'Appointments', slot: 'visits', isShown: features.calendar }
  ]
    .filter(({ isShown }) => isShown)
    .map(({ label, slot }) => ({ label, slot }) satisfies TabsItem)
)

/** Newest first, as the app lists a client's visits. */
const visits = computed(() =>
  appointments.value.filter(({ clientId }) => clientId === client.id).reverse()
)
</script>

<template>
  <div class="flex flex-col items-center gap-3 p-6 text-center">
    <UAvatar
      :text="initials(`${client.firstName} ${client.lastName}`)"
      aria-hidden="true"
      class="size-20 text-2xl"
    />
    <div>
      <p class="text-xl font-semibold text-highlighted">
        {{ client.firstName }} {{ client.lastName }}
      </p>
      <p class="text-sm break-all text-muted">
        {{ client.email || 'No email on file' }}
      </p>
      <p class="text-sm text-muted">
        {{ client.phone || 'No phone on file' }}
      </p>
    </div>
  </div>

  <UTabs
    :items="tabs"
    variant="link"
    class="w-full gap-0"
    :ui="{ list: 'overflow-x-auto overflow-y-hidden [scrollbar-width:none]', indicator: 'bottom-0', trigger: 'shrink-0', content: 'p-4 sm:p-6' }"
  >
    <template #general>
      <SampleClinicClientForm :client="client" />
    </template>
    <template #billing>
      <SampleClinicClientBilling :client="client" />
    </template>
    <template #communications>
      <SampleClinicCommunications :client="client" />
    </template>
    <template #visits>
      <SampleClinicVisitList
        :visits="visits"
        empty-text="No appointments yet"
        show-date
      />
    </template>
  </UTabs>
</template>
