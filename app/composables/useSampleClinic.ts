import type { InjectionKey } from 'vue'
import { SAMPLE_CLINIC_FEATURES } from '~/utils/sample-clinic/features'
import { addDays, startOfDay } from '~/utils/sample-clinic/format'
import { inventoryIssue } from '~/utils/sample-clinic/inventory'
import { FINISHED_STATUSES } from '~/utils/sample-clinic/labels'
import { buildSampleClinic } from '~/utils/sample-clinic/seed'
import type {
  CommunicationEntry,
  LedgerEvent,
  SampleAppointment,
  SampleClient,
  SamplePet,
  StaffRole,
  VisitNote
} from '~/utils/sample-clinic/types'

/** The visitor plays the clinic's admin, who can do everything in the app. */
const VISITOR_ROLE: StaffRole = 'Admin'

/**
 * The sample clinic behind /demo. It lives only in this page's memory: nothing
 * is sent to a server or saved in the browser, so each visitor has their own
 * copy and closing or reloading the tab clears it.
 */
function createSampleClinic() {
  const data = reactive(buildSampleClinic())
  let nextId = 1

  const createId = (kind: string) => `${kind}-${nextId++}`

  const byTime = (a: SampleAppointment, b: SampleAppointment) =>
    a.scheduledAt.getTime() - b.scheduledAt.getTime()

  const appointments = computed(() => [...data.appointments].sort(byTime))

  /** Visits from `from` days after today up to, not including, `to`. */
  const appointmentsBetween = (from: number, to: number) => {
    const today = startOfDay(new Date())
    const start = addDays(today, from)
    const end = addDays(today, to)
    return appointments.value.filter(
      ({ scheduledAt }) => scheduledAt >= start && scheduledAt < end
    )
  }

  const todayAppointments = computed(() => appointmentsBetween(0, 1))
  const remainingToday = computed(
    () =>
      todayAppointments.value.filter(
        ({ status }) => !FINISHED_STATUSES.has(status)
      ).length
  )
  const inventoryIssueCount = computed(
    () => data.inventory.filter((item) => inventoryIssue(item)).length
  )

  const clientById = (id: string) => data.clients.find((c) => c.id === id)
  const petById = (id: string) => data.pets.find((p) => p.id === id)
  const petsOf = (clientId: string) =>
    data.pets.filter((pet) => pet.clientId === clientId)
  const clientName = (id: string) => {
    const client = clientById(id)
    return client ? `${client.firstName} ${client.lastName}` : ''
  }
  const petNames = (petIds: string[]) =>
    petIds.map((id) => petById(id)?.name ?? '').join(', ')

  function addClient(client: Omit<SampleClient, 'id'>) {
    const created = { ...client, id: createId('client') }
    data.clients.push(created)
    return created
  }

  function addPet(pet: Omit<SamplePet, 'id'>) {
    const created = { ...pet, id: createId('pet') }
    data.pets.push(created)
    return created
  }

  function updateClient(client: SampleClient) {
    const saved = clientById(client.id)
    if (saved) Object.assign(saved, client)
  }

  function updatePet(pet: SamplePet) {
    const saved = petById(pet.id)
    if (saved) Object.assign(saved, pet)
  }

  function addAppointment(
    appointment: Omit<SampleAppointment, 'id' | 'status' | 'notes'>
  ) {
    const created: SampleAppointment = {
      ...appointment,
      id: createId('visit'),
      status: 'scheduled',
      notes: []
    }
    data.appointments.push(created)
    return created
  }

  function updateAppointment(
    id: string,
    changes: Partial<Omit<SampleAppointment, 'id'>>
  ) {
    const saved = data.appointments.find((visit) => visit.id === id)
    if (saved) Object.assign(saved, changes)
  }

  function addVisitNote(
    appointmentId: string,
    note: Pick<VisitNote, 'content' | 'petIds'>
  ) {
    data.appointments
      .find(({ id }) => id === appointmentId)
      ?.notes.push({
        ...note,
        id: createId('note'),
        author: VISITOR_ROLE,
        createdAt: new Date()
      })
  }

  function removeVisitNote(appointmentId: string, noteId: string) {
    const visit = data.appointments.find(({ id }) => id === appointmentId)
    if (visit) visit.notes = visit.notes.filter(({ id }) => id !== noteId)
  }

  function logCommunication(
    entry: Omit<CommunicationEntry, 'id' | 'loggedBy'>
  ) {
    data.communications.push({
      ...entry,
      id: createId('communication'),
      loggedBy: VISITOR_ROLE
    })
  }

  function addLedgerEvent(event: Omit<LedgerEvent, 'id' | 'createdAt'>) {
    data.ledger.push({
      ...event,
      id: createId('ledger'),
      createdAt: new Date()
    })
  }

  function startOver() {
    Object.assign(data, buildSampleClinic())
  }

  // The visit and booking dialogs open from several screens, so the shell
  // renders each once and any screen asks for it here.

  const openVisitId = ref<string | null>(null)
  const booking = ref<{ day: Date; clientId?: string } | null>(null)

  const openVisit = (id: string) => {
    openVisitId.value = id
  }
  const bookVisit = (day = new Date(), clientId?: string) => {
    booking.value = { day, clientId }
  }

  return {
    data,
    features: SAMPLE_CLINIC_FEATURES,
    appointments,
    appointmentsBetween,
    todayAppointments,
    remainingToday,
    inventoryIssueCount,
    clientById,
    petById,
    petsOf,
    clientName,
    petNames,
    addClient,
    addPet,
    updateClient,
    updatePet,
    addAppointment,
    updateAppointment,
    addVisitNote,
    removeVisitNote,
    logCommunication,
    addLedgerEvent,
    startOver,
    openVisitId,
    booking,
    openVisit,
    bookVisit
  }
}

const SAMPLE_CLINIC_KEY: InjectionKey<ReturnType<typeof createSampleClinic>> =
  Symbol('sample-clinic')

/** Opens a fresh sample clinic for the components below this one. */
export function provideSampleClinic() {
  const clinic = createSampleClinic()
  provide(SAMPLE_CLINIC_KEY, clinic)
  return clinic
}

export function useSampleClinic() {
  const clinic = inject(SAMPLE_CLINIC_KEY)
  if (!clinic) throw new Error('useSampleClinic needs provideSampleClinic')
  return clinic
}
