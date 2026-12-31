<script setup lang="ts">
import { formatDate, formatTime } from '~/utils/sample-clinic/format'
import {
  APPOINTMENT_STATUS_LABEL,
  appointmentStatusColor,
  appointmentTypeColor,
  PROCEDURE_LABEL
} from '~/utils/sample-clinic/labels'
import type { SampleAppointment } from '~/utils/sample-clinic/types'

defineProps<{
  visits: SampleAppointment[]
  /** Said when there are no visits. */
  emptyText: string
  /** Show the date beside the time, for lists that cover more than a day. */
  showDate?: boolean
}>()

const { petById, petNames, openVisit } = useSampleClinic()
const firstPet = (visit: SampleAppointment) => petById(visit.petIds[0] ?? '')
</script>

<template>
  <UEmpty
    v-if="!visits.length"
    icon="i-lucide-calendar-check"
    :title="emptyText"
    variant="naked"
    size="sm"
  />

  <ul
    v-else
    class="flex flex-col gap-3"
  >
    <li
      v-for="visit in visits"
      :key="visit.id"
    >
      <button
        type="button"
        class="flex w-full flex-col gap-3 rounded-lg border border-default p-3 text-left transition-colors duration-100 hover:border-primary/60 hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex-row sm:items-start sm:justify-between sm:p-4"
        @click="openVisit(visit.id)"
      >
        <span class="flex min-w-0 items-start gap-3">
          <UAvatar
            icon="i-lucide-paw-print"
            size="lg"
            aria-hidden="true"
            class="border border-muted"
          />
          <span class="flex min-w-0 flex-col gap-2">
            <span class="flex flex-wrap items-center gap-2">
              <span class="text-base font-semibold text-highlighted">{{ petNames(visit.petIds) }}</span>
              <UBadge
                color="neutral"
                variant="soft"
              >
                {{ showDate ? `${formatDate(visit.scheduledAt)}, ` : '' }}{{ formatTime(visit.scheduledAt) }}
              </UBadge>
              <UBadge
                v-if="visit.status !== 'scheduled'"
                :color="appointmentStatusColor(visit.status)"
                variant="soft"
              >
                {{ APPOINTMENT_STATUS_LABEL[visit.status] }}
              </UBadge>
            </span>
            <SampleClinicPetBadges
              v-if="firstPet(visit) && visit.petIds.length === 1"
              :pet="firstPet(visit)!"
            />
          </span>
        </span>

        <span class="flex flex-wrap items-center gap-2 sm:justify-end">
          <UBadge
            :color="appointmentTypeColor(visit.type)"
            variant="soft"
            class="font-semibold"
          >
            {{ visit.type }}
          </UBadge>
          <UBadge
            v-if="visit.procedure"
            color="warning"
            variant="soft"
          >
            {{ PROCEDURE_LABEL[visit.procedure] }}
          </UBadge>
        </span>
      </button>
    </li>
  </ul>
</template>
