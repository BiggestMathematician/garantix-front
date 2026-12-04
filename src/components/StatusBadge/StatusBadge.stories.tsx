import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusBadge } from './StatusBadge'

const meta = {
  title: 'Design system/StatusBadge',
  component: StatusBadge,
  tags: ['autodocs'],
  args: { statut: 'COUVERT' },
} satisfies Meta<typeof StatusBadge>

export default meta
type Story = StoryObj<typeof meta>

export const Couvert: Story = { args: { detail: 'encore 279 j' } }

export const ExpireBientot: Story = { args: { statut: 'EXPIRE_BIENTOT', detail: 'plus que 16 j' } }

export const Expire: Story = { args: { statut: 'EXPIRE', detail: 'depuis 267 j' } }

export const SansDetail: Story = {}

export const LesTrois: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
      <StatusBadge statut="COUVERT" detail="encore 279 j" />
      <StatusBadge statut="EXPIRE_BIENTOT" detail="plus que 16 j" />
      <StatusBadge statut="EXPIRE" detail="depuis 267 j" />
    </div>
  ),
}
