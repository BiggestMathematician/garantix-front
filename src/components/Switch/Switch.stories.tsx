import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Switch, type SwitchProps } from './Switch'

const meta = {
  title: 'Design system/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: {
    id: 'contraste',
    label: 'Contraste renforcé',
    description: 'Assombrit les textes secondaires et les filets : chaque texte dépasse 7:1.',
    actif: false,
    onChange: () => {},
  },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Inactif: Story = {}

export const Actif: Story = { args: { actif: true } }

export const SansDescription: Story = {
  render: (args) => <Switch id="raccourcis" label="Raccourcis clavier" actif={args.actif} onChange={args.onChange} />,
}

function SwitchInteractif(args: SwitchProps) {
  const [actif, setActif] = useState(false)
  return <Switch {...args} actif={actif} onChange={setActif} />
}

export const Interactif: Story = { render: (args) => <SwitchInteractif {...args} /> }
