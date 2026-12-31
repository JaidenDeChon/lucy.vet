<script setup lang="ts">
import { formatPetAge } from '~/utils/sample-clinic/format'
import type { SampleClient, SamplePet } from '~/utils/sample-clinic/types'

/** A client's page: their pets on the left, the open record on the right. */
const { client } = defineProps<{ client: SampleClient }>()

const { petsOf, petById, todayAppointments } = useSampleClinic()
const { petId, linkTo } = useSampleClinicView()

const isAddingPet = ref(false)
const pets = computed(() => petsOf(client.id))
const selectedPet = computed(() => {
  const pet = petId.value ? petById(petId.value) : undefined
  return pet?.clientId === client.id ? pet : undefined
})

const hasVisitToday = (pet: SamplePet) =>
  todayAppointments.value.some(({ petIds }) => petIds.includes(pet.id))

const petLine = (pet: SamplePet) =>
  [formatPetAge(pet.dateOfBirth), `${pet.weightKg} kg`]
    .filter(Boolean)
    .join(' · ')

const openPet = (pet?: SamplePet) =>
  navigateTo(linkTo('patients', { client: client.id, pet: pet?.id }))

// Opening a record moves focus to it. On smaller screens it sits below the pets,
// so the page scrolls there too.
const petList = useTemplateRef<HTMLElement>('petList')
const details = useTemplateRef<HTMLElement>('details')
watch(petId, async () => {
  await nextTick()
  if (!details.value || !petList.value) return
  details.value.focus({ preventScroll: true })
  const isBelowPets = details.value.offsetTop > petList.value.offsetTop
  if (isBelowPets) details.value.scrollIntoView({ block: 'start' })
})
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-3">
    <UButton
      label="All clients"
      icon="i-lucide-arrow-left"
      color="neutral"
      variant="ghost"
      :to="linkTo('patients')"
      class="-ms-2.5"
    />
    <UButton
      label="Add New Pet"
      icon="i-lucide-paw-print"
      variant="soft"
      @click="isAddingPet = true"
    />
  </div>

  <div class="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]">
    <section
      ref="petList"
      aria-label="Pets"
      class="flex min-w-0 flex-col gap-3"
    >
      <UEmpty
        v-if="!pets.length"
        icon="i-lucide-paw-print"
        title="No pets yet"
        variant="naked"
        size="sm"
      />
      <button
        v-for="pet in pets"
        :key="pet.id"
        type="button"
        class="flex w-full flex-col gap-3 rounded-lg border p-4 text-left text-sm transition-colors duration-100 focus-ring sm:px-6"
        :class="pet.id === selectedPet?.id
          ? 'border-primary bg-selected'
          : 'border-default bg-panel hover:bg-hover'"
        :aria-pressed="pet.id === selectedPet?.id"
        @click="openPet(pet)"
      >
        <span class="flex items-center gap-4">
          <UAvatar
            icon="i-lucide-paw-print"
            size="lg"
            aria-hidden="true"
          />
          <span class="flex flex-col">
            <span class="text-base font-medium text-highlighted">
              {{ pet.name }}
              <span
                v-if="hasVisitToday(pet)"
                class="text-primary"
              >- Appointment today</span>
            </span>
            <span class="text-muted">{{ petLine(pet) }}</span>
          </span>
        </span>
        <SampleClinicPetBadges
          :pet="pet"
          show-reproductive-status
        />
      </button>
    </section>

    <section
      ref="details"
      tabindex="-1"
      aria-labelledby="sample-details"
      class="min-w-0 scroll-mt-4 rounded-lg border border-default bg-panel outline-none"
    >
      <div class="flex min-h-14 items-center gap-1.5 border-b border-default px-4 sm:px-6">
        <UButton
          v-if="selectedPet"
          icon="i-lucide-x"
          color="neutral"
          variant="ghost"
          aria-label="Back to account details"
          class="-ms-2"
          @click="openPet()"
        />
        <h2
          id="sample-details"
          class="truncate text-base font-semibold text-highlighted"
        >
          {{ selectedPet?.name ?? 'Account Details' }}
        </h2>
      </div>

      <SampleClinicPetRecord
        v-if="selectedPet"
        :key="selectedPet.id"
        :pet="selectedPet"
      />
      <SampleClinicClientRecord
        v-else
        :client="client"
      />
    </section>
  </div>

  <SampleClinicAddPetDialog
    v-model:open="isAddingPet"
    :client-id="client.id"
    @added="openPet"
  />
</template>
