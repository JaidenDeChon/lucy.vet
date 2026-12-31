import { describe, expect, test } from 'bun:test'
import { Glob } from 'bun'
import {
  addDays,
  formatPetAge,
  startOfDay
} from '../app/utils/sample-clinic/format'
import { inventoryIssue } from '../app/utils/sample-clinic/inventory'
import {
  groupLedger,
  ledgerBalance,
  openInvoiceBalances
} from '../app/utils/sample-clinic/ledger'
import { petFormSchema } from '../app/utils/sample-clinic/pet-form'
import { buildSampleClinic } from '../app/utils/sample-clinic/seed'
import type { InventoryItem } from '../app/utils/sample-clinic/types'
import { vetClashes } from '../app/utils/sample-clinic/vets'

const NOW = new Date(2027, 1, 28, 8, 15)

/** Anything that could send or keep what a visitor types. */
const LEAVES_THE_PAGE =
  /\$fetch|\bfetch\(|useFetch|useAsyncData|XMLHttpRequest|sendBeacon|WebSocket|EventSource|localStorage|sessionStorage|indexedDB|useStorage|useCookie|document\.cookie/

const DEMO_SOURCES = [
  'app/pages/demo.vue',
  'app/components/sample-clinic/**/*.vue',
  'app/composables/useSampleClinic*.ts',
  'app/utils/sample-clinic/**/*.ts'
]

describe('privacy', () => {
  test('the demo has no code that sends or stores anything', async () => {
    const files = DEMO_SOURCES.flatMap((pattern) => [
      ...new Glob(pattern).scanSync('.')
    ])
    expect(files.length).toBeGreaterThan(DEMO_SOURCES.length)

    for (const file of files) {
      const source = await Bun.file(file).text()
      expect(source.match(LEAVES_THE_PAGE)?.[0], file).toBeUndefined()
    }
  })

  test('no sample contact detail can reach a real person', () => {
    for (const client of buildSampleClinic(NOW).clients) {
      expect(client.email).toEndWith('@example.com')
      expect(client.phone).toStartWith('555-')
    }
  })
})

describe('the sample clinic', () => {
  test('mentions no reminders or account suspension', () => {
    const { clients, communications, ledger } = buildSampleClinic(NOW)
    const words = [
      ...clients.map(({ notes }) => notes),
      ...communications.map(({ summary }) => summary),
      ...ledger.map(({ reason }) => reason)
    ].join(' ')
    expect(words).not.toMatch(/remind|suspen|reactivat/i)
  })

  test('each copy is its own', () => {
    const first = buildSampleClinic(NOW)
    first.clients.pop()
    for (const pet of first.pets) pet.name = 'Changed'

    const second = buildSampleClinic(NOW)
    expect(second.clients).toHaveLength(first.clients.length + 1)
    expect(second.pets.map(({ name }) => name)).not.toContain('Changed')
  })

  test('there is always a visit today', () => {
    const today = startOfDay(NOW)
    const visits = buildSampleClinic(NOW).appointments.filter(
      ({ scheduledAt }) =>
        scheduledAt >= today && scheduledAt < addDays(today, 1)
    )
    expect(visits).not.toBeEmpty()
  })

  test('nothing is recorded in the future', () => {
    const clinic = buildSampleClinic(NOW)
    const recorded = [
      ...clinic.ledger.map(({ createdAt }) => createdAt),
      ...clinic.communications.map(({ occurredAt }) => occurredAt),
      ...clinic.appointments.flatMap(({ notes }) =>
        notes.map(({ createdAt }) => createdAt)
      )
    ]
    for (const date of recorded) {
      expect(date.getTime()).toBeLessThanOrEqual(NOW.getTime())
    }
  })

  test('every record points at one that exists', () => {
    const { appointments, clients, communications, ledger, pets } =
      buildSampleClinic(NOW)
    const clientIds = new Set(clients.map(({ id }) => id))
    const owners = new Map(pets.map(({ id, clientId }) => [id, clientId]))

    for (const { clientId } of [
      ...pets,
      ...communications,
      ...ledger,
      ...appointments
    ]) {
      expect(clientIds).toContain(clientId)
    }
    for (const { clientId, petIds } of appointments) {
      for (const petId of petIds) expect(owners.get(petId)).toBe(clientId)
    }
  })
})

describe('the ledger', () => {
  const { ledger } = buildSampleClinic(NOW)

  test('the balance is what the open invoices add up to', () => {
    const open = [...openInvoiceBalances(ledger).values()]
    expect(ledgerBalance(ledger)).toBe(open.reduce((a, b) => a + b, 0))
  })

  test('every event shows once, and the last balance is the total', () => {
    const rows = groupLedger(ledger).flatMap((group) => group.rows)
    expect(rows).toHaveLength(ledger.length)

    const latest = rows.toSorted(
      (a, b) => b.event.createdAt.getTime() - a.event.createdAt.getTime()
    )[0]
    expect(latest?.balanceCents).toBe(ledgerBalance(ledger))
  })
})

describe('inventory', () => {
  const item = (daysLeft: number, quantity: number): InventoryItem => ({
    id: 'item',
    name: 'Item',
    category: 'medical',
    quantity,
    unit: 'units',
    reorderLevel: 10,
    supplier: '',
    lotNumber: '',
    expirationDate: addDays(startOfDay(NOW), daysLeft),
    costCents: 100
  })

  test.each([
    ['expired beats out of stock', -1, 0, 'expired'],
    ['out of stock beats expiring', 5, 0, 'out'],
    ['expiring beats low', 5, 1, 'expiring'],
    ['30 days left is expiring', 30, 50, 'expiring'],
    ['31 days left is fine', 31, 50, null],
    ['the reorder level is low', 90, 10, 'low'],
    ['above the reorder level is fine', 90, 11, null]
  ] as const)('%s', (_, daysLeft, quantity, issue) => {
    expect(inventoryIssue(item(daysLeft, quantity), NOW)).toBe(issue)
  })
})

describe('pet ages', () => {
  const TODAY = new Date(2027, 2, 10)

  test.each([
    ['months only', '2026-10-10', '5 months old'],
    ['a birthday today', '2026-03-10', '1 year old'],
    ['a year and months', '2025-11-10', '1 year, 4 months old'],
    ['a month not finished yet', '2026-01-20', '1 year, 1 month old'],
    ['no months from two years on', '2023-08-01', '3 years old'],
    ['a newborn', '2027-02-20', 'Under 1 month old'],
    ['a birth date to come', '2027-03-20', ''],
    ['not a date', 'soon', '']
  ])('%s', (_case, dateOfBirth, age) => {
    expect(formatPetAge(dateOfBirth, TODAY)).toBe(age)
  })
})

describe('double booking', () => {
  const { appointments } = buildSampleClinic(NOW)
  const booked = appointments.find(({ id }) => id === 'visit-forrest')
  if (!booked) throw new Error('The sample clinic lost its 9:00 visit')

  const visit = { ...booked, id: 'visit-new' }

  test('warns when the vet is busy', () => {
    expect(vetClashes(visit, appointments)).toEqual([booked])
  })

  test('says nothing about the visit itself', () => {
    expect(vetClashes(booked, appointments)).toBeEmpty()
  })

  test('says nothing for another vet, no vet or a canceled visit', () => {
    const others = [
      { ...visit, vet: 'Relief Vet' },
      { ...visit, vet: null },
      { ...visit, status: 'canceled' }
    ] as const
    for (const other of others) {
      expect(vetClashes(other, appointments)).toBeEmpty()
    }
  })

  test('says nothing when one visit ends as the other starts', () => {
    const minutesEarlier = 30
    const scheduledAt = new Date(booked.scheduledAt)
    scheduledAt.setMinutes(scheduledAt.getMinutes() - minutesEarlier)
    const earlier = { ...visit, scheduledAt, durationMinutes: minutesEarlier }
    expect(vetClashes(earlier, appointments)).toBeEmpty()
  })

  test('the sample itself has none', () => {
    for (const appointment of appointments) {
      expect(vetClashes(appointment, appointments)).toBeEmpty()
    }
  })
})

describe('the pet form', () => {
  const pet = { name: 'Dog', dateOfBirth: '2020-06-01', weightKg: 25 }

  test('takes a complete pet', () => {
    expect(petFormSchema.safeParse(pet).success).toBeTrue()
  })

  test.each([
    ['an empty name', { name: ' ' }],
    ['a future date of birth', { dateOfBirth: '9999-01-01' }],
    ['a weight of zero', { weightKg: 0 }]
  ])('refuses %s', (_, change) => {
    expect(petFormSchema.safeParse({ ...pet, ...change }).success).toBeFalse()
  })
})
