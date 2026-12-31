<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import { initials } from '~/utils/sample-clinic/format'
import type { SampleClient } from '~/utils/sample-clinic/types'

const { data, petsOf } = useSampleClinic()
const { linkTo } = useSampleClinicView()

const search = ref('')
const isAddingClient = ref(false)

const columns: TableColumn<SampleClient>[] = [
  { accessorKey: 'lastName', header: 'Client Name' },
  { accessorKey: 'phone', header: 'Phone' },
  { id: 'pets', header: 'Pets' }
]

const matches = computed(() => {
  const query = search.value.trim().toLowerCase()
  return data.clients
    .filter((client) =>
      [
        client.firstName,
        client.lastName,
        client.email,
        client.phone,
        ...petsOf(client.id).map(({ name }) => name)
      ]
        .join(' ')
        .toLowerCase()
        .includes(query)
    )
    .sort((a, b) => a.lastName.localeCompare(b.lastName))
})

const openClient = (client: SampleClient) =>
  navigateTo(linkTo('patients', { client: client.id }))
</script>

<template>
  <div class="flex flex-wrap items-center justify-end gap-3">
    <UButton
      label="Add New"
      icon="i-lucide-plus"
      @click="isAddingClient = true"
    />
    <UInput
      v-model="search"
      icon="i-lucide-search"
      placeholder="Search clients or pets…"
      aria-label="Search clients or pets"
      autocomplete="off"
      class="w-full sm:w-72"
    />
  </div>

  <UEmpty
    v-if="!matches.length"
    icon="i-lucide-search-x"
    title="No clients or pets matched your search."
    description="Check the spelling, or search by phone number instead."
    variant="naked"
  />

  <UTable
    v-else
    :data="matches"
    :columns="columns"
    caption="Clients"
    tabindex="0"
    role="region"
    aria-label="Clients"
    class="shrink-0 rounded-md border border-default bg-panel focus-ring"
    :ui="{ thead: 'bg-elevated', tr: 'relative hover:bg-hover' }"
  >
    <template #lastName-cell="{ row }">
      <div class="flex items-center gap-3">
        <UAvatar
          :text="initials(`${row.original.firstName} ${row.original.lastName}`)"
          aria-hidden="true"
          class="border border-muted text-xs"
        />
        <div class="flex min-w-0 flex-col">
          <!-- The link covers its whole row, so a tap anywhere opens it. -->
          <NuxtLink
            :to="linkTo('patients', { client: row.original.id })"
            class="font-medium text-highlighted after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary"
          >
            {{ row.original.lastName }}, {{ row.original.firstName }}
          </NuxtLink>
          <span class="text-xs text-muted">{{ row.original.email }}</span>
        </div>
      </div>
    </template>

    <template #pets-cell="{ row }">
      {{ petsOf(row.original.id).map(({ name }) => name).join(', ') || 'No pets yet' }}
    </template>
  </UTable>

  <SampleClinicAddClientDialog
    v-model:open="isAddingClient"
    @added="openClient"
  />
</template>
