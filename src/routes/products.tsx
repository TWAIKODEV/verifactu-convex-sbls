import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import * as React from 'react'
import { useMedia } from 'tamagui'
import { Avatar, Separator, Text, View, XStack } from 'tamagui'
import { Table } from '@/ui/components/elements/tables/common/tableParts'
import { Circle } from 'tamagui'

import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/products')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/products"!</div>
}
