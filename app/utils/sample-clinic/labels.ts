import { SAMPLE_CLINIC_FEATURES } from './features'
import type {
  AlertType,
  AppointmentStatus,
  AppointmentType,
  CommunicationChannel,
  InventoryCategory,
  LedgerEventType,
  ProcedureType,
  ReproductiveStatus,
  Sex,
  Species
} from './types'

type BadgeColor = 'error' | 'info' | 'success' | 'warning' | 'neutral'

/** Turns a value-to-label map into the items a select shows. */
const toOptions = <T extends string>(labels: Record<T, string>) =>
  (Object.entries(labels) as [T, string][]).map(([value, label]) => ({
    value,
    label
  }))

// Appointments

export const APPOINTMENT_TYPES: AppointmentType[] = [
  'New Patient',
  'Follow-up',
  'Emergency',
  'Routine Checkup',
  'Consultation',
  'Procedure'
]

const APPOINTMENT_TYPE_COLOR: Record<AppointmentType, BadgeColor> = {
  Emergency: 'error',
  'New Patient': 'success',
  Procedure: 'warning',
  'Follow-up': 'info',
  'Routine Checkup': 'info',
  Consultation: 'info'
}

export const appointmentTypeColor = (type: AppointmentType) =>
  APPOINTMENT_TYPE_COLOR[type]

// The same tints the app's calendar uses. Dark text on a light tint keeps the
// small chips readable.
const APPOINTMENT_CHIP_CLASS: Record<AppointmentType, string> = {
  Emergency: 'bg-error/15 text-error-900 dark:text-error-300',
  'New Patient': 'bg-success/15 text-success-900 dark:text-success-300',
  Procedure: 'bg-warning/20 text-warning-900 dark:text-warning-200',
  'Follow-up': 'bg-info/15 text-info-900 dark:text-info-300',
  'Routine Checkup': 'bg-info/15 text-info-900 dark:text-info-300',
  Consultation: 'bg-info/15 text-info-900 dark:text-info-300'
}

export const appointmentChipClass = (type: AppointmentType) =>
  APPOINTMENT_CHIP_CLASS[type]

export const APPOINTMENT_STATUS_LABEL: Record<AppointmentStatus, string> = {
  scheduled: 'Scheduled',
  'checked-in': 'Checked In',
  'in-progress': 'In Progress',
  'in-recovery': 'In Recovery',
  'awaiting-discharge': 'Awaiting Discharge',
  completed: 'Completed',
  canceled: 'Canceled',
  'no-show': 'No Show'
}
export const APPOINTMENT_STATUS_OPTIONS = toOptions(APPOINTMENT_STATUS_LABEL)

const APPOINTMENT_STATUS_COLOR: Record<AppointmentStatus, BadgeColor> = {
  scheduled: 'neutral',
  'checked-in': 'success',
  'in-progress': 'info',
  'in-recovery': 'info',
  'awaiting-discharge': 'warning',
  completed: 'success',
  canceled: 'error',
  'no-show': 'error'
}

export const appointmentStatusColor = (status: AppointmentStatus) =>
  APPOINTMENT_STATUS_COLOR[status]

/** Visits in these states no longer count as left to do today. */
export const FINISHED_STATUSES: ReadonlySet<AppointmentStatus> = new Set([
  'completed',
  'canceled',
  'no-show'
])

export const PROCEDURE_LABEL: Record<ProcedureType, string> = {
  spay: 'Spay',
  neuter: 'Neuter',
  dental: 'Dental',
  vaccines: 'Vaccines',
  microchip: 'Microchip',
  other: 'Other'
}
export const PROCEDURE_OPTIONS = toOptions(PROCEDURE_LABEL)

const DURATIONS_MINUTES = [15, 30, 45, 60, 90]
export const DURATION_OPTIONS = DURATIONS_MINUTES.map((value) => ({
  value,
  label: `${value} minutes`
}))

// Pets

export const SPECIES_LABEL: Record<Species, string> = { dog: 'Dog', cat: 'Cat' }
export const SPECIES_OPTIONS = toOptions(SPECIES_LABEL)
export const SPECIES_ICON: Record<Species, string> = {
  dog: 'i-lucide-dog',
  cat: 'i-lucide-cat'
}

export const SEX_LABEL: Record<Sex, string> = { male: 'Male', female: 'Female' }
export const SEX_OPTIONS = toOptions(SEX_LABEL)
export const SEX_ICON: Record<Sex, string> = {
  male: 'i-lucide-mars',
  female: 'i-lucide-venus'
}
// The app's own badge colors for a pet's sex, which stand for no status.
export const SEX_BADGE_CLASS: Record<Sex, string> = {
  male: 'bg-blue-400/20 text-blue-800 dark:text-blue-300',
  female: 'bg-pink-400/20 text-pink-800 dark:text-pink-300'
}

export const REPRODUCTIVE_STATUS_LABEL: Record<ReproductiveStatus, string> = {
  unknown: 'Unknown',
  intact: 'Intact',
  spayed: 'Spayed',
  neutered: 'Neutered'
}
export const REPRODUCTIVE_STATUS_OPTIONS = toOptions(REPRODUCTIVE_STATUS_LABEL)

// Communication log

export const CHANNEL_LABEL: Record<CommunicationChannel, string> = {
  phone: 'Phone',
  sms: 'SMS',
  email: 'Email',
  internal_note: 'Internal Note',
  portal: 'Portal',
  other: 'Other'
}
export const CHANNEL_OPTIONS = toOptions(CHANNEL_LABEL).filter(
  ({ value }) => value !== 'portal' || SAMPLE_CLINIC_FEATURES.petParentPortal
)
export const CHANNEL_ICON: Record<CommunicationChannel, string> = {
  phone: 'i-lucide-phone',
  sms: 'i-lucide-message-square',
  email: 'i-lucide-mail',
  internal_note: 'i-lucide-notebook-pen',
  portal: 'i-lucide-monitor-smartphone',
  other: 'i-lucide-message-circle'
}

// Billing

export const LEDGER_EVENT_LABEL: Record<LedgerEventType, string> = {
  quote_created: 'Quote Created',
  invoice_issued: 'Invoice Issued',
  payment_received: 'Payment Received',
  adjustment: 'Adjustment',
  void: 'Void'
}
export const LEDGER_EVENT_OPTIONS = toOptions(LEDGER_EVENT_LABEL)

// Inventory

export const INVENTORY_CATEGORY_LABEL: Record<InventoryCategory, string> = {
  medical: 'Medical Supplies',
  medications: 'Medications',
  fluids: 'Fluids & Medications'
}
// The app's own category colors, which stand for no status.
export const INVENTORY_CATEGORY_CLASS: Record<InventoryCategory, string> = {
  medical: 'bg-emerald-400/20 text-emerald-800 dark:text-emerald-300',
  medications: 'bg-purple-400/20 text-purple-800 dark:text-purple-300',
  fluids: 'bg-sky-400/20 text-sky-800 dark:text-sky-300'
}

// Clinic alerts

export const ALERT_LABEL: Record<AlertType, string> = {
  info: 'Info',
  critical: 'Critical'
}
export const ALERT_COLOR: Record<AlertType, BadgeColor> = {
  info: 'info',
  critical: 'error'
}
