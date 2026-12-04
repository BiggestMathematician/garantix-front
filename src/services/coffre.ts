import achats from '../data/achats.json'
import { CatalogueJson } from './CatalogueJson'
import { CoffreRepository } from './CoffreRepository'
import { StockageLocal, type Stockage } from './StockageLocal'

function localStorageDisponible(): Stockage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

const stockage = localStorageDisponible()

export const coffre = new CoffreRepository(
  new CatalogueJson(achats),
  new StockageLocal(stockage, 'garantix:modifications', 'catalogue'),
  new StockageLocal(stockage, 'garantix:achats', 'utilisateur'),
)
