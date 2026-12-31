<script setup lang="ts">
import { formatDateTime, toDateTimeInput } from '~/utils/sample-clinic/format'
import {
  APPOINTMENT_STATUS_OPTIONS,
  APPOINTMENT_TYPES,
  DURATION_OPTIONS,
  PROCEDURE_OPTIONS
} from '~/utils/sample-clinic/labels'
import type {
  AppointmentStatus,
  AppointmentType,
  ProcedureType,
  Vet
} from '~/utils/sample-clinic/types'
import { vetClashes } from '~/utils/sample-clinic/vets'

const clinic = useSampleClinic()
const { linkTo } = useSampleClinicView()
const toast = useToast()

const NOTE_ROWS = 3

// Stays on the last opened visit, so the dialog keeps its content while it
// closes.
const shownVisitId = ref<string | null>(null)
const visit = computed(() =>
  clinic.data.appointments.find(({ id }) => id === shownVisitId.value)
)

const scheduledAt = ref('')
const type = ref<AppointmentType>('Routine Checkup')
const status = ref<AppointmentStatus>('scheduled')
const procedure = ref<ProcedureType>()
const durationMinutes = ref(0)
const vet = ref<Vet | null>(null)

const isAddingNote = ref(false)
const noteText = ref('')
const notePetIds = ref<string[]>([])

const isOpen = computed({
  get: () => clinic.openVisitId.value !== null,
  set: (open) => {
    if (!open) clinic.openVisitId.value = null
  }
})

watch(clinic.openVisitId, (openedId) => {
  if (!openedId) return
  shownVisitId.value = openedId
  if (!visit.value) return
  scheduledAt.value = toDateTimeInput(visit.value.scheduledAt)
  type.value = visit.value.type
  status.value = visit.value.status
  procedure.value = visit.value.procedure ?? undefined
  durationMinutes.value = visit.value.durationMinutes
  vet.value = visit.value.vet
  isAddingNote.value = false
})

const clashes = computed(() =>
  vetClashes(
    {
      id: visit.value?.id,
      vet: vet.value,
      status: status.value,
      scheduledAt: new Date(scheduledAt.value),
      durationMinutes: durationMinutes.value
    },
    clinic.data.appointments
  )
)

// Some sample visits have a length the booking list doesn't offer.
const durationOptions = computed(() =>
  DURATION_OPTIONS.some(({ value }) => value === durationMinutes.value)
    ? DURATION_OPTIONS
    : [
        {
          value: durationMinutes.value,
          label: `${durationMinutes.value} minutes`
        },
        ...DURATION_OPTIONS
      ]
)

// Adding or deleting a note removes the button that had focus, so focus goes to
// the notes' heading.
const notesHeading = useTemplateRef<HTMLElement>('notesHeading')

const petOptions = computed(() =>
  (visit.value?.petIds ?? []).map((id) => ({
    value: id,
    label: clinic.petNames([id])
  }))
)

function startNote() {
  noteText.value = ''
  notePetIds.value = [...(visit.value?.petIds ?? [])]
  isAddingNote.value = true
}

function closeNote() {
  isAddingNote.value = false
  notesHeading.value?.focus()
}

function saveNote() {
  const content = noteText.value.trim()
  if (!visit.value || !content) return
  clinic.addVisitNote(visit.value.id, { content, petIds: notePetIds.value })
  closeNote()
}

function removeNote(noteId: string) {
  if (!visit.value) return
  clinic.removeVisitNote(visit.value.id, noteId)
  notesHeading.value?.focus()
}

function save() {
  if (!visit.value) return
  clinic.updateAppointment(visit.value.id, {
    scheduledAt: new Date(scheduledAt.value),
    type: type.value,
    status: status.value,
    procedure: procedure.value ?? null,
    durationMinutes: durationMinutes.value,
    vet: vet.value
  })
  isOpen.value = false
  toast.add({
    title: 'Appointment updated',
    icon: 'i-lucide-circle-check',
    color: 'success'
  })
}
</script>

