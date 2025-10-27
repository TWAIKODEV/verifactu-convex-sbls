import { XStack, Text } from 'tamagui'

interface BadgeProps {
  children: React.ReactNode
  theme?: string
  size?: string
}

export function Badge({ children, theme, size = "$2" }: BadgeProps) {
  const getThemeColors = (theme?: string) => {
    switch (theme) {
      case 'green': return { bg: '$green4', color: '$green11' }
      case 'orange': return { bg: '$orange4', color: '$orange11' }
      case 'red': return { bg: '$red4', color: '$red11' }
      case 'blue': return { bg: '$blue4', color: '$blue11' }
      case 'purple': return { bg: '$purple4', color: '$purple11' }
      case 'yellow': return { bg: '$yellow4', color: '$yellow11' }
      default: return { bg: '$gray4', color: '$gray11' }
    }
  }
  
  const colors = getThemeColors(theme)
  
  return (
    <XStack 
      backgroundColor={colors.bg} 
      paddingHorizontal="$2" 
      paddingVertical="$1" 
      borderRadius="$2"
      alignItems="center"
    >
      <Text fontSize={size} color={colors.color} fontWeight="500">
        {children}
      </Text>
    </XStack>
  )
}
