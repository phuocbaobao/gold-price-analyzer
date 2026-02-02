// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  nitro: {
    preset: 'vercel'
  },
  
  runtimeConfig: {
    public: {
      useJsonDb: process.env.USE_JSON_DB || 'false'
    }
  }
})
