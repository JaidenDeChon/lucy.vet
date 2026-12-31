import { MANUAL_PAYMENT_LABEL } from '../demo'
import { SAMPLE_CLINIC_FEATURES } from './features'
import { addDays, startOfDay } from './format'
import { SAMPLE_CLIENTS, SAMPLE_PETS } from './people'
import type {
  AppointmentStatus,
  AppointmentType,
  ClinicAlert,
  CommunicationChannel,
  CommunicationEntry,
  InventoryCategory,
  InventoryItem,
  LedgerEvent,
  LedgerEventType,
  ProcedureType,
  SampleAppointment,
  SampleClinicData,
  StaffRole,
  VisitNote
} from './types'

/**
 * The sample clinic's visits, log, ledger and stock. Dates count from the day
 * the visitor opens the demo, so there is always a visit today.
 */

// Each row reads left to right as it would in a list, to keep the data short.

type NoteRow = [content: string, author: StaffRole, petIds: string[]]

type VisitRow = [
  id: string,
  clientId: string,
  petIds: string[],
  /** Days from today. */
  day: number,
  time: `${number}:${number}`,
  type: AppointmentType,
  minutes: number,
  status: AppointmentStatus,
  procedure?: ProcedureType | null,
  notes?: NoteRow[]
]

const VISITS: VisitRow[] = [
  [
    'visit-alyx-kleiner',
    'client-main-smith',
    ['patient-main-luna', 'patient-main-gordon'],
    -12,
    '9:00',
    'Routine Checkup',
    30,
    'completed',
    null,
    [
      [
        'Annual exam for both. Alyx is a healthy weight and took treats throughout. Kleiner has mild tartar on the upper molars, so recheck at the next visit.',
        'Veterinarian',
        ['patient-main-luna', 'patient-main-gordon']
      ]
    ]
  ],
  [
    'visit-mama',
    'client-main-rivera',
    ['patient-main-mochi'],
    -8,
    '11:15',
    'Follow-up',
    20,
    'completed',
    null,
    [
      [
        'Ear recheck. Redness is gone and Mama is no longer scratching. No more drops needed.',
        'Veterinarian',
        ['patient-main-mochi']
      ],
      [
        'Quiet room and a towel wrap worked well. Do the same next time.',
        'Vet tech',
        ['patient-main-mochi']
      ]
    ]
  ],
  [
    'visit-chunk',
    'client-main-walsh',
    ['patient-main-chunk'],
    -5,
    '15:00',
    'Consultation',
    30,
    'completed'
  ],
  [
    'visit-elvis',
    'client-main-taylor',
    ['patient-main-dan'],
    -3,
    '10:00',
    'Routine Checkup',
    30,
    'no-show'
  ],
  [
    'visit-forrest',
    'client-main-curran',
    ['patient-main-jenny'],
    0,
    '9:00',
    'New Patient',
    40,
    'scheduled'
  ],
  [
    'visit-dog',
    'client-main-vance',
    ['patient-main-sokka'],
    0,
    '10:15',
    'Follow-up',
    30,
    'checked-in'
  ],
  [
    'visit-data',
    'client-main-cohen',
    ['patient-main-data'],
    0,
    '13:30',
    'Procedure',
    30,
    'scheduled',
    'vaccines'
  ],
  [
    'visit-katara',
    'client-main-chen',
    ['patient-main-katara'],
    0,
    '16:00',
    'Routine Checkup',
    30,
    'scheduled'
  ],
  [
    'visit-sloth',
    'client-main-walsh',
    ['patient-main-mikey'],
    1,
    '10:30',
    'Procedure',
    25,
    'scheduled',
    'microchip'
  ],
  [
    'visit-zuko',
    'client-main-vance',
    ['patient-main-zuko'],
    1,
    '14:00',
    'Routine Checkup',
    30,
    'scheduled'
  ],
  [
    'visit-gordon',
    'client-main-calhoun',
    ['patient-main-barney'],
    3,
    '14:00',
    'Consultation',
    60,
    'scheduled',
    null,
    [
      [
        'Barney asked for slow introductions. Book extra time and skip the lobby.',
        'Front desk',
        ['patient-main-barney']
      ]
    ]
  ],
  [
    'visit-iroh',
    'client-main-beifong',
    ['patient-main-iroh'],
    5,
    '9:30',
    'Routine Checkup',
    45,
    'scheduled'
  ],
  [
    'visit-aang',
    'client-main-chen',
    ['patient-main-archie'],
    8,
    '13:30',
    'Consultation',
    45,
    'scheduled'
  ],
  [
    'visit-dog-dental',
    'client-main-vance',
    ['patient-main-sokka'],
    9,
    '12:15',
    'Procedure',
    90,
    'scheduled',
    'dental'
  ],
  [
    'visit-ozai',
    'client-main-beifong',
    ['patient-main-toph'],
    14,
    '15:45',
    'Procedure',
    35,
    'scheduled',
    'vaccines'
  ]
]

