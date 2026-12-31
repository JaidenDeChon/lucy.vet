<script setup lang="ts">
import { formatMoney } from '~/utils/sample-clinic/format'
import { LEDGER_EVENT_OPTIONS } from '~/utils/sample-clinic/labels'
import { groupLedger, ledgerBalance } from '~/utils/sample-clinic/ledger'
import type { LedgerEventType } from '~/utils/sample-clinic/types'

const ALL_EVENTS = 'all'

const { data } = useSampleClinic()

const eventType = ref<LedgerEventType | typeof ALL_EVENTS>(ALL_EVENTS)
const eventTypeOptions = [
  { value: ALL_EVENTS, label: 'All Events' },
  ...LEDGER_EVENT_OPTIONS
]

const balance = computed(() => ledgerBalance(data.ledger))

// Balances are worked out on the whole ledger first, so filtering never
// changes a running total.
const groups = computed(() =>
  groupLedger(data.ledger)
    .map((group) => ({
      ...group,
      rows: group.rows.filter(
        ({ event }) =>
          eventType.value === ALL_EVENTS || event.type === eventType.value
      )
    }))
    .filter(({ rows }) => rows.length)
)
</script>

<template>
  <div class="flex flex-wrap items-end justify-between gap-4">
    <div class="flex flex-wrap items-center gap-2">
      <h2 class="text-xs font-semibold uppercase tracking-wide text-muted">
        Clinic Balance
      </h2>
      <UBadge variant="soft">
        {{ formatMoney(balance) }}
      </UBadge>
    </div>
    <UFormField label="Event Type">
      <USelect
        v-model="eventType"
        :items="eventTypeOptions"
        class="w-48"
      />
    </UFormField>
  </div>

  <SampleClinicLedger
    :groups="groups"
    empty-text="No billing events match the current filter."
    show-client
  />
</template>
