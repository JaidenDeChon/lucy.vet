const LOCALE = 'en-US'
const CENTS_PER_DOLLAR = 100
const MONTHS_PER_YEAR = 12
/** Below this many years, a pet's age also shows months. */
const YEARS_SHOWN_WITHOUT_MONTHS = 2

const dateFormat = new Intl.DateTimeFormat(LOCALE, { dateStyle: 'medium' })
const dateTimeFormat = new Intl.DateTimeFormat(LOCALE, {
  dateStyle: 'medium',
  timeStyle: 'short'
})
const timeFormat = new Intl.DateTimeFormat(LOCALE, { timeStyle: 'short' })
const longDateFormat = new Intl.DateTimeFormat(LOCALE, { dateStyle: 'full' })
const monthFormat = new Intl.DateTimeFormat(LOCALE, {
  month: 'long',
  year: 'numeric'
})
const moneyFormat = new Intl.NumberFormat(LOCALE, {
  style: 'currency',
  currency: 'USD'
})

export const formatDate = (date: Date) => dateFormat.format(date)
export const formatDateTime = (date: Date) => dateTimeFormat.format(date)
export const formatTime = (date: Date) => timeFormat.format(date)
export const formatLongDate = (date: Date) => longDateFormat.format(date)
export const formatMonth = (date: Date) => monthFormat.format(date)

export const formatMoney = (cents: number) =>
  moneyFormat.format(cents / CENTS_PER_DOLLAR)

export const formatSignedMoney = (cents: number) =>
  cents > 0 ? `+${formatMoney(cents)}` : formatMoney(cents)

export const dollarsToCents = (dollars: number) =>
  Math.round(dollars * CENTS_PER_DOLLAR)

const twoDigits = (value: number) => String(value).padStart(2, '0')

/** YYYY-MM-DD in local time. */
export const toDateKey = (date: Date) =>
  `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`

/** The value an `<input type="datetime-local">` expects. */
export const toDateTimeInput = (date: Date) =>
  `${toDateKey(date)}T${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}`

/** Reads YYYY-MM-DD as a local day, so it never slips to the day before. */
export function parseDateKey(value: string): Date | null {
  const date = new Date(`${value}T00:00:00`)
  return Number.isNaN(date.getTime()) ? null : date
}

export const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate())

export function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

const plural = (count: number, unit: string) =>
  `${count} ${unit}${count === 1 ? '' : 's'}`

/** "3 years old", "1 year, 4 months old" or "Under 1 month old". */
export function formatPetAge(dateOfBirth: string, today = new Date()): string {
  const birth = parseDateKey(dateOfBirth)
  if (!birth) return ''

  let totalMonths =
    (today.getFullYear() - birth.getFullYear()) * MONTHS_PER_YEAR +
    (today.getMonth() - birth.getMonth())
  if (today.getDate() < birth.getDate()) totalMonths -= 1
  if (totalMonths < 0) return ''

  const years = Math.floor(totalMonths / MONTHS_PER_YEAR)
  const months = totalMonths % MONTHS_PER_YEAR
  if (years >= YEARS_SHOWN_WITHOUT_MONTHS) return `${plural(years, 'year')} old`
  if (years === 0) {
    return months === 0 ? 'Under 1 month old' : `${plural(months, 'month')} old`
  }
  return months === 0
    ? `${plural(years, 'year')} old`
    : `${plural(years, 'year')}, ${plural(months, 'month')} old`
}

/** First letters of the first and last words: "Alyx Vance" gives "AV". */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const picked = words.length > 1 ? [words[0], words.at(-1)] : words
  return picked.map((word) => word?.charAt(0).toUpperCase() ?? '').join('')
}
