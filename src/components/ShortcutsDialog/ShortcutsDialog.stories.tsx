import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button } from '../Button/Button'
import { ShortcutsDialog } from './ShortcutsDialog'

const meta = {
  title: 'Design system/ShortcutsDialog',
  component: ShortcutsDialog,
  tags: ['autodocs'],
  args: { ouvert: false, actifs: true, onFermer: () => {} },
} satisfies Meta<typeof ShortcutsDialog>

export default meta
type Story = StoryObj<typeof meta>

function Ouvrable({ actifs }: { actifs: boolean }) {
  const [ouvert, setOuvert] = useState(false)
  return (
    <>
      <Button onClick={() => setOuvert(true)}>Raccourcis clavier</Button>
      <ShortcutsDialog ouvert={ouvert} actifs={actifs} onFermer={() => setOuvert(false)} />
    </>
  )
}

export const Actifs: Story = { render: () => <Ouvrable actifs /> }

export const Desactives: Story = { render: () => <Ouvrable actifs={false} /> }
