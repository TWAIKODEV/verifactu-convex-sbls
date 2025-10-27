import { Button, Form, Separator, ScrollView, SizableText, Stack, XStack, YStack } from "tamagui";
import { 
  BarChart3, 
  Bug, 
  CreditCard, 
  Database, 
  Home, 
  MapPin, 
  Package, 
  Server, 
  Settings, 
  Table, 
  Users,
  BookOpen,
  PlayCircle,
  User,
  Calendar,
  FileText
} from '@tamagui/lucide-icons'
import { Link, useRouterState } from '@tanstack/react-router'

const links = [
    { label: 'Start - Server Functions', to: '/demo/start/server-funcs', icon: Server },
    { label: 'Start - API Request', to: '/demo/start/api-request', icon: CreditCard },
    { label: 'Convex', to: '/demo/convex', icon: Users },
    { label: 'Store', to: '/demo/store', icon: Package },
    { label: 'Table', to: '/demo/table', icon: Table },
    { label: 'TanStack Query', to: '/demo/tanstack-query', icon: Database },
    { label: 'Form - Simple', to: '/demo/form/simple', icon: Form },
    { label: 'Form - Address', to: '/demo/form/address', icon: MapPin },
    { label: 'Sentry', to: '/demo/sentry/testing', icon: Bug },
  ]

const courseLinks = [
    { label: 'Home', to: '/', icon: Home },
    { label: 'Dash', to: '/dash', icon: BarChart3 },
    { label: 'Cursos', to: '/courses', icon: BookOpen },
    { label: 'Detalle de Curso', to: '/course-detail', icon: FileText },
    { label: 'Visor de Lecciones', to: '/lesson-viewer', icon: PlayCircle },
    { label: 'Dashboard Estudiante', to: '/student-dashboard', icon: User },
    { label: 'Gestión de Ediciones', to: '/edition-management', icon: Calendar },
  ]

const NavItem = ({icon: Icon, label, to, active = false }: {
    icon: React.ComponentType<{ size?: number }>;
    label: string;
    to: string;
    active?: boolean;   
  }) => (
    <Link to={to}><Button
        href={to}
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
    <SizableText size="$4">{label}</SizableText>
    </Button></Link>
  )

const SizeBar = () => { 
    const { location } = useRouterState()
    const isActive = (to: string) => location.pathname === to
      return (
  <YStack
    width={260}
    height="100vh"
    borderRadius="$8"
    backgroundColor="$color4"
    p="$4"
    gap="$2"
    // display={{ "@sm": 'none', "@md": 'flex' }}
  >
    <XStack alignItems="center" gap="$2" mb="$3">
      <Stack width={28} height={28} borderRadius={8} backgroundColor="$color9" />
      <SizableText size="$6" fontWeight="700">Acme Inc</SizableText>
    </XStack>

    <ScrollView flex={1}>
    <SizableText size="$3" color="$color11" mb="$2">Sistema de Cursos</SizableText>
      {courseLinks.map((link, index) => (
        <NavItem key={`course-${index}`} icon={link.icon} label={link.label} active={isActive(link.to)} to={link.to} />
      ))}

      <Separator my="$4" />
    
    <SizableText size="$3" color="$color11" mb="$2">Panel</SizableText>
      {links.map((link, index) => (
        <NavItem key={index.toString()} icon={link.icon} label={link.label} active={isActive(link.to)} to={link.to} />
      ))}

      <Separator my="$4" />



      {/* <Link to="/settings"><SizableText size="$3" color="$color11" mb="$2">Ajustes</SizableText></Link> */}
      <NavItem icon={Settings} label="Settings" active={isActive("/settings")} to="/settings" />
    </ScrollView>
  </YStack>
)}


export default SizeBar