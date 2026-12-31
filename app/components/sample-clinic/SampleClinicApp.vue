<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import type { SampleClinicView } from '~/composables/useSampleClinicView'

/**
 * The sample clinic at /demo: the app's sidebar, header and screens, running on
 * made-up data in the visitor's own browser.
 */
const clinic = provideSampleClinic()
const { view, clientId, linkTo, isAvailable } = useSampleClinicView()

const SIDEBAR_WIDTH_REM = 16

const VIEW_TITLE: Record<SampleClinicView, string> = {
  home: 'Home',
  patients: 'Patients & Parents',
  calendar: 'Calendar',
  inventory: 'Inventory',
  billing: 'Billing'
}

const VIEW_ICON: Record<SampleClinicView, string> = {
  home: 'i-lucide-house',
  patients: 'i-lucide-paw-print',
  calendar: 'i-lucide-calendar',
  inventory: 'i-lucide-box',
  billing: 'i-lucide-receipt-text'
}

const badges = computed<Partial<Record<SampleClinicView, string>>>(() => {
  const visits = clinic.remainingToday.value
  const issues = clinic.inventoryIssueCount.value
  return {
    calendar: visits ? `${visits} left today` : undefined,
    inventory: issues
      ? `${issues} ${issues === 1 ? 'issue' : 'issues'}`
      : undefined
  }
})

const navigationItems = computed(() =>
  (Object.keys(VIEW_TITLE) as SampleClinicView[]).filter(isAvailable).map(
    (name): NavigationMenuItem => ({
      label: VIEW_TITLE[name],
      icon: VIEW_ICON[name],
      to: linkTo(name),
      active: view.value === name,
      badge: badges.value[name]
    })
  )
)

const client = computed(() =>
  view.value === 'patients' && clientId.value
    ? clinic.clientById(clientId.value)
    : undefined
)

// A new screen starts at its top, with focus there for keyboard and screen
// reader users.
const main = useTemplateRef<HTMLElement>('main')
const focusMain = () => main.value?.focus({ preventScroll: true })

watch([view, clientId], async () => {
  await nextTick()
  focusMain()
  main.value?.parentElement?.scrollTo({ top: 0 })
})

// The phone menu takes focus when it opens, which the sidebar turns off by
// default. Picking a screen in it leaves focus on that screen, and closing it
// any other way puts focus back on the menu button.
const route = useRoute()
let menuOpenedOn = ''
const menu = {
  title: 'Menu',
  description: 'Sample clinic screens',
  content: {
    onOpenAutoFocus: () => {
      menuOpenedOn = route.fullPath
    },
    onCloseAutoFocus: (event: Event) => {
      if (route.fullPath === menuOpenedOn) return
      event.preventDefault()
      focusMain()
    }
  }
}
</script>

<template>
  <div class="fixed inset-0 flex flex-col bg-default">
    <UButton
      label="Skip to the clinic"
      class="fixed top-2 left-2 z-50 not-focus:sr-only"
      @click="focusMain"
    />

    <SampleClinicBanner />

    <UDashboardGroup
      unit="rem"
      :persistent="false"
      class="relative inset-auto min-h-0 flex-1"
    >
      <UDashboardSidebar
        collapsible
        :default-size="SIDEBAR_WIDTH_REM"
        :max-size="SIDEBAR_WIDTH_REM"
        class="min-h-0 bg-panel"
        :menu="menu"
      >
        <template #header="{ collapsed }">
          <AppLogo class="h-8 w-8 shrink-0" />
          <span
            v-if="!collapsed"
            class="truncate text-sm font-semibold text-highlighted"
          >
            Lucy Main Clinic
          </span>
        </template>

        <template #default="{ collapsed }">
          <UNavigationMenu
            :items="navigationItems"
            :collapsed="collapsed"
            orientation="vertical"
            aria-label="Sample clinic"
          />
        </template>
      </UDashboardSidebar>

      <UDashboardPanel :ui="{ root: 'min-h-0', body: '[scrollbar-gutter:stable]' }">
        <template #header>
          <UDashboardNavbar
            as="header"
            class="bg-default"
          >
            <template #leading>
              <UDashboardSidebarCollapse />
            </template>

            <template #title>
              {{ client ? `${client.firstName} ${client.lastName}` : VIEW_TITLE[view] }}
            </template>

            <template #right>
              <UButton
                v-if="clinic.features.calendar"
                icon="i-lucide-calendar-plus"
                color="neutral"
                variant="soft"
                aria-label="New Appointment"
                @click="clinic.bookVisit(new Date(), client?.id)"
              >
                <span class="hidden sm:inline">New Appointment</span>
              </UButton>
              <UColorModeButton />
            </template>
          </UDashboardNavbar>
        </template>

        <template #body>
          <main
            ref="main"
            tabindex="-1"
            class="flex flex-1 flex-col gap-4 outline-none sm:gap-6"
          >
            <SampleClinicClient
              v-if="client"
              :key="client.id"
              :client="client"
            />
            <SampleClinicPatients v-else-if="view === 'patients'" />
            <SampleClinicCalendar v-else-if="view === 'calendar'" />
            <SampleClinicInventory v-else-if="view === 'inventory'" />
            <SampleClinicBilling v-else-if="view === 'billing'" />
            <SampleClinicHome v-else />
          </main>
        </template>
      </UDashboardPanel>
    </UDashboardGroup>

    <SampleClinicVisitDialog />
    <SampleClinicBookingDialog />
  </div>
</template>
