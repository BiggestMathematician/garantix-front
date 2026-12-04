import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { AUCUN_FILTRE } from '../../domain/filtres'
import type { Tri } from '../../domain/tri'
import { FilterBar, type FilterBarProps } from './FilterBar'

const meta = {
  title: 'Design system/FilterBar',
  component: FilterBar,
  tags: ['autodocs'],
  args: {
    filtres: AUCUN_FILTRE,
    resultats: 16,
    total: 16,
    tri: 'echeance',
    onChange: () => {},
    onTri: () => {},
  },
} satisfies Meta<typeof FilterBar>

export default meta
type Story = StoryObj<typeof meta>

export const SansFiltre: Story = {}

export const Filtre: Story = {
  args: { filtres: { recherche: 'bosch', statut: '' }, resultats: 2 },
}

export const TriParPrix: Story = {
  args: { tri: 'prix' },
}

export const SansResultat: Story = {
  args: { filtres: { recherche: 'frigo', statut: 'EXPIRE' }, resultats: 0 },
}

function FilterBarInteractif(args: FilterBarProps) {
  const [filtres, setFiltres] = useState(AUCUN_FILTRE)
  const [tri, setTri] = useState<Tri>('echeance')
  return <FilterBar {...args} filtres={filtres} tri={tri} onChange={setFiltres} onTri={setTri} />
}

export const Interactif: Story = { render: (args) => <FilterBarInteractif {...args} /> }
