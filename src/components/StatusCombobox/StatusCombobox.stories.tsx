import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import type { StatutGarantie } from '../../domain/garantie'
import { StatusCombobox, type StatusComboboxProps } from './StatusCombobox'

const meta = {
  title: 'Design system/StatusCombobox',
  component: StatusCombobox,
  tags: ['autodocs'],
  args: { id: 'statut', valeur: '', onChange: () => {} },
  decorators: [(Story) => <div style={{ maxInlineSize: '20rem' }}><Story /></div>],
} satisfies Meta<typeof StatusCombobox>

export default meta
type Story = StoryObj<typeof meta>

export const TousLesStatuts: Story = {}

export const Choisi: Story = { args: { valeur: 'EXPIRE_BIENTOT' } }

function StatusComboboxInteractif(args: StatusComboboxProps) {
  const [valeur, setValeur] = useState<StatutGarantie | ''>('')
  return <StatusCombobox {...args} valeur={valeur} onChange={setValeur} />
}

export const Interactif: Story = { render: (args) => <StatusComboboxInteractif {...args} /> }
