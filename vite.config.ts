import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import viteTsConfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'
import { tamaguiPlugin, tamaguiExtractPlugin } from '@tamagui/vite-plugin'

import { wrapVinxiConfigWithSentry } from '@sentry/tanstackstart-react'

const config = defineConfig({
  plugins: [
    // this is the plugin that enables path aliases
    viteTsConfigPaths({
      projects: ['./tsconfig.json'],
    }),
    tanstackStart({
      customViteReactPlugin: true,
      target: 'bun',
      // target: 'cloudflare-module', 
    }),
    viteReact(),
    tailwindcss(),
    tamaguiPlugin({
      components: ['tamagui'],
      // points to your tamagui config file
      config: 'src/ui/tamagui.config.ts',
      // points to any linked packages or node_modules
      // that have tamagui components to optimize
      // // turns on the optimizing compiler
      optimize: true,
      // Opcional pero recomendable en local:
      // disableExtrude: true,   // evita extracciones agresivas en dev
      // disableWrite: true,          
    }),    
    tamaguiExtractPlugin(),
  ],
  resolve: {
    alias: {
      'react-native': 'react-native-web',
      'react-native-svg': 'react-native-svg/lib/module/commonjs/ReactNativeSVG.web',
    },
  },
  ssr: {
    noExternal: ['tamagui', '@tamagui/*', 'better-auth', '@convex-dev/better-auth'],
  },  
  optimizeDeps: {
    // include: ['react-native-web'],
    // exclude: ['react-native-svg'],
    esbuildOptions: {
      mainFields: ['module', 'main'],
      resolveExtensions: ['.web.js', '.js', '.ts', '.jsx', '.tsx'],
      loader: {
        '.js': 'jsx',
      },
    },
  },
  define: {
    __DEV__: JSON.stringify(process.env.NODE_ENV !== 'production'),
  },
})

export default wrapVinxiConfigWithSentry(config, {
  org: process.env.VITE_SENTRY_ORG,
  project: process.env.VITE_SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,
  // Only print logs for uploading source maps in CI
  // Set to `true` to suppress logs
  silent: !process.env.CI,
})
