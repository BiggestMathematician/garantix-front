import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import { PinToggle } from '../PinToggle/PinToggle'
import { PurchaseRow } from './PurchaseRow'

const meta = {
  title: 'Design system/PurchaseRow',
  component: PurchaseRow,
  tags: ['autodocs'],
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
  args: {
    titre: 'iPhone 15',
    sousTitre: 'Apple · Téléphonie',
    statut: 'EXPIRE_BIENTOT',
    resume: 'jusqu’au 9 déc. 2026, plus que 5 jours',
    to: '/achats/iphone-15',
  },
} satisfies Meta<typeof PurchaseRow>

export default meta
type Story = StoryObj<typeof meta>

export const ExpireBientot: Story = {}

export const Couvert: Story = {
  args: { titre: 'MacBook Air 13 pouces', sousTitre: 'Apple · Informatique', statut: 'COUVERT', resume: 'jusqu’au 2 sept. 2027, encore 272 jours' },
}

export const Expire: Story = {
  args: { titre: 'Lave-linge Série 6', sousTitre: 'Bosch · Électroménager', statut: 'EXPIRE', resume: 'le 12 mars 2026, depuis 267 jours' },
}

export const AvecEpingle: Story = {
  args: { actions: <PinToggle compact epingle produit="iPhone 15" onBasculer={() => {}} /> },
}

export const TitreLong: Story = {
  args: { titre: 'Réfrigérateur combiné no frost avec distributeur d’eau', sousTitre: 'Liebherr · Électroménager', statut: 'COUVERT', resume: 'jusqu’au 1 juin 2027, encore 179 jours' },
}
