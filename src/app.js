require('dotenv').config();
const express = require('express');
const path = require('path');
const morgan = require('morgan');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const passport = require('passport');
const methodOverride = require('method-override');

const connectDB = require('./config/db');
const configurePassport = require('./config/passport');
const logger = require('./config/logger');

const indexRouter = require('./routes/index');
const authRouter = require('./routes/auth');
const catwayRouter = require('./routes/catways');
const reservationRouter = require('./routes/reservations');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Connect to DB
connectDB(process.env.MONGO_URI).catch(err => {
  logger.error('DB connection error', err);
  process.exit(1);
});

// View engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middlewares
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// Sessions
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'keyboard cat',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax'
    }
  })
);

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
app.use('/reservations', reservationRouter);

// Error handler (should be last)
app.use(errorHandler);

module.exports = app;
