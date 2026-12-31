import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'

const path = (file: string) => fileURLToPath(new URL(file, import.meta.url))

// Preloads the Latin font file, so the swap happens before the first paint instead of shifting the hero once it arrives.
// Its name comes from the build, since Vite hashes it.
function preloadFonts(): Plugin {
  const wanted = /roboto-latin-wght-normal-.*\.woff2$/
  let base = '/'
  return {
    name: 'preload-fonts',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        return Object.keys(ctx.bundle ?? {})
          .filter((file) => wanted.test(file))
          .map((file) => ({
            tag: 'link',
            attrs: { rel: 'preload', href: `${base}${file}`, as: 'font', type: 'font/woff2', crossorigin: '' },
            injectTo: 'head',
          }))
      },
    },
  }
}

// Fills `theme-color` with the page surface: a <meta> cannot read a CSS variable, and tokens.css is the only file with colours.
function themeColor(): Plugin {
  return {
    name: 'theme-color',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const tokens = readFileSync(path('./src/styles/tokens.css'), 'utf8')
        const [, light, dark] = /--md-surface: light-dark\((#\w+), (#\w+)\)/.exec(tokens) ?? []
        if (!light || !dark) throw new Error('Missing --md-surface in src/styles/tokens.css')
        return html.replaceAll('%SURFACE_LIGHT%', light).replaceAll('%SURFACE_DARK%', dark)
      },
    },
  }
}

// The landing is served at the root of cuenca.app, so asset URLs start at /.
// https://vite.dev/config/shared-options.html#base
export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [vue(), themeColor(), preloadFonts()],
  build: {
    // The CSP only allows fonts served as files (`font-src 'self'`), never inlined as data: URLs.
    assetsInlineLimit: 0,
    rolldownOptions: isSsrBuild ? {} : { input: [path('./index.html'), path('./404.html')] },
  },
}))
