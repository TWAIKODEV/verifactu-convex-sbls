import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouteContext,
} from '@tanstack/react-router'
import {
  Meta,
  createServerFn,
} from '@tanstack/react-start'
// import ConvexProvider from '../integrations/convex/provider'
import type { QueryClient } from '@tanstack/react-query'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanstackDevtools } from '@tanstack/react-devtools'
import StoreDevtools from '../lib/demo-store-devtools'
import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'
import { Paragraph, ScrollView, TamaguiProvider, Theme, XStack, YStack } from 'tamagui'

import { ConvexQueryClient } from '@convex-dev/react-query'
import { ConvexReactClient } from 'convex/react'
import { getCookie, getWebRequest } from '@tanstack/react-start/server'
import { ConvexBetterAuthProvider } from '@convex-dev/better-auth/react'
import { authClient } from "@/lib/auth-client"

import {
  fetchSession,
  getCookieName,
} from '@/lib/server-auth-utils'

// Server side session request
const fetchAuth = createServerFn({ method: 'GET' }).handler(async () => {
  const sessionCookieName = await getCookieName()
  const token = getCookie(sessionCookieName)
  const request = getWebRequest()
  const { session } = await fetchSession(request)
  return {
    userId: session?.user.id,
    token,
  }
})

import { config } from '@/ui/tamagui.config'
import appCss from '../styles.css?url'


import SizeBar from '../components/sizebar'
import TopBar from '@/components/topbar'
interface MyRouterContext {
  queryClient: QueryClient,
  convexClient: ConvexReactClient
  convexQueryClient: ConvexQueryClient  
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'New i3TEMPLATE',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      { rel: 'icon', href: '/favicon.ico' },
    ],
  }),
  beforeLoad: async (ctx) => {
    // all queries, mutations and action made with TanStack Query will be
    // authenticated by an identity token.
    const auth = await fetchAuth()
    const { userId, token } = auth

    // During SSR only (the only time serverHttpClient exists),
    // set the auth token for Convex to make HTTP queries with.
    if (token) {
      ctx.context.convexQueryClient.serverHttpClient?.setAuth(token)
    }

    return { userId, token }
  },
  shellComponent: RootComponent, //shelComponent no se desmonta al navegar
  // component: RootComponent // aquí no porque no es adecuado
})

function RootComponent() {
  const context = useRouteContext({ from: Route.id })
  return (
    <ConvexBetterAuthProvider
      client={context.convexClient}
      authClient={authClient}
    >
      <RootDocument>
        <Outlet />
      </RootDocument>
    </ConvexBetterAuthProvider>
      
  )
}
  
function RootDocument({ children }: { children: React.ReactNode }) {
    return (
      <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        <TamaguiProvider config={config}>
        <Theme name="light">
          <XStack width="100%" height="100vh" backgroundColor="$background">
            <SizeBar /> 
            <YStack flex={1} height="100vh">
              <TopBar />
              <ScrollView flex={1} height="100%">
                {children}
              </ScrollView>
              {/* Footer */}
              <XStack alignItems="center" justifyContent="space-between" py="$3" px="$1" backgroundColor="$background">
                <Paragraph size="$3" color="$color11">© 2025 Acme Inc. Todos los derechos reservados.</Paragraph>
                <XStack alignItems="center" gap="$3">
                  <Paragraph size="$3" color="$color11">Privacidad</Paragraph>
                  <Paragraph size="$3" color="$color11">Términos</Paragraph>
                  <Paragraph size="$3" color="$color11">Soporte</Paragraph>
                </XStack>
              </XStack>
            </YStack>
          </XStack>
          </Theme>

        </TamaguiProvider>
        <TanstackDevtools
          config={{
            position: 'bottom-left',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
            StoreDevtools,
            TanStackQueryDevtools,
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
