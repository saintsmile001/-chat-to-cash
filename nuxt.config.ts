export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],
  devtools: { enabled: true },
  runtimeConfig: {
    paystackSecret: process.env.PAYSTACK_SECRET,
    smtpHost: process.env.SMTP_HOST,
    smtpPort: process.env.SMTP_PORT,
    smtpUser: process.env.SMTP_USER,
    smtpPass: process.env.SMTP_PASS,
    fromEmail: process.env.FROM_EMAIL,
    public: {
      siteUrl: process.env.PUBLIC_SITE_URL
    }
  },
  app: {
    head: {
      title: 'From Chat to Cash – Turn WhatsApp Leads Into Paying Customers',
      meta: [
        { name: 'description', content: 'Learn the scripts, follow-up system and closing psychology that turns WhatsApp chats into daily bank alerts.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { property: 'og:title', content: 'From Chat to Cash' },
        { property: 'og:description', content: 'Turn WhatsApp Leads Into Paying Customers' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap' }
      ]
    }
  }
})
