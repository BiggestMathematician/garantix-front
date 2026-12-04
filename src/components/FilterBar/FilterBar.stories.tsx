import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { AUCUN_FILTRE } from '../../domain/filtres'
import { FilterBar, type FilterBarProps } from './FilterBar'

const meta = {
  title: 'Design system/FilterBar',
  component: FilterBar,
  tags: ['autodocs'],
  args: {
    filtres: AUCUN_FILTRE,
    categories: ['Électroménager', 'Image et son', 'Informatique', 'Maison'],
    resultats: 16,
    total: 16,
    onChange: () => {},
  },
} satisfies Meta<typeof FilterBar>

export default meta
type Story = StoryObj<typeof meta>

export const SansFiltre: Story = {}

export const Filtre: Story = {
  args: { filtres: { recherche: 'bosch', categorie: 'Électroménager', statut: '' }, resultats: 1 },
}

export const SansResultat: Story = {
  args: { filtres: { recherche: 'frigo', categorie: 'Maison', statut: 'EXPIRE' }, resultats: 0 },
}

function FilterBarInteractif(args: FilterBarProps) {
  const [filtres, setFiltres] = useState(AUCUN_FILTRE)
  return <FilterBar {...args} filtres={filtres} onChange={setFiltres} />
}

export const Interactif: Story = { render: (args) => <FilterBarInteractif {...args} /> }
