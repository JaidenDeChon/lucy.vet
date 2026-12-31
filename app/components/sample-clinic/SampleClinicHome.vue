<script setup lang="ts">
import { formatDate } from '~/utils/sample-clinic/format'
import { ALERT_COLOR, ALERT_LABEL } from '~/utils/sample-clinic/labels'

/** "This week" on the app's home page is the seven days after today. */
const DAYS_IN_WEEK = 7

const {
  data,
  features,
  appointmentsBetween,
  todayAppointments,
  remainingToday,
  inventoryIssueCount
} = useSampleClinic()
const { linkTo } = useSampleClinicView()

const tomorrow = computed(() => appointmentsBetween(1, 2))
const thisWeek = computed(() => appointmentsBetween(1, 1 + DAYS_IN_WEEK))
const criticalAlerts = computed(
  () => data.alerts.filter(({ type }) => type === 'critical').length
)

const cards = computed(() =>
  [
    {
      title: 'Appointments remaining today',
      value: remainingToday.value,
      icon: 'i-lucide-cat',
      color: 'text-primary bg-primary/10 ring-primary/25',
      to: linkTo('calendar'),
      isShown: features.calendar
    },
    {
      title: 'Critical alerts',
      value: criticalAlerts.value,
      icon: 'i-lucide-triangle-alert',
      color: criticalAlerts.value
        ? 'text-error bg-error/10 ring-error/25'
        : 'text-success bg-success/10 ring-success/25',
      isShown: true
    },
    {
      title: 'Inventory problems',
      value: inventoryIssueCount.value,
      icon: 'i-lucide-package-x',
      color: inventoryIssueCount.value
        ? 'text-warning bg-warning/10 ring-warning/25'
        : 'text-success bg-success/10 ring-success/25',
      to: linkTo('inventory'),
      isShown: features.inventory
    },
    {
      title: 'Appointments tomorrow',
      value: tomorrow.value.length,
      icon: 'i-lucide-alarm-clock',
      color: 'text-primary bg-primary/10 ring-primary/25',
      to: linkTo('calendar'),
      isShown: features.calendar
    }
  ].filter(({ isShown }) => isShown)
)
</script>

<template>
  <div class="grid grid-cols-1 gap-3 min-[26rem]:grid-cols-2 xl:grid-cols-4">
    <UPageCard
      v-for="card in cards"
      :key="card.title"
      :title="card.title"
      :to="card.to"
      variant="outline"
      :ui="{
        container: 'gap-y-2 p-4 sm:p-5',
        title: 'text-xs font-semibold uppercase tracking-wide text-muted'
      }"
    >
      <template #leading>
        <span
          class="flex size-10 items-center justify-center rounded-full ring ring-inset"
          :class="card.color"
        >
          <UIcon
            :name="card.icon"
            class="size-5"
          />
        </span>
      </template>
      <p class="mt-auto text-2xl font-semibold tabular-nums text-highlighted">
        {{ card.value }}
      </p>
    </UPageCard>
  </div>

  <div class="grid gap-6 xl:grid-cols-2">
    <section
      class="flex min-w-0 flex-col gap-4"
      aria-labelledby="sample-upcoming"
    >
      <h2
        id="sample-upcoming"
        class="text-base font-semibold text-highlighted"
      >
        Upcoming appointments
      </h2>

      <h3 class="text-xs font-semibold uppercase tracking-wide text-muted">
        Today
      </h3>
      <SampleClinicVisitList
        :visits="todayAppointments"
        empty-text="No appointments today"
      />

      <USeparator />

      <h3 class="text-xs font-semibold uppercase tracking-wide text-muted">
        This week
      </h3>
      <SampleClinicVisitList
        :visits="thisWeek"
        empty-text="No more appointments this week"
        show-date
      />
    </section>

    <section
      class="flex min-w-0 flex-col gap-4"
      aria-labelledby="sample-alerts"
    >
      <h2
        id="sample-alerts"
        class="text-base font-semibold text-highlighted"
      >
        Clinic alerts
      </h2>

      <article
        v-for="alert in data.alerts"
        :key="alert.id"
        class="flex flex-col gap-2 rounded-lg border border-default bg-panel p-4"
      >
        <div class="flex flex-wrap items-center gap-2">
          <UBadge
            :color="ALERT_COLOR[alert.type]"
            variant="soft"
          >
            {{ ALERT_LABEL[alert.type] }}
          </UBadge>
          <h3 class="text-sm font-semibold text-highlighted">
            {{ alert.title }}
          </h3>
        </div>
        <p class="text-sm text-default">
          {{ alert.message }}
        </p>
        <p class="text-xs text-muted">
          {{ formatDate(alert.createdAt) }}
        </p>
      </article>
    </section>
  </div>
</template>
