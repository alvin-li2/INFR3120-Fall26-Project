let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');
const passport = require('passport');
let DB = require('../config/db');

// Connect Router to Model
let Product = require('../models/product');
function requireAuth(req, res, next) {
    if (!req.isAuthenticated()) {
        return req.redirect('/login');
    }
    next();
}

/* READ Operation */
router.get('/',async(req,res,next) => {
    try {
        const Productlist = await Product.find();
        res.render('Products/list', {
            title:'Products',
            Productlist:Productlist,
            displayName: req.user ? req.user.displayName : ''
        })
    } catch(err) {
        console.log(err);
        res.render('Products/list',{
            error:'Error on Server'
        })
    }
})

router.get('/', async (req, res) => {
    const products = await Product.find();

    res.json(products);
});

/* CREATE Operation */
router.get('/add', async(req,res,next)=>{
    try {
        res.render('Products/add',{
            title:'Add Product',
            displayName: req.user ? req.user.displayName : ''
        });

    } catch(err) {
        console.log(err);
        res.render('Products/add',{
            error:'Error on Server'
        });
    }
        
});
router.post('/add', async(req,res,next)=>{
    try {
        let newProduct = Product({
            "name": req.body.name,
            "description": req.body.description,
            "price": req.body.price
        });
        Product.create(newProduct).then(()=>{
            res.redirect('/product')
        });
    } catch(err) {
        console.error(err);
        res.render('Products/list', {
            error: 'Error on Server'
        });
    }
});

/* UPDATE Operation */
router.get('/edit/:id', async(req,res,next)=>{
    try {
        const id = req.params.id;
        const productToEdit = await Product.findById(id);
        res.render('Products/edit',{
            title:'Edit Product',
            displayName: req.user ? req.user.displayName : '',
            Product: productToEdit
        });
    } catch(err) {
        console.log(err);
        next(err);
    }    
});
router.post('/edit/:id', async(req,res,next)=>{
    try {
        let id = req.params.id;
        let updatedProduct = Product({
            "_id":id,
            "name": req.body.name,
            "description": req.body.description,
            "price": req.body.price
        })
        Product.findByIdAndUpdate(id, updatedProduct).then(()=>{
            res.redirect('/product')
        })
    } catch(err) {
        console.error(err);
        res.render('Products/list', {
            error:'Error on Server'
        });
    }
});

/* DELETE Operation */
router.get('/delete/:id', async(req,res,next)=>{
    try {
        let id = req.params.id;        
        Product.deleteOne({_id:id}).then(()=>{
            res.redirect('/product')
        })
    } catch(err) {
        console.error(err);
        res.render('Products/list', {
            error:'Error on Server'
        })
    }
});

module.exports = router;