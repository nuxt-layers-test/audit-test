export default defineNuxtConfig({
 compatibilityDate:'2025-07-15', devtools:{enabled:false}, pages:true, ssr:false,
 extends:['@nuxt-layers/theme-manager','@nuxt-layers/ui','@nuxt-layers/audit/nuxt'],
 css:['~/assets/css/acceptance.css'], app:{head:{htmlAttrs:{lang:'en-GB',dir:'ltr'},title:'Audit acceptance | Nuxt Layers Test'}},
  // Nuxt's serial builders add the legacy option after assembling Vite configuration.
  // Vite's mutable config hook runs before resolution and deprecation diagnostics.
  vite: {
    plugins: [{
      name: 'test-host-css-sourcemap-compatibility',
      enforce: 'pre',
      config(config) {
        const legacy = config.css?.devSourcemap
        if (legacy === undefined || !config.css) return
        delete config.css.devSourcemap
        const dev = config.dev ??= {}
        const previous = dev.sourcemap
        dev.sourcemap = typeof previous === 'boolean'
          ? { js: previous, css: previous }
          : { ...previous, css: previous?.css ?? legacy }
      },
    }],
  },
 runtimeConfig:{themeManager:{mode:'test'}},
 routeRules:{'/**':{headers:{'Cache-Control':'private, no-store','Content-Security-Policy':"frame-ancestors 'none'",'X-Frame-Options':'DENY'}}},
})
