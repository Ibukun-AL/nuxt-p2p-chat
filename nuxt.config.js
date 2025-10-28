export default {
    head: {
      title: 'Mchat - P2P Messaging',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { hid: 'description', name: 'description', content: 'P2P Chat Application' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    },
  
    css: [
      '@/assets/css/main.css'
    ],
  
    plugins: [
      { src: '@/plugins/socket.client.js', mode: 'client' }
    ],
  
    modules: [
      '@nuxtjs/axios'
    ],
  
    axios: {
      baseURL: 'http://localhost:3001'
    },
  
    build: {
      extend(config, ctx) {}
    },
  
    server: {
      port: 3000,
      host: '0.0.0.0'
    }
  }