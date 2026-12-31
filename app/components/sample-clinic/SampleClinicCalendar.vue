<script setup lang="ts">
import {
  addDays,
  formatLongDate,
  formatMonth,
  formatTime,
  startOfDay,
  toDateKey
} from '~/utils/sample-clinic/format'
import { appointmentChipClass } from '~/utils/sample-clinic/labels'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const WEEKS_SHOWN = 6
const MAX_VISITS_SHOWN = 3

const { appointments, openVisit, bookVisit } = useSampleClinic()

const today = startOfDay(new Date())
const firstOfMonth = (date: Date, monthsLater = 0) =>
  new Date(date.getFullYear(), date.getMonth() + monthsLater, 1)

const month = ref(firstOfMonth(today))
const selectedDay = ref(today)

const visitsByDay = computed(() => {
  const days = new Map<string, typeof appointments.value>()
  for (const visit of appointments.value) {
    const key = toDateKey(visit.scheduledAt)
    days.set(key, [...(days.get(key) ?? []), visit])
  }
  return days
})
const visitsOn = (day: Date) => visitsByDay.value.get(toDateKey(day)) ?? []

const days = computed(() => {
  const start = addDays(month.value, -month.value.getDay())
  return Array.from({ length: WEEKS_SHOWN * WEEKDAYS.length }, (_, index) => {
    const date = addDays(start, index)
    const key = toDateKey(date)
    return {
      date,
      key,
      visits: visitsOn(date),
      isInMonth: date.getMonth() === month.value.getMonth(),
      isToday: key === toDateKey(today),
      isSelected: key === toDateKey(selectedDay.value)
    }
  })
})

const showMonth = (monthsLater: number) => {
  month.value = firstOfMonth(month.value, monthsLater)
}
function showToday() {
  month.value = firstOfMonth(today)
  selectedDay.value = today
}

const dayLabel = (date: Date, count: number) =>
  `${formatLongDate(date)}, ${count} ${count === 1 ? 'appointment' : 'appointments'}`
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div class="flex items-center gap-2">
      <UButton
        icon="i-lucide-chevron-left"
        color="neutral"
        variant="ghost"
        aria-label="Previous month"
        @click="showMonth(-1)"
      />
      <h2
        aria-live="polite"
        class="min-w-36 text-center text-base font-semibold text-highlighted"
      >
        {{ formatMonth(month) }}
      </h2>
      <UButton
        icon="i-lucide-chevron-right"
        color="neutral"
        variant="ghost"
        aria-label="Next month"
        @click="showMonth(1)"
      />
    </div>
    <div class="flex items-center gap-2">
      <UButton
        label="Today"
        color="neutral"
        variant="soft"
        @click="showToday"
      />
      <UButton
        label="Add New"
        icon="i-lucide-plus"
        @click="bookVisit(selectedDay)"
      />
    </div>
  </div>

  <div>
    <div
      class="grid grid-cols-7 border-b border-default"
      aria-hidden="true"
    >
      <div
        v-for="weekday in WEEKDAYS"
        :key="weekday"
        class="py-2 text-center text-xs font-semibold uppercase tracking-wide text-muted"
      >
        {{ weekday }}
      </div>
    </div>

    <div class="grid auto-rows-fr grid-cols-7 border-s border-default">
      <!-- The day's number is the control that opens it. Clicking anywhere in
      the cell is a shortcut to the same thing for a mouse. -->
      <div
        v-for="day in days"
        :key="day.key"
        class="flex min-h-14 flex-col gap-1 overflow-hidden border-e border-b border-default p-1 transition-colors duration-100 sm:min-h-24"
        :class="day.isSelected
          ? 'bg-selected ring-1 ring-primary ring-inset'
          : [day.isInMonth ? 'bg-default' : 'bg-panel', 'hover:bg-hover']"
        @click="selectedDay = day.date"
      >
        <button
          type="button"
          class="ms-auto flex size-6 items-center justify-center rounded-full text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          :class="day.isToday
            ? 'bg-primary text-inverted'
            : day.isInMonth ? 'text-default' : 'text-muted'"
          :aria-label="dayLabel(day.date, day.visits.length)"
          :aria-pressed="day.isSelected"
          :aria-current="day.isToday ? 'date' : undefined"
        >
          {{ day.date.getDate() }}
        </button>

        <!-- Phones have no room for the visits, so they count them here and
        list the chosen day below. -->
        <span
          v-if="day.visits.length"
          aria-hidden="true"
          class="mx-auto rounded-full bg-info/15 px-1.5 text-xs font-semibold text-info-900 sm:hidden dark:text-info-300"
        >
          {{ day.visits.length }}
        </span>

        <button
          v-for="visit in day.visits.slice(0, MAX_VISITS_SHOWN)"
          :key="visit.id"
          type="button"
          class="hidden items-center gap-1 truncate rounded px-1.5 py-0.5 text-left text-xs leading-tight focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary sm:flex"
          :class="appointmentChipClass(visit.type)"
          @click.stop="openVisit(visit.id)"
        >
          <span class="shrink-0">{{ formatTime(visit.scheduledAt) }}</span>
          <span class="truncate font-semibold underline decoration-current/40 underline-offset-2">{{ visit.type }}</span>
        </button>
        <span
          v-if="day.visits.length > MAX_VISITS_SHOWN"
          class="hidden ps-1 text-xs text-muted sm:block"
        >
          +{{ day.visits.length - MAX_VISITS_SHOWN }} more
        </span>
      </div>
    </div>
  </div>

  <section
    aria-labelledby="sample-day"
    class="flex flex-col gap-3"
  >
    <h2
      id="sample-day"
      aria-live="polite"
      class="text-base font-semibold text-highlighted"
    >
      {{ formatLongDate(selectedDay) }}
    </h2>
    <SampleClinicVisitList
      :visits="visitsOn(selectedDay)"
      empty-text="No appointments on this day"
    />
  </section>
</template>
