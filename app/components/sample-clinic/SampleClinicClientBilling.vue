<script setup lang="ts">
import { MANUAL_PAYMENT_LABEL } from '~/utils/demo'
import { dollarsToCents, formatMoney } from '~/utils/sample-clinic/format'
import {
  groupLedger,
  ledgerBalance,
  openInvoiceBalances
} from '~/utils/sample-clinic/ledger'
import type { SampleClient } from '~/utils/sample-clinic/types'

const { client } = defineProps<{ client: SampleClient }>()

const { data, features, addLedgerEvent } = useSampleClinic()

type EntryType = 'quote_created' | 'invoice_issued' | 'payment_received'
const ENTRY_TITLE: Record<EntryType, string> = {
  quote_created: 'New Quote',
  invoice_issued: 'New Invoice',
  payment_received: 'New Payment'
}

const CENTS_STEP = 0.01

const ledger = computed(() =>
  data.ledger.filter(({ clientId }) => clientId === client.id)
)
const groups = computed(() => groupLedger(ledger.value))
const balance = computed(() => ledgerBalance(ledger.value))

/** Invoices a payment can go to. */
const openInvoices = computed(() => {
  const balances = openInvoiceBalances(ledger.value)
  return ledger.value
    .filter(({ id }) => balances.has(id))
    .map(({ id, label }) => ({
      value: id,
      label: `${label}, ${formatMoney(balances.get(id) ?? 0)} due`
    }))
})

const entryType = ref<EntryType>('invoice_issued')
const isAdding = ref(false)
const label = ref('')
const amount = ref<number>()
const invoiceId = ref<string>()

function openForm(type: EntryType) {
  entryType.value = type
  label.value = type === 'payment_received' ? MANUAL_PAYMENT_LABEL : ''
  amount.value = undefined
  invoiceId.value = openInvoices.value[0]?.value
  isAdding.value = true
}

const menuItems = computed(() => [
  { label: 'Quote', onSelect: () => openForm('quote_created') },
  { label: 'Invoice', onSelect: () => openForm('invoice_issued') },
  {
    label: 'Payment',
    disabled: !openInvoices.value.length,
    onSelect: () => openForm('payment_received')
  }
])

function save() {
  addLedgerEvent({
    clientId: client.id,
    type: entryType.value,
    label: label.value.trim(),
    amountCents: dollarsToCents(amount.value ?? 0),
    referencesId:
      entryType.value === 'payment_received' ? (invoiceId.value ?? null) : null,
    reason: null
  })
  isAdding.value = false
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <UBadge
        :color="balance > 0 ? 'warning' : 'primary'"
        variant="soft"
        :icon="balance > 0 ? 'i-lucide-triangle-alert' : undefined"
      >
        {{ balance > 0 ? `Past Due: ${formatMoney(balance)}` : `Balance: ${formatMoney(balance)}` }}
      </UBadge>
      <UDropdownMenu
        v-if="features.ledgerEntries"
        :items="menuItems"
        :content="{ align: 'end' }"
      >
        <UButton
          label="Ledger Event"
          icon="i-lucide-plus"
          trailing-icon="i-lucide-chevron-down"
          variant="soft"
          size="sm"
        />
      </UDropdownMenu>
    </div>

    <SampleClinicLedger
      :groups="groups"
      empty-text="No ledger events recorded yet."
    />

    <UModal
      v-model:open="isAdding"
      :title="ENTRY_TITLE[entryType]"
      :description="`For ${client.firstName} ${client.lastName}. This only keeps a record. No card is charged.`"
      :ui="{ footer: 'justify-end' }"
    >
      <template #body>
        <form
          id="add-ledger-event"
          class="flex flex-col gap-4"
          @submit.prevent="save"
        >
          <UFormField
            label="Line Item"
            required
          >
            <UInput
              v-model="label"
              autocomplete="off"
              required
              class="w-full"
            />
          </UFormField>
          <UFormField
            label="Amount"
            required
          >
            <UInput
              v-model.number="amount"
              type="number"
              :min="CENTS_STEP"
              :step="CENTS_STEP"
              required
              class="w-full"
            >
              <template #leading>
                <span class="text-muted">$</span>
              </template>
            </UInput>
          </UFormField>
          <UFormField
            v-if="entryType === 'payment_received'"
            label="Invoice"
          >
            <USelect
              v-model="invoiceId"
              :items="openInvoices"
              class="w-full"
            />
          </UFormField>
        </form>
      </template>
      <template #footer>
        <UButton
          label="Cancel"
          color="neutral"
          variant="ghost"
          @click="isAdding = false"
        />
        <UButton
          type="submit"
          form="add-ledger-event"
          label="Save Event"
        />
      </template>
    </UModal>
  </div>
</template>