type CommunicationRow = [
  clientId: string,
  channel: CommunicationChannel,
  summary: string,
  loggedBy: StaffRole,
  daysAgo: number
]

// People write these entries. Lucy sends no reminders in version one, so none
// may read as if it did.
const COMMUNICATIONS: CommunicationRow[] = [
  [
    'client-main-smith',
    'sms',
    'Client texted to ask for an annual exam date.',
    'Front desk',
    26
  ],
  [
    'client-main-smith',
    'phone',
    'Called to confirm fasting instructions before lab visit.',
    'Veterinarian',
    10
  ],
  [
    'client-main-smith',
    'email',
    'Sent post-visit care checklist email.',
    'Vet tech',
    2
  ],
  [
    'client-main-rivera',
    'email',
    'Client emailed to ask what is left to pay on the last invoice.',
    'Front desk',
    14
  ],
  [
    'client-main-rivera',
    'phone',
    'Spoke with client about scheduling next vaccine visit.',
    'Admin',
    10
  ],
  [
    'client-main-rivera',
    'internal_note',
    'Client prefers callbacks before noon.',
    'Front desk',
    3
  ],
  [
    'client-main-chen',
    'sms',
    'Client texted to ask about a wellness exam for Aang.',
    'Front desk',
    30
  ],
  [
    'client-main-chen',
    'portal',
    'Client checked their contact details in the portal.',
    'Vet tech',
    27
  ],
  [
    'client-main-curran',
    'email',
    'Sent the intake packet by email.',
    'Front desk',
    20
  ],
  [
    'client-main-curran',
    'phone',
    'Confirmed drop-off window by phone.',
    'Veterinarian',
    4
  ],
  [
    'client-main-walsh',
    'sms',
    'Client texted to ask when the kitten booster is due.',
    'Front desk',
    18
  ],
  [
    'client-main-walsh',
    'internal_note',
    'Front desk noted curbside preference during peak hours.',
    'Front desk',
    5
  ],
  [
    'client-main-calhoun',
    'email',
    'Emailed about the open dental cleaning invoice.',
    'Admin',
    22
  ],
  [
    'client-main-calhoun',
    'phone',
    'Reached client and confirmed plan for next preventive visit.',
    'Admin',
    8
  ],
  [
    'client-main-vance',
    'portal',
    'Client submitted portal question about medication timing.',
    'Vet tech',
    12
  ],
  [
    'client-main-vance',
    'sms',
    'Answered a question about medication timing by text.',
    'Front desk',
    11
  ],
  [
    'client-main-taylor',
    'email',
    "Emailed the clinic's payment policy.",
    'Admin',
    16
  ],
  [
    'client-main-taylor',
    'internal_note',
    'Do not book non-urgent services without admin approval.',
    'Front desk',
    6
  ],
  [
    'client-main-cohen',
    'sms',
    'Client texted to ask about preventive care for Data.',
    'Front desk',
    15
  ],
  [
    'client-main-beifong',
    'phone',
    'Confirmed alternate entrance use for next visit.',
    'Veterinarian',
    9
  ]
]

type LedgerRowSeed = [
  id: string,
  clientId: string,
  type: LedgerEventType,
  label: string,
  amountCents: number,
  daysAgo: number,
  referencesId?: string,
  reason?: string
]

