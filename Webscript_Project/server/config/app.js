require('dotenv').config()

let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');
let session = require('express-session');
let passport = require('passport');
let passportLocal = require('passport-local');
let cors = require('cors');
let localStrategy = passportLocal.Strategy;
let flash = require('connect-flash');

let indexRouter = require('../routes/index');
let usersRouter = require('../routes/users');
let productsRouter = require('../routes/product');
let checkoutRouter = require('../routes/checkout')

const { title } = require('process');

let app = express();

const mongoose = require('mongoose');
let DB = require('./db');
mongoose.connect(process.env.database_key);
let mongoDB = mongoose.connection;
mongoDB.on('error',console.error.bind(console,'Connection Error'))
mongoDB.once('open',()=> {
  console.log('Connected to MongoDB')
});
// session 
app.use(session({
  secret:"Somesecret",
  saveUninitialized:false,
  resave:false
}))
let userModel = require('../models/user');
const db = require('./db');
let User = userModel.User;
// initalize flash
app.use(flash());
// (de)serialize user info
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
passport.use(User.createStrategy());
// initialize passport
app.use(passport.initialize());
app.use(passport.session());
// These 4 lines below are from ChatGPT
app.use((req, res, next) => {
    res.locals.displayName = req.user ? req.user.displayName : '';
    next();
});

// view engine setup
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../../public')));
app.use(express.static(path.join(__dirname, '../../node_modules')));


app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/product',productsRouter)
app.use('/checkout', checkoutRouter)

// Angular API routes
app.use('/api/product', productsRouter)

// Connect Angular with Express
const connectAngular = require('cors');
app.use(connectAngular({
  origin: 'http://localhost:4200'
}));

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error', {title: "error"});
});

module.exports = app;
