<script setup lang="ts">
/**
 * Live replica of the Lucy app's pet parent portal (/portal): two tabs over a
 * single column of cards, like the app's settings pages. Home shows upcoming
 * visits, invoices and the notes a clinic has shared; Settings shows contact
 * details. The column scrolls inside the DemoCanvas card. All data is hardcoded demo
 * content, and the invoice buttons and Sign Out are inert.
 */
type PortalTab = 'home' | 'settings'

const TABS: { key: PortalTab; label: string; icon: string }[] = [
  { key: 'home', label: 'Home', icon: 'i-lucide-house' },
  { key: 'settings', label: 'Settings', icon: 'i-lucide-settings-2' }
]

const UPCOMING_VISITS = [
  {
    id: 'visit-waffles',
    day: 'Friday, July 10, 2026',
    time: '9:30 AM',
    pet: 'Waffles',
    type: 'Follow-up'
  }
]

const INVOICES = [
  {
    number: 'INV-2026-0012',
    period: 'Jun 1 – Jun 30, 2026',
    total: '$65.00'
  }
]

const VISIT_NOTES = [
  {
    id: 'note-waffles',
    visit: 'Visit on Jun 12, 2026',
    content:
      'Waffles did great today. Keep the bandage dry and give one tablet with breakfast until they are gone.'
  }
]

const CONTACT_DETAILS = [
  { label: 'First Name', value: 'Jordan' },
  { label: 'Last Name', value: 'Rivera' },
  { label: 'Email Address', value: 'jordan@example.com' },
  { label: 'Phone Number', value: '(555) 010-0142' }
]

const activeTab = ref<PortalTab>('home')
</script>

<template>
  <DemoCanvas card-class="flex flex-col bg-default">
    <template #card>
      <div class="flex shrink-0 items-center gap-1 border-b border-default px-3 py-2">
        <UButton
          v-for="tab in TABS"
          :key="tab.key"
          size="sm"
          :color="activeTab === tab.key ? 'primary' : 'neutral'"
          :variant="activeTab === tab.key ? 'soft' : 'ghost'"
          :icon="tab.icon"
          :label="tab.label"
          :aria-pressed="activeTab === tab.key"
          @click="activeTab = tab.key"
        />
        <UButton
          size="sm"
          color="neutral"
          variant="outline"
          icon="i-lucide-log-out"
          label="Sign Out"
          class="ml-auto"
        />
      </div>

      <div
        class="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        tabindex="0"
        role="region"
        aria-label="Pet parent portal preview"
      >
        <div class="mx-auto flex max-w-md flex-col gap-3 p-3">
          <template v-if="activeTab === 'home'">
            <UCard variant="subtle" :ui="{ body: 'p-3 sm:p-3 flex flex-col gap-2' }">
              <p class="text-sm font-semibold text-highlighted">
                Upcoming visits
              </p>
              <div
                v-for="visit in UPCOMING_VISITS"
                :key="visit.id"
                class="flex items-start justify-between gap-3 rounded-lg border border-default bg-default/70 p-3"
              >
                <div class="text-sm">
                  <p class="font-semibold text-highlighted">
                    {{ visit.day }}
                  </p>
                  <p>{{ visit.time }}</p>
                  <p class="text-muted">
                    {{ visit.pet }}
                  </p>
                </div>
                <UBadge color="neutral" variant="soft">
                  {{ visit.type }}
                </UBadge>
              </div>
            </UCard>

            <UCard variant="subtle" :ui="{ body: 'p-3 sm:p-3 flex flex-col gap-2' }">
              <p class="text-sm font-semibold text-highlighted">
                Invoices
              </p>
              <div
                v-for="invoice in INVOICES"
                :key="invoice.number"
                class="rounded-lg border border-default bg-default/70 p-3"
              >
                <div class="flex items-start justify-between gap-3">
                  <p class="text-sm font-semibold text-highlighted">
                    {{ invoice.number }}
                  </p>
                  <UBadge color="success" variant="soft">
                    Sent
                  </UBadge>
                </div>
                <div class="mt-1 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
                  <dl class="flex gap-4 text-xs">
                    <div>
                      <dt class="text-muted">
                        Billing period
                      </dt>
                      <dd>{{ invoice.period }}</dd>
                    </div>
                    <div>
                      <dt class="text-muted">
                        Total
                      </dt>
                      <dd>{{ invoice.total }}</dd>
                    </div>
                  </dl>
                  <UButton size="xs" variant="soft" label="Download PDF" />
                </div>
              </div>
            </UCard>

            <UCard variant="subtle" :ui="{ body: 'p-3 sm:p-3 flex flex-col gap-2' }">
              <p class="text-sm font-semibold text-highlighted">
                Notes from your clinic
              </p>
              <div
                v-for="note in VISIT_NOTES"
                :key="note.id"
                class="rounded-lg border border-default p-3"
              >
                <p class="text-xs text-muted">
                  {{ note.visit }}
                </p>
                <p class="mt-1 text-sm leading-relaxed">
                  {{ note.content }}
                </p>
              </div>
            </UCard>
          </template>

          <UCard v-else variant="subtle" :ui="{ body: 'p-4 sm:p-4' }">
            <p class="text-sm font-semibold text-highlighted">
              Contact Information
            </p>
            <dl class="mt-2 divide-y divide-default text-sm">
              <div
                v-for="detail in CONTACT_DETAILS"
                :key="detail.label"
                class="flex items-center justify-between gap-4 py-2.5"
              >
                <dt class="font-medium">
                  {{ detail.label }}
                </dt>
                <dd class="text-muted">
                  {{ detail.value }}
                </dd>
              </div>
            </dl>
          </UCard>
        </div>
      </div>
    </template>
  </DemoCanvas>
</template>
