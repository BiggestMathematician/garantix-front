import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { PinToggle, type PinToggleProps } from './PinToggle'

const meta = {
  title: 'Design system/PinToggle',
  component: PinToggle,
  tags: ['autodocs'],
  args: { epingle: false, produit: 'iPhone 15', onBasculer: () => {} },
} satisfies Meta<typeof PinToggle>

export default meta
type Story = StoryObj<typeof meta>

export const NonEpingle: Story = {}

export const Epingle: Story = { args: { epingle: true } }

export const Compact: Story = { args: { compact: true } }

export const CompactEpingle: Story = { args: { compact: true, epingle: true } }

function PinToggleInteractif(args: PinToggleProps) {
  const [epingle, setEpingle] = useState(false)
  return <PinToggle {...args} epingle={epingle} onBasculer={() => setEpingle(!epingle)} />
}

export const Interactif: Story = { render: (args) => <PinToggleInteractif {...args} /> }
