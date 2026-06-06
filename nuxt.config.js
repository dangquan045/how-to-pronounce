import { FAVICON_BASE64 } from './constants'
export default {
  // Server-side rendering: https://go.nuxtjs.dev/ssr-mode
  ssr: true,

  // Target: https://go.nuxtjs.dev/config-target
  target: 'server',

  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    // title: 'How to Pronounce CONFIDENCE in US English | ELSA Speak',
    htmlAttrs: {
      lang: 'en'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      // {
      //   hid: 'description',
      //   name: 'description',
      //   content:
      //     'Practice pronunciation of the word abilities with ELSA advanced technology and say confidence like Americans.'
      // },
      { name: 'format-detection', content: 'telephone=no' }
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: FAVICON_BASE64 }]
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
    '@/assets/css/index.scss',
    '@/assets/css/bootstrap.min.css'
  ],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    '~/plugins/axios.js',
    { src: 'plugins/owl.js', mode: 'client' },
    { src: '~/assets/lib/recorder.js' }
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/eslint
    '@nuxtjs/eslint-module',
    [
      '@nuxtjs/fontawesome',
      {
        component: 'fa-icon'
      }
    ]
  ],

  fontawesome: {
    icons: {
      solid: [
        'faMicrophone',
        'faPaperPlane',
        'faSignInAlt',
        'faGift',
        'faComments',
        'faSuitcase',
        'faGraduationCap',
        'faArrowDown'
      ]
    }
  },

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    '@nuxtjs/style-resources',
    '@nuxtjs/i18n',
    // '@nuxtjs/google-gtag',
    ['@nuxtjs/google-tag-manager', { id: process.env.GOOGLE_TAG_MANAGER }],
    [
      '@nuxtjs/recaptcha',
      {
        hideBadge: true,
        siteKey: process.env.GOOGLE_RECAPTCHA_V3_SITE_KEY,
        // language: 'en',
        version: 3
        // size: 'invisible',
      }
    ],
    ['@nuxtjs/sentry',
      {
        // Enter your project's DSN here
        // Additional Module Options go here
        // https://sentry.nuxtjs.org/sentry/options
        dsn: process.env.SENTRY_DSN || '',
        tracing: {
          tracesSampleRate: 0.1,
          vueOptions: {
            tracing: true,
            tracingOptions: {
              hooks: ['create', 'mount', 'update'],
              timeout: 2000,
              trackComponents: true
            }
          },
          browserOptions: {}
        },
        config: {
          // Add native Sentry config here
          // https://docs.sentry.io/platforms/javascript/guides/vue/configuration/options/
          environment: process.env.NODE_ENV || 'production',
          release: process.env.SENTRY_RELEASE || 'how-to-pronounce'
        }
      }
    ]
  ],

  i18n: {
    locales: ['en', 'vi', 'jp'],
    strategy: 'prefix',
    defaultLocale: 'en',
    parsePages: false,
    pages: {
      index: {
        en: '/learn-english/how-to-pronounce/:word?',
        vi: '/learn-english/how-to-pronounce/:word?',
        ja: '/learn-english/how-to-pronounce/:word?',
        id: '/learn-english/how-to-pronounce/:word?',
        pt: '/learn-english/how-to-pronounce/:word?'
      }
    }
  },

  // GA config
  // 'google-gtag': {
  //  id: process.env.GOOGLE_ANALYTICS, // required
  //  config: {
      // this are the config options for `gtag
      // check out official docs: https://developers.google.com/analytics/devguides/collection/gtagjs/
  //    anonymize_ip: true, // anonymize IP
  //    send_page_view: false // might be necessary to avoid duplicated page track on page reload
  //  },
  //  debug: false, // enable to track in dev mode
  //  disableAutoPageTrack: false // disable if you don't want to track each page route with router.afterEach(...)
  //},

  // Axios module configuration: https://go.nuxtjs.dev/config-axios
  axios: {
    // Workaround to avoid enforcing hard-coded localhost:3000: https://github.com/nuxt-community/axios-module/issues/308
    baseURL: '/',

    progress: false
  },
  styleResources: {
    scss: ['@/assets/css/_variables.scss']
  },
  publicRuntimeConfig: {
    apiComputeDictionaryUrl: process.env.NODE_ENV === 'production' ? process.env.API_COMPUTE_DICTIONARY_URL : 'https://staging.elsanow.co/api/compute_dictionary',
    apiProxyPronounce: process.env.NODE_ENV === 'production' ? process.env.API_PROXY_PRONOUNCE : 'https://web-stag.elsanow.co/api/proxy/pronounce/',
    xSessionToken: process.env.X_SESSION_TOKEN,
    startAudio: process.env.VUE_APP_START_AUDIO,
    stopAudio: process.env.VUE_APP_STOP_AUDIO
  },
  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    publicPath: 'en/learn-english/how-to-pronounce/_nuxt/',
    extend (config, ctx) {
      config.module.rules.push({
        test: /recorder.js$/i,
        use: [
          {
            loader: 'script-loader',
            options: {
              esModule: false,
              sourceMap: false
            }
          }
        ]
      })
    }
  },
  server: {
    host: '0.0.0.0', // default: localhost
    port: 3000
  }
}
