import { Link } from '@tanstack/react-router'
import { styled } from 'tamagui'


const links = [
  { label: 'Home', to: '/' },
  { label: 'Start - Server Functions', to: '/demo/start/server-funcs' },
  { label: 'Start - API Request', to: '/demo/start/api-request' },
  { label: 'Dash', to: '/dash' },
  { label: 'Convex', to: '/demo/convex' },
  { label: 'Store', to: '/demo/store' },
  { label: 'Table', to: '/demo/table' },
  { label: 'TanStack Query', to: '/demo/tanstack-query' },
  { label: 'Form - Simple', to: '/demo/form/simple' },
  { label: 'Form - Address', to: '/demo/form/address' },
  { label: 'Sentry', to: '/demo/sentry/testing' },
]
const TLink = styled(Link, {
  name: 'TLink',
  display: 'flex',
  alignItems: 'center',
  gap: '$2',
  width: '100%',
  textDecorationLine: 'none',
})
export default function AppHeader() {
  return (
    <header className="p-2 flex gap-2 bg-white text-black justify-between">
      <nav className="flex flex-row">
        {links.map((link) => (
          <div className="px-2 font-bold">
            <TLink to={link.to}>{link.label}</TLink>
          </div>
        ))}
      </nav>
    </header>
  )
}
