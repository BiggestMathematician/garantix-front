import { EpinglesStore } from './EpinglesStore'
import { localStorageDisponible } from './navigateur'

export const epingles = new EpinglesStore(localStorageDisponible(), 'garantix:epingles', window)
