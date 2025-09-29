import type { Meta, StoryObj } from '@storybook/nextjs'
import React from 'react'

// Zorg dat globale styles (tokens, tailwind, animaties) geladen zijn in Storybook
import '@/app/globals.css'

import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from '@/components/ui/hover-card'

const meta = {
  title: 'UI/HoverCard',
  component: HoverCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof HoverCard>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <div className="p-8">
      <HoverCard>
        <HoverCardTrigger className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground">
          Hover me
        </HoverCardTrigger>
        <HoverCardContent className="w-64">
          <div className="space-y-2">
            <div className="text-sm font-medium">HoverCard titel</div>
            <p className="text-sm text-muted-foreground">
              Dit is een voorbeeld van de HoverCard content. Beweeg met je muis over
              de trigger om dit paneel te tonen.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  ),
}


