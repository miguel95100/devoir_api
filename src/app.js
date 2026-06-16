require('dotenv').config();
const express = require('express');
const path = require('path');
const morgan = require('morgan');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const passport = require('passport');
const methodOverride = require('method-override');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const csurf = require('csurf');

const connectDB = require('./config/db');
const configurePassport = require('./config/passport');
const logger = require('./config/logger');
const rateLimiter = require('./middlewares/rateLimiter');
// Production runtime settings (trust proxy, https redirect)
const applyProductionSettings = require('./config/production');

const indexRouter = require('./routes/index');
const authRouter = require('./routes/auth');
const catwayRouter = require('./routes/catways');
const catwayReservationRouter = require('./routes/catwayReservations');
const userRouter = require('./routes/users');
const reservationRouter = require('./routes/reservations');
const errorHandler = require('./middlewares/errorHandler');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const app = express();

// Apply production settings when running in production environment
if (process.env.NODE_ENV === 'production') {
  applyProductionSettings(app);
}

// Connect to DB
connectDB(process.env.MONGO_URI).catch(err => {
  logger.error('DB connection error', err);
  process.exit(1);
});

// View engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Security middlewares
app.use(helmet());
app.use(mongoSanitize());

// Middlewares
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(rateLimiter.globalLimiter);

// Sessions
const sessionConfig = {
  secret: process.env.SESSION_SECRET || 'keyboard cat',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
  }
};

// Add MongoDB session store if MONGO_URI is provided
if (process.env.MONGO_URI) {
  sessionConfig.store = MongoStore.create({ mongoUrl: process.env.MONGO_URI });
} else {
  logger.warn('MONGO_URI not configured. Using in-memory session store (not recommended for production)');
}

app.use(session(sessionConfig));

// CSRF protection (disabled in test environment to simplify automated tests)
if (process.env.NODE_ENV !== 'test') {
  app.use(csurf());
  app.use((req, res, next) => {
    res.locals.csrfToken = req.csrfToken();
    next();
  });
}

// Passport
configurePassport(passport);
app.use(passport.initialize());
app.use(passport.session());

// Locals
app.use((req, res, next) => {
  res.locals.currentUser = req.user || null;
  res.locals.env = process.env.NODE_ENV || 'development';
  next();
});

// Routes
app.use('/', indexRouter);
app.use('/auth', authRouter);
app.use('/catways', catwayRouter);
app.use('/catways/:catwayId/reservations', catwayReservationRouter);
app.use('/users', userRouter);
app.use('/reservations', reservationRouter);

// Swagger API documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Error handler (should be last)
app.use(errorHandler);

module.exports = app;
