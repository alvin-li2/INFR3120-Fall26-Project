let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');
const passport = require('passport');
let DB = require('../config/db');
let userModel = require('../models/user');
let User = userModel.User;

/* Login user */
router.get('/login', async (req, res, next) => {
  if (!req.user) {
    res.render('Auth/login', {
      title: 'Login',
      displayName: req.user ? req.user.displayName:'',
      message: req.flash('loginMessage'),
      displayName: req.user ? req.user.displayName : ''
    })
  }
  else {
    return res.redirect('/');
  }
})
router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      req.flash('loginMessage', 'AuthenticationError');
      return res.redirect('/login')
    }
    req.login(user, (err) => {
      if (err) {
        return next(err);
      }
      return res.redirect('/product')
    });
  })(req, res, next)
})
/* register */
router.get('/register', async (req, res, next) => {
  if (!req.user) {
    res.render('Auth/register', {
      title: 'Register',
      displayName: req.user ? req.user.displayName:'',
      message: req.flash('registerMessage'),
      displayName: req.user ? req.user.displayName : ''
    })
  }
  else {
    return res.redirect('/');
  }
})
/* register post */
router.post('/register', async (req, res, next) => {
  try {
    let newUser = new User({
      username: req.body.username,
      //password: req.body.password,
      email: req.body.email,
      displayName: req.body.displayName
    });
    await User.register(newUser, req.body.password);
    req.flash('registerMessage', 'Registration successful')
    return res.redirect('/product')
  }
  catch (err) {
    console.log('Error inserting the new user:', err);
    if (err.name == 'UserExistsError') {
      req.flash('registerMessage', 'User already exists');
    }
    else {
      req.flash('registerMessage', 'Registration error');
    }
    return res.redirect('/register');
  }
})
/* logout */
router.get('/logout',(req,res,next)=>{
  req.logout((err)=>{
    if(err)
    {
      return next(err);
    }
  })
  res.redirect('/');
})
/* GET home page */
router.get('/', function(req, res, next) {
  res.render('Home_Page', { title: 'Home Page' });
});

/* GET checkout page*/
router.post('/confirmation', function(req, res, next) {
  res.render('confirmation', { title: 'Confirmed Order' });
});

/* GET login page*/
router.get('/login', function(req, res, next) {
  res.render('login', { title: 'Login Page' });
});

module.exports = router;
