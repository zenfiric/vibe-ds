import type { Meta, StoryObj } from '@storybook/nextjs'
import React from 'react'

import '@/app/globals.css'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const meta = {
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <Card className="w-[380px]">
      <CardHeader>
        <CardTitle>Card title</CardTitle>
        <CardDescription>Short description that explains the card.</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">Action</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="text-sm text-muted-foreground">
          You can place any content here. Text, lists, forms, etc.
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="secondary">Secondary</Button>
        <Button>Primary</Button>
      </CardFooter>
    </Card>
  ),
}


