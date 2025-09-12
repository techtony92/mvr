import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardAction,
  CardFooter,
} from '@/components/ui/card'
import { cn } from '@lib/utils'
import { getPayload } from 'payload'

type DynamicCard = {
  updateEvent?: () => void
  directive: string
}

export async function DynamicCard({ directive, updateEvent }: DynamicCard) {
  'use server'
  async function selfUpdate() {}

  return (
    <>
      <Card
        className={`${cn('w-1/4', 'h-64', 'border-none', 'bg-gradient-to-br from-slate-400 to-slate-900')}`}
      >
        <CardHeader>
          <CardTitle>Server Card A</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>{directive}</CardDescription>
        </CardContent>
        <CardFooter></CardFooter>
      </Card>
    </>
  )
}
