import achats from '../data/achats.json'
import { CatalogueJson } from './CatalogueJson'
import { CoffreRepository } from './CoffreRepository'
import { localStorageDisponible } from './navigateur'
import { StockageLocal } from './StockageLocal'

const stockage = localStorageDisponible()

export const coffre = new CoffreRepository(
  new CatalogueJson(achats),
  new StockageLocal(stockage, 'garantix:modifications', 'catalogue'),
  new StockageLocal(stockage, 'garantix:achats', 'utilisateur'),
)
