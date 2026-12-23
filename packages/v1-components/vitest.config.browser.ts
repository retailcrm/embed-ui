import { defineConfig, mergeConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'

import basic from './vite.config.basic'

export default mergeConfig(
  basic,
  defineConfig({
    root: __dirname,
    define: {
      __VUE_OPTIONS_API__: true,
      __VUE_PROD_DEVTOOLS__: false,
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
    },
    optimizeDeps: {
      include: [
        '@omnicajs/vue-remote/host',
        '@omnicajs/vue-remote/remote',
        '@remote-ui/rpc',
        '@retailcrm/image-preview',
        'date-fns/format',
        'date-fns/formatISO',
        'date-fns/locale/en-GB',
        'date-fns/locale/es',
        'date-fns/locale/ru',
        'fast-deep-equal',
        'pinia',
        'vue3-perfect-scrollbar',
      ],
    },
    server: {
      watch: null,
    },
    test: {
      attachmentsDir: 'artifacts/playwright/screenshots',
      fileParallelism: false,
      name: '@retailcrm/embed-ui-v1-components:browser',
      include: ['tests/**/*.test.browser.ts'],
      browser: {
        enabled: true,
        provider: playwright({
          launchOptions: {
            channel: 'chromium',
            args: ['--no-sandbox', '--disable-setuid-sandbox'],
          },
        }),
        headless: true,
        screenshotFailures: true,
        screenshotDirectory: 'artifacts/playwright/screenshots',
        instances: [{ browser: 'chromium' }],
      },
    },
  })
)
