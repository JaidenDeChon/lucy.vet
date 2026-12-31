import type { SampleClient, SamplePet } from './types'

/**
 * The people and pets in the sample clinic. They are the made-up ones Lucy's
 * own test data uses (supabase/seeds in app.lucy.vet). Their names stay exactly
 * as they are there. Emails, some streets, cities, ZIP codes and three client
 * notes differ, so that nothing else hints at a game or film, no address is a
 * real one, and nobody expects text reminders. The emails are at example.com,
 * which is reserved, and the phone numbers have no real area code, so neither
 * can reach anyone.
 */
const SAMPLE_CITY = 'Sample City'
const SAMPLE_ZIP = '00000'

export const SAMPLE_CLIENTS: SampleClient[] = [
  {
    id: 'client-main-smith',
    firstName: 'Gordon',
    lastName: 'Freeman',
    email: 'gordon.freeman@example.com',
    phone: '555-100-0001',
    addressLineOne: '100 Cedar St',
    addressLineTwo: '',
    city: SAMPLE_CITY,
    stateProvince: 'OR',
    zipCode: SAMPLE_ZIP,
    notes: 'Prefers text messages'
  },
  {
    id: 'client-main-rivera',
    firstName: 'Forrest',
    lastName: 'Gump',
    email: 'forrest.gump@example.com',
    phone: '555-100-0002',
    addressLineOne: '220 Pine Ave',
    addressLineTwo: 'Unit 2B',
    city: SAMPLE_CITY,
    stateProvince: 'OR',
    zipCode: SAMPLE_ZIP,
    notes: 'Call before noon for scheduling updates'
  },
  {
    id: 'client-main-chen',
    firstName: 'Daisy',
    lastName: 'Fuller',
    email: 'daisy.fuller@example.com',
    phone: '555-100-0003',
    addressLineOne: '15 Oak Blvd',
    addressLineTwo: '',
    city: SAMPLE_CITY,
    stateProvince: 'OR',
    zipCode: SAMPLE_ZIP,
    notes: ''
  },
  {
    id: 'client-main-curran',
    firstName: 'Jenny',
    lastName: 'Curran',
    email: 'jenny.curran@example.com',
    phone: '555-100-0004',
    addressLineOne: '412 Alder Ln',
    addressLineTwo: '',
    city: SAMPLE_CITY,
    stateProvince: 'OR',
    zipCode: SAMPLE_ZIP,
    notes: 'Prefers email'
  },
  {
    id: 'client-main-walsh',
    firstName: 'Mikey',
    lastName: 'Walsh',
    email: 'mikey.walsh@example.com',
    phone: '555-100-0005',
    addressLineOne: '33 Birch Dr',
    addressLineTwo: '',
    city: SAMPLE_CITY,
    stateProvince: 'OR',
    zipCode: SAMPLE_ZIP,
    notes: 'Bring curbside if lobby is busy'
  },
  {
    id: 'client-main-calhoun',
    firstName: 'Barney',
    lastName: 'Calhoun',
    email: 'barney.calhoun@example.com',
    phone: '555-100-0006',
    addressLineOne: '9 Maple Ct',
    addressLineTwo: '',
    city: SAMPLE_CITY,
    stateProvince: 'OR',
    zipCode: SAMPLE_ZIP,
    notes: 'Billing follow-up required'
  },
  {
    id: 'client-main-vance',
    firstName: 'Alyx',
    lastName: 'Vance',
    email: 'alyx.vance@example.com',
    phone: '555-100-0007',
    addressLineOne: '48 Juniper Way',
    addressLineTwo: '',
    city: SAMPLE_CITY,
    stateProvince: 'OR',
    zipCode: SAMPLE_ZIP,
    notes: 'Morning drop-off preferred'
  },
  {
    id: 'client-main-taylor',
    firstName: 'Dan',
    lastName: 'Taylor',
    email: 'dan.taylor@example.com',
    phone: '555-100-0008',
    addressLineOne: '51 Bayfront Rd',
    addressLineTwo: '',
    city: SAMPLE_CITY,
    stateProvince: 'OR',
    zipCode: SAMPLE_ZIP,
    notes: 'Needs office approval before new booking'
  },
  {
    id: 'client-main-cohen',
    firstName: 'Lawrence',
    lastName: 'Cohen',
    email: 'lawrence.cohen@example.com',
    phone: '555-100-0009',
    addressLineOne: '77 Harbor St',
    addressLineTwo: 'Apt 5',
    city: SAMPLE_CITY,
    stateProvince: 'OR',
    zipCode: SAMPLE_ZIP,
    notes: 'Prefers texts over calls'
  },
  {
    id: 'client-main-beifong',
    firstName: 'Toph',
    lastName: 'Beifong',
    email: 'toph.beifong@example.com',
    phone: '555-100-0010',
    addressLineOne: '12 Willow Rd',
    addressLineTwo: '',
    city: SAMPLE_CITY,
    stateProvince: 'OR',
    zipCode: SAMPLE_ZIP,
    notes: ''
  }
]

