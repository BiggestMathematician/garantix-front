import type { Meta, StoryObj } from '@storybook/react-vite'
import { Rosette } from './Rosette'

const meta = {
  title: 'Design system/Rosette',
  component: Rosette,
  tags: ['autodocs'],
  args: { ratio: 0.75, annees: 2, statut: 'COUVERT' },
  argTypes: { ratio: { control: { type: 'range', min: 0, max: 1, step: 0.01 } } },
} satisfies Meta<typeof Rosette>

export default meta
type Story = StoryObj<typeof meta>

export const Couvert: Story = {}

export const ExpireBientot: Story = { args: { ratio: 0.02, statut: 'EXPIRE_BIENTOT' } }

export const Expire: Story = { args: { ratio: 0, statut: 'EXPIRE' } }

export const DixAns: Story = { args: { ratio: 0.43, annees: 10 } }
