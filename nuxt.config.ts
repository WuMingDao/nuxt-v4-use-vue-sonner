// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
   modules: ['vue-sonner/nuxt'],
  vueSonner: {
    css: true   // 默认 true，注入 vue-sonner/style.css；如自行处理样式则设 false
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
