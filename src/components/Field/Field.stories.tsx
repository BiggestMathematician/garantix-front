import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field } from './Field'

const meta = {
  title: 'Design system/Field',
  component: Field,
  tags: ['autodocs'],
  args: {
    id: 'produit',
    label: 'Produit',
    obligatoire: true,
    children: (controle) => <input {...controle} defaultValue="Casque WH-1000XM5" />,
  },
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Texte: Story = {}

export const Facultatif: Story = {
  args: { id: 'vendeur', label: 'Vendeur', obligatoire: false, children: (controle) => <input {...controle} /> },
}

export const AvecAide: Story = {
  args: {
    id: 'prix',
    label: 'Prix',
    obligatoire: false,
    aide: 'En euros, par exemple 379,90.',
    children: (controle) => <input {...controle} inputMode="decimal" />,
  },
}

export const EnErreur: Story = {
  args: {
    id: 'date',
    label: 'Date d’achat',
    erreur: 'La date d’achat ne peut pas être dans le futur.',
    children: (controle) => <input {...controle} type="date" defaultValue="2027-01-01" />,
  },
}

export const Liste: Story = {
  args: {
    id: 'categorie',
    label: 'Catégorie',
    children: (controle) => (
      <select {...controle} defaultValue="">
        <option value="" disabled>
          Choisir une catégorie
        </option>
        <option>Électroménager</option>
        <option>Informatique</option>
      </select>
    ),
  },
}
