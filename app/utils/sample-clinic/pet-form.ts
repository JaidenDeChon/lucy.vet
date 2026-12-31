import { z } from 'zod'
import { parseDateKey } from './format'
import type { SamplePet } from './types'

export type PetForm = Omit<SamplePet, 'id' | 'clientId'>

/** What a pet's record needs before it can be saved. */
export const petFormSchema = z.object({
  name: z.string().trim().min(1, "Enter the pet's name."),
  dateOfBirth: z.string().refine((value) => {
    const date = parseDateKey(value)
    return date !== null && date <= new Date()
  }, 'Enter a date of birth that is not in the future.'),
  weightKg: z
    .number('Enter a weight in kilograms.')
    .positive('Enter a weight above zero.')
})

export const emptyPetForm = (): PetForm => ({
  name: '',
  species: 'dog',
  breed: '',
  color: '',
  sex: 'female',
  reproductiveStatus: 'unknown',
  dateOfBirth: '',
  weightKg: 0,
  notes: ''
})
