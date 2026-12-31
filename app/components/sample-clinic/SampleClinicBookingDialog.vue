<script setup lang="ts">
import { formatDateTime, toDateTimeInput } from '~/utils/sample-clinic/format'
import {
  APPOINTMENT_TYPES,
  DURATION_OPTIONS,
  PROCEDURE_OPTIONS
} from '~/utils/sample-clinic/labels'
import type {
  AppointmentType,
  ProcedureType,
  Vet
} from '~/utils/sample-clinic/types'
import { vetClashes } from '~/utils/sample-clinic/vets'

const clinic = useSampleClinic()
const toast = useToast()

const DEFAULT_START_HOUR = 9
const DEFAULT_DURATION_MINUTES = 30

const scheduledAt = ref('')
const type = ref<AppointmentType>('Routine Checkup')
const procedure = ref<ProcedureType>()
const durationMinutes = ref(DEFAULT_DURATION_MINUTES)
const clientId = ref<string>()
const petIds = ref<string[]>([])
const vet = ref<Vet | null>(null)
const error = ref('')

const isOpen = computed({
  get: () => clinic.booking.value !== null,
  set: (open) => {
    if (!open) clinic.booking.value = null
  }
})

// A client with one pet needs no choosing.
function chooseOnlyPet() {
  const [only, ...others] = petOptions.value
  petIds.value = only && !others.length ? [only.value] : []
}

watch(clientId, chooseOnlyPet)

watch(clinic.booking, (booking) => {
  if (!booking) return
  const start = new Date(booking.day)
  start.setHours(DEFAULT_START_HOUR, 0)
  scheduledAt.value = toDateTimeInput(start)
  type.value = 'Routine Checkup'
  procedure.value = undefined
  durationMinutes.value = DEFAULT_DURATION_MINUTES
  clientId.value = booking.clientId
  vet.value = null
  chooseOnlyPet()
  error.value = ''
})

const clientOptions = computed(() =>
  clinic.data.clients.map((client) => {
    const pets = clinic.petsOf(client.id).map(({ name }) => name)
    return {
      value: client.id,
      label: `${client.firstName} ${client.lastName}`,
      description: pets.join(', ') || 'No pets yet'
    }
  })
)
const petOptions = computed(() =>
  clientId.value
    ? clinic
        .petsOf(clientId.value)
        .map(({ id, name }) => ({ value: id, label: name }))
    : []
)

const clashes = computed(() =>
  vetClashes(
    {
      vet: vet.value,
      status: 'scheduled',
      scheduledAt: new Date(scheduledAt.value),
      durationMinutes: durationMinutes.value
    },
    clinic.data.appointments
  )
)

function save() {
  if (!clientId.value || !petIds.value.length) {
    error.value = 'Choose a client and at least one pet.'
    return
  }
  const visit = clinic.addAppointment({
    clientId: clientId.value,
    petIds: petIds.value,
    scheduledAt: new Date(scheduledAt.value),
    type: type.value,
    procedure: type.value === 'Procedure' ? (procedure.value ?? null) : null,
    durationMinutes: durationMinutes.value,
    vet: vet.value
  })
  isOpen.value = false
  toast.add({
    title: 'Appointment Created',
    description: `${visit.type} for ${clinic.petNames(visit.petIds)}, ${formatDateTime(visit.scheduledAt)}.`,
    icon: 'i-lucide-circle-check',
    color: 'success'
  })
}
</script>

<template>
  <UModal
    v-model:open="isOpen"
    title="Create Appointment"
    description="Choose when, then who it's for."
    :ui="{ content: 'sm:max-w-2xl', footer: 'justify-end' }"
  >
    <template #body>
      <form
        id="book-visit"
        class="grid gap-4 sm:grid-cols-2"
        @submit.prevent="save"
      >
        <UAlert
          v-if="error"
          role="alert"
          color="error"
          variant="soft"
          icon="i-lucide-circle-alert"
          :description="error"
          class="sm:col-span-2"
        />
        <UFormField
          label="Date & Time"
          required
        >
          <UInput
            v-model="scheduledAt"
            type="datetime-local"
            required
            class="w-full"
          />
        </UFormField>
        <UFormField label="Duration">
          <USelect
            v-model="durationMinutes"
            :items="DURATION_OPTIONS"
            class="w-full"
          />
        </UFormField>
        <UFormField label="Appointment Type">
          <USelect
            v-model="type"
            :items="APPOINTMENT_TYPES"
            class="w-full"
          />
        </UFormField>
        <UFormField
          v-if="type === 'Procedure'"
          label="Procedure"
        >
          <USelect
            v-model="procedure"
            :items="PROCEDURE_OPTIONS"
            placeholder="None"
            class="w-full"
          />
        </UFormField>
        <UFormField
          label="Client"
          required
          class="sm:col-span-2"
        >
          <USelectMenu
            v-model="clientId"
            :items="clientOptions"
            value-key="value"
            :filter-fields="['label', 'description']"
            :search-input="{ placeholder: 'Search clients or pets…' }"
            placeholder="Choose a client"
            :aria-label="`Client: ${clientId ? clinic.clientName(clientId) : 'none chosen'}`"
            class="w-full"
          />
        </UFormField>
        <UCheckboxGroup
          v-if="petOptions.length"
          v-model="petIds"
          legend="Pets"
          :items="petOptions"
          class="sm:col-span-2"
        />
        <p
          v-else-if="clientId"
          class="text-sm text-muted sm:col-span-2"
        >
          This client has no pets yet. Add one on their page first.
        </p>
        <SampleClinicVisitVet
          v-if="clinic.features.visitVet"
          v-model="vet"
          :clashes="clashes"
        />
      </form>
    </template>

    <template #footer>
      <UButton
        label="Cancel"
        color="neutral"
        variant="ghost"
        @click="isOpen = false"
      />
      <UButton
        type="submit"
        form="book-visit"
        :label="clashes.length ? 'Create Anyway' : 'Create Appointment'"
      />
    </template>
  </UModal>
</template>
