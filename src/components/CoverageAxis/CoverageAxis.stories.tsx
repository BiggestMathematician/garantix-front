import type { Meta, StoryObj } from '@storybook/react-vite'
import { CoverageAxis } from './CoverageAxis'

const annees = Array.from({ length: 11 }, (_, i) => ({ annee: 2021 + i, position: (i / 11) * 100 }))

const meta = {
  title: 'Frise/CoverageAxis',
  component: CoverageAxis,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ containerType: 'inline-size' }}><Story /></div>],
  args: { annees, aujourdhui: 54.6 },
} satisfies Meta<typeof CoverageAxis>

export default meta
type Story = StoryObj<typeof meta>

export const OnzeAnnees: Story = {}

export const UneAnnee: Story = { args: { annees: [{ annee: 2026, position: 0 }], aujourdhui: 92.6 } }
