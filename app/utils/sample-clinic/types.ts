export type Species = 'dog' | 'cat'
export type Sex = 'male' | 'female'
export type ReproductiveStatus = 'intact' | 'spayed' | 'neutered' | 'unknown'

export type AppointmentType =
  | 'New Patient'
  | 'Follow-up'
  | 'Emergency'
  | 'Routine Checkup'
  | 'Consultation'
  | 'Procedure'

export type AppointmentStatus =
  | 'scheduled'
  | 'checked-in'
  | 'in-progress'
  | 'in-recovery'
  | 'awaiting-discharge'
  | 'completed'
  | 'canceled'
  | 'no-show'

export type ProcedureType =
  | 'spay'
  | 'neuter'
  | 'dental'
  | 'vaccines'
  | 'microchip'
  | 'other'

export type CommunicationChannel =
  | 'sms'
  | 'email'
  | 'phone'
  | 'internal_note'
  | 'portal'
  | 'other'

export type LedgerEventType =
  | 'quote_created'
  | 'invoice_issued'
  | 'payment_received'
  | 'adjustment'
  | 'void'

export type AlertType = 'info' | 'critical'

export type StaffRole = 'Admin' | 'Veterinarian' | 'Vet tech' | 'Front desk'

/** Who a visit is with. The app shows staff names here. */
export type Vet = 'Main Vet' | 'Relief Vet'

export interface SampleClient {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  addressLineOne: string
  addressLineTwo: string
  city: string
  stateProvince: string
  zipCode: string
  notes: string
}

export interface SamplePet {
  id: string
  clientId: string
  name: string
  species: Species
  breed: string
  color: string
  sex: Sex
  reproductiveStatus: ReproductiveStatus
  /** YYYY-MM-DD. */
  dateOfBirth: string
  weightKg: number
  notes: string
}

export interface VisitNote {
  id: string
  content: string
  petIds: string[]
  author: StaffRole
  createdAt: Date
}

export interface SampleAppointment {
  id: string
  clientId: string
  petIds: string[]
  scheduledAt: Date
  type: AppointmentType
  procedure: ProcedureType | null
  durationMinutes: number
  status: AppointmentStatus
  vet: Vet | null
  notes: VisitNote[]
}

export interface CommunicationEntry {
  id: string
  clientId: string
  channel: CommunicationChannel
  summary: string
  loggedBy: StaffRole
  occurredAt: Date
}

export interface LedgerEvent {
  id: string
  clientId: string
  type: LedgerEventType
  label: string
  amountCents: number
  createdAt: Date
  /** The event this one follows, such as the invoice a payment pays. */
  referencesId: string | null
  reason: string | null
}

export type InventoryCategory = 'medical' | 'medications' | 'fluids'

export interface InventoryItem {
  id: string
  name: string
  category: InventoryCategory
  quantity: number
  unit: string
  reorderLevel: number
  supplier: string
  lotNumber: string
  expirationDate: Date
  costCents: number
}

export interface ClinicAlert {
  id: string
  type: AlertType
  title: string
  message: string
  createdAt: Date
}

export interface SampleClinicData {
  clients: SampleClient[]
  pets: SamplePet[]
  appointments: SampleAppointment[]
  communications: CommunicationEntry[]
  ledger: LedgerEvent[]
  inventory: InventoryItem[]
  alerts: ClinicAlert[]
}
