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

const { features, petById, petNames, openVisit } = useSampleClinic()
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
        class="card-button flex w-full flex-col gap-3 border-default p-3 hover:border-primary/60 hover:bg-hover sm:flex-row sm:items-start sm:justify-between sm:p-4"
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

        <!-- Below the pet's name on phones, past the picture. -->
        <span class="flex flex-wrap items-center gap-2 ps-12 sm:shrink-0 sm:flex-col sm:items-end sm:ps-0">
          <UBadge
            v-if="features.visitVet && visit.vet"
            :label="visit.vet"
            icon="i-lucide-stethoscope"
            color="neutral"
            variant="soft"
          />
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
