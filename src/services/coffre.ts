import achats from '../data/achats.json'
import type { AchatRepository } from './AchatRepository'
import { CatalogueJson } from './CatalogueJson'

export const coffre: AchatRepository = new CatalogueJson(achats)