export const SAMPLE_PETS: SamplePet[] = [
  {
    id: 'patient-main-luna',
    clientId: 'client-main-smith',
    name: 'Alyx',
    species: 'dog',
    breed: 'Labrador Retriever',
    color: 'Yellow',
    sex: 'female',
    reproductiveStatus: 'spayed',
    dateOfBirth: '2019-06-12',
    weightKg: 24.5,
    notes: 'Food motivated during exams'
  },
  {
    id: 'patient-main-gordon',
    clientId: 'client-main-smith',
    name: 'Kleiner',
    species: 'cat',
    breed: 'Domestic Shorthair',
    color: 'Black',
    sex: 'male',
    reproductiveStatus: 'neutered',
    dateOfBirth: '2020-02-20',
    weightKg: 5.1,
    notes: ''
  },
  {
    id: 'patient-main-mochi',
    clientId: 'client-main-rivera',
    name: 'Mama',
    species: 'cat',
    breed: 'Domestic Shorthair',
    color: 'Calico',
    sex: 'female',
    reproductiveStatus: 'intact',
    dateOfBirth: '2022-01-04',
    weightKg: 3.8,
    notes: 'Prefers low-stress handling'
  },
  {
    id: 'patient-main-bubba',
    clientId: 'client-main-rivera',
    name: 'Bubba',
    species: 'dog',
    breed: 'Beagle',
    color: 'Tri-color',
    sex: 'male',
    reproductiveStatus: 'neutered',
    dateOfBirth: '2017-09-14',
    weightKg: 12.9,
    notes: 'Enjoys food puzzle toys'
  },
  {
    id: 'patient-main-archie',
    clientId: 'client-main-chen',
    name: 'Aang',
    species: 'dog',
    breed: 'Border Collie',
    color: 'Black and white',
    sex: 'male',
    reproductiveStatus: 'neutered',
    dateOfBirth: '2018-03-22',
    weightKg: 19.2,
    notes: ''
  },
  {
    id: 'patient-main-katara',
    clientId: 'client-main-chen',
    name: 'Katara',
    species: 'cat',
    breed: 'Maine Coon',
    color: 'Gray tabby',
    sex: 'female',
    reproductiveStatus: 'spayed',
    dateOfBirth: '2016-11-02',
    weightKg: 6.4,
    notes: 'Nail trims with two staff members'
  },
  {
    id: 'patient-main-jenny',
    clientId: 'client-main-curran',
    name: 'Forrest',
    species: 'dog',
    breed: 'Australian Shepherd',
    color: 'Blue merle',
    sex: 'female',
    reproductiveStatus: 'spayed',
    dateOfBirth: '2021-08-30',
    weightKg: 18.1,
    notes: 'Prefers treats after vaccine visit'
  },
  {
    id: 'patient-main-mikey',
    clientId: 'client-main-walsh',
    name: 'Sloth',
    species: 'cat',
    breed: 'Domestic Longhair',
    color: 'Orange',
    sex: 'male',
    reproductiveStatus: 'intact',
    dateOfBirth: '2024-01-18',
    weightKg: 2.7,
    notes: 'Kitten starter plan'
  },
  {
    id: 'patient-main-chunk',
    clientId: 'client-main-walsh',
    name: 'Chunk',
    species: 'dog',
    breed: 'Bulldog',
    color: 'Brindle',
    sex: 'male',
    reproductiveStatus: 'unknown',
    dateOfBirth: '2015-04-09',
    weightKg: 21.3,
    notes: 'Sensitive to loud lobby noise'
  },
  {
    id: 'patient-main-barney',
    clientId: 'client-main-calhoun',
    name: 'Gordon',
    species: 'dog',
    breed: 'German Shepherd',
    color: 'Sable',
    sex: 'male',
    reproductiveStatus: 'neutered',
    dateOfBirth: '2014-12-16',
    weightKg: 31.8,
    notes: 'Needs slow introductions'
  },
  {
    id: 'patient-main-lamarr',
    clientId: 'client-main-calhoun',
    name: 'Lamarr',
    species: 'cat',
    breed: 'Sphynx',
    color: 'Pink',
    sex: 'female',
    reproductiveStatus: 'spayed',
    dateOfBirth: '2019-10-26',
    weightKg: 3.5,
    notes: ''
  },
  {
    id: 'patient-main-sokka',
    clientId: 'client-main-vance',
    name: 'Dog',
    species: 'dog',
    breed: 'Siberian Husky',
    color: 'Gray and white',
    sex: 'male',
    reproductiveStatus: 'intact',
    dateOfBirth: '2020-06-01',
    weightKg: 25,
    notes: 'Very vocal in exam room'
  },
  {
    id: 'patient-main-zuko',
    clientId: 'client-main-vance',
    name: 'Zuko',
    species: 'cat',
    breed: 'Bengal',
    color: 'Brown spotted',
    sex: 'male',
    reproductiveStatus: 'neutered',
    dateOfBirth: '2018-01-30',
    weightKg: 4.8,
    notes: ''
  },
  {
    id: 'patient-main-dan',
    clientId: 'client-main-taylor',
    name: 'Elvis',
    species: 'dog',
    breed: 'Rottweiler',
    color: 'Black and tan',
    sex: 'male',
    reproductiveStatus: 'neutered',
    dateOfBirth: '2016-07-07',
    weightKg: 38.2,
    notes: 'Needs payment clearance before elective services'
  },
  {
    id: 'patient-main-data',
    clientId: 'client-main-cohen',
    name: 'Data',
    species: 'cat',
    breed: 'Domestic Shorthair',
    color: 'Tuxedo',
    sex: 'female',
    reproductiveStatus: 'unknown',
    dateOfBirth: '2023-03-05',
    weightKg: 3.2,
    notes: 'Indoor only'
  },
  {
    id: 'patient-main-toph',
    clientId: 'client-main-beifong',
    name: 'Ozai',
    species: 'dog',
    breed: 'Pit Bull Mix',
    color: 'Fawn',
    sex: 'female',
    reproductiveStatus: 'spayed',
    dateOfBirth: '2017-05-11',
    weightKg: 22.4,
    notes: 'Strong leash behavior; use side entrance'
  },
  {
    id: 'patient-main-iroh',
    clientId: 'client-main-beifong',
    name: 'Iroh',
    species: 'cat',
    breed: 'Ragdoll',
    color: 'Cream',
    sex: 'male',
    reproductiveStatus: 'neutered',
    dateOfBirth: '2013-09-03',
    weightKg: 5.9,
    notes: 'Senior wellness panel due'
  }
]
