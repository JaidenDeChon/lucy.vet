import { SAMPLE_CLINIC_FEATURES } from '~/utils/sample-clinic/features'

const VIEWS = ['home', 'patients', 'calendar', 'inventory', 'billing'] as const
export type SampleClinicView = (typeof VIEWS)[number]

const AVAILABLE: Record<SampleClinicView, boolean> = {
  home: true,
  patients: true,
  calendar: SAMPLE_CLINIC_FEATURES.calendar,
  inventory: SAMPLE_CLINIC_FEATURES.inventory,
  billing: SAMPLE_CLINIC_FEATURES.billing
}

const isAvailable = (view: SampleClinicView) => AVAILABLE[view]

const one = (value: unknown) => (typeof value === 'string' ? value : null)

/**
 * Which screen of the sample clinic is open. It is kept in the address, so the
 * browser's back button moves between screens instead of leaving the demo.
 */
export function useSampleClinicView() {
  const route = useRoute()

  const view = computed<SampleClinicView>(
    () =>
      VIEWS.find((name) => name === route.query.view && isAvailable(name)) ??
      'home'
  )
  const clientId = computed(() => one(route.query.client))
  const petId = computed(() => one(route.query.pet))

  const linkTo = (
    name: SampleClinicView,
    record: { client?: string; pet?: string } = {}
  ) => ({
    path: route.path,
    query: { ...(name === 'home' ? {} : { view: name }), ...record }
  })

  return { view, clientId, petId, linkTo, isAvailable }
}
