import type { LedgerEvent } from './types'

export interface LedgerRow {
  event: LedgerEvent
  /** What this event does to the balance. */
  deltaCents: number
  /** The balance once this event has happened. */
  balanceCents: number
  /** How far this row sits below the event that started its group. */
  depth: number
  isPastDue: boolean
}

export interface LedgerGroup {
  id: string
  rows: LedgerRow[]
  isPastDue: boolean
}

type EventsById = ReadonlyMap<string, LedgerEvent>

const indexById = (ledger: readonly LedgerEvent[]): EventsById =>
  new Map(ledger.map((event) => [event.id, event]))

const parentOf = (event: LedgerEvent, events: EventsById) =>
  event.referencesId ? events.get(event.referencesId) : undefined

function deltaOf(event: LedgerEvent, events: EventsById): number {
  switch (event.type) {
    case 'quote_created':
      return 0
    case 'invoice_issued':
      return event.amountCents
    case 'payment_received':
      return -event.amountCents
    case 'adjustment':
      return event.amountCents
    case 'void': {
      const voided = parentOf(event, events)
      return voided ? -deltaOf(voided, events) : 0
    }
  }
}

function ancestorsOf(event: LedgerEvent, events: EventsById): LedgerEvent[] {
  const ancestors: LedgerEvent[] = []
  let parent = parentOf(event, events)
  while (parent) {
    ancestors.push(parent)
    parent = parentOf(parent, events)
  }
  return ancestors
}

/** What is still owed on each invoice, after everything that refers to it. */
export function openInvoiceBalances(
  ledger: readonly LedgerEvent[]
): Map<string, number> {
  const events = indexById(ledger)
  const balances = new Map<string, number>()

  for (const event of ledger) {
    const invoice = [event, ...ancestorsOf(event, events)].find(
      ({ type }) => type === 'invoice_issued'
    )
    if (!invoice) continue
    balances.set(
      invoice.id,
      (balances.get(invoice.id) ?? 0) + deltaOf(event, events)
    )
  }

  return new Map([...balances].filter(([, cents]) => cents > 0))
}

export const ledgerBalance = (ledger: readonly LedgerEvent[]) => {
  const events = indexById(ledger)
  return ledger.reduce((total, event) => total + deltaOf(event, events), 0)
}

/**
 * Lays the ledger out as the app does: each quote or invoice with the events
 * that follow it nested underneath, newest group first.
 */
export function groupLedger(ledger: readonly LedgerEvent[]): LedgerGroup[] {
  const events = indexById(ledger)
  const openInvoices = openInvoiceBalances(ledger)
  const groups = new Map<string, LedgerGroup>()
  let balanceCents = 0

  const oldestFirst = [...ledger].sort(
    (a, b) => a.createdAt.getTime() - b.createdAt.getTime()
  )
  for (const event of oldestFirst) {
    const ancestors = ancestorsOf(event, events)
    const rootId = ancestors.at(-1)?.id ?? event.id
    const deltaCents = deltaOf(event, events)
    const isPastDue = openInvoices.has(event.id)
    balanceCents += deltaCents

    const group = groups.get(rootId) ?? { id: rootId, rows: [], isPastDue }
    group.rows.push({
      event,
      deltaCents,
      balanceCents,
      depth: ancestors.length,
      isPastDue
    })
    group.isPastDue ||= isPastDue
    groups.set(rootId, group)
  }

  return [...groups.values()].reverse()
}
