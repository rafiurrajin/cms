import devtools from 'solid-devtools/vite'
import { defineConfig } from 'vite'
import solid from 'vite-plugin-solid'

export default defineConfig({
  plugins: [
    devtools({
      autoname: true,
      locator: true
    }),
    solid()
  ],
  server: {
    port: 5173,
    proxy: {
      "/api" : {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  }
})
