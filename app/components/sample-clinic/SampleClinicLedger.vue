<script setup lang="ts">
import {
  formatDateTime,
  formatMoney,
  formatSignedMoney
} from '~/utils/sample-clinic/format'
import { LEDGER_EVENT_LABEL } from '~/utils/sample-clinic/labels'
import type { LedgerGroup } from '~/utils/sample-clinic/ledger'

defineProps<{
  groups: LedgerGroup[]
  /** Said when there are no events. */
  emptyText: string
  /** Name each group's client, for the clinic's whole ledger. */
  showClient?: boolean
}>()

const { clientName } = useSampleClinic()
const { linkTo } = useSampleClinicView()

/** How far each step of a group is set in, in rem. */
const INDENT_REM = 0.75
</script>

<template>
  <UEmpty
    v-if="!groups.length"
    icon="i-lucide-receipt-text"
    :title="emptyText"
    variant="naked"
    size="sm"
  />

  <ul
    v-else
    class="flex flex-col gap-4"
  >
    <li
      v-for="group in groups"
      :key="group.id"
      class="flex flex-col gap-3 rounded-lg border border-default bg-elevated/50 p-4"
    >
      <div class="flex flex-wrap items-center gap-2">
        <UBadge
          v-if="group.isPastDue"
          color="warning"
          variant="soft"
          icon="i-lucide-triangle-alert"
        >
          Past Due
        </UBadge>
        <h3 class="text-sm font-semibold text-highlighted">
          {{ group.rows[0]?.event.label }}
        </h3>
        <NuxtLink
          v-if="showClient && group.rows[0]"
          :to="linkTo('patients', { client: group.rows[0].event.clientId })"
          class="text-xs text-primary underline underline-offset-2"
        >
          {{ clientName(group.rows[0].event.clientId) }}
        </NuxtLink>
      </div>

      <ol class="flex flex-col gap-2">
        <li
          v-for="row in group.rows"
          :key="row.event.id"
          class="flex flex-wrap items-start justify-between gap-3 rounded-md border p-3"
          :class="row.isPastDue ? 'border-warning bg-warning/5' : 'border-default bg-panel'"
          :style="{ marginInlineStart: `${row.depth * INDENT_REM}rem` }"
        >
          <div class="flex min-w-0 flex-col gap-1">
            <div class="flex flex-wrap items-center gap-2">
              <UBadge
                color="neutral"
                variant="soft"
              >
                {{ LEDGER_EVENT_LABEL[row.event.type] }}
              </UBadge>
              <span class="text-xs text-muted">{{ formatDateTime(row.event.createdAt) }}</span>
            </div>
            <p class="text-sm font-medium break-words text-highlighted">
              {{ row.event.label }}
            </p>
            <p
              v-if="row.event.reason"
              class="text-xs text-muted"
            >
              Reason: {{ row.event.reason }}
            </p>
          </div>
          <div class="ml-auto text-right tabular-nums">
            <p class="text-sm font-semibold text-highlighted">
              {{ formatSignedMoney(row.deltaCents) }}
            </p>
            <p class="text-xs text-muted">
              Running {{ formatMoney(row.balanceCents) }}
            </p>
          </div>
        </li>
      </ol>
    </li>
  </ul>
</template>