const LEDGER: LedgerRowSeed[] = [
  [
    'quote-calhoun',
    'client-main-calhoun',
    'quote_created',
    'Dental Cleaning',
    12000,
    40
  ],
  [
    'invoice-calhoun',
    'client-main-calhoun',
    'invoice_issued',
    'Dental Cleaning',
    12000,
    39,
    'quote-calhoun'
  ],
  [
    'quote-taylor',
    'client-main-taylor',
    'quote_created',
    'Behavior Consult',
    5000,
    30
  ],
  [
    'invoice-taylor',
    'client-main-taylor',
    'invoice_issued',
    'Behavior Consult',
    5000,
    29,
    'quote-taylor'
  ],
  [
    'void-taylor',
    'client-main-taylor',
    'void',
    'Voided Invoice',
    5000,
    28,
    'invoice-taylor',
    'Invoice voided because the consult was canceled'
  ],
  [
    'quote-rivera',
    'client-main-rivera',
    'quote_created',
    'Urgent Care Exam',
    8900,
    18
  ],
  [
    'invoice-rivera',
    'client-main-rivera',
    'invoice_issued',
    'Urgent Care Exam',
    8900,
    17,
    'quote-rivera'
  ],
  [
    'payment-rivera',
    'client-main-rivera',
    'payment_received',
    MANUAL_PAYMENT_LABEL,
    4500,
    16,
    'invoice-rivera'
  ],
  [
    'quote-chen',
    'client-main-chen',
    'quote_created',
    'Consultation Visit',
    5400,
    15
  ],
  [
    'invoice-chen',
    'client-main-chen',
    'invoice_issued',
    'Consultation Visit',
    5400,
    14,
    'quote-chen'
  ],
  [
    'payment-chen',
    'client-main-chen',
    'payment_received',
    MANUAL_PAYMENT_LABEL,
    5400,
    13,
    'invoice-chen'
  ],
  [
    'quote-curran',
    'client-main-curran',
    'quote_created',
    'New Patient Intake',
    7200,
    12
  ],
  [
    'quote-walsh',
    'client-main-walsh',
    'quote_created',
    'Microchip Procedure',
    4600,
    9
  ],
  [
    'invoice-walsh',
    'client-main-walsh',
    'invoice_issued',
    'Microchip Procedure',
    4600,
    8,
    'quote-walsh'
  ],
  [
    'payment-walsh',
    'client-main-walsh',
    'payment_received',
    MANUAL_PAYMENT_LABEL,
    4600,
    7,
    'invoice-walsh'
  ],
  [
    'quote-smith',
    'client-main-smith',
    'quote_created',
    'Annual Wellness Exam',
    6500,
    36
  ],
  [
    'invoice-smith',
    'client-main-smith',
    'invoice_issued',
    'Annual Wellness Exam',
    6500,
    35,
    'quote-smith'
  ],
  [
    'payment-smith',
    'client-main-smith',
    'payment_received',
    MANUAL_PAYMENT_LABEL,
    3000,
    12,
    'invoice-smith'
  ],
  [
    'adjustment-smith',
    'client-main-smith',
    'adjustment',
    'Courtesy adjustment',
    -500,
    12,
    'invoice-smith',
    'Courtesy billing adjustment'
  ]
]

type InventoryRow = [
  name: string,
  category: InventoryCategory,
  quantity: number,
  unit: string,
  reorderLevel: number,
  supplier: string,
  lotNumber: string,
  /** Days from today. Negative means it has already expired. */
  expiresIn: number,
  costCents: number
]

const INVENTORY: InventoryRow[] = [
  [
    'Exam Gloves (Nitrile)',
    'medical',
    240,
    'boxes',
    80,
    'Cascade Vet Supply',
    'EG-26-0412',
    610,
    625
  ],
  [
    'Rabies Vaccine (1 yr)',
    'medications',
    8,
    'doses',
    25,
    'Bluegrass Biologics',
    'RV-8841',
    210,
    1480
  ],
  [
    'Dextrose 5% IV Bags',
    'fluids',
    46,
    'bags',
    15,
    'Harbor Pharma',
    'DX5-3308',
    14,
    410
  ],
  [
    'Heartworm Chewables',
    'medications',
    35,
    'boxes',
    10,
    'Everline Labs',
    'HW-1097',
    -14,
    2160
  ],
  [
    'IV Catheters 20G',
    'medical',
    0,
    'units',
    50,
    'Alpine Medical',
    'IVC-20-274',
    790,
    115
  ],
  [
    'Gauze Rolls (4 in)',
    'medical',
    180,
    'rolls',
    60,
    'Kettle Creek Supply',
    'GZ-4552',
    1030,
    55
  ],
  [
    'Syringes 3 mL (Luer)',
    'medical',
    320,
    'units',
    120,
    'PurePak Sterile',
    'SY3-1186',
    850,
    18
  ]
]