<template>
  <UModal
    v-model:open="isOpen"
    :title="visit ? `Appointment for ${clinic.petNames(visit.petIds)}` : 'Appointment'"
    :description="visit ? `${clinic.clientName(visit.clientId)}, ${formatDateTime(visit.scheduledAt)}` : ''"
    :ui="{ content: 'sm:max-w-2xl', footer: 'flex-wrap justify-end' }"
  >
    <template #body>
      <form
        id="edit-visit"
        class="grid gap-4 sm:grid-cols-2"
        @submit.prevent="save"
      >
        <UFormField label="Status">
          <USelect
            v-model="status"
            :items="APPOINTMENT_STATUS_OPTIONS"
            class="w-full"
          />
        </UFormField>
        <UFormField label="Type">
          <USelect
            v-model="type"
            :items="APPOINTMENT_TYPES"
            class="w-full"
          />
        </UFormField>
        <UFormField label="Date & Time">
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
            :items="durationOptions"
            class="w-full"
          />
        </UFormField>
        <UFormField label="Procedure">
          <USelect
            v-model="procedure"
            :items="PROCEDURE_OPTIONS"
            placeholder="None"
            class="w-full"
          />
        </UFormField>
        <SampleClinicVisitVet
          v-if="clinic.features.visitVet"
          v-model="vet"
          :clashes="clashes"
        />
      </form>

      <section
        v-if="visit && clinic.features.visitNotes"
        aria-labelledby="sample-visit-notes"
        class="mt-6 flex flex-col gap-3"
      >
        <div class="flex items-center justify-between border-b border-default pb-2">
          <h3
            id="sample-visit-notes"
            ref="notesHeading"
            tabindex="-1"
            class="rounded text-sm font-semibold text-highlighted focus-ring"
          >
            Notes
          </h3>
          <UButton
            v-if="!isAddingNote"
            label="Add Note"
            icon="i-lucide-plus"
            variant="soft"
            size="sm"
            @click="startNote"
          />
        </div>

        <form
          v-if="isAddingNote"
          class="flex flex-col gap-3 rounded-lg border border-primary bg-selected p-3"
          @submit.prevent="saveNote"
        >
          <UTextarea
            v-model="noteText"
            :rows="NOTE_ROWS"
            aria-label="Note"
            placeholder="Enter note text…"
            required
            autofocus
            class="w-full"
          />
          <UCheckboxGroup
            v-model="notePetIds"
            legend="About"
            orientation="horizontal"
            :items="petOptions"
          />
          <div class="flex justify-end gap-2">
            <UButton
              label="Discard"
              color="neutral"
              variant="ghost"
              size="sm"
              @click="closeNote"
            />
            <UButton
              type="submit"
              label="Save Note"
              size="sm"
            />
          </div>
        </form>

        <p
          v-if="!visit.notes.length && !isAddingNote"
          class="text-sm text-muted"
        >
          No notes yet.
        </p>
        <article
          v-for="note in visit.notes"
          :key="note.id"
          class="flex flex-col gap-2 rounded-lg border border-default p-3"
        >
          <p class="text-sm leading-relaxed break-words whitespace-pre-wrap text-default">
            {{ note.content }}
          </p>
          <div class="flex flex-wrap gap-1">
            <UBadge
              v-for="petId in note.petIds"
              :key="petId"
              :label="clinic.petNames([petId])"
              color="neutral"
              variant="soft"
              size="sm"
            />
          </div>
          <div class="flex items-center justify-between gap-2">
            <p class="text-xs text-muted">
              Added by {{ note.author }}, {{ formatDateTime(note.createdAt) }}
            </p>
            <UButton
              icon="i-lucide-trash-2"
              color="error"
              variant="ghost"
              size="xs"
              :aria-label="`Delete note by ${note.author}, ${formatDateTime(note.createdAt)}`"
              @click="removeNote(note.id)"
            />
          </div>
        </article>
      </section>
    </template>

    <template #footer>
      <UButton
        v-if="visit"
        label="Open Account"
        variant="link"
        class="me-auto"
        :to="linkTo('patients', { client: visit.clientId })"
        @click="isOpen = false"
      />
      <UButton
        label="Close"
        color="neutral"
        variant="ghost"
        @click="isOpen = false"
      />
      <UButton
        type="submit"
        form="edit-visit"
        :label="clashes.length ? 'Save Anyway' : 'Save Changes'"
      />
    </template>
  </UModal>
</template>
