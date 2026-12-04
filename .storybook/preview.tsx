import type { Preview } from '@storybook/react-vite'
import '../src/styles/base.css'

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Thème des tokens',
      toolbar: { title: 'Thème', icon: 'contrast', items: ['clair', 'sombre'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'clair' },
  decorators: [
    (Story, context) => {
      document.documentElement.dataset.theme = String(context.globals.theme)
      return <Story />
    },
  ],
  parameters: {
    a11y: { test: 'error' },
  },
}

export default preview
