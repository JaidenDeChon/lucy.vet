/**
 * What the try-it demo at /demo shows. The demo may only show what version one
 * of Lucy really does, so each part can be left out here: turn one off and its
 * menu entries, fields and sample data go with it.
 */
export const SAMPLE_CLINIC_FEATURES = {
  /** Month calendar and booking. */
  calendar: true,
  /** The clinic's billing ledger, and each client's own. */
  billing: true,
  /** Recording payments, invoices and quotes on a client's ledger. */
  ledgerEntries: true,
  /** The inventory table and its low stock and expiry flags. */
  inventory: true,
  /** The log of calls and messages with each client. */
  communicationLog: true,
  /** Notes on each visit. */
  visitNotes: true,
  /** A vet on each visit, and the double booking warning. */
  visitVet: true,
  /** Entries that mention the pet parent portal. */
  petParentPortal: false
} satisfies Record<string, boolean>
