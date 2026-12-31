<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import { formatDate, formatMoney } from '~/utils/sample-clinic/format'
import {
  INVENTORY_ISSUE_LABEL,
  inventoryIssue,
  isUrgentIssue
} from '~/utils/sample-clinic/inventory'
import {
  INVENTORY_CATEGORY_CLASS,
  INVENTORY_CATEGORY_LABEL
} from '~/utils/sample-clinic/labels'
import type { InventoryItem } from '~/utils/sample-clinic/types'

const { data } = useSampleClinic()

const filter = ref('')

const columns: TableColumn<InventoryItem>[] = [
  { accessorKey: 'name', header: 'Item Name' },
  { accessorKey: 'category', header: 'Category' },
  { accessorKey: 'quantity', header: 'Quantity' },
  { accessorKey: 'reorderLevel', header: 'Reorder Level' },
  { accessorKey: 'unit', header: 'Unit' },
  { accessorKey: 'supplier', header: 'Supplier' },
  { accessorKey: 'lotNumber', header: 'Lot No.' },
  { accessorKey: 'expirationDate', header: 'Expiration Date' },
  { accessorKey: 'costCents', header: 'Cost Per Unit' }
]

type SortKey = 'name' | 'quantity' | 'expirationDate' | 'costCents'
const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'name', label: 'Item Name' },
  { value: 'quantity', label: 'Quantity' },
  { value: 'expirationDate', label: 'Expiration Date' },
  { value: 'costCents', label: 'Cost Per Unit' }
]
const sortKey = ref<SortKey>('name')

const compare = (a: InventoryItem, b: InventoryItem) =>
  sortKey.value === 'name'
    ? a.name.localeCompare(b.name)
    : Number(a[sortKey.value]) - Number(b[sortKey.value])

const items = computed(() => {
  const query = filter.value.trim().toLowerCase()
  return data.inventory
    .filter((item) =>
      `${item.name} ${INVENTORY_CATEGORY_LABEL[item.category]} ${item.supplier} ${item.lotNumber}`
        .toLowerCase()
        .includes(query)
    )
    .sort(compare)
})

/** The row's issue with the words and color to show it in. */
function issueBadge(item: InventoryItem) {
  const issue = inventoryIssue(item)
  if (!issue) return null
  return {
    label: INVENTORY_ISSUE_LABEL[issue],
    color: isUrgentIssue(issue) ? ('error' as const) : ('warning' as const)
  }
}
</script>

<template>
  <div class="flex flex-wrap items-end justify-end gap-3">
    <UInput
      v-model="filter"
      icon="i-lucide-search"
      placeholder="Filter inventory…"
      aria-label="Filter inventory"
      autocomplete="off"
      class="w-full sm:w-64"
    />
    <USelect
      v-model="sortKey"
      :items="SORT_OPTIONS"
      icon="i-lucide-arrow-up-narrow-wide"
      aria-label="Sort by"
      class="w-full sm:w-52"
    />
  </div>

  <UEmpty
    v-if="!items.length"
    icon="i-lucide-search-x"
    title="Nothing in stock matched your search."
    variant="naked"
  />

  <UTable
    v-else
    :data="items"
    :columns="columns"
    caption="Inventory items"
    tabindex="0"
    role="region"
    aria-label="Inventory items"
    class="shrink-0 rounded-md border border-default bg-panel focus-ring"
    :ui="{ thead: 'bg-elevated', th: 'max-xl:whitespace-nowrap' }"
  >
    <template #name-cell="{ row }">
      <div class="flex items-center gap-2">
        <span class="font-medium text-highlighted">{{ row.original.name }}</span>
        <UBadge
          v-if="issueBadge(row.original)"
          v-bind="issueBadge(row.original)!"
          variant="soft"
          size="sm"
        />
      </div>
    </template>
    <template #category-cell="{ row }">
      <UBadge
        color="neutral"
        variant="soft"
        :class="INVENTORY_CATEGORY_CLASS[row.original.category]"
      >
        {{ INVENTORY_CATEGORY_LABEL[row.original.category] }}
      </UBadge>
    </template>
    <template #expirationDate-cell="{ row }">
      {{ formatDate(row.original.expirationDate) }}
    </template>
    <template #costCents-cell="{ row }">
      {{ formatMoney(row.original.costCents) }}
    </template>
  </UTable>
</template>
