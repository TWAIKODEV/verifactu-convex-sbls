import { Bell, ChevronDown, Menu, Search } from "@tamagui/lucide-icons";
import { Avatar, Button, Input, SizableText, XStack, YStack } from "tamagui";

const TopBar = () => (
<XStack alignItems="center" justifyContent="space-between" p="$4" backgroundColor="$color2" borderTopLeftRadius={0} borderTopRightRadius={0} zIndex={10}>
  <XStack alignItems="center" gap="$3">
    <Button size="$3" chromeless icon={<Menu />} display={{ "@md": 'none' }} />
    <SizableText size="$7" fontWeight="700">Dashboard</SizableText>
  </XStack>

  <XStack alignItems="center" gap="$3" width="50%" maxWidth={560}>
    <XStack alignItems="center" flex={1} backgroundColor="$color4" borderRadius="$8" px="$3" py="$2" gap="$2">
      <Search size={18} />
      <Input flex={1} size="$4" placeholder="Buscar productos, clientes, pedidos…" unstyled />
    </XStack>

    <Button size="$3" chromeless icon={<Bell />} aria-label="Notificaciones" />

    <Button size="$3" chromeless>
      <XStack alignItems="center" gap="$2">
        <Avatar circular size="$3">
          <Avatar.Image src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=200&auto=format&fit=crop" />
          <Avatar.Fallback />
        </Avatar>
        <SizableText size="$3">admin</SizableText>
        <ChevronDown size={16} />
      </XStack>
    </Button>
  </XStack>
</XStack>
)

export default TopBar