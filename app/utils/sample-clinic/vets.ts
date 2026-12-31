import { formatDateTime, formatTime } from './format'
import type { AppointmentStatus, SampleAppointment, Vet } from './types'

/** Select value for a visit without a vet. Selects can't hold an empty value. */
export const NO_VET = 'none'

export const VET_OPTIONS: { label: string; value: Vet | typeof NO_VET }[] = [
  { label: 'No vet assigned', value: NO_VET },
  { label: 'Main Vet', value: 'Main Vet' },
  { label: 'Relief Vet', value: 'Relief Vet' }
]

const STATUSES_THAT_FREE_THE_VET: ReadonlySet<AppointmentStatus> = new Set([
  'canceled',
  'no-show'
])

const MS_PER_MINUTE = 60 * 1000

type VisitTime = Pick<SampleAppointment, 'scheduledAt' | 'durationMinutes'>

const startOf = ({ scheduledAt }: VisitTime) => scheduledAt.getTime()
const endOf = (visit: VisitTime) =>
  startOf(visit) + visit.durationMinutes * MS_PER_MINUTE

/** The vet's other visits at the same time. Touching end to start is fine. */
export function vetClashes(
  visit: VisitTime &
    Pick<SampleAppointment, 'vet' | 'status'> & { id?: string },
  others: readonly SampleAppointment[]
): SampleAppointment[] {
  if (!visit.vet || STATUSES_THAT_FREE_THE_VET.has(visit.status)) return []
  return others.filter(
    (other) =>
      other.id !== visit.id &&
      other.vet === visit.vet &&
      !STATUSES_THAT_FREE_THE_VET.has(other.status) &&
      startOf(other) < endOf(visit) &&
      startOf(visit) < endOf(other)
  )
}

/** "Dec 30, 2026, 9:00 AM to 9:30 AM, Routine Checkup" */
export const describeVetClash = (visit: SampleAppointment) =>
  `${formatDateTime(visit.scheduledAt)} to ${formatTime(new Date(endOf(visit)))}, ${visit.type}`