type AlertRow = [
  type: ClinicAlert['type'],
  title: string,
  message: string,
  daysAgo: number
]

const ALERTS: AlertRow[] = [
  [
    'info',
    'Power Outage Drill Completed',
    'Thanks for completing the backup power checklist. Remember to log generator run-times in the facilities binder.',
    1
  ],
  [
    'critical',
    'Updated Controlled Substance Log',
    'Use the digital log starting next week. Paper binder entries remain valid through end of month.',
    3
  ],
  [
    'info',
    'New PPE Protocols in Effect',
    'Updated PPE requirements are active immediately. Review the staff handbook for details.',
    7
  ]
]

/** Visits with the relief vet. The main vet has the rest. */
const RELIEF_VET_VISITS = new Set([
  'visit-mama',
  'visit-elvis',
  'visit-zuko',
  'visit-iroh'
])

/** When in the day each kind of billing entry was made. */
const LEDGER_TIME: Record<LedgerEventType, string> = {
  quote_created: '9:30',
  invoice_issued: '11:40',
  payment_received: '14:30',
  adjustment: '16:45',
  void: '16:45'
}

/** Working-hours times for the log, used in turn. */
const LOG_TIMES = ['9:20', '11:05', '13:40', '15:25']

function at(today: Date, day: number, time: string): Date {
  const [hours = 0, minutes = 0] = time.split(':').map(Number)
  const date = addDays(today, day)
  date.setHours(hours, minutes)
  return date
}

function buildVisit(row: VisitRow, now: Date): SampleAppointment {
  const [id, clientId, petIds, day, time, type, minutes, status] = row
  const [, , , , , , , , procedure = null, notes = []] = row
  const scheduledAt = at(startOfDay(now), day, time)
  // Notes are from the visit itself, or from now if it hasn't begun.
  const writtenAt = scheduledAt < now ? scheduledAt : now

  return {
    id,
    clientId,
    petIds: [...petIds],
    scheduledAt,
    type,
    procedure,
    durationMinutes: minutes,
    status,
    vet: RELIEF_VET_VISITS.has(id) ? 'Relief Vet' : 'Main Vet',
    notes: notes.map(
      ([content, author, notePetIds], index): VisitNote => ({
        id: `${id}-note-${index}`,
        content,
        author,
        petIds: [...notePetIds],
        createdAt: writtenAt
      })
    )
  }
}

/** A fresh, private copy of the sample clinic. */
export function buildSampleClinic(now = new Date()): SampleClinicData {
  const today = startOfDay(now)

  return {
    clients: SAMPLE_CLIENTS.map((client) => ({ ...client })),
    pets: SAMPLE_PETS.map((pet) => ({ ...pet })),
    appointments: VISITS.map((row) => buildVisit(row, now)),
    communications: COMMUNICATIONS.filter(
      ([, channel]) =>
        channel !== 'portal' || SAMPLE_CLINIC_FEATURES.petParentPortal
    ).map(
      (
        [clientId, channel, summary, loggedBy, daysAgo],
        index
      ): CommunicationEntry => ({
        id: `communication-${index}`,
        clientId,
        channel,
        summary,
        loggedBy,
        occurredAt: at(
          today,
          -daysAgo,
          LOG_TIMES[index % LOG_TIMES.length] ?? ''
        )
      })
    ),
    ledger: LEDGER.map(
      ([
        id,
        clientId,
        type,
        label,
        amountCents,
        daysAgo,
        referencesId = null,
        reason = null
      ]): LedgerEvent => ({
        id,
        clientId,
        type,
        label,
        amountCents,
        createdAt: at(today, -daysAgo, LEDGER_TIME[type]),
        referencesId,
        reason
      })
    ),
    inventory: INVENTORY.map(
      ([
        name,
        category,
        quantity,
        unit,
        reorderLevel,
        supplier,
        lotNumber,
        expiresIn,
        costCents
      ]): InventoryItem => ({
        id: lotNumber,
        name,
        category,
        quantity,
        unit,
        reorderLevel,
        supplier,
        lotNumber,
        expirationDate: addDays(today, expiresIn),
        costCents
      })
    ),
    alerts: ALERTS.map(
      ([type, title, message, daysAgo], index): ClinicAlert => ({
        id: `alert-${index}`,
        type,
        title,
        message,
        createdAt: addDays(now, -daysAgo)
      })
    )
  }
}
