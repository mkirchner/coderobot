import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

// Dieselbe LICENSE aus dem Repository im Devserver und im Build ausliefern.
const license = new URL('./LICENSE', import.meta.url)
const fileName = 'LICENSE.txt'
const publicLicense: Plugin = {
  name: 'public-license',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url?.split('?')[0] !== server.config.base + fileName) return next()
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      res.end(readFileSync(license))
    })
  },
  generateBundle() {
    this.emitFile({ type: 'asset', fileName, source: readFileSync(license) })
  },
}

export default defineConfig({
  plugins: [react(), publicLicense],
  test: { include: ['src/**/*.test.{ts,tsx}', 'tests/**/*.test.{ts,tsx}'] },
  // Auch kleine Grafiken als eigene Dateien ausgeben.
  build: { target: 'es2022', assetsInlineLimit: 0 },
})
