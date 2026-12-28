import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { writeFileSync } from 'node:fs'

import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import { mergeConfig } from 'vite'

import basic from './vite.config.basic'
import { fixBundledDeclarationFile, formatDeclarationFile } from './vite.dts-format'

import { dependencies, name, peerDependencies } from './package.json'

const externalPackages = [
  ...Object.keys(dependencies),
  ...Object.keys(peerDependencies),
]

const isPackageExternal = (id: string): boolean => externalPackages.some(
  packageName => id === packageName || id.startsWith(`${packageName}/`)
)

// noinspection JSUnusedGlobalSymbols
export default mergeConfig(basic, defineConfig({
  build: {
    lib: {
      name: name + '/host',
      formats: ['es', 'cjs'],
      entry: resolve(__dirname, './src/host.ts'),
      fileName: (format) => `host.${{
        es: 'js',
        cjs: 'cjs',
      }[format]}`,
    },
    minify: false,
    rollupOptions: {
      external: id => isPackageExternal(id),
      output: {
        assetFileNames: 'host[extname]',
      },
    },
  },

  plugins: [
    dts({
      insertTypesEntry: true,
      rollupTypes: true,
      cleanVueFileName: true,
      beforeWriteFile: (filePath, content) => {
        if (!filePath.endsWith('.d.ts')) {
          return
        }

        return {
          filePath,
          content: formatDeclarationFile(content),
        }
      },
      afterBuild: () => {
        const declarationPath = resolve(__dirname, './dist/host.d.ts')
        const content = readFileSync(declarationPath, 'utf8')

        writeFileSync(declarationPath, fixBundledDeclarationFile(content))
      },
    }),
  ],
}))
