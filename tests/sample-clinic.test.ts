import { describe, expect, test } from 'bun:test'
import { Glob } from 'bun'
import { addDays, startOfDay } from '../app/utils/sample-clinic/format'
import {
  groupLedger,
  ledgerBalance,
  openInvoiceBalances
} from '../app/utils/sample-clinic/ledger'
import { buildSampleClinic } from '../app/utils/sample-clinic/seed'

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
      expect(client.email).toEndWith('.test')
      expect(client.phone).toStartWith('555-')
    }
  })
})

describe('the sample clinic', () => {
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
