import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dash')({
  component: DashboardTamagui,
})

import {
  YStack,
  XStack,
  Stack,
  ScrollView,
  SizableText,
  Paragraph,
  Button,
  Input,
  Separator,
  Avatar,
  Card,
  Theme,
  Switch,
  Checkbox,
  Label
} from "tamagui"
import {
  Home,
  BarChart3,
  Users,
  Package,
  CreditCard,
  Settings,
  Bell,
  Search,
  Menu,
  ChevronDown,
  MoreVertical,
  TrendingUp
} from "@tamagui/lucide-icons"

/**
 * Nota: Este componente asume que Tamagui ya está configurado en tu app
 * (Provider, themes, fonts, tokens, etc.). Si lo pegas en una app Next.js/Expo
 * con Tamagui, debería funcionar como layout base. Es un clon cercano del
 * dashboard-01 de shadcn/ui, adaptado a Tamagui
 */


const NavItem = ({ icon: Icon, label, active = false }: {
  icon: React.ComponentType<{ size?: number }>;
  label: string;
  active?: boolean;
}) => (
  <Button
    size="$4"
    chromeless
    justifyContent="flex-start"
    icon={<Icon size={18} />}
    backgroundColor={active ? "$color6" : "transparent"}
    color={active ? "$color12" : "$color11"}
    hoverStyle={{ backgroundColor: "$color5" }}
    pressStyle={{ backgroundColor: "$color6" }}
    borderRadius="$6"
    px="$3"
    py="$2"
  >
    <SizableText size="$4" ml="$2">{label}</SizableText>
  </Button>
)

const StatCard = ({ title, value, delta, icon: Icon }: {
  title: string;
  value: string;
  delta: string;
  icon: React.ComponentType<{ size?: number }>;
}) => (
  <Card bordered elevate size="$4" padding="$4">
    <XStack ai="center" jc="space-between" mb="$3">
      <SizableText size="$3" color="$color11">{title}</SizableText>
      <Stack backgroundColor="$color5" p="$2" borderRadius="$6">
        <Icon size={18} />
      </Stack>
    </XStack>
    <SizableText size="$8" fontWeight="700">{value}</SizableText>
    <XStack ai="center" gap="$2" mt="$2">
      <TrendingUp size={16} />
      <SizableText size="$3" color="$green10">{delta}</SizableText>
    </XStack>
  </Card>
)

const OrderRow = ({ id, customer, status, date, amount }: {
  id: number;
  customer: string;
  status: string;
  date: string;
  amount: string;
}) => (
  <XStack ai="center" jc="space-between" py="$3">
    <XStack ai="center" gap="$3" flex={2}>
      <Avatar circular size="$3">
        <Avatar.Image source={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(customer)}`} />
        <Avatar.Fallback bc="$color5" />
      </Avatar>
      <YStack>
        <SizableText size="$4" fontWeight="600">#{id}</SizableText>
        <Paragraph size="$3" color="$color11">{customer}</Paragraph>
      </YStack>
    </XStack>
    <Stack f={1}><SizableText size="$3" color="$color11">{date}</SizableText></Stack>
    <Stack f={1}><SizableText size="$3" color={status === 'Paid' ? '$green10' : status === 'Processing' ? '$blue3' : '$red10'}>{status}</SizableText></Stack>
    <XStack f={1} ai="center" jc="flex-end" gap="$2">
      <SizableText size="$4" fontWeight="600">{amount}</SizableText>
      <Button size="$2" chromeless icon={<MoreVertical size={16} />} />
    </XStack>
  </XStack>
)

export default function DashboardTamagui() {
  const orders = [
    { id: 1024, customer: 'Liam Johnson', status: 'Paid', date: '2025-08-21', amount: '$250.00' },
    { id: 1023, customer: 'Olivia Martin', status: 'Processing', date: '2025-08-20', amount: '$150.00' },
    { id: 1022, customer: 'Noah Williams', status: 'Paid', date: '2025-08-19', amount: '$350.00' },
    { id: 1021, customer: 'Emma Brown', status: 'Cancelled', date: '2025-08-18', amount: '$99.00' },
  ]

  return (
            <YStack p="$4" gap="$4">
              {/* Stats */}
              <XStack gap="$4" flexWrap="wrap" width="100%">
                <Stack flex={1} minWidth={240}><StatCard title="Total Revenue" value="$45,231.89" delta="+20.1% from last month" icon={CreditCard} /></Stack>
                <Stack flex={1} minWidth={240}><StatCard title="Subscriptions" value="+2350" delta="+180.1%" icon={Users} /></Stack>
                <Stack flex={1} minWidth={240}><StatCard title="Sales" value="+12,234" delta="+19%" icon={Package} /></Stack>
                <Stack flex={1} minWidth={240}><StatCard title="Active Now" value="+573" delta="+201" icon={BarChart3} /></Stack>
              </XStack>

              <XStack gap="$4" flexWrap="wrap" width="100%">
                {/* Chart card */}
                <Card bordered elevate size="$4" padding="$4" flex={2} minWidth={360}>
                  <SizableText size="$5" fontWeight="700" mb="$2">Overviews</SizableText>
                  <Paragraph size="$3" color="$color11" mb="$3">Ingresos de los últimos 12 meses</Paragraph>
                  <Stack
                    height={260}
                    backgroundColor="$color4"
                    borderRadius="$8"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Paragraph size="$3" color="$color11">(Coloca aquí tu gráfico favorito)</Paragraph>
                  </Stack>
                </Card>

                {/* Recent sales */}
                <Card bordered elevate size="$4" padding="$4" flex={1} minWidth={300}>
                  <SizableText size="$5" fontWeight="700" mb="$2">Recent Sales</SizableText>
                  <Paragraph size="$3" color="$color11" mb="$3">Has hecho 265 ventas este mes.</Paragraph>

                  <YStack gap="$3">
                    {orders.map((o) => (
                      <XStack key={o.id} ai="center" gap="$3">
                        <Avatar circular size="$3">
                          <Avatar.Image src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(o.customer)}`} />
                          <Avatar.Fallback bc="$color5" />
                        </Avatar>
                        <YStack f={1}>
                          <SizableText size="$4" fontWeight="600">{o.customer}</SizableText>
                          <Paragraph size="$3" color="$color11">Compró {o.amount}</Paragraph>
                        </YStack>
                      </XStack>
                    ))}
                  </YStack>
                </Card>
              </XStack>

              {/* Table */}
              <Card bordered elevate size="$4" padding="$0">
                <YStack p="$4" pb={0}>
                  <SizableText size="$5" fontWeight="700">Recent Orders</SizableText>
                  <Paragraph size="$3" color="$color11">Últimos pedidos de tu tienda.</Paragraph>
                </YStack>
                <Separator my="$3" />
                <YStack p="$4" pt="$0">
                  {/* Header */}
                  <XStack ai="center" jc="space-between" py="$2" pb="$3" color="$color11">
                    <SizableText size="$3" f={2}>Pedido</SizableText>
                    <SizableText size="$3" f={1}>Fecha</SizableText>
                    <SizableText size="$3" f={1}>Estado</SizableText>
                    <SizableText size="$3" f={1} ta="right">Importe</SizableText>
                  </XStack>
                  <Separator />
                  <YStack>
                    {orders.map((o) => (
                      <>
                        <OrderRow {...o} />
                        <Separator />
                      </>
                    ))}
                  </YStack>
                </YStack>
              </Card>

            </YStack>
  )
}

