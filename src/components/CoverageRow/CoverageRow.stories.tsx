import type { Meta, StoryObj } from '@storybook/react-vite'
import { CoverageRow } from './CoverageRow'

const meta = {
  title: 'Frise/CoverageRow',
  component: CoverageRow,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ containerType: 'inline-size' }}><Story /></div>],
  args: {
    titre: 'MacBook Air 13 pouces',
    sousTitre: 'Apple · Informatique',
    statut: 'COUVERT',
    resume: 'jusqu’au 2 sept. 2027, encore 272 jours',
    debut: 41.5,
    fin: 59.7,
    aujourdhui: 54.6,
    annees: 11,
  },
} satisfies Meta<typeof CoverageRow>

export default meta
type Story = StoryObj<typeof meta>

export const Couvert: Story = {}

export const ExpireBientot: Story = {
  args: { titre: 'Casque WH-1000XM5', sousTitre: 'Sony · Image et son', statut: 'EXPIRE_BIENTOT', resume: 'jusqu’au 20 déc. 2026, plus que 16 jours', debut: 36.3, fin: 54.8 },
}

export const Expire: Story = {
  args: { titre: 'Lave-linge Série 6', sousTitre: 'Bosch · Électroménager', statut: 'EXPIRE', resume: 'le 12 mars 2026, depuis 267 jours', debut: 29, fin: 47.3 },
}

export const AvecLien: Story = { args: { href: '#' } }

export const TitreLong: Story = {
  args: { titre: 'Réfrigérateur combiné no frost avec distributeur d’eau', sousTitre: 'Liebherr · Électroménager', debut: 9.1, fin: 59.2 },
}
