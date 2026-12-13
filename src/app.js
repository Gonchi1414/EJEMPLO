const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const env = require('./config/env');
const apiRoutes = require('./routes');
const notFoundHandler = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Seguridad HTTP (permitiendo carga de imágenes estáticas desde clientes móviles/web)
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  })
);

// Configuración CORS
const corsOptions =
  env.corsOrigin === '*'
    ? { origin: '*' }
    : { origin: env.corsOrigin.split(',').map((o) => o.trim()) };
app.use(cors(corsOptions));

// Logging de peticiones
if (env.nodeEnv !== 'test') {
  app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
}

// Parsers JSON y URL-encoded
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Servir fotografías subidas de manera estática
app.use('/uploads', express.static(env.uploadsDir));

// Rutas principales de la API REST
app.use('/api', apiRoutes);

// 404 y manejador global de errores
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
