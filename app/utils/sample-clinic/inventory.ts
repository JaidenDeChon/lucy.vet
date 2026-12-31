import { startOfDay } from './format'
import type { InventoryItem } from './types'

export type InventoryIssue = 'expired' | 'out' | 'expiring' | 'low'

/** Items expiring within this many days are flagged. */
const EXPIRING_SOON_DAYS = 30
const MS_PER_DAY = 24 * 60 * 60 * 1000

export const INVENTORY_ISSUE_LABEL: Record<InventoryIssue, string> = {
  expired: 'Expired',
  out: 'Out of stock',
  expiring: 'Expires soon',
  low: 'Low stock'
}

/** Expired and out of stock are the urgent ones. */
export const isUrgentIssue = (issue: InventoryIssue) =>
  issue === 'expired' || issue === 'out'

/** The most pressing thing wrong with an item, or null when all is well. */
export function inventoryIssue(
  item: InventoryItem,
  now = new Date()
): InventoryIssue | null {
  const daysLeft = Math.round(
    (item.expirationDate.getTime() - startOfDay(now).getTime()) / MS_PER_DAY
  )
  if (daysLeft < 0) return 'expired'
  if (item.quantity === 0) return 'out'
  if (daysLeft <= EXPIRING_SOON_DAYS) return 'expiring'
  if (item.quantity <= item.reorderLevel) return 'low'
  return null
}
