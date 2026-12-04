import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { RadioGroup } from './RadioGroup'

type Theme = 'systeme' | 'clair' | 'sombre'
const options = [
  { valeur: 'systeme', libelle: 'Selon l’appareil' },
  { valeur: 'clair', libelle: 'Clair' },
  { valeur: 'sombre', libelle: 'Sombre' },
] as const

const meta = {
  title: 'Design system/RadioGroup',
  component: RadioGroup<Theme>,
  tags: ['autodocs'],
  args: { name: 'theme', legende: 'Thème', options, valeur: 'systeme', onChange: () => {} },
} satisfies Meta<typeof RadioGroup<Theme>>

export default meta
type Story = StoryObj<typeof meta>

export const Systeme: Story = {}

export const Sombre: Story = { args: { valeur: 'sombre' } }

function RadioGroupInteractif() {
  const [valeur, setValeur] = useState<Theme>('systeme')
  return <RadioGroup name="theme-interactif" legende="Thème" options={options} valeur={valeur} onChange={setValeur} />
}

export const Interactif: Story = { render: () => <RadioGroupInteractif /> }
