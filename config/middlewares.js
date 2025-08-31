// config/middlewares.js
module.exports = [
  'strapi::errors',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          // ВРЕМЕННО разрешаем любые подключения — чтобы проверить сеть
          'connect-src': ["'self'", "http:", "https:", "*"],
        },
      },
    },
  },
  {
    name: 'strapi::cors',
    config: {
      enabled: true,
      origin: ['*'],          // ВРЕМЕННО
      methods: ['GET','POST','PUT','PATCH','DELETE','HEAD','OPTIONS'],
      headers: '*',           // ВРЕМЕННО
      keepHeaderOnError: true,
      credentials: false,     // важный момент: с '*' не должно быть credentials
    },
  },
  'strapi::poweredBy',
  'strapi::logger',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
