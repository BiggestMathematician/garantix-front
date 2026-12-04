import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

const meta = {
  title: 'Design system/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Tracer une garantie' },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const Ghost: Story = { args: { variant: 'ghost', children: 'Épingler' } }

export const Disabled: Story = { args: { disabled: true } }

export const LongLabel: Story = {
  args: { children: 'Réinitialiser la recherche, la catégorie et le statut' },
}
