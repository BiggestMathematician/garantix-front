import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button/Button'
import { EmptyState } from './EmptyState'

const meta = {
  title: 'Design system/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  args: {
    titre: 'Le coffre est vide',
    children: 'Tracez une première garantie : sa ligne apparaîtra ici, avec l’aiguille du jour.',
  },
} satisfies Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const CoffreVide: Story = {}

export const SansResultat: Story = {
  args: {
    titre: 'Aucun achat ne correspond',
    children: 'Aucun achat ne correspond à « frigo » dans Mobilité.',
    action: <Button variant="ghost">Réinitialiser les filtres</Button>,
  },
}
